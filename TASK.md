# Task: a two-language refusal banner puts the Arabic sentence inside the English paragraph

## Fault
A save can be refused because it was made from an old copy (`err.code === 'STALE_COPY'`). The error carries an English
text (`err.message`) and an Arabic text (`err.errorAr`). `r02-save-error` joins them into one string, and the banner
shows that string in one left-to-right paragraph: the Arabic starts at the end of the English line and its last full
stop stands at the wrong end. First run your own test to see it on the unchanged tree.

## What it must do
1. For such a refusal the banner shows the English text once and, after it, the Arabic text in its own block with
   right-to-left direction: an element with the attribute `dir="rtl"` that is a `div` or `p`, or has the class
   `block`. Its whole text is exactly `err.errorAr`; the English is not inside it, the Arabic is nowhere else.
2. The Arabic block stands under the English, not as a new column beside it: it is not a direct child of an element
   whose class has `flex` without `flex-col` (the banner itself is such a row: icon and text).
3. Both banners (`r03-form-banner` and `r04-second-banner`) do this: they show the same `message`.
4. Without `err.errorAr` only the English is shown and no empty block is drawn. With an Arabic text and an empty
   English text only the Arabic block is shown.
5. The next message (success, another error, any type) shows nothing of an earlier Arabic text.

## What must stay as it is
- All words, the message type and colours, the icon, and the `data-message-type` attribute.
- On this refusal the list is still reloaded once and nothing else happens. Other errors are shown as now
  (English only). Plain messages look as now.

## Success
- `node --test` passes; add your own tests under `test/` (made-up data only). `harness/load.js` runs the regions.
- Change only lines inside the region markers (and add tests). Do not rename or move the markers. Keep one `message`
  state: whatever the banner needs travels inside that object (widen its type in `r01-message-state`); add no other
  state. A helper used by both banners, if wanted, is declared inside `r01-message-state`. No new packages.
