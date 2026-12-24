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
| Add an email sign-up | Paste its link into `emailList` |
| Change or remove the portrait | Edit `portrait` (empty means none) |
| Link one piece to its Etsy page | Paste the address into that piece's `shopLink` |
| Change the colors | Edit the four colors at the top of `style.css` |

Made a mistake? Every earlier version is under **History** on the file's page.

Photos about 1600 px on the long side look sharp and load quickly. The three at the top of the page are cut-outs with
a transparent background, saved as PNG.

## Still a draft

- [ ] Sascha checks the photos, titles and captions. The photos are small frames from her public
      [@bigmudfan](https://www.instagram.com/bigmudfan/) posts.
- [ ] Replace them with larger originals.
- [ ] Remove the `robots` line in `index.html` so search engines can list the site.

Photos and artwork belong to Sascha Goldsmith.
Fonts are open licence; each licence file sits beside its font in `fonts/`.
