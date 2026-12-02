# AsOne User Guide (website)

A plain website (HTML + CSS + a little JavaScript) that teaches non-technical
staff how to use AsOne. **There is nothing to install or build.** The folder
*is* the website.

Built from the five role guides in `../docs/user-guides/` and
`../frontend/USING_THE_SYSTEM.md`.

## Look at it on your computer

Double-clicking `index.html` works for reading, but **pictures only appear when
the site is served**, so use a tiny server instead. From this folder:

```
npx serve .
```

then open the address it prints (usually http://localhost:3000).

## Add the screenshots

1. Open the guide and go to **Screenshot checklist** (link in the page footer, or
   `index.html#/images`). It lists all the pictures wanted, the exact file name for
   each, and shows which are already added (green) or still missing (red).
2. Take the screenshot. Save it with **the exact name shown** in the matching folder:

   ```
   images/
     shared/            pictures used by several roles (taken once)
     school-staff/
     warehouse-staff/
     program-lead/
     operations-manager/
     finance/
   ```
   Example: `images/school-staff/orders.png`. **.png, .jpg and .webp all work.**
3. Refresh the page. The picture replaces the dashed "Screenshot goes here" box.
   No code to edit.

Tips: use test data (no real student names), crop to the relevant part, and keep
widths similar (1200 to 1600 px). Clicking a picture in the guide enlarges it.

**Before going live:** if some pictures are still missing, open `index.html`, find
`showEmptySlots: true` and change it to `false`. Readers then won't see the empty
boxes. Change it back to `true` while you are still adding pictures.

## Change the words

All text is in **`js/content.js`**. Use `**bold**` for button and field names. Each
screenshot spot looks like `S("folder/file-name", "what to capture")`.

Other files: `css/style.css` (colours and layout), `js/app.js` (page engine, rarely
needs touching). The system address shown in the guide is `site.url` at the bottom of
`content.js`.

## Put it online (pick one — all are free for a site this size)

| Option | How |
|---|---|
| **Netlify** (easiest) | Go to app.netlify.com/drop and drag this whole `user-guide-site` folder onto the page. You get a link in seconds; connect your own address (for example `help.asoneministries.org`) under *Domain settings*. To update, drag the folder onto the same site again. |
| **Cloudflare Pages** | Create a Pages project, choose *Direct upload*, upload this folder. |
| **GitHub Pages** | Put this folder in a repository, then *Settings → Pages →* deploy from branch, folder `/` (or `/user-guide-site`). |
| **Your existing web host** | Upload the folder's contents to a sub-folder of the website, for example `/help/`. |

Because the guide uses `#/…` links, it needs **no special server settings** on any of
these hosts.
