# Stand-ins used by harness/load.js (the real code is outside this extract)

| name | meaning | sample |
|---|---|---|
| err | the error thrown by the save call: `message` (English), optional `errorAr`, optional `code` | `{ message: 'English text.', errorAr: 'نص عربي.', code: 'STALE_COPY' }` |
| fetchData | reloads the records; async, no arguments | `await fetchData()` |
| message / setMessage | the one banner state, or `null` | `{ type: 'error', text: 'Some text.' }` |

`saveError(err)` runs the catch body and returns `{ message, reloads }`. `banners(message)` returns `{ form, second }`,
each banner as a tree of `{ tag, props, children }` (strings are text). The page has no right-to-left setting of its
own around the banner, and both banners are shown in a left-to-right page. The harness reads plain JSX only:
elements, fragments, attributes, `{expressions}` and text.
