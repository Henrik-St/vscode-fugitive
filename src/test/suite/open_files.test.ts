import * as vscode from "vscode";
import * as assert from "assert";
import { cmd, cmdAtLine, getDocument, wait } from "./utils.test";

export async function gitExclude(): Promise<void> {
    await cmd("fugitive.goUntracked");
    await cmd("fugitive.gitExclude");

    assert(true);
}

export async function gitIgnore(): Promise<void> {
    await cmd("fugitive.goUntracked");
    await cmd("fugitive.goDown");
    await cmd("fugitive.gitIgnore");
    const uri = vscode.window.activeTextEditor?.document.uri.path;
    assert.ok(uri, "No active text editor or document URI");
    const file_name = uri.split("/").pop();
    assert.strictEqual(file_name, ".gitignore", "File name is not gitignore");
    await cmd("fugitive.open");
}

export async function openDiff(): Promise<void> {
    const document = await getDocument();
    const line = document
        .getText()
        .split("\n")
        .findIndex((text) => text.endsWith("unstaged.txt"));
    assert.notStrictEqual(line, -1, "Unstaged file is not shown");
    await cmdAtLine(line, "fugitive.openDiff");
    await wait(500);
    const editor = vscode.window.activeTextEditor;
    assert.ok(editor, "No active text editor after executing fugitive.openDiff command");
    const path = editor.document.uri.path;
    assert.ok(path.endsWith("unstaged.txt"), "Diff file is not unstaged.txt: " + path);
    await cmd("workbench.action.closeActiveEditor");
    await getDocument(); // assert again that fugitive is active
}

export async function openFile(): Promise<void> {
    const document = await getDocument();
    const line = document
        .getText()
        .split("\n")
        .findIndex((text) => text.endsWith("staged.txt"));
    assert.notStrictEqual(line, -1, "Staged file is not shown");
    await cmdAtLine(line, "fugitive.openFile");
    await wait(500);
    const editor = vscode.window.activeTextEditor;
    assert.ok(editor, "No active text editor after executing fugitive.openDiff command");
    const path = editor.document.uri.path;
    assert.ok(path.endsWith("staged.txt"), "Opened file is not staged.txt: " + path);
    await cmd("workbench.action.closeActiveEditor");
    await getDocument(); // assert again that fugitive is active
}
