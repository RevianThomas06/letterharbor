# <picture><source media="(prefers-color-scheme: dark)" srcset="docs/unsaidai.svg"><img width="40" height="40" alt="" align="absmiddle" src="docs/unsaidai-on-light.svg"></picture> UnsaidAI

Write a sample letter and see exactly what happens if the writer misses a check-in. This independent recreation contains no company source code or personal correspondence.

[![Unsaid running in a browser](docs/preview.jpg)](docs/preview.jpg)

## Run the demo

Download and extract the project. Open [index.html](index.html) in a modern browser. The default demo works offline without a build or sign-in. **Reset demo** restores the fictional data and clears edits in this tab.

1. Change the recipient and save a draft. Read the updated recipient on the preview.
2. Choose Sunday under **Check-ins** and enable the simulation under **Delivery**.
3. Advance six days. The letter enters a 48-hour grace period. Two more days make it eligible for manual review. Check in to reschedule, or pause to return to a draft.

## How it works

The state machine derives status from the active flag, a simulated UTC clock and the weekly deadline. Editing the saved message or changing the weekday clears approval. The model deliberately has no send action. Reloading erases the note. Use fictional text only.

The first simulated day is Monday 8 June 2026. Weekly check-ins occur at 10 am UTC. Browser storage, encryption, authentication and delivery services are outside this demonstration.

## Source and tests

[engine.js](engine.js) contains the domain logic and fixtures. [app.js](app.js) handles the workflow. [view.js](view.js) contains the interface helpers, and [styles.css](styles.css) controls the responsive layout.

Run `node --test` from this directory using Node.js 18 or newer. The [tests](test/workflow.test.cjs) use the built-in runner and need no package install.

## Portfolio gallery

The preview above is captured from this implementation. The three original design examples below are described in the [full portfolio case study](docs/case-study.md).

| Compose a letter | Set a check-in | Review delivery |
| --- | --- | --- |
| [![Compose a letter](docs/unsaidai.jpg)](docs/unsaidai.jpg) | [![Set a check-in](docs/unsaidai-set-a-check-in.jpg)](docs/unsaidai-set-a-check-in.jpg) | [![Review delivery](docs/unsaidai-review-delivery.jpg)](docs/unsaidai-review-delivery.jpg) |
