const { main } = require("../engineering/code-atlas/src/cli/atlas-generate.cjs");

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { main };
