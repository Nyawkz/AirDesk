# AirDesk

**Turn a phone or tablet into a wireless display and control surface for your Windows PC.**

AirDesk is split into two repositories:

- **AirDesk** — the GitHub Pages website, PWA shell, setup guide and receiver interface.
- **[AirDesk-Host](https://github.com/Nyawkz/AirDesk-Host)** — the Windows companion application responsible for screen capture, input and (planned) virtual-display support.

## Project status

The website foundation is being built. A working wireless session requires the Windows Host; a static GitHub Pages site cannot capture a Windows desktop or create a Windows virtual monitor by itself.

The first implementation target is a local-network session. Extended desktop mode requires a Windows indirect display driver (IddCx) and will be shipped separately from ordinary screen mirroring.

## Development

This repository is a dependency-free static site. Open `index.html` locally or publish the repository with GitHub Pages.

## Links

- Website: https://nyawkz.github.io/AirDesk/
- Windows Host: https://github.com/Nyawkz/AirDesk-Host
- Latest Host release: https://github.com/Nyawkz/AirDesk-Host/releases/latest
- Issues: https://github.com/Nyawkz/AirDesk/issues

## License

MIT. See [LICENSE](LICENSE).
