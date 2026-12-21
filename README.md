# EDEN Initiative for Sustainable Development

This repository builds the static website for [edenisd.org](https://edenisd.org/). It uses the Next.js App Router, TypeScript, React and Tailwind CSS. The 14 public pages, sitemap, crawler instructions, optimised images and security policies are generated together. There is no runtime server, database or secret to configure.

## Deploy from GitHub

1. Review the files in GitHub Desktop. Commit the source, including `app/[slug]/page.tsx`, `scripts/`, `public/assets/` and `package-lock.json`. Push `main` to [Hosea-Miracle/eden_initiative](https://github.com/Hosea-Miracle/eden_initiative). Generated folders are ignored.
2. In Hostinger, go to **Websites → Create site → Web App**. Choose `edenisd.org`, import your Git repository and authorise access to the EDEN repository. Select the following settings in [Hostinger’s GitHub deployment flow](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/).
3. Deploy. Point the domain and its www alias to the site using the DNS details Hostinger supplies. Retain existing email DNS records. Verify [SSL and Force HTTPS](https://www.hostinger.com/support/1583201-how-to-enable-or-disable-https-for-your-website-at-hostinger/) for both hostnames.

| Setting | Value |
| --- | --- |
| Branch | `main` |
| Root | `./` |
| Framework | Next.js, frontend/static |
| Runtime used for the build | Node.js 24.x |
| Package manager | npm |
| Install command if offered | `npm ci` |
| Build command | `npm run build` |
| Output directory | `out` |
| Start command, entry file and production environment variables | Leave empty |

Use the static output and keep `.htaccess` in its root. Avoid a catch-all rewrite to the homepage. Each URL has its own HTML file. The build command runs image generation and security checks around the Next.js build. Running only `next build` skips these steps. Hostinger can automatically redeploy subsequent pushes to the selected branch.

For a temporary preview, set `SITE_PREVIEW=1` in the build environment. Remove it and rebuild for launch. The preview setting requests no indexing. Anyone with the URL can still access a public preview.

## Check the live site

After DNS and SSL are active, run `npm run check:live` with Node 24. It reads the public site, checks HTTP and www redirects, key security headers, robots.txt, the sitemap and each canonical page. If a check fails, verify the deployed output directory and Hostinger settings. Confirm that a missing page returns HTTP 404 and that reloads of [About](https://edenisd.org/about/) and [Knowledge Hub](https://edenisd.org/knowledge/) work. Submit the [sitemap](https://edenisd.org/sitemap.xml) in Google Search Console after verifying ownership.

## Local development

Use Node.js 24 and npm in the repository root.

```sh
npm ci
npm run dev
```

Stop the development server before checking the release.

```sh
npm run build
npm run check
npm audit
```

The build checks the sitemap against the exported pages, unique titles and descriptions, one H1 per public page, canonical and sharing URLs, local links, anchors and responsive image paths. Edit source files and rebuild to update the export. See [PROJECT.md](./PROJECT.md) for the source map and manual checks.

## Security and launch limits

- The build adds [hash-based script restrictions](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html) to each document. Inline styles remain allowed for the UI. Avoid hosting features that rewrite HTML or inject scripts after the build. They can break hydration and search.
- `scripts/hostinger.htaccess` supplies [HTTP security headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html), the www redirect, cache rules and the 404 page. Confirm Hostinger honours them on the live domain. Keep HTTPS available continuously because the policy includes one year of HSTS.
- Use multifactor authentication for GitHub, hosting and DNS. Restrict deployment access. For domain email, configure SPF, DKIM and DMARC with the actual mail provider to [reduce address spoofing](https://www.hostinger.com/support/5394387-official-hostinger-email-addresses/). Website code cannot prevent lookalike domains or fraudulent messages.
- Contact, volunteering, partnerships, newsletter and donation pages are **local previews**. They prepare text downloads only. No messages, subscriptions, applications or payments reach EDEN. Both content security policies block native form submissions. Review those policies and the privacy notice before integrating a backend or payment provider.
- Confirm the registered office, trustee list, registration wording, illustrative project concepts and sample readings with EDEN before announcing the site.
