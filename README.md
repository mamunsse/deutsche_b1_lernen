# Deutsch B1: telc exam trainer

A web app for the telc Deutsch B1 exam: complete mock exams, flashcards, grammar and writing practice. It works offline, needs no login and keeps all progress on the device.

## Run it

You need Node 20 or newer.

```bash
npm install
npm start          # http://localhost:3000
npm test           # content and scoring checks
npx playwright install chromium
npm run test:e2e   # browser tests, desktop and phone
```

There is no build step. Everything in `public/` is served as it is.

## Where things are

| Path | Content |
|---|---|
| `public/assets/data/exams/` | Complete mock exams, one file each |
| `public/assets/data/mocktests.js` | Sprachbausteine tests |
| `public/assets/data/writing.js` | Writing tasks with model answers |
| `public/assets/data/sentences.js`, `words.js`, `grammar*.js` | Learning content |
| `public/assets/data/vocab.js` | More words and sentences by topic |
| `public/assets/js/words.js` | The Wörter page |
| `public/assets/js/app.js` | Screens and routing |
| `public/assets/js/exam.js` | Mock exams: practice and simulation |
| `public/assets/js/scoring.js` | Points and pass mark |
| `public/assets/js/audio.js` | Reads listening texts aloud |
| `public/sw.js` | Offline support |

## Add a mock exam

1. Copy `exam1.js` to `exam2.js`, give it the id `exam2` and write new texts.
2. Add it to `exams/index.js`.
3. Add the file to `SHELL` in `public/sw.js` and raise the number in `CACHE`.
4. Run `npm test`. It reports wrong numbering, invalid answers and missing translations.

Write your own texts. Don't copy from telc, Cornelsen or other publishers, because this site is public.

## Deploy

Connect this repository to the Vercel project `deutsche-b1-lernen` (Settings, Git). Every push to `main` then goes live, and other branches get a preview link. To undo a release, use Instant Rollback in Vercel.

## Saved data

Progress is stored in the browser under `b1-lernen-v1`, `b1-schreiben-v1` and `b1-exam-v1`. Don't rename these keys, and don't change existing German sentences without need: their ids are made from the text.
