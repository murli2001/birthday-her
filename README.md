# Birthday Surprise for Swati

A personal, PIN-locked birthday website — scroll through wishes, a letter, cake, photos, music, and a final gift.

## Quick start

```bash
npm install
npm run dev
```

Open the local URL, tap the landing screen, enter PIN **2206**, then scroll through all sections.

## Customize

Everything lives in **`src/content.ts`**:

| Field | What to change |
|--------|----------------|
| `letter.*` | Your personal message |
| `herPhotos` | 2 photos of her (captions + file paths) |
| `ourPhotos` | 4 photos of you both |
| `gift.*` | Final surprise text |
| `wishes.web3formsAccessKey` | Your Web3Forms key — so her wishes email you |
| `signature` | Your name |

### Adding your photos

1. Drop your images into:
   - `public/photos/her/` → `1.jpg`, `2.jpg`
   - `public/photos/us/` → `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg`
2. Update the `src` paths in `content.ts` (e.g. `/photos/her/1.jpg`).
3. Edit captions in the same file.

You can delete the placeholder `.svg` files once your photos are in place.

## Deploy to GitHub Pages

1. Create a new GitHub repo and push this project.
2. If your repo is **`username/repo-name`**, set the base path in `vite.config.ts`:

   ```ts
   export default defineConfig({
     base: '/repo-name/',
     plugins: [react()],
   })
   ```

3. Add `.github/workflows/deploy.yml` (included) — or in repo **Settings → Pages**, set source to **GitHub Actions**.
4. Push to `main`. Your site will be at `https://username.github.io/repo-name/`.

## Sections

1. Minimal landing (no spoilers)
2. PIN lock (2206)
3. Birthday hero — Happy Birthday, Swati
4. Make a wish (blow the candle)
5. Love letter
6. Cut the cake (drag to slice)
7. **Just for you** — 2 photos of her (click camera to reveal)
8. Cat celebration
9. **Our beautiful story** — 4 photos together
10. Spotify — [Perfect by Ed Sheeran](https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v)
11. Gift box (demo — replace message in `content.ts`)
12. **Make your 4 wishes** — private for her; emailed to you (see below)

### How you receive her 4 wishes (secret)

She'll see copy saying you won't know — but when she taps **"Lock my wishes away"**, all 4 wishes are **emailed to you** via [Web3Forms](https://web3forms.com) (free, no backend needed).

**Before sharing the site:**

1. Go to [web3forms.com](https://web3forms.com) and enter **your email**
2. Copy the **Access Key**
3. Paste it in `src/content.ts` → `wishes.web3formsAccessKey`

That's it. When she submits, you get an email with all 4 wishes. She only sees "Your wishes are sealed — he'll never find out."

## Build

```bash
npm run build
npm run preview
```
