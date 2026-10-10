---
title: Connecting disconnected systems without a big-bang rewrite
description: How to integrate the tools your business already relies on — incrementally, safely, and with a clear source of truth for every piece of data.
date: 2026-09-08
topic: System integration
---

Most growing businesses run on several systems that were each chosen for good reasons: an accounting package, a storefront, a CRM, a few spreadsheets that hold everything else together. Over time the gaps between them become the problem — data is re-typed, numbers disagree, and nobody is quite sure which system is right.

Replacing everything with one platform is tempting, but it is expensive and risky. Integration is often the better first move.

## Decide where each piece of data lives

Before connecting anything, agree on the **source of truth** for each kind of data. Customers might belong to the CRM, invoices to accounting, and stock levels to an inventory service. Every other system reads from — or carefully writes back to — that source.

Most sync problems come from two systems both believing they own the same record.

## Prefer events over nightly batch jobs

When something important happens — an order is placed, a payment clears, a contract is signed — publish that as an event other systems can react to. Event-driven integration keeps data fresher, makes failures easier to pinpoint, and scales better than a large job that copies everything overnight.

## Design for failure from the start

External APIs go down, rate-limit, and change. Reliable integrations:

- retry with back-off instead of failing silently;
- record every message so it can be replayed;
- alert a person when something needs attention;
- make operations safe to repeat, so a retry never creates a duplicate order or payment.

## Migrate in slices

Move one workflow or one data type at a time, run old and new paths side by side where possible, and switch over only when the numbers match. Each slice delivers value on its own and reduces the risk of the next.

## When a rewrite does make sense

Sometimes a core system genuinely cannot support where the business is going. Even then, the integration work is not wasted: clear data ownership and well-defined events make the eventual migration dramatically simpler.
