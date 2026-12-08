const path = require("node:path");

const MEMORY_DIRECTORY = ".orb";
const LEGACY_MEMORY_DIRECTORY = ".wonnyy";
const ENGINE_DIRECTORY = ".engine";

function memoryPath(rootPath, ...parts) {
  return path.join(rootPath, MEMORY_DIRECTORY, ...parts);
}

module.exports = {
  ENGINE_DIRECTORY,
  LEGACY_MEMORY_DIRECTORY,
  MEMORY_DIRECTORY,
  memoryPath,
};
