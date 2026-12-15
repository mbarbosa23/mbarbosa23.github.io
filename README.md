# Maximiliano Barbosa, Ph.D. | Academic portfolio

A static academic portfolio for GitHub Pages. The repository root is the publishing directory. The styling, fonts, illustrations, and JavaScript are included.

## Publish on GitHub Pages

1. Create a repository on GitHub. Use `USERNAME.github.io` for an account site at `https://USERNAME.github.io/`, or use a name such as `portfolio` for a project site at `https://USERNAME.github.io/portfolio/`. For GitHub Free, use a public repository. Replace `USERNAME` with your lowercase GitHub username.
2. Unzip the portfolio and add the files and the `assets/` directory at the repository root. Verify that `index.html` sits at the top level. The empty `.nojekyll` file tells GitHub to serve the static files as written. If your file picker hides it, create a file named `.nojekyll` using GitHub’s **Add file → Create new file** interface.
3. Under **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save.
4. Once GitHub Pages finishes deploying, use **Settings → Pages → Visit site**.

GitHub Pages is public for ordinary personal sites. Review the public-facing biography, CV summary, and institutional contact address before publishing.

[GitHub Pages setup documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

## Edit the live site

1. Open the [repository](https://github.com/mbarbosa23/mbarbosa23.github.io) on GitHub and select the file you want to update.
2. Click the pencil icon and edit the text. Use **Preview** to check the diff.
3. Click **Commit changes…**, write a short commit message, and commit directly to `main`. To review several changes together before publishing, commit on a new branch and open a pull request into `main`.
4. Check the **pages build and deployment** run under **Actions**. After it succeeds, refresh the [live site](https://mbarbosa23.github.io/).

| File | What to edit |
| --- | --- |
| `index.html` | Home page, bio, research projects, publication highlights, and teaching |
| `publications.html` | Journal publications and extension resources |
| `cv.html` | Printable CV summary |
| `styles.css` | Layout, colors, and responsive design |
| `site.js` | Mobile menu and publication filters |
| `assets/` | Site illustrations, fonts, and font licenses |

To add a journal paper, copy an `article.paper` entry in `publications.html`, enter its citation and DOI or publisher URL, and set `data-authorship` to `lead` or `coauthor`. Use the citation year in `data-year` and in the entry’s metadata. The year filter is populated from the entries automatically.

The microscopy and research images are illustrations. The publication page links to publisher or extension records.
