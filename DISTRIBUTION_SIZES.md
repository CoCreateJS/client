# Client Distribution Size Report

Measured from `src/dist` on 2026-12-20, after the current client build.

- Sizes are raw bytes on disk; JavaScript and CSS are included.
- This counts all emitted files, including lazy-loaded chunks, once each. It is not the initial page-load size.
- Compressed transfer sizes (gzip/Brotli), remote CDN assets, and source files are not included.

## Summary

The inventory below assigns every emitted file to exactly one row group. The **core startup graph** is a separate, deduplicated runtime measure: it contains the core direct outputs and only the utility outputs requested by the core.

| Output group | Files | Bytes |
| --- | ---: | ---: |
| Core startup direct outputs | 8 | 226,233 |
| Core startup utility outputs | 37 | 88,016 |
| Editor outputs | 37 | 160,644 |
| Collaboration outputs | 2 | 24,380 |
| Position outputs | 8 | 45,878 |
| Cache output | 1 | 3,108 |
| Canvas and CSS parser | 2 | 36,267 |
| Users and sessions | 9 | 22,493 |
| Other lazy-loaded components | 18 | 128,177 |
| **Entire `src/dist`** | **122** | **735,196** |

### Loading model

The combined core packages are requested as part of the same initial startup: 8 direct outputs and their 37 utility outputs, totaling **45 files / 314,249 bytes**. They are separate emitted assets, not one merged file.

The other package groups in this report are **lazy-loaded components**. Their code is requested when a configured selector matches an element; if a matching element already exists during startup, that component can load then. The full `src/dist` total is the inventory of all available outputs, not the amount downloaded at startup.

### Actual core startup footprint

Core classification follows the `selector` field in [`CoCreate.config.js`](./CoCreate.config.js): modules without a selector are registered with `dependency(...)` and requested at startup; modules with a selector are registered with `lazyLoad(...)`. A lazy module can still load at startup if its selector already matches the document.

The current no-selector modules are `utils`, `evaluate`, `observer`, `lazy-loader`, `db`, `config`, `coson`, `socket`, `elements`, and `send`. The generated [`CoCreate.index.js`](./CoCreate.index.js) confirms those dependency imports. `observer` and `lazy-loader` have no standalone emitted files. Webpack's eager groups emit 36 assets from the `utils` group, plus `utils-dom-query-elements.js` in the `CoCreate` group; those 37 utility assets are counted once in the core graph.

Counting each emitted asset once, the startup graph is **45 files / 314,249 bytes**: 8 direct outputs plus 37 utility outputs. This is the core footprint before lazy-loaded components are requested.

## Core startup outputs

The direct output assets requested by the unconditional dependencies above, excluding utility chunks:

| File | Bytes | Role |
| --- | ---: | --- |
| `CoCreate.js` | 33,953 | Framework bootstrap and module loading |
| `config.js` | 6,905 | Layered application configuration |
| `coson.js` | 17,860 | CoSON serialization and structured data |
| `db.js` | 11,768 | Embedded document database |
| `elements.js` | 70,450 | Declarative DOM data binding, actions, and iframe event relaying |
| `evaluate.js` | 50,193 | Declarative expression and operation evaluation |
| `send.js` | 3,434 | HTTP/socket transport routing |
| `socket.js` | 31,670 | WebSocket messaging and real-time transport |
| **Direct-output subtotal** | **226,233** | |

## Core startup utility outputs

These 37 files are the utility assets emitted by the eager core groups. Their helpers cover DOM, object, file, location, value, ID, date, URL, and XML operations. Together with the 8 direct outputs above, they form the 45-file core startup graph.

