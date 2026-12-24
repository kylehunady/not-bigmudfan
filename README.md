# Big Mud Fan

A one-page site for Sascha Goldsmith's ceramics. Plain HTML, CSS and JavaScript, with nothing to install or build.
Open `index.html` in a browser to see it.

## Changing things

Photos and words live in [`content.js`](content.js). On GitHub, open that file, click the pencil, make the change and
press **Commit changes**. The live site catches up in a minute or two.

| To do this | Change this |
|---|---|
| Add a piece | Upload the photo to `photos/`, then copy one block in `work` and edit it |
| Hide a piece | Set its `show` to `false` |
| Change the order | Move its block up or down |
| Pause commissions | Set `commissionsOpen` to `false` |
| Add an Etsy shop | Paste the address into `shop` |
| Link one piece to its Etsy page | Paste the address into that piece's `shopLink` |
| Change the colors | Edit the four colors at the top of `style.css` |

Made a mistake? Every earlier version is under **History** on the file's page.

Photos about 1600 px on the long side look sharp and load quickly. The three at the top of the page are cut-outs with
a transparent background, saved as PNG.

## Before this goes live

- [ ] Sascha approves each photo and caption. The current photos are small frames from @bigmudfan, used as stand-ins.
- [ ] Replace the stand-ins with originals.
- [ ] Delete the `photos/*` lines in `.gitignore` so the photos upload.
- [ ] Remove the `robots` line in `index.html`.
- [ ] On GitHub: Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`.

Fonts are open licence; each licence file sits beside its font in `fonts/`.
