# generativelayers.github.io

Official website for Generative Layers: https://www.generativelayers.com

## Switches

| Switch | File | Now |
|---|---|---|
| `SITE_LOCKED` | `js/gate.js` | `false`: the site is open to everyone |
| `GL_UNDER_REVIEW` | `js/review-config.js` | `false`: nothing is hidden |
| `GL_GOOGLE_LOGIN` | `js/review-config.js` | `false`: Run Code works without a sign-in |

After changing a Java file of an example project, update `SITE_EXAMPLE_JAVA` in the
code runner too. Otherwise the runner refuses that example.

## Changes

### 2026-12-27
- The site is open to everyone.
- Run Code needs no Google sign-in; Google's sign-in script is no longer loaded.
- The messages about run limits no longer ask for a sign-in.
