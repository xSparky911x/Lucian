# Spark

An unofficial desktop client for [Muse](https://muse.ai) on Linux.

> **Disclaimer:** Spark is an independent, community-built project. It is not
> affiliated with, endorsed by, or sponsored by Meta. "Muse" is a product of
> Meta; Spark simply displays the muse.ai website in a dedicated desktop
> window.

## Why

Muse has no official Linux desktop app. Spark gives it a proper home on your
desktop instead of another browser tab:

- Dedicated window with its own icon — no browser chrome
- System tray icon; closing the window hides Spark to the tray
- Persistent login — sign in once
- Single instance — launching again focuses the existing window
- Right-click copy/paste menu
- Links to other sites open in your default browser

## Install

Download `Spark-1.0.0.AppImage` from the
[Releases](../../releases) page, then:

    chmod +x Spark-1.0.0.AppImage
    ./Spark-1.0.0.AppImage

That's it — no installation, no dependencies. For app-menu integration, use
[AppImageLauncher](https://github.com/TheAssassin/AppImageLauncher) or
[Gear Lever](https://github.com/mijorus/gearlever), or create a `.desktop`
file pointing at the AppImage.

## Privacy

Spark is a thin wrapper: the entire app is one small `main.js` file that opens
a window and loads `https://muse.ai`. Your login and conversations go
directly to Meta, exactly as in a browser. Spark collects nothing, sends
nothing anywhere else, and contains no analytics or tracking. Read the source
— it's short on purpose.

## Build from source

Requires Node.js and npm.

    git clone https://github.com/xSparky911x/spark.git
    cd spark
    npm install
    npm start          # run in development
    npm run dist       # build the AppImage into dist/

## License

MIT — see [LICENSE](LICENSE).