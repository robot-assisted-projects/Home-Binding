# Working on Home Binding

The site is a static React application built with TypeScript and Vite. It has no backend, accounts, API keys or database. The book diagrams are inline SVG. Fonts and icons ship with the build.

## Run it

Use Node 22.13 or later (tested on Node 24) and run these commands in the repository root.

```sh
npm ci
npm run dev
```

Open the address Vite prints. The home page shows the technique catalog. Try the beginner’s guide, filter to sewn bindings, then select two techniques for comparison.

## Verify a change

```sh
npm test
npm run build
npm run test:browser
```

The first command checks the content, search, filters, selection and display formatting. The build checks TypeScript and writes a static site to `dist/`. The browser suite serves that build on port 4173 and exercises desktop and phone layouts in Chromium. Run the build again after source edits. The suite uses system Chromium on Linux when available. If needed, install the test browser once with `npx playwright install chromium`.

Serve the contents of `dist/` from any static web host. Relative assets and hash routes such as `#/technique/pamphlet` work under a subdirectory without a server rewrite.

## Where changes belong

| Change | Files |
| --- | --- |
| Update a project, its prices, gear or steps | One file under `src/data/techniques/` |
| Change the order or add a technique | `src/data/catalog.ts` |
| Adjust family descriptions, tool substitutions and glossary entries | `src/data/learning.ts` |
| Change available measurements and labels for the data | `src/domain/technique.ts` |
| Change comparison rows or their order | `src/domain/comparison.ts` |
| Change filtering or search behavior | `src/domain/discovery.ts` |
| Change how time or cost displays | `src/domain/format.ts` |
| Redesign a single screen | Its component and stylesheet in `src/features/` |
| Edit book diagrams or shared controls | `src/ui/` |
| Change typography, colors or base layout | `src/styles/base.css` |
| Change routes or wire screens together | `src/App.tsx` |

The data and domain modules have no React dependencies. The catalog passes the same technique records to the list, project pages and comparison table. Adding a comparison row for an existing field requires a label and a value function in the comparison module. New information that every technique needs belongs in the shared type first. TypeScript then flags incomplete guides.

### Add a technique

1. Copy an existing technique module and give it a unique, permanent lowercase ID. Use hyphens between words. Keep step titles unique within the project.
2. Update the project, paper format, workspace, price ranges and tradeoffs. Count both sides as pages. Record active minutes separately from any drying time. Tool ranges describe total reusable equipment at each level. Supplies cover the quantity consumed by one example book. Treat prices as approximate US dollars.
3. Import the record in `src/data/catalog.ts` and place it beside the other members of its family. The card, filters, guide page and comparison picker all use this list.
4. Customize the diagram in `src/ui/BookArt.tsx` as needed. A new ID has a generic book illustration until it receives its own artwork.
5. Run the checks above. Before publishing a project, confirm the materials, prices, sequence and safety details with a physical trial.

Saved techniques, comparison choices and completed steps use local browser storage when available. Bookmarks use technique IDs. Progress uses the project ID and step title, so renaming a step clears its previous check mark. Site content stays in the repository.

## GitHub Pages

[Home Binding](https://robot-assisted-projects.github.io/Home-Binding/) publishes from the root of the `gh-pages` branch. Keep **Settings → Pages → Deploy from a branch** set to that source. Make all content changes on `main`. Treat `gh-pages` as generated output.

On each push to `main`, [Publish Home Binding](.github/workflows/pages.yml) tests and builds the source with read-only access. A separate publishing job copies the output to `gh-pages`, preserves any custom domain file and checks that the public `version.txt` matches the source commit. The workflow uses the built-in Actions token. Superseded builds skip publication so older work cannot replace a newer push.

To retry a failed build, open **Actions → Publish Home Binding → Run workflow** and select `main`. For deployment issues, check the **pages build and deployment** run for the generated commit. A direct guide link such as `/Home-Binding/#/technique/pamphlet` should load after a refresh.
