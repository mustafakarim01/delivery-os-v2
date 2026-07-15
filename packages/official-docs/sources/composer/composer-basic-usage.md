---
source_id: composer-basic-usage
source_url: "https://getcomposer.org/doc/01-basic-usage.md"
fetched_at: 2026-07-15T12:04:50.389Z
relevance: "Composer documents that install uses exact composer.lock versions when the lock exists."
title: "composer-basic-usage"
---
## Fetched public source

# Basic usage - Composer

A Dependency Manager for PHP

For our basic usage introduction, we will be installing monolog/monolog , a logging library. If you have not yet installed Composer, refer to the Intro chapter.

Note: for the sake of simplicity, this introduction will assume you have performed a local install of Composer.

To start using Composer in your project, all you need is a composer.json file. This file describes the dependencies of your project and may contain other metadata as well. It typically should go in the top-most directory of your project/VCS repository. You can technically run Composer anywhere but if you want to publish a package to Packagist.org, it will have to be able to find the file at the top of your VCS repository.

The first thing you specify in composer.json is the require key. You are telling Composer which packages your project depends on.

Composer uses this information to search for the right set of files in package "repositories" that you register using the repositories key, or in Packagist.org , the default package repository. In the above example, since no other repository has been registered in the composer.json file, it is assumed that the monolog/monolog package is registered on Packagist.org. (Read more about Packagist , and about repositories ).

## Delivery OS interpretation

Composer documents that install uses exact composer.lock versions when the lock exists.
