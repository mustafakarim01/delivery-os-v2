---
source_id: composer-platform-dependencies
source_url: "https://getcomposer.org/doc/articles/composer-platform-dependencies.md"
fetched_at: 2026-07-15T12:04:50.725Z
relevance: "Use platform package data and composer check-platform-reqs; do not infer production compatibility from the developer runtime alone."
title: "composer-platform-dependencies"
---
## Fetched public source

# Composer platform dependencies - Composer

A Dependency Manager for PHP

Composer makes information about the environment Composer runs in available as virtual packages. This allows other packages to define dependencies ( require , conflict , provide , replace ) on different aspects of the platform, like PHP, extensions or system libraries, including version constraints.

When you require one of the platform packages no code is installed. The version numbers of platform packages are derived from the environment Composer is executed in and they cannot be updated or removed. They can however be overwritten for the purposes of dependency resolution with a platform configuration .

For example: If you are executing composer update with a PHP interpreter in version 7.4.42 , then Composer automatically adds a package to the pool of available packages called php and assigns version 7.4.42 to it.

That's how packages can add a dependency on the used PHP version:

The following types of platform packages exist and can be depended on:

## Delivery OS interpretation

Use platform package data and composer check-platform-reqs; do not infer production compatibility from the developer runtime alone.
