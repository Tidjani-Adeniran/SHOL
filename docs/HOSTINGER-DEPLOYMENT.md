# Hostinger Static Deployment

1. Run `npm ci`, `npm run build`, and `npm run verify:routes`.
2. Archive the contents of `out/`, not the `out/` folder itself.
3. Upload into the dedicated SHOL document root with `index.html` at root.
4. Enable HTTPS and verify `/en/`, French and German nested routes, assets, sitemap and 404 behavior.
5. Do not deploy without approved domain, canonical URLs and launch configuration.

Do not use a blanket SPA rewrite; ordinary static files and trailing-slash directories are sufficient.
