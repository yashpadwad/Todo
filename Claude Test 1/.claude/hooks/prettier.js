// PostToolUse hook: format the file Claude just edited with Prettier.
const path = require("path");
const { execFileSync } = require("child_process");

let input = "";
process.stdin.on("data", (c) => (input += c));
process.stdin.on("end", () => {
  const file = JSON.parse(input).tool_input.file_path;
  const root = path.resolve(__dirname, "..", "..");
  if (!file || path.relative(root, file).startsWith("..")) return;
  const prettier = path.join(
    root,
    "node_modules",
    "prettier",
    "bin",
    "prettier.cjs",
  );
  execFileSync(
    process.execPath,
    [prettier, "--write", "--ignore-unknown", file],
    { stdio: "inherit" },
  );
});
