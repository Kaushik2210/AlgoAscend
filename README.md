# AlgoAscend

**Learn. Think. Code. Compete. Master.**

AlgoAscend is an interactive programming field guide for learners working in C, Python, and Java. **Predict → Trace → Implement** connects a concrete decision to its algorithm state and a practice problem.

![AlgoAscend interactive binary search preview](docs/screenshots/home-1440.png)

[Open AlgoAscend online](https://algoascend.vercel.app) · [Deployment and verification](docs/DEPLOYMENT.md)

## Run locally

Requires Node.js 22.18 or newer and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Guest onboarding, interactive lessons across all 15 roadmap stages, three algorithm visualizers, and matching original coding challenges work without an account or service credentials. This browser stores your progress, editor drafts, and notes.

## Learn by doing

- **Start** chooses a language, experience level, goal, and daily time budget.
- **Roadmap** recommends the next lesson, marks completions, and lets guests download and restore a learning progress backup. The [curriculum coverage table](docs/CURRICULUM.md) lists published topics across all 15 stages.
- **Visual Lab** walks through first-occurrence binary search, bubble sort, and running totals. Edit the array, step through pseudocode, and compare binary and linear search on the same input.
- **Pattern Detective** gives feedback on an approach and shows counterexamples for tempting alternatives. [See a worked case](docs/screenshots/pattern-detective.png).
- **Practice** lets you search the library by topic and filter by curriculum stage. Each challenge includes a locally served Monaco editor, a plain-text editor, a resizable workspace, individual drafts, notes, progressive hints, and opt-in editorials.
- **Signal Sprint** gives guests 25 minutes to score points on three judged challenges. The round is saved in the browser, and editorials open through upsolving after time expires.
- **Revision** schedules reviews from prediction results. The mistake notebook records missed predictions and failed submissions and lets learners add their own explanation.
- **External practice** links to five official platforms with manual completion, and reads recent Codeforces ratings from the public API.

## Run code locally

Use Docker to run and submit C, Python, and Java from the workspace. Start with the [local runner setup](docs/LOCAL_RUNNER.md).

## Connect an isolated Judge0 instance

Copy `.env.example` to `.env.local`. Set `JUDGE0_URL` to a privately managed Judge0 CE endpoint, optionally set its authentication token, and verify the configured language IDs with that installation. The adapter uses synchronous submissions and requires the instance to support `wait=true`. Restart the application after changing configuration.

Use a separately managed execution environment and restrict application access to the judge. Enforce isolation, networking, resource limits, and quotas at the judge or gateway. The process-local request limit is a development guard. The exact runtime verdicts depend on the installed judge. The browser sends source code only when a learner selects Run or Submit. Guest users can edit and save code when the judge is unavailable.

## Optional AI guidance

Configure AlgoMentor for short, problem-specific explanations with an OpenAI-compatible provider. Authored hints are always available. See the [mentor setup](docs/MENTOR.md).

## Verify

```sh
npm run lint
npm run typecheck
npm run test:coverage
npm run build
npx playwright install chromium
npm run test:e2e
```

Reference examples can be compiled and run with npm run test:reference. Use a Visual Studio Developer Command Prompt on Windows. Linux expects cc, python3, and a JDK on PATH.

- [Research and design decisions](docs/RESEARCH.md)
- [Architecture, account schema, and roadmap](DEVELOPMENT_PLAN.md)
- [Execution API and verification](docs/EXECUTION.md)
- [Current implementation and remaining work](PROGRESS.md)

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md), the [code of conduct](CODE_OF_CONDUCT.md), and the [security policy](SECURITY.md). AlgoAscend is available under the MIT License.

## PostgreSQL accounts

Set `DATABASE_URL` to a PostgreSQL connection string, `BETTER_AUTH_URL` to the public application origin, and `BETTER_AUTH_SECRET` to a fresh secret of at least 32 characters. Run `npm run db:migrate` before starting the app. Visit `/account` to register or sign in with an email and password. Use an environment-specific database and secret for testing.

Signed-in learning progress syncs automatically. Use the account page to import an existing guest profile from this browser. Code drafts, editor notes, and solo contest rounds stay in the browser.

The initial account flow supports password sign-in. Email delivery is required to add address verification and password recovery.

Use Shared Contests from the Signal Sprint page to create a room and copy an invite link. When the host starts the round, all members share a 25-minute clock. Accepted submissions score once if the judge finishes before the deadline. Standings show the display name and score of each member.
