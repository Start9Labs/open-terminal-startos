# Open Terminal

## Documentation

- [Open Terminal documentation](https://docs.openwebui.com/features/open-terminal/) — the upstream guide to using Open Terminal from Open WebUI: the file browser, terminal, agents and settings.

## What you get on StartOS

- A Linux workspace that AI chats in **Open WebUI** can use: your models run commands, work with files, open websites and use a desktop there, and you can watch or do the same yourself beside the chat.
- Workspaces organized by Open WebUI user ID and created on first use.
- An **API** interface for connecting Open WebUI and other apps. Open Terminal has no web page of its own.

## Getting set up

1. In Open WebUI, open **Settings → Integrations** as an administrator and find **Machines**.
2. If Open Terminal isn't listed, select **Add Machine**. Enter an address from Open Terminal's **API** interface that the Open WebUI server can reach. For HTTPS, choose an address whose certificate Open WebUI trusts. Paste the key from Open Terminal's **API Key** action and save.
3. Enable the connection in **Machines** if it is disabled. In an Open WebUI chat, click the cloud icon below the message box and choose the machine. Try asking your model to create a file listing today's date.

Only Open WebUI admins can use the machine at first. To let other users in, edit the machine in **Machines** and choose who has access.

> Give access only to people you trust. Workspaces share one machine and do not protect users' files from each other. Commands can also reach the internet and your local network.

## Using Open Terminal

### Files and tools

Your home folder survives restarts. Backups include it except for its `.cache` folder. Files outside your home folder, including `/tmp`, are gone after a restart. Python, Node.js, Git, FFmpeg, LibreOffice and Chromium are already there. You can't install system packages with `apt`, but tools you install into your home folder, for example with `pip install --user`, stay.

### Using another API client

Use an address from the **API** interface and the key from the **API Key** action. Use HTTPS when connecting from another machine. If you write your own client, send the key as `Authorization: Bearer <key>` and name the workspace to use in an `X-User-Id` header.

### Private home address

Websites and servers that commands connect to see your server's internet address. If you publish Open Terminal through a tunnel to keep your home IP private, send its outbound traffic through that tunnel too. Anyone using a tunnel for another reason has nothing to change.

### Actions

- **API Key** — show the key, or turn on **Generate a new key** to replace it. Replacing it restarts Open Terminal and ends running commands. Update any manually configured connection with the new key. If you restore a backup made before a key replacement, generate a new key again.
