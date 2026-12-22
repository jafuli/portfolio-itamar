---
title: Stuff Locator
summary: 'A shared app for the 20–50 things a couple puts away on purpose and can never find, with search that understands what you meant, running in the browser.'
featured: true
order: 1
role: 'Solo: product, architecture, review'
timeline: 'Aug–Dec 2026'
stack: ['Next.js', 'TypeScript', 'Supabase Postgres + RLS', 'transformers.js', 'PWA']
links:
  live: https://stuff-locator.vercel.app/demo
  code: https://github.com/jafuli/stuff-locator
numbers:
  - { value: '14/14', label: 'Found in the top 3, sharing no words' }
  - { value: '3.5 ms', label: 'Per search, in a laptop browser' }
  - { value: '17', label: 'Architecture decision records' }
screenshot:
  src: ../../assets/stuff-locator/screens.png
  alt: 'Three phone screens from the demo household. Searching "documents for flying abroad" lists Passports first, marked closest and matched on meaning. Adding a Sewing kit, with the place picker building Bedroom › Wardrobe one level at a time. The Activity feed, showing Maya moving the spare car key from Office › Desk to Hallway › Key hook.'
diagram:
  src: ../../assets/stuff-locator/architecture.svg
  alt: 'Architecture. In the browser: the app, a search worker and a service worker. On Vercel: the Next.js server. In Supabase: Auth, tables with row-level security, write functions and the activity_events log. The app signs in to Auth, reads the tables directly and writes through the functions, which append to the log.'
  caption: 'Reads go straight to Postgres behind row-level security. Every write goes through a database function that also records what changed.'
tradeoffs:
  - decision: 'Search'
    chose: 'A small embedding model in the browser, fused with letter matching'
    over: 'An LLM or a hosted search API'
    because: 'At 20–50 items the hard problem is synonyms. Embeddings solve that with no server, no API key, no per-query cost, and they work offline.'
  - decision: 'Multi-step writes'
    chose: 'Postgres functions, called with .rpc()'
    over: 'A TypeScript service layer'
    because: 'supabase-js sends each call as its own transaction, so two calls can never be atomic. One function does the write, the checks and the event together.'
  - decision: 'Activity feed'
    chose: 'An append-only event log, written inside those functions'
    over: 'Deriving activity from each item''s last-moved columns (the first version)'
    because: 'Columns can''t show deletes, renames or where something moved from, and "my partner moved it" is the question the feed exists for.'
  - decision: 'Demo'
    chose: 'A throwaway real household per reviewer, seeded from a template'
    over: 'One shared demo account, or a browser-only mock'
    because: 'A shared account fills up with the last reviewer''s junk. A mock would hide the backend, which is what the demo is meant to show.'
---

<!-- REWRITE IN MY VOICE: everything below is factual notes, not prose. -->

## Problem

- Not a whole-house inventory. The things a couple deliberately puts somewhere and needs rarely: spare keys, the passport, the camping tent, the cable for the thing you use twice a year. About 20–50 items.
- The capture moment: "I'm putting this somewhere clever and I'm going to forget." Maybe weekly, never in bulk.
- Two failure modes it's built around:
  - You don't remember what you called it. You saved "passport" and search for "travel documents"; letter matching finds nothing.
  - In a shared home, the sharper problem is "my partner moved it and didn't tell me."
- Why not catalogue everything: an inventory app dies after two hours in the kitchen, before you reach anything you'd ever search for.

## How it was built

