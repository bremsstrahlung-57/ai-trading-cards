# ModelDex

Browse AI models as trading cards, follow releases on a timeline and compare up to three models side by side. The collection includes 93 cards across seven tiers.

## Run locally

Use Node.js 22 or 24 and npm. The collection ships with the repository, so local development needs no API keys.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run lint` to check the code and `npm run build` followed by `npm start` to preview a production build.

## Publish the site

Deploy the repository root as a Next.js app on Vercel or another Node.js host. Use `npm ci` to install, `npm run build` to build and `npm start` to serve on a Node.js host.

Set `SITE_URL` **before building** to the public origin, including `https://` and no path. On Vercel, the production hostname is the default. Set `SITE_URL` to use a custom domain. Rebuild when the domain changes.

Development, Vercel previews and builds without a public origin request no indexing. For previews on other hosts, leave `SITE_URL` unset. Check the published homepage, `/robots.txt`, `/sitemap.xml` and `/opengraph-image` after deployment. Only the homepage has a public URL. Filters, comparisons and model details run on that page.

## Understanding the cards

- **Tiers** reflect editorial judgments about influence, accessibility and capability at release. Origin groups early milestones separately.
- **Power** is a ModelDex rating. It uses a benchmark score and capability bonuses when available, or a curated estimate otherwise.
- **AA Index** refers to the Artificial Analysis Intelligence Index. A dash means the score is unavailable in this catalog.

The catalog uses a saved [OpenRouter](https://openrouter.ai/models) snapshot, [Artificial Analysis](https://artificialanalysis.ai/models) benchmarks and manually curated entries. Prices, availability and scores can change. Check the linked sources before making a decision.

## Contribute

See [CONTRIBUTIONS.md](CONTRIBUTIONS.md) for the catalog workflow and checks. See the [changelog](CHANGELOG.md) for project history.

## License and attribution

The project code is available under the [MIT License](LICENSE). [LobeHub icons](public/logos/LICENSE.txt) and the [Geist](public/fonts/LICENSE.txt), [Unbounded](public/fonts/unbounded-OFL.txt) and [Space Mono](public/fonts/spacemono-OFL.txt) fonts retain their own notices. Third-party names, trademarks and source data remain subject to their owners’ terms.
