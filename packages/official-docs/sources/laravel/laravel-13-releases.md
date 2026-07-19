---
source_id: laravel-13-releases
source_url: "https://laravel.com/docs/13.x/releases"
fetched_at: 2026-07-19T12:25:28.166Z
fidelity: full
relevance: "Laravel 13 released 2026-03-17 and requires PHP >=8.3; Laravel 12 security support ends 2027-02-24. Re-check the live table before implementation and handoff."
title: "laravel-13-releases"
---
## Fetched public source

---
description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things.
title: Release Notes | Laravel 13.x - The clean stack for Artisans and agents
image: https://laravel.com/images/og/laravel-home.png
---

 

[Skip to content](#main-content)

# Release Notes

* [Versioning Scheme](#versioning-scheme)
* [Support Policy](#support-policy)
* [Laravel 13](#laravel-13)

## [Versioning Scheme](#versioning-scheme)

Laravel and its other first-party packages follow [Semantic Versioning](https://semver.org). Major framework releases are released every year (\~Q1), while minor and patch releases may be released as often as every week. Minor and patch releases should **never** contain breaking changes.

When referencing the Laravel framework or its components from your application or package, you should always use a version constraint such as `^13.0`, since major releases of Laravel do include breaking changes. However, we strive to always ensure you may update to a new major release in one day or less.

#### [Named Arguments](#named-arguments)

[Named arguments](https://www.php.net/manual/en/functions.arguments.php#functions.named-arguments) are not covered by Laravel's backwards compatibility guidelines. We may choose to rename function arguments when necessary in order to improve the Laravel codebase. Therefore, using named arguments when calling Laravel methods should be done cautiously and with the understanding that the parameter names may change in the future.

## [Support Policy](#support-policy)

For all Laravel releases, bug fixes are provided for 18 months and security fixes are provided for 2 years. For all additional libraries, only the latest major release receives bug fixes. In addition, please review the database versions [supported by Laravel](https://laravel.com/docs/13.x/database#introduction).

| Version | PHP (\*)  | Release             | Bug Fixes Until     | Security Fixes Until |
| ------- | --------- | ------------------- | ------------------- | -------------------- |
| 10      | 8.1 - 8.3 | February 14th, 2023 | August 6th, 2024    | February 4th, 2025   |
| 11      | 8.2 - 8.4 | March 12th, 2024    | September 3rd, 2025 | March 12th, 2026     |
| 12      | 8.2 - 8.5 | February 24th, 2025 | August 13th, 2026   | February 24th, 2027  |
| 13      | 8.3 - 8.5 | March 17th, 2026    | Q3 2027             | March 17th, 2028     |

End of life

Security fixes only

(\*) Supported PHP versions

## [Laravel 13](#laravel-13)

Laravel 13 continues Laravel's annual release cadence with a focus on AI-native workflows, stronger defaults, and more expressive developer APIs. This release includes first-party AI primitives, JSON:API resources, semantic / vector search capabilities, and incremental improvements across queues, cache, and security.

### [Minimal Breaking Changes](#minimal-breaking-changes)

Much of our focus during this release cycle has been minimizing breaking changes. Instead, we have dedicated ourselves to shipping continuous quality-of-life improvements throughout the year that do not break existing applications.

Therefore, the Laravel 13 release is a relatively minor upgrade in terms of effort, while still delivering substantial new capabilities. In light of this, most Laravel applications may upgrade to Laravel 13 without changing much application code.

### [PHP 8.3](#php-8)

Laravel 13.x requires a minimum PHP version of 8.3.

### [Laravel AI SDK](#ai-sdk)

Laravel 13 introduces the first-party [Laravel AI SDK](https://laravel.com/ai), providing a unified API for text generation, tool-calling agents, embeddings, audio, images, and vector-store integrations.

With the AI SDK, you can build provider-agnostic AI features while keeping a consistent, Laravel-native developer experience.

For example, a basic agent can be prompted with a single call:

```php
1use App\Ai\Agents\SalesCoach;2 3$response = SalesCoach::make()->prompt('Analyze this sales transcript...');4 5return (string) $response;
use App\Ai\Agents\SalesCoach;

$response = SalesCoach::make()->prompt('Analyze this sales transcript...');

return (string) $response;
```

The Laravel AI SDK can also generate images, audio, and embeddings:

For visual generation use cases, the SDK offers a clean API for creating images from plain-language prompts:

```php
1use Laravel\Ai\Image;2 3$image = Image::of('A donut sitting on the kitchen counter')->generate();4 5$rawContent = (string) $image;
use Laravel\Ai\Image;

$image = Image::of('A donut sitting on the kitchen counter')->generate();

$rawContent = (string) $image;
```

For voice experiences, you can synthesize natural-sounding audio from text for assistants, narrations, and accessibility features:

```php
1use Laravel\Ai\Audio;2 3$audio = Audio::of('I love coding with Laravel.')->generate();4 5$rawContent = (string) $audio;
use Laravel\Ai\Audio;

$audio = Audio::of('I love coding with Laravel.')->generate();

$rawContent = (string) $audio;
```

And for semantic search and retrieval workflows, you can generate embeddings directly from strings:

```php
1use Illuminate\Support\Str;2 3$embeddings = Str::of('Napa Valley has great wine.')->toEmbeddings();
use Illuminate\Support\Str;

$embeddings = Str::of('Napa Valley has great wine.')->toEmbeddings();
```

### [JSON:API Resources](#json-api)

Laravel now includes first-party [JSON:API resources](https://laravel.com/docs/13.x/eloquent-resources#jsonapi-resources), making it straightforward to return responses compliant with the JSON:API specification.

JSON:API resources handle resource object serialization, relationship inclusion, sparse fieldsets, links, and JSON:API-compliant response headers.

### [Request Forgery Protection](#request-forgery-protection)

For security, Laravel's [request forgery protection](https://laravel.com/docs/13.x/csrf#preventing-csrf-requests) middleware has been enhanced and formalized as `PreventRequestForgery`, adding origin-aware request verification while preserving compatibility with token-based CSRF protection.

### [Queue Routing](#queue-routing)

Laravel 13 adds [queue routing by class](https://laravel.com/docs/13.x/queues#queue-routing) via `Queue::route(...)`, allowing you to define default queue / connection routing rules for specific jobs in a central place:

```php
1Queue::route(ProcessPodcast::class, connection: 'redis', queue: 'podcasts');
Queue::route(ProcessPodcast::class, connection: 'redis', queue: 'podcasts');
```

### [Expanded PHP Attributes](#php-attributes)

Laravel 13 continues to expand first-party PHP attribute support across the framework, making common configuration and behavioral concerns more declarative and colocated with your classes and methods.

Notable additions include controller and authorization attributes like [#\[Middleware\]](https://laravel.com/docs/13.x/controllers#controller-middleware) and [#\[Authorize\]](https://laravel.com/docs/13.x/controllers#authorization-attributes), as well as queue-oriented job controls like [#\[Tries\]](https://laravel.com/docs/13.x/queues#max-job-attempts-and-timeout), [#\[Backoff\]](https://laravel.com/docs/13.x/queues#dealing-with-failed-jobs), [#\[Timeout\]](https://laravel.com/docs/13.x/queues#max-job-attempts-and-timeout), and [#\[FailOnTimeout\]](https://laravel.com/docs/13.x/queues#failing-on-timeout).

For example, controller middleware and policy checks can now be declared directly on classes and methods:

```php
 1<?php 2  3namespace App\Http\Controllers; 4  5use App\Models\Comment; 6use App\Models\Post; 7use Illuminate\Routing\Attributes\Controllers\Authorize; 8use Illuminate\Routing\Attributes\Controllers\Middleware; 9 10#[Middleware('auth')]11class CommentController12{13    #[Middleware('subscribed')]14    #[Authorize('create', [Comment::class, 'post'])]15    public function store(Post $post)16    {17        // ...18    }19}
<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use App\Models\Post;
use Illuminate\Routing\Attributes\Controllers\Authorize;
use Illuminate\Routing\Attributes\Controllers\Middleware;

#[Middleware('auth')]
class CommentController
{
    #[Middleware('subscribed')]
    #[Authorize('create', [Comment::class, 'post'])]
    public function store(Post $post)
    {
        // ...
    }
}
```

Additional attributes have also been introduced across Eloquent, events, notifications, validation, testing, and resource serialization APIs, giving you a consistent attribute-first option in more areas of the framework.

### [Cache TTL Extension](#cache-touch)

Laravel now includes [Cache::touch(...)](https://laravel.com/docs/13.x/cache), which lets you extend an existing cache item's TTL without retrieving and re-storing its value.

### [Semantic / Vector Search](#semantic-search)

Laravel 13 deepens its semantic search story with native vector query support, embedding workflows, and related APIs documented across [search](https://laravel.com/docs/13.x/search#semantic-vector-search), [queries](https://laravel.com/docs/13.x/queries#vector-similarity-clauses), and the [AI SDK](https://laravel.com/docs/13.x/ai-sdk#embeddings).

These features make it straightforward to build AI-powered search experiences using PostgreSQL + `pgvector`, including similarity search against embeddings generated directly from strings.

For example, you may run semantic similarity searches directly from the query builder:

```php
1$documents = DB::table('documents')2    ->whereVectorSimilarTo('embedding', 'Best wineries in Napa Valley')3    ->limit(10)4    ->get();
$documents = DB::table('documents')
    ->whereVectorSimilarTo('embedding', 'Best wineries in Napa Valley')
    ->limit(10)
    ->get();
```

Copy as markdown

### On this page

* [Versioning Scheme](#versioning-scheme)
* [Support Policy](#support-policy)
* [Laravel 13](#laravel-13)

Laravel is the most productive way to  
 build, deploy, and monitor software.

First name

Last name

Email address

Stay updated

By submitting this form, you agree to our [terms](https://laravel.com/legal). You can opt-out anytime.

* © 2026 Laravel
* [Legal](https://laravel.com/legal)
* [Status](https://status.laravel.com/)

#### Products

* [Cloud](https://laravel.com/cloud)
* [Forge](https://forge.laravel.com)
* [Nightwatch](https://nightwatch.laravel.com)
* [Vapor](https://vapor.laravel.com)
* [Nova](https://nova.laravel.com)

#### Packages

* [Cashier](https://laravel.com/docs/billing)
* [Dusk](https://laravel.com/docs/dusk)
* [Horizon](https://laravel.com/docs/horizon)
* [Octane](https://laravel.com/docs/octane)
* [Scout](https://laravel.com/docs/scout)
* [Pennant](https://laravel.com/docs/pennant)
* [Pint](https://laravel.com/docs/pint)
* [Sail](https://laravel.com/docs/sail)
* [Sanctum](https://laravel.com/docs/sanctum)
* [Socialite](https://laravel.com/docs/socialite)
* [Telescope](https://laravel.com/docs/telescope)
* [Pulse](https://laravel.com/docs/pulse)
* [Reverb](https://laravel.com/docs/reverb)
* [Echo](https://laravel.com/docs/broadcasting)

#### Resources

* [Documentation](https://laravel.com/docs)
* [Starter Kits](https://laravel.com/starter-kits)
* [Release Notes](https://laravel.com/docs/releases)
* [Blog](https://laravel.com/blog)
* [News](https://laravel-news.com)
* [Community](https://laravel.com/community)
* [Larabelles](https://larabelles.com/)
* [Learn](https://laravel.com/learn)
* [Jobs](https://larajobs.com/?partner=5)
* [Careers](https://laravel.com/careers)
* [Trust](https://trust.laravel.com)

#### Partners

* [Pixel](https://laravel.com/partners/pixel)
* [Jump24](https://laravel.com/partners/jump24)
* [CACI Limited](https://laravel.com/partners/caci-limited)
* [64 Robots](https://laravel.com/partners/64-robots)
* [Kirschbaum](https://laravel.com/partners/kirschbaum)
* [Redberry](https://laravel.com/partners/redberry)
* [Tighten](https://laravel.com/partners/tighten)
* [Steadfast Collective](https://laravel.com/partners/steadfast-collective)
* [UCodeSoft](https://laravel.com/partners/ucodesoft)
* [Vehikl](https://laravel.com/partners/vehikl)
* [See All](https://laravel.com/partners)

## Delivery OS interpretation

Laravel 13 released 2026-03-17 and requires PHP >=8.3; Laravel 12 security support ends 2027-02-24. Re-check the live table before implementation and handoff.
