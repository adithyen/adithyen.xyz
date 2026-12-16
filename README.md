# Adithyan H · adithyen.xyz

Personal portfolio and project archive for [Adithyan H](https://adithyen.xyz/). The homepage pairs a circuit-bench photograph with selected software projects. Each project has a permanent page, a narrative, original photographs or interface captures, and links to the relevant code, demos and releases.

## Local preview

Use Node.js 22 or later.

```sh
npm ci --include=dev
npm run build
npm run check
npm start
```

Open [the local preview](http://127.0.0.1:4173/). Set `PORT` to choose a different loopback port. Run `npm run build` after editing and refresh the page. The build replaces `dist/`, which is generated and excluded from Git.

## Content

- Edit [person.mjs](content/person.mjs) for the biography, email, education, roles, achievements, contributions and credentials. Record the status of each role and include a dated source where one is available. Profiles with a public URL link out. A handle without a URL provides a copy action.
- To publish a current CV, add a reviewed PDF under `public/media/person/` and a descriptive link to it in the About template in [pages.mjs](src/pages.mjs). Review the document for private contact details first.
- In [projects.mjs](content/projects.mjs), use an existing project as the shape for a new entry. Pick a permanent, unique lower-case slug with hyphens. Use `section()` for the challenge and engineering choices, document individual and team credit in the role and text, and include the repository name and any live or demonstration links.
- Save reviewed WebP images in `public/media/projects/<slug>/`. Use `shot()` with the filename stem, pixel dimensions, alternative text and caption. The first photo drives the cover, archive thumbnail and social preview. Keep personal records, identifiers and private locations out of captures. Smaller image variants are generated at build time.
- Review the project's GitHub Releases page before adding a release snapshot. Record the exact tag, date and asset filenames. Use `prerelease: true` for a preview. Omit assets for a source-only tag. Review important past releases individually. The archive links to full release histories. Updates are editorial so an upstream rename or unreleased build cannot silently change the site.
- Set the homepage selection and bench order in [site.mjs](src/site.mjs). The bench labels in [pages.mjs](src/pages.mjs) describe those photographs. Keep the labels paired with the corresponding projects.

## Site design and build

The typography uses locally served DM Sans and Instrument Serif with a warm paper background, cobalt annotations and a custom AH mark. The bench viewer uses a short, user-initiated transition and honours reduced motion. The primary navigation, project pages, captions and contact details are HTML.

[The build](scripts/build.mjs) renders static pages, responsive images, previews, icons, a sitemap, robots directives and a custom error page. [Layout](src/layout.mjs) manages canonical addresses, page metadata and the linked identity graph. [Preview rendering](src/preview.mjs) converts the display type to paths using OpenType.js and composites the project photographs with Sharp. These dependencies run only during the build.

## Checks and publication

`npm run check` checks the built links, fragments, image references, social preview sizes, headings, metadata, structured data syntax, sitemap and crawler rules. `npm run check -- --online` also checks external destinations. Some profile services require a signed-in browser. Recheck the exact link there when a service returns a bot challenge.

Push source changes to `main`, then run `npm run deploy` to publish the checked site to this repository’s `gh-pages` branch. [Deployment and search verification](DEPLOY.md) covers custom DNS, HTTPS, Google Search Console and Bing.
