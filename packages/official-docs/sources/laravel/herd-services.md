---
source_id: herd-services
source_url: "https://herd.laravel.com/docs/macos/herd-pro-services/services"
fetched_at: 2026-07-19T12:24:57.217Z
fidelity: full
relevance: "herd.yml per-project service config"
title: "herd-services"
---
## Fetched public source

> ## Documentation Index
> Fetch the complete documentation index at: https://herd.laravel.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Services

# Services

Herd Pro provides an interface that allows you to spin up complementary services to your site easily. These services can be databases, queues and broadcasting systems, but also search engines and storage providers that mimic your production environment.

You can combine these services with a [herd.yml](/macos/sites/herd-yaml) in your project and store the site configuration for a project within the repository. This makes it super easy for others to spin up a development environment with all services in seconds.

## Installing Services

To install a service, go to the settings and select the services tab. In this tab, you can add new services and manage existing ones.

Every service has a binary directory where the applications files live and a data directory where the service stores the data and custom configuration. You can access both folders by right-clicking the service and selecting the destination.

<Frame>
  <img alt="Screenshot of service settings" src="https://mintcdn.com/herd/DeXoYubPfJnYhPtY/images/docs/settings_services.png?fit=max&auto=format&n=DeXoYubPfJnYhPtY&q=85&s=1e9ddb35805c0f24be4cc37832ecc9f7" width="1800" height="1102" data-path="images/docs/settings_services.png" />
</Frame>

## Managing Services

All services have a right click menu with actions for the individual service. These actions always include a force quit option and directory shortcuts but also provide individual actions that a tailored to the service.

## Managing Services via the CLI

You can manage all your services from the command line as well. This is especially useful for automation, scripting, and AI coding agents.

All service commands can be run without specifying a target — Herd will present interactive prompts to let you select the service type, version, or instance.

```shell theme={null}
# List all installed services and their status
herd services:list

# See which service types are available
herd services:available

# See available versions for a service type
herd services:versions mysql

# Create a new service instance
herd services:create mysql

# Start and stop services
herd services:start mysql
herd services:stop mysql

# Clone an existing service (including data and config)
herd services:clone mysql

# Delete a service and all its data
herd services:delete mysql
```

For the full list of CLI commands, see the [Command Line](/macos/advanced-usage/herd-cli#services-herd-pro) reference.

## Available Services

Herd Pro ships with the following services:

* [MySQL](/macos/herd-pro-services/mysql)
* [MariaDB](/macos/herd-pro-services/mariadb)
* [PostgreSQL](/macos/herd-pro-services/postgresql)
* [MongoDB](/macos/herd-pro-services/mongodb)
* [Redis](/macos/herd-pro-services/redis)
* [Laravel Reverb](/macos/herd-pro-services/laravel-reverb)
* [Typesense](/macos/herd-pro-services/typesense)
* [Meilisearch](/macos/herd-pro-services/meilisearch)
* [MinIO](/macos/herd-pro-services/minio)
* [RustFS](/macos/herd-pro-services/rustfs)

You can see which versions Herd provides in the [version matrix](/macos/herd-pro-services/service-versions).

## Deleting Services

You can delete services via right-clicking on them in the service manager and selecting delete. You can also delete a service via the CLI:

```shell theme={null}
herd services:delete mysql
```

## Delivery OS interpretation

herd.yml per-project service config
