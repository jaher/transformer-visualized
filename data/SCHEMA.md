# Spaces catalog exports

The four arrays below are the sole catalog inputs. The app reads them directly.
Each entry supplies a name, family, year, sourceLabel and sourceUrl. URLs are
preserved as exported, including HTTP links. The app displays source verification
metadata as recorded in the export.

| File | Count | Route key | Display fields |
| --- | ---: | --- | --- |
| attention.json | 120 | attention-{id} | tagline, formula, complexity, stateNote, adopters, tradeoff, kernelNote, role, exactness, maturity, verification |
| techniques.json | 76 | techniques-{slug} | mechanism, formula, tradeoff, usedIn, status, verified |
| kv-cache.json | 48 | cache-{slug} | mechanism, shrinks, claim, phase, training, risk, impl, verified |
| architectures.json | 12 | architectures-{slug} | mechanism, formula, tradeoff, usedIn, status, verified, prominence |

Section prefixes keep related entries distinct even when their slugs or names
overlap. Family identifiers belong to the corresponding section. The shared
positional identifier appears in both attention and techniques.

The app maps tagline or mechanism to the introduction. Adopter filtering
searches adopters, usedIn or impl as text. Comparisons omit rows absent from
all selected entries and show a dash for missing cells. The cache claim and
its qualifications are displayed together. No compression factor or formula
is inferred for missing data. Interactive calculators use visitor inputs.

Run `node tests/data.cjs` to check counts, every family distribution, required
fields, route uniqueness and URL format. The browser test checks each rendered
record against these files.
