# Contributing to fxbits / 投稿指南

One effect = one pull request. 提交一个效果 = 一个 PR。

## Checklist / 五件套缺一不可

Create `effects/<your-slug>/` with:

1. `vanilla.html` — single self-contained file, zero dependencies,
   ≤ 8 KB gzipped, respects `prefers-reduced-motion`.
2. `react.tsx` — React component version, no Tailwind requirement.
3. `README.md` — plain-language explanation (Chinese first) + parameter table.
4. `prompt.md` — a prompt that recreates the effect in an AI coding tool.
5. `meta.json` — copy an existing one and fill every field.

## Rules / 规则

- Original code only. Borrow ideas, write your own implementation.
  代码必须原创，可以借鉴创意，不能搬运他人源码。
- No scroll hijacking, no fullscreen overlays blocking content.
  不劫持滚动，不做挡内容的遮罩。
- Mobile must stay smooth; heavy effects must degrade.
  移动端要流畅，重效果必须能降级。
- Run `npm run check` before opening the PR. 提 PR 前先跑检查。

## meta.json fields

`slug, nameZh, nameEn, category, difficulty (1-3), tags, deps,
mobile, reducedMotion, descriptionZh, descriptionEn`
