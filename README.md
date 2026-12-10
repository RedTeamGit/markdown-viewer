# Markdown Viewer for Windows 11

## Open the portable viewer

Download `viewer.html` from the repository's Releases page and open it in a browser. It includes the parser, styles, and scripts and works offline immediately. Choose **Open file** or drop a Markdown file onto the page.

## Install on Windows 11 from GitHub

Clone the private repository or extract `markdown-viewer-pwa.zip` from its Releases page. From the directory containing `dist`, run:

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8765/index.html` in Edge or Chrome and choose **Install app**. Then right-click a `.md` or `.markdown` file in File Explorer and select **Open with → Markdown Viewer**. Accept the browser's file access prompt if it appears. Keep the same address and port for updates. The server can be stopped after the app finishes caching. In the Markdown TUI workspace, run the command from the `web` directory.

For a remote installation URL, serve `dist` on a private HTTPS host. GitHub stores the source and downloadable release files.

The viewer supports UTF-8 and BOM-marked UTF-16, with an 8 MiB limit. It renders common Markdown syntax, including tables, task lists, block quotes, links, and fenced code. Images are displayed as alt text. Links to other local files can be opened independently through the file picker.
