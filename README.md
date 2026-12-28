# GLB mess menu

Designed by Yougal.

## Put it online
Upload everything in this folder to any static https host (Netlify, Cloudflare Pages, GitHub Pages, or your own server). There is nothing to build. `index.html` must sit next to the `art`, `fonts` and `icons` folders.

## Install as an app
On the https address, **Add to phone** opens the Android install window. On iPhone it shows the Safari steps. After the first visit the menu also opens without internet.

## Rush meter (optional)
It needs a small shared database. Until it is set up, the rush box stays hidden.
1. Make a project at supabase.com.
2. Open SQL Editor, paste `setup.sql`, and run it.
3. In Settings, API, copy the project URL and the public (anon or publishable) key into `config.js`. Never use the secret or service_role key.

## Change the menu or timings
Open `menu.js` in any text editor, change the words between the quotes, save, and upload that one file again. It holds the dishes, timings, starred dishes, the small note and the Hindi names.

Each picture follows the dishes, not the day, so you can swap two days freely. A changed meal shows the closest picture that shares its main dishes. If none does, it shows an empty plate.

If you change a picture in `art`, also change `VERSION` in `sw.js`.
