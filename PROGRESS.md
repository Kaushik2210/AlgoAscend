# Progress

## Implemented

- Public Vercel deployment at [algoascend.vercel.app](https://algoascend.vercel.app) with live C, Python, and Java execution in disposable cloud sandboxes.

- Public GitHub repository, platform research, phased architecture plan, and proposed account schema.
- Responsive landing page, light and dark themes, guest onboarding, and a personalized roadmap with all 15 stages and four prerequisite-linked learning paths.
- 178 published lessons and 178 matching original challenges across all 15 stages, plus three Pattern Detective cases. The [coverage table](docs/CURRICULUM.md) lists the published topics by stage. Progress, source drafts, personal notes, and manual external completion persist in the browser.
- Guest progress export and restore transfers preferences, completions, review schedules, and mistake notes between browsers.
- PostgreSQL-backed learner accounts, automatic progress sync, and invite-only shared Signal Sprint rounds are implemented. These features are available on deployments with the account database and authentication settings configured.
- Three scored guest contests with post-round upsolving. Signal Sprint lasts 25 minutes, Interview round lasts 35, and Algorithm round lasts 45.
- A two-minute behavioral rehearsal and 30- and 45-minute coding rehearsal formats.
- Visual Lab experiments with editable input, pseudocode, playback, and state cover binary search, bubble sort, accumulation, stacks, queues, linked lists, BFS, DFS, Dijkstra, Kruskal, tree traversals, BST insertion and deletion, AVL rotations, heaps, tries, segment trees, recursion, backtracking, and dynamic programming tables. Algorithm Battle measures binary and linear search on the same input.
- Monaco workspace with authored hints, guest AlgoMentor guidance, on-device AI on compatible WebGPU devices, an operation-budget estimator, and live C, Python, and Java execution. Hosted mentor and Judge0 adapters are optional.
- Explainable revision intervals, an editable mistake notebook, a guest progress dashboard, optional learning milestones and weekly goals, language submission counts, hint and first-solve statistics, a personal Signal Sprint record, and a daily practice recommendation.
- Guest practice workshop with Bug Hunter, Complexity Detective, seeded stress testing and counterexample generation, plus a side-by-side code translator, a separate code-from-memory workspace, and authored feedback learners can compare with their own explanations.
- Official practice links for five platforms and public Codeforces rating history, upcoming rounds, and external practice tracks by rating and topic.

## Initial guest release

The live guest release supports language selection, a personalized roadmap, lesson predictions and traces, hidden-case judging, and progress across sessions. Signal Sprint adds a timed round. A progress backup can move learning data to another browser. AlgoMentor offers guided help and on-device AI in guest mode. The hosted mentor configuration is optional.

## Verification

The production build, TypeScript, lint, unit tests, browser journeys, and automated axe checks run locally and in GitHub Actions. Trusted reference programs run in C, Python, and Java. The Codeforces application endpoint returned 12 recent rating rows during a live smoke test. Live browser checks verified Run and Submit in C, Python, and Java through the local Docker runner. The runner also passed compile, runtime, time, memory, output, and isolation checks. Production smoke checks also verified custom input, hidden-case submissions, and network and filesystem isolation at the public URL. A real Java submission ran through the hosted browser workspace. Remote Judge0 and AlgoMentor remain optional configurations.

Browser journeys and automated accessibility checks cover mobile and desktop layouts. The [guest accessibility review](docs/ACCESSIBILITY.md) records desktop NVDA, Android TalkBack, and mobile WebKit results. VoiceOver on an iPhone remains pending.

## Next release milestones

1. Monitor hosted execution usage and expand quotas as demand grows. Smoke-test the chosen AlgoMentor model when configured.
2. Connect a PostgreSQL database to the public deployment and enable learner accounts, progress sync, and shared contests.
3. Expand the challenge bank and deepen the live experiments. Continue pairing new challenges with editorials and reference tests.
4. Add authorized third-party account integrations. External completion is currently manual.