- Solo project, built with Claude Code. Claude Code wrote most of the code; I owned the product, the design and architecture decisions, and the review and merge of every pull request.
- The loop: tasks with acceptance criteria on a Notion board → Claude Code opened a "teaching PR" (what it does, why this approach, what was rejected, what's worth a closer look, how to test) → I reviewed it and merged it, or sent it back.
- Decisions were written down as they were made: 17 architecture decision records in the repo, plus a design journal in Notion.
- CI on every PR: type check, lint, unit tests, a build, and Playwright end-to-end tests with axe accessibility checks. Row-level-security tests run locally against Supabase.
- One experiment that didn't work: an unattended runner (a scheduled job on my Mac running Claude Code headless) that was meant to pick up tasks on its own. It stalled: its prompts sat un-run for 6+ days in September.
- 323 commits and 100 merged PRs, Aug 21 – Dec 14, 2026.

## Approach

<figure class="clip">
  <picture>
    <source srcset="/media/stuff-locator/find-by-meaning-poster.webp" media="(prefers-reduced-motion: reduce)" />
    <img src="/media/stuff-locator/find-by-meaning.gif" width="390" height="844" loading="lazy" alt="Typing &quot;documents for flying abroad&quot; into search. Passports rises to the top, marked closest and matched on meaning, with Birth certificates and Warranty papers below it." />
  </picture>
  <figcaption class="label muted">Searching by meaning, in the browser. Plays once.</figcaption>
</figure>

- **Search by meaning, in the browser.** A small sentence-embedding model (all-MiniLM-L6-v2, 23 MB, downloaded once, then cached) runs in a web worker. Each item is scored by the better of its bare name and its name plus place and notes, because extra text helps some searches and hurts others. The result is fused with letter matching, so typos and exact names still work. It shows a ranked shortlist, never a single answer, and no score threshold. [ADR 0012](https://github.com/jafuli/stuff-locator/blob/main/docs/adr/0012-client-side-embedding-search.md)
  - The first architecture draft used an LLM. A spike (Aug 16, before any app code) showed a small embedding model already handles synonyms, so the LLM was dropped.
- **Places nest to any depth, but never require it.** Garage › Closet › Toolbox › Red box is a real place. One level is always a complete answer. You pick or create places one level at a time, with autocomplete over full paths. [ADR 0010](https://github.com/jafuli/stuff-locator/blob/main/docs/adr/0010-nested-location-capture.md)
- **Everything belongs to a household, not a user.** Row-level security on every table; the browser reads Postgres directly, scoped to the household.
- **Every write is one Postgres function.** Stash, move, rename and delete each run in one transaction, with the checks, the household limits and the activity event. Direct inserts and updates are revoked.
- **The activity feed changed its mind.** The first version derived activity from each item's "last moved" columns ([ADR 0009](https://github.com/jafuli/stuff-locator/blob/main/docs/adr/0009-activity-feed-from-item-provenance.md)). It couldn't show deletes, renames or where something came from, so it was replaced by an append-only event log ([ADR 0011](https://github.com/jafuli/stuff-locator/blob/main/docs/adr/0011-activity-events.md)).
- **A demo you can actually use.** `/demo` gives each reviewer their own real household, seeded with 12 items, 19 places and three weeks of activity from a made-up partner, and deletes it on sign-out. [ADR 0017](https://github.com/jafuli/stuff-locator/blob/main/docs/adr/0017-anonymous-demo-sessions.md)

## Results

- Search, re-measured on Dec 20, 2026 against the app's own code, with the 30 items and 20 queries of the original August test:
  - 14 of the 20 queries share no word with the item they should find. All 14 found it in the top 3 (11 as the first result).
  - All 20 queries found it in the top 3 (16 first).
  - Letter matching alone found none of them: the meaning-based search does all of this work.
  - 3.5 ms median per search (4.9 ms p95), about 3 s to load the model the first time (more on a slow connection) and 0.3 s after that. Measured in Chromium on an M4 Pro laptop; a phone will be slower.
- Tests: 125 unit test files, 30 end-to-end specs with accessibility checks, 26 row-level-security test files.
- Works offline for pages you've already opened, installs to the home screen, and clears household data from the cache when you sign out.

## What I would do next

- Measure search on a real phone, next to the laptop number.
- Real-time sync, so a move by one partner shows up for the other without a refresh.
- A record button: "the spare car key is in the hallway drawer" to stash, "where's the passport?" to find.
- An honest results policy for search: a separate section, with a minimum score, for matches by meaning only, so nonsense queries say "no match".
