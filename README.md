# Antikotel

Website of the Antikotel festival. Next.js, TypeScript and Tailwind CSS.

```
npm install
npm run dev
```

## Preparing the next year

1. Copy the folder `content/2027` to `content/2028`.
2. In `content/index.ts` change `./2027` to `./2028`.
3. Go through the files in `content/2028`:

| File         | What is in it                                               |
| ------------ | ----------------------------------------------------------- |
| `theme.ts`   | the three colours, the logo with the number, the main image |
| `info.ts`    | year, number of the festival, dates, contacts, partners     |
| `lineup.ts`  | bands and how their labels are arranged                     |
| `program.ts` | days, stages and times                                      |
| `tickets.ts` | tickets, prices and links to buy them                       |
| `kids.ts`    | text and photos of the kids program                         |
| `faq.ts`     | questions and answers on the home page                      |
| `images/`    | logo, main image and photos                                 |

Everything else (menu, waves, number of bands on the home page, size of the labels, hours in the
program) adapts by itself. The main image is placed for a tall picture with a transparent
background. If the new one has a different shape, move it in `components/Hero.tsx` and
`app/[locale]/lineup/page.tsx`.

Texts in [square brackets] are still missing, for example `[Telefon]` in `info.ts`.

## Where things are

- `content/texts`: menu, buttons and other texts that stay the same every year
- `content/about`: text and photos of the page about the festival
- `app/[locale]`: pages
- `components`: parts used on more pages, and parts that need to run in the browser
- `app/globals.css`: fonts, sizes and animations

Every text has a Czech (`cs`) and an English (`en`) version.
