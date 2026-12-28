# Open Terminal

## Documentation

- [Open Terminal documentation](https://docs.openwebui.com/features/open-terminal/) — the upstream guide to using Open Terminal from Open WebUI: the file browser, terminal, agents and settings.

## What you get on StartOS

- A Linux workspace that AI chats in **Open WebUI** can use: your models run commands, work with files, open websites and use a desktop there, and you can watch or do the same yourself beside the chat.
- A separate workspace for each Open WebUI user, created the first time they connect.
- An **API** interface for connecting apps outside this server. Open Terminal has no web page of its own.

## Getting set up

1. Install and start **Open WebUI**, and create your admin account there if you haven't.
2. In Open WebUI, run the **Configure Open Terminal** action and turn on **Connect Open Terminal on this server**. The address and key are filled in for you.
3. Open a chat in Open WebUI, click the cloud icon below the message box, choose **Open Terminal**, and ask your model to do something, such as "create a file listing today's date".

Only Open WebUI admins can use Open Terminal at first. To let other users in, open **Settings → Integrations** in Open WebUI, edit the **Open Terminal** machine, and choose who has access.

> Give access only to people you trust. Workspaces keep everyone's files apart in everyday use, but they share one machine, and a determined user could reach another's files. Commands can also reach the internet and your local network.

## Using Open Terminal

### Files and tools

Everything in your home folder is kept and backed up. Files anywhere else, including `/tmp`, are gone after a restart. Python, Node.js, Git, FFmpeg, LibreOffice and Chromium are already there. You can't install system packages with `apt`, but tools you install into your home folder, for example with `pip install --user`, stay.

### Connecting from outside this server

To use Open Terminal from another Open WebUI, copy the address of the **API** interface and the key from the **API Key** action, then add both there.

If you write your own client, send the key as `Authorization: Bearer <key>` and name the workspace to use in an `X-User-Id` header.

### Private home address

Websites and servers that commands connect to see your server's internet address. If you publish Open Terminal through a tunnel to keep your home IP private, send its outbound traffic through that tunnel too. Anyone using a tunnel for another reason has nothing to change.

### Actions

- **API Key** — show the key, or turn on **Generate a new key** to replace it. Replacing it restarts Open Terminal and ends running commands. Open WebUI on this server reconnects with the new key by itself; update any other app yourself.