| File | Bytes |
| --- | ---: |
| `utils-check-value.js` | 183 |
| `utils-date-get-clock-offset.js` | 423 |
| `utils-date-is-valid-date.js` | 281 |
| `utils-dom-apply-element-data.js` | 2,180 |
| `utils-dom-attributes.js` | 736 |
| `utils-dom-get-data.js` | 2,804 |
| `utils-dom-query-elements.js` | 3,587 |
| `utils-dom-selection.js` | 2,725 |
| `utils-dom-set-data.js` | 1,372 |
| `utils-file-content-type.js` | 1,287 |
| `utils-file-content-types.js` | 5,329 |
| `utils-file-content.js` | 4,724 |
| `utils-file.js` | 256 |
| `utils-get-continent.js` | 2,241 |
| `utils-get-location.js` | 4,323 |
| `utils-get-relative-path.js` | 464 |
| `utils-html-escape-html.js` | 271 |
| `utils-html-parse-text-to-html.js` | 262 |
| `utils-id-object-id.js` | 779 |
| `utils-id-ulid.js` | 856 |
| `utils-id-uuid.js` | 1,491 |
| `utils-mathematics.js` | 5,606 |
| `utils-object-dot-notation-to-object.js` | 2,004 |
| `utils-object-geo.js` | 2,446 |
| `utils-object-get-value-from-object.js` | 863 |
| `utils-object-object-to-dot-notation.js` | 463 |
| `utils-object-query.js` | 11,843 |
| `utils-object-resolve-property.js` | 463 |
| `utils-object-update.js` | 8,980 |
| `utils-object-vector.js` | 1,415 |
| `utils-render-value.js` | 1,569 |
| `utils-url-object-to-search-params.js` | 399 |
| `utils-url-search-params-to-object.js` | 733 |
| `utils-value-handler.js` | 4,213 |
| `utils-xml-object-to-xml.js` | 1,493 |
| `utils-xml-xml-to-object.js` | 2,701 |
| `utils.js` | 6,251 |
| **All utility outputs** | **88,016** |

Iframe event relaying is bundled with `elements.js` through Elements' `iframeHandler`; Position relies on that shared implementation.

## Editor

The editor is a lazy-loaded component, split into a runtime and focused chunks for editing, input binding, DOM integration, rendering, and language-specific parsing/highlighting. Parser chunks can be loaded on demand.

| File | Bytes |
| --- | ---: |
| `editor-code.js` | 3,061 |
| `editor-core.js` | 4,675 |
| `editor-dom.js` | 2,023 |
| `editor-index.js` | 2,619 |
| `editor-input-binding.js` | 16,144 |
| `editor-markdown.js` | 13,022 |
| `editor-parsers-auto-language-detection.js` | 1,622 |
| `editor-parsers-code.js` | 1,286 |
| `editor-parsers-dom.js` | 3,821 |
| `editor-parsers-language-bash.js` | 940 |
| `editor-parsers-language-c.js` | 1,423 |
| `editor-parsers-language-create-language-details.js` | 2,548 |
| `editor-parsers-language-css.js` | 1,284 |
| `editor-parsers-language-go.js` | 1,434 |
| `editor-parsers-language-html.js` | 3,611 |
| `editor-parsers-language-java.js` | 1,753 |
| `editor-parsers-language-javascript.js` | 1,448 |
| `editor-parsers-language-json.js` | 1,007 |
| `editor-parsers-language-php.js` | 1,910 |
| `editor-parsers-language-python.js` | 1,410 |
| `editor-parsers-language-sql.js` | 1,788 |
| `editor-parsers-language-typescript.js` | 1,757 |
| `editor-parsers-language-yaml.js` | 1,084 |
| `editor-parsers-markdown.js` | 8,764 |
| `editor-parsers-match-dom-tag.js` | 2,882 |
| `editor-parsers-void-elements.js` | 272 |
| `editor-runtime.js` | 16,356 |
| `editor-text.js` | 2,044 |
| `editor-utilities-create-editor.js` | 20,030 |
| `editor-utilities-dom-source.js` | 8,413 |
| `editor-utilities-length-editor-details.js` | 2,765 |
| `editor-utilities-plan-dom-edit.js` | 9,152 |
| `editor-utilities-render-dom.js` | 5,445 |
| `editor-utilities-render-editor.js` | 2,579 |
| `editor-utilities-update-editor-details.js` | 2,343 |
| `editor.css` | 727 |
| `editor.js` | 7,202 |
| **Editor subtotal** | **160,644** |

