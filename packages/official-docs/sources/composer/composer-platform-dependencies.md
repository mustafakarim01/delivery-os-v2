---
source_id: composer-platform-dependencies
source_url: "https://getcomposer.org/doc/articles/composer-platform-dependencies.md"
fetched_at: 2026-07-19T12:25:29.650Z
fidelity: full
relevance: "Use platform package data and composer check-platform-reqs; do not infer production compatibility from the developer runtime alone."
title: "composer-platform-dependencies"
---
## Fetched public source

<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">

        <title>Composer platform dependencies - Composer</title>
        <meta name="description" content="A Dependency Manager for PHP">
        <meta name="viewport" content="width=device-width,initial-scale=1">

        <link rel="stylesheet" href="/build/app.css?v=3">
    </head>

    <body>
        <div id="container">
            <header>
                                    <a href="/"
                       title="Go back to the homepage"
                       aria-label="Go back to the homepage"><img src="/img/logo-composer-transparent.png" style="width:30px; margin-right: 10px" />Home</a><a class=""
                       href="/doc/00-intro.md"
                       title="Getting started with Composer"
                       aria-label="Getting started with Composer">Getting Started</a><a class=""
                       href="/download/"
                       title="Go the the Download page to see how to download Composer"
                       aria-label="Go the the Download page to see how to download Composer">Download</a><a class="active"
                       href="/doc/"
                       title="View the Composer documentation"
                       aria-label="View the Composer documentation">Documentation</a><a class="last"
                       href="https://packagist.org/"
                       title="Browse Composer packages on packagist.org (external link to Packagist.org)"
                       aria-label="Browse Composer packages on packagist.org (external link to Packagist.org)">Browse Packages</a>            </header>
            <main role="main">
                <div id="main">
                        <div id="searchbar" class="clearfix">
        <div id="docsearch"></div>
    </div>

            <ul class="toc">
                
                                                            <li>
                <a href="#what-are-platform-dependencies">What are platform dependencies</a> 
                                    <ul>
                            
                                                            <li>
                <a href="#different-types-of-platform-packages">Different types of platform packages</a> 
                            </li>
            
                    </ul>
                            </li>
                                <li>
                <a href="#plugin-package-composer-plugin-api">Plugin package composer-plugin-api</a> 
                            </li>
                                <li>
                <a href="#runtime-package-composer-runtime-api">Runtime package composer-runtime-api</a> 
                            </li>
                                <li>
                <a href="#composer-package-composer">Composer package composer</a> 
                            </li>
            
        </ul>
    
    <h1 id="composer-platform-dependencies">Composer platform dependencies<a href="#composer-platform-dependencies" class="anchor">#</a></h1>
