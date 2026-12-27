# Blood and Darkness
An interactive tool to support your decision making in Hades / Hades II runs. This project is actively under development. Features and roadmap are subject to change.

[View page (main)](https://blood-and-darkness.sweat-and-tears.workers.dev/)
[View page (dev)](https://dev-blood-and-darkness.sweat-and-tears.workers.dev/)

## Development History
### Milestone 1: First Working Prototype with Core Features
#### (DONE) Iteration 1: Project Setup
- set up local React project with Vite
- set up ESLint and Vitest
- set up remote repository
- set up project management with GitHub Projects
- set up CI with GitHub Actions
- set up hosting/CD with Cloudflare

#### (DONE) Iteration 2: Skeleton (or, more appropriately within our setting: Skelly)
- created basic navigation layouts for desktop and mobile with some placeholder pages
- made app internationalization-ready (but English will remain the only fully supported language for the time being)

#### (WIP) Iteration 3: Athena and Boon Info
- implement internal definitions and logic, including:
  - general boon data, such as IDs, user-facing strings, in-game effects and relevant properties
  - various boons require specific other boons in pool in order to be offered (calculations around these relationships will eventually be the brain of this app)
  - type rules and unit tests to catch some possible data-entry errors early
  - all of Athena's boons as an initial proof-of-concept data set (1/9 gods)
- build a page that visualizes all data currently in the app
  - may or may not stay around for the final release (but will be useful for development and will nicely set up the meat of this app starting from next iteration)

#### (PLANNED) Iteration 4: Ares and Boon Picker
- build a basic version of the first game's main page along with its core functionality:
  - shows the user's current pool of boons
  - allows the user to add more boons to their pool, based on availability rules established in iteration 3
  - allows the user to remove boons from their pool
  - updates visible elements accordingly
- manage internal state with Zustand
- introduce definitions and logic for duo boons, with Athena's and Ares's Merciful End as the first one supported
  - add Ares's own boons to the app along the way (2/9)

#### (PLANNED) Iteration 5: Artemis and Weapon Aspects
- implement definitions and logic for weapon aspects and their relationships to boons (mostly Beowulf's Cast vs. common Cast)
- add weapon aspect selection to the first game's main page
- figure out a concept for storing settings and possibly state
  - saving settings per aspect as an expectable use case is a good start
  - locally for now, possibly remotely later (not within this milestone)
  - repository pattern
  - maybe text-based export/import?
- add Artemis and her boons to the app (3/9)

#### (PLANNED) Iteration 6: Hermes and Mirror of Night
- add relevant (or possibly all) settings of the Mirror of Night to the app, including:
  - user-selectable configuration
  - persistence tied to weapon aspect in local storage
  - internal logic to tie these settings together with boon requirements
- add Hermes and his boons to the app (4/9)
  - some of them depend on Mirror settings, so it's the perfect fit

#### (PLANNED) Iteration 7: Dionysus and Pact of Punishment
- assuming that a good system for storing the full Mirror is in place, extend it with the full Pact
  - this is entirely for user convenience, because different weapons/aspects might want different setups and the game itself lacks a way to save them
- add Dionysus and his boons to the app (5/9)

#### (PLANNED) Iteration 8: Zeus and Duo Boons Matrix
- implement smart visualization of duo-boon availability to the first game's main page
- add Zeus and his boons to the app (6/9)
  - add all missing duo boons that will be covering all available pairs of gods as of now

#### (PLANNED) Iteration 9: Wrapping Up
- add Poseidon, Aphrodite, Demeter, their boons and all missing duo boons to the app (9/9)
- release version 1.0.0 to the public

## Future Work
### Should-haves
- full support for the equivalent user stories in Hades II, including that game's unique features
- UI refinements based on user feedback
### Nice-to-haves
- backend for user accounts and online storage
- storing and sharing of entire runs
- interactive analysis of (core) boons with weapon aspects and/or some basic guides
- AI agent for helping with boon selections
