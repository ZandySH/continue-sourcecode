import { TextEditor, Key, Workbench } from "vscode-extension-tester";

/**
 * Utility class providing workarounds for TextEditor methods that fail
 * with newer VS Code versions due to missing .native-edit-context selector
 */
export class EditorTestUtils {
  /**
   * Clears all text in the editor using keyboard shortcuts
   * Workaround for editor.clearText() which fails with native-edit-context error
   */
  public static async clearText(editor: TextEditor): Promise<void> {
    try {
      // Try the native method first
      await editor.clearText();
    } catch (error) {
      // If it fails, use keyboard shortcuts as workaround
      // Select all text
      await editor.sendKeys(Key.chord(Key.CONTROL, "a"));
      // Delete selected text
      await editor.sendKeys(Key.DELETE);
    }
  }

  /**
   * Types text at a specific position using keyboard navigation
   * Workaround for editor.typeTextAt() which fails with native-edit-context error
   */
  public static async typeTextAt(
    editor: TextEditor,
    line: number,
    column: number,
    text: string,
  ): Promise<void> {
    try {
      // Try the native method first
      await editor.typeTextAt(line, column, text);
    } catch (error) {
      // If it fails, use keyboard navigation as workaround
      // Go to line/column
      await EditorTestUtils.moveCursor(editor, line, column);
      // Type the text
      await editor.sendKeys(text);
    }
  }

  /**
   * Sets text in the editor by clearing and typing
   * Workaround for editor.setText() which fails with native-edit-context error
   */
  public static async setText(editor: TextEditor, text: string): Promise<void> {
    try {
      // Try the native method first
      await editor.setText(text);
    } catch (error) {
      // If it fails, clear and type text
      await EditorTestUtils.clearText(editor);
      await editor.sendKeys(text);
    }
  }

  /**
   * Moves cursor to a specific position using Go to Line command
   * Workaround for editor.moveCursor() which fails with native-edit-context error
   */
  public static async moveCursor(
    editor: TextEditor,
    line: number,
    column: number,
  ): Promise<void> {
    try {
      // Try the native method first
      await editor.moveCursor(line, column);
    } catch (error) {
      // If it fails, use Go to Line command as workaround
      const workbench = new Workbench();
      // Open Go to Line dialog
      await workbench.executeCommand("Go to Line...");
      // Type line:column format
      await editor.sendKeys(`${line}:${column}`);
      await editor.sendKeys(Key.ENTER);
    }
  }
}
