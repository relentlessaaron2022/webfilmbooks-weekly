# Relentless Aaron — Email Blast & Press Release Strategy Spec
**Date:** December 2, 2026
**Owner:** Relentless Aaron
**Status:** Ready for execution

---

## 1. The Asset: Email List Inventory

| Source | Count | Quality | Notes |
|---|---|---|---|
| Cold list (Clarity target_list.csv) | 1,001 | Active | Currently used for ads |
| Yahoo address-book exports (2017, 2018) | ~12,000 combined | Dead weight | Facebook-scraped personal contacts from Superstar Magazine / club promo era. No opt-in, no engagement data. High spam-trap risk. |
| Mailchimp export (~2020) | ~1,200 | Semi-viable | FB 10k-follower era. People clicked links or joined groups. Needs re-permission flow. |
| Conyers RV-era list | ~300 | Low | Scraped from local business directories. |
| **Estimated unique total after dedup** | **~13,000–15,000** | | |

**Hard rule:** Do NOT blast the Yahoo dumps. They will torch domain reputation in week one.

---

## 2. Delivery Infrastructure: Amazon SES

- **Essentials plan (new account default):** $0.16 per 1,000 emails, no monthly fee
- **À la carte:** $0.10 per 1,000 emails, no monthly fee (switch anytime, first switch takes effect immediately)
- **Cost for 15,000 emails:** ~$2.40 (Essentials) or ~$1.50 (à la carte)
- **Sandbox mode:** 250 emails/day to verified addresses only. Request production access to unlock volume.
- **Why not Gmail:** Caps at 100–500/day, throttles or suspends blast patterns.
- **Why SES over Mailchimp for this list:** Mailchimp rejects imports without documented consent (double opt-in). SES has no consent police — you own authentication (SPF, DKIM, DMARC) on your domain.
- **LLM role:** Claude Code / Grok bots write personalization and copy. SES is the pipe. One Python script ties them.

---

## 3. The Blast: Structure & Cadence

### Email structure (one email, three jabs)
Each blast contains three newsletter entries. Every entry has:
1. A 2–3 sentence summary of that newsletter's value
2. A link to the full newsletter
3. Proprietary advertisement placed inside the newsletter itself (bamboo sheets, food plates, marketing package)

**The three newsletters:**
- **webfilmbooks-weekly** — compiled TLDR digest (AI, creator, business tool intel). Repo: github.com/relentlessaaron2022/webfilmbooks-weekly
- **Relentless Times** — news desk pulling BLACK INFORMATION NETWORK, Reddit, X, Facebook, TikTok, YouTube, Instagram. Working doc in Drive (stub template, needs rebuild).
- **GitHub Report** — github-report-newsletter.html in Drive (2.2 MB, Nov 21). Free-resource curation.

### Cadence strategy
1. **Month 1:** One blast to full ~15,000. Track unsubscribes/complaints.
2. **Month 2:** Second blast. Non-responders get a third touch.
3. Frequency ramps only as the list "accepts" you: monthly → bi-weekly → weekly.
4. Copy frame: "We're sending three emails. We're building an inner circle to share resources and build community. Subscribe if you want in."

### Suppression handling
- Unsubscribe or "stop emailing me" → remove immediately, log reason.
- Everything else stays. Silence = acceptance.

---

## 4. The Curation Pipeline (zero additional cost)

**MAILROOM** (Grok Bot, running) owns stages 1–2 as of this morning:
1. **Ingest** — Gmail API pull from subscribed senders (TLDR AI, TLDR IT, TLDR DevOps, TLDR InfoSec, The Code, Medium Daily Digest, F6S, Tim Ferriss, etc.) into staging.
2. **Extract** — LLM pass keeps only items touching catalog, masters, pictures, tools, hustle, exit. Drops the rest.
3. **Strip & rewrite** — Regex kills sponsor blocks, promo footers, tracking pixels. Second LLM pass rewrites each surviving item in Relentless voice (short punchy lines, what it means for the hustle).
4. **Assemble** — Cleaned items into the Relentless Times template with dynamic cover + proprietary ads on designated pages. Export PDF/HTML.
5. **Distribute** — Push to webfilmbooks-weekly repo, trigger email blast via SES.

All LLM compute runs on existing subscriptions (Claude Code, Grok bots, local Ollama). No new paid tools.

---

## 5. Press Release Distribution (free tier)

No open-source PRWeb clone exists on GitHub. Free publishing sites host your release with a permanent URL:

| Site | Free Tier | Catch |
|---|---|---|
| **PRLog** | Unlimited releases, 500 words, 2 plain links, company pressroom, RSS | Ad-supported page; syndication is paid ($29+) |
| **OpenPR** | 1 release per 30 days, image + 3 links | Editing/deleting costs €10 |
| **PR.com** | Free basic package | Regional paid channels from $60 |
| **IssueWire** | First release only | Paid from $21 |
| **PRFree** | Free publish, permanent URL, no credit card | On-site only, no wire distribution |
| **1888PressRelease** | Basic hosting | Free or $15 |

**Key limitation (verified Nov 2026):** None of the free options email your release to journalists or place it on a chosen news outlet. They give you a hosted page and a link to share. For real wire reach: EIN Presswire ($149/release), PRWeb ($120+), Newswire.com ($399+).

**RAIN task:** Draft the full press release (headline, body, media contact, boilerplate) covering the Relentless Times launch + the three-newsletter resource drop + the 15k-person community build. Draft only — nothing publishes without Relentless approval.

**Recommended free path:** PRLog for the permanent hosted page + RSS, cross-link from the GitHub report and Relentless Times issues. Use the LLM-native press release template (Actual Agency, open source, Aug 2025) so AI search engines can parse and cite it.

---

## 6. Open Items for Muse

1. Rebuild the Relentless Times Google Doc template (currently a 1 KB stub).
2. Confirm SES production access request is filed (sandbox blocks volume).
3. Dedup the 15k list and export clean CSV for SES import.
4. Write the three-email sequence (blast 1, blast 2, blast 3) in Relentless voice.
5. PRLog account creation + first release draft from RAIN.
6. Decide: does the proprietary ad rotate per newsletter or stay fixed across all three?

---

*Spec compiled from Dec 2, 2026 voice session. Hand to Muse for build.*
