# Releasing

Each skill has its own version, changelog and tag. One repo, two release trains.

| Skill | Version file | Changelog | Tag format | Package |
|---|---|---|---|---|
| `branded-video-pipeline` | `skills/branded-video-pipeline/VERSION` | `skills/branded-video-pipeline/CHANGELOG.md` | `branded-video-pipeline-v1.1.3` | `branded-video-pipeline-v<version>.zip` |
| `zen-deck` | `skills/zen-deck/VERSION` | `skills/zen-deck/CHANGELOG.md` | `zen-deck-v1.0.0` | `zen-deck.skill` |

Use [semantic versioning](https://semver.org). A bug fix bumps the third number. A new feature or a new motion style bumps the second. A change that breaks an existing brand kit, theme or workflow bumps the first.

## Steps

1. **Make your change** on a branch.
2. **Bump the version.** Edit the skill's `VERSION`.
3. **Add a changelog entry.** Put a new `## <version>` heading at the top of the skill's `CHANGELOG.md`. Write what changed for the user, in plain words.
4. **Package.** Run:
   ```bash
   bash scripts/package-all.sh
   ```
   This rebuilds `guide.html`, `services.md` and `style-index.md`, rewrites the version in `INSTALL.txt`, and writes the packages to `dist/` and to `~/Downloads`.
5. **Validate.** Run:
   ```bash
   bash scripts/validate.sh
   ```
   It must print `All checks passed.`
6. **Check the tree.** Run `git status`. Commit anything the packaging changed, such as `INSTALL.txt` or `guide.html`.
7. **Commit and merge** to `main`.
8. **Tag the release.** Use the skill's own tag, never a bare `v1.2.3`:
   ```bash
   git tag branded-video-pipeline-v1.1.3
   git push origin main --tags
   ```
9. **Publish a release with the package attached:**
   ```bash
   gh release create branded-video-pipeline-v1.1.3 \
     dist/branded-video-pipeline-v1.1.3.zip \
     dist/branded-video-pipeline-v1.1.3-INSTALL.txt \
     --title "branded-video-pipeline 1.1.3" \
     --notes-file <(sed -n '/^## 1.1.3$/,/^## /p' skills/branded-video-pipeline/CHANGELOG.md | sed '1d;$d')
   ```
   For zen-deck, attach `dist/zen-deck.skill`.

## Before you push

- Open the generated guide in a browser: `open skills/branded-video-pipeline/guide.html`.
- Confirm no brand kit, logo, key or personal path crept in. `scripts/validate.sh` checks the common cases. It can't judge a logo file, so look at `brand/logo/`.
- Keep `SKILL.md` descriptions at 1,024 characters or fewer. The packaging scripts refuse a longer one.

## Tags before the move

The first four `branded-video-pipeline` tags (`-v1.0.0` to `-v1.1.2`) come from the private repo where the skill began. This repo carries that history, with the commits rewritten to use a GitHub noreply address.

## Distribution outside GitHub

The article links to copies of both skills on Google Drive. Those links point to fixed file IDs and don't update on their own. After a release, replace the Drive files by hand if you want article readers to get the new version. Until then, the Drive copy of `branded-video-pipeline` stays at 1.1.2, and its `INSTALL.txt` heading still says 1.1.1.
