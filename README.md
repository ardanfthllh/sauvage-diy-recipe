# Sauvage at Home: One DIY Recipe

A make.fun entry for [Sauvage at Home: One DIY Recipe](https://make.fun/c/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82) ($2, closes 11 Dec 2026 13:10 WIB).

The program writes one short DIY recipe that rebuilds the Dior Sauvage
scent at home from its public notes — Calabrian bergamot on top, Sichuan
pepper, lavender and star anise in the heart, ambroxan and vanilla at the
base — with measurable proportions, the order of mixing, maceration time,
the dilution that sets the final concentration, and safety notes.

## How it works

- `main.ts` — entrypoint. Writes the recipe to `/output/entry.txt`
  (or to `$OUTPUT_DIR/entry.txt` when that variable is set, for local
  testing). Stdlib only, no network. It never deletes `/output`: the
  grader mounts that directory, so it only creates it recursively and
  overwrites `entry.txt` inside it.
- `recipe.ts` — the recipe text itself, kept to the gate's 1–1000
  characters. `main.ts` checks that range before writing.

## Run locally

```sh
OUTPUT_DIR=/tmp/sauvage-test node main.ts
cat /tmp/sauvage-test/entry.txt
```

Requires Node 22.18+ (the grader runs Node 22.23.4).

## License

MIT — see [LICENSE](LICENSE).
