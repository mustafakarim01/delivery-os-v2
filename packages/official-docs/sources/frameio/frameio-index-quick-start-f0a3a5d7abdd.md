---
source_id: frameio-index-quick-start-f0a3a5d7abdd
source_url: "https://next.developer.frame.io/platform/v4/docs/quick-start.md"
fetched_at: 2026-07-19T12:25:15.427Z
fidelity: full
relevance: "Full Frame.io V4 API index"
title: "Quick Start"
---
## Fetched public source

> For clean Markdown of any page, append .md to the page URL.
> For a complete documentation index, see https://next.developer.frame.io/llms.txt.
> For AI client integration (Claude Code, Cursor, etc.), connect to the MCP server at https://next.developer.frame.io/_mcp/server.

# Quick Start

This guide covers the fastest path to your first successful Frame.io V4 API call. You’ll create a project in the Adobe Developer Console, generate credentials, and make your first API request.

***

## Step 1: Create a Project in Your Adobe Developer Console + Add the Frame.io V4 API

From the [Adobe Developer Console](https://developer.adobe.com/developer-console/), create a new project, and add the Frame.io V4 API.

***

This guide uses OAuth 2.0 Web App for authentication. For information on other authentication methods, see the **[Authentication Guide](guides/authentication/overview)**

## Step 2: Configure Your Application

Select OAuth Web App as your application type, and set your redirect fields.

|                          |                                                                                                                                                                                                                                                                |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Redirect URI**         | A route in your application that receives the OAuth response from Adobe IMS. After a user signs in and approves access, Adobe IMS redirects them to this URL with an authorization code in the query string, which your app then exchanges for an access token |
| **Redirect URI pattern** | Patterns that match additional redirect URLs beyond the default redirect URI. This is useful if your app runs in multiple environments or uses dynamic routing. Multiple patterns should be provided as a comma-separated list                                 |

***

## Step 3: Authentication

Start the OAuth flow by redirecting the user to the Adobe IMS authorization endpoint:

```
  https://ims-na1.adobelogin.com/ims/authorize/v2
  ?client_id={CLIENT_ID}
  &redirect_uri={REDIRECT_URI}
  &scope=offline_access,openid,email,profile,additional_info.roles
  &response_type=code

```

After the user signs in and approves access, Adobe IMS redirects them back to your configured redirect URI with an authorization code in the query string. Exchange that code for an access token by sending a POST request to the IMS token endpoint.

<br />

Here is a list of parameter definitions along with an example request and response:

| Parameter         | Mandatory                         | Description                                                                                                                          |
| ----------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **code**          | Yes                               | The value of the code query string returned to your `redirect_uri` when a user authenticates with your application                   |
| **grant\_type**   | Yes                               | Value should always be `authorization_code`                                                                                          |
| **authorization** | Required for confidential clients | The `Basic` auth header string. It is the literal word `Basic` followed by the Base64-encoded string of your `clientID:clientSecret` |

**Example Request**

```
curl -X POST 'https://ims-na1.adobelogin.com/ims/token/v3' \
  -H 'Authorization: Basic {AUTHORIZATION}' \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -d 'code={CODE}&grant_type=authorization_code'
```

**Example Response**

```
{
    "access_token": "{ACCESS_TOKEN}",
    "refresh_token": "{REFRESH_TOKEN}",
    "sub": "B0DC108C5CD449CA0A494133@c62f24cc5b5b7e0e0a494004",
    "id_token": "{ID_TOKEN}",
    "token_type": "bearer",
    "expires_in": 86399
}
```

Both the Python and TypeScript SDKs include authentication modules that handle the OAuth handshake, token exchange, and automatic token refresh. You can find more on each here:
[**Python**](/platform/docs/sdk-reference/python-sdk-reference)  | [**TypeScript**](/platform/docs/sdk-reference/type-script-sdk-reference)

***

## Step 4: Make Your First API Requests

With your access token, start by calling the [`/v4/me`](/platform/api-reference/users/show) endpoint:

```
curl https://api.frame.io/v4/me \
-H "Authorization: Bearer <token>"
```

This request calls the **Adobe IMS API** to verify your token and user information.

A successful request returns details about the authenticated user, including `user_id`, name, and email. Use this to confirm that your authentication flow is working as expected.

Most V4 API endpoints require an `account_id`, which is not returned by `/v4/me`. To get your `account_id`, make a request to [`/v4/accounts`](/platform/api-reference/accounts/index):

```
curl https://api.frame.io/v4/accounts \
-H "Authorization: Bearer <token>"
```

This returns the list of accounts available to the authenticated user. Use the `account_id` from this response in subsequent API requests.

Your **`user_id`** identifies you as an individual, and your **`account_id`** represents the organization you belong to. Most V4 endpoints operate at the account level.

***

## Next Steps

With authentication in place and your `account_id`, you’re ready to start working with the Frame.io API. These resources can help you get started:

<ul>
  <li>
    [Authentication Guide](/platform/docs/guides/authentication/overview)
  </li>

  <li>
    [Accounts, Projects, and Workspaces](/platform/v4/docs/guides/accounts-projects-and-workspaces)
  </li>

  <li>
    [API Reference](/platform/v4/api-reference/account-permissions/index)
  </li>

  <li>
    [Postman Collection](/platform/docs/guides/postman-collection)
  </li>
</ul>

## Delivery OS interpretation

Full Frame.io V4 API index
