# Lucian

An unofficial Linux desktop client for [Muse](https://muse.ai).

> **Disclaimer:** Lucian is an independent, community-built project. It is not
> affiliated with, endorsed by, or sponsored by Meta. "Muse" is a product of
> Meta; Lucian simply displays the muse.ai website in a dedicated desktop
> window.

## Why

Meta ships Muse for macOS, Windows, iOS, and Android — but not Linux.
Lucian is for the rest of us. He lives in your system tray; click him when
a thought hits, instead of hunting for a browser tab:

- Dedicated window with its own icon — no browser chrome
- System tray icon; closing the window hides Lucian to the tray
- The fox's bulb is lit while Lucian is open or Muse wants your
  attention, and dark while he is just waiting in the tray
- Persistent login — sign in once
- Single instance — launching again focuses the existing window
- Right-click copy/paste menu
- Links to other sites open in your default browser

## The name

Lucian comes from *lux*, Latin for light — for the light-bulb moment that
sends you to the tray. (Formerly released as "Spark"; renamed because that
name was already taken — including by Meta.)

## Install

Download `Lucian-1.2.0.AppImage` from the
[Releases](../../releases) page, then:

    chmod +x Lucian-1.2.0.AppImage
    ./Lucian-1.2.0.AppImage

That's it — no installation, no dependencies. For app-menu integration, use
[AppImageLauncher](https://github.com/TheAssassin/AppImageLauncher) or
[Gear Lever](https://github.com/mijorus/gearlever), or create a `.desktop`
file pointing at the AppImage.

## Privacy

Lucian is a thin wrapper: the entire app is one small `main.js` file that
opens a window and loads `https://muse.ai`. Your login and conversations
go directly to Meta, exactly as in a browser. Lucian collects nothing,
sends nothing anywhere else, and contains no analytics or tracking. Read
the source — it's short on purpose.

## Build from source

Requires Node.js and npm.

    git clone https://github.com/xSparky911x/lucian.git
    cd lucian
    npm install
    npm start          # run in development
    npm run dist       # build the AppImage into dist/

## License

MIT — see [LICENSE](LICENSE).
