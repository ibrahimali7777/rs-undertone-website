# RS notetaker website (Next.js version)

A clean rebuild of the original Framer export (the ZIP file next to this folder), in plain and readable code.

## Run it

You need Node.js 20.9 or newer.

**Windows:** double-click `START-WEBSITE.bat`. The first start takes a few minutes.

**Mac, Linux or a terminal:**

```bash
npm install
npm run dev      # development: http://localhost:3000
npm run build    # production build
npm start        # run the production build
```

When you publish the site, set the environment variable `SITE_URL` (for example `https://example.com`) before
building, so previews in social media find the pictures.

## Publish it inside another website

This makes plain files for a folder of another website, for example `https://example.com/notes/`:

```bash
node scripts/export-to-folder.mjs /notes https://example.com ../../other-website/public/notes
```

## Keep it fast

- After adding a picture, run `npm install --no-save sharp` once and then `node scripts/make-image-sizes.mjs`. It
  makes the small copies that phones download.
- Show pictures with `src/components/ui/Img.jsx` and say in `sizes` how wide they are on the page.
- Link to other pages with `src/components/ui/PageLink.jsx`, which gets them ready before the click.
- Fonts in `public/fonts` only hold Latin letters, to keep them small.

## Technology

| Part           | Used here                              |
| -------------- | -------------------------------------- |
| Framework      | Next.js (App Router) on Node.js        |
| Language       | JavaScript (JSX)                       |
| User interface | React                                  |
| Styling        | Tailwind CSS + a small global CSS file |
| Animation      | CSS and Motion                         |
| Moving bars    | HTML canvas, in `SoundField.jsx`       |

## Where things are

```
public/              pictures, icon and fonts
src/app/             one folder per page, plus layout.jsx and globals.css (colours, text styles, animations)
src/components/      layout, ui (shared parts) and one folder per page or topic
src/data/            all texts: plans, teams, blog posts, questions, menu links and more
src/lib/             small helpers for drawing and scrolling
```

- **Change a text:** find it in `src/data/`, or in the page's folder in `src/app/`.
- **Add a blog post:** copy an entry in `src/data/posts.js` and give it a new `slug`. The page appears by itself.
- **Add a team:** do the same in `src/data/teams.js`.
- **Change colours or text sizes:** edit the top of `src/app/globals.css`.

## Contact form

The form opens the visitor's email app with the message filled in. The addresses are in `src/data/contact.js`. They
are examples: replace them with your own. The privacy policy and terms in `src/data/legal.js` are sample texts too.
