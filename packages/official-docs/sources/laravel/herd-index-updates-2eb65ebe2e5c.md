---
source_id: herd-index-updates-2eb65ebe2e5c
source_url: "https://herd.laravel.com/docs/macos/getting-started/updates.md"
fetched_at: 2026-07-19T12:25:10.384Z
fidelity: full
relevance: "Full Herd documentation index"
title: "Updates"
---
## Fetched public source

> ## Documentation Index
> Fetch the complete documentation index at: https://herd.laravel.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Updates

# Herd Updates

Herd regularly checks for new updates in the background and notifies you when a new version is available. You can disable the updater in the settings if you prefer to do that manually but we recommend to always keep Herd up to date.

To manually check for updates, click the "Check for Updates" button in the Herd menu in the macOS menu bar. This checks for Herd, PHP and Node.js updates at the same time.

## PHP versions

Herd allows you to download and install different PHP versions with a single click.
When a new PHP version is available, Herd notifies you about the update in the menu bar.

Minor PHP patch versions in Herd can lag a few days behind their official release because they get tested extensively after they've been compiled specifically for Herd.

You can choose the PHP versions which you want to install or update in the "PHP" tab of the preferences.

The supported PHP versions are:

* 8.5
* 8.4 (default)
* 8.3
* 8.2
* 8.1
* 8.0
* 7.4

If you want to learn more about PHP versions and their management in Herd, go to [Manage PHP versions](/macos/technology/php-versions).

## Laravel Installer

You can create new Laravel applications via the `laravel` command line utility or the [Site Manager](/macos/sites/managing-sites).

While Herd always ships with the latest version of the Laravel CLI, you may want to update in between Herd updates if there's a nightly change.
You can install this update via the PHP Settings tab.

<Frame>
  <img alt="Image of the PHP Settings of Herd with a highlight on the update button for Laravel" src="https://mintcdn.com/herd/pbdN92VyM5BkjAJV/images/docs/settings-php-update-laravel.png?fit=max&auto=format&n=pbdN92VyM5BkjAJV&q=85&s=8a3abb4040cdb3e7370a852012fdee47" width="1460" height="1102" data-path="images/docs/settings-php-update-laravel.png" />
</Frame>

## Composer and Expose

Herd bundles the version of Composer and Expose that was current when that Herd release was built, and newer versions usually arrive with the next Herd update.

When a newer version is released before that — for example a Composer security fix — you don't have to wait for a Herd update. Run their built-in `self-update` commands to get the latest version right away:

```bash theme={null}
composer self-update
expose self-update
```

If you run Composer through Herd's isolated PHP, use `herd composer self-update` instead.

## Node.js versions

Herd ships with [nvm](https://github.com/nvm-sh/nvm) and allows you to install and use multiple Node.js versions at the same time. Officially, Herd supports the latest versions of the following major versions:

* 22.x
* 20.x
* 18.x
* 16.x

However, you may manually install any available Node.js version via the [CLI](/macos/technology/node-versions#via-the-cli).

If you want to learn more about Node.js versions and their management in Herd, go to [Manage Node.js versions](/macos/technology/node-versions).

## Delivery OS interpretation

Full Herd documentation index
