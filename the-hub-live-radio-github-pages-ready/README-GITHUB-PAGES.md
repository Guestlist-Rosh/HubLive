# The Hub Live Radio — GitHub Pages package

This folder is ready to publish directly with GitHub Pages. `index.html` is at the repository root and no build command is required.

## Publish it

1. Create a GitHub repository and upload **all** files and folders from this package. Keep `index.html`, `.nojekyll`, and the `assets` folder at the top level.
2. Open the repository's **Settings**.
3. Select **Pages** under **Code and automation**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select the `main` branch and `/(root)`, then click **Save**.
6. Wait for GitHub to finish the Pages deployment, then use the URL shown in the Pages settings.

The site uses relative links, so it works both at `username.github.io` and at a project address such as `username.github.io/repository-name/`.

## What changed for GitHub Pages

- The compiled yellow “Hello” intro, responsive styles, videos, images, and live channel player are included.
- GitHub Pages cannot run the Vercel serverless functions, so event, replay, and archive sections use the saved content bundled with this package. Their outbound links still open the original listing or show pages.
- The account, article submission, and admin features can still connect directly to Supabase. Add the public anonymous key in `assets/js/config.js`, and add the final GitHub Pages URL to the allowed site and redirect URLs in your Supabase project.

Do not upload only `index.html`: the page relies on the accompanying `assets` folder and the other HTML pages.
