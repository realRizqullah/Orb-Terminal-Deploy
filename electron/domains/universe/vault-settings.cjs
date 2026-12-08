const path = require("node:path");
const fs = require("node:fs/promises");
const { constants, createReadStream } = require("node:fs");
const { createHash } = require("node:crypto");
const {
  readJson,
  writeJson,
  safeDirectory,
  rejectSymlink,
} = require("../../core/persistence/json-store.cjs");
const {
  LEGACY_MEMORY_DIRECTORY,
  MEMORY_DIRECTORY,
} = require("../../core/persistence/vault-paths.cjs");
const { z } = require("zod");
const { parse } = require("../../shared/validation.cjs");
const schema = z
  .object({
    schemaVersion: z.literal(1),
    vaultPath: z.string().min(1).max(32768),
  })
  .strict();
const file = (directory) => path.join(directory, "vault-settings.json");

const skippedSessionPaths = [
  "conversations",
  "model-runs",
  path.join("worldview", "agents", "gateway-tasks"),
  path.join("worldview", "agents", "sessions"),
  path.join("worldview", "agents", "assigned-tasks"),
].map((relative) => path.join(MEMORY_DIRECTORY, relative));

function normalizePath(value) {
  const resolved = path.resolve(value);
  return process.platform === "win32" ? resolved.toLowerCase() : resolved;
}

function samePath(left, right) {
  return normalizePath(left) === normalizePath(right);
}

function isWithin(candidate, parent) {
  const normalizedCandidate = normalizePath(candidate);
  const normalizedParent = normalizePath(parent);
  return (
    normalizedCandidate === normalizedParent ||
    normalizedCandidate.startsWith(normalizedParent + path.sep)
  );
}

function mapMemoryPath(relative) {
  const parts = relative.split(path.sep);
  if (parts[0]?.toLowerCase() === LEGACY_MEMORY_DIRECTORY)
    parts[0] = MEMORY_DIRECTORY;
  return path.join(...parts);
}

function isSessionPath(relative) {
  return skippedSessionPaths.some(
    (sessionPath) =>
      relative === sessionPath || relative.startsWith(sessionPath + path.sep),
  );
}

async function hashFile(target) {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(target)) hash.update(chunk);
  return hash.digest("hex");
}

async function copyFileIfMissing(source, destination) {
  await safeDirectory(path.dirname(destination));
  await rejectSymlink(destination);
  try {
    await fs.copyFile(source, destination, constants.COPYFILE_EXCL);
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    const destinationStats = await fs.lstat(destination);
    if (!destinationStats.isFile())
      throw new Error("Vault migration destination conflicts with a file.");
    const [sourceHash, destinationHash] = await Promise.all([
      hashFile(source),
      hashFile(destination),
    ]);
    if (sourceHash !== destinationHash)
      throw new Error(
        `Vault migration found conflicting files at ${destination}. Both copies were preserved.`,
      );
  }
}

async function copyDirectoryContents(source, destination, relative = "") {
  const directory = path.join(source, relative);
  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isSymbolicLink())
      throw new Error(
        `Vault migration does not follow symbolic links: ${path.join(directory, entry.name)}`,
      );
    const sourceRelative = path.join(relative, entry.name);
    const destinationRelative = mapMemoryPath(sourceRelative);
    if (isSessionPath(destinationRelative)) continue;
    const sourcePath = path.join(source, sourceRelative);
    const destinationPath = path.join(destination, destinationRelative);
    if (entry.isDirectory()) {
      await safeDirectory(destinationPath);
      await copyDirectoryContents(source, destination, sourceRelative);
    } else if (entry.isFile()) {
      await copyFileIfMissing(sourcePath, destinationPath);
    } else {
      throw new Error(
        `Vault migration encountered an unsupported file: ${sourcePath}`,
      );
    }
  }
}

async function copyLegacyMemory(vault) {
  const legacy = path.join(vault, LEGACY_MEMORY_DIRECTORY);
  if (!(await isDirectory(legacy))) return;
  await copyDirectoryContents(vault, vault, LEGACY_MEMORY_DIRECTORY);
}

async function isDirectory(directory) {
  try {
    const stats = await fs.lstat(directory);
    if (stats.isSymbolicLink())
      throw new Error(
        `Vault migration source is a symbolic link: ${directory}`,
      );
    return stats.isDirectory();
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}

async function findLegacyVault(documents, target) {
  for (const name of ["QTerminal Vault", "Universe"]) {
    const candidate = path.resolve(documents, name);
    if (candidate !== target && (await isDirectory(candidate)))
      return candidate;
  }
  return null;
}

async function initializeVault(directory, documents, override) {
  if (override) {
    const vault = path.resolve(override);
    await safeDirectory(vault);
    await copyLegacyMemory(vault);
    await safeDirectory(path.join(vault, MEMORY_DIRECTORY));
    return vault;
  }
  const saved = await readJson(
    file(directory),
    (value) => parse(schema, value),
    null,
  );
  await fs.mkdir(documents, { recursive: true });
  const documentsRoot = await fs.realpath(documents);
  const vault = path.join(documentsRoot, "orbterminal");
  const source = saved
    ? path.resolve(saved.vaultPath)
    : await findLegacyVault(documentsRoot, vault);
  const sourceRoot =
    source && (await isDirectory(source)) ? await fs.realpath(source) : null;
  if (
    sourceRoot &&
    !samePath(sourceRoot, vault) &&
    (isWithin(sourceRoot, vault) || isWithin(vault, sourceRoot))
  )
    throw new Error("Vault migration source and destination overlap.");
  await safeDirectory(vault);
  await copyLegacyMemory(vault);
  if (sourceRoot && !samePath(sourceRoot, vault))
    await copyDirectoryContents(sourceRoot, vault);
  await safeDirectory(path.join(vault, MEMORY_DIRECTORY));
  await saveVault(directory, vault);
  return vault;
}
async function saveVault(directory, vaultPath) {
  const value = parse(schema, {
    schemaVersion: 1,
    vaultPath: path.resolve(vaultPath),
  });
  await writeJson(file(directory), value);
}
module.exports = { initializeVault, saveVault };
