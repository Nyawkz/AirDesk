# AirDesk architecture

## Repository boundaries

- `AirDesk`: static GitHub Pages application, PWA shell, onboarding and compatibility documentation.
- `AirDesk-Host`: native Windows process. It owns desktop capture, session negotiation, input injection and virtual-display integration.

GitHub Pages is static hosting. It is not a signaling server and cannot capture the Windows desktop.

## Data path

The target design is a peer-to-peer local session. The Windows Host is authoritative for capture and input permissions. The browser client renders the received video and sends bounded input events only after the user approves the pairing.

A production transport should use WebRTC (hardware-accelerated video where available, congestion control, adaptive bitrate and a DataChannel for input). The signaling/bootstrap path must be designed separately: a QR code alone does not solve browser security restrictions around HTTPS pages connecting to arbitrary HTTP LAN endpoints. Do not silently downgrade or expose a Host control port to the public internet.

## Display modes

1. **Mirror** — capture an existing Windows display.
2. **Extend** — create a Windows indirect display device through IddCx. This requires a signed driver package and a separate installation/approval flow. A website or ordinary user-mode process cannot create a real Windows monitor by itself.

## Browser support

- Android: receiver web app/PWA, subject to browser codec and WebRTC support.
- iOS/iPadOS: receiver may work in Safari, but background execution, input integration and system display-driver installation are restricted. iOS cannot become a Windows virtual monitor through a web page.

## Security requirements

- Pairing codes must be short-lived, single-use and rate-limited.
- Require explicit approval on the Host before accepting a new receiver.
- Bind local control endpoints to the LAN interface only; never bind to all interfaces by default.
- Validate and clamp all input coordinates and event types.
- No telemetry or cloud relay by default.
- Do not persist pairing secrets in URLs, analytics or logs.

## Current implementation status

The website currently provides onboarding, local preference storage and platform documentation. Settings are not yet sent to a running Host. The native streaming and IddCx components are separate implementation milestones; the UI must not imply that a live session is already connected.