<h2 id="what-are-platform-dependencies">What are platform dependencies<a href="#what-are-platform-dependencies" class="anchor">#</a></h2>
<p>Composer makes information about the environment Composer runs in available as virtual packages. This allows other
packages to define dependencies (<a href="../04-schema.md#require">require</a>, <a href="../04-schema.md#conflict">conflict</a>,
<a href="../04-schema.md#provide">provide</a>, <a href="../04-schema.md#replace">replace</a>) on different aspects of the platform, like PHP,
extensions or system libraries, including version constraints.</p>
<p>When you require one of the platform packages no code is installed. The version numbers of platform packages are
derived from the environment Composer is executed in and they cannot be updated or removed. They can however be
overwritten for the purposes of dependency resolution with a <a href="../06-config.md#platform">platform configuration</a>.</p>
<p><strong>For example:</strong> If you are executing <code>composer update</code> with a PHP interpreter in version
<code>7.4.42</code>, then Composer automatically adds a package to the pool of available packages
called <code>php</code> and assigns version <code>7.4.42</code> to it.</p>
<p>That's how packages can add a dependency on the used PHP version:</p>
<pre><code class="language-javascript">{
    "require": {
        "php": "&gt;=7.4"
    }
}</code></pre>
<p>Composer will check this requirement against the currently used PHP version when running the composer command.</p>
<h3 id="different-types-of-platform-packages">Different types of platform packages<a href="#different-types-of-platform-packages" class="anchor">#</a></h3>
<p>The following types of platform packages exist and can be depended on:</p>
<ol>
<li>PHP (<code>php</code> and the subtypes: <code>php-64bit</code>, <code>php-ipv6</code>, <code>php-zts</code> <code>php-debug</code>)</li>
<li>PHP Extensions (<code>ext-*</code>, e.g. <code>ext-mbstring</code>)</li>
<li>PHP Libraries (<code>lib-*</code>, e.g. <code>lib-curl</code>)</li>
<li>Composer (<code>composer</code>, <code>composer-plugin-api</code>, <code>composer-runtime-api</code>)</li>
</ol>
<p>To see the complete list of platform packages available in your environment
you can run <code>php composer.phar show --platform</code> (or <code>show -p</code> for short).</p>
<p>The differences between the various Composer platform packages are explained further in this document.</p>
<h2 id="plugin-package-composer-plugin-api">Plugin package <code>composer-plugin-api</code><a href="#plugin-package-composer-plugin-api" class="anchor">#</a></h2>
<p>You can modify Composer's behavior with <a href="plugins.md">plugin</a> packages. Composer provides a set of versioned APIs for
plugins. Because internal Composer changes may <strong>not</strong> change the plugin APIs, the API version may not increase every
time the Composer version increases. E.g. In Composer version <code>2.3.12</code>, the <code>composer-plugin-api</code> version could still
be <code>2.2.0</code>.</p>
<h2 id="runtime-package-composer-runtime-api">Runtime package <code>composer-runtime-api</code><a href="#runtime-package-composer-runtime-api" class="anchor">#</a></h2>
<p>When applications which were installed with Composer are run (either on CLI or through a web request), they require the
<code>vendor/autoload.php</code> file, typically as one of the first lines of executed code. Invocations of the Composer
autoloader are considered the application "runtime".</p>
<p>Starting with version 2.0, Composer makes <a href="../07-runtime.md">additional features</a> (besides registering the class autoloader) available to the application runtime environment.</p>
<p>Similar to <code>composer-plugin-api</code>, not every Composer release adds new runtime features,
thus the version of <code>composer-runtime-api</code> is also increased independently from Composer's version.</p>
<h2 id="composer-package-composer">Composer package <code>composer</code><a href="#composer-package-composer" class="anchor">#</a></h2>
<p>Starting with Composer 2.2.0, a new platform package called <code>composer</code> is available, which represents the exact
Composer version that is executed. Packages depending on this platform package can therefore depend on (or conflict
with) individual Composer versions to cover edge cases where neither the <code>composer-runtime-api</code> version nor the
<code>composer-plugin-api</code> was changed.</p>
<p>Because this option was introduced with Composer 2.2.0, it is recommended to add a <code>composer-plugin-api</code> dependency on
at least <code>&gt;=2.2.0</code> to provide a more meaningful error message for users running older Composer versions.</p>
<p>In general, depending on <code>composer-plugin-api</code> or <code>composer-runtime-api</code> is always recommended
over depending on concrete Composer versions with the <code>composer</code> platform package.</p>

    <p class="fork-and-edit">
        Found a typo? Something is wrong in this documentation?
        <a href="https://github.com/composer/composer/edit/main/doc/articles/composer-platform-dependencies.md"
           title="Go to the docs to fork and propose updates (external link)"
           aria-label="Go to the docs to fork and propose updates (external link)">Fork and edit</a> it!
    </p>
                </div>
            </main>
            <footer>
                                
                <p class="license">
                    Composer and all content on this site are released under the <a href="https://github.com/composer/composer/blob/main/LICENSE" title="View the MIT license (external link to GitHub.com)" aria-label="View the MIT license (external link to GitHub.com)">MIT license</a>.
                </p>
            </footer>
        </div>

        <script src="/build/app.js?v=3"></script>
    </body>
</html>

## Delivery OS interpretation

Use platform package data and composer check-platform-reqs; do not infer production compatibility from the developer runtime alone.
