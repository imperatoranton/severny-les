# Translate Russian documentation to English

## Plan

- [x] Confirm the repository's non-English user-facing content is Russian.
- [x] Translate Russian prose in every Markdown document into natural English.
- [x] Preserve links, Markdown structure, technical meaning, filenames, and license text.
- [x] Review for missed Russian text and verify the diff/check results.

## Review

Translated all Russian prose in the Markdown documentation. Preserved links, Markdown structure, filenames, technical key labels, and license text. `git diff --check` passes; the only remaining Cyrillic characters are the Russian-layout key legends `Г` and `О`.

## UI translation review

- [x] Translate the requested HTML UI fallback text and page metadata.
- [x] Make the Russian locale display the existing English dictionary column without changing keys or other locales.
- [x] Verify the requested files with `git diff --check` and a remaining-Cyrillic review.

The requested HTML files now display English for the default/Russian locale. Localization keys, placeholders, and non-English locale columns were preserved.

The wheel page also contains an older embedded setup iframe with legacy Russian
text outside the primary localized UI; that hidden legacy template was not
rewritten in this pass.

## Follow-up

- [x] Translate the remaining legacy wheel setup text.
- [x] Verify the existing Git remote and fetch configuration.

The legacy wheel controls, lens panel, finish/crash screens, and audio
accessibility label were translated to English. Git is configured with `origin`
at `https://github.com/imperatoranton/severny-les.git`, tracking `origin/main`;
`git fetch --dry-run origin` completed successfully.
