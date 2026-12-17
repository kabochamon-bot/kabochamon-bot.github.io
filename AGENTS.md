# Kabochamon site — rules for AI developers (Muse / Codex)

This repository publishes https://kabochamon.com via GitHub Pages.
`index.html` is the top page, `happy.html` is https://kabochamon.com/happy,
learning/game pages live under `games/`, media under `assets/`.

## Source of truth
- This GitHub repository is the source of truth. Local copies held by any AI
  may be older or incomplete; never overwrite a repo file from a local copy
  without first diffing against the current repo version.
- Work on a branch and open a pull request. Never commit directly to the
  publishing branch, never force-push, never delete files unless the owner
  explicitly asks for that exact deletion.
- One task = one branch = one pull request. Do not touch files outside the
  task's area. If another AI is editing the same file, stop and report.
- In every PR description, state: what changed, which files, how it was
  verified (rendered page + buttons actually exercised), and the visible
  sign the owner can check on the live site after merging.

## Never break these
- Never delete `googlef4c2cfc7722406cd.html` (Search Console verification).
- Never replace the root `index.html` with the unpublished school-site
  prototype ("SGI Learning Light"). Same-name `index.html` confusion has
  already overwritten the top page once.
- Static site only: plain HTML/CSS/JS, no build step, no framework, unless
  the owner approves a change of architecture first.
- Children's data stays on the device (localStorage/IndexedDB). No personal
  information, nickname-only rankings, no sending children's dreams or
  declarations to a server or teacher.

## Four languages, always
- Every visible and dynamic string must switch in all four languages:
  Japanese, English, Khmer, Simplified Chinese. Partial coverage is a defect.
- Khmer/Chinese text is a teacher-check draft unless the owner supplies final
  text; mark new Khmer/Chinese as draft in the PR. Never present AI-checked
  text as teacher-confirmed.
- English uses US spelling (Coloring, Favorite).

## Official terms — do not "improve" these
- 二郎神カボチャモン = **Jiro-shin Kabochamon** (never Erlang Shen / Jiro).
- 星犬 = XINGO (en) / ផ្កាយតូច (km) / 星犬 (zh).
- 負けんばい！ = "Overcome!" / តស៊ូតស៊ូ / 绝不认输！
- ヒント (km) = ពាក្យគន្លឹះ. テスト (km) = តេស្ត.
- Chinese name of Kabochamon: 南瓜萌 (never 南瓜兽).
- Messaging stickers ≠ passport stamps:
  Stickers / ស្ទីកគ័រ / 聊天贴纸 vs Stamps / ត្រា / 印章.
- Brand: 「笑顔の力で、カンボジアから世界へ！」 /
  "With the power of smiles, from Cambodia to the world!"
- Soroban brand: 「かずが ともだちになる。」 / "Numbers become your friends."
- Learning entrances (maths corner, word cards, memory picture cards) say
  「▶ 学ぶ」, not 「遊ぶ」. Games say 「遊ぶ」.
- Shop naming on the site: AMAZING CAMBODIA only. Do not add other shop names.
- Charity wording: proceeds will be sent together after the charity ends.
  Never state or imply money has already been sent.
- 「運営について」 stays its own open section outside Goods.

## Character canon (when touching art or story text)
- Kabochamon: orange pumpkin head/body with vertical ridges, round ears,
  green vine/leaves, large eyes, brown nose, cream around nose/mouth,
  no fangs, green leaf collar with gold fruit. Never a bear face,
  never an all-orange face.
- Kabochamon Jr.: orange pumpkin face, small triangle nose, red mouth,
  about half Kabochamon's height. Never swap their faces.
- Mission: 「カボチャモンの使命は、皆に笑顔を贈ること。」
  Favourite food: pumpkin cookies. Birthday: September 21.

## Verification before calling anything done
- Render the page and look at it; exercise every button you touched.
- Check all four language switches, including dynamically generated text.
- Distinguish three states in reports: prepared / merged / live-verified.
  GitHub Pages propagation can lag minutes — re-check before declaring a
  merge failed.