## Collaboration

CRDT provides collaborative text-editing primitives and synchronization; Cursors renders collaborators' cursor overlays. These are lazy-loaded components, not unconditional core startup outputs.

| File | Bytes |
| --- | ---: |
| `crdt.js` | 18,838 |
| `cursors.js` | 5,542 |
| **Collaboration subtotal** | **24,380** |

## Position

Declarative positioning, dragging, snapping, drop behavior, and related styles. This is a lazy-loaded component. Iframe event relaying is handled by Elements; Position no longer imports a separate utility for it.

| File | Bytes |
| --- | ---: |
| `position-auto-scroll.js` | 3,508 |
| `position-draggable.js` | 17,966 |
| `position-events.js` | 1,963 |
| `position-placement.js` | 8,598 |
| `position-snappable.js` | 6,843 |
| `position.css` | 780 |
| `position.js` | 3,556 |
| `9289.js` | 2,664 |
| **Position subtotal** | **45,878** |

## Cache

The Cache module manages Cache Storage and supports service-worker messaging. It is a lazy-loaded component. The separate `service-worker.js` output is also part of a lazy-loaded component and listed with the other lazy-loaded components.

| File | Bytes |
| --- | ---: |
| `cache.js` | 3,108 |
| **Cache subtotal** | **3,108** |

## Canvas and CSS parser

Both are lazy-loaded components.

| File | Bytes | Role |
| --- | ---: | --- |
| `canvas.js` | 29,503 | Declarative canvas rendering |
| `css-parser.js` | 6,764 | CSS parsing support |
| **Subtotal** | **36,267** | |

## Users and sessions

User identity/session interfaces and their sign-in, sign-up, password, and invitation chunks. This module family is a lazy-loaded component. `8085.js` contains shared notification-rendering code used by the user invitation, password, and sign-up chunks.

| File | Bytes |
| --- | ---: |
| `8085.js` | 299 |
| `users-invite.js` | 2,079 |
| `users-password.js` | 2,140 |
| `users-session-cookie.js` | 564 |
| `users-session.js` | 3,745 |
| `users-signin.js` | 2,578 |
| `users-signup.js` | 2,598 |
| `users.css` | 133 |
| `users.js` | 8,357 |
| **Subtotal** | **22,493** |

## Other lazy-loaded components

No `scroll.js` is emitted in this build; the deprecated Scroll output is omitted.

| File | Bytes | Role |
| --- | ---: | --- |
| `aria.js` | 18,158 | Declarative accessibility behavior |
| `clipboard.js` | 2,312 | Browser clipboard actions |
| `fetch.js` | 4,988 | Resource fetching and declarative source handling |
| `file.js` | 35,792 | File operations and delivery |
| `fullscreen.css` | 50 | Fullscreen styles |
| `fullscreen.js` | 1,859 | Fullscreen controls |
| `notification.js` | 8,688 | Browser and real-time notifications |
| `plugins.js` | 4,778 | Declarative plugin loading |
| `print.js` | 4,232 | Isolated element printing |
| `pwa.js` | 933 | PWA install-prompt handling |
| `render.css` | 45 | Renderer styles |
| `render.js` | 7,603 | Template and HTML rendering |
| `resize.js` | 5,956 | Element resizing |
| `search.js` | 1,199 | Data-view search controls |
| `service-worker.js` | 8,731 | Service-worker registration and messaging |
| `state.js` | 7,369 | Browser and server state management |
| `validation.js` | 4,339 | Declarative form validation |
| `worker.js` | 11,145 | Cross-platform worker execution |
| **Subtotal** | **128,177** | |
