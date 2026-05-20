# Kick Self Sub Emotes

> [Türkçe README için tıklayın](README_TR.md)

A Chrome/Chromium extension that lets you upload sub emotes to your Kick channel even if subscriptions are not enabled. Once uploaded, these emotes can be used in any channel.

## How It Works

The extension intercepts Kick's channel API responses on the emotes dashboard and patches `subscription_enabled` to `true` locally — no account changes, no external servers.

## Installation

1. Download the `.zip` from the [Releases](../../releases) page and extract it, **or** clone the repository.
2. Go to `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Open `https://dashboard.kick.com/community/chat/emotes` — the extension activates automatically.

## Disclaimers

- Not affiliated with or endorsed by Kick.com.
- Use at your own risk. No warranty provided.
- Must not be distributed through any browser extension store. The only official source is this GitHub repository.
