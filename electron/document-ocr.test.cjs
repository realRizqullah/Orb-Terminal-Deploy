const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const vault = require("./domains/universe/vault-service.cjs");
const { imagePdf } = require("../scripts/fixtures/image-pdf.cjs");
test(
  "native OCR supplies real image/PDF text without sessions",
  { skip: process.platform !== "win32", timeout: 120000 },
  async (t) => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), "orbistry-ocr-"));
    t.after(() => fs.rm(root, { recursive: true, force: true }));
    for (const extension of ["png", "jpg", "jpeg"])
      await fs.copyFile(
        path.join(
          __dirname,
          "../scripts/fixtures",
          `ocr-text.${extension === "png" ? "png" : "jpg"}`,
        ),
        path.join(root, `image.${extension}`),
      );
    await fs.writeFile(path.join(root, "scanned.pdf"), imagePdf());
    const snapshot = await vault.scanVault(root);
    assert.equal(snapshot.totalFiles, 4);
    for (const extension of ["png", "jpg", "jpeg"]) {
      const file = await vault.readVaultFile(root, `image.${extension}`);
      assert.match(file.content, /ALPHA allocation is 25%/);
      assert.equal(file.image.textStatus, "ready");
      assert.match(file.image.dataUrl, /^data:image\/(png|jpeg);base64,/);
    }
    const text = await vault.readIndexedPdfText(root, "scanned.pdf");
    assert.match(text, /\[PDF page 1\]/);
    assert.match(text, /OCR extracted text/);
    assert.match(text, /ALPHA allocation is 25%/);
    assert.equal((await fs.readdir(root)).includes("conversations"), false);
  },
);
