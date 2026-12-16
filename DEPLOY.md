# Publishing adithyen.xyz

The production site belongs to the GitHub repository `adithyen/adithyen.xyz`. It keeps editable source on `main` and serves generated files from the root of `gh-pages`.

## Run the production checks locally

```sh
npm ci --include=dev
npm run build
npm run check
npm start
```

Follow the server address printed by the last command. To review the public destinations used throughout the site, run `node scripts/check.mjs --list-external`.

## Publish changes

After committing and pushing your changes to `main`, run `npm run deploy` from the source checkout. This command rebuilds, checks all generated pages and pushes the output to the dedicated publishing branch using your local Git credentials. It creates a normal commit on top of the previous deployment, including a `CNAME` file for the custom domain. If a concurrent deployment wins the push, review the latest source and deploy again.

## GitHub Pages and DNS

1. In the new repository's **Settings → Pages**, choose **Deploy from a branch** and select `gh-pages` and `/ (root)`.
2. Set the custom domain to `adithyen.xyz` in the same repository. A repository administrator can also verify ownership in the GitHub account's Pages settings using the TXT record GitHub supplies. [GitHub Pages domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
3. In the DNS zone for `adithyen.xyz`, configure the following records. Namefi is the authoritative DNS provider as of December 11, 2026. Replace the apex web address when switching traffic. Preserve mail, ownership-verification and unrelated records.

   | Name | Type | Value |
   | --- | --- | --- |
   | `@` | A | `185.199.108.153` |
   | `@` | A | `185.199.109.153` |
   | `@` | A | `185.199.110.153` |
   | `@` | A | `185.199.111.153` |
   | `www` (for a www alias) | CNAME | `adithyen.github.io` |

4. After the DNS check succeeds and the certificate is issued, enable **Enforce HTTPS**. Open the homepage, a project page and an unrecognised path. The last should return HTTP 404 and display the site's custom error page. [GitHub’s domain configuration guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Search ownership and sharing

1. In Google Search Console, add the **Domain** property `adithyen.xyz`. Add the TXT value supplied for this property to its DNS zone, then select **Verify**. Keep the verification record after setup. [Google's ownership verification guide](https://support.google.com/webmasters/answer/9008080)
2. In the property's **Sitemaps** report, submit `https://adithyen.xyz/sitemap.xml`. URL Inspection shows the status of individual URLs and the fetched HTML. [Google Search Console](https://search.google.com/search-console/about)
3. In Bing Webmaster Tools, add or import the same site, complete ownership verification, and submit the same sitemap. [Bing Webmaster Tools](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed)
4. Check the public page URLs using the Schema.org validator. Test a homepage and a project share in LinkedIn's Post Inspector to refresh the cached title, description and preview image. [Schema Markup Validator](https://validator.schema.org/) · [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
