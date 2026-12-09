# Deploy Trailhead

Trailhead builds to static HTML, CSS, JavaScript, and public assets. A static host can serve the `dist/` directory.

## Build for your site URL

For a custom domain or a site at the root of your host, use the standard build.

```sh
npm ci
npm run build
```

For a site served from a path such as `https://example.com/portfolio/`, pass that path with its leading and trailing slash.

```sh
npm ci
npm run build -- --base=/portfolio/
```

Use the same build command whenever you publish changes. If you configure the host from a Git repository, set its install command to `npm ci`, build command to the appropriate command above, and output directory to `dist`. For GitHub Pages on a project URL, use the repository name as the base path and publish `dist/` as the Pages artifact. For a manual upload, upload the contents of `dist/` to the site’s web root or its configured subdirectory.

## Contact delivery

Edit `profile` in `src/data/portfolio.js`. Set `email` to the address that should receive messages. Visitors can then open a draft in their email app. The sample `example.com` address shows a local demo confirmation.

For direct submission, set `profile.formEndpoint` to a same-origin or CORS-enabled HTTPS endpoint. Trailhead sends `name`, `email`, and `message` in a `multipart/form-data` POST and treats a successful HTTP response as confirmation. The endpoint handles message delivery. Keep any provider keys in the service’s server-side configuration.

## Check the deployed site

- Open the deployed URL at desktop and mobile widths. Walk in both directions, then use the trail controls to reach the sign and cabins. Confirm the résumé opens from the sign.
- Enter the Workshop to check project links, then close it and continue to the Post Office.
- Check that the contact form opens an addressed draft or that your configured endpoint accepts a test submission. Test any configured project and social links.
- Preview a root build with `npm run preview`. For a subpath build, start the preview with the same base, such as `npm run preview -- --base=/portfolio/`, and open `http://localhost:3000/portfolio/`.
