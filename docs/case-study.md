# LetterHarbor · Portfolio simulation

[Open the runnable demo guide](../README.md)

**Make conditional message states understandable without any real delivery.**

This is an independent portfolio prototype using fictional text and a simulated clock; it represents neither a live company service nor an actual message delivery product.

## The problem

A user exploring a delayed-message concept needs to know who the draft addresses, when a check-in is due and what happens if the deadline passes. An ambiguous state can create unnecessary worry. The demo makes every transition explicit.

## Project tour

### Compose a letter

The fictional author edits a letter to Mira. Saving the draft updates the preview and turns scheduling off.

[![Compose a letter](letterharbor-compose.jpg)](letterharbor-compose.jpg)

### Set a check-in

A weekly check-in is displayed alongside the fictional date, scheduled day and 48-hour grace interval. Changing the day pauses the schedule.

[![Set a check-in](letterharbor-check-in.jpg)](letterharbor-check-in.jpg)

### Review delivery

The simulation steps through Scheduled, Grace period and Ready for review. A check-in resets the deadline. Pause returns to Draft. The Ready for review label is not a send instruction; no mail or message is delivered.

[![Review delivery](letterharbor-review.jpg)](letterharbor-review.jpg)

## Workflow and architecture

The deterministic JavaScript model owns time, schedule and message state. The application renders model updates through escaped interface helpers. The responsive browser UI is the only execution environment: no persistence, no network calls, no sender or recipient contact. Reset clears simulated state.

## Why use this demo?

It gives a repeatable, low-risk way to assess whether users understand the difference between a draft, an active schedule, a missed deadline and review eligibility. The state transitions can be tested with a fixed clock rather than waiting for an actual week.

## Future scope and limitations

This is not a production messenger. Secure account access, consent, encrypted persistence, reliable scheduling, independent review, revocation and actual delivery are outside scope. User evaluation could assess whether recipients and deadlines are clear, whether people can find Pause and whether the label Ready for review is correctly understood.
