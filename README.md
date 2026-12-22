# <picture><source media="(prefers-color-scheme: dark)" srcset="docs/letterharbor.svg"><img width="40" height="40" alt="" align="absmiddle" src="docs/letterharbor-on-light.svg"></picture> LetterHarbor

**A check-in and conditional letter state simulator.** Write a fictional note, choose a weekly check-in, and see what happens after a missed deadline. This standalone portfolio demonstration is independent of any company product; it contains no company source code or personal correspondence, has no backend and never sends a message.

[![LetterHarbor workspace](docs/preview.jpg)](docs/preview.jpg)

## Use case

A person exploring a hypothetical delayed-message workflow should be able to understand the draft, check-in deadline, grace period and manual review states without risking a real delivery. The simulator makes those conditions observable using a fictional clock, local UI and deterministic state machine.

## Run the demo

Download and extract the project. Open [index.html](index.html) in a modern browser. The default demo works offline without a build or sign-in. **Reset demo** restores fictional data and clears edits in this tab.

1. Change the recipient and save a draft. Read the updated recipient on the preview.
2. Choose Sunday under **Check-ins** and enable the simulation under **Delivery**.
3. Advance six days. The letter enters a 48-hour grace period. Two more days make it eligible for manual review. Check in to reschedule, or pause to return to a draft.

## How it works

The state machine derives status from the active flag, a simulated UTC clock and the weekly deadline. Editing the saved message or changing the weekday pauses scheduling. The model deliberately has no send action. Reloading erases the note. Use fictional text only.

The first simulated day is Monday 8 June 2026. Weekly check-ins occur at 10 am UTC. Browser storage, encryption, authentication and delivery services are outside this demonstration.

## Source and tests

[engine.js](engine.js) contains the domain logic and fixtures. [app.js](app.js) handles the workflow. [view.js](view.js) contains interface helpers, and [styles.css](styles.css) controls the responsive layout.

Run `node --test` using Node.js 18 or newer. The [tests](test/workflow.test.cjs) use the built-in runner and need no package install.

## Gallery

These images were captured from the running LetterHarbor application. See the [case study](docs/case-study.md) for the workflow and limitations.

| Compose a letter | Set a check-in | Review delivery |
| --- | --- | --- |
| [![Compose a letter](docs/letterharbor-compose.jpg)](docs/letterharbor-compose.jpg) | [![Set a check-in](docs/letterharbor-check-in.jpg)](docs/letterharbor-check-in.jpg) | [![Review delivery](docs/letterharbor-review.jpg)](docs/letterharbor-review.jpg) |

## Future scope

A production service would require explicit recipient and sender consent, account security, encrypted storage, a reliable scheduler, revocation and recovery safeguards, and an independently reviewed delivery approval process. None of those features are implemented by this local simulator.
