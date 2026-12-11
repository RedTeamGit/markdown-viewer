# Markdown Viewer for Windows 11

## Install from GitHub Pages

Open [Markdown Viewer](https://redteamgit.github.io/markdown-viewer/) in Edge or Chrome and choose **Install app**. Then right-click a `.md` or `.markdown` file in File Explorer and choose **Open with → Markdown Viewer**. The browser may ask for file access on first use.

The installed app checks GitHub Pages for updates when it starts, when its window regains focus, and periodically while visible. The next launch can use the updated files after they have been cached. If an update arrives while the app is open, choose **Reload app** when you are ready. Save your edits before reloading. If your installed app predates this update notice, close its windows and reopen it once while online.

## Open the portable viewer

Download `viewer.html` from the repository's Releases page and open it in a browser. It includes the parser, styles, and scripts and works offline immediately. Choose **Open file** or drop a Markdown file onto the page.

## Install on Windows 11 from GitHub

Clone the repository or extract `markdown-viewer-pwa.zip` from its Releases page. From the directory containing `dist`, run:

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8765/index.html` in Edge or Chrome and choose **Install app**. Then right-click a `.md` or `.markdown` file in File Explorer and select **Open with → Markdown Viewer**. Accept the browser's file access prompt if it appears. Keep the same address and port for updates. The server can be stopped after the app finishes caching. In the Markdown TUI workspace, run the command from the `web` directory.

For an app installed from localhost, replace the served `dist` files from the new release and restart the local server when you are ready to update. The localhost installation checks the address it was installed from.

The viewer supports UTF-8 and BOM-marked UTF-16, with an 8 MiB limit. It renders common Markdown syntax, including tables, task lists, block quotes, links, and fenced code. Images are displayed as alt text. Links to other local files can be opened independently through the file picker.

## Edit a Markdown file

Open a file and choose **Edit**. The Markdown source and live preview appear side by side on wide screens. On narrow screens, use **Markdown** and **Preview** to switch views. Select text for **Bold**, **Italic**, **Code**, or **Link**, or use **Format** to apply a heading or list to the current line or selected lines. **Read** returns to the reading view.

**Follow cursor** highlights the rendered block that contains the caret. Scrolling the preview manually pauses following. When you switch to **Preview** on a phone, it opens at the last block you edited. In the reading view, hover or focus a block's edit button, or turn on **Edit block** and tap a paragraph, heading, or code block. **Apply** updates that block and **Cancel** discards the block changes. Use **Save** to write the document to disk.

Choose **Save** next to the filename or press **Ctrl+S**. When the browser grants write access, **Save** writes to the file you opened. If you dropped a file into the viewer or opened it without write access, **Save** opens a save dialog where supported and downloads a copy in other browsers. **Download Markdown** is also available when **Save** writes to disk or opens a save dialog. Downloading a copy leaves the original untouched, so the editor keeps the unsaved indicator until you save or leave the document.

## Use Markdown Viewer on a phone

On iPhone or iPad, use **Open from Files** to choose a local or iCloud Drive document. Use **Share Markdown** to open the system share sheet when the browser supports sharing the Markdown file, or **Save a Copy** to download the edited document. You can install the viewer from Safari with **Share → Add to Home Screen**.

On Android, an installed Chrome PWA can receive a Markdown file from another app's share sheet. Choose **Markdown Viewer** as the destination. The viewer opens the file locally. **Share Markdown** can send a document to other apps when the browser accepts the file.

The hosted app keeps the latest unsaved draft in browser storage on this device. Choose **Resume draft** on the start screen or from the installed Android app's icon menu. A recovered draft opens as a copy so you can export it to a file.
