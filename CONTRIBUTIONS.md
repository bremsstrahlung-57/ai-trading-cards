# Contributing to ModelDex

## Run locally

Use Node.js 22 or 24 and npm. The collection ships with the repository, so local development needs no API keys.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run lint` to check the code and `npm run build` followed by `npm start` to preview a production build.

Create a branch for your change. Keep each pull request focused and describe what a visitor can do differently.

## Add or correct a model

1. Check the provider’s release notes or model documentation. Include source links in the pull request. Distinguish a model release from a batch endpoint or pricing variant.
2. Edit `scripts/curate-models.mjs`. The script reads the OpenRouter snapshot in `output.json` and writes `src/data/models.json`. Keep manual corrections in the script so they survive regeneration.
3. Use a stable model ID. Check the release date, modalities, token limits, pricing units and benchmark variant. Leave unavailable measurements unknown. If the AA Index is missing, explain the editorial power estimate.
4. Power determines the tier automatically. Only add an `originTitle` for a major historical milestone. Write a short, complete `tierReason` for the card preview. Explain the model’s significance without inventing adoption figures.
5. Verify the model page on Artificial Analysis before adding its URL slug to `src/lib/artificial-analysis.ts`. If there is no dedicated page, keep the directory fallback.
6. Run `npm run curate` and review the generated changes. Card numbers follow release order. Include the generated catalog in the same pull request.

## Check the result

- Run `npm run lint` and `npm run build`.
- Check search, tier filters, both timeline directions, model details and a comparison. For visual changes, check both themes on a phone-sized screen and a desktop. Include screenshots.
- For deployment changes, verify the canonical URL, robots rules, sitemap and link preview using the production build.
- Add a short entry under **Unreleased** in [CHANGELOG.md](CHANGELOG.md) for user-facing changes.

Keep credentials and local configuration out of commits. Include license notices for any new assets.
