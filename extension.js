const vscode = require("vscode");

function activate(context) {
  const command = vscode.commands.registerCommand("yass.runFile", async () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor || editor.document.languageId !== "yass") {
      vscode.window.showErrorMessage("Open a YASS .yas file first.");
      return;
    }

    await editor.document.save();

    const terminal = vscode.window.createTerminal({
      name: "ZPE/YASS",
      cwd: vscode.workspace.getWorkspaceFolder(editor.document.uri)?.uri.fsPath
        || require("path").dirname(editor.document.fileName)
    });

    terminal.show();

    const zpe = "zpe";
    const file = JSON.stringify(editor.document.fileName);

    terminal.sendText(`${zpe} -r ${file}`);
  });

  context.subscriptions.push(command);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};