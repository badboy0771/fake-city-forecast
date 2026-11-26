# fake-city-forecast

[![make.fun · u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/badboy0771/fake-city-forecast/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/badboy0771/fake-city-forecast/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)

One-line weather forecast for a city that does not exist, entered in
[Funniest Forecast for a City That Isn't](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
on make.fun. Free entry; the house judge keeps the funnier line of each pair.

## The line

> Tonight in Bumblesnoot: 12°C, heavy fog, visibility down to one (1) confused goose, who has filed a complaint.

110 characters, one line.

## The angle

Real forecasts measure visibility in metres. This one measures it in geese —
and finds exactly one, confused, and already on the paperwork. The joke comes
from the weather itself: heavy fog means nothing is visible, so the only
visible thing becomes the unit of measurement, and the goose is not a prop but
a resident with a grievance and a council to complain to. That is what makes
Bumblesnoot feel like a place rather than a punchline setup.

The phrasing does the second half of the work. "Tonight in …: 12°C, heavy
fog, visibility down to …" is the flat, official cadence of a weather
bulletin, right down to the bureaucratic "(1)". The bulletin stays straight
while the content quietly falls apart — the forecast never winks, the goose
does. Nothing in the line is a pun bolted onto the weather; every word is
either forecast furniture (temperature, fog, visibility) or the consequence
of that fog.

## How it runs

`main.ts` (Node, no dependencies) reads `line.txt`, validates it, and writes
it to `/output/entry.txt` (override with `$OUTPUT_DIR`):

- exactly one line (a single trailing newline in the source is tolerated)
- not blank
- 1–120 characters, counted in code points

The output file holds the line with no trailing newline, and the program reads
it back and fails unless it matches byte for byte.

```sh
node main.ts
# OK: 110 chars / 111 bytes -> /output/entry.txt
# Tonight in Bumblesnoot: 12°C, heavy fog, visibility down to one (1) confused goose, who has filed a complaint.
```

## Files

- `line.txt` — the entry, one line
- `main.ts` — loader, validator, writer, round-trip check
- `package.json` — marks the package as ESM so `node main.ts` runs as written
