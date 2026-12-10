# Markdown Viewer for Windows 11

## Install on Windows 11

Open the [private Markdown Viewer install page](https://markdown-reader-win11.pulse8-1358.chatgpt.site) in Edge or Chrome, sign in if prompted, and choose **Install app**. In File Explorer, select **Open with** on a `.md` or `.markdown` file and choose **Markdown Viewer**. The browser may ask for file access permission on first use. The app is cached for offline use after it has loaded online.

## Run the release locally

Download `viewer.html` from the repository's Releases page and open it in a browser. It includes the parser, styles, and scripts and works offline immediately. Choose **Open file** or drop a Markdown file onto the page.

To install the app from a local copy of the repository, clone the repository or extract `markdown-viewer-pwa.zip` from the release. From the directory containing `dist`, run:

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8765/index.html` in Edge or Chrome and choose **Install app**. Keep the same address and port for updates. The server can be stopped after the app finishes caching. In the Markdown TUI workspace, run the command from the `web` directory.

The viewer supports UTF-8 and BOM-marked UTF-16, with an 8 MiB limit. It renders common Markdown syntax, including tables, task lists, block quotes, links, and fenced code. Images are displayed as alt text. Links to other local files can be opened independently through the file picker.
