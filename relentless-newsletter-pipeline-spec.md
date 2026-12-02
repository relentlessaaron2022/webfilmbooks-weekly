# Relentless Newsletter Pipeline — Master Spec
**Owner:** Relentless Aaron | **Hand-off target:** Muse | **Cost:** $0 (in-house only)

---

## 1. The Three Assets

### 1.1 webfilmbooks-weekly (compiled digest)
- **Repo:** https://github.com/relentlessaaron2022/webfilmbooks-weekly
- **What it is:** One newsletter that curates ALL incoming newsletters (TLDR AI, TLDR IT, TLDR DevOps, TLDR InfoSec, and any others landing in the inbox) into a single neat package.
- **Status:** Created Dec 2, 2026. PR #1 contains the WEBFILMBOOKS Weekly site. PDFs get added alongside it at distribution.
- **Cadence:** Weekly.

### 1.2 Relentless Times (news desk)
- **Google Doc template:** https://docs.google.com/document/d/1JDbO26znSMTu7RWDWxv5XOnLgbkWq3mWh7rTTJIpcQU
- **Grok Bot:** "Relentless Times (Early Morning News)" — hunts issue clusters across BLACK INFORMATION NETWORK, Reddit, X, Facebook, TikTok, YouTube, Instagram. Max 5 items per pass. Each item tagged PRIMARY/SECONDARY with a one-sentence use, source URL, and a "do this by tonight" line.
- **Issue clusters it hunts:** Publishing (backlist payouts, ISBN/distributor terms, AI training on novels, rights reversions), Music (collection societies, voice-clone splits, distro), Picture (vertical/micro-drama marketplaces, animation tool costs, clip monetization), Tools (local/self-host policy changes), Hustle (Atlanta cash, resale platforms, client SEO/credit), Exit (visa rules, remote-income banking), Street (catalog theft, deal collapse).
- **Requirements:** Dynamic cover. Weekly release. Published to GitHub. Proprietary ad on every issue/page — bamboo sheets, food plates, or the marketing package.
- **Status:** User has NOT yet seen a live issue. First priority: produce one.

### 1.3 GitHub Report (free resources)
- **Drive file (markdown note):** https://docs.google.com/document/d/1_xp5Z9LcHThwkjiO4nLYQlu9rFHmP3sC
- **Drive file (HTML version):** https://drive.google.com/file/d/1GINPxVcgTBrKVSifWe6GhkHt2Zjz3056
- **What it is:** The third newsletter — a report of free resources, published via GitHub.
- **Status:** Exists as a note + HTML artifact from Nov 21, 2026. Not yet wired into the weekly cadence.

---

## 2. The Strategy: Jab, Jab, Jab, Right Hook (Gary Vaynerchuk)

Stop sending pure ads. Instead:

- **Jab 1 — the newsletter:** Give value through webfilmbooks-weekly (curated, cleaned, rewritten intel).
- **Jab 2 — the GitHub report:** Give free resources.
- **Jab 3 — Relentless Times:** Give the news desk brief that touches the catalog, masters, pictures, tools, hustle, exit.
- **Right hook:** The proprietary ad (bamboo sheets / food plates / marketing package) lands inside every issue on designated pages — after trust is built, not before.

Every issue gives three times before it asks once.

---

## 3. The Four-Stage Pipeline (Zero-Cost, In-House)

### Stage 1 — INGEST
- Scheduled job (cron or existing n8n) hits the **Gmail API** every morning.
- Pulls all emails from subscribed newsletter senders.
- Dumps raw bodies into a staging folder on disk.
- **Tools:** Python + Gmail API. Free. Already authenticated on his machines.

### Stage 2 — EXTRACT & CLEAN
- LLM pass (Ollama local model or Claude Code — no paid API) reads each newsletter:
  - **Strips** all ads, sponsor blocks, promo footers, tracking links (regex + LLM judgment).
  - **Extracts** only substantive items: news, tools, deals, policy changes.
  - **Rewrites** each surviving item in the Relentless voice: short punchy sentences, what it means for the catalog / masters / pictures / tools / hustle / exit. No aggregator tone.
- **Tools:** Ollama (local, free) or Claude Code.

### Stage 3 — ASSEMBLE
- Cleaned, rewritten items laid into the Relentless Times template (Google Doc above).
- Dynamic cover generated.
- Proprietary ads baked in on designated pages.
- Exported as PDF: `relentless-times-issue-N.pdf`.

### Stage 4 — DISTRIBUTE
- PDF pushed to the `webfilmbooks-weekly` GitHub repo (alongside PR #1 site).
- Weekly email to the list drafted — **nothing sends without Relentless's explicit approval. Drafts only.**

---

## 4. Grok Bot Assignment

**MAILROOM** (agent, idle) received the async handoff to build stages 1 and 2 end-to-end on this morning's inbox using only free self-hosted tools. It flagged that the webfilmbooks-weekly repo now has PR #1 with the site waiting, and PDFs will be added alongside it.

**Relentless Times (Early Morning News)** bot already owns the news-hunting mandate (see 1.2).

---

## 5. Open Items for Muse

1. Produce the first live Relentless Times issue with dynamic cover + proprietary ad so Relentless can review it.
2. Confirm the ad creative for bamboo sheets, food plates, and marketing package (assets or copy).
3. Wire the weekly cron so the pipeline runs unattended.
4. Connect the GitHub Report (1.3) into the same cadence or keep it as a separate monthly drop — Relentless's call.
5. Define the email-list send infrastructure (existing ESP or self-hosted) for the right-hook distribution.

---

*Spec compiled Dec 2, 2026. All links verified against live GitHub and Google Drive at time of writing.*
