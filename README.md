# LearningHub

A frontend-only educational resources website built with React, TypeScript and Vite.

## Run in VS Code

1. Extract the `LearningHub.zip` folder.
2. Open the `LearningHub` folder in Visual Studio Code.
3. Open the VS Code terminal (**Terminal → New Terminal**).
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Add your SuperProfile links

Open `src/resources.ts`.

Each resource has a `url` property. Replace the empty string with its real SuperProfile URL:

```ts
url: "https://superprofile.bio/your-real-resource-link"
```

When a URL is added, the resource card automatically displays a working **Get this resource** link that opens in a new tab. Until then, it displays **Link will be added soon**.

## Customize resources

Edit the `resources` array in `src/resources.ts` to add, remove or update resource cards. Keep each `id` unique.

## Build for production

```bash
npm run build
```

No login, account creation, backend, database or payment integration is included.
