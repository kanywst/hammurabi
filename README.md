<img src="./website/public/banner.jpg" alt="Hammurabi — Laws Every Engineer Should Know" width="100%" />

**Engineering laws, each with its counter-force.** Every article also carries a field guideline and a primary source.

[![stars](https://img.shields.io/github/stars/kanywst/hammurabi?style=for-the-badge&color=1d47b8&labelColor=17181a)](https://github.com/kanywst/hammurabi/stargazers)
[![laws](https://img.shields.io/badge/laws-133-1d47b8?style=for-the-badge&labelColor=17181a)](#the-codex)
[![site](https://img.shields.io/badge/read-the%20codex-1d47b8?style=for-the-badge&labelColor=17181a)](https://kanywst.github.io/hammurabi/)
[![license](https://img.shields.io/badge/content-CC%20BY--SA%204.0-5c5f64?style=for-the-badge&labelColor=17181a)](./LICENSE)

**English** • [日本語](./translations/ja.md)

---

**Use the data:** every law is published as [JSON](https://kanywst.github.io/hammurabi/api/laws.json), as Markdown (`/laws/<slug>/index.md`), in [llms.txt](https://kanywst.github.io/hammurabi/llms.txt) and as an [RSS feed](https://kanywst.github.io/hammurabi/feed.xml), all under CC BY-SA 4.0.

## What is Hammurabi?

In a world of increasing complexity, the primary bottleneck in engineering is no longer **code**, but **decision-making under uncertainty**.

Hammurabi is a curated codex of engineering laws drawn from **cognitive psychology**, **safety engineering**, and **system design**. It is named for the first written code of laws — the point at which a rule stopped being something you remembered and became something you could cite.

Most collections of laws stop at the explanation. This one does not, because an explanation is not a decision. Every article here carries four more things:

- **A stance.** One line to keep in mind after you close the article: not what the law says, but how to stand toward it.
- **A counter-force.** The principle that stops the law from hardening into dogma. Every law in this codex can be applied until it does damage; the counter is the boundary. Postel's Law without fail-fast produces systems that swallow corruption. Least Privilege without psychological acceptability produces controls that users route around.
- **A field guideline.** Something you can act on tomorrow, written as an instruction rather than an observation.
- **A primary source.** The paper, book, letter or RFC where the idea actually appeared — not a blog post summarising one. Every entry links to it, so you can check the claim rather than trust it.

## How to read an article

Each article has the same six parts, in the same order:

| Part | What it answers |
| --- | --- |
| **Concept** | What force is this, in one line? |
| **Keep in mind** | So what should I keep in mind? |
| **Mechanism** | Why does it happen? Usually a fact about people or about systems, not about software. |
| **Counter** | What keeps it from becoming dogma? |
| **Guideline** | What do I do on Monday? |
| **Source** | Where did this actually come from, and how do I verify it? |

The `§` number is a stable display label, assigned in file order. The permanent identity of an article is its **slug** — that is what the website's permalinks use, and it never changes even if articles are added around it.

## The Codex

<!-- CODEX:START -->

<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

**Start from a situation**

- **Estimates keep slipping:** [Hofstadter's Law](#hofstadters-law) · [Ninety-Ninety Rule](#ninety-ninety-rule) · [Parkinson's Law](#parkinsons-law) · [Brooks' Law](#brooks-law) · [Fixed Time, Variable Scope](#fixed-time-variable-scope) · [Mum Effect](#mum-effect)
- **The team is growing:** [Brooks' Law](#brooks-law) · [Dunbar's Number](#dunbars-number) · [Ringelmann Effect](#ringelmann-effect) · [Conway's Law](#conways-law) · [Bystander Effect](#bystander-effect) · [Context, Not Control](#context-not-control) · [Bus Factor](#bus-factor) · [Eternal September](#eternal-september)
- **A metric is being gamed:** [Goodhart's Law](#goodharts-law) · [Cobra Effect](#cobra-effect) · [Shirky Principle](#shirky-principle) · [McNamara Fallacy](#mcnamara-fallacy) · [Twyman's Law](#twymans-law) · [Incentive Compatibility](#incentive-compatibility)
- **The decision is stuck:** [Type 1 vs Type 2 Decisions](#type-1-vs-type-2-decisions) · [Disagree and Commit](#disagree-and-commit) · [Law of Triviality](#law-of-triviality) · [Sunk Cost Fallacy](#sunk-cost-fallacy) · [Narratives, Not Slides](#narratives-not-slides) · [Believability-Weighted Decisions](#believability-weighted-decisions) · [The Last Responsible Moment](#the-last-responsible-moment)
- **After an incident:** [Blameless Postmortem](#blameless-postmortem) · [Swiss Cheese Model](#swiss-cheese-model) · [Normalization of Deviance](#normalization-of-deviance) · [Normal Accident Theory](#normal-accident-theory) · [Hanlon's Razor](#hanlons-razor) · [Ironies of Automation](#ironies-of-automation) · [Five Whys](#five-whys) · [Mechanisms, Not Good Intentions](#mechanisms-not-good-intentions) · [Pesticide Paradox](#pesticide-paradox) · [Genchi Genbutsu (Go and See)](#genchi-genbutsu-go-and-see) · [Automation Bias](#automation-bias) · [Psychological Safety](#psychological-safety) · [Heisenbug Hypothesis](#heisenbug-hypothesis) · [Bad Fix Injection](#bad-fix-injection) · [Metastable Failures](#metastable-failures)
- **Reliability versus shipping speed:** [Error Budget](#error-budget) · [Toil](#toil) · [Normalization of Deviance](#normalization-of-deviance) · [Murphy's Law](#murphys-law) · [You Build It, You Run It](#you-build-it-you-run-it) · [Andon (Stop the Line)](#andon-stop-the-line) · [Chaos Engineering](#chaos-engineering) · [Technical Debt](#technical-debt) · [Dogfooding](#dogfooding) · [Infant Mortality of Change](#infant-mortality-of-change)
- **Something is too slow:** [Amdahl's Law](#amdahls-law) · [Theory of Constraints](#theory-of-constraints) · [Premature Optimization](#premature-optimization) · [The Tail at Scale](#the-tail-at-scale) · [Little's Law](#littles-law) · [Kingman's Formula](#kingmans-formula) · [Wheel of Reincarnation](#wheel-of-reincarnation) · [Synchronization of Periodic Messages](#synchronization-of-periodic-messages) · [Tragedy of the Commons](#tragedy-of-the-commons)
- **Deleting or rewriting old code:** [Chesterton's Fence](#chestertons-fence) · [Second-System Effect](#second-system-effect) · [Gall's Law](#galls-law) · [Hyrum's Law](#hyrums-law) · [Eagleson's Law](#eaglesons-law) · [Boy Scout Rule](#boy-scout-rule) · [Strangler Fig](#strangler-fig) · [Beyoncé Rule](#beyoncé-rule) · [Churn Rule](#churn-rule) · [Technical Debt](#technical-debt) · [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution) · [One-Version Rule](#one-version-rule) · [Programming as Theory Building](#programming-as-theory-building) · [Bad Fix Injection](#bad-fix-injection) · [Infant Mortality of Change](#infant-mortality-of-change)
- **Designing an API or interface:** [Hyrum's Law](#hyrums-law) · [Postel's Law](#postels-law) · [Principle of Least Astonishment](#principle-of-least-astonishment) · [Law of Leaky Abstractions](#law-of-leaky-abstractions) · [Tesler's Law](#teslers-law) · [Beyoncé Rule](#beyoncé-rule) · [Rule of Least Power](#rule-of-least-power) · [Zero-One-Infinity Rule](#zero-one-infinity-rule) · [ELIZA Effect](#eliza-effect) · [Incentive Compatibility](#incentive-compatibility) · [Tragedy of the Commons](#tragedy-of-the-commons)
- **Starting something new:** [Working Backwards](#working-backwards) · [YAGNI](#yagni) · [Gall's Law](#galls-law) · [Worse is Better](#worse-is-better) · [KISS Principle](#kiss-principle) · [XY Problem](#xy-problem) · [Pre-Mortem](#pre-mortem) · [Wicked Problems](#wicked-problems) · [Most Ideas Fail](#most-ideas-fail) · [No Silver Bullet](#no-silver-bullet) · [Dogfooding](#dogfooding) · [Optimizer's Curse](#optimizers-curse)
- **Choosing a technology:** [Lindy Effect](#lindy-effect) · [Cargo Cult Engineering](#cargo-cult-engineering) · [Amara's Law](#amaras-law) · [Survivorship Bias](#survivorship-bias) · [Choose Boring Technology](#choose-boring-technology) · [Rule of Least Power](#rule-of-least-power) · [Wheel of Reincarnation](#wheel-of-reincarnation) · [No Silver Bullet](#no-silver-bullet) · [Optimizer's Curse](#optimizers-curse)
- **Building a distributed system:** [Fallacies of Distributed Computing](#fallacies-of-distributed-computing) · [CAP Theorem](#cap-theorem) · [Two Generals Problem](#two-generals-problem) · [The Tail at Scale](#the-tail-at-scale) · [Static Stability](#static-stability) · [Avoid Fallback](#avoid-fallback) · [Constant Work](#constant-work) · [Chaos Engineering](#chaos-engineering) · [End-to-End Arguments](#end-to-end-arguments) · [Heisenbug Hypothesis](#heisenbug-hypothesis) · [Synchronization of Periodic Messages](#synchronization-of-periodic-messages) · [Metastable Failures](#metastable-failures)
- **Designing permissions and secrets:** [Principle of Least Privilege](#principle-of-least-privilege) · [Kerckhoffs's Principle](#kerckhoffss-principle) · [The Lethal Trifecta](#the-lethal-trifecta)
- **AI produces more than we can check:** [Brandolini's Law](#brandolinis-law) · [Automation Bias](#automation-bias) · [Small Changes](#small-changes) · [Test Oracle Problem](#test-oracle-problem) · [Programming as Theory Building](#programming-as-theory-building) · [The Lethal Trifecta](#the-lethal-trifecta) · [Ironies of Automation](#ironies-of-automation) · [ELIZA Effect](#eliza-effect) · [Eternal September](#eternal-september)
- **Nobody agrees what to build next:** [Cost of Delay](#cost-of-delay) · [Wicked Problems](#wicked-problems) · [Most Ideas Fail](#most-ideas-fail) · [Working Backwards](#working-backwards) · [The Last Responsible Moment](#the-last-responsible-moment) · [McNamara Fallacy](#mcnamara-fallacy) · [Optimizer's Curse](#optimizers-curse)
- **Too much work, too many interruptions:** [Kingman's Formula](#kingmans-formula) · [Maker's Schedule, Manager's Schedule](#makers-schedule-managers-schedule) · [Little's Law](#littles-law) · [Theory of Constraints](#theory-of-constraints) · [Parkinson's Law](#parkinsons-law) · [Toil](#toil)

**Columns**

- **[Working as a team](https://kanywst.github.io/hammurabi/columns/working-as-a-team/):** [Brooks' Law](#brooks-law) → [Dunbar's Number](#dunbars-number) → [Ringelmann Effect](#ringelmann-effect) → [Bystander Effect](#bystander-effect) → [Conway's Law](#conways-law) → [Bus Factor](#bus-factor) → [Curse of Knowledge](#curse-of-knowledge) → [Context, Not Control](#context-not-control) → [Law of Triviality](#law-of-triviality) → [Narratives, Not Slides](#narratives-not-slides) → [Disagree and Commit](#disagree-and-commit)
- **[When AI writes the code](https://kanywst.github.io/hammurabi/columns/when-ai-writes-the-code/):** [Jevons Paradox](#jevons-paradox) → [Theory of Constraints](#theory-of-constraints) → [Small Changes](#small-changes) → [Brandolini's Law](#brandolinis-law) → [Automation Bias](#automation-bias) → [Test Oracle Problem](#test-oracle-problem) → [Kernighan's Law](#kernighans-law) → [Programming as Theory Building](#programming-as-theory-building) → [Ironies of Automation](#ironies-of-automation) → [The Lethal Trifecta](#the-lethal-trifecta)
- **[Deciding what to build](https://kanywst.github.io/hammurabi/columns/deciding-what-to-build/):** [XY Problem](#xy-problem) → [Wicked Problems](#wicked-problems) → [Working Backwards](#working-backwards) → [Most Ideas Fail](#most-ideas-fail) → [Cost of Delay](#cost-of-delay) → [The Last Responsible Moment](#the-last-responsible-moment) → [Pre-Mortem](#pre-mortem) → [Disagree and Commit](#disagree-and-commit) → [McNamara Fallacy](#mcnamara-fallacy)
- **[Before and after an incident](https://kanywst.github.io/hammurabi/columns/before-and-after-an-incident/):** [Normalization of Deviance](#normalization-of-deviance) → [Broken Windows Theory](#broken-windows-theory) → [Normalcy Bias](#normalcy-bias) → [Andon (Stop the Line)](#andon-stop-the-line) → [Blameless Postmortem](#blameless-postmortem) → [Five Whys](#five-whys) → [Swiss Cheese Model](#swiss-cheese-model) → [Normal Accident Theory](#normal-accident-theory) → [Mechanisms, Not Good Intentions](#mechanisms-not-good-intentions) → [Chaos Engineering](#chaos-engineering)
- **[When the numbers run the work](https://kanywst.github.io/hammurabi/columns/when-numbers-run-the-work/):** [Pareto Principle](#pareto-principle) → [McNamara Fallacy](#mcnamara-fallacy) → [Goodhart's Law](#goodharts-law) → [Cobra Effect](#cobra-effect) → [Survivorship Bias](#survivorship-bias) → [Twyman's Law](#twymans-law) → [Genchi Genbutsu (Go and See)](#genchi-genbutsu-go-and-see) → [Error Budget](#error-budget)
- **[Making it faster](https://kanywst.github.io/hammurabi/columns/making-it-faster/):** [Premature Optimization](#premature-optimization) → [Theory of Constraints](#theory-of-constraints) → [Amdahl's Law](#amdahls-law) → [Little's Law](#littles-law) → [Kingman's Formula](#kingmans-formula) → [The Tail at Scale](#the-tail-at-scale) → [Constant Work](#constant-work) → [Wirth's Law](#wirths-law)
- **[Living with old code](https://kanywst.github.io/hammurabi/columns/living-with-old-code/):** [Chesterton's Fence](#chestertons-fence) → [Programming as Theory Building](#programming-as-theory-building) → [Hyrum's Law](#hyrums-law) → [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution) → [Technical Debt](#technical-debt) → [Boy Scout Rule](#boy-scout-rule) → [Second-System Effect](#second-system-effect) → [Gall's Law](#galls-law) → [Strangler Fig](#strangler-fig) → [Beyoncé Rule](#beyoncé-rule)
- **[Why estimates slip](https://kanywst.github.io/hammurabi/columns/why-estimates-slip/):** [Hofstadter's Law](#hofstadters-law) → [Ninety-Ninety Rule](#ninety-ninety-rule) → [Parkinson's Law](#parkinsons-law) → [Kingman's Formula](#kingmans-formula) → [Brooks' Law](#brooks-law) → [Fixed Time, Variable Scope](#fixed-time-variable-scope) → [Cost of Delay](#cost-of-delay)

**All laws**

| § | Law | Category | The core idea |
| --- | --- | --- | --- |
| `01` | [Type 1 vs Type 2 Decisions](#type-1-vs-type-2-decisions) | Decision | Teams spend the caution meant for irreversible decisions on ones they could easily undo. |
| `02` | [Normalization of Deviance](#normalization-of-deviance) | Safety | A broken rule that causes no immediate harm quietly becomes the new normal. |
| `03` | [Chesterton's Fence](#chestertons-fence) | Systems | Code or rules whose origin you don't know look like clutter, which makes them tempting to delete. |
| `04` | [Normalcy Bias](#normalcy-bias) | Cognition | Faced with a real anomaly, people reach for the familiar, harmless explanation. |
| `05` | [Law of Triviality](#law-of-triviality) | Organization | Discussion goes to the parts everyone understands, not the parts that matter. |
| `06` | [Gall's Law](#galls-law) | Systems | Complex systems that work usually grew from simple systems that worked; designed ones rarely do. |
| `07` | [Conway's Law](#conways-law) | Organization | Systems end up shaped like the communication paths of the teams that build them. |
| `08` | [Hyrum's Law](#hyrums-law) | Systems | With enough users, every observable behavior of a system, bugs included, is depended on. |
| `09` | [Brooks' Law](#brooks-law) | Organization | Adding people to a late project tends to make it later, because ramp-up and coordination cost more than they add. |
| `10` | [XY Problem](#xy-problem) | Cognition | People ask for help with their attempted fix instead of the problem they actually have. |
| `11` | [Postel's Law](#postels-law) | Distributed Systems | Systems that assume every peer follows the spec exactly tend to be brittle against the first one that doesn't. |
| `12` | [Hanlon's Razor](#hanlons-razor) | Organization | People read malice into delays and bugs that are better explained by fatigue or missing context. |
| `13` | [Hofstadter's Law](#hofstadters-law) | Estimation | Work takes longer than estimated, even when the estimate already allows for that. |
| `14` | [Goodhart's Law](#goodharts-law) | Incentives | A number stops measuring well once people are rewarded for moving it. |
| `15` | [Lindy Effect](#lindy-effect) | Systems | For ideas and software, the longer something has survived, the longer it is likely to last. |
| `16` | [Sunk Cost Fallacy](#sunk-cost-fallacy) | Decision | Teams keep funding a failing project because of what they have already spent on it. |
| `17` | [Cargo Cult Engineering](#cargo-cult-engineering) | Cognition | Teams copy another company's practices without the conditions that made them work. |
| `18` | [Amdahl's Law](#amdahls-law) | Performance | Speeding up one part of a system barely helps when the bottleneck is somewhere else. |
| `19` | [Law of Leaky Abstractions](#law-of-leaky-abstractions) | Systems | Every non-trivial abstraction eventually exposes the details it was meant to hide. |
| `20` | [Pareto Principle](#pareto-principle) | Decision | Most of the effect comes from a small share of the causes, such as bugs in a few modules. |
| `21` | [Survivorship Bias](#survivorship-bias) | Cognition | Conclusions drawn only from successes ignore the failures that used the same strategy. |
| `22` | [Kernighan's Law](#kernighans-law) | Maintainability | Debugging is harder than writing, so code written at your cleverest is beyond your debugging. |
| `23` | [Cobra Effect](#cobra-effect) | Incentives | An incentive meant to reduce a problem rewards people for producing more of it. |
| `24` | [Dunbar's Number](#dunbars-number) | Organization | People keep only about 150 stable relationships. Engineers extrapolate: past shared context, added headcount goes to coordination. |
| `25` | [Worse is Better](#worse-is-better) | Systems | A simpler design that is easy to build and adopt tends to beat a more correct but complex one. |
| `26` | [Cunningham's Law](#cunninghams-law) | Organization | People are quicker to correct a wrong answer than to answer a question. |
| `27` | [Bystander Effect](#bystander-effect) | Organization | The more people who see a problem, the less likely any one of them is to act on it. |
| `28` | [Murphy's Law](#murphys-law) | Safety | Given enough time and traffic, a failure mode that can happen eventually will. |
| `29` | [Boy Scout Rule](#boy-scout-rule) | Maintainability | Code decays because cleanup tends to be deferred to a refactor that rarely happens. |
| `30` | [Tesler's Law](#teslers-law) | Systems | A system's inherent complexity can't be removed, only moved to someone else. |
| `31` | [Dunning-Kruger Effect](#dunning-kruger-effect) | Cognition | People who are least skilled at something tend to overrate their ability the most. |
| `32` | [Curse of Knowledge](#curse-of-knowledge) | Cognition | Once you know something, you can't easily imagine what it's like not to know it. |
| `33` | [Swiss Cheese Model](#swiss-cheese-model) | Safety | Every safeguard has holes; accidents happen when the holes in several layers line up. |
| `34` | [Premature Optimization](#premature-optimization) | Performance | Optimizing before measuring spends effort on code that isn't the bottleneck. |
| `35` | [Linus's Law](#linuss-law) | Maintainability | A bug that stumps one person is often obvious to someone else looking at the same code. |
| `36` | [CAP Theorem](#cap-theorem) | Distributed Systems | During a network partition, a data store must give up either consistency or availability. |
| `37` | [Little's Law](#littles-law) | Performance | In a stable system, the average number of items inside equals arrival rate times average time spent. |
| `38` | [Two Generals Problem](#two-generals-problem) | Distributed Systems | Over an unreliable channel, two parties can never be certain they have agreed. |
| `39` | [Peter Principle](#peter-principle) | Organization | People tend to get promoted until they reach a role they are bad at, and stay there. |
| `40` | [Parkinson's Law](#parkinsons-law) | Organization | Work expands to fill the time available for it. |
| `41` | [Wirth's Law](#wirths-law) | Performance | Software gets slower faster than hardware gets faster. |
| `42` | [Ninety-Ninety Rule](#ninety-ninety-rule) | Estimation | The last 10% of the work tends to take as long as the first 90% did. |
| `43` | [Eagleson's Law](#eaglesons-law) | Maintainability | Your own code that you haven't read in six months might as well be someone else's. |
| `44` | [Hick's Law](#hicks-law) | Interaction | The more options people are given, the longer they take to choose one. |
| `45` | [Fitts's Law](#fittss-law) | Interaction | Small, distant targets take longer to hit and get missed more often. |
| `46` | [Miller's Law](#millers-law) | Cognition | Working memory holds only a handful of chunks (Miller said about seven; later estimates are lower). |
| `47` | [Fallacies of Distributed Computing](#fallacies-of-distributed-computing) | Distributed Systems | Networked code quietly assumes eight things about the network that are false in production. |
| `48` | [Ironies of Automation](#ironies-of-automation) | Safety | Automation leaves people only the hardest cases, after their skills have faded from disuse. |
| `49` | [Principle of Least Privilege](#principle-of-least-privilege) | Security | Every permission a component doesn't need widens the damage when something goes wrong. |
| `50` | [Kerckhoffs's Principle](#kerckhoffss-principle) | Security | A system that is secure only while its design stays secret is not secure. |
| `51` | [Gustafson's Law](#gustafsons-law) | Performance | When the problem grows with the machine, parallel speedup keeps growing nearly linearly. |
| `52` | [The Tail at Scale](#the-tail-at-scale) | Distributed Systems | When one request fans out to many servers, the slowest one sets the response time. |
| `53` | [Ashby's Law of Requisite Variety](#ashbys-law-of-requisite-variety) | Systems | A controller can only handle a system if it can respond to as many states as the system has. |
| `54` | [Law of Demeter](#law-of-demeter) | Maintainability | Code that reaches through other objects' internals breaks when anything in the chain changes. |
| `55` | [Jevons Paradox](#jevons-paradox) | Incentives | Making a resource cheaper to use can increase how much of it is used in total. |
| `56` | [Normal Accident Theory](#normal-accident-theory) | Safety | In complex, tightly coupled systems, accidents are built into the structure. |
| `57` | [Broken Windows Theory](#broken-windows-theory) | Safety | Visible disorder left unrepaired can signal that standards are optional, inviting more. |
| `58` | [YAGNI](#yagni) | Maintainability | Code built for imagined future needs costs time now and rarely fits the need that arrives. |
| `59` | [KISS Principle](#kiss-principle) | Maintainability | A system has to be simple enough for an ordinary person to fix under bad conditions. |
| `60` | [DRY Principle](#dry-principle) | Maintainability | Knowledge kept in two places drifts apart, because nothing makes the copies change together. |
| `61` | [Theory of Constraints](#theory-of-constraints) | Performance | A system's throughput is set by its single tightest bottleneck. |
| `62` | [Occam's Razor](#occams-razor) | Cognition | The explanation that needs the fewest unverified assumptions is usually the right one. |
| `63` | [Single Responsibility Principle](#single-responsibility-principle) | Maintainability | A module serving two groups gets conflicting change requests from both. |
| `64` | [Principle of Least Astonishment](#principle-of-least-astonishment) | Interaction | Behavior that surprises users costs more than behavior that is slightly worse but expected. |
| `65` | [Second-System Effect](#second-system-effect) | Systems | After a first success, designers tend to pack the ideas they deferred into the second system. |
| `66` | [Moore's Law](#moores-law) | Performance | The number of transistors on a chip at lowest cost per part doubles about every two years. |
| `67` | [Amara's Law](#amaras-law) | Estimation | New technology is overrated in its first years and underrated over a decade. |
| `68` | [The Bitter Lesson](#the-bitter-lesson) | Systems | In AI, general methods that scale with compute have, in the long run, beaten hand-coded human knowledge. |
| `69` | [Metcalfe's Law](#metcalfes-law) | Systems | Each new node adds value to every existing one, so a network's value outgrows its size. |
| `70` | [Ringelmann Effect](#ringelmann-effect) | Organization | Each person contributes less as a group grows, most of all when no one can see who did what. |
| `71` | [Shirky Principle](#shirky-principle) | Incentives | Institutions tend to keep alive the problem they exist to solve. |
| `72` | [Error Budget](#error-budget) | Operations | An SLO below 100% leaves a measurable allowance of failure, and that allowance can be spent. |
| `73` | [Toil](#toil) | Operations | Manual, repetitive operational work grows with the service and, left unchecked, crowds out engineering. |
| `74` | [Blameless Postmortem](#blameless-postmortem) | Operations | Punishing the person nearest a failure teaches people to hide what they did. |
| `75` | [Working Backwards](#working-backwards) | Decision | Teams that start from a solution often build things no customer needed; starting from the announcement exposes that early. |
| `76` | [Disagree and Commit](#disagree-and-commit) | Decision | Waiting for everyone to agree is often slower than committing and correcting course if the call turns out wrong. |
| `77` | [You Build It, You Run It](#you-build-it-you-run-it) | Operations | When the team that writes a service also operates it, the cost of every operational weakness lands on the people who can fix it. |
| `78` | [Static Stability](#static-stability) | Distributed Systems | A system that has to take new action to survive a failure depends on that action succeeding at the moment things are going wrong. |
| `79` | [Avoid Fallback](#avoid-fallback) | Distributed Systems | A fallback path runs only after something has already failed, so the least-tested code in the system runs under the worst conditions. |
| `80` | [Constant Work](#constant-work) | Distributed Systems | A system whose work grows with the number of changes or failures does the most work exactly when it has the least headroom. |
| `81` | [Mechanisms, Not Good Intentions](#mechanisms-not-good-intentions) | Organization | Asking people to try harder after a failure changes little, because the failure happened to people who were already trying. |
| `82` | [Andon (Stop the Line)](#andon-stop-the-line) | Operations | Letting anyone who sees an abnormality stop the line keeps a defect from traveling downstream, where it costs more to find and fix. |
| `83` | [Five Whys](#five-whys) | Operations | The first answer to "why did this fail" is usually a symptom, and fixing a symptom leaves the cause in place to fail again. |
| `84` | [Chaos Engineering](#chaos-engineering) | Operations | Resilience that has never been exercised is a hypothesis, and production will test it whether or not you schedule the test. |
| `85` | [Context, Not Control](#context-not-control) | Organization | As an organization grows, rules and approvals tend to scale worse than shared understanding; Netflix's argument is that people given the reasons behind a goal make better local decisions than people given a procedure. |
| `86` | [Approve What Improves Code Health](#approve-what-improves-code-health) | Maintainability | Holding every change to a standard of perfection makes review slow, and slow review leaves the codebase worse, not better. |
| `87` | [Beyoncé Rule](#beyoncé-rule) | Maintainability | In a shared codebase, the behavior no test checks is the behavior that changes without warning. |
| `88` | [Churn Rule](#churn-rule) | Organization | When the team that changes shared infrastructure can push the migration onto its users, the cost of the change multiplies by the number of users. |
| `89` | [Fixed Time, Variable Scope](#fixed-time-variable-scope) | Estimation | When scope is fixed and time is not, the date slips and the scope stays; fixing the time instead forces a choice about what matters. |
| `90` | [Strangler Fig](#strangler-fig) | Maintainability | Replacing a live system piece by piece around its edges is usually safer than replacing it all at once. |
| `91` | [Choose Boring Technology](#choose-boring-technology) | Decision | Every unfamiliar technology a team adopts brings unknown failure modes and a permanent operating cost, and a team can afford only a few of them. |
| `92` | [Technical Debt](#technical-debt) | Maintainability | Code shipped before the team fully understands the problem charges extra on later changes to that code until someone rewrites it. |
| `93` | [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution) | Maintainability | A program in real use must keep changing or grow less useful, and each change makes it more complex unless work is spent to simplify it. |
| `94` | [Bus Factor](#bus-factor) | Organization | The fewer people who can keep a system running, the more its future depends on each of them staying. |
| `95` | [Pesticide Paradox](#pesticide-paradox) | Maintainability | Every way of finding bugs leaves behind the bugs it cannot find, so a test suite that never changes finds fewer and fewer. |
| `96` | [Narratives, Not Slides](#narratives-not-slides) | Decision | An argument cut down to slides and bullets loses the links between its points, so the gaps and warnings that prose would have exposed pass through the review unnoticed. |
| `97` | [One-Version Rule](#one-version-rule) | Maintainability | When consumers may choose which version of a shared dependency to use, each choice becomes a conflict for someone who never made it. |
| `98` | [Genchi Genbutsu (Go and See)](#genchi-genbutsu-go-and-see) | Decision | Decisions made from reports drift away from what is actually happening, because each layer of summary drops the detail that did not fit its form. |
| `99` | [Believability-Weighted Decisions](#believability-weighted-decisions) | Decision | When a group counts every opinion the same, or defers to rank, the people who have actually done the thing before are outvoted by those who have not. |
| `100` | [Braintrust (Notes Without Authority)](#braintrust-notes-without-authority) | Organization | Feedback from people who can overrule the owner gets defended against rather than used; peers with no power to impose a fix can be candid, and the owner can afford to hear them. |
| `101` | [Brandolini's Law](#brandolinis-law) | Cognition | Refuting a false claim takes far more effort than making it, so a stream of cheap claims can swamp the people who have to check them. |
| `102` | [Automation Bias](#automation-bias) | Cognition | People working with an automated aid tend to let it stand in for their own checking: they miss what it fails to flag and follow it when it is wrong. |
| `103` | [Small Changes](#small-changes) | Maintainability | The larger a change sent for review, the less closely each line is read: defects slip through and the change waits longer for a first look. |
| `104` | [Programming as Theory Building](#programming-as-theory-building) | Maintainability | A program's design lives in the heads of the people who built it, and the code and documents carry only part of it, so once those people are gone, changes tend to erode the design even with full documentation in hand. |
| `105` | [Test Oracle Problem](#test-oracle-problem) | Maintainability | A test can only catch a wrong answer if something independent of the code knows the right one, and for many programs nothing does. |
| `106` | [The Lethal Trifecta](#the-lethal-trifecta) | Security | An AI agent that can read private data, takes in content from outside and can send data out can be steered into leaking that data by whoever wrote the content. |
| `107` | [Cost of Delay](#cost-of-delay) | Decision | Work gets ordered by size, by gut feel or by whoever asks loudest, while what each item loses every week it waits goes uncounted, so the most valuable work often waits behind the merely visible. |
| `108` | [The Last Responsible Moment](#the-last-responsible-moment) | Decision | Commit too early and a guess hardens into the design; wait too long and an option quietly expires, so the decision gets made by default without anyone making it. |
| `109` | [Pre-Mortem](#pre-mortem) | Decision | People who doubt a plan the team has already committed to tend to keep quiet; asking them to explain a failure that has already happened draws the doubts out. |
| `110` | [Wicked Problems](#wicked-problems) | Decision | For some problems, working out what the problem is and choosing a solution are the same act, so the requirements cannot be settled before the design starts and there is no point at which the problem is done. |
| `111` | [Most Ideas Fail](#most-ideas-fail) | Decision | In online controlled experiments at large web companies, most ideas that survived the team's own pruning do nothing or make things worse once they are measured, and experts tend to be poor at telling in advance which ones. |
| `112` | [Kingman's Formula](#kingmans-formula) | Performance | As a server's utilization approaches 100%, the time work spends waiting for it climbs steeply, and variability in arrivals and service multiplies the climb. |
| `113` | [Maker's Schedule, Manager's Schedule](#makers-schedule-managers-schedule) | Organization | People who make things need long unbroken blocks of time, and a calendar run in one-hour slots breaks those blocks into pieces too small to use. |
| `114` | [McNamara Fallacy](#mcnamara-fallacy) | Decision | Decisions drift toward whatever can be counted, until what cannot be counted is treated as if it did not exist. |
| `115` | [Twyman's Law](#twymans-law) | Cognition | When real effects that large are rare, a metric that moves surprisingly far is more often a bug in the measurement or the analysis than a real effect. |
| `116` | [Psychological Safety](#psychological-safety) | Organization | A team learns when its members admit mistakes, ask for help and disagree, and they do that far more readily when they believe it is safe to. |
| `117` | [End-to-End Arguments](#end-to-end-arguments) | Distributed Systems | A function that only the endpoints can get fully right has to be built at the endpoints anyway, so building it into the layers below mostly adds cost. |
| `118` | [Rule of Least Power](#rule-of-least-power) | Maintainability | The more powerful the language that data, configuration or rules are written in, the less anything else can analyse, transform or reuse them. |
| `119` | [Wheel of Reincarnation](#wheel-of-reincarnation) | Systems | Hardware added to take one job off the main processor gains features one cheap step at a time until it is a general-purpose computer itself; then it either gets a helper of its own or is folded back into the main processor, and the cycle starts again. |
| `120` | [Zero-One-Infinity Rule](#zero-one-infinity-rule) | Maintainability | A cap on how many of something a design allows, set at some number above one with no reason behind it, is a special case users have to memorise and that a real need will eventually hit. |
| `121` | [Heisenbug Hypothesis](#heisenbug-hypothesis) | Distributed Systems | Software that has been tested and has run in production for a while fails, by Jim Gray's conjecture, mostly on rare conditions of timing, load or hardware, so a retry from a clean state often succeeds; the bugs that fail every time are the ones redundancy cannot hide. |
| `122` | [Synchronization of Periodic Messages](#synchronization-of-periodic-messages) | Distributed Systems | Periodic work on separate machines (timers, polls, routing updates, retries, scheduled jobs) does not stay spread out on its own; weak coupling and shared triggers pull it into step, and the switch from smooth to spiky load is abrupt. |
| `123` | [No Silver Bullet](#no-silver-bullet) | Estimation | The hard part of software is working out the concepts it embodies, not writing them down, so no single tool or method that only eases the writing can give a tenfold gain on its own within a decade. |
| `124` | [Dogfooding](#dogfooding) | Operations | People who build a product but do not use it every day never run into the defects and friction that daily use turns up, so their customers find them first. |
| `125` | [Bad Fix Injection](#bad-fix-injection) | Maintainability | A fix is made from where the failure shows, often by someone who does not know the code, so a sizeable share of fixes leave the bug partly in place or bring in a new one. |
| `126` | [Mum Effect](#mum-effect) | Organization | People who know a project is in trouble tend to leave it out of their status reports, so the bad news reaches the people who could change course late or not at all. |
| `127` | [Infant Mortality of Change](#infant-mortality-of-change) | Operations | In complex equipment, failures cluster right after someone touches it (an overhaul, a part swap) rather than as it ages, and in software most outages are set off by a change (a deploy, a configuration push); so even work meant to prevent failure can make a system less reliable for a while. |
| `128` | [ELIZA Effect](#eliza-effect) | Interaction | People read understanding into a program that only keeps a conversation going, and then credit it with knowledge and judgement it does not have. |
| `129` | [Eternal September](#eternal-september) | Organization | When newcomers arrive faster than a community can teach them its norms, the norms stop being passed on and begin to fade. |
| `130` | [Incentive Compatibility](#incentive-compatibility) | Incentives | When a shared allocator hands out resources according to what each user reports about their own needs, the reports drift toward whatever wins the most, unless telling the truth is each user's best move. |
| `131` | [Tragedy of the Commons](#tragedy-of-the-commons) | Incentives | When a resource is open to everyone and nobody manages it, each user keeps the whole gain from using a little more while the cost is spread over all of them, so use keeps growing until the resource is worse for everyone. |
| `132` | [Optimizer's Curse](#optimizers-curse) | Decision | When you choose the best-looking option from several noisy estimates, the winner's estimate is biased high even if every estimate was honest, so what you chose will on average do worse than the number that chose it. |
| `133` | [Metastable Failures](#metastable-failures) | Distributed Systems | A system run efficiently below its advertised capacity can be knocked by a brief trigger into an overload that its own retries, cache misses or failovers keep going after the trigger is gone, until someone pushes hard enough to break it, by shedding load, turning retries off or rebooting. |

### Type 1 vs Type 2 Decisions

`§ 01` · Decision

- **Concept:** Teams spend the caution meant for irreversible decisions on ones they could easily undo.
- **Keep in mind:** Ask whether you can undo it before you ask how sure you are
- **Mechanism:** Bezos's letter makes an argument about organizations. As a company grows it tends to run the heavyweight process built for irreversible (Type 1) decisions on most decisions, reversible (Type 2) ones included. The result, in the letter's words, is "slowness, unthoughtful risk aversion, failure to experiment sufficiently, and consequently diminished invention."
- **Counter:** **Hidden One-Way Doors** — many decisions look reversible and are not (a public API, a data format written to disk, a price announced to customers), and fast-tracking them ships a commitment you cannot take back.
- **Guideline:** Classify a decision before you schedule the debate. If you could undo it within a sprint at a cost you would accept, let one person or a small group decide it this week. Keep the full review for decisions that touch persisted data, public interfaces, security, or something already promised to customers.
- **Source:** Jeff Bezos, *2015 Letter to Shareholders* (Amazon.com, Inc., filed April 2016) — the letter that introduced the "Type 1 / Type 2 decisions" framing. The 1997 letter is the "Day 1" letter and does not contain it. — [source ↗](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm)
- **See also:** [Sunk Cost Fallacy](#sunk-cost-fallacy) · [Parkinson's Law](#parkinsons-law) · [Disagree and Commit](#disagree-and-commit) · [Narratives, Not Slides](#narratives-not-slides) · [Test Oracle Problem](#test-oracle-problem) · [The Last Responsible Moment](#the-last-responsible-moment)

### Normalization of Deviance

`§ 02` · Safety

- **Concept:** A broken rule that causes no immediate harm quietly becomes the new normal.
- **Keep in mind:** An exception that caused no harm is not proof that it is safe
- **Mechanism:** Vaughan found no rule-breaking villains at NASA. Each time O-ring erosion appeared and the shuttle came back safely, engineers documented it, judged it acceptable, and widened what counted as acceptable for the next flight. Every step was reasoned and signed off. The deviation became the standard through the organization's normal process, which is why nobody felt they were taking a risk.
- **Counter:** **Error Budget** — not every deviation is a precursor; a team that investigates every one stops shipping and starts ignoring the investigations, so an agreed allowance keeps the real alarms visible.
- **Guideline:** When a check fails and you ship anyway, write down who decided, why, and when it will be reviewed. In postmortems, ask which past exceptions made this one look normal.
- **In practice:** The board that investigated the 2003 loss of Space Shuttle Columbia found that foam had been shed on many earlier flights, with left bipod ramp foam lost on 10 percent of the flights with visible evidence, and that NASA had come to treat it as normal. When a large piece of bipod foam struck the booster on STS-112 in October 2002, management did not classify it as an In-Flight Anomaly and downgraded it to an "action" item. [account ↗](https://govinfo.library.unt.edu/caib/news/report/pdf/vol1/chapters/chapter8.pdf)
- **Source:** Diane Vaughan, *The Challenger Launch Decision: Risky Technology, Culture, and Deviance at NASA* (University of Chicago Press, 1996; enlarged edition 2016, which is what this links to) — where the term is coined, from the Challenger O-ring decisions. — [source ↗](https://www.press.uchicago.edu/ucp/books/book/chicago/C/bo22781921.html)
- **See also:** [Swiss Cheese Model](#swiss-cheese-model) · [Normal Accident Theory](#normal-accident-theory) · [Boy Scout Rule](#boy-scout-rule) · [Normalcy Bias](#normalcy-bias) · [Broken Windows Theory](#broken-windows-theory) · [Blameless Postmortem](#blameless-postmortem) · [Error Budget](#error-budget) · [Andon (Stop the Line)](#andon-stop-the-line) · [Mum Effect](#mum-effect)

### Chesterton's Fence

`§ 03` · Systems

- **Concept:** Code or rules whose origin you don't know look like clutter, which makes them tempting to delete.
- **Keep in mind:** Learn why it is there before you remove it, but set a deadline on the search
- **Mechanism:** A rule or a branch of code records the answer to a problem, not the problem. The incident it prevents, the customer it was written for and the person who added it are rarely in the file, so the answer looks like noise. Removing it is cheap and instant; the cost arrives later, often to someone else, when the problem it answered comes back.
- **Counter:** **Time-Boxed Archaeology** — taken absolutely the rule removes nothing ever, because the reason is sometimes gone with the person who had it.
- **Guideline:** You are forbidden from removing a "fence" (code/rule) until you can explain why it was put there — but put a deadline on the search. When it expires, take the fence down behind a flag, with a rollback ready, and watch what complains.
- **In practice:** In 2006 a Debian maintainer removed a line from OpenSSL's random number generator because Valgrind flagged it for reading uninitialized memory, writing that he had "no idea what effect this really has on the RNG." That line was what added the caller's data to the entropy pool, leaving the process ID as the only unpredictable input. Until the flaw was announced in May 2008, ssh-keygen on Debian-based systems could produce only about 32,767 different keys of each type and size. [account ↗](https://research.swtch.com/openssl)
- **Source:** G. K. Chesterton, *The Thing* (1929) — the original parable of the fence in the road. — [source ↗](https://www.chesterton.org/taking-a-fence-down/)
- **See also:** [Eagleson's Law](#eaglesons-law) · [YAGNI](#yagni) · [Bad Fix Injection](#bad-fix-injection)

### Normalcy Bias

`§ 04` · Cognition

- **Concept:** Faced with a real anomaly, people reach for the familiar, harmless explanation.
- **Keep in mind:** Ask what it would mean if it were real before you explain it away
- **Mechanism:** Most anomalies really are the usual thing, so the usual explanation is right most of the time, and people learn to reach for it. In a real emergency that habit becomes delay: people look for confirmation, check with others, and finish what they were doing before acting. In an incident it sounds like "probably a transient network blip" while the database is corrupting.
- **Counter:** **Alarm Fatigue** — treating every anomaly as the start of a collapse burns out the on-call rotation, and an engineer who escalates everything is soon ignored; most anomalies really are the usual thing.
- **Guideline:** When an error occurs, ask: "If this were the start of a total system collapse, what would the next 10 minutes look like?" If that scares you, investigate now.
- **Source:** No single originator; the term grew out of disaster-response research on why people delay evacuating. Amanda Ripley, *The Unthinkable: Who Survives When Disaster Strikes — and Why* (Crown, 2008) — the survey this entry relies on, including delay on 9/11 in the World Trade Center. Hirotada Hirose, *Hito wa naze nigeokureru no ka* (Why People Are Late to Evacuate; Shueisha Shinsho, 2004, in Japanese) covers the same pattern. — [source ↗](https://en.wikipedia.org/wiki/Normalcy_bias)
- **See also:** [Murphy's Law](#murphys-law) · [Normalization of Deviance](#normalization-of-deviance) · [Occam's Razor](#occams-razor)

### Law of Triviality

`§ 05` · Organization

- **Concept:** Discussion goes to the parts everyone understands, not the parts that matter.
- **Keep in mind:** Spend the discussion where the risk is, not where the opinions are
- **Mechanism:** Parkinson's committee approves a reactor in minutes and spends forty-five on a bicycle shed, because everyone can picture a shed and only a few can judge a reactor. Commenting on what you understand feels like contributing, and the cost of the discussion is the same whatever its subject, so attention flows to the cheapest topic rather than the most important one.
- **Counter:** **Names Are Interfaces** — the small, easy-to-discuss things are sometimes the permanent ones; a public API name or a config key is cheap to argue about and expensive to change after release.
- **Guideline:** Move everything a tool can decide (format, import order, lint rules) out of human review. When a review thread is mostly style, stop it and ask one question about the riskiest part of the change. In meetings, put the most expensive or riskiest item first on the agenda.
- **In practice:** On October 2, 1999, FreeBSD developer Poul-Henning Kamp wrote to the project's mailing list after a long argument over whether sleep(1) should accept fractional seconds. He called that thread "the most blatant example of a bike shed discussion we have had ever in FreeBSD," noting that small, easy-to-grasp changes draw endless debate while complex ones pass with little comment. [account ↗](https://phk.freebsd.dk/sagas/bikeshed/)
- **Source:** C. Northcote Parkinson, *Parkinson's Law and Other Studies in Administration* (Houghton Mifflin, 1957), in the chapter "High Finance, or the Point of Vanishing Interest" — the original bike-shed committee parable. Published in the UK as *Parkinson's Law: The Pursuit of Progress* (John Murray, 1958). — [source ↗](https://en.wikipedia.org/wiki/Law_of_triviality)
- **See also:** [Parkinson's Law](#parkinsons-law) · [Disagree and Commit](#disagree-and-commit) · [Approve What Improves Code Health](#approve-what-improves-code-health) · [Believability-Weighted Decisions](#believability-weighted-decisions)

### Gall's Law

`§ 06` · Systems

- **Concept:** Complex systems that work usually grew from simple systems that worked; designed ones rarely do.
- **Keep in mind:** Distrust a design that has to work all at once to work at all
- **Mechanism:** A design written from scratch has to anticipate every interaction between its parts, and in a complex system most interactions are only discovered by running it. A simple system that works has already had its interactions tested by use; each addition is then a small change to something known. A system designed whole has to discover all its interactions at once, after the investment has been made.
- **Counter:** **Some Systems Cannot Grow From a Toy** — a payments ledger, a safety interlock or a protocol with many independent implementers has to be right in its first version, and evolving it in production means running the incorrect versions on real money or real people.
- **Guideline:** Ship the smallest version that does one real job end to end, and grow it in steps that each keep it working. When a rewrite is proposed, ask which working system it will grow from.
- **In practice:** In March 2005 the FBI terminated the Virtual Case File, a three-year, $170 million effort to replace its paper-based case management in one system, after a pilot in a field office confirmed the project was not working. The Justice Department's Inspector General recorded that its replacement, Sentinel, would instead be built in four overlapping phases, each delivering distinct capabilities, starting with a web portal. [account ↗](https://oig.justice.gov/sites/default/files/legacy/reports/FBI/a0614/final.pdf)
- **Source:** John Gall, *General Systemantics: An Essay on How Systems Work, and Especially How They Fail* (General Systemantics Press, 1975); reissued as *Systemantics: How Systems Work and Especially How They Fail* (Quadrangle, 1977) — "A complex system that works is invariably found to have evolved from a simple system that worked." — [source ↗](https://en.wikipedia.org/wiki/John_Gall_(author))
- **See also:** [Worse is Better](#worse-is-better) · [YAGNI](#yagni) · [Second-System Effect](#second-system-effect) · [Strangler Fig](#strangler-fig) · [No Silver Bullet](#no-silver-bullet)

### Conway's Law

`§ 07` · Organization

- **Concept:** Systems end up shaped like the communication paths of the teams that build them.
- **Keep in mind:** To change the architecture, change the teams first
- **Mechanism:** Every interface in a system has to be agreed by the people on either side of it. Where people talk every day, interfaces can be fine-grained and change often; where they rarely talk, interfaces become coarse, formal and slow to change. So the boundaries that are easy to build are the ones that match the communication paths, and the design converges on them whether anyone intends it or not.
- **Counter:** **Monolith First** — giving every team its own service imports the costs of a distributed system; sometimes one team should own one deployable unit whatever the org chart says.
- **Guideline:** If you want a modular architecture, create modular, independent teams first. Do not fight the org chart with code.
- **In practice:** In a 2008 Harvard Business School study, Alan MacCormack, John Rusnak and Carliss Baldwin compared pairs of software products that do the same job, one built by a tightly coupled commercial firm and one by a loosely coupled open source community. In every pair the open source product was significantly more modular, and a change to one component in the commercial product could spread to others up to eight times as much. The authors read this as evidence consistent with a product's architecture mirroring the organization that builds it. [account ↗](https://ideas.repec.org/p/hbs/wpaper/08-039.html)
- **Source:** Melvin E. Conway, *How Do Committees Invent?* (Datamation, April 1968). — [source ↗](https://www.melconway.com/Home/Committees_Paper.html)
- **See also:** [Dunbar's Number](#dunbars-number) · [Brooks' Law](#brooks-law) · [Single Responsibility Principle](#single-responsibility-principle) · [You Build It, You Run It](#you-build-it-you-run-it) · [Context, Not Control](#context-not-control)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/diagrams/conways-law-en-dark.svg">
  <img alt="Two team structures and the two architectures they produce" src="./assets/diagrams/conways-law-en-light.svg">
</picture>

The architecture is downstream of the communication structure, not the org chart on paper — the one that describes who actually talks to whom. Redraw the teams and the seam moves with them; redraw the diagram alone and the old seam grows back.

### Hyrum's Law

`§ 08` · Systems

- **Concept:** With enough users, every observable behavior of a system, bugs included, is depended on.
- **Keep in mind:** Assume everything users can observe has been promised
- **Mechanism:** A contract says what is promised; users see what happens. Response order, timing, error text, the exact rounding: each is observable, and with enough users someone builds on each one, usually without knowing it was never promised. The cost lands on the maintainer, who discovers the dependency only when a "safe" internal change breaks a customer.
- **Counter:** **Deliberate Variance** — if every observable behavior were sacred nothing could ever change, so vary what you never promised — randomized iteration order, planned outages — and the dependency never forms.
- **Guideline:** "Internal" doesn't exist once you have users. Version and feature-flag what you promise; deliberately vary what you do not, so nobody can build on it in the first place.
- **In practice:** In 2010 a Fedora 14 development build of glibc shipped a faster memcpy for some Intel CPUs that copied memory backward, and audio in Adobe's 64-bit Flash plugin turned to noise. Flash had been calling memcpy on overlapping buffers, which the C standard leaves undefined but the old forward copy had happened to handle. The bug thread split over whether glibc should keep the old behavior, with Linus Torvalds arguing memcpy should simply act like memmove. [account ↗](https://bugzilla.redhat.com/show_bug.cgi?id=638477)
- **Source:** Hyrum Wright, *hyrumslaw.com*; canonicalized in *Software Engineering at Google* (Winters, Manshreck, Wright, 2020). — [source ↗](https://www.hyrumslaw.com/)
- **See also:** [Postel's Law](#postels-law) · [Principle of Least Astonishment](#principle-of-least-astonishment) · [Beyoncé Rule](#beyoncé-rule) · [Churn Rule](#churn-rule) · [One-Version Rule](#one-version-rule)

### Brooks' Law

`§ 09` · Organization

- **Concept:** Adding people to a late project tends to make it later, because ramp-up and coordination cost more than they add.
- **Keep in mind:** When a project is late, cut scope or move the date before adding people
- **Mechanism:** Adding people to a late project increases communication overhead quadratically (n(n-1)/2 communication channels for n people). For a while, new people take more time from veterans than they contribute.
- **Counter:** **Partitionable Work** — Brooks introduced the law as "oversimplifying outrageously": people added early, to work that splits cleanly with little communication, do speed it up.
- **Guideline:** If a project is late, cut scope or move the date first. Add people only to work that splits cleanly and that they can start without a veteran's daily help, and do it early, not in the last month.
- **Source:** Fred Brooks, *The Mythical Man-Month* (Addison-Wesley, 1975; anniversary edition 1995), ch. 2 — where the law is stated. — [source ↗](https://en.wikipedia.org/wiki/Brooks%27s_law)
- **See also:** [Conway's Law](#conways-law) · [Dunbar's Number](#dunbars-number) · [Second-System Effect](#second-system-effect) · [Metcalfe's Law](#metcalfes-law)

### XY Problem

`§ 10` · Cognition

- **Concept:** People ask for help with their attempted fix instead of the problem they actually have.
- **Keep in mind:** Look past the question to what the asker is trying to do
- **Mechanism:** Once someone has picked an approach, the approach becomes the problem in their head, and they ask about the step that failed rather than the goal. The helper sees only Y, so they answer Y, and both sides can spend an hour on a solution to a problem that a different X-level approach makes disappear.
- **Counter:** **Answer the Question Asked** — sometimes the asker has already weighed X and needs Y for reasons they do not owe you; interrogating every question is patronizing and slows down the people who knew what they were doing.
- **Guideline:** When someone asks "How do I do Y?", answer Y if it is cheap, then ask once what they are trying to achieve.
- **Source:** Folklore from the Perl IRC and sysadmin communities; canonical write-up at *xyproblem.info*. — [source ↗](https://xyproblem.info/)
- **See also:** [Curse of Knowledge](#curse-of-knowledge) · [Working Backwards](#working-backwards) · [Five Whys](#five-whys) · [Wicked Problems](#wicked-problems)

### Postel's Law

`§ 11` · Distributed Systems

- **Concept:** Systems that assume every peer follows the spec exactly tend to be brittle against the first one that doesn't.
- **Keep in mind:** Be exact in what you send, and explicit about what you tolerate
- **Mechanism:** Specifications are incomplete and implementations are written by different people at different times. A receiver that rejects anything slightly off breaks against the first peer that read the spec differently; a sender that emits only the strict core gives receivers the least to disagree about. Postel's asymmetry helped early internet implementations interoperate before the specs had settled.
- **Counter:** **Maintaining Robust Protocols (RFC 9413)** — tolerating malformed input lets broken senders ship, every receiver then has to copy the tolerance, and the de facto protocol drifts from the spec; the IAB now asks protocol designers to keep maintaining their specifications so tolerance does not become permanent, and calls ignoring faulty input almost always the wrong fix.
- **Guideline:** Send exactly what the spec says. Accept small deviations at the edge only where they are documented and logged, and set a date to stop accepting them.
- **In practice:** RFC 9413 (2023), written by Martin Thomson and David Schinazi to examine the robustness principle, recounts that some widely deployed TLS servers dropped the connection when a ClientHello ended with an empty extension, even though TLS lets extensions appear in any order. Clients that followed the spec exactly broke against those servers, so they had to avoid that ordering to keep working. [account ↗](https://www.rfc-editor.org/rfc/rfc9413.html)
- **Source:** Jon Postel, *RFC 761* (DoD Standard TCP, January 1980) §2.10 — "be conservative in what you do, be liberal in what you accept from others". The same guidance appears in *RFC 760* (IP) §3.2 in different words, and verbatim again in *RFC 793* (1981). — [source ↗](https://www.rfc-editor.org/rfc/rfc761)
- **See also:** [Hyrum's Law](#hyrums-law) · [Fallacies of Distributed Computing](#fallacies-of-distributed-computing)

### Hanlon's Razor

`§ 12` · Organization

- **Concept:** People read malice into delays and bugs that are better explained by fatigue or missing context.
- **Keep in mind:** Look for what was missing before you look for who meant it
- **Mechanism:** Inside a team the people whose work affects you are mostly invisible: you see the broken build, not the pager that woke them at 4 AM or the requirement they were never told about. Intent fills the gap in the story, and malice is the most vivid intent available. Acting on it turns a fixable gap in context into a conflict between people.
- **Counter:** **Assume Breach** — some failures are malicious, and an attacker relies on looking like an honest mistake; the xz utils backdoor (2024) came from a helpful, patient contributor.
- **Guideline:** Before you attribute a failure to intent, find out what the person could see at the time, and fix what was missing. Raise intent only with evidence, and then privately.
- **In practice:** When Cloudflare's network began failing on November 18, 2025, the team at first suspected a hyper-scale DDoS attack, a suspicion strengthened when its separately hosted status page went down at the same time by coincidence. The real cause was a database permissions change that made a query return duplicate rows, doubling a Bot Management feature file past a size limit in the routing software. Cloudflare's postmortem states the outage was not caused by any attack or malicious activity. [account ↗](https://blog.cloudflare.com/18-november-2025-outage/)
- **Source:** Robert J. Hanlon, contributed to *Murphy's Law Book Two* (Arthur Bloch, 1980). — [source ↗](https://en.wikipedia.org/wiki/Hanlon%27s_razor)
- **See also:** [Bystander Effect](#bystander-effect) · [Occam's Razor](#occams-razor) · [Blameless Postmortem](#blameless-postmortem) · [Psychological Safety](#psychological-safety)

### Hofstadter's Law

`§ 13` · Estimation

- **Concept:** Work takes longer than estimated, even when the estimate already allows for that.
- **Keep in mind:** Trust what past work actually took over how this work looks today
- **Mechanism:** "It always takes longer than you expect, even when you take into account Hofstadter's Law." Estimates are built from the steps you can picture, and the steps you cannot picture (integration surprises, rework, waiting on other people) are exactly the ones missing. Adjusting for that from the inside fails for the same reason: you can only adjust for the surprises you can already imagine.
- **Counter:** **Parkinson's Law** — padding an estimate does not bank the slack; the work expands into it, so a generous estimate can be as late as a tight one.
- **Guideline:** Estimate from what similar past work actually took, not from how this work looks today. Write down, at the start, which scope you will cut when the date is at risk, and re-estimate when a milestone lands rather than only at the end.
- **In practice:** When NASA re-planned the James Webb Space Telescope in 2011, it set an October 2018 launch and built in 13 months of funded schedule reserve, later raised to 14. By early 2018 the GAO reported that the project had used all of that reserve on technical problems such as an anomaly in vibration testing, had moved launch to a window at least five months later, and was likely to slip further. [account ↗](https://www.gao.gov/assets/gao-18-273.pdf)
- **Source:** Douglas Hofstadter, *Gödel, Escher, Bach: an Eternal Golden Braid* (Basic Books, 1979) — where the law is stated. Stanley Gill, "Computers in Great Britain" (*Computers and Automation*, November 1954) — an earlier, related observation, Hartree's Law, as reported by Gill: in 1947 Douglas Hartree stated that "the difference between the date on which any given machine will be completed, and the date of making the observation, is a constant". — [source ↗](https://en.wikipedia.org/wiki/Hofstadter%27s_law)
- **See also:** [Ninety-Ninety Rule](#ninety-ninety-rule) · [Parkinson's Law](#parkinsons-law) · [Fixed Time, Variable Scope](#fixed-time-variable-scope)

### Goodhart's Law

`§ 14` · Incentives

- **Concept:** A number stops measuring well once people are rewarded for moving it.
- **Keep in mind:** Watch the outcome, not the number that stands for it
- **Mechanism:** In Marilyn Strathern's phrasing, "when a measure becomes a target, it ceases to be a good measure." A number is useful because it moves with the thing you care about; once people are rewarded for the number, they find cheaper ways to move it that leave the thing alone. Reward "number of commits" and people make tiny, useless commits.
- **Counter:** **Balanced Scorecards** — you still have to steer by numbers; several measures that are hard to game together, read alongside the work itself, keep the signal longer than refusing to measure.
- **Guideline:** Never use a single metric to judge performance. Observe the system's output, not its proxies.
- **In practice:** In September 2016 the US Consumer Financial Protection Bureau fined Wells Fargo $100 million after the bank's own analysis found employees had opened more than two million deposit and credit card accounts customers may not have authorized. The CFPB said the conduct was "spurred by sales targets and compensation incentives," and that employees were paid for meeting sales goals. [account ↗](https://www.consumerfinance.gov/about-us/newsroom/consumer-financial-protection-bureau-fines-wells-fargo-100-million-widespread-illegal-practice-secretly-opening-unauthorized-accounts/)
- **Source:** Charles Goodhart, *Problems of Monetary Management: The U.K. Experience* (Papers in Monetary Economics, Reserve Bank of Australia, 1975) — the original law; Marilyn Strathern, *'Improving ratings': audit in the British University system* (European Review, 1997) — the "when a measure becomes a target" wording usually quoted. — [source ↗](https://en.wikipedia.org/wiki/Goodhart%27s_law)
- **See also:** [Cobra Effect](#cobra-effect) · [Shirky Principle](#shirky-principle) · [Error Budget](#error-budget) · [Mechanisms, Not Good Intentions](#mechanisms-not-good-intentions) · [Genchi Genbutsu (Go and See)](#genchi-genbutsu-go-and-see) · [McNamara Fallacy](#mcnamara-fallacy) · [Twyman's Law](#twymans-law) · [Incentive Compatibility](#incentive-compatibility)

### Lindy Effect

`§ 15` · Systems

- **Concept:** For ideas and software, the longer something has survived, the longer it is likely to last.
- **Keep in mind:** For things that must last, bet on what has already lasted
- **Mechanism:** For things that do not wear out, every year of survival is evidence of having passed tests that killed the alternatives: changes in hardware, fashion, maintainers and scale. Software that has lasted twenty years has had its bugs found, its edge cases documented and its operators trained. A new tool has not been tested yet, so its expected remaining life is short, however good it looks.
- **Counter:** **The Substrate Changes** — age measures survival under past conditions; when the hardware, scale or threat model shifts, the long-lived choice can be the one that was optimized for a world that no longer exists.
- **Guideline:** If you need a stable system for 10 years, choose a technology that has already been around for 10 years (e.g., PostgreSQL over a new NoSQL).
- **Source:** Coined by Albert Goldman (*New Republic*, 1964); formalized by Benoit Mandelbrot and popularized by Nassim Taleb, *Antifragile* (2012). — [source ↗](https://en.wikipedia.org/wiki/Lindy_effect)
- **See also:** [Worse is Better](#worse-is-better) · [Amara's Law](#amaras-law) · [Choose Boring Technology](#choose-boring-technology)

### Sunk Cost Fallacy

`§ 16` · Decision

- **Concept:** Teams keep funding a failing project because of what they have already spent on it.
- **Keep in mind:** Decide on what lies ahead, not on what is already spent
- **Mechanism:** Stopping a project turns money already spent from "investment" into "loss", and someone has to own that loss in public. Continuing defers the admission and keeps alive the chance of being proved right. Arkes and Blumer found the effect even in people paying for their own theater tickets: those who paid full price attended more often than those who got a discount.
- **Counter:** **The J-Curve** — many worthwhile projects look worst in the middle, and a team that kills everything at the first trough never finishes anything; past investment says nothing, but the remaining cost to finish may be small.
- **Guideline:** Ask: "If we started today with zero investment, would we choose this path?" If no, kill it.
- **Source:** Hal R. Arkes & Catherine Blumer, *The Psychology of Sunk Cost* (Organizational Behavior and Human Decision Processes, 1985). — [source ↗](https://doi.org/10.1016/0749-5978(85)90049-4)
- **See also:** [Type 1 vs Type 2 Decisions](#type-1-vs-type-2-decisions) · [Fixed Time, Variable Scope](#fixed-time-variable-scope) · [Mum Effect](#mum-effect)

### Cargo Cult Engineering

`§ 17` · Cognition

- **Concept:** Teams copy another company's practices without the conditions that made them work.
- **Keep in mind:** Copy a practice only if you have the problem it solved
- **Mechanism:** A practice is visible; the conditions that made it work are not. Another company's process, tool or team model gets published as a description of what they do, without the scale, people and problems that made it pay off, so copying it reproduces the form and not the conditions. Feynman's islanders built a runway, a hut for a controller and wooden headphones, and the planes did not land.
- **Counter:** **Proven Practice** — deriving everything from first principles throws away other people's hard-won lessons; copying a practice that is widely known to work is usually cheaper than reinventing it.
- **Guideline:** Do not adopt a tool/process because Google uses it. Adopt it because you have the exact problem Google had at that scale.
- **Source:** Richard P. Feynman, *Cargo Cult Science* (Caltech commencement address, 1974). — [source ↗](https://calteches.library.caltech.edu/51/2/CargoCult.htm)
- **See also:** [Survivorship Bias](#survivorship-bias) · [The Bitter Lesson](#the-bitter-lesson)

### Amdahl's Law

`§ 18` · Performance

- **Concept:** Speeding up one part of a system barely helps when the bottleneck is somewhere else.
- **Keep in mind:** Find the bottleneck before you speed anything up
- **Mechanism:** If a fraction s of the work cannot be parallelized or sped up, the whole job can never run faster than 1/s, however much the rest improves. With 5% serial work, even infinite processors give at most a 20× speedup. Effort spent on the parallel part has diminishing returns, and the serial part sets the ceiling.
- **Counter:** **Gustafson's Law** — when the problem grows with the machine, the serial fraction shrinks and speedup keeps climbing.
- **Guideline:** Profile first; time usually concentrates in a small part of the code, often around 1% of it taking 90% of the time. Optimize that part only, and ignore the rest.
- **Source:** Gene Amdahl, *Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities* (AFIPS, 1967). — [source ↗](https://doi.org/10.1145/1465482.1465560)
- **See also:** [Gustafson's Law](#gustafsons-law) · [Premature Optimization](#premature-optimization) · [Theory of Constraints](#theory-of-constraints) · [No Silver Bullet](#no-silver-bullet)

### Law of Leaky Abstractions

`§ 19` · Systems

- **Concept:** Every non-trivial abstraction eventually exposes the details it was meant to hide.
- **Keep in mind:** Use the abstraction, but keep someone who knows what is under it
- **Mechanism:** An abstraction hides details by assuming they behave well, and they behave well only most of the time. TCP hides packet loss until the cable is cut; SQL hides access paths until a missing index turns a query from milliseconds into minutes. When the assumption breaks, the problem shows up in terms of the hidden layer, and only someone who understands that layer can read it.
- **Counter:** **Information Hiding** — most users of an abstraction never hit the leak, and the point of a layer is that most people do not have to learn what is underneath (Parnas, 1972).
- **Guideline:** Use abstractions to move fast, but ensure at least one person on the team understands the layer beneath it.
- **In practice:** At midnight UTC on January 1, 2017, a leap second stepped the clock back, and Cloudflare's RRDNS DNS software computed a negative response time by subtracting a start time from Go's time.Now(), which at the time was not monotonic. The negative value eventually reached rand.Int63n(), which panicked, and some DNS lookups for customers using CNAME records failed, peaking at about 0.2% of queries. [account ↗](https://blog.cloudflare.com/how-and-why-the-leap-second-affected-cloudflare-dns/)
- **Source:** Joel Spolsky, *The Law of Leaky Abstractions* (Joel on Software, 2002). — [source ↗](https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/)
- **See also:** [Tesler's Law](#teslers-law) · [Law of Demeter](#law-of-demeter) · [End-to-End Arguments](#end-to-end-arguments)

### Pareto Principle

`§ 20` · Decision

- **Concept:** Most of the effect comes from a small share of the causes, such as bugs in a few modules.
- **Keep in mind:** Find the few causes that matter and start there
- **Mechanism:** Causes are rarely spread evenly. Pareto noticed it in Italian land ownership; Juran generalized it to quality as "the vital few and the trivial many". In software, defects, load and support tickets tend to cluster in a few modules, endpoints and customers. The ratio is rarely exactly 80/20, but the skew is usually large enough that ranking beats spreading effort evenly.
- **Counter:** **The Long Tail** — the many small causes can add up to more than the few big ones; in availability and security, the rare path you deprioritized is where the outage or breach comes from.
- **Guideline:** Before a quality push, rank modules by defects or incidents over the last quarter and start at the top. Re-rank every quarter; the vital few move.
- **In practice:** Microsoft's 2009 SOSP paper on Windows Error Reporting, drawn from crash reports across about a billion machines, states that error reports "follow a Pareto distribution with a small number of bugs accounting for most error reports." The top 500 buckets accounted for 65% of all error reports for Windows Vista, and when ranked by volume, the first quarter of reports came from well under 1% of buckets. [account ↗](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/sosp153-glerum-web.pdf)
- **Source:** Vilfredo Pareto, *Cours d'Économie Politique* (1896); applied to quality engineering by Joseph M. Juran (*Quality Control Handbook*, 1951). — [source ↗](https://en.wikipedia.org/wiki/Pareto_principle)
- **See also:** [Premature Optimization](#premature-optimization) · [Cost of Delay](#cost-of-delay)

### Survivorship Bias

`§ 21` · Cognition

- **Concept:** Conclusions drawn only from successes ignore the failures that used the same strategy.
- **Keep in mind:** Count the failures before you copy the success
- **Mechanism:** Success stories are easy to find because the successes are still around to tell them; the projects that used the same strategy and failed left no blog post, no conference talk and no case study. Any sample built from what survived is skewed toward whatever survival looks like. Wald's bombers are the classic case: the planes that came back showed where a plane could be hit and still return, so the armor belonged where the returning planes had no holes.
- **Counter:** **Learning From Success (Safety-II)** — studying only failures misses why things usually go right; most of the time the same messy practices succeed, and that is evidence too.
- **Guideline:** Before adopting a strategy because "Company X succeeded with it," research how many companies failed using the same approach. The dead don't write blog posts.
- **Source:** Abraham Wald, *A Method of Estimating Plane Vulnerability Based on Damage of Survivors* (Statistical Research Group, Columbia University, 1943; reprinted by the Center for Naval Analyses, 1980) — the WWII bomber-armor analysis. — [source ↗](https://en.wikipedia.org/wiki/Survivorship_bias)
- **See also:** [Cargo Cult Engineering](#cargo-cult-engineering) · [Amara's Law](#amaras-law) · [Most Ideas Fail](#most-ideas-fail) · [McNamara Fallacy](#mcnamara-fallacy) · [Twyman's Law](#twymans-law) · [Optimizer's Curse](#optimizers-curse)

### Kernighan's Law

`§ 22` · Maintainability

- **Concept:** Debugging is harder than writing, so code written at your cleverest is beyond your debugging.
- **Keep in mind:** Write code a tired stranger could debug
- **Mechanism:** Kernighan and Plauger's words are: "Everyone knows that debugging is twice as hard as writing a program in the first place. So if you're as clever as you can be when you write it, how will you ever debug it?" When you write code you hold the whole design in your head. Debugging starts from a symptom, often months later and often by someone else, and has to rebuild that context from the code alone. Every trick that made the code shorter to write makes the rebuilding longer.
- **Counter:** **Leverage of Abstraction** — the clever version is sometimes the short, correct one; a well-chosen data structure or library can remove whole classes of bugs that the "simple" hand-written loop keeps.
- **Guideline:** In review, ask whether the next on-call engineer could explain the code without the author. If a trick is worth keeping, name it, link to where it is explained and add a test that pins its behavior.
- **Source:** Brian W. Kernighan & P. J. Plauger, *The Elements of Programming Style*, 2nd ed. (McGraw-Hill, 1978), ch. 2 — the original wording; the "by definition, not smart enough" version is a later paraphrase. — [source ↗](https://en.wikipedia.org/wiki/The_Elements_of_Programming_Style)
- **See also:** [Eagleson's Law](#eaglesons-law) · [KISS Principle](#kiss-principle) · [Brandolini's Law](#brandolinis-law)

### Cobra Effect

`§ 23` · Incentives

- **Concept:** An incentive meant to reduce a problem rewards people for producing more of it.
- **Keep in mind:** Ask how each incentive could be earned without fixing anything
- **Mechanism:** A bounty pays for evidence of the problem, not for the problem going away, and evidence is usually cheaper to produce than the outcome. Siebert named the effect after an undocumented anecdote from colonial Delhi, a cobra bounty that led to cobra farming. The documented case is Hanoi in 1902, where a French bounty on rat tails led people to cut off tails and release the rats to breed, and rats were farmed outside the city. When such a bounty ends, the stock it created is released and the problem is bigger than before.
- **Counter:** **Incentives Mostly Work** — most bounties and targets do move behavior the intended way; refusing to reward the outcome because it could be gamed leaves the problem unpaid-for.
- **Guideline:** For every incentive, ask how someone would earn it without fixing the problem, pay for the outcome rather than the evidence where you can, and decide in advance how you will wind it down.
- **In practice:** Under the Kyoto Protocol's Clean Development Mechanism, factories making the refrigerant HCFC-22 could earn carbon credits for destroying HFC-23, a potent greenhouse gas the process gives off. Lambert Schneider's 2011 study in Climate Policy found that these plants produced significantly less HFC-23 in periods when no credits could be claimed, and that their HCFC-22 output appeared to be set mainly by CDM rules. He concluded the scheme gave "perverse incentives to generate more HFC-23." [account ↗](https://ideas.repec.org/a/taf/tcpoxx/v11y2011i2p851-864.html)
- **Source:** Horst Siebert, *Der Kobra-Effekt: Wie man Irrwege der Wirtschaftspolitik vermeidet* (DVA, 2001) — who named the effect; the documented Hanoi case is Michael G. Vann, *Of Rats, Rice, and Race: The Great Hanoi Rat Massacre* (French Colonial History, 2003). — [source ↗](https://en.wikipedia.org/wiki/Perverse_incentive)
- **See also:** [Goodhart's Law](#goodharts-law) · [Jevons Paradox](#jevons-paradox) · [Incentive Compatibility](#incentive-compatibility)

### Dunbar's Number

`§ 24` · Organization

- **Concept:** People keep only about 150 stable relationships. Engineers extrapolate: past shared context, added headcount goes to coordination.
- **Keep in mind:** When people lose track of each other's work, it is time to split
- **Mechanism:** Humans can maintain approximately 150 stable social relationships. Dunbar's result is about neocortex size and group size across primates — it is not about work teams. What engineering extrapolates from it is a separate argument: communication channels grow as n(n-1)/2, so past the size where everyone can still hold everyone else's context, added people go into coordination rather than output.
- **Counter:** **Coordination Through Interfaces** — large groups do ship coherent systems (the Linux kernel has thousands of contributors) when the interfaces between parts are stable enough that most people never need each other's context.
- **Guideline:** Watch for the symptom, not a number: when the people on one team can no longer say what everyone else is working on, or status meetings start multiplying, split along the seams of the system. Treat any specific size limit as a convention, not a finding.
- **Source:** Robin I. M. Dunbar, *Neocortex size as a constraint on group size in primates* (Journal of Human Evolution, 1992). The smaller team-size figures usually quoted alongside it are not Dunbar's finding: 7±2 is folklore, and the two-pizza rule is an Amazon convention attributed to Jeff Bezos ("We try to create teams that are no larger than can be fed by two pizzas", AWS, *Introduction to DevOps on AWS*). — [source ↗](https://doi.org/10.1016/0047-2484(92)90081-J)
- **See also:** [Conway's Law](#conways-law) · [Brooks' Law](#brooks-law) · [Miller's Law](#millers-law) · [Metcalfe's Law](#metcalfes-law) · [Ringelmann Effect](#ringelmann-effect) · [Eternal September](#eternal-september)

### Worse is Better

`§ 25` · Systems

- **Concept:** A simpler design that is easy to build and adopt tends to beat a more correct but complex one.
- **Keep in mind:** Keep the implementation simple and spend the care on the interface
- **Mechanism:** A simpler, "inferior" design that is easy to implement and adopt will beat a theoretically "correct" but complex design in the real world. Unix beat Lisp. HTTP beat CORBA.
- **Counter:** **The Right Thing** — Gabriel's own opposite: when the interface is hard to change later (a protocol, a file format, a security boundary) getting it right first can matter more than getting it out first.
- **Guideline:** For anything users will build on, ship the simplest version whose interface you can live with for years; keep the implementation simple and spend the care on the interface.
- **In practice:** In the 1980s the OSI networking standards were written by international committees that, unable to settle disputes between the computer and telecom camps, put options for both designs into the standard, making it larger and more complex. TCP/IP was already running on ARPA's network and its specifications were free, while OSI documents had to be bought from ISO. By the early 1990s TCP/IP had won, and in 1992 Internet engineers loudly rejected an ISO protocol offered as a replacement for IP. [account ↗](https://spectrum.ieee.org/osi-the-internet-that-wasnt)
- **Source:** Richard P. Gabriel, *Lisp: Good News, Bad News, How to Win Big* (1991) — the "Worse is Better" essay. — [source ↗](https://www.dreamsongs.com/RiseOfWorseIsBetter.html)
- **See also:** [Gall's Law](#galls-law) · [Lindy Effect](#lindy-effect) · [Second-System Effect](#second-system-effect)

### Cunningham's Law

`§ 26` · Organization

- **Concept:** People are quicker to correct a wrong answer than to answer a question.
- **Keep in mind:** Post your best guess and let others correct it
- **Mechanism:** A plausible reading: answering a question means admitting you have time to help a stranger; correcting a wrong answer feels like defending the record, and it costs less because the wrong answer already set out the structure. So a confident mistake draws replies that an open question does not. The law is itself an example: Cunningham disowns it, yet it still circulates under his name.
- **Counter:** **Wrong Answers Persist** — the correction does not always arrive, and the wrong answer gets copied and indexed in the meantime; in shared docs, a guess must be labeled as a guess.
- **Guideline:** When documentation is missing, write your best understanding, mark it as unverified, and send it to the person most likely to know.
- **Source:** Steven McGeady, comment on a New York Times blog (2010), recalling advice Ward Cunningham gave him in the early 1980s about Usenet. Cunningham disowns it: "a misquote that disproves itself by propagating through the internet as Cunningham's Law." — [source ↗](https://meta.wikimedia.org/wiki/Cunningham%27s_Law)
- **See also:** [Linus's Law](#linuss-law) · [Brandolini's Law](#brandolinis-law)

### Bystander Effect

`§ 27` · Organization

- **Concept:** The more people who see a problem, the less likely any one of them is to act on it.
- **Keep in mind:** If everyone owns it, no one does, so name one person
- **Mechanism:** In an emergency, the more people who are present, the less likely any single person is to take action. "Someone else will handle it." A meta-analysis of five decades of studies (Fischer et al., Psychological Bulletin, 2011) found the effect weaker when the danger is obvious, but a page in a busy channel rarely looks like danger. In engineering, a page sent to a group channel often means nobody responds.
- **Counter:** **Single Point of Failure** — naming one owner every time makes that person the bottleneck and the bus factor; the owner should coordinate the response, not do all of it.
- **Guideline:** Never say "Can someone look at this?" Instead, say "@name, you are investigating this." Assign a single, named owner for every incident.
- **Source:** John M. Darley & Bibb Latané, *Bystander Intervention in Emergencies: Diffusion of Responsibility* (JPSP, 1968). — [source ↗](https://doi.org/10.1037/h0025589)
- **See also:** [Hanlon's Razor](#hanlons-razor) · [Ringelmann Effect](#ringelmann-effect) · [Blameless Postmortem](#blameless-postmortem) · [Bus Factor](#bus-factor) · [Tragedy of the Commons](#tragedy-of-the-commons)

### Murphy's Law

`§ 28` · Safety

- **Concept:** Given enough time and traffic, a failure mode that can happen eventually will.
- **Keep in mind:** Build the failure path as if it will run, because in time it will
- **Mechanism:** The popular form is "Anything that can go wrong, will go wrong." Given enough time, traffic, or unexpected input, every latent failure mode eventually fires. Engineers who design only for the happy path build systems that are one network blip away from collapse.
- **Counter:** **Risk Budgeting** — defending against every conceivable failure costs more than some of the failures; rank failure modes by likelihood and cost and accept the cheap, rare ones.
- **Guideline:** Treat every external dependency, retry, and timeout as something that *will* fail in production. Build the failure path before the success path.
- **In practice:** On February 28, 2017, an AWS engineer running a playbook to remove a few servers from an S3 billing subsystem in US-EAST-1 mistyped one input, and the command removed far more servers, including ones the S3 index and placement subsystems depended on. S3 in the region could not serve requests until those subsystems restarted, about four hours later. AWS's fix was to change the tool so it removes capacity more slowly and refuses to take any subsystem below its minimum required capacity. [account ↗](https://aws.amazon.com/message/41926/)
- **Source:** Capt. Edward A. Murphy Jr., USAF Project MX981 (1949); popularized by Maj. John Paul Stapp. Accounts of the original words conflict; see Nick T. Spark, *A History of Murphy's Law* (2006). — [source ↗](https://en.wikipedia.org/wiki/Murphy%27s_law)
- **See also:** [Normalcy Bias](#normalcy-bias) · [Fallacies of Distributed Computing](#fallacies-of-distributed-computing) · [Chaos Engineering](#chaos-engineering) · [Pre-Mortem](#pre-mortem)

### Boy Scout Rule

`§ 29` · Maintainability

- **Concept:** Code decays because cleanup tends to be deferred to a refactor that rarely happens.
- **Keep in mind:** Leave what you touch a little better, in the same diff
- **Mechanism:** Codebases decay because cleanup is always "someone else's job." Each engineer absorbs the entropy hit but defers the fix to a future refactor that never lands. The graph trends down.
- **Counter:** **One Reason Per Diff** — cleanup riding along with a behavior change hides the change, and a pull request that also renames forty things is one nobody reviews.
- **Guideline:** Always leave the code cleaner than you found it, and keep the cleanup small enough to read inside the same diff — a one-line rename, a clearer comment, a deleted dead branch. Anything bigger gets its own commit.
- **Source:** Robert C. Martin, *The Boy Scout Rule*, in Kevlin Henney (ed.), *97 Things Every Programmer Should Know* (O'Reilly, 2010) — adapting Baden-Powell's "leave this world a little better than you found it". Also stated in *Clean Code* (2008). — [source ↗](https://www.oreilly.com/library/view/97-things-every/9780596809515/ch08.html)
- **See also:** [Normalization of Deviance](#normalization-of-deviance) · [Broken Windows Theory](#broken-windows-theory) · [Approve What Improves Code Health](#approve-what-improves-code-health) · [Technical Debt](#technical-debt) · [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution) · [Small Changes](#small-changes)

### Tesler's Law

`§ 30` · Systems

- **Concept:** A system's inherent complexity can't be removed, only moved to someone else.
- **Keep in mind:** Complexity only moves, so know who you moved it to
- **Mechanism:** Every system has an irreducible amount of complexity that cannot be removed — only relocated. Hide it from the user and it lands on the developer. Hide it from the developer and it lands on the operator. Hide it from the operator and it lands on the customer at 3 AM.
- **Counter:** **Accidental Complexity** — Brooks split complexity into essential and accidental; much of what a system carries is the accidental kind, and that can be deleted rather than moved.
- **Guideline:** When a "simple API" feels too clean, ask: who absorbed the complexity I just removed? If you can't name them, you didn't simplify — you displaced.
- **Source:** Larry Tesler, interviewed in Dan Saffer, *Designing for Interaction* (New Riders, 2006) — recalling that he formulated the Law of Conservation of Complexity at Apple in the mid-1980s while arguing for MacApp. — [source ↗](https://en.wikipedia.org/wiki/Law_of_conservation_of_complexity)
- **See also:** [Law of Leaky Abstractions](#law-of-leaky-abstractions) · [Ashby's Law of Requisite Variety](#ashbys-law-of-requisite-variety) · [No Silver Bullet](#no-silver-bullet)

### Dunning-Kruger Effect

`§ 31` · Cognition

- **Concept:** People who are least skilled at something tend to overrate their ability the most.
- **Keep in mind:** Treat confidence as a reason to check the record, not as evidence
- **Mechanism:** Lacking expertise in a domain also means lacking the meta-skill required to recognize one's own incompetence. In the original study the bottom quartile scored around the 12th percentile and placed themselves near the 60th. Top performers *under*-rated themselves, because they assumed others found the task as easy as they did.
- **Counter:** **Calibrated Confidence** — the effect is contested — much of the classic pattern is reproduced by regression to the mean in noisy self-assessment, so treat overconfidence as a prompt to check the record rather than as a diagnosis.
- **Guideline:** When someone declares a hard problem "easy," check their domain history before trusting the estimate. During scoping, pair confident newcomers with quiet veterans and weight the quiet voice.
- **Source:** Justin Kruger & David Dunning, *Unskilled and Unaware of It* (JPSP, 1999). — [source ↗](https://doi.org/10.1037/0022-3514.77.6.1121)
- **See also:** [Curse of Knowledge](#curse-of-knowledge) · [Peter Principle](#peter-principle) · [Believability-Weighted Decisions](#believability-weighted-decisions)

### Curse of Knowledge

`§ 32` · Cognition

- **Concept:** Once you know something, you can't easily imagine what it's like not to know it.
- **Keep in mind:** You cannot see your own assumptions, so watch a newcomer try
- **Mechanism:** Once you know a thing, you cannot easily imagine not knowing it. Engineers write docs, error messages, and APIs that are obvious to themselves and opaque to the next person who has to use them.
- **Counter:** **Write for Your Audience** — docs that explain everything bury the expert reader; an operator at 3 AM needs the command, not the tutorial.
- **Guideline:** Before shipping documentation or a public API, have someone who has never touched the system attempt the task while you watch silently. Their confusion points exactly at the assumptions you forgot to spell out.
- **Source:** Colin Camerer, George Loewenstein & Martin Weber, *The Curse of Knowledge in Economic Settings: An Experimental Analysis* (Journal of Political Economy, 1989). — [source ↗](https://doi.org/10.1086/261651)
- **See also:** [XY Problem](#xy-problem) · [Dunning-Kruger Effect](#dunning-kruger-effect) · [Principle of Least Astonishment](#principle-of-least-astonishment) · [Context, Not Control](#context-not-control) · [Bus Factor](#bus-factor) · [Narratives, Not Slides](#narratives-not-slides) · [Braintrust (Notes Without Authority)](#braintrust-notes-without-authority) · [Programming as Theory Building](#programming-as-theory-building) · [Dogfooding](#dogfooding) · [Eternal September](#eternal-september)

### Swiss Cheese Model

`§ 33` · Safety

- **Concept:** Every safeguard has holes; accidents happen when the holes in several layers line up.
- **Keep in mind:** Never stop at the one layer that failed
- **Mechanism:** Every protective layer (review, test, alert, runbook, rollback) has holes. Accidents happen when holes across multiple independent layers happen to align. No single layer can ever be perfect, so resilience comes from layers that fail in independent ways.
- **Counter:** **Normal Accident Theory** — layers are not independent and each one adds interactions of its own; past a point, another safeguard is another way to fail.
- **Guideline:** During an incident review, do not stop at "the one thing that failed." Enumerate every layer that should have caught the failure and ask why each hole was open at exactly that moment. The fix is rarely a single layer; prefer changes that make the layers fail independently of each other.
- **In practice:** On January 31, 2017, a GitLab.com engineer meant to wipe the data directory of a lagging PostgreSQL replica but ran the command on the primary. Then every safeguard turned out to have its own hole: the daily pg_dump backups had been failing because of a version mismatch, the failure emails were rejected so nobody saw them, and disk snapshots were not enabled for the database servers. GitLab restored from a six-hour-old staging snapshot and lost about 5,000 projects, 5,000 comments and 700 user accounts created in that window. [account ↗](https://about.gitlab.com/blog/2017/02/10/postmortem-of-database-outage-of-january-31/)
- **Source:** James Reason, *Human Error* (Cambridge University Press, 1990) — the layered-defenses model; the Swiss-cheese picture of it is from Reason, *Human error: models and management* (BMJ, 2000), which is what this links to. Larouzée & Le Coze (Safety Science, 2020) trace the cheese metaphor to Rob Lee. — [source ↗](https://doi.org/10.1136/bmj.320.7237.768)
- **See also:** [Normalization of Deviance](#normalization-of-deviance) · [Normal Accident Theory](#normal-accident-theory) · [Blameless Postmortem](#blameless-postmortem) · [Five Whys](#five-whys) · [Automation Bias](#automation-bias) · [The Lethal Trifecta](#the-lethal-trifecta) · [Heisenbug Hypothesis](#heisenbug-hypothesis)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/diagrams/swiss-cheese-model-en-dark.svg">
  <img alt="Four defensive layers, each with holes; an incident happens where the holes line up" src="./assets/diagrams/swiss-cheese-model-en-light.svg">
</picture>

Every layer has holes, and the holes move. The incident is not the failure of one layer — it is the moment four independent holes happen to align. Which is why the fix is rarely the layer that failed last.

### Premature Optimization

`§ 34` · Performance

- **Concept:** Optimizing before measuring spends effort on code that isn't the bottleneck.
- **Keep in mind:** Tune only what you measured; decide early only what you cannot tune later
- **Mechanism:** Knuth's full sentence is: "We should forget about small efficiencies, say about 97% of the time: premature optimization is the root of all evil. Yet we should not pass up our opportunities in that critical 3%." Intuition about where time goes is usually wrong, so effort spent before measuring lands on code that is not hot. It adds complexity, and by entangling hot and cold paths it makes the real optimization harder to do later.
- **Counter:** **Performance Is Architecture** — some performance is set by early design (data layout, number of round trips, sync vs async) and cannot be profiled in later; for those decisions, think about speed before there is anything to measure.
- **Guideline:** Write the obvious code first. Only optimize hot paths that a profiler proves are bottlenecks. Leave the other 97% of the code simple — that's where the next maintainer will live.
- **In practice:** For years GTA Online took minutes to load. In 2021 a player who goes by t0st profiled it and found that almost all the time went to two plain pieces of code: a parser that called sscanf, and through it strlen, again and again over a 10 MB JSON file, and a duplicate check that compared each of 63,000 items against every item before it. Patching just those two spots cut his load time from about six minutes to 1 minute 50 seconds, and Rockstar shipped a fix in March 2021. [account ↗](https://nee.lv/2021/02/28/How-I-cut-GTA-Online-loading-times-by-70/)
- **Source:** Donald E. Knuth, *Structured Programming with go to Statements* (Computing Surveys, 1974). Jon Bentley, "Bumper-Sticker Computer Science", *Programming Pearls* (CACM 28(9), September 1985) — Michael Jackson's two rules of program optimization, as quoted there: "Don't do it." and, for experts only, "Don't do it yet." A blunter rule than Knuth's, which allows optimizing once measurement shows the critical 3%. — [source ↗](https://doi.org/10.1145/356635.356640)
- **See also:** [Amdahl's Law](#amdahls-law) · [Pareto Principle](#pareto-principle)

### Linus's Law

`§ 35` · Maintainability

- **Concept:** A bug that stumps one person is often obvious to someone else looking at the same code.
- **Keep in mind:** When the same bugs slip through, add different eyes, not harder looks
- **Mechanism:** "Given enough eyeballs, all bugs are shallow." A defect that looks impossible to one person often becomes trivial when many independent perspectives are applied to it — provided the code is actually visible to those perspectives.
- **Counter:** **Many Eyes, Few Looking** — visibility is not review; the Heartbleed bug sat in OpenSSL's public source for two years before its disclosure in 2014, and some code needs a few paid, expert eyes rather than many casual ones.
- **Guideline:** If the same class of bug keeps slipping through, the fix is not more careful review by the same people — it is exposing the code to more, differently-shaped eyes. Rotate reviewers, open up internal libraries, run bug bounties.
- **In practice:** The Heartbleed bug entered OpenSSL in December 2011 and shipped in OpenSSL 1.0.1 in March 2012, in code that was open for anyone to read and ran on a large part of the web's servers. It became public only on April 7, 2014, after engineers at Codenomicon and Neel Mehta of Google Security found it independently. Many potential eyeballs did not mean many actual reviewers. [account ↗](https://heartbleed.com/)
- **Source:** Eric S. Raymond, *The Cathedral and the Bazaar* (1999) — named for Linus Torvalds. — [source ↗](https://web.archive.org/web/2024/http://www.catb.org/~esr/writings/cathedral-bazaar/cathedral-bazaar/)
- **See also:** [Cunningham's Law](#cunninghams-law) · [Brandolini's Law](#brandolinis-law) · [Small Changes](#small-changes)

### CAP Theorem

`§ 36` · Distributed Systems

- **Concept:** During a network partition, a data store must give up either consistency or availability.
- **Keep in mind:** Choose what to give up before the partition chooses for you
- **Mechanism:** A networked data store cannot simultaneously guarantee **C**onsistency, **A**vailability, and **P**artition tolerance. Because network partitions are not optional in the real world, the live choice is really between consistency and availability *at the moment a partition happens*.
- **Counter:** **PACELC / Tunable Consistency** — partitions are rare; the trade-off you pay every day is latency against consistency (Abadi, 2012), so a design argued only in CAP terms ignores the normal case.
- **Guideline:** Decide *before* an outage whether each operation prefers consistency or availability. The partition will happen; the only question is what your system does when it does.
- **In practice:** On October 21, 2018, a 43-second network cut between GitHub's East Coast hub and its primary East Coast data center led its MySQL failover tooling to promote West Coast databases, and both sites ended up holding writes the other lacked. GitHub chose to keep data consistent over keeping the site fully available: it paused webhooks and Pages builds and ran degraded for 24 hours and 11 minutes while it reconciled the data. Its postmortem says the extended degradation was worth ensuring the consistency of users' data. [account ↗](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/)
- **Source:** Eric Brewer, *Towards Robust Distributed Systems* (PODC keynote, 2000); proved by Seth Gilbert & Nancy Lynch (*SIGACT News*, 2002). — [source ↗](https://doi.org/10.1145/564585.564601)
- **See also:** [Two Generals Problem](#two-generals-problem) · [Fallacies of Distributed Computing](#fallacies-of-distributed-computing)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/diagrams/cap-theorem-en-dark.svg">
  <img alt="The CAP triangle, with partition tolerance marked as not optional and the live choice on the remaining edge" src="./assets/diagrams/cap-theorem-en-light.svg">
</picture>

The triangle is usually drawn as "pick two", which is misleading — you do not get to decline partitions, the network declines for you. P is a fact about the world. The only choice you actually make is the one along the bottom edge, and you make it before the partition, not during it.

### Little's Law

`§ 37` · Performance

- **Concept:** In a stable system, the average number of items inside equals arrival rate times average time spent.
- **Keep in mind:** To finish faster, start less
- **Mechanism:** In any stable system, the average number of items in the system (L) equals the average arrival rate (λ) times the average time each item spends in it (W): **L = λW**. It holds regardless of arrival distribution or service discipline.
- **Counter:** **Utilization** — cut work-in-progress too far and servers sit idle between arrivals; throughput drops and the work you refused still has to be done somewhere.
- **Guideline:** To cut time-in-system without adding capacity, start less work: cap work-in-progress and shed, reject or defer what exceeds the cap, so the excess is refused quickly instead of queuing slowly. A cap without shedding just moves the queue somewhere you are not measuring.
- **In practice:** Netflix used to configure fixed concurrency limits for its services through laborious performance testing, and in auto-scaling systems those limits went stale, so a service could fall over instead of shedding excess load. Its open-source concurrency-limits library instead derives each service's limit from Little's Law, limit = average RPS × average latency, and adjusts it at runtime from measured latency. [account ↗](https://github.com/Netflix/concurrency-limits)
- **Source:** John D. C. Little, *A Proof for the Queuing Formula L = λW* (Operations Research, 1961). — [source ↗](https://doi.org/10.1287/opre.9.3.383)
- **See also:** [The Tail at Scale](#the-tail-at-scale) · [Theory of Constraints](#theory-of-constraints) · [Small Changes](#small-changes) · [Cost of Delay](#cost-of-delay) · [Kingman's Formula](#kingmans-formula) · [Maker's Schedule, Manager's Schedule](#makers-schedule-managers-schedule)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/diagrams/littles-law-en-dark.svg">
  <img alt="A queue with arrival rate lambda, L items in the system, and time W spent in it" src="./assets/diagrams/littles-law-en-light.svg">
</picture>

L = λW binds the three quantities, so you cannot move one without moving another. Arrival rate is set by your users, not by you. That leaves one lever you actually control: cap the work in progress, and latency falls out of the arithmetic — no faster server required.

### Two Generals Problem

`§ 38` · Distributed Systems

- **Concept:** Over an unreliable channel, two parties can never be certain they have agreed.
- **Keep in mind:** Sent is not received, so design for retries
- **Mechanism:** Two parties communicating over an unreliable channel can never be *certain* they have reached agreement — every message needs an acknowledgment, which itself needs an acknowledgment, forever. No fixed number of messages yields common knowledge.
- **Counter:** **Good-Enough Certainty** — certainty is impossible but rarely needed; TCP, payments and every RPC run on high probability plus a way to reconcile, and waiting for proof means never acting.
- **Guideline:** Never assume "I sent it, so they got it." Make every cross-network action safely retryable and idempotent, and reconcile state instead of trusting a single round-trip.
- **In practice:** Stripe's 2017 engineering post on API idempotency starts from a case the client cannot resolve: a call can succeed on the server but the connection breaks before the response arrives, so the client cannot know whether the charge happened. Rather than trying to get certainty, Stripe has clients send an idempotency key with each request, so a retry with the same key returns the saved result instead of charging the customer twice. [account ↗](https://stripe.com/blog/idempotency)
- **Source:** E. A. Akkoyunlu, K. Ekanadham & R. V. Huber, *Some Constraints and Tradeoffs in the Design of Network Communications* (SOSP, 1975) — the first statement of the problem; named "the two generals problem" and framed as a database problem by Jim Gray, *Notes on Data Base Operating Systems* (1978). — [source ↗](https://doi.org/10.1145/800213.806523)
- **See also:** [CAP Theorem](#cap-theorem) · [End-to-End Arguments](#end-to-end-arguments)

### Peter Principle

`§ 39` · Organization

- **Concept:** People tend to get promoted until they reach a role they are bad at, and stay there.
- **Keep in mind:** Promote for the next role, not as a reward for this one
- **Mechanism:** In a hierarchy, people are promoted on performance in their *current* role, not the one above. So everyone tends to rise until they reach a role they are bad at — and there they stay. Competence is promoted away; incompetence accumulates.
- **Counter:** **People Grow Into Roles** — promoting only those already proven at the next level means nobody gets the chance to learn it; stretch roles with support and a way back are how most good managers were made.
- **Guideline:** Do not promote your best engineer into management as a reward — it removes a great engineer and risks creating a poor manager. Offer a technical ladder, and evaluate candidates for the role above, not the one they already mastered.
- **In practice:** Alan Benson, Danielle Li and Kelly Shue studied sales workers at 131 U.S. firms and published the results in 2019. They found that firms promoted their best salespeople into management even when other observable traits better predicted who would be a good manager, and estimated that promoting people with lower managerial potential was costly. Firms leaned less on sales numbers when the management job carried more responsibility. [account ↗](https://doi.org/10.1093/qje/qjz017)
- **Source:** Laurence J. Peter & Raymond Hull, *The Peter Principle* (1969). — [source ↗](https://en.wikipedia.org/wiki/Peter_principle)
- **See also:** [Dunning-Kruger Effect](#dunning-kruger-effect) · [Shirky Principle](#shirky-principle)

### Parkinson's Law

`§ 40` · Organization

- **Concept:** Work expands to fill the time available for it.
- **Keep in mind:** Give open-ended work a short box
- **Mechanism:** "Work expands so as to fill the time available for its completion." Give a task a week and it takes a week; the same task with a two-day deadline ships in two days. Slack is consumed, not banked.
- **Counter:** **Slack** — work that is always squeezed into the shortest box has no room for the thinking, learning and recovery that keep quality up (DeMarco, Slack, 2001).
- **Guideline:** Set deliberately short timeboxes for open-ended work and review at the deadline. A tight box forces the scoping decisions an open one defers forever.
- **Source:** C. Northcote Parkinson, *Parkinson's Law* (The Economist, 19 November 1955); expanded into *Parkinson's Law and Other Studies in Administration* (Houghton Mifflin, 1957). — [source ↗](https://www.economist.com/news/1955/11/19/parkinsons-law)
- **See also:** [Type 1 vs Type 2 Decisions](#type-1-vs-type-2-decisions) · [Law of Triviality](#law-of-triviality) · [Hofstadter's Law](#hofstadters-law) · [Fixed Time, Variable Scope](#fixed-time-variable-scope) · [Kingman's Formula](#kingmans-formula) · [Maker's Schedule, Manager's Schedule](#makers-schedule-managers-schedule)

### Wirth's Law

`§ 41` · Performance

- **Concept:** Software gets slower faster than hardware gets faster.
- **Keep in mind:** Treat faster hardware as a budget to protect, not to spend
- **Mechanism:** "Software is getting slower more rapidly than hardware becomes faster." Each hardware gain is absorbed by added abstraction layers, features, and carelessness, so user-perceived speed stays flat or worsens.
- **Counter:** **Programmer Time Over Machine Time** — hardware is cheap and engineers are not; much of the "bloat" is abstraction that let a feature ship in weeks instead of months.
- **Guideline:** Treat the speed a faster machine buys you as a budget to protect, not a license to spend. Set a performance budget and fail the build when a release regresses against it.
- **Source:** Niklaus Wirth, *A Plea for Lean Software* (IEEE Computer, February 1995) — where Wirth quotes the line as "Reiser's law", crediting his colleague Martin Reiser; the name Wirth's Law was attached later. — [source ↗](https://doi.org/10.1109/2.348001)
- **See also:** [Jevons Paradox](#jevons-paradox) · [Moore's Law](#moores-law)

### Ninety-Ninety Rule

`§ 42` · Estimation

- **Concept:** The last 10% of the work tends to take as long as the first 90% did.
- **Keep in mind:** Expect "almost done" to hide as much work again
- **Mechanism:** "The first 90% of the code accounts for the first 90% of the development time. The remaining 10% of the code accounts for the other 90% of the development time." The visible work hides a second, equally large body of integration, edge cases, and polish.
- **Counter:** **Good Enough to Ship** — the last 10% is sometimes not worth doing; polish nobody uses and edge cases nobody hits can be cut, and the hard part is deciding which.
- **Guideline:** When something looks "almost done," assume an entire second project remains: the last-10% of hardening, edge cases, and integration. Schedule it explicitly instead of treating it as a rounding error.
- **Source:** Tom Cargill (Bell Labs); popularized by Jon Bentley, "Bumper-Sticker Computer Science", *Programming Pearls* (CACM 28(9), September 1985), where it is called the "Rule of Credibility". — [source ↗](https://en.wikipedia.org/wiki/Ninety%E2%80%93ninety_rule)
- **See also:** [Hofstadter's Law](#hofstadters-law) · [Strangler Fig](#strangler-fig)

### Eagleson's Law

`§ 43` · Maintainability

- **Concept:** Your own code that you haven't read in six months might as well be someone else's.
- **Keep in mind:** Write for the stranger you will be in six months
- **Mechanism:** "Any code of your own that you haven't looked at for six months might as well have been written by someone else." Your mental model of the code evaporates far faster than the code does; context is not stored in the source.
- **Counter:** **Comments Rot** — the code is the only description that is guaranteed current; a comment or ADR that is not maintained becomes a confident lie, which is worse than nothing.
- **Guideline:** Write code and commit messages for the stranger you will become in six months. If a decision is not obvious from the code, record the *why* in a comment or an ADR — not just in your head.
- **Source:** Origin unknown. Programming folklore attributed to a Peter Eagleson, of whom nothing else is recorded; the line circulates in collections of programming laws, with no first publication found. — [source ↗](https://wiki.c2.com/?EaglesonsLaw)
- **See also:** [Chesterton's Fence](#chestertons-fence) · [Kernighan's Law](#kernighans-law) · [Programming as Theory Building](#programming-as-theory-building)

### Hick's Law

`§ 44` · Interaction

- **Concept:** The more options people are given, the longer they take to choose one.
- **Keep in mind:** Make each option earn its place
- **Mechanism:** The time to make a decision grows logarithmically with the number of choices: **T = b·log₂(n+1)**. More options do not just add visual clutter — they measurably slow every user down. Hick measured choice among equally likely options; on a menu people already know, they search rather than choose, so the law applies most to unfamiliar screens.
- **Counter:** **Expert Efficiency** — hiding options behind menus and defaults costs frequent users clicks and discoverability; a dense screen that experts learn once can be faster than a sparse one.
- **Guideline:** Cut the number of choices on any screen or API surface to the few that matter; push the rest behind defaults and progressive disclosure. Fewer doors, faster decisions.
- **Source:** William E. Hick (1952) and Ray Hyman (1953) — the "Hick–Hyman Law." — [source ↗](https://doi.org/10.1080/17470215208416600)
- **See also:** [Miller's Law](#millers-law) · [Fitts's Law](#fittss-law)

### Fitts's Law

`§ 45` · Interaction

- **Concept:** Small, distant targets take longer to hit and get missed more often.
- **Keep in mind:** Make frequent actions big and close, and dangerous ones small and far
- **Mechanism:** The time to move to a target depends on its distance and size: distant, small targets are slow and error-prone; near, large targets are fast. Pointing is a physical act with a measurable cost.
- **Counter:** **Deliberate Friction** — the same law that makes a button easy to hit makes it easy to hit by accident; for irreversible actions a slower, harder target is the point.
- **Guideline:** Make frequent actions big and close to where the pointer already is; make destructive ones small, far from the frequent ones, and behind a confirmation. Screen edges and corners are effectively infinite targets, because the pointer stops there, so put primary actions there.
- **In practice:** Apple put the Macintosh menu bar at the top edge of the screen, while Microsoft, Sun and others attached menu bars to each window. Bruce Tognazzini, who wrote Apple's early interface guidelines, explained in 1999 that a menu on the screen edge has effectively infinite height, because the pointer stops there, so users can fling the mouse up without aiming, and he called Mac menus at least five times faster to reach. In a test he ran at Apple with a second monitor stacked above, so the menu bar was no longer on an edge, users overshot, slowed down, and their access times fell to about those of Windows users. [account ↗](https://www.asktog.com/columns/022DesignedToGiveFitts.html)
- **Source:** Paul M. Fitts, *The Information Capacity of the Human Motor System in Controlling the Amplitude of Movement* (Journal of Experimental Psychology, 1954). — [source ↗](https://doi.org/10.1037/h0055392)
- **See also:** [Hick's Law](#hicks-law)

### Miller's Law

`§ 46` · Cognition

- **Concept:** Working memory holds only a handful of chunks (Miller said about seven; later estimates are lower).
- **Keep in mind:** Don't make people hold more than a few things at once
- **Mechanism:** Miller put the span of immediate memory at about seven chunks; later work, notably Cowan (2001), puts working memory nearer four. Either way the limit is small, and past it people drop items rather than slow down.
- **Counter:** **Too Much Chunking** — every grouping is a level of indirection; split a short list into named groups and people now have to remember the groups as well.
- **Guideline:** Group related items into a handful of named chunks — phone-number style — wherever a person must hold state in their head: function arguments, form fields, menu groups, on-call steps.
- **Source:** George A. Miller, *The Magical Number Seven, Plus or Minus Two* (Psychological Review, 1956); Nelson Cowan, *The magical number 4 in short-term memory: A reconsideration of mental storage capacity* (Behavioral and Brain Sciences, 2001) — the lower estimate. — [source ↗](https://doi.org/10.1037/h0043158)
- **See also:** [Dunbar's Number](#dunbars-number) · [Hick's Law](#hicks-law) · [Zero-One-Infinity Rule](#zero-one-infinity-rule)

### Fallacies of Distributed Computing

`§ 47` · Distributed Systems

- **Concept:** Networked code quietly assumes eight things about the network that are false in production.
- **Keep in mind:** Write as if the network will fail, lag and cost you
- **Mechanism:** Newcomers to distributed systems silently assume the network is reliable, latency is zero, bandwidth is infinite, the network is secure, topology is stable, there is one administrator, transport cost is zero, and the network is homogeneous. Each of these eight can fail in production, and the code that assumed it fails with it.
- **Counter:** **Don't Distribute** — Fowler's first law of distributed object design; the cheapest way to survive the eight fallacies is not to make the call remote in the first place.
- **Guideline:** Before shipping any cross-process call, name which of the eight assumptions you are relying on and add an explicit timeout, retry, and failure path for each.
- **Source:** L. Peter Deutsch drafted seven at Sun Microsystems in 1994, folding in four "Fallacies of Networked Computing" already identified there by Bill Joy and Lyon (given as Dave Lyon in the source, often as Tom Lyon); James Gosling added the eighth around 1997 — Ingrid Van Den Hoogen, *Deutsch's Fallacies, 10 Years After* (Java Developer's Journal, 2004). Arnon Rotem-Gal-Oz, *Fallacies of Distributed Computing Explained* (2006), is the standard commentary. — [source ↗](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing)
- **See also:** [Postel's Law](#postels-law) · [Murphy's Law](#murphys-law) · [CAP Theorem](#cap-theorem) · [Static Stability](#static-stability) · [Chaos Engineering](#chaos-engineering) · [End-to-End Arguments](#end-to-end-arguments)

### Ironies of Automation

`§ 48` · Safety

- **Concept:** Automation leaves people only the hardest cases, after their skills have faded from disuse.
- **Keep in mind:** The more you automate, the more people must practise by hand
- **Mechanism:** Automating the routine parts of a task leaves the human only the rarest, hardest exceptions — while their manual skill and situational awareness atrophy from disuse, precisely at the moment a failing automated system hands control back to them.
- **Counter:** **Toil** — keeping people on routine manual work only to keep them practiced has its own cost: repetitive work that scales with load, burns time and invites slips, so the push to automate is real, and the tension is resolved by better human-machine teaming rather than by automating less.
- **Guideline:** Keep operators sharp with regular game-days and hands-on drills, and design handoffs so a human takes over with context, not cold.
- **In practice:** On June 1, 2009, ice crystals likely blocked the pitot probes of Air France flight 447, the speed readings disagreed, and the autopilot disconnected over the Atlantic. The crew's manual inputs destabilized the flight path and they did not recognize the stall that followed. France's BEA listed among the causes an absence of training in manual handling at high altitude. [account ↗](https://bea.aero/fileadmin/uploads/tx_elyextendttnews/presentation.rapport.final.05juillet2012.en_04.pdf)
- **Source:** Lisanne Bainbridge, *Ironies of Automation* (Automatica, 1983). — [source ↗](https://doi.org/10.1016/0005-1098(83)90046-8)
- **See also:** [Normal Accident Theory](#normal-accident-theory) · [Toil](#toil) · [Avoid Fallback](#avoid-fallback) · [Automation Bias](#automation-bias)

### Principle of Least Privilege

`§ 49` · Security

- **Concept:** Every permission a component doesn't need widens the damage when something goes wrong.
- **Keep in mind:** Start from nothing and grant only what is proven necessary
- **Mechanism:** Every component granted more authority than it strictly needs enlarges the blast radius of any bug, compromise, or accident, and multiplies the interactions an auditor must reason about.
- **Counter:** **Psychological Acceptability** — over-restriction that users route around defeats itself.
- **Guideline:** Default every process, service account, and token to deny, then add only the minimal scopes the job provably needs; re-audit the grants whenever the job changes.
- **In practice:** In the 2019 Capital One breach, a firewall misconfiguration let an outsider run commands on one server and obtain credentials for the role used by its web application firewall. According to the DOJ complaint, that role could list more than 700 folders or buckets of data in Capital One's cloud storage and copy out the ones it had permissions for. [account ↗](https://www.justice.gov/media/1019711/dl?inline)
- **Source:** Jerome Saltzer & Michael Schroeder, *The Protection of Information in Computer Systems* (Proceedings of the IEEE, 1975). — [source ↗](https://web.mit.edu/Saltzer/www/publications/protection/)
- **See also:** [Kerckhoffs's Principle](#kerckhoffss-principle) · [The Lethal Trifecta](#the-lethal-trifecta) · [Rule of Least Power](#rule-of-least-power)

### Kerckhoffs's Principle

`§ 50` · Security

- **Concept:** A system that is secure only while its design stays secret is not secure.
- **Keep in mind:** Assume the attacker has read your design, and keep the secret in the keys
- **Mechanism:** A cryptosystem should remain secure even if everything about it except the key is public. Secrecy of the algorithm is brittle: mechanisms leak, get reverse-engineered, and get reused across systems.
- **Counter:** **Defense in Depth** — obscurity may be one thin extra layer, never the foundation.
- **Guideline:** Assume the attacker has your source and design. Put all of the secret in rotatable keys, and never rely on a hidden algorithm to protect anything.
- **In practice:** NXP kept the design of CRYPTO1, the 48-bit cipher in its MIFARE Classic smart card, secret, and the card was used in transit systems such as London's Oyster card and the Dutch OV-chipkaart. In 2008 researchers at Radboud University Nijmegen reverse engineered the cipher and authentication protocol from recorded card-reader traffic. Their attack recovers the secret key from one or two authentication attempts with a genuine reader in under a second, enough to clone a card. [account ↗](https://doi.org/10.1007/978-3-540-88313-5_7)
- **Source:** Auguste Kerckhoffs, *La cryptographie militaire* (Journal des sciences militaires, January and February 1883) — the principle, stated as the second of six requirements; both parts are scanned at the linked page. — [source ↗](https://www.petitcolas.net/kerckhoffs/)
- **See also:** [Principle of Least Privilege](#principle-of-least-privilege) · [The Lethal Trifecta](#the-lethal-trifecta)

### Gustafson's Law

`§ 51` · Performance

- **Concept:** When the problem grows with the machine, parallel speedup keeps growing nearly linearly.
- **Keep in mind:** Ask whether the problem grows with the machine
- **Mechanism:** For a fixed time budget, a larger machine lets you solve a proportionally larger problem, so the serial fraction shrinks with scale and speedup grows near-linearly — the optimistic counterpart to Amdahl's fixed-workload pessimism.
- **Counter:** **Amdahl's Law** — for a fixed-size workload, the serial fraction still hard-caps speedup.
- **Guideline:** Before justifying more cores, ask whether the problem size grows with the hardware. If the workload is fixed, reason with Amdahl; if it scales, Gustafson applies.
- **In practice:** In a 2023 paper, AMD engineers ran rocHPL, their Linpack implementation for the Frontier supercomputer, on 1 to 128 nodes of Frontier's early-access system Crusher. At each node count they grew the problem size N to fill the GPUs' memory again, rather than holding it fixed. Performance went from 153 TFLOPS on one node to 17.75 PFLOPS on 128 nodes, over 90% weak-scaling efficiency. [account ↗](https://arxiv.org/abs/2304.10397)
- **Source:** John L. Gustafson, *Reevaluating Amdahl's Law* (Communications of the ACM, 1988). — [source ↗](https://doi.org/10.1145/42411.42415)
- **See also:** [Amdahl's Law](#amdahls-law) · [Moore's Law](#moores-law)

### The Tail at Scale

`§ 52` · Distributed Systems

- **Concept:** When one request fans out to many servers, the slowest one sets the response time.
- **Keep in mind:** In a fan-out, watch the tail, not the average
- **Mechanism:** In a service that fans out to many components, rare per-node slowness (GC pauses, contention, a failing disk) is near-certain to hit some node on every request. So tail latency (p99, p99.9) governs the user experience even when medians look healthy.
- **Counter:** **Redundancy Has a Price** — hedged and tied requests add load; don't chase the tail where the median is what users feel.
- **Guideline:** Set SLOs on p99/p99.9, not the mean, and deploy tail-tolerance — hedged requests, micro-partitioning — instead of trying to make every node uniformly fast.
- **In practice:** In August 2021, Grafana's tracing backend Tempo 1.1 added hedged requests: when a read from object storage takes longer than a set threshold, Tempo sends it again and uses whichever answer comes back. With the threshold at the backend's p99, only the slowest 1% of requests are resent. Grafana reported that query p99 fell from about 4.5 seconds to 2.5 seconds, a 45% improvement. [account ↗](https://grafana.com/blog/2021/08/27/grafana-tempo-1.1-released-new-hedged-requests-reduce-latency-by-45/)
- **Source:** Jeffrey Dean & Luiz André Barroso, *The Tail at Scale* (Communications of the ACM, 2013). — [source ↗](https://doi.org/10.1145/2408776.2408794)
- **See also:** [Little's Law](#littles-law) · [Error Budget](#error-budget) · [Kingman's Formula](#kingmans-formula) · [Synchronization of Periodic Messages](#synchronization-of-periodic-messages)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/diagrams/tail-at-scale-en-dark.svg">
  <img alt="One request fanning out to 100 leaves; the odds that at least one is slow" src="./assets/diagrams/tail-at-scale-en-light.svg">
</picture>

A leaf that is slow one request in a hundred is invisible on its own. Fan out to 100 of them and the same leaf-level p99 becomes the median user experience: 63% of requests now wait on a straggler. Tail latency is not a per-node property at scale — it is an arithmetic consequence of the fan-out.

### Ashby's Law of Requisite Variety

`§ 53` · Systems

- **Concept:** A controller can only handle a system if it can respond to as many states as the system has.
- **Keep in mind:** Match the system's variety, or cut it down
- **Mechanism:** A controller can regulate a system only if it can match the variety of states that system can produce. Under-powered control simply cannot cope with a sufficiently rich environment.
- **Counter:** **Constrain the Environment** — excess control variety is itself cost and complexity.
- **Guideline:** When incidents keep escaping your alerts and runbooks, either add matching response capability or deliberately shrink the system's state space: fewer configurations, stricter inputs.
- **Source:** W. Ross Ashby, *An Introduction to Cybernetics* (Chapman & Hall, 1956; the linked scan is the Wiley, New York, printing of the same year), ch. 11 — the law of requisite variety. — [source ↗](https://archive.org/details/introductiontocy00ashb)
- **See also:** [Tesler's Law](#teslers-law) · [Normal Accident Theory](#normal-accident-theory) · [KISS Principle](#kiss-principle)

### Law of Demeter

`§ 54` · Maintainability

- **Concept:** Code that reaches through other objects' internals breaks when anything in the chain changes.
- **Keep in mind:** Talk to your neighbours, not to their neighbours
- **Mechanism:** An object that reaches through other objects' internals (`a.getB().getC().doThing()`) couples itself to the entire dependency chain, so a change anywhere along that chain ripples back and breaks it.
- **Counter:** **Pragmatism over Dogma** — strict application breeds forwarding and wrapper bloat.
- **Guideline:** Only call methods on your direct collaborators, your arguments, objects you create, and your own fields. If you are chaining getters, add a method to the object that owns the data.
- **Source:** Karl Lieberherr & Ian Holland, *Assuring Good Style for Object-Oriented Programs* (IEEE Software, 1989). — [source ↗](https://doi.org/10.1109/52.35588)
- **See also:** [Law of Leaky Abstractions](#law-of-leaky-abstractions) · [DRY Principle](#dry-principle) · [Single Responsibility Principle](#single-responsibility-principle)

### Jevons Paradox

`§ 55` · Incentives

- **Concept:** Making a resource cheaper to use can increase how much of it is used in total.
- **Keep in mind:** Make something cheaper and expect more of it to be used
- **Mechanism:** Making a resource cheaper to use per unit lowers its effective price and can raise total consumption instead of lowering it — the efficiency gain is spent on more usage rather than banked as savings.
- **Counter:** **Cap the Rebound** — pair efficiency with a quota, cap, or price signal to actually capture the savings.
- **Guideline:** When you make something cheaper — compute, storage, an internal API — expect demand to balloon; provision and budget for the rebound instead of assuming a net reduction.
- **In practice:** Sandia National Laboratories researcher Jeff Tsao and colleagues compiled lighting data spanning three centuries, six continents and five lighting technologies. Each gain in efficiency was met by consuming more light, so global energy use for lighting showed a 100% rebound: the efficiency gains were fully offset, and energy use for lighting did not fall. The authors still argue for better lighting, and say their result is misread as proof that efficiency is counterproductive. [account ↗](https://www.sandia.gov/-jytsao/energy/)
- **Source:** William Stanley Jevons, *The Coal Question* (Macmillan, 1865), ch. 7 — "It is wholly a confusion of ideas to suppose that the economical use of fuel is equivalent to a diminished consumption." — [source ↗](https://archive.org/details/in.ernet.dli.2015.224624)
- **See also:** [Cobra Effect](#cobra-effect) · [Wirth's Law](#wirths-law)

### Normal Accident Theory

`§ 56` · Safety

- **Concept:** In complex, tightly coupled systems, accidents are built into the structure.
- **Keep in mind:** Loosen the coupling before you add more safeguards
- **Mechanism:** In systems that are both interactively complex and tightly coupled, small independent failures interact in ways no designer anticipated and propagate faster than operators can intervene — so accidents become a property of the structure, not bad luck. Redundancy can bring failure modes of its own. Scott Sagan notes that "each additional engine on an aircraft both increases the likelihood that the redundant engine will keep the plane in the air if all others fail in flight and increases the probability that a single engine will cause an accident", because "[i]n complex systems, independence in theory (or in design) is not necessarily independence in fact."
- **Counter:** **High-Reliability Organizations** — organizations such as aircraft carriers and air-traffic control run tightly coupled, complex systems with very few accidents, through redundancy, deference to expertise and constant attention to small failures.
- **Guideline:** Reduce coupling — add buffers, timeouts, bulkheads, and circuit breakers — and cut complexity before adding more safety interlocks, which themselves add interactions.
- **Source:** Charles Perrow, *Normal Accidents: Living with High-Risk Technologies* (Basic Books, 1984). Scott D. Sagan, "The Problem of Redundancy Problem: Why More Nuclear Security Forces May Produce Less Nuclear Security" (*Risk Analysis* 24(4), 2004) — redundancy as a source of common-mode errors. — [source ↗](https://en.wikipedia.org/wiki/Normal_Accidents)
- **See also:** [Normalization of Deviance](#normalization-of-deviance) · [Swiss Cheese Model](#swiss-cheese-model) · [Ironies of Automation](#ironies-of-automation) · [Ashby's Law of Requisite Variety](#ashbys-law-of-requisite-variety) · [Five Whys](#five-whys)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/diagrams/normal-accident-theory-en-dark.svg">
  <img alt="Perrow's two axes: interaction complexity against coupling, with the accident-prone quadrant marked" src="./assets/diagrams/normal-accident-theory-en-light.svg">
</picture>

Perrow put systems on two axes. Only the top-right quadrant produces accidents nobody designed and nobody can catch in time. Both axes are yours to move: decouple with buffers, timeouts and bulkheads, or cut the interactions. Adding another safety interlock moves you the wrong way on the horizontal one.

### Broken Windows Theory

`§ 57` · Safety

- **Concept:** Visible disorder left unrepaired can signal that standards are optional, inviting more.
- **Keep in mind:** Fix the defect in front of you before it becomes the standard
- **Mechanism:** An unrepaired broken window signals that nobody is watching, which lowers the cost of the next violation. In a codebase, one tolerated hack, one skipped test and one permanently silenced alert together announce that the standard is optional.
- **Counter:** **Repair Is Not Free** — attention spent on paint is attention not spent on the foundation, and the criminological evidence for the original claim is contested.
- **Guideline:** Repair the first visible defect in a file you are already touching, and give every tolerated exception an owner and a date. Do not open a refactor for a window you are not standing next to.
- **In practice:** In a 2008 field experiment in Groningen, researchers attached flyers to bicycles parked in an alley with no trash cans and varied only the wall: clean, or covered in graffiti next to a no-graffiti sign. With the clean wall, 33% of cyclists littered the flyer; with graffiti, 69% did. One visible violation made people more likely to break a different rule. [account ↗](https://www.rug.nl/staff/e.m.steg/keizerlindenbergstegdisorder.pdf)
- **Source:** James Q. Wilson & George L. Kelling, *Broken Windows* (The Atlantic, March 1982). — [source ↗](https://www.theatlantic.com/magazine/archive/1982/03/broken-windows/304465/)
- **See also:** [Normalization of Deviance](#normalization-of-deviance) · [Boy Scout Rule](#boy-scout-rule) · [Approve What Improves Code Health](#approve-what-improves-code-health) · [Eternal September](#eternal-september)

### YAGNI

`§ 58` · Maintainability

- **Concept:** Code built for imagined future needs costs time now and rarely fits the need that arrives.
- **Keep in mind:** Build for the case you have, not the one you imagine
- **Mechanism:** Speculative generality is paid for three times: writing the abstraction, carrying it while it is unused, and unpicking it when the anticipated requirement finally arrives in a different shape. Predictions about future requirements are usually wrong in exactly the details the abstraction fixed.
- **Counter:** **Chesterton's Fence** — YAGNI licenses you not to build something; it never licenses you to delete something whose purpose you have not established.
- **Guideline:** Implement the case you actually have. When you feel the pull to generalize, name the second concrete case first — if you cannot, you do not have a pattern, you have a guess.
- **Source:** Ron Jeffries, Extreme Programming practice notes; named "You Aren't Gonna Need It" and popularized in Kent Beck, *Extreme Programming Explained* (1999). — [source ↗](https://ronjeffries.com/xprog/articles/practices/pracnotneed/)
- **See also:** [Chesterton's Fence](#chestertons-fence) · [Gall's Law](#galls-law) · [Working Backwards](#working-backwards) · [The Last Responsible Moment](#the-last-responsible-moment)

### KISS Principle

`§ 59` · Maintainability

- **Concept:** A system has to be simple enough for an ordinary person to fix under bad conditions.
- **Keep in mind:** Simple means someone else can fix it at 3 AM
- **Mechanism:** "Keep it simple, stupid" came out of aircraft design, where the requirement was that a jet be repairable by an average mechanic in a field with basic tools. The test was never elegance — it was whether an ordinary person could fix it in the worst circumstances the thing would actually meet.
- **Counter:** **Ashby's Law of Requisite Variety** — a system simpler than the problem it has to regulate cannot cope with it, and simplicity below that floor is displaced complexity rather than less of it.
- **Guideline:** Judge a design by who can repair it at 3 AM, not by how it reads in review. If the on-call engineer needs the author on the call, it is not simple — it is familiar to one person.
- **Source:** Attributed to Kelly Johnson at Lockheed's Skunk Works (c. 1960), as a field-maintainability requirement for combat aircraft. — [source ↗](https://en.wikipedia.org/wiki/KISS_principle)
- **See also:** [Kernighan's Law](#kernighans-law) · [Ashby's Law of Requisite Variety](#ashbys-law-of-requisite-variety) · [Choose Boring Technology](#choose-boring-technology) · [Rule of Least Power](#rule-of-least-power)

### DRY Principle

`§ 60` · Maintainability

- **Concept:** Knowledge kept in two places drifts apart, because nothing makes the copies change together.
- **Keep in mind:** Deduplicate knowledge, not text
- **Mechanism:** Duplicated knowledge drifts, because nothing forces the copies to change together. The cost is not the extra characters — it is that some future editor fixes one copy and ships a system that now quietly contradicts itself.
- **Counter:** **Duplication Is Cheaper Than the Wrong Abstraction** — two blocks that merely look alike today will fight each other the moment they need to diverge.
- **Guideline:** Deduplicate knowledge, not text. Before merging two similar blocks, ask whether they change for the same reason and at the request of the same person; if not, leave them apart.
- **Source:** Andrew Hunt & David Thomas, *The Pragmatic Programmer* (Addison-Wesley, 1999) — "every piece of knowledge must have a single, unambiguous, authoritative representation within a system." — [source ↗](https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/)
- **See also:** [Law of Demeter](#law-of-demeter) · [Single Responsibility Principle](#single-responsibility-principle)

### Theory of Constraints

`§ 61` · Performance

- **Concept:** A system's throughput is set by its single tightest bottleneck.
- **Keep in mind:** Improve the bottleneck first, because everything else is waiting on it
- **Mechanism:** Every chain has one weakest link. Improvement anywhere else raises local efficiency while total throughput stays flat — and often makes things worse, because the faster upstream stage simply piles more work in front of the real bottleneck.
- **Counter:** **The Constraint Moves** — relieve one and another takes its place, so a process permanently optimized around yesterday's bottleneck starves at the new one.
- **Guideline:** Find the constraint, exploit it fully before you buy capacity, and subordinate every other stage to it. Then measure again — you have just created a different bottleneck somewhere else.
- **In practice:** In 2001 the Marine Corps Maintenance Center in Albany, Georgia, was overhauling five MK-48 heavy haulers a month against demand for ten, and nearly every shop was thought to be a bottleneck. A Theory of Constraints analysis found enough physical capacity; the real constraint was a push scheduling policy that released work regardless of resource status. After switching to pull scheduling, MK-48 repair cycle time fell from an average of 167 days to 58. [account ↗](https://www.dbrmfg.co.nz/Critical%20Chain%20in%20Marine%20Corps%20Depot.pdf)
- **Source:** Eliyahu M. Goldratt & Jeff Cox, *The Goal: A Process of Ongoing Improvement* (North River Press, 1984). — [source ↗](https://en.wikipedia.org/wiki/Theory_of_constraints)
- **See also:** [Amdahl's Law](#amdahls-law) · [Little's Law](#littles-law) · [Cost of Delay](#cost-of-delay) · [Kingman's Formula](#kingmans-formula)

### Occam's Razor

`§ 62` · Cognition

- **Concept:** The explanation that needs the fewest unverified assumptions is usually the right one.
- **Keep in mind:** Test the explanation with the fewest assumptions first
- **Mechanism:** Under incident pressure the mind reaches for the interesting hypothesis — a kernel bug, a bad disk, an attacker. The explanation requiring the fewest unverified assumptions is often the deploy that went out twenty minutes ago.
- **Counter:** **Hickam's Dictum** — a system can carry several independent faults at once, and the simplest story that fits the symptoms is not automatically the true one.
- **Guideline:** Rank your hypotheses by how many unverified assumptions each needs, and test the cheapest first. Ask "what changed?" before "what is broken?"
- **Source:** Attributed to William of Ockham (c. 1287–1347); the shaving metaphor and the formula *entia non sunt multiplicanda praeter necessitatem* are both later glosses on his principle of parsimony. — [source ↗](https://en.wikipedia.org/wiki/Occam%27s_razor)
- **See also:** [Normalcy Bias](#normalcy-bias) · [Hanlon's Razor](#hanlons-razor)

### Single Responsibility Principle

`§ 63` · Maintainability

- **Concept:** A module serving two groups gets conflicting change requests from both.
- **Keep in mind:** Split code along the line of who asks for changes
- **Mechanism:** When one module serves two audiences, their change requests arrive on different schedules and collide in the same file. Coupling is not really about calls between modules — it is about who is entitled to force you to edit them.
- **Counter:** **Premature Decomposition** — splitting by imagined responsibilities produces a scatter of one-method classes and moves all the complexity into the wiring between them.
- **Guideline:** Define responsibility by who asks for the change, not by what the code does. If two different people can each demand an edit to the same module, split it along that line and nowhere else.
- **Source:** Robert C. Martin, *Agile Software Development: Principles, Patterns, and Practices* (2002); sharpened to "a module should be responsible to one, and only one, actor" in *The Single Responsibility Principle* (The Clean Code Blog, 8 May 2014), which is what this links to, and restated in *Clean Architecture* (2017). — [source ↗](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html)
- **See also:** [DRY Principle](#dry-principle) · [Law of Demeter](#law-of-demeter) · [Conway's Law](#conways-law)

### Principle of Least Astonishment

`§ 64` · Interaction

- **Concept:** Behavior that surprises users costs more than behavior that is slightly worse but expected.
- **Keep in mind:** When in doubt, do what users already expect
- **Mechanism:** Users arrive with a model assembled from every similar thing they have used. A behavior that is defensible but surprising costs more than a behavior that is slightly worse but predicted, because the surprise is paid again by every user, every time, forever.
- **Counter:** **Astonishment Is Relative** — designing only for today's expectations freezes bad conventions in place; sometimes the right move is to surprise everyone once, loudly, with a migration path.
- **Guideline:** When two designs are close, take the one that matches the convention your users already know — the flag name, the exit code, the sort order. Spend deliberate surprise only where you can afford to announce it.
- **In practice:** On August 11, 2020, Citibank meant to send Revlon's lenders only an interest payment but wired out nearly $900 million, including about $894 million of principal. In its Flexcube software, suppressing a principal payment required setting three fields (FRONT, FUND and PRINCIPAL) to an internal wash account, yet all three employees who built and approved the payment believed setting PRINCIPAL alone was enough. The approver wrote, "Principal is going to wash." [account ↗](https://www.nysd.uscourts.gov/sites/default/files/2021-02/20cv6539%20Citibank%20Opinion.pdf)
- **Source:** Long-standing folklore in language and interface design; stated explicitly in Michael F. Cowlishaw, *The Design of the REXX Language* (IBM Systems Journal, 1984). — [source ↗](https://en.wikipedia.org/wiki/Principle_of_least_astonishment)
- **See also:** [Hyrum's Law](#hyrums-law) · [Curse of Knowledge](#curse-of-knowledge) · [Zero-One-Infinity Rule](#zero-one-infinity-rule)

### Second-System Effect

`§ 65` · Systems

- **Concept:** After a first success, designers tend to pack the ideas they deferred into the second system.
- **Keep in mind:** In a rewrite, carry over the constraints, not the wish list
- **Mechanism:** The first system is built cautiously, by someone unsure of the ground. Its success converts that caution into confidence, and every idea deferred the first time is loaded into the rewrite at once. The result, Brooks warns, is the most dangerous system a designer ever builds: over-general and late.
- **Counter:** **Dead-End Architecture** — some first systems cannot be grown: a data model, a platform or a security boundary that blocks the next step outright, and there a deliberate, scoped second system is the right call.
- **Guideline:** When rewriting, carry forward the constraints and not just the wish list. Cut the deferred features to the few that actually blocked users, and replace the original one piece at a time.
- **Source:** Fred Brooks, *The Mythical Man-Month* (Addison-Wesley, 1975), chapter 5. — [source ↗](https://en.wikipedia.org/wiki/Second-system_effect)
- **See also:** [Brooks' Law](#brooks-law) · [Gall's Law](#galls-law) · [Worse is Better](#worse-is-better) · [Strangler Fig](#strangler-fig)

### Moore's Law

`§ 66` · Performance

- **Concept:** The number of transistors on a chip at lowest cost per part doubles about every two years.
- **Keep in mind:** Don't count on next year's hardware to save the design
- **Mechanism:** Moore's observation was economic rather than physical: the component count giving the lowest cost per component doubles about every two years. It held for half a century and quietly underwrote every plan that assumed hardware would rescue it — but single-thread performance stopped following it once Dennard scaling ended around 2005.
- **Counter:** **Wirth's Law** — the gains get spent rather than banked, and clock speed stopped rising long before transistor counts did.
- **Guideline:** Do not budget for the hardware bailing out a design. If the workload is single-threaded and latency-bound, next year's machine will not save it — you have to parallelize it or do less work.
- **Source:** Gordon E. Moore, *Cramming More Components onto Integrated Circuits* (Electronics, 19 April 1965; reprinted in IEEE Solid-State Circuits Society Newsletter, 2006, which is what this links to), which projected a doubling every year; Moore revised it to every two years in *Progress in Digital Integrated Electronics* (IEDM, 1975). — [source ↗](https://doi.org/10.1109/N-SSC.2006.4785860)
- **See also:** [Wirth's Law](#wirths-law) · [Gustafson's Law](#gustafsons-law) · [The Bitter Lesson](#the-bitter-lesson) · [Wheel of Reincarnation](#wheel-of-reincarnation)

### Amara's Law

`§ 67` · Estimation

- **Concept:** New technology is overrated in its first years and underrated over a decade.
- **Keep in mind:** Discount the two-year hype, but respect the ten-year shift
- **Mechanism:** A new technology is judged on a demo, which flatters it, and then adopted against an installed base, which resists it — so the first two years disappoint. The same compounding that made the early forecast wrong then runs for a decade in the other direction, and the ten-year forecast turns out to be wrong too, this time low.
- **Counter:** **Some Things Simply Do Not Arrive** — survivorship makes the law look inevitable, because the technologies that never got a long run are not the ones quoted back at us.
- **Guideline:** Discount two-year forecasts about a new technology and take ten-year ones seriously — but plan around the version that actually ships, not the one in the demo.
- **Source:** Roy Amara, president of the Institute for the Future; attributed and circulated from the 1970s onward. — [source ↗](https://en.wikipedia.org/wiki/Roy_Amara)
- **See also:** [Survivorship Bias](#survivorship-bias) · [Lindy Effect](#lindy-effect) · [No Silver Bullet](#no-silver-bullet)

### The Bitter Lesson

`§ 68` · Systems

- **Concept:** In AI, general methods that scale with compute have, in the long run, beaten hand-coded human knowledge.
- **Keep in mind:** Bet on what gets better on its own when the budget doubles
- **Mechanism:** Across seven decades of AI research the approaches that won were search and learning scaled with available computation, not the ones that encoded human insight about the domain. Built-in knowledge helps in the short run and becomes the ceiling in the long run, because unlike computation it does not get cheaper every year.
- **Counter:** **Compute Is Not Free** — inside a fixed budget domain knowledge is often the only lever you have, and the lesson describes the trajectory of a field rather than the right move this quarter.
- **Guideline:** When choosing between encoding what you know and building something that learns from more data or more compute, ask which one improves on its own when the budget doubles. Bet on that one for anything with a multi-year horizon.
- **Source:** Richard S. Sutton, *The Bitter Lesson* (13 March 2019). — [source ↗](https://web.archive.org/web/2024/http://www.incompleteideas.net/IncIdeas/BitterLesson.html)
- **See also:** [Cargo Cult Engineering](#cargo-cult-engineering) · [Moore's Law](#moores-law)

### Metcalfe's Law

`§ 69` · Systems

- **Concept:** Each new node adds value to every existing one, so a network's value outgrows its size.
- **Keep in mind:** Add connections in a product, cut them in a team
- **Mechanism:** A network of n nodes has n(n−1)/2 possible connections, so its value was claimed to scale with n². The exponent is disputed — n log n fits real networks better — but the shape holds: each new node adds value to every existing node, which is why networks tip rather than grow smoothly.
- **Counter:** **The Same Quadratic Is a Cost** — connections are an asset between users and a liability between colleagues; Brooks' Law is Metcalfe's Law with the sign flipped.
- **Guideline:** For a product whose value comes from other users, spend early effort on the smallest network that is already useful to its own members, not on features. For a team, do the opposite and cut connections.
- **In practice:** In 2015 researchers at the Chinese Academy of Sciences tested four proposed network-value laws against real financial and user data from Tencent and Facebook. Metcalfe's law, value proportional to the square of the number of users, fit both companies' data better than the alternatives they tested, and the paper reports that costs also grew with the square of network size. It is one fit on two social platforms; the n log n critique by Briscoe, Odlyzko and Tilly still stands. [account ↗](https://doi.org/10.1007/s11390-015-1518-1)
- **Source:** Attributed to Robert Metcalfe (c. 1980); the n log n critique is Bob Briscoe, Andrew Odlyzko & Benjamin Tilly, *Metcalfe's Law is Wrong* (IEEE Spectrum, July 2006). — [source ↗](https://en.wikipedia.org/wiki/Metcalfe%27s_law)
- **See also:** [Dunbar's Number](#dunbars-number) · [Brooks' Law](#brooks-law)

### Ringelmann Effect

`§ 70` · Organization

- **Concept:** Each person contributes less as a group grows, most of all when no one can see who did what.
- **Keep in mind:** Make each contribution visible and owned
- **Mechanism:** Ringelmann had men pull a rope alone and in teams, and measured the force. Each additional person contributed less than they had alone — partly coordination loss, partly reduced individual effort once the contribution stopped being separable. It shows up wherever output is pooled and nobody can see who produced which part.
- **Counter:** **Separable Contribution** — the effect is a property of how the work is measured rather than of the people; make the individual contribution legible and most of it disappears.
- **Guideline:** Give every workstream one named owner and a visible output. If you cannot say who produced which part of a result, expect the group to produce less than the sum of its members.
- **In practice:** In 1979, Latané, Williams and Harkins at Ohio State had students shout as loudly as they could, alone or in groups. In groups of two they produced 66% of their individual capacity and in groups of six only 36%. Blindfolded and wearing headphones, students who only believed others were shouting with them still shouted at 82% (one partner) and 74% (five partners) of their solo intensity, so about half the loss came from reduced effort rather than coordination. [account ↗](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Dynamics/required_reading/4Latane_et_al_1979_Many_hands_make_light_the_work.pdf)
- **Source:** Maximilien Ringelmann, *Recherches sur les moteurs animés: Travail de l'homme* (Annales de l'Institut National Agronomique, 1913). — [source ↗](https://en.wikipedia.org/wiki/Ringelmann_effect)
- **See also:** [Bystander Effect](#bystander-effect) · [Dunbar's Number](#dunbars-number)

### Shirky Principle

`§ 71` · Incentives

- **Concept:** Institutions tend to keep alive the problem they exist to solve.
- **Keep in mind:** Ask every fixer what "fixed" would look like
- **Mechanism:** An organization built to solve a problem draws its budget, headcount and status from that problem persisting. Nobody has to be cynical for this to work: the incentives simply never point at making the team unnecessary, so over time the solution quietly becomes an argument for the problem.
- **Counter:** **Some Problems Are Permanent** — treating every long-lived team as self-serving destroys the ones doing necessary maintenance, which is invisible precisely when it is working.
- **Guideline:** For any team or tool created to fix something, write down what "fixed" looks like and when you will check. A platform team that cannot describe its own obsolescence is optimizing for its own survival.
- **In practice:** ProPublica reported in October 2019, from Intuit's internal documents, that the maker of TurboTax had spent two decades fighting proposals to make US tax filing free and simple, including a government-run free filing option and return-free filing where the IRS pre-fills returns. A 2007 Intuit board presentation said: "For a decade proposals have sought to create IRS tax software or a ReturnFree Tax System; All were stopped." In ProPublica's reading, a company that sells help with a complicated chore worked to keep the chore complicated. [account ↗](https://www.propublica.org/article/inside-turbotax-20-year-fight-to-stop-americans-from-filing-their-taxes-for-free)
- **Source:** Clay Shirky, named and quoted in Kevin Kelly, *The Shirky Principle* (The Technium, 2010). — [source ↗](https://kk.org/thetechnium/the-shirky-prin/)
- **See also:** [Goodhart's Law](#goodharts-law) · [Peter Principle](#peter-principle)

### Error Budget

`§ 72` · Operations

- **Concept:** An SLO below 100% leaves a measurable allowance of failure, and that allowance can be spent.
- **Keep in mind:** Spend the allowed failure on shipping, and stop when it runs out
- **Mechanism:** Product teams are judged on velocity and operations teams on reliability, so every release becomes a negotiation decided by whoever argues harder. Past a point users cannot tell the difference (someone on a 99%-reliable phone cannot tell 99.99% from 99.999%), but the last fraction costs the most and blocks the most change. Once the target is explicit, the gap between it and perfect is a budget: 99.9% over 30 days is about 43 minutes of failure, and both sides can see how much of it is left.
- **Counter:** **Normalization of Deviance** — a standing allowance for failure teaches a team that each failure is routine; the outage that should have alarmed people gets logged against the budget and never investigated.
- **Guideline:** Agree on the SLO and the policy before the incident, not during it: while budget remains, ship; when it is spent, freeze feature releases and put the time into reliability until it recovers. Keep data loss and security outside the budget entirely.
- **In practice:** After moving to Google Cloud, Evernote set its first SLO at 99.95% uptime per calendar month for certain services, counting even maintenance windows as downtime, and said it used the SLO and error budget to decide where to spend engineering effort, reviewing performance monthly with Google. In 2017, while chasing a complex bug, it applied an SLO calculation to quantify customer impact and cut its weekly release windows from five to two. [account ↗](https://sre.google/workbook/slo-engineering-case-studies/)
- **Source:** Marc Alvidrez, "Embracing Risk" (with "Motivation for Error Budgets" by Mark Roth), in Beyer, Jones, Petoff & Murphy (eds.), *Site Reliability Engineering* (O'Reilly, 2016), ch. 3 — where the error budget is defined and "100% is probably never the right reliability target" is argued. — [source ↗](https://sre.google/sre-book/embracing-risk/)
- **See also:** [Goodhart's Law](#goodharts-law) · [The Tail at Scale](#the-tail-at-scale) · [Toil](#toil) · [Normalization of Deviance](#normalization-of-deviance) · [Andon (Stop the Line)](#andon-stop-the-line)

### Toil

`§ 73` · Operations

- **Concept:** Manual, repetitive operational work grows with the service and, left unchecked, crowds out engineering.
- **Keep in mind:** Treat repeated manual work as a defect, not a duty
- **Mechanism:** Toil is work that is manual, repetitive, automatable, interrupt-driven, leaves the system no better than it found it, and scales linearly with traffic or users. Each instance is small and urgent, so it always beats project work in the moment. Because it grows with the service and engineering time does not, a team that never pushes back ends up doing nothing else.
- **Counter:** **Ironies of Automation** — automating a task removes the practice people needed to handle it when the automation fails, and some automation costs more to build and keep alive than the toil it replaces.
- **Guideline:** Measure the share of each person's time spent on toil and set a ceiling (Google uses 50%). When a task comes back a third time (a rule of thumb, not the book's), file it as engineering work; when it scales with users, treat it as a defect rather than a chore.
- **In practice:** Google's datacenter network engineers had to handle each failed line card in its Saturn and Jupiter switch fabrics by hand: check that traffic could move, drain the switch, reboot or replace the card, and undrain it. Jupiter was more than six times larger than any earlier Google fabric, and the volume of these repairs grew with it. The team automated the procedure, first reboot and reinstall, then replacement on a second failure, which freed engineers for other work; it also concluded that spending nearly three years (2012-2015) analyzing memory errors before automating had been unnecessary. [account ↗](https://sre.google/workbook/eliminating-toil/)
- **Source:** Vivek Rau, "Eliminating Toil", in Beyer, Jones, Petoff & Murphy (eds.), *Site Reliability Engineering* (O'Reilly, 2016), ch. 5 — the definition of toil and the 50% cap. — [source ↗](https://sre.google/sre-book/eliminating-toil/)
- **See also:** [Ironies of Automation](#ironies-of-automation) · [Error Budget](#error-budget) · [You Build It, You Run It](#you-build-it-you-run-it) · [Churn Rule](#churn-rule)

### Blameless Postmortem

`§ 74` · Operations

- **Concept:** Punishing the person nearest a failure teaches people to hide what they did.
- **Keep in mind:** Fix what made the mistake easy, not the person who made it
- **Mechanism:** The people closest to an incident hold the only accurate account of what they saw, what they believed and why the action made sense at the time. If telling that story can cost them, they tell a shorter one, and the organization loses the information it needs to fix the conditions that made the mistake easy. The error repeats with someone else's name on it. Blameless is not consequence-free: a just culture still separates an honest mistake inside a bad system from knowingly disregarding a risk.
- **Counter:** **Diffused Ownership** — when nobody is answerable, the action items have no owner and quietly expire; some teams name a person accountable for the fix precisely because blamelessness leaves no one holding it.
- **Guideline:** Write the postmortem as a timeline of what people saw and why each action made sense then, and end with changes to the system, not to a person, each with one named owner and a date. Ban "human error" as a root cause; ask what made the error easy to make.
- **Source:** John Allspaw, *Blameless PostMortems and a Just Culture* (Code as Craft, Etsy, 2012); the practice is codified in Lunney & Lueder, "Postmortem Culture", *Site Reliability Engineering* (O'Reilly, 2016), ch. 15. — [source ↗](https://www.etsy.com/codeascraft/blameless-postmortems)
- **See also:** [Swiss Cheese Model](#swiss-cheese-model) · [Normalization of Deviance](#normalization-of-deviance) · [Hanlon's Razor](#hanlons-razor) · [Bystander Effect](#bystander-effect) · [Mechanisms, Not Good Intentions](#mechanisms-not-good-intentions) · [Five Whys](#five-whys) · [Braintrust (Notes Without Authority)](#braintrust-notes-without-authority) · [Pre-Mortem](#pre-mortem) · [Psychological Safety](#psychological-safety)

### Working Backwards

`§ 75` · Decision

- **Concept:** Teams that start from a solution often build things no customer needed; starting from the announcement exposes that early.
- **Keep in mind:** If you cannot say what the customer gets, you are not ready to build
- **Mechanism:** Engineers start from what they can build and look for customers afterwards. A press release written before any code forces the team to state who the customer is, what problem they have and why existing options fail, in words the customer would use. If that page is hard to write, the product is unclear, and rewriting a page is far cheaper than rewriting the product.
- **Counter:** **Build to Learn** — when customers cannot judge an idea on paper (a new platform, an infrastructure change, something with no precedent) a cheap prototype tells you more than a polished press release.
- **Guideline:** Before a project starts, write a one-page press release and an FAQ for the customer, and review them as a team. If you cannot name the customer and their problem in the first paragraph, do not start building.
- **Source:** Werner Vogels, *Working Backwards* (All Things Distributed, 2006) — Amazon's CTO describing the press-release-first process; Ian McAllister's Quora answer "What is Amazon's approach to product development and product management?" is the source of "if the press release is hard to write, the product is probably going to suck"; Colin Bryar & Bill Carr, *Working Backwards* (St. Martin's Press, 2021) — the PR/FAQ process in full. — [source ↗](https://www.allthingsdistributed.com/2006/11/working_backwards.html)
- **See also:** [XY Problem](#xy-problem) · [YAGNI](#yagni) · [Narratives, Not Slides](#narratives-not-slides) · [Pre-Mortem](#pre-mortem) · [Wicked Problems](#wicked-problems) · [Most Ideas Fail](#most-ideas-fail)

### Disagree and Commit

`§ 76` · Decision

- **Concept:** Waiting for everyone to agree is often slower than committing and correcting course if the call turns out wrong.
- **Keep in mind:** Disagree once and fully, then commit, unless it cannot be undone
- **Mechanism:** When a group needs consensus, the decision moves at the speed of its most persistent skeptic, and late in the debate the answer often cannot be known anyway. A dissenter who keeps arguing can also half-execute the choice they lost, which makes the outcome worse whichever option was right. Separating "do you agree" from "will you commit" lets the disagreement be stated fully and the work still go ahead at full effort.
- **Counter:** **Groupthink** — a culture that prizes commitment teaches people to stop objecting early, and silent compliance hides the dissent that would have caught the error.
- **Guideline:** State your disagreement once, in full, with your reasons. Then say "I disagree and commit" and execute as if it were your idea. If you are the senior person, do it too: back the team's call instead of making them convince you. For an irreversible decision, or one with a safety or ethical risk, do not commit quietly: escalate.
- **Source:** Jeff Bezos, *2016 Letter to Shareholders* (Amazon.com, Inc., 2017) — "use the phrase 'disagree and commit'", with the Amazon Studios example. The phrase predates Amazon: Karen Southwick, *High Noon* (1999), records Scott McNealy using it at Sun Microsystems, and Richard Tedlow, Andy Grove's biographer, lists "disagree and then commit" alongside "constructive confrontation" among the parts of Intel culture under Grove ("Andy Grove: A Biographer's Tale", *HBS Working Knowledge*, 2006). Netflix's culture memo (jobs.netflix.com, current version) uses the same rule, "disagree then commit", in its "informed captain" model, where one named person makes each significant decision after "farming for dissent". — [source ↗](https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders)
- **See also:** [Type 1 vs Type 2 Decisions](#type-1-vs-type-2-decisions) · [Law of Triviality](#law-of-triviality) · [Believability-Weighted Decisions](#believability-weighted-decisions) · [Context, Not Control](#context-not-control) · [The Last Responsible Moment](#the-last-responsible-moment)

### You Build It, You Run It

`§ 77` · Operations

- **Concept:** When the team that writes a service also operates it, the cost of every operational weakness lands on the people who can fix it.
- **Keep in mind:** Whoever can fix it should be the one it wakes up
- **Mechanism:** When software is thrown over a wall to a separate operations team, the people who take the page and face the angry customer are not the people who can change the code, so the fix arrives late or as a workaround. Developers who are paged for their own service learn which shortcuts hurt, and design for failure because they are the ones who will be woken up. Running it also puts them in daily contact with customers, which shortens the path from a complaint to a change. The incentive only works when the ownership is real: the team has to be able to change what it is paged for.
- **Counter:** **Developer Cognitive Load** — owning the whole cycle widens what each developer must know and the priorities they juggle every week; without shared tooling and an on-call rotation it ends in burnout, and Netflix, which runs the model, says it supports people who want depth over breadth in finding other roles.
- **Guideline:** Put the team that ships a service on its pager, and give it the authority and the deploy rights to fix what pages it. Pair that with a paved road (shared deploy, observability and alerting tooling) and a rotation, so no one person is on call for everything. Do not apply it to a team that cannot change the thing it is woken up for; that hands over the pager, not the ownership.
- **Source:** Jim Gray, "A Conversation with Werner Vogels", *ACM Queue* 4(4) (2006) — Amazon's CTO on why every service team runs what it builds: "You build it, you run it." The trade-off is from Philip Fisher-Ogden, Greg Burrell & Dianne Marsh, *Full Cycle Developers at Netflix — Operate What You Build* (Netflix Technology Blog, 2018). — [source ↗](https://queue.acm.org/detail.cfm?id=1142065)
- **See also:** [Conway's Law](#conways-law) · [Toil](#toil) · [Mechanisms, Not Good Intentions](#mechanisms-not-good-intentions) · [Dogfooding](#dogfooding)

### Static Stability

`§ 78` · Distributed Systems

- **Concept:** A system that has to take new action to survive a failure depends on that action succeeding at the moment things are going wrong.
- **Keep in mind:** Don't make recovery depend on acting during the failure
- **Mechanism:** Recovering from a failure usually means doing something the system does not do in normal operation: launching replacement instances, calling a control plane, changing routes. Control planes have more moving parts than data planes and so are more likely to be impaired, which means recovery leans on the weaker half of the system at the moment it is needed most. A statically stable design keeps working when a dependency is impaired, because the capacity and state it needs are already in place. Amazon runs its stateless services across three Availability Zones overprovisioned by 50 percent, so losing one leaves the other two able to carry the load without launching anything.
- **Counter:** **Cost of Idle Capacity** — capacity held for a failure that rarely happens is paid for every day, and scaling to demand is cheaper wherever a slow recovery is acceptable; the source itself concedes that building services zone by zone rather than regionally adds complexity.
- **Guideline:** List what your service must do to recover from losing a zone or a dependency. For every step that calls a control plane or launches something, decide whether to have it in place beforehand instead: spare capacity in every zone, the last good configuration cached locally, serving that continues while the control plane is down. Reserve this for paths whose failure you cannot afford; elsewhere, scale on demand.
- **In practice:** On December 7, 2021, an internal network problem in AWS's us-east-1 region impaired the EC2 APIs that launch and describe instances for hours, and new launches did not fully recover until 2:40 PM PST. AWS's summary noted that "running EC2 instances were unaffected by this event": workloads already running kept serving because the data plane did not need the impaired control plane, while anything that depended on launching new capacity to recover was stuck. [account ↗](https://aws.amazon.com/message/12721/)
- **Source:** Becky Weiss & Mike Furr, *Static stability using Availability Zones* (Amazon Builders' Library, 2019) — "In a statically stable design, the overall system keeps working even when a dependency becomes impaired", with EC2's control-plane/data-plane split and the 50 percent overprovisioning across three zones. — [source ↗](https://builder.aws.com/content/3K9SiqiJ369TGkkGzqPM95BuYWI/static-stability-using-availability-zones)
- **See also:** [Avoid Fallback](#avoid-fallback) · [Constant Work](#constant-work) · [Fallacies of Distributed Computing](#fallacies-of-distributed-computing) · [Heisenbug Hypothesis](#heisenbug-hypothesis) · [Metastable Failures](#metastable-failures)

### Avoid Fallback

`§ 79` · Distributed Systems

- **Concept:** A fallback path runs only after something has already failed, so the least-tested code in the system runs under the worst conditions.
- **Keep in mind:** Distrust code that runs only when things are already broken
- **Mechanism:** Fallback code sits idle in normal operation, so its bugs, its capacity limits and its stale data go unnoticed until it is needed. It then switches on in the middle of an outage, when load is unusual and other parts are degraded, and adds a new mode to a system that is already behaving strangely. A fallback that routes around a cache straight to a database, or onto a secondary service, can move load onto something never sized for it and widen a partial failure; Amazon.com's outage around 2001 began that way. Amazon's conclusion is that the effort is usually better spent making the primary path more available.
- **Counter:** **Graceful Degradation** — returning a reduced answer beats returning an error when the reduced path runs all the time, as when a recommendations panel falls back to a static list it serves anyway; the danger is the path that never runs, not degradation itself.
- **Guideline:** Before adding a fallback, ask whether the same effort would make the primary path more available: push data to the caller ahead of time instead of pulling it at request time, add redundancy. If you keep a fallback, run it in production continuously, not only on failure, and treat its output as an equally valid source. Delete fallback paths nobody has exercised.
- **In practice:** On November 2, 2023, a power failure at Cloudflare's main Portland data center took down its control plane and analytics, and Cloudflare failed over to its disaster-recovery sites in Europe. The fallback had never been tested at that scale: Cloudflare had "never tested fully taking the entire PDX-04 facility offline," some newer products had no tested DR procedure, log processing was not supported at the DR site at all, and retrying clients swamped the services that did come up. Full restoration took until November 4. [account ↗](https://blog.cloudflare.com/post-mortem-on-cloudflare-control-plane-and-analytics-outage/)
- **Source:** Jacob Gabrielson, *Avoiding fallback in distributed systems* (Amazon Builders' Library, 2019) — the Amazon.com outage of around 2001, when every web server fell back to querying the database directly once the caches failed together, and "At Amazon, we avoid fallback in our systems because it's difficult to prove and its effectiveness is hard to test." — [source ↗](https://builder.aws.com/content/3EuS9Sakq7L3VLQIF3qzfMfke1Y/avoiding-fallback-in-distributed-systems)
- **See also:** [Static Stability](#static-stability) · [Constant Work](#constant-work) · [Ironies of Automation](#ironies-of-automation) · [Chaos Engineering](#chaos-engineering) · [Heisenbug Hypothesis](#heisenbug-hypothesis) · [Metastable Failures](#metastable-failures)

### Constant Work

`§ 80` · Distributed Systems

- **Concept:** A system whose work grows with the number of changes or failures does the most work exactly when it has the least headroom.
- **Keep in mind:** In control loops, do the same work whether or not anything changed
- **Mechanism:** Most systems do more work as conditions get worse: more retries, more changes to propagate, more health transitions to process. That extra work arrives when the system has the least headroom, and the code that handles it is the code that runs least often. A constant-work design does the same amount regardless: Route 53's health-check aggregators send DNS servers a fixed-size table of every status every few seconds, and Network Load Balancer nodes reload their full configuration from S3 every few seconds even when nothing has changed. A surge of failures produces no extra work, so there is no overload mode to discover in production.
- **Counter:** **Elasticity** — doing the full work every cycle wastes resources when little has changed; for configuration and health status the cost is negligible, but for a web fleet the savings from scaling with load usually win over running peak capacity all day.
- **Guideline:** For control loops that propagate configuration or health, send the whole state on a fixed schedule instead of deltas on change, and size the payload for the maximum, not the typical case. Keep the amount of work independent of how many things changed. Use it where the work is small; for request-serving capacity, scale with load and design the overload case explicitly.
- **Source:** Colm MacCárthaigh, *Reliability, constant work, and a good cup of coffee* (Amazon Builders' Library, 2021) — the coffee-urn analogy, the Route 53 health-check and Network Load Balancer configuration examples, and the admission that physical constant work "usually come[s] at the cost of waste." — [source ↗](https://builder.aws.com/content/3F05oqNtNUWxHJ5r6L6I2HrH4rI/reliability-constant-work-and-a-good-cup-of-coffee)
- **See also:** [Static Stability](#static-stability) · [Avoid Fallback](#avoid-fallback) · [Zero-One-Infinity Rule](#zero-one-infinity-rule) · [Synchronization of Periodic Messages](#synchronization-of-periodic-messages) · [Metastable Failures](#metastable-failures)

### Mechanisms, Not Good Intentions

`§ 81` · Organization

- **Concept:** Asking people to try harder after a failure changes little, because the failure happened to people who were already trying.
- **Keep in mind:** Replace "be careful" with something that works without anyone remembering
- **Mechanism:** Many mistakes are made by people who meant well and knew the rule, so telling them again adds nothing they lacked. Attention is finite and fades, so a fix that depends on someone remembering often fades, and the same error comes back. What changes behavior is a mechanism: a tool, its actual adoption, and inspection that checks whether it works. A checklist nobody reads is not a mechanism; a gate that blocks the merge is.
- **Counter:** **Resist Proxies** — a mechanism can harden into the goal; once following the process is what gets judged, people defend a bad outcome by saying they followed it, and nobody asks whether the process still serves the result.
- **Guideline:** When a postmortem action item says "be more careful", "remind the team" or "double-check", replace it with a change that works without anyone remembering: a CI check, a safe default, a field that cannot be skipped. Give each one an owner and a date to inspect whether it is used and whether it worked. Retire mechanisms that no longer change outcomes.
- **In practice:** On July 2, 2019, a single regular expression in a Cloudflare WAF rule backtracked catastrophically and exhausted CPU on its HTTP-serving cores worldwide, taking traffic down for 27 minutes. Instead of asking engineers to write safer regexes, Cloudflare's fixes were mechanisms: switch to the re2 or Rust regex engine, which give run-time guarantees, add performance profiling of every rule to the test suite, restore the CPU-usage protection that had been removed, and require staged rollouts for rules. [account ↗](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)
- **Source:** An internal Amazon saying, not a published Bezos text. Gregor Hohpe, *Strategy Is a Winding Road. Mechanisms Keep You on Track.* (AWS Enterprise Strategy blog, 2021) records "At Amazon we have a common saying: 'Good intentions don't work—mechanisms do'" and defines a mechanism as tools, adoption and inspection; attributions of the line to Jeff Bezos are secondhand. The counter-force is from Jeff Bezos, *2016 Letter to Shareholders* (Amazon.com, Inc., 2017): "The process is not the thing." — [source ↗](https://aws.amazon.com/blogs/enterprise-strategy/strategy-is-a-winding-road-mechanisms-keep-you-on-track/)
- **See also:** [Blameless Postmortem](#blameless-postmortem) · [Goodhart's Law](#goodharts-law) · [You Build It, You Run It](#you-build-it-you-run-it) · [Context, Not Control](#context-not-control) · [Tragedy of the Commons](#tragedy-of-the-commons)

### Andon (Stop the Line)

`§ 82` · Operations

- **Concept:** Letting anyone who sees an abnormality stop the line keeps a defect from traveling downstream, where it costs more to find and fix.
- **Keep in mind:** Let anyone stop the line, and never punish a stop
- **Mechanism:** A defect caught where it is made has one cause and an obvious fix; the same defect found three stations later is buried under work built on top of it, and the person who could explain it has moved on. Pressure to keep the line moving makes each worker discount what they saw and assume someone downstream will catch it. Toyota's jidoka moved the decision into the station: first a loom that stopped itself when a thread broke, later a cord any operator can pull to halt the line and light the andon board. The stop is not the point; it forces the abnormality to be examined while the evidence is still fresh.
- **Counter:** **Throughput Pressure** — every stop costs output, and where a team is judged on throughput, pulling the cord becomes a cost someone has to justify, so a cord that fires often or falsely teaches people to route around it.
- **Guideline:** Make a red main-branch build, a failed canary or a breached SLO halt further merges or deploys for everyone, and let anyone pull that cord without asking permission. Keep the trigger narrow enough that it rarely fires falsely, and treat a stop that nobody investigates as a defect in the response, not in the person who pulled it.
- **In practice:** At the old GM plant in Fremont, California, which closed in 1982, workers said the rule was that the line must never stop, and one recalled that stopping it could get you fired. When GM and Toyota reopened it as NUMMI, workers got an andon cord: a pull summoned team leaders, and the line stopped only if they could not fix the problem. NUMMI's defect rate was among the best in America from the start, with near-perfect quality ratings within months of the first car in December 1984. [account ↗](https://www.thisamericanlife.org/403/transcript)
- **Source:** Toyota Motor Corporation, *Toyota Production System* (official page, global.toyota) — jidoka, the andon board and the stop cord any operator can pull, traced to the Toyoda Power Loom with a weft-breakage automatic stopping device, developed in 1896; the page credits Taiichi Ohno (1912–1990) with establishing the system and the framework of Just-in-Time. — [source ↗](https://global.toyota/en/company/vision-and-philosophy/production-system/)
- **See also:** [Normalization of Deviance](#normalization-of-deviance) · [Error Budget](#error-budget) · [Five Whys](#five-whys) · [Genchi Genbutsu (Go and See)](#genchi-genbutsu-go-and-see) · [Maker's Schedule, Manager's Schedule](#makers-schedule-managers-schedule) · [Mum Effect](#mum-effect)

### Five Whys

`§ 83` · Operations

- **Concept:** The first answer to "why did this fail" is usually a symptom, and fixing a symptom leaves the cause in place to fail again.
- **Keep in mind:** Keep asking why until you reach something you can change
- **Mechanism:** Investigations stop at the first cause that someone could plausibly have prevented, because it closes the ticket and names an action. That cause is usually the one nearest in time (a bad config push, a full disk), and fixing it removes this instance without touching whatever produced it. Asking why again of each answer walks the chain back to a condition (a missing check, a process nobody owns) whose fix prevents a whole class of failures. Five is a rule of thumb, not a required depth.
- **Counter:** **Swiss Cheese Model** — a single chain of whys picks one path through an accident that had several, the analyst's choice at each step decides which root cause comes out, and in complex systems there is often no single root to find.
- **Guideline:** In the postmortem, keep asking why of each answer until you reach something the team can change that would have stopped the chain, and give that change an owner. Branch whenever an answer has more than one cause, and never stop at a person: "the engineer made a mistake" is a cue to ask why the mistake was easy to make.
- **Source:** Taiichi Ohno, *Toyota Production System: Beyond Large-Scale Production* (Productivity Press, 1988; originally 『トヨタ生産方式』, Diamond, 1978), ch. 2 "Evolution of the Toyota Production System", section "Repeating Why Five Times" — the method as the basis of Toyota's approach to problems. — [source ↗](https://www.routledge.com/Toyota-Production-System-Beyond-Large-Scale-Production/Ohno/p/book/9780915299140)
- **See also:** [Swiss Cheese Model](#swiss-cheese-model) · [Normal Accident Theory](#normal-accident-theory) · [Blameless Postmortem](#blameless-postmortem) · [Andon (Stop the Line)](#andon-stop-the-line) · [XY Problem](#xy-problem) · [Genchi Genbutsu (Go and See)](#genchi-genbutsu-go-and-see)

### Chaos Engineering

`§ 84` · Operations

- **Concept:** Resilience that has never been exercised is a hypothesis, and production will test it whether or not you schedule the test.
- **Keep in mind:** Break it on purpose before production does it for you
- **Mechanism:** Failover paths, retries and redundancy run only when something breaks, so they decay between failures: a config drifts, a dependency is added, a timeout changes, and nobody notices until the real outage. Staging cannot reproduce production's traffic, data and coupling, so a test there tells you less than you would hope about the system people actually use. Injecting failure on purpose, in production, against a stated hypothesis about steady-state behavior, makes those weaknesses show up on a weekday afternoon with engineers watching instead of at 3 a.m. Netflix built Chaos Monkey early in its move to AWS to kill instances at random, so every service had to survive losing one.
- **Counter:** **First, Do No Harm** — deliberately degrading a system real customers depend on spends their trust, and much of the same knowledge comes cheaper from fault-injection tests, game days and design review; on a system already known to be fragile an experiment only confirms what you knew, so fix it first.
- **Guideline:** Pick one dependency, write down what steady state should look like while it is down, and take it away in production during working hours with an abort switch and someone watching. Start with a small slice of traffic, widen only after the system holds, and do not experiment on a service you already expect to fall over.
- **In practice:** In late September 2014, AWS rebooted about a tenth of its EC2 fleet on short notice to patch a Xen vulnerability. Of Netflix's 2,700+ production Cassandra nodes, 218 were rebooted and 22 did not come back, yet Netflix reported zero downtime that weekend. The team credited the Chaos Monkey runs against Cassandra it had started a year earlier, which had forced it to build the automation that detected and replaced the failed nodes. [account ↗](https://www.infoq.com/news/2014/10/netflix-cassandra)
- **Source:** *Principles of Chaos Engineering* (principlesofchaos.org, last updated March 2019) — the definition, the steady-state hypothesis, running experiments in production and minimizing blast radius; Netflix Technology Blog, *5 Lessons We've Learned Using AWS* (2010) — the introduction of Chaos Monkey. — [source ↗](https://principlesofchaos.org/)
- **See also:** [Murphy's Law](#murphys-law) · [Fallacies of Distributed Computing](#fallacies-of-distributed-computing) · [Avoid Fallback](#avoid-fallback) · [Pesticide Paradox](#pesticide-paradox) · [Heisenbug Hypothesis](#heisenbug-hypothesis) · [Infant Mortality of Change](#infant-mortality-of-change)

### Context, Not Control

`§ 85` · Organization

- **Concept:** As an organization grows, rules and approvals tend to scale worse than shared understanding; Netflix's argument is that people given the reasons behind a goal make better local decisions than people given a procedure.
- **Keep in mind:** Fix the missing context before you write a rule
- **Mechanism:** A rule encodes someone's judgment about the cases they could foresee, so it fails on the ones they could not, and every approval step sends a decision to a person with less detail than the one asking. As a company grows, each incident adds a rule and rules accumulate faster than anyone removes them, until people follow the procedure instead of thinking about the outcome. When managers spend their effort on the why (the goal, the constraints, what good looks like), the people closest to the work can decide quickly and still pull in the same direction. Netflix calls the result "highly aligned and loosely coupled".
- **Counter:** **Guardrails** — some failures (a leaked credential, a compliance breach, an irreversible deletion) cost too much to leave to judgment, and context does nothing for a newcomer who has not absorbed it yet.
- **Guideline:** When a team makes a call you would have made differently, ask what context they were missing before you write a rule, and fix the context first. Keep hard controls (approval gates, enforced policy) for decisions that are irreversible, unethical or a material risk, and record why each one exists so it can be removed when the reason goes away.
- **Source:** Netflix, *Netflix Culture Memo* (jobs.netflix.com, current version c. 2024), with the same principles set out in Reed Hastings & Erin Meyer, *No Rules Rules: Netflix and the Culture of Reinvention* (Penguin Press, 2020) — "context not control", "highly aligned and loosely coupled", and keeping rules to a minimum to avoid the process creep that comes with growth. — [source ↗](https://jobs.netflix.com/culture)
- **See also:** [Conway's Law](#conways-law) · [Mechanisms, Not Good Intentions](#mechanisms-not-good-intentions) · [Curse of Knowledge](#curse-of-knowledge) · [Disagree and Commit](#disagree-and-commit)

### Approve What Improves Code Health

`§ 86` · Maintainability

- **Concept:** Holding every change to a standard of perfection makes review slow, and slow review leaves the codebase worse, not better.
- **Keep in mind:** Approve better, not perfect
- **Mechanism:** There is no perfect code, only better code, so a reviewer who waits for perfect is holding out for a bar nobody reaches while the change sits. Authors respond by batching work into large changes that get reviewed less carefully, or by not touching the code that needs it, and the improvement the change carried never lands. A bar of net improvement keeps each merge moving the codebase in the right direction, while still letting the reviewer refuse anything that makes it worse.
- **Counter:** **Broken Windows Theory** — a reviewer who waves each small flaw through because the change is a net improvement can still leave a codebase full of tolerated flaws, each one making the next easier to accept.
- **Guideline:** Approve a change once it definitely leaves the code healthier than before, even if you would have written it differently. Prefix polish with "Nit:" so the author can skip it, and block only on what makes the code worse: outside an emergency, do not approve a change that definitely worsens overall code health.
- **Source:** Google, "The Standard of Code Review", *Google Engineering Practices Documentation* (2019) — "favor approving a CL once it is in a state where it definitely improves the overall code health", "there is no such thing as 'perfect' code—there is only better code", and "Nit:" for optional comments. — [source ↗](https://google.github.io/eng-practices/review/reviewer/standard.html)
- **See also:** [Boy Scout Rule](#boy-scout-rule) · [Broken Windows Theory](#broken-windows-theory) · [Law of Triviality](#law-of-triviality) · [Braintrust (Notes Without Authority)](#braintrust-notes-without-authority) · [Small Changes](#small-changes)

### Beyoncé Rule

`§ 87` · Maintainability

- **Concept:** In a shared codebase, the behavior no test checks is the behavior that changes without warning.
- **Keep in mind:** If you depend on it, put a test on it
- **Mechanism:** A team changing infrastructure that the whole codebase uses cannot read every caller, so the only contract it can check at scale is the test suite. Whatever the suite does not exercise is invisible to them and changes without warning, not through carelessness but because nothing told them it mattered. The rule turns that blind spot into an assignment of responsibility: if an unrelated change passes all your tests and still breaks your product, the fix and the missing test are yours. It is only fair where a pervasive CI system runs everyone's tests against everyone's changes.
- **Counter:** **Churn Rule** — a test-shaped contract tells the changer what it broke, not that breaking it was free; the team making the change still owes its users the migration.
- **Guideline:** Write a test for every behavior your product relies on in a shared library or dependency, and make sure it runs in the CI that gates other people's changes. When something breaks and no test caught it, add that test before closing the incident. If you own the shared code, say up front that tests are the contract, and do not invoke the rule unless your changes actually run consumers' tests.
- **Source:** Adam Bender, "Testing Overview", in Winters, Manshreck & Wright, *Software Engineering at Google* (O'Reilly, 2020), ch. 11 — "If you liked it, then you shoulda put a test on it", invoked by infrastructure teams making changes across the entire codebase. — [source ↗](https://abseil.io/resources/swe-book/html/ch11.html)
- **See also:** [Hyrum's Law](#hyrums-law) · [Churn Rule](#churn-rule) · [Pesticide Paradox](#pesticide-paradox) · [One-Version Rule](#one-version-rule) · [Test Oracle Problem](#test-oracle-problem)

### Churn Rule

`§ 88` · Organization

- **Concept:** When the team that changes shared infrastructure can push the migration onto its users, the cost of the change multiplies by the number of users.
- **Keep in mind:** Whoever changes shared code pays for the migration
- **Mechanism:** Each consuming team meets the change cold: it ramps up on a problem it has never seen, solves its own instance and throws the knowledge away. Across hundreds of teams that is hundreds of shallow learning curves, and dependent projects spend progressively more effort just keeping up. The team that made the change never sees the bill, so nothing pushes it to change less often or make changes cheaper. Requiring the changer to do the migration puts the cost where the decision is made, and a few experts who learn the problem once can apply it everywhere.
- **Counter:** **Code Ownership** — people who change a codebase they do not live in miss its local reasons, so a central migration still needs the owning team's review, and some changes only its owners can make safely.
- **Guideline:** If you own a library, service or platform, budget the migration as part of the change: move the callers yourself, or change in place in a backward-compatible way. Do not ship a deprecation notice and a deadline as the migration plan. Invest in the tooling that makes cross-codebase changes cheap, and send each change to the owning team for review instead of landing it unseen.
- **Source:** Titus Winters, "What Is Software Engineering?", in Winters, Manshreck & Wright, *Software Engineering at Google* (O'Reilly, 2020), ch. 1 — the 2012 "Churn Rule": "infrastructure teams must do the work to move their internal users to new versions themselves or do the update in place, in backward-compatible fashion." — [source ↗](https://abseil.io/resources/swe-book/html/ch01.html)
- **See also:** [Beyoncé Rule](#beyoncé-rule) · [Hyrum's Law](#hyrums-law) · [Toil](#toil) · [One-Version Rule](#one-version-rule)

### Fixed Time, Variable Scope

`§ 89` · Estimation

- **Concept:** When scope is fixed and time is not, the date slips and the scope stays; fixing the time instead forces a choice about what matters.
- **Keep in mind:** Decide what the work is worth before you ask how long it takes
- **Mechanism:** An estimate starts from a design and ends with a number, and the number is usually wrong in the same direction because the unknowns only surface once the work is under way. When the date slips, the scope stays, since every item already has an advocate and asking for more time feels cheaper than cutting something. Fixing the time first (what *Shape Up* calls the appetite) turns the question from "how long will this take" into "what is the best version we can ship in this much time", so cutting scope becomes the normal move rather than an admission of failure. An overrun project that keeps getting extensions is the same force again, now fed by sunk cost.
- **Counter:** **Quality as the Hidden Variable** — under a fixed date a team that cannot or will not cut scope cuts tests, review and error handling instead, and some work (a protocol, a compliance requirement) has a floor below which no slice is worth shipping.
- **Guideline:** Before the work starts, decide how much time it is worth, not how long it will take, and shape the scope to fit. When the time runs out, stop by default: ship what is done if it stands on its own, otherwise reshape it and decide afresh whether to bet on it again; do not quietly extend. Cut features before tests or review, and do not fix the time on work that cannot be sliced below a coherent minimum.
- **Source:** Ryan Singer, *Shape Up* (Basecamp, 2019), ch. 3 "Set Boundaries" — the appetite and "fixed time, variable scope"; ch. 8 "The Betting Table" — the circuit breaker: "by default the project doesn't get an extension". Earlier, 37signals, *Getting Real* (2006), "Fix Time and Budget, Flex Scope": "Never throw more time or money at a problem, just scale back the scope." — [source ↗](https://basecamp.com/shapeup/1.2-chapter-03)
- **See also:** [Parkinson's Law](#parkinsons-law) · [Hofstadter's Law](#hofstadters-law) · [Sunk Cost Fallacy](#sunk-cost-fallacy) · [Technical Debt](#technical-debt) · [Cost of Delay](#cost-of-delay)

### Strangler Fig

`§ 90` · Maintainability

- **Concept:** Replacing a live system piece by piece around its edges is usually safer than replacing it all at once.
- **Keep in mind:** Make every step of a migration shippable, and plan the deletion up front
- **Mechanism:** A complete rewrite has to reproduce years of behavior nobody wrote down, while users keep needing features the old system must still deliver, so the target moves while the new system is not yet usable. Nothing reaches production until the end, so the risk and the value both land on a cutover day that often never comes. Routing one capability at a time to new code keeps each step small enough to verify and roll back, and each step starts paying back as soon as it lands. The price is transitional architecture: interception layers and adapters built to be thrown away.
- **Counter:** **Clean Cutover** — when the old system cannot be intercepted cleanly, or the transitional layer would cost more than the rewrite, a single planned switch avoids the common end state of incremental migration: the easy routes move, the tangled core never does, and the organization runs and pays for two systems indefinitely.
- **Guideline:** Put an interception point (a proxy, router or facade) in front of the legacy system and move one slice of behavior behind it at a time, starting with one that delivers value on its own. Define "done" at the start, track the share of traffic still on the old path, and budget deleting the old code and the transitional layer as part of the project, not as cleanup for later.
- **Source:** Martin Fowler, *Strangler Fig Application* (martinfowler.com; originally "Strangler Application", 2004; rewritten 2024) — the fig metaphor and the case that the reduced risk and earlier value of gradual modernization outweigh the cost of transitional architecture. — [source ↗](https://martinfowler.com/bliki/StranglerFigApplication.html)
- **See also:** [Second-System Effect](#second-system-effect) · [Gall's Law](#galls-law) · [Ninety-Ninety Rule](#ninety-ninety-rule) · [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution)

### Choose Boring Technology

`§ 91` · Decision

- **Concept:** Every unfamiliar technology a team adopts brings unknown failure modes and a permanent operating cost, and a team can afford only a few of them.
- **Keep in mind:** Spend new technology only where it sets you apart
- **Mechanism:** Most of a technology's cost is paid after launch: keeping a system working reliably for years costs far more than the convenience it bought while building. With a mature tool the failure modes are well understood because someone has already hit them; with a new one the unknown unknowns are larger, and the team discovers them in production. Each addition is also one more thing to monitor, hire for and keep patched, and that cost stays after the novelty wears off. So novelty is a budget, not a free choice: McKinley gives every company about three innovation tokens.
- **Counter:** **Fitness for Purpose** — boring is not the same as never new; when the existing stack genuinely cannot do the job, forcing it costs more than a token, and a stack that never moves becomes the legacy nobody wants to work on.
- **Guideline:** Before adding a language, datastore or framework, write down what it would take to do the job with what you already run and why that falls short, and make the decision with everyone who will operate it, not inside one team. Spend new technology only where it sets the product apart. When you do adopt something, plan to retire what it replaces.
- **Source:** Dan McKinley, *Choose Boring Technology* (mcfunley.com, 2015) — "every company gets about three innovation tokens", drawn from his years at Etsy. — [source ↗](https://mcfunley.com/choose-boring-technology)
- **See also:** [KISS Principle](#kiss-principle) · [Lindy Effect](#lindy-effect)

### Technical Debt

`§ 92` · Maintainability

- **Concept:** Code shipped before the team fully understands the problem charges extra on later changes to that code until someone rewrites it.
- **Keep in mind:** Record shortcuts as loans, and repay them where you change code most
- **Mechanism:** The first version of a program records what the team understood when it wrote it, and that understanding keeps improving after the code stops changing. Every later change has to work around the gap between the two, and the extra effort recurs on each change the way interest recurs on a loan. The cost is spread thin and lands on whoever touches the code next, so no single change makes repaying it look worthwhile, and the balance grows until the whole team slows down. Cunningham did not object to the shortcut itself; his warning was about debt that is not paid back with a rewrite while it is still small.
- **Counter:** **Premature Repayment** — paying down debt early spends time on code whose design may still change or that may be deleted before anyone touches it again, so cleaning up ahead of the next change can cost more than the interest it saves.
- **Guideline:** Treat code written before the team fully understood the problem as a loan: write down where it is and what repaying it would take, and schedule the rewrite while the code is still fresh in someone's head. Repay first where the team changes code most often, not where the code merely looks worst. Do not let debt pile up unrecorded.
- **Source:** Ward Cunningham, *The WyCash Portfolio Management System* (OOPSLA '92 Experience Report, 1992) — "Shipping first time code is like going into debt. A little debt speeds development so long as it is paid back promptly with a rewrite." and "Every minute spent on not-quite-right code counts as interest on that debt." The prudent/reckless distinction is from Martin Fowler, *Technical Debt Quadrant* (martinfowler.com, 2009). — [source ↗](https://c2.com/doc/oopsla92.html)
- **See also:** [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution) · [Boy Scout Rule](#boy-scout-rule) · [Fixed Time, Variable Scope](#fixed-time-variable-scope)

### Lehman's Laws of Software Evolution

`§ 93` · Maintainability

- **Concept:** A program in real use must keep changing or grow less useful, and each change makes it more complex unless work is spent to simplify it.
- **Keep in mind:** Budget for simplifying, not just for changing
- **Mechanism:** A program that automates part of the world is a model of that world, and the world keeps moving: users' needs shift, the business changes, and the program's own arrival changes how people work. So the program is never finished, and each release reopens the gap between the model and what it models. Changes are made under pressure by people who do not hold the whole design in mind, so special cases and dependencies are added faster than they are removed, and the structure decays. Lehman drew the laws from watching large systems evolve over many releases, and in the same paper describes them as arising from the habits and practices of people and organizations rather than being immutable like the laws of physics.
- **Counter:** **Stability Is a Feature** — every change makes users relearn something and breaks someone who relied on the old behavior, so for a protocol, file format or tool that others build on, freezing the design can be worth more than keeping up with the world.
- **Guideline:** Budget ongoing change as the normal cost of a program in use, not as an exception after launch. Reserve part of every cycle for work that reduces complexity, such as deleting dead paths and merging special cases, and track a complexity measure across releases so you see the trend before it stalls you. Freeze only what other people build on, and say so when you do.
- **Source:** Meir M. Lehman, *Programs, Life Cycles, and Laws of Software Evolution* (Proceedings of the IEEE, vol. 68, no. 9, 1980), Table I — Continuing Change: "A program that is used and that as an implementation of its specification reflects some other reality, undergoes continual change or becomes progressively less useful."; Increasing Complexity: "As an evolving program is continually changed, its complexity, reflecting deteriorating structure, increases unless work is done to maintain or reduce it."; p. 1069: the laws are "clearly not immutable, as for example, are the laws of physics" and "arise from the habits and practices of people and organizations". — [source ↗](https://doi.org/10.1109/PROC.1980.11805)
- **See also:** [Technical Debt](#technical-debt) · [Boy Scout Rule](#boy-scout-rule) · [Strangler Fig](#strangler-fig) · [Bad Fix Injection](#bad-fix-injection) · [Infant Mortality of Change](#infant-mortality-of-change)

### Bus Factor

`§ 94` · Organization

- **Concept:** The fewer people who can keep a system running, the more its future depends on each of them staying.
- **Keep in mind:** Anything only one person can do is a risk to fix now
- **Mechanism:** Knowledge tends to concentrate on its own: whoever wrote a part fixes it fastest, so the next change goes to them too, and every round widens the gap. Nobody decides to make one person indispensable; it is the cheapest choice each time, and the risk stays invisible until that person leaves, falls ill or simply goes on vacation. In a sample of 133 popular GitHub projects, Avelino and colleagues found that 65% have a truck factor of two or less, meaning that losing at most two developers would leave most of their files without an active author. Spreading knowledge spends time now against a loss that may never come, so it usually loses the scheduling argument unless someone makes it an explicit goal.
- **Counter:** **Depth of Ownership** — a specialist who owns an area works far faster and notices more than a rotation of people who each know a little, and a small team that copies everything into a second head spends time it does not have.
- **Guideline:** List the parts of your system that only one person can change or operate. For each, pair a second person on the next real change instead of writing a handover document nobody reads. Rotate on-call and code review so knowledge moves as a side effect of normal work. Treat a planned absence as a drill: if a week away stalls a system, fix that before someone leaves for good.
- **Source:** Folklore: the question of what becomes of a project if a key person is "hit by a bus" was in circulation by 1994, when Michael McLay posted "If Guido was hit by a bus?" to the Python mailing list on 29 June 1994 (python.org mailing-list archive, python-1994q2, message 1040). Measured in Guilherme Avelino, Leonardo Passos, Andre Hora & Marco Tulio Valente, *A Novel Approach for Estimating Truck Factors* (ICPC, 2016) — the truck factor as "the minimal number of developers that have to be hit by a truck (or quit) before a project is incapacitated", and the finding that "the majority of our target systems (65%) have TF ≤ 2". — [source ↗](https://doi.org/10.1109/ICPC.2016.7503718)
- **See also:** [Bystander Effect](#bystander-effect) · [Curse of Knowledge](#curse-of-knowledge) · [Programming as Theory Building](#programming-as-theory-building)

### Pesticide Paradox

`§ 95` · Maintainability

- **Concept:** Every way of finding bugs leaves behind the bugs it cannot find, so a test suite that never changes finds fewer and fewer.
- **Keep in mind:** Keep changing how you look for bugs
- **Mechanism:** A test method catches a particular kind of bug, and once a team has run it for a while those bugs are fixed and developers learn not to write them. What remains are the bugs the method is blind to, so the same tests keep passing while the defects move to places they do not look. As with insects after seasons of the same pesticide, what survives is what the treatment cannot kill. A green suite then shows how well the code avoids yesterday's bugs, not how few bugs it has.
- **Counter:** **Old Tests Still Guard** — a test that has not failed in years still keeps a fixed bug from coming back and pins behavior others rely on, so retiring old tests to chase new bugs gives up protection they still provide.
- **Guideline:** Keep the regression suite, but do not count on it to find new bugs. Add tests aimed at what the suite does not exercise: new inputs, fuzzing, property-based tests, exploratory sessions. When a bug escapes to production, ask which kind of test would have caught it and add that kind, not only that one case. Review the suite on a schedule and remove tests that duplicate each other.
- **Source:** Boris Beizer, *Software Testing Techniques* (2nd ed., Van Nostrand Reinhold, 1990), "The Pesticide Paradox and the Complexity Barrier" — "Every method you use to prevent or find bugs leaves a residue of subtler bugs against which those methods are ineffectual", and "Test suites wear out." — [source ↗](https://openlibrary.org/books/OL2205629M/Software_testing_techniques)
- **See also:** [Beyoncé Rule](#beyoncé-rule) · [Chaos Engineering](#chaos-engineering) · [Test Oracle Problem](#test-oracle-problem) · [Dogfooding](#dogfooding)

### Narratives, Not Slides

`§ 96` · Decision

- **Concept:** An argument cut down to slides and bullets loses the links between its points, so the gaps and warnings that prose would have exposed pass through the review unnoticed.
- **Keep in mind:** For decisions that matter, write prose, not bullets
- **Mechanism:** A bullet list records claims without the links between them: which point rests on which, and which one matters most. When an analysis is condensed to fit a slide, the reasoning that would expose a gap or a warning is what gets cut, and each step up a hierarchy condenses it again; the board that investigated the loss of Space Shuttle Columbia found that information is "inevitably lost" this way. Prose forces the author to state the links, and a group that reads the document in silence at the start of the meeting argues about the same text rather than about the presenter's delivery. The price is time: Bezos says a good memo can take a week or more, so the practice pays only for decisions worth that week.
- **Counter:** **Working Software over Comprehensive Documentation** — when running code would settle a design question faster than prose, a document written first spends a week recording guesses, and a design doc that is really an implementation manual should not be written at all.
- **Guideline:** For a decision that is expensive to reverse, or that people outside the team must approve, write the proposal as a few pages of prose: the problem, the options considered, the trade-offs and the recommendation. Open the review with everyone reading it in silence, then discuss. Do not write one for a reversible change or for a question a quick prototype will answer; build the prototype instead.
- **Source:** Jeff Bezos, *2017 Letter to Shareholders* (Amazon.com, Inc., 2018) — "We don't do PowerPoint (or any other slide-oriented) presentations at Amazon. Instead, we write narratively structured six-page memos.", read silently at the start of each meeting, and a memo that "might take a week or more"; Columbia Accident Investigation Board, *Report*, vol. I (2003), ch. 7, "Engineering by Viewgraphs" — "When engineering analyses and risk assessments are condensed to fit on a standard form or overhead slide, information is inevitably lost."; Malte Ubl, *Design Docs at Google* (industrialempathy.com, 2020) — the engineering form, and design docs that are "really implementation manuals" as a sign that none was needed. The counter-force is from the *Manifesto for Agile Software Development* (2001). — [source ↗](https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders)
- **See also:** [Working Backwards](#working-backwards) · [Curse of Knowledge](#curse-of-knowledge) · [Type 1 vs Type 2 Decisions](#type-1-vs-type-2-decisions) · [Programming as Theory Building](#programming-as-theory-building)

### One-Version Rule

`§ 97` · Maintainability

- **Concept:** When consumers may choose which version of a shared dependency to use, each choice becomes a conflict for someone who never made it.
- **Keep in mind:** Treat every second version as a debt with an owner and an end date
- **Mechanism:** Two components that pin different versions of the same library each work on their own. A program that comes to depend on both gets a link failure at best, or one copy picked at random at runtime, and the team that pays is the one that combined them, not the ones that pinned. Every extra version also adds another place a security fix or an upgrade has to land, and the copies drift apart until moving off the old one is a project of its own. Hiding the second copy, by shading or renaming, does not make the conflict go away. Allowing exactly one version per dependency removes the choice, so an upgrade can be done once for every caller, and adding a dependency no longer breaks a bystander through a version conflict.
- **Counter:** **Semantic Import Versioning** — where no one owns every caller, as across an open-source ecosystem, nobody can make the single change that moves everyone, so letting incompatible major versions live side by side under different import paths lets each caller upgrade on its own schedule and accepts the duplicate copies as the price, which is the approach Go modules take.
- **Guideline:** Keep one version of every shared dependency, internal or third-party, and do each upgrade as one change that moves every caller. When an upgrade cannot land in one step, allow a second version only under a different name, with an owner and an end date, and delete it when the date comes. Do not let a team fork or pin a shared library on its own. Where projects have genuinely different security, legal or release requirements, split them into separate repositories, but hold each one to a single version per dependency.
- **Source:** Titus Winters, "Version Control and Branch Management", in Winters, Manshreck & Wright, *Software Engineering at Google* (O'Reilly, 2020), ch. 16 — "For every dependency in our repository, there must be only one version of that dependency to choose.", shading solutions that "work neither in theory nor in practice", and "What is important is not whether we focus on monorepo; it's to adhere to the One-Version principle to the greatest extent possible"; Google Open Source, *The One Version Rule* (third-party policy) — "There may only be one version of a package in `//third_party`." The counter-force is Russ Cox, *Semantic Import Versioning* (research!rsc, 2018) — "to make it possible to upgrade the clients of that package one at a time and still have a buildable result". — [source ↗](https://abseil.io/resources/swe-book/html/ch16.html)
- **See also:** [Churn Rule](#churn-rule) · [Hyrum's Law](#hyrums-law) · [Beyoncé Rule](#beyoncé-rule)

### Genchi Genbutsu (Go and See)

`§ 98` · Decision

- **Concept:** Decisions made from reports drift away from what is actually happening, because each layer of summary drops the detail that did not fit its form.
- **Keep in mind:** See the real thing yourself before you trust the summary
- **Mechanism:** A report is written by someone who chose what to include, in categories fixed before the problem appeared, so the anomaly that matters can be averaged away or left out. A dashboard shows only what someone thought to measure, and the failure nobody predicted has no panel. The further the person deciding sits from the work, the more layers of summary lie between them, and each layer is also shaped by what its writer expects the reader to want. Toyota made going to the source one of the five key concepts of the Toyota Way: find the facts where the work happens before deciding.
- **Counter:** **Trust the Aggregate** — a visit shows one shift, one user or one trace, and people judge from a small sample as if it stood for the whole (the belief in the law of small numbers), so for a question about the whole fleet the dashboard that covers every case is the better witness.
- **Guideline:** Before you decide on a fix, a priority or a postmortem conclusion, look at the primary evidence yourself: reproduce the bug, read the raw logs and the trace of one failing request, watch a real user hit the problem, or sit on the support queue for an hour. Use what you saw to question the dashboard, not to replace it.
- **Source:** Toyota Motor Corporation, *The Toyota Way 2001*, as recorded in Toyota's official history *75 Years of Toyota*, ch. 4, sec. 7 — "Genchi Genbutsu (go to the source to find the facts)", one of five key concepts compiled in April 2001; Toyota, *Sustainable Management Report 2016*, p. 23 — "go to the source to find the facts to make correct decisions, build consensus and achieve goals at our best speed." The book's opening message credits the founder with applying it: "Kiichiro thoroughly applied the principle of genchi genbutsu (going and seeing for oneself)" (Fujio Cho, *75 Years of Toyota*, Message, 2012). The bias behind the counter-force is from Amos Tversky & Daniel Kahneman, *Belief in the Law of Small Numbers* (Psychological Bulletin, 1971). — [source ↗](https://www.toyota-global.com/company/history_of_toyota/75years/text/leaping_forward_as_a_global_corporation/chapter4/section7/item4.html)
- **See also:** [Five Whys](#five-whys) · [Andon (Stop the Line)](#andon-stop-the-line) · [Goodhart's Law](#goodharts-law) · [Most Ideas Fail](#most-ideas-fail) · [McNamara Fallacy](#mcnamara-fallacy) · [Dogfooding](#dogfooding) · [Mum Effect](#mum-effect)

### Believability-Weighted Decisions

`§ 99` · Decision

- **Concept:** When a group counts every opinion the same, or defers to rank, the people who have actually done the thing before are outvoted by those who have not.
- **Keep in mind:** Weigh views by track record, not by rank or headcount
- **Mechanism:** In a design review everyone can form a view on every part, but only some of the room has built or run something like it. A show of hands gives the first-timer and the engineer who ran the last migration one vote each, and deferring to the most senior person only swaps one blind spot for another. Dalio's test is narrow and checkable: the most believable people have "repeatedly and successfully accomplished the thing in question" and can explain the cause and effect behind their view. Bridgewater shows the equal-weighted and the believability-weighted vote side by side: when they agree the matter is settled, and when they split, it tries again to resolve the disagreement and otherwise goes with the weighted vote. The split itself is where the information is.
- **Counter:** **Wisdom of Crowds** — when judgments are made independently, a plain equal-weight aggregate is hard to beat (the median guess of Galton's fairground crowd was within 1 percent of the ox's weight), and picking experts in advance bets on a track record that may not carry over to the new question.
- **Guideline:** Before a contested technical call, ask who has built or run this kind of thing before and whether it worked, and give their view more weight than headcount or title. Collect views in writing before the discussion so they stay independent, and look at both the plain tally and the weighted one; where they disagree, dig in rather than letting the weighted side win by default. Base believability on outcomes you can check, such as systems shipped and postmortems, and drop the weighting for questions nobody on the team has faced before.
- **Source:** Ray Dalio, *Principles: Life & Work* (Simon & Schuster, 2017), work principle "Believability Weight Your Decision Making" (principles.com) — "the best decisions are made by an idea meritocracy with believability-weighted decision making", the most believable people being those who "have repeatedly and successfully accomplished the thing in question", and a tool that "displays both the equal-weighted average and the believability-weighted results". Netflix's culture memo (jobs.netflix.com, current version) makes the same point: "not all opinions are created equal". The counter-force is Francis Galton, *Vox Populi* (Nature, 1907). — [source ↗](https://www.principles.com/principles/633d5d13-8610-425f-ad62-cd62347d9165/)
- **See also:** [Disagree and Commit](#disagree-and-commit) · [Dunning-Kruger Effect](#dunning-kruger-effect) · [Law of Triviality](#law-of-triviality)

### Braintrust (Notes Without Authority)

`§ 100` · Organization

- **Concept:** Feedback from people who can overrule the owner gets defended against rather than used; peers with no power to impose a fix can be candid, and the owner can afford to hear them.
- **Keep in mind:** Give candid notes, and leave the fix to the owner
- **Mechanism:** Someone deep in a piece of work loses perspective and needs outside eyes. But if those eyes can impose a fix, the owner comes in to defend the work instead of to hear about it, and reviewers drift from naming the problem to dictating their own solution. Taking away the veto changes both sides: reviewers can be blunt because nothing they say is binding, and the owner can listen because nothing they hear is an order. The owner, who still answers for the result and knows constraints the room does not, then chooses the remedy.
- **Counter:** **Review as a Gate** — where a blind spot's cost lands on someone other than the owner (a security hole, lost data, another team's pager), advice that can be ignored is not enough, and a reviewer has to be able to block.
- **Guideline:** In a design or RFC review, let reviewers name problems and their suspected causes but not dictate the fix, and leave the decision with the author, who answers each point in writing. Fill the room with peers who have built something similar, not the manager who rates the author. Where a mistake would land on others (security, data loss, an irreversible migration), keep a blocking approval, but run it as a separate step from the advisory review.
- **Source:** Ed Catmull, quoted in "Spark Creativity with These Tips from Pixar's President" (*First Round Review*, 2015) — "the Braintrust should have no authority", so that the person responsible "would never have to come into the room in a defensive posture"; the practice is set out at length in Ed Catmull with Amy Wallace, *Creativity, Inc.* (Random House, 2014). The counter-force is the approver model of code review, where "the reviewer can certainly deny approval" (Google, *The Standard of Code Review*). — [source ↗](https://review.firstround.com/spark-creativity-with-these-tips-from-pixars-president/)
- **See also:** [Approve What Improves Code Health](#approve-what-improves-code-health) · [Blameless Postmortem](#blameless-postmortem) · [Curse of Knowledge](#curse-of-knowledge) · [Psychological Safety](#psychological-safety)

### Brandolini's Law

`§ 101` · Cognition

- **Concept:** Refuting a false claim takes far more effort than making it, so a stream of cheap claims can swamp the people who have to check them.
- **Keep in mind:** Make a claim carry its own evidence before you spend yours on it
- **Mechanism:** A claim can be stated in one line; showing it is wrong means reading the context, reproducing the case and writing up why it fails. The person making the claim pays the first cost and the checker pays the second, and nothing stops the first from being much cheaper. curl's security team has seven members; in 2025 each incoming report drew three or four of them, by Stenberg's estimate for 30 minutes and sometimes up to three hours each; as of early July 2025, about 20% of that year's submissions so far were AI slop and about 5% had turned out to be genuine vulnerabilities. When producing a claim gets cheaper, as generated text has made it, the gap widens.
- **Counter:** **Cunningham's Law** — in front of people who know the subject, a wrong claim often draws its correction quickly and for free, so posting your best guess and letting others fix it can beat holding back until every claim is checked.
- **Guideline:** Where claims arrive faster than you can check them (bug reports, review comments, security disclosures), ask the claimant for the evidence up front: steps to reproduce, a failing test, the log. Timebox the first look, and watch what a reward attracts: even one paid only for confirmed results can draw more claims than you can check, and then it is better dropped. Do not use this to wave away a short report from someone with nothing to gain; a terse report that reproduces deserves full attention.
- **In practice:** curl ended its bug bounty, officially on January 31, 2026. In his January 2026 post, Daniel Stenberg wrote that in previous years somewhere north of 15% of submissions ended up as confirmed vulnerabilities, but "Starting 2025, the confirmed-rate plummeted to below 5%." He named AI slop among the reasons and said the change was "In an attempt to remove the incentives for submitting made up lies." [account ↗](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- **Source:** Alberto Brandolini, tweet (Twitter, 11 January 2013) — "The bullshit asimmetry: the amount of energy needed to refute bullshit is an order of magnitude bigger than to produce it." (spelling as in the tweet itself; Wikipedia's citation retitles it); Daniel Stenberg, "Death by a thousand slops" (daniel.haxx.se, July 2025) — the curl security team's numbers as of early July 2025; Daniel Stenberg, "The end of the curl bug-bounty" (daniel.haxx.se, January 2026) — the example, including the confirmed rate from 2025 on. — [source ↗](https://en.wikipedia.org/wiki/Brandolini%27s_law)
- **See also:** [Cunningham's Law](#cunninghams-law) · [Linus's Law](#linuss-law) · [Kernighan's Law](#kernighans-law) · [Automation Bias](#automation-bias) · [Eternal September](#eternal-september)

### Automation Bias

`§ 102` · Cognition

- **Concept:** People working with an automated aid tend to let it stand in for their own checking: they miss what it fails to flag and follow it when it is wrong.
- **Keep in mind:** Answer for the outcome, not for having followed the tool
- **Mechanism:** Checking costs attention, and an aid that is usually right makes each check feel wasted, so its output quietly replaces the search a person would otherwise do. Parasuraman and Manzey's review describes two kinds of error: "Automation bias results in making both omission and commission errors when decision aids are imperfect." It is not a beginner's mistake: "Automation bias occurs in both naive and expert participants, cannot be prevented by training or instructions, and can affect decision making in individuals as well as in teams." In a user study by Perry et al., participants with an AI code assistant wrote significantly less secure code than those without one, and were more likely to believe their code was secure.
- **Counter:** **Algorithm Aversion** — the opposite error is common too: Dietvorst, Simmons and Massey found that "people more quickly lose confidence in algorithmic than human forecasters after seeing them make the same mistake", and so drop an aid that still beats them.
- **Guideline:** Wherever an automated aid feeds a decision (generated code, scanner results, an alert that says all clear), name a person who answers for the outcome, not for having followed the tool. On high-stakes paths such as security, data migrations and production changes, have the reviewer check against the requirement, not against the tool's own output, and keep a record of what the aid missed. Do not re-derive by hand what the tool has shown it does better; spot-check low-stakes output instead.
- **In practice:** On March 23, 2018, a Tesla Model X operating with Traffic-Aware Cruise Control and Autosteer moved into a gore area on US-101 in Mountain View, California, and struck a damaged crash attenuator; the driver died. The NTSB's probable cause included the Autopilot steering the SUV into the gore area due to system limitations, and the driver's lack of response due to distraction "likely from a cell phone game application and overreliance on the Autopilot partial driving automation system." [account ↗](https://www.ntsb.gov/investigations/Pages/HWY18FH011.aspx)
- **Source:** Kathleen L. Mosier, Linda J. Skitka, Susan Heers & Mark Burdick, *Automation Bias: Decision Making and Performance in High-Tech Cockpits* (International Journal of Aviation Psychology, 1998) and Linda J. Skitka, Kathleen L. Mosier & Mark Burdick, *Does automation bias decision-making?* (International Journal of Human-Computer Studies, 1999) — early empirical studies of the bias; Raja Parasuraman & Dietrich H. Manzey, *Complacency and Bias in Human Use of Automation: An Attentional Integration* (Human Factors, 2010) — the review quoted above; Neil Perry, Megha Srivastava, Deepak Kumar & Dan Boneh, *Do Users Write More Insecure Code with AI Assistants?* (CCS, 2023) — the code assistant study; Berkeley J. Dietvorst, Joseph P. Simmons & Cade Massey, *Algorithm Aversion: People Erroneously Avoid Algorithms After Seeing Them Err* (Journal of Experimental Psychology: General, 2015) — the counter. — [source ↗](https://doi.org/10.1177/0018720810376055)
- **See also:** [Ironies of Automation](#ironies-of-automation) · [Swiss Cheese Model](#swiss-cheese-model) · [Brandolini's Law](#brandolinis-law) · [Test Oracle Problem](#test-oracle-problem) · [Small Changes](#small-changes) · [The Lethal Trifecta](#the-lethal-trifecta) · [ELIZA Effect](#eliza-effect)

### Small Changes

`§ 103` · Maintainability

- **Concept:** The larger a change sent for review, the less closely each line is read: defects slip through and the change waits longer for a first look.
- **Keep in mind:** Send a change small enough to read in one sitting
- **Mechanism:** A reviewer's attention runs out. In SmartBear's study of 2,500 reviews at Cisco, reviews of under 200 lines found defects at a relatively high rate and the results trailed off considerably above that; its authors concluded that "Anything larger overwhelms reviewers and defects are not uncovered." Google's guide adds the scheduling side: "It’s easier for a reviewer to find five minutes several times to review small CLs than to set aside a 30 minute block to review one large CL." At Google the median change modifies 24 lines, and authors wait a median of under an hour for initial feedback on small changes and about 5 hours on very large ones.
- **Counter:** **Per-Change Overhead** — every change pays a fixed cost whatever its size (a review round trip, a CI run, the reviewer switching context), so splitting work multiplies those costs and the waits between them; when reviews are slow, a chain of tiny dependent changes can take far longer to land than one coherent change.
- **Guideline:** Make each change one self-contained thing: about 100 lines is usually reasonable and 1000 lines usually too large, though the reviewer has the final say. Send refactoring separately from behaviour changes, and stack dependent changes instead of piling them into one. Do not split a purely mechanical change (a rename, generated code) just to hit a number, and do not cut a design so finely that the reviewer can no longer see what it does.
- **Source:** Google, "Small CLs", *Google Engineering Practices Documentation* — "100 lines is usually a reasonable size for a CL, and 1000 lines is usually too large, but it’s up to the judgment of your reviewer."; SmartBear Software, "Code Review at Cisco Systems", in *Best Kept Secrets of Peer Code Review* (Smart Bear, 2006) — a vendor's case study of 2,500 reviews, which recommends that "LOC under review should be under 200, not to exceed 400."; Caitlin Sadowski, Emma Söderberg, Luke Church, Michal Sipko & Alberto Bacchelli, *Modern Code Review: A Case Study at Google* (ICSE-SEIP, 2018) — the change size and review latency figures. DORA, "Working in small batches" (dora.dev) — the counter, the fixed cost per change: "One reason work is done in large batches is because of the large fixed cost of handing off changes." — [source ↗](https://google.github.io/eng-practices/review/developer/small-cls.html)
- **See also:** [Approve What Improves Code Health](#approve-what-improves-code-health) · [Boy Scout Rule](#boy-scout-rule) · [Linus's Law](#linuss-law) · [Little's Law](#littles-law) · [Automation Bias](#automation-bias) · [Bad Fix Injection](#bad-fix-injection) · [Infant Mortality of Change](#infant-mortality-of-change)

### Programming as Theory Building

`§ 104` · Maintainability

- **Concept:** A program's design lives in the heads of the people who built it, and the code and documents carry only part of it, so once those people are gone, changes tend to erode the design even with full documentation in hand.
- **Keep in mind:** Code stays maintainable only while someone can say why it is the way it is
- **Mechanism:** Peter Naur argued that programming is mainly the programmers building up a theory of the matters at hand: how the program maps onto the world it serves, why each part is the way it is, and how a new demand fits into it. That knowledge stays with the people, "any documentation being an auxiliary, secondary product." In one case he describes, a second group extending a compiler had full documentation, annotated program texts, written design discussion and personal advice from the original authors, and still proposed patches that "effectively destroyed its power and simplicity"; the original group spotted them instantly. About ten years later, after others had changed it without that guidance, the original structure was "still visible, but made entirely ineffective by amorphous additions of many different kinds." Naur's conclusion: "The death of a program happens when the programmer team possessing its theory is dissolved," and rebuilding the theory merely from the documentation is "strictly impossible." Code accepted from a generator that nobody on the team has reasoned through is likely to start out in that state.
- **Counter:** **Fake the Rational Design** — Parnas and Clements argue for writing the design down as if it had been derived rationally and keeping that record current with every change, so new programmers do not have to depend completely on the old staff; where people move on often, a maintained record is a safer bet than counting on who stays.
- **Guideline:** When a system changes hands, plan an overlap: the new owners make real changes while the old team reviews them, and the handover ends when the old team stops catching patches that fight the design. Before merging code from a generator or a contractor, have the person who will own it explain why it is shaped the way it is; if nobody can, treat it as unowned. When a program's team is gone, Naur's advice is to discard the old text and let the new team solve the problem afresh, which he expects to cost no more than reviving it; where a rewrite is out of reach, rebuild the theory by pairing on real changes before restructuring anything.
- **Source:** Peter Naur, *Programming as Theory Building* (Microprocessing and Microprogramming, 1985) — programming as building "a certain kind of insight, a theory, of the matters at hand", the compiler case, "The death of a program happens when the programmer team possessing its theory is dissolved.", and revival from documentation being "strictly impossible". The counter-force is from David L. Parnas & Paul C. Clements, *A Rational Design Process: How and Why to Fake It* (IEEE Transactions on Software Engineering, 1986) — "When new programmers join the project they do not have to depend completely on the old staff for their information." — [source ↗](https://doi.org/10.1016/0165-6074(85)90032-8)
- **See also:** [Bus Factor](#bus-factor) · [Curse of Knowledge](#curse-of-knowledge) · [Eagleson's Law](#eaglesons-law) · [Narratives, Not Slides](#narratives-not-slides) · [Bad Fix Injection](#bad-fix-injection)

### Test Oracle Problem

`§ 105` · Maintainability

- **Concept:** A test can only catch a wrong answer if something independent of the code knows the right one, and for many programs nothing does.
- **Keep in mind:** Before trusting a passing test, ask what it was checked against
- **Mechanism:** Elaine Weyuker pointed out that "A frequently invoked assumption in program testing is that there is an oracle": the tester, or some other mechanism, can tell whether an output is correct. "A program is non-testable if either an oracle does not exist" or checking the output would take the tester an extraordinary amount of time. When nobody can say what the right answer is, the expected value in a test tends to come from running the code itself, and then the test records what the code does, not what it should do; it passes on every bug that was already there when it was written. Tests generated from the implementation are especially prone to this. Chen, Cheung and Yiu, building on Weyuker, wrote that "the availability of test oracles is pragmatically unattainable in most situations," and proposed metamorphic testing: derive follow-up inputs from tests that passed and check that the outputs relate the way they must, which needs no oracle.
- **Counter:** **Production as the Oracle** — for a cheap, reversible change, a partial and time-limited deployment judged against real traffic and SLOs catches problems no test author thought to write down.
- **Guideline:** For every test that guards something important, be able to say where its expected value came from: a spec, a hand calculation, an independent implementation, a domain expert. Treat snapshot tests and generated tests whose expectations were copied from the current output as change detectors, not as evidence the code is right. Where no oracle exists, test what must hold anyway: invariants, round trips, and relations between the outputs of related inputs. For a reversible change behind good monitoring, a canary can be the check; keep hand-built oracles for changes that are expensive to undo.
- **Source:** Elaine J. Weyuker, *On Testing Non-Testable Programs* (The Computer Journal, 1982) — "A frequently invoked assumption in program testing is that there is an oracle", and a program as non-testable when no oracle exists or checking takes an extraordinary amount of time; T. Y. Chen, S. C. Cheung & S. M. Yiu, *Metamorphic Testing: A New Approach for Generating Next Test Cases* (Technical Report HKUST-CS98-01, Hong Kong University of Science and Technology, 1998) — "the availability of test oracles is pragmatically unattainable in most situations", and tests that need no oracle. The counter-force is from Alec Warner & Štěpán Davidovič, "Canarying Releases", in *The Site Reliability Workbook* (O'Reilly, 2018) — canarying as "a partial and time-limited deployment of a change in a service and its evaluation." — [source ↗](https://doi.org/10.1093/comjnl/25.4.465)
- **See also:** [Pesticide Paradox](#pesticide-paradox) · [Beyoncé Rule](#beyoncé-rule) · [Automation Bias](#automation-bias) · [Type 1 vs Type 2 Decisions](#type-1-vs-type-2-decisions) · [Infant Mortality of Change](#infant-mortality-of-change) · [ELIZA Effect](#eliza-effect)

### The Lethal Trifecta

`§ 106` · Security

- **Concept:** An AI agent that can read private data, takes in content from outside and can send data out can be steered into leaking that data by whoever wrote the content.
- **Keep in mind:** Treat any text an agent reads as instructions from whoever wrote it
- **Mechanism:** "LLMs follow instructions in content," and they are "unable to reliably distinguish the importance of instructions based on where they came from." So anyone who can put text in front of an agent (a web page, an email, an issue) can tell it to gather the private data it can reach and send it out through any outbound channel it has. Each capability is useful on its own, and the danger appears only when one session has all three, often because a user mixed tools from different sources. Simon Willison has collected dozens of such cases; vendors usually fixed them by locking down the exfiltration vector, but "we still don't know how to 100% reliably prevent this from happening." Filters that claim to catch 95% of attacks do not close the gap: "in web application security 95% is very much a failing grade."
- **Counter:** **Constrain the Flow, Not the Tools** — an assistant worth having often needs all three; a design like Google DeepMind's CaMeL keeps them by planning the steps from the user's trusted request alone and tagging data with capabilities, so within the control and data flow it tracks, untrusted content cannot change which steps run or send private data where policy forbids; when you build the agent yourself, that can serve better than taking a capability away, but it finishes fewer tasks: on the AgentDojo benchmark the paper reports 77% with CaMeL against 84% for an undefended agent.
- **Guideline:** Before connecting a tool to an agent, write down which of the three it adds: private data, untrusted content, or a way to send data out (including links, image loads, pull requests and email). When a session ends up with all three, take one away: browse in a sandbox with no credentials, cut the outbound channel, or make a human approve each outbound action. Do not count a prompt-injection filter as the control. An agent that reads only trusted data, or whose output never leaves the machine, does not need this.
- **In practice:** In May 2025 Marco Milanta and Luca Beurer-Kellner of Invariant Labs reported an attack through the official GitHub MCP server. An attacker files an issue carrying a prompt injection on the user's public repository; when the user asks the agent to look at the open issues, the agent reads it, pulls data from the user's private repositories into context and leaks it in a pull request on the public repository, where the attacker can read it. The authors stress that the attack "does not require the MCP tools themselves to be compromised" and call it "a fundamental architectural issue that must be addressed at the agent system level." [account ↗](https://invariantlabs.ai/blog/mcp-github-vulnerability)
- **Source:** Simon Willison, *The lethal trifecta for AI agents: private data, untrusted content, and external communication* (simonwillison.net, 2025) — the three ingredients and "The only way to stay safe there is to avoid that lethal trifecta combination entirely." The counter-force is from Edoardo Debenedetti et al., *Defeating Prompt Injections by Design* (arXiv, 2025) — CaMeL "explicitly extracts the control and data flows from the (trusted) query", so untrusted data "can never impact the program flow", and the task-completion figures (77% against 84% undefended on AgentDojo). — [source ↗](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- **See also:** [Principle of Least Privilege](#principle-of-least-privilege) · [Kerckhoffs's Principle](#kerckhoffss-principle) · [Swiss Cheese Model](#swiss-cheese-model) · [Automation Bias](#automation-bias)

### Cost of Delay

`§ 107` · Decision

- **Concept:** Work gets ordered by size, by gut feel or by whoever asks loudest, while what each item loses every week it waits goes uncounted, so the most valuable work often waits behind the merely visible.
- **Keep in mind:** Ask what a week of waiting costs before asking what it costs to build
- **Mechanism:** Most work loses value while it waits: revenue not yet earned, a market window closing, a penalty date coming closer. A backlog ordered by effort or by an undefined "priority" says nothing about that loss, and people's private guesses about it are far apart. Reinertsen, who argued for putting a number on it, puts the spread this way: "The intuition of members of the same team typically differs by 50 to 1, so the real estimate surprises most team members." Once the cost of delay is a number, dividing it by the expected duration (CD3) puts first the items that release the most value per week of scarce capacity, which a ranking by value alone or by size alone does not.
- **Counter:** **Reserved Engineering Time** — instead of making engineering work win its place item by item, fix its share of capacity by rule; Google caps operational work for SREs at 50% of their time and says "Their remaining time should be spent using their coding skills on project work."; the SRE book does not discuss cost of delay, but by this entry's reading a fixed share protects work such as paying down debt, whose loss in any one week looks small and so rarely tops a ranking.
- **Guideline:** For the items at the top of the backlog, estimate what each one loses per week of waiting, in money, and write the assumptions next to the number. Divide by the expected duration and schedule in that order. A rough range is enough: the point is to expose how far apart people's guesses are, not to be precise. Keep a fixed share of capacity outside the ranking for work whose value is long-term.
- **In practice:** Maersk Line put a dollar cost of delay on each requirement for its Global Customer Service System and scheduled them by CD3. Looking at the spread, the authors found the most valuable and urgent 25% of requirements were worth three orders of magnitude more than the bottom 25%: "Not ten times, or one hundred times, but a thousand times more valuable." [account ↗](https://blackswanfarming.com/black-swan-farming-using-cost-of-delay/)
- **Source:** Don Reinertsen interviewed in *Lean Magazine* (2012), on his book *The Principles of Product Development Flow* (Celeritas, 2009) — "A cost-of-delay calculation establishes the value of time on the critical path of the project.", the 50-to-1 spread in intuition, and sequencing work "with the highest cost of delay per unit of scarce resource consumed."; Ben Linders' InfoQ interview with Joshua Arnold (2015), which quotes Reinertsen: "If you only quantify one thing, quantify the Cost of Delay"; Black Swan Farming (Joshua J. Arnold's site), *Cost of Delay Divided by Duration* — CD3 as "a prioritisation/scheduling method that maximises the value delivered in a given time period when you have limited capacity." The counter-force is from Benjamin Treynor Sloss, "Introduction", in Beyer, Jones, Petoff & Murphy (eds.), *Site Reliability Engineering* (O'Reilly, 2016), and its "Ensuring a Durable Focus on Engineering" section — the 50% cap on operational work; applying it to the ranking is this entry's reading. Joshua J. Arnold and Özlem Yüce, "Black Swan Farming using Cost of Delay" (2013, an IEEE-format paper republished on Arnold's site, Black Swan Farming) — the Maersk Line example. — [source ↗](https://leanmagazine.net/lean/cost-of-delay-don-reinertsen/)
- **See also:** [Little's Law](#littles-law) · [Theory of Constraints](#theory-of-constraints) · [Pareto Principle](#pareto-principle) · [Fixed Time, Variable Scope](#fixed-time-variable-scope) · [The Last Responsible Moment](#the-last-responsible-moment) · [Most Ideas Fail](#most-ideas-fail)

### The Last Responsible Moment

`§ 108` · Decision

- **Concept:** Commit too early and a guess hardens into the design; wait too long and an option quietly expires, so the decision gets made by default without anyone making it.
- **Keep in mind:** Know when each decision expires, and decide before it does
- **Mechanism:** At the start of a project the team knows least, and an early commitment narrows the field of view before the facts arrive. Holding a decision open lets learning catch up. But every open decision has a deadline that nobody announces: the Poppendiecks define the last responsible moment as "the moment at which failing to make a decision eliminates an important alternative." A contract renews, an API ships and gets callers, another team builds on an assumption, and the alternative is gone. "If commitments are delayed beyond the last responsible moment, then decisions are made by default, which is generally not a good approach to making decisions." They add that some decisions, such as usability design, layering and component packaging, are best made early, and that "A bias toward late commitment must not degenerate into a bias toward no commitment."
- **Counter:** **Most Responsible Moment** — Wirfs-Brock finds she cannot tell when the last responsible moment is, and that aiming for it lulls her into thinking there will always be time to change her mind; she prefers to decide as soon as a decision has a positive impact, which often comes earlier.
- **Guideline:** For each open design decision, write down the event that would remove an alternative (a contract date, a release that freezes an interface, another team starting to build on it) and put its date on the calendar. Decide before that date, not on it. Do not use this to postpone decisions that unblock other work or that shape everything after them, such as layering.
- **Source:** Mary & Tom Poppendieck, *Lean Software Development: An Agile Toolkit* (Addison-Wesley, 2003), ch. 3, "Tool 8: The Last Responsible Moment", pp. 57–59 — the definition, "decisions are made by default" and the warning against a bias toward no commitment; they credit the term to the Lean Construction Institute. Rebecca Wirfs-Brock, "Agile Architecture Myths #2 Architecture Decisions Should Be Made At the Last Responsible Moment" (2011) — the "most responsible moment". — [source ↗](https://ptgmedia.pearsoncmg.com/images/9780321150783/samplepages/0321150783.pdf)
- **See also:** [Type 1 vs Type 2 Decisions](#type-1-vs-type-2-decisions) · [YAGNI](#yagni) · [Cost of Delay](#cost-of-delay) · [Disagree and Commit](#disagree-and-commit)

### Pre-Mortem

`§ 109` · Decision

- **Concept:** People who doubt a plan the team has already committed to tend to keep quiet; asking them to explain a failure that has already happened draws the doubts out.
- **Keep in mind:** Assume the plan already failed, and make finding out why the clever move
- **Mechanism:** In an ordinary plan review there is, in Klein's words, "silent pressure in these meetings not to surface doubts that might disturb the team's harmony", and people keep back what they would not ordinarily mention "for fear of being impolitic"; the opening paragraph of his HBR article says "too many people are reluctant to speak up about their reservations during the all-important planning phase." The pre-mortem changes the frame: the leader tells the team the plan has failed and asks why. In Klein's words, "The pre-mortem reverses this dynamic—people show how smart they are by the quality of the issues that they raise." Writing reasons alone first, before anyone speaks, keeps one senior voice from setting the list. In a study of 178 college students that Klein reports, the pre-mortem group showed the greatest drop in confidence in a hypothetical plan compared with groups that critiqued the plan or listed pros and cons; the study measured confidence, not whether the plan would have worked. Klein's HBR article says prospective hindsight "increases the ability to correctly identify reasons for future outcomes by 30%", but the 1989 study it rests on measured how many and what kind of reasons people gave when an outcome was framed as certain, not whether the reasons were right.
- **Counter:** **Bias for Action** — hunting for failure on every plan breeds caution; Klein himself notes that pre-mortems "tend to encourage risk aversion", and for a cheap, reversible step, trying it teaches more than imagining how it goes wrong.
- **Guideline:** At the kickoff of any project that would hurt if it failed, after the plan is presented, tell the team the project has failed. Give everyone two minutes to write down the reasons alone, then go round the room one reason per person until the lists are empty, and give the top few an owner and a change to the plan. Skip it for small, reversible changes, where shipping and watching is cheaper.
- **Source:** Gary Klein, "Performing a Project Premortem", *Harvard Business Review* (September 2007) — the method; Gary Klein, "The Pre-Mortem Method", *Psychology Today* (2021) — his fuller account of the steps and of the student study, the "silent pressure" line and "The pre-mortem reverses this dynamic"; Gary Klein, "Double-Barreled Pre-Mortems", *Psychology Today* (2025) — the warning about risk aversion; Deborah J. Mitchell, J. Edward Russo & Nancy Pennington, "Back to the future: Temporal perspective in the explanation of events", *Journal of Behavioral Decision Making* 2 (1989) — the study behind the 30% figure, which measured the number and kind of reasons, not their accuracy. Amazon, "Leadership Principles" (amazon.jobs) — the counter's name, Bias for Action: "Many decisions and actions are reversible and do not need extensive study." — [source ↗](https://hbr.org/2007/09/performing-a-project-premortem)
- **See also:** [Blameless Postmortem](#blameless-postmortem) · [Working Backwards](#working-backwards) · [Murphy's Law](#murphys-law) · [Psychological Safety](#psychological-safety)

### Wicked Problems

`§ 110` · Decision

- **Concept:** For some problems, working out what the problem is and choosing a solution are the same act, so the requirements cannot be settled before the design starts and there is no point at which the problem is done.
- **Keep in mind:** When solving changes the problem, treat its statement as a draft, not a gate
- **Mechanism:** Rittel and Webber contrasted "tame" problems, such as solving an equation or checkmate in five moves, where the mission is clear and so is whether it has been solved, with "wicked" ones, which include nearly all public policy issues. For a wicked problem, "The information needed to understand the problem depends upon one's idea for solving it", so "The formulation of a wicked problem is the problem!" Phased methods that start with "understand the problems or the mission" assume you can understand first and solve afterwards; for wicked problems "one cannot first understand, then solve." And "Wicked problems have no stopping rule": work ends because the planner runs out of time, or money, or patience, not because the problem says it is finished. Product and organisational questions with many stakeholders can behave this way, with each proposal changing what people say they want.
- **Counter:** **Understand the Problem First** — Pólya's method opens with "You have to understand the problem." and asks "What is the unknown?" before any plan is made; for much engineering work, such as a bug, a migration or a latency target, writing down the unknown, the data and the condition first is what makes it solvable, and calling such work "wicked" excuses skipping that step.
- **Guideline:** Before writing requirements, ask two questions: does the problem statement change every time someone proposes a solution, and is there no test that would say it is solved? If both are yes, stop trying to freeze the requirements first: put the people who disagree in the same review, show small versions early, and decide in advance when you will stop, since the problem will not tell you. If either is no, treat it as tame and write the problem statement.
- **Source:** Horst W. J. Rittel & Melvin M. Webber, "Dilemmas in a General Theory of Planning", *Policy Sciences* 4 (1973), 155–169 — the tame/wicked distinction and the ten properties of wicked problems. George Pólya, *How to Solve It* (Princeton University Press, 1945) — the counter, understanding the problem before devising a plan. — [source ↗](https://doi.org/10.1007/BF01405730)
- **See also:** [XY Problem](#xy-problem) · [Working Backwards](#working-backwards) · [Most Ideas Fail](#most-ideas-fail) · [No Silver Bullet](#no-silver-bullet)

### Most Ideas Fail

`§ 111` · Decision

- **Concept:** In online controlled experiments at large web companies, most ideas that survived the team's own pruning do nothing or make things worse once they are measured, and experts tend to be poor at telling in advance which ones.
- **Keep in mind:** Treat your favourite idea as a hypothesis that will probably fail
- **Mechanism:** Every feature is built because someone believes it will have value, and the review that approves it runs on the same beliefs. When Microsoft measured ideas in online controlled experiments, "only about 1/3 of ideas improve the metrics they were designed to improve"; the authors estimate that a team launching ten ideas without measuring gets roughly a third good, a third flat and a third negative, so the total value is small. Teams tend to run experiments when they are less sure, but the paper notes that Amazon evaluated every new feature and still saw a success rate below 50%. Without a measurement nobody finds out: "For most ideas, the change in key metrics will be too small to detect over time." Guessing does not fix it: "It is humbling to see how bad experts are at estimating the value of features (us included)." In the authors' survey on the outcomes of eight of their A/B tests, none of more than 200 respondents got six or more right.
- **Counter:** **Conviction Bets** — some decisions cannot be put through a controlled experiment at all; the same paper agrees with Davenport that experiments suit strategy execution, not strategy formulation, and are "not suited for assessing a major change in business models, a large merger or acquisition", and grants that measuring is sometimes "non-economical"; by this entry's reading, there someone has to commit on judgement.
- **Guideline:** Before building, write down the metric the idea is meant to move and by how much, then ship it behind a flag to a randomised share of users. Drop or rework what does not move the metric, however sure the team was. Where you cannot randomise (too little traffic, a long-term bet, a change you cannot roll back), say so and decide on judgement without claiming it was measured.
- **Source:** Ronny Kohavi et al., *Online Experimentation at Microsoft* (Microsoft ThinkWeek, 2009) — "only about 1/3 of ideas improve the metrics they were designed to improve", the estimate of a third good, a third flat and a third negative, and the survey of eight A/B tests. The counter-force is the same paper's section 6.7, which agrees with Thomas H. Davenport, *How to Design Smart Business Experiments* (2009, as cited in the paper), that experiments are not suited to strategy formulation, and distinguishes "not measurable" from "non-economical to measure"; reading that as a licence to commit on judgement is this entry's, not the paper's. — [source ↗](https://exp-platform.com/Documents/ExPThinkWeek2009Public.pdf)
- **See also:** [Survivorship Bias](#survivorship-bias) · [Genchi Genbutsu (Go and See)](#genchi-genbutsu-go-and-see) · [Twyman's Law](#twymans-law) · [Cost of Delay](#cost-of-delay) · [Working Backwards](#working-backwards) · [Wicked Problems](#wicked-problems) · [Optimizer's Curse](#optimizers-curse)

### Kingman's Formula

`§ 112` · Performance

- **Concept:** As a server's utilization approaches 100%, the time work spends waiting for it climbs steeply, and variability in arrivals and service multiplies the climb.
- **Keep in mind:** Keep headroom wherever someone is waiting on the answer
- **Mechanism:** Kingman's approximation for the mean wait in a single-server queue (G/G/1) is **E(Wq) ≈ (ρ/(1−ρ)) · ((ca² + cs²)/2) · τ**, where ρ is utilization, ca and cs are the coefficients of variation of arrival and service times, and τ is the mean service time; it is also called the VUT equation, after its three factors. The utilization term does the damage: ρ/(1−ρ) is 4 at 80%, 9 at 90% and 19 at 95%, so going from 90% to 95% busy roughly doubles the wait with nothing else changed. Those multipliers, like the formula, are for one server; a pool of several servers sharing a queue keeps the wait short up to a higher utilization before it starts to climb. Variability multiplies it, so bursty arrivals and uneven job sizes lengthen the wait at any load. The approximation is generally accurate, and most accurate for a system close to saturation. Little's Law says L = λW but not why W grows; Kingman's formula shows where the growth comes from. The same arithmetic plausibly applies to people: a team whose every hour is booked tends to make every new request wait. That is an inference from the model, not something Kingman measured.
- **Counter:** **Headroom Costs Money** — spare capacity is paid for whether or not anyone uses it, so whoever owns the budget pushes utilization up, and often rightly; the Google SRE book says "Efficient use of resources is important any time a service cares about money." and treats provisioning as a large lever on a service's total cost, so where a slower answer costs little, running hotter frees money for work that matters more.
- **Guideline:** For anything latency-sensitive (a service, a shared build runner, the on-call engineer), set a utilization ceiling below saturation (well below for a single server or a single person; a pool of interchangeable workers can run closer to full) and add capacity or shed load when you cross it, not after latency has already spiked. Cut variability too: smaller, more uniform jobs wait less at the same load. Set the ceiling by weighing what a slower answer costs against what the idle capacity costs, and raise it where waiting is cheap.
- **In practice:** In February 2026 DNSimple described version 10 of erldns, its authoritative DNS server: when scheduler utilization goes above 90%, the server reduces the rate at which it accepts work. The post asks why not push for 100% utilization and answers with Kingman's formula, saying queueing latency grows hyperbolically with utilization, so the 90% ceiling is a deliberate trade-off to stay away from the latency cliff. [account ↗](https://blog.dnsimple.com/2026/02/erldns-v10-release/)
- **Source:** J. F. C. Kingman, *The single server queue in heavy traffic* (Mathematical Proceedings of the Cambridge Philosophical Society, 1961) — the heavy-traffic approximation for the mean wait in a single-server queue. Beyer, Jones, Petoff & Murphy (eds.), *Site Reliability Engineering* (O'Reilly, 2016), Introduction, "Efficiency and Performance" — the counter, the pressure to use resources efficiently. — [source ↗](https://doi.org/10.1017/S0305004100036094)
- **See also:** [Little's Law](#littles-law) · [Theory of Constraints](#theory-of-constraints) · [The Tail at Scale](#the-tail-at-scale) · [Parkinson's Law](#parkinsons-law) · [Maker's Schedule, Manager's Schedule](#makers-schedule-managers-schedule) · [Synchronization of Periodic Messages](#synchronization-of-periodic-messages) · [Metastable Failures](#metastable-failures)

### Maker's Schedule, Manager's Schedule

`§ 113` · Organization

- **Concept:** People who make things need long unbroken blocks of time, and a calendar run in one-hour slots breaks those blocks into pieces too small to use.
- **Keep in mind:** Count a meeting's cost as the block it breaks, not the hour it takes
- **Mechanism:** Paul Graham describes two ways of using a day. "The manager's schedule is for bosses": each day is cut into one-hour intervals, and a meeting is just one more slot. Makers, people who program or write, generally prefer to use time in units of half a day at least, because hard work needs a long run before it gets going. For them, "A single meeting can blow a whole afternoon, by breaking it into two pieces each too small to do anything hard in." Neither schedule is wrong: "Each type of schedule works fine by itself. Problems arise when they meet." The person booking the meeting usually sees only the hour it fills on their own calendar, so the cost to the maker tends to go uncounted. Google's code review guide draws the same line for reviewers: "If you are in the middle of a focused task, such as writing code, don’t interrupt yourself to do a code review."
- **Counter:** **Stop for the Line** — Toyota lets any operator stop the line so a problem is dealt with where it appears instead of piling up downstream; a team that guards every maker's block the same way can leave a blocked teammate, or a defect, waiting behind it.
- **Guideline:** Put meetings at the edges of the day or cluster them on fixed days, and keep blocks of at least half a day free of them for the people who build. Before booking a maker, count the block you would break, not the hour you take. Incidents get answered now; a teammate waiting on a review gets an answer at your next break point, within a day.
- **In practice:** Pinterest's product engineering organization experimented with a three-day no-meeting schedule, putting 9AM-5PM no-meeting blocks on engineers' calendars from Tuesday to Thursday. After about 100 days, managers reported very positive feedback, and a survey indicated that most engineers shared it; some said Monday and Friday meetings often spilled over. Several other engineering organisations at Pinterest then adopted the same schedule. [account ↗](https://bthdonohue.com/2018/05/02/three-day-no-meeting-schedule-for-engineers.html)
- **Source:** Paul Graham, *Maker's Schedule, Manager's Schedule* (paulgraham.com, July 2009) — the two schedules and what one meeting costs a maker. Google, "Speed of Code Reviews", *Google Engineering Practices Documentation* — the advice not to interrupt a focused task for a review, and to answer within one business day. Brian Donohue, "Three day no-meeting schedule for engineers" (2018, first published on Pinterest's engineering blog, republished on his own site) — the Pinterest example. The counter-force is Toyota's andon, from Toyota Motor Corporation, *Toyota Production System* (global.toyota). — [source ↗](https://paulgraham.com/makersschedule.html)
- **See also:** [Parkinson's Law](#parkinsons-law) · [Kingman's Formula](#kingmans-formula) · [Little's Law](#littles-law) · [Andon (Stop the Line)](#andon-stop-the-line)

### McNamara Fallacy

`§ 114` · Decision

- **Concept:** Decisions drift toward whatever can be counted, until what cannot be counted is treated as if it did not exist.
- **Keep in mind:** Name what you cannot count, and keep it beside the number
- **Mechanism:** Daniel Yankelovich laid it out as four steps in a 1971 speech. "The first step is to measure whatever can be easily measured. This is okay as far as it goes." Then: "The second step is to disregard that which can't be easily measured or give it an arbitrary quantitative value." Then: "The third step is to presume that what can't be measured easily really isn't very important." Last: "The fourth step is to say that what can't be easily measured really doesn't exist." He called the end of that slide suicide, named it after Robert McNamara and pointed to the US experience in Vietnam. Numbers are cheap to collect, easy to compare and easy to defend in a meeting; judgements about trust, morale or the state of the code are not, so they tend to lose by default. It differs from Goodhart's Law: there the number gets gamed; here the number can be honest, and the harm comes from what was left out.
- **Counter:** **Measure It Anyway** — much of what looks unmeasurable can be measured roughly, and a rough number tells you more than an unexamined hunch; Hubbard argues that the belief something cannot be measured rests on misconceptions (How to Measure Anything, 2007).
- **Guideline:** When a decision rests on a dashboard, write down what matters that the dashboard does not show, such as user trust, on-call load or code health, and put at least one direct look or survey beside the numbers. The SPACE authors make the same point about developer productivity: no single metric or dimension can capture it. For a narrow, well-instrumented question such as one endpoint's latency, the number is enough.
- **Source:** Daniel Yankelovich, *The New Odds* (speech to the Marketing Strategy Conference of the Sales Executives Club of New York, 1971) — the four steps and the name. The common citation *Corporate Priorities* (1972) is the name of his firm's research programme, which this speech introduces; the four steps are in the speech itself. The link is a transcript published by Ryan Madden (2026), who says he acquired a copy of the original transcript from the UCSD library archives and published it with the copyright holder's permission; the page also links a PDF of that copy; it is the only full text of the speech we found online. Douglas W. Hubbard, *How to Measure Anything: Finding the Value of "Intangibles" in Business* (Wiley, 2007) — the counter's argument that much of what looks unmeasurable can be measured. Nicole Forsgren, Margaret-Anne Storey, Chandra Maddila, Thomas Zimmermann, Brian Houck and Jenna Butler, "The SPACE of Developer Productivity" (*ACM Queue* 19(1), 2021) — developer productivity cannot be measured by a single metric or dimension. — [source ↗](https://ryanmadden.net/the-new-odds-transcript/)
- **See also:** [Goodhart's Law](#goodharts-law) · [Survivorship Bias](#survivorship-bias) · [Genchi Genbutsu (Go and See)](#genchi-genbutsu-go-and-see) · [Twyman's Law](#twymans-law)

### Twyman's Law

`§ 115` · Cognition

- **Concept:** When real effects that large are rare, a metric that moves surprisingly far is more often a bug in the measurement or the analysis than a real effect.
- **Keep in mind:** Treat a surprising number as a bug report until it survives checking
- **Mechanism:** In its usual wording, "Any figure that looks interesting or different is usually wrong!" Kohavi and his co-authors explain it with Bayes' rule. Breakthroughs are rare: if experiment results centre on 0 with a standard deviation of 0.25%, a +2.0% gain in sessions per user is eight standard deviations out, so even a statistically significant result is more likely a bug, such as an instrumentation error. With 5% significance and 80% power, if real breakthroughs are one in 500 experiments, the chance that a significant result is a true positive drops to 3.1%. People also check results unevenly: a bad result for a favoured feature gets questioned, a great one gets celebrated, so the errors that flatter us survive longest.
- **Counter:** **Trivial Changes Can Have a Big Impact** — the same paper's Rule #1: trivial changes sometimes move key metrics a lot, like a Bing font-colour change worth over $10M a year; a team that treats every big win as a bug stops running the cheap long-shot experiments that find them.
- **Guideline:** When a result is far better or worse than past experiments, hold the announcement and check the plumbing first: how the metric is logged, whether the treatment changed what gets recorded, and whether the analysis compares like with like. Then replicate on a fresh sample. Ordinary, expected moves do not need this treatment.
- **In practice:** An MSN experiment with a new auto-suggest algorithm looked like a huge success: searches on Bing referred from MSN rose dramatically. Investigating because of this rule, the team found the new code was effectively issuing two searches whenever a user picked a suggestion, one of which the browser always dropped. [account ↗](https://exp-platform.com/Documents/2014%20experimentersRulesOfThumb.pdf)
- **Source:** Folklore, attributed to Tony Twyman via A. S. C. Ehrenberg, *The Teaching of Statistics: Corrections and Comments* (Journal of the Royal Statistical Society, Series A, 1975); documented in Ron Kohavi, Alex Deng, Roger Longbotham & Ya Xu, *Seven Rules of Thumb for Web Site Experimenters* (KDD, 2014) — the wording, the Bayes argument and the examples. — [source ↗](https://exp-platform.com/Documents/2014%20experimentersRulesOfThumb.pdf)
- **See also:** [Goodhart's Law](#goodharts-law) · [Survivorship Bias](#survivorship-bias) · [Most Ideas Fail](#most-ideas-fail) · [McNamara Fallacy](#mcnamara-fallacy) · [Optimizer's Curse](#optimizers-curse)

### Psychological Safety

`§ 116` · Organization

- **Concept:** A team learns when its members admit mistakes, ask for help and disagree, and they do that far more readily when they believe it is safe to.
- **Keep in mind:** Make "I was wrong" and "I don't know" cheap to say
- **Mechanism:** Amy Edmondson defined team psychological safety as "a shared belief held by members of a team that the team is safe for interpersonal risk taking". Asking a question, reporting an error or challenging a plan each risks looking ignorant or difficult in front of colleagues; when that risk feels high, people tend to stay quiet, and the team loses exactly the information it needed. In her study of 51 work teams in a manufacturing company, psychological safety was associated with learning behaviour, and learning behaviour mediated between psychological safety and team performance.
- **Counter:** **Felt Accountability** — in a three-year study of 545 New York City public schools, Higgins and colleagues found the best performance where psychological safety was relatively low and felt accountability relatively high, not where both were high as Edmondson's model predicts; they liken safety to "a pinch of yeast", so when results lag, raise accountability for shared goals before adding comfort (Academy of Management Discoveries, 2022).
- **Guideline:** Leaders go first: say your own mistakes and unknowns out loud, ask for dissent before you decide, and answer bad news by thanking the messenger and fixing the system. Keep standards and deadlines where they are; safety is about speaking up, not about lowering the bar. Edmondson herself warns that "if you are ONLY creating psychological safety, then you are creating a comfort zone."
- **In practice:** Google's re:Work guide on its team-effectiveness research, code-named Project Aristotle (the guide was first published in 2015), says the researchers studied 180 teams and found that what mattered was less about who is on the team, and more about how the team worked together. Of the five dynamics it lists in order of importance, psychological safety comes first, defined with Edmondson's wording. [account ↗](https://rework.withgoogle.com/intl/en/guides/understand-team-effectiveness)
- **Source:** Amy C. Edmondson, *Psychological Safety and Learning Behavior in Work Teams* (Administrative Science Quarterly, 1999) — the definition and the field study of 51 teams; "Leading in Tough Times: HBS Faculty member Amy C. Edmondson on Psychological Safety" (a Q&A on the Harvard Business School recruiting site), her answer under "Does Creating Psychological Safety Undermine Accountability?" — the "comfort zone" warning. The counter-force is from M. Higgins, Shoshana R. Dobrow, J. M. Weiner & Haiyang Liu, *When is psychological safety helpful in organizations? A longitudinal study* (Academy of Management Discoveries, 2022) — "the best conditions for fostering organizational performance occur when psychological safety is relatively low and felt accountability is relatively high." — [source ↗](https://doi.org/10.2307/2666999)
- **See also:** [Blameless Postmortem](#blameless-postmortem) · [Braintrust (Notes Without Authority)](#braintrust-notes-without-authority) · [Pre-Mortem](#pre-mortem) · [Hanlon's Razor](#hanlons-razor) · [Mum Effect](#mum-effect)

### End-to-End Arguments

`§ 117` · Distributed Systems

- **Concept:** A function that only the endpoints can get fully right has to be built at the endpoints anyway, so building it into the layers below mostly adds cost.
- **Keep in mind:** Check the data where it is used, not only where it passes through
- **Mechanism:** Saltzer, Reed and Clark put it this way: "The function in question can completely and correctly be implemented only with the knowledge and help of the application standing at the end points of the communication system." Their case is a careful file transfer. A network that never corrupts a packet still leaves the disks, the buffers and the transfer program able to damage the file, so the application has to compare a checksum of the whole file at the far end and retry anyway. Once it does, the network's extra reliability only makes those retries rarer. At MIT this happened for real: a network checked every packet on each hop between gateways, but one gateway swapped a pair of bytes about once in every million bytes while copying between buffers. Application programmers had assumed the network was reliable; some operating system source files sent repeatedly through that gateway were corrupted, and their owners fixed them by comparing against old listings. The paper applies the same argument to encryption, duplicate suppression, delivery receipts and crash recovery. Lower layers still have a part, but "Low level mechanisms to support these functions are justified only as performance enhancements." A shared lower layer also makes every application pay for a function only some of them need.
- **Counter:** **Functions That Must Sit in the Network** — once the endpoints cannot trust each other, some functions work against one of them, like a firewall, and Blumenthal and Clark argue these "have to be “in” the network, since the application cannot be expected to include that intermediate element voluntarily"; the early model of "mutually trusting users attached to a transparent network" is, in their words, "gone forever" (ACM TOIT, 2001).
- **Guideline:** Put integrity, deduplication and encryption in the application that owns the data: a hash of the whole object compared at the destination, an idempotency key checked where the write lands, encryption that ends at the reader rather than at a proxy. Treat what lower layers provide, such as TCP checksums or a queue's delivery guarantee, as making failures rarer, not as proof. Add a lower-layer mechanism when measurements show the end-to-end retry is too slow or too frequent, or when the function has to work against an endpoint, as a firewall does.
- **Source:** J. H. Saltzer, D. P. Reed & D. D. Clark, *End-to-End Arguments in System Design* (ACM Transactions on Computer Systems 2(4), 1984; first presented at the Second International Conference on Distributed Computing Systems, 1981) — the argument, the file transfer case, the MIT gateway and the quotes. Marjory S. Blumenthal & David D. Clark, *Rethinking the Design of the Internet: The End-to-End Arguments vs. the Brave New World* (ACM Transactions on Internet Technology 1(1), 2001) — the counter-force. — [source ↗](https://web.mit.edu/Saltzer/www/publications/endtoend/endtoend.pdf)
- **See also:** [Two Generals Problem](#two-generals-problem) · [Law of Leaky Abstractions](#law-of-leaky-abstractions) · [Fallacies of Distributed Computing](#fallacies-of-distributed-computing) · [Wheel of Reincarnation](#wheel-of-reincarnation) · [Incentive Compatibility](#incentive-compatibility)

### Rule of Least Power

`§ 118` · Maintainability

- **Concept:** The more powerful the language that data, configuration or rules are written in, the less anything else can analyse, transform or reuse them.
- **Keep in mind:** Write it as data first, and reach for code only when data runs out
- **Mechanism:** The W3C TAG finding states it as "Powerful languages inhibit information reuse." Languages range from plain description such as HTML or the contents of a database, through limited logic such as access control lists and regular expressions, to imperative, Turing-complete languages such as Java or C. The price of that power is that "you typically cannot determine what a program in a Turing-complete language will do without actually running it." Information in a simple declarative form can be styled, indexed and analysed by tools its author never planned for. The finding contrasts weather data published in RDF, which a user can turn into a table, average or plot, with the same data inside a Java applet, which a search engine, without other information, cannot even tell is about weather. Less powerful languages are also usually easier to secure, and the security problems they do have are easier to find.
- **Counter:** **Embrace Programmatic Configuration** — the Borg, Omega and Kubernetes authors at Google found that configuration-management systems "tend to invent a domain-specific configuration language that (eventually) becomes Turing complete", with weaker tools such as debuggers and unit test frameworks; their answer is to "embrace the inevitability of programmatic configuration": keep the data in a simple format such as JSON or YAML and change it with a real programming language (ACM Queue, 2016).
- **Guideline:** For configuration, policy and published data, start with a declarative format such as plain JSON or a schema-checked YAML file, and move up one step at a time: a restricted expression language such as CEL or a regular expression before a general-purpose language. When a declarative file starts growing conditionals, loops or templating by convention, stop and choose a language on purpose, restricted or general, instead of letting the format turn into one. Logic that really is a program belongs in code.
- **Source:** Tim Berners-Lee & Noah Mendelsohn (eds.), *The Rule of Least Power* (W3C TAG Finding, 23 February 2006) — the principle, the range of languages, the weather example and the quotes; adapted from the Principle of Least Power in Berners-Lee's *Axioms of Web Architecture* (1998). Brendan Burns, Brian Grant, David Oppenheimer, Eric Brewer & John Wilkes, *Borg, Omega, and Kubernetes* (ACM Queue 14(1), 2016) — the counter-force. — [source ↗](https://www.w3.org/2001/tag/doc/leastPower.html)
- **See also:** [KISS Principle](#kiss-principle) · [Principle of Least Privilege](#principle-of-least-privilege) · [Wheel of Reincarnation](#wheel-of-reincarnation)

### Wheel of Reincarnation

`§ 119` · Systems

- **Concept:** Hardware added to take one job off the main processor gains features one cheap step at a time until it is a general-purpose computer itself; then it either gets a helper of its own or is folded back into the main processor, and the cycle starts again.
- **Keep in mind:** Count each cheap extra on an offload unit as a step toward a second computer
- **Mechanism:** In mid-1967 Myer and Sutherland set out to specify a research display for an SDS-940 time-shared computer, and their paper walks through the cycle one step at a time. The simplest displays, such as the DEC Type 30 on the PDP-1, plot points from the computer's own registers, which ties the processor up generating the picture. "For just a little more money one can buy a data channel for the display," and the processor is free. Then a jump command lets the channel refresh the picture by itself; a subroutine feature draws repeated circuit symbols; a pushdown stack, conditional branches that react to light-pen hits and button pushes, and addressable load and store follow, and finally an interrupt system, since "considering what one has spent so far, that should not cost much to add." Each step solves a real problem, and almost every one is bought for "just a little more money." Then: "We have built up the display channel until it is itself a general purpose processor with a display." "In short, we have come exactly once around the wheel of reincarnation." The second turn starts the same way: much of the new processor's power is idle, tying it up to refresh a static picture seems wasteful, so one adds a channel to it. "The display processor starts simple and grows until it has become a full computer. Then it gives birth to a second processor which in turn begins to grow." The authors admit "It was not until we had traveled around the wheel several times that we realized what was happening." Following a view of Daniel Bobrow's, they left their display processor deliberately limited, with no addressable store command, and settled on a rule: "General computing power, whatever its purpose, should come from the central resources of the system. If these resources should prove inadequate, then it is the system, not the display, that needs more computing power." The Jargon File's entry adds the way back: someone "notices that it is inefficient to support two asymmetrical processors in the architecture and folds the function back into the main CPU, at which point the cycle begins again." The wheel kept turning after them: in 2014 the authors of GPUfs, a file system for code running on GPUs, wrote that their work "marks yet another turn of the “wheel of reincarnation”".
- **Counter:** **Domain-Specific Architectures** — Myer and Sutherland's way out assumes the central system can be given more power whenever it falls short, and that is no longer a safe bet; with the end of Dennard scaling and Moore's Law, Hennessy and Patterson judge it "highly unlikely, in our view, that processor architects and designers can sustain significant rates of performance improvements in general-purpose processors"; Google's TPU paper opens with "Many architects believe that major improvements in cost-energy-performance must now come from domain-specific hardware" and reports inference about 15 to 30 times faster than contemporary CPUs and GPUs (CACM, 2019; ISCA, 2017).
- **Guideline:** Before adding a feature to an offload device, a sidecar or a gateway, ask whether it adds control flow of its own: branches, subroutines, scripting, a scheduler. If it does, decide on purpose instead of drifting: keep the unit narrow and fixed in function, or move the work back to the general-purpose pool and give that pool more capacity. When measurements show the general-purpose path cannot meet the target at an acceptable cost, build the dedicated unit, and keep it minimal.
- **In practice:** In 2003 Jeffrey Mogul of HP Labs examined why "Network interface implementors have repeatedly attempted to offload TCP processing from the host CPU" with little success. A transport protocol makes a NIC far more complex, complexity lengthens time to market, and because Moore's Law rapidly speeds up general-purpose CPUs, "complex special-purpose NIC chips can fall behind CPU performance"; Mike O'Dell, quoted in the paper, observed that the protocol for talking to the front-end processor "was just as complex (often more so, in fact) as the protocol being `offloaded'." Mogul argued that offload was justified for RDMA NICs, but warned that the temptation to route ordinary TCP connections through them "must be resisted, because it will lead to over-complex RNICs, interfaces, and host OS modifications." [account ↗](https://www.usenix.org/legacy/events/hotos03/tech/full_papers/mogul/mogul.pdf)
- **Source:** T. H. Myer & I. E. Sutherland, *On the Design of Display Processors* (Communications of the ACM 11(6), 1968) — the wheel, the step-by-step cycle, the quotes and the rule that let them escape. Mark Silberstein, Bryan Ford & Emmett Witchel, *GPUfs: The Case for Operating System Services on GPUs* (Communications of the ACM 57(12), 2014) — "yet another turn". *wheel of reincarnation*, The Jargon File — the fold back into the main CPU. The counter-force is from John L. Hennessy & David A. Patterson, *A New Golden Age for Computer Architecture* (Communications of the ACM 62(2), 2019), and Norman P. Jouppi et al., *In-Datacenter Performance Analysis of a Tensor Processing Unit* (ISCA, 2017). Jeffrey C. Mogul, *TCP offload is a dumb idea whose time has come* (HotOS IX, 2003) — the example; Mogul does not use the term. Applying the wheel to sidecars and gateways is this entry's reading. — [source ↗](https://doi.org/10.1145/363347.363368)
- **See also:** [End-to-End Arguments](#end-to-end-arguments) · [Rule of Least Power](#rule-of-least-power) · [Moore's Law](#moores-law)

### Zero-One-Infinity Rule

`§ 120` · Maintainability

- **Concept:** A cap on how many of something a design allows, set at some number above one with no reason behind it, is a special case users have to memorise and that a real need will eventually hit.
- **Keep in mind:** Once you allow more than one, allow any number unless something real limits it
- **Mechanism:** Bruce MacLennan, writing to Marc Brooker about his post, says he formulated the principle in the early 1970s, when he was "working on programming language design and annoyed by all the arbitrary numbers that appeared in some of the languages of the day," and meant it "as a design principle for programming languages, and similar things, in order to keep them cognitively manageable." Brooker quotes him as "The only reasonable numbers are zero, one and infinity." The Jargon File gives the reasoning: there are often good reasons to allow one of something instead of none, but "if one decides to go further and allow N (for N > 1), then why not N+1? And if N+1, then why not N+2, and so on? Once above 1, there's no excuse not to allow any N; hence, infinity." Its examples are windows in a window system and letters in an OS's filenames, where the limit should be "address space and memory permitting." A cap like that cannot be worked out from anything, so users have to remember it and the code has to check it, and it stays put while needs grow. The target is arbitrary numbers, not numbers, as MacLennan told Brooker: "I certainly have no argument against estimates, limits, or numbers in general! As you said, the problem is with arbitrary numbers." MacLennan took the name from George Gamow's book *One Two Three... Infinity*. The rule is also credited, as folklore, to the Dutch computer pioneer Willem van der Poel; that attribution rests on a c2 wiki contributor's report that van der Poel confirmed it to him.
- **Counter:** **Put a Limit on Everything** — a limit nobody wrote down is still there, only untested; Marc Brooker warns that the rule's value "is lost when the word arbitrary is forgotten" and that the question to ask of each number is "where did this number come from?", not "why not infinity?"; SQLite "was originally designed with a policy of avoiding arbitrary limits," but "Because the upper bounds were not well defined, they were not tested, and bugs were often found when pushing SQLite to extremes," so since about 2008 it has defined limits and tests them; TigerBeetle's style guide asks engineers to "Put a limit on everything because, in reality, this is what we expect—everything has a limit" (brooker.co.za, 2015; SQLite, *Limits In SQLite*; TigerBeetle, *TIGER_STYLE.md*).
- **Guideline:** For every count limit in a language, schema, config format or API, write down where the number came from. If nobody can say, make it zero, one or unbounded. If it comes from a real resource such as memory, latency or a downstream system's capacity, keep it, name it, document it, test what happens at and just past it, and alarm before production gets close. In safety-critical code, or where input is untrusted, choose an explicit, tested bound over "unbounded".
- **In practice:** In the Windows API, "the maximum length for a path is MAX_PATH, which is defined as 260 characters," and Microsoft's documentation warns that "you may hit this limitation if you are cloning a git repo that has long file names into a folder that itself has a long name." Many functions in their Unicode versions accept paths of about 32,767 characters with the `\\?\` prefix, but the prefix cannot be used with a relative path, so relative paths "are always limited to a total of MAX_PATH characters." Windows 10 version 1607 removed the limit "from many common Win32 file and directory functions," but not by default: a machine-wide registry value has to be set and each application has to declare in its manifest that it is long-path aware, because the setting "will only affect applications that have been modified to take advantage of the new feature." [account ↗](https://learn.microsoft.com/en-us/windows/win32/fileio/maximum-file-path-limitation)
- **Source:** Bruce MacLennan, *Principles of Programming Language Design* (course page, University of Tennessee, 1998), adapted from his *Principles of Programming Languages: Design, Evaluation, and Implementation* (3rd ed., Oxford University Press, 1999; 1st ed. 1983) — the principle. Marc Brooker, *The Zero, One, Infinity Disease* (brooker.co.za, 2015) — the wording "The only reasonable numbers are zero, one and infinity." and MacLennan's own account of its origin (sent to Brooker), and the counter's question. *Zero-One-Infinity Rule*, The Jargon File — the N+1 reasoning and the examples. The attribution to Willem van der Poel is folklore, from the c2 wiki page *WillemLouisVanDerPoel*. The counter-force is from SQLite, *Limits In SQLite* (sqlite.org), and TigerBeetle, *TIGER_STYLE.md* (GitHub). Microsoft, *Maximum Path Length Limitation* (Microsoft Learn) — the example. — [source ↗](https://web.eecs.utk.edu/~bmaclenn/Classes/365/principles.html)
- **See also:** [Miller's Law](#millers-law) · [Principle of Least Astonishment](#principle-of-least-astonishment) · [Constant Work](#constant-work)

### Heisenbug Hypothesis

`§ 121` · Distributed Systems

- **Concept:** Software that has been tested and has run in production for a while fails, by Jim Gray's conjecture, mostly on rare conditions of timing, load or hardware, so a retry from a clean state often succeeds; the bugs that fail every time are the ones redundancy cannot hide.
- **Keep in mind:** Let a retry absorb the transient failure, and fix whatever fails twice
- **Mechanism:** Jim Gray analysed the failures reported to Tandem over seven months, from more than 2,000 fault-tolerant systems and over 1,300 system years, and found software behind about a quarter of the outages. He guessed that one bug per thousand lines survives design reviews, quality assurance and beta testing, so the system held several thousand bugs, yet they caused very few failures. His explanation: "I conjecture that there is a similar phenomenon in software -- most production software faults are soft. If the program state is reinitialized and the failed operation retried, the operation will usually not fail the second time." Structured design, testing and months or years of production remove most of the hard bugs, the ones that always fail on retry; what is left are rare cases tied to strange hardware conditions, limit conditions such as running out of storage or a counter overflowing, and race conditions. He was open that the evidence was thin. A poll "yields nothing quantitative"; his one experiment, on the spooler error logs of several dozen systems, found that "one out of 132 software faults was a Bohrbug, the remainders were Heisenbugs", and a study of IBM's MVS/XA found that its recovery routines kept the system running after 76% of the software faults they covered. The design he drew from it makes each process fail-fast, checking its inputs, intermediate results and outputs and stopping at the first error, and pairs it with a backup that takes over and retries, with transactions undoing whatever the failed attempt left half done. The same reasoning marks the limit. Lockstep pairs, which run one instruction stream on two processors, give "no tolerance of Heisenbugs": "Both streams will execute any programming bug in lockstep and will fail in exactly the same way." Gray did not present the idea as new: he calls it "well known to systems programmers". AWS restates it for cloud systems: "most failures in production are transient and when the operation is retried, it is unlikely to fail again," and software should not aim to tolerate Bohrbugs, since "no level of redundancy will ever achieve a correct outcome."
- **Counter:** **Make Every Failure Reproducible** — a retry that succeeds also hides the bug it ran into; FoundationDB runs its real code in a deterministic simulation with injected faults, where "determinism guarantees that every bug found this way can be reproduced, diagnosed, and fixed", and its authors found that restarts had been quietly healing latent bugs in one component until it became a long-running process and the bugs surfaced in tests (SIGMOD, 2021).
- **Guideline:** For cheap operations, retry at one layer only, with capped exponential backoff and jitter, and from a clean state: a fresh process, an aborted transaction, an idempotent request. When the failure is a timeout or an overload, a retry adds load to whatever is already struggling: give retries a budget, so they cannot keep a dependency down after the cause has passed. Log and count every failure a retry absorbed, and treat a rising count as a bug to find, not as noise. A failure that repeats on a clean retry or on the backup, with no overload behind it, is a Bohrbug: send it to be fixed, and do not count identical replicas running the same code as protection against it. Where a hidden bug can quietly corrupt data, as in a database, spend the effort on making failures reproducible rather than on retrying past them. Where a component cannot be restarted in time, as in flight control, do not let an unexpected error stop it; have it keep sending its best estimate.
- **In practice:** On 4 June 1996 the first Ariane 5 broke up about 40 seconds after its flight sequence began. Its two inertial reference systems ran identical hardware and software, one active and one on hot standby; the backup stopped first, and "Approx. 0.05 seconds later the active inertial reference system, identical to the back-up system in hardware and software, failed for the same reason": an unprotected conversion from a 64-bit floating-point value to a 16-bit signed integer that overflowed. The inquiry board traced the design to "the bias towards the mitigation of random failure": the specification stopped the processor on any exception, the handling meant for "a random hardware failure which can quite rationally be handled by a backup system." The board also faulted the stop itself: "It was the decision to cease the processor operation which finally proved fatal. Restart is not feasible since attitude is too difficult to re-calculate after a processor shutdown." [account ↗](https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf)
- **Source:** Jim Gray, *Why Do Computers Stop and What Can Be Done About It?* (Tandem Technical Report 85.7, 1985) — the Tandem failure statistics, the conjecture that "most production software faults are soft", the spooler log with one Bohrbug in 132 software faults, fail-fast modules, process pairs and the limit of lockstep pairs. Amazon Web Services, *Availability and Beyond: Understanding and Improving the Resilience of Distributed Systems on AWS* (AWS whitepaper, 2021) — "most failures in production are transient" and "no level of redundancy will ever achieve a correct outcome" for Bohrbugs. Marc Brooker, *Timeouts, retries, and backoff with jitter* (Amazon Builders' Library, 2019) — retries that multiply across layers, and retrying "at a single point in the stack". The counter-force is from Jingyu Zhou et al., *FoundationDB: A Distributed Unbundled Transactional Key Value Store* (SIGMOD, 2021). The example is from *Ariane 5 Flight 501 Failure: Report by the Inquiry Board* (ESA, 1996). — [source ↗](https://jimgray.azurewebsites.net/papers/TandemTR85.7_WhyDoComputersStop.pdf)
- **See also:** [Avoid Fallback](#avoid-fallback) · [Static Stability](#static-stability) · [Chaos Engineering](#chaos-engineering) · [Swiss Cheese Model](#swiss-cheese-model) · [Synchronization of Periodic Messages](#synchronization-of-periodic-messages) · [Metastable Failures](#metastable-failures)

### Synchronization of Periodic Messages

`§ 122` · Distributed Systems

- **Concept:** Periodic work on separate machines (timers, polls, routing updates, retries, scheduled jobs) does not stay spread out on its own; weak coupling and shared triggers pull it into step, and the switch from smooth to spiky load is abrupt.
- **Keep in mind:** Assume independent timers will line up unless something keeps them apart
- **Mechanism:** Sally Floyd and Van Jacobson argued that "the architect's intuition that independent sources give rise to uncorrelated aggregate traffic is simply wrong". In 1988 they watched DECnet routers on an Ethernet at Lawrence Berkeley Laboratory, each sending a routing message every 120 seconds: "Within hours after bringing up the routers on the network after a failure, the routing messages from the various routers were completely synchronized." Their model shows how. A router resets its timer only after it has sent its own update and processed any that arrived meanwhile, so two routers whose timers fire close together finish together and reset together. The pair now has a longer period than a lone router, so it drifts into the others and absorbs them, and the larger the cluster, the faster it moves. Random variation in timing breaks clusters up as well as forming them, and which wins depends on a threshold: "the transition from unsynchronized to synchronized traffic is not one of gradual degradation but is instead a very abrupt 'phase transition': in general, the addition of a single router will convert a completely unsynchronized traffic stream into a completely synchronized one." A system that behaves at small scale therefore says little about the larger one. Routing is only one path. Processes also line up by following the same external clock, as DECnet traffic peaked on the hour and half-hour, or by waiting on the same busy or recovering server: in an early version of the Sprite operating system, clients' synchronized timeouts after a file server failure "resulted in a substantial delay in the recovery procedure." Patching each case does not help, because "changing a deterministic protocol to correct one instance of synchronization is likely to make another appear." The remedy is randomness, more than intuition suggests: drawing each interval uniformly from half to one and a half times the period is their simple way to avoid it. Marc Brooker reports the same at Amazon, where, when a client has many servers on the same schedule, they can "line up and trigger their requests at the same time", in the first few seconds of a minute or, for daily jobs, after midnight, and the practice there is to consider "adding some jitter to all timers, periodic jobs, and other delayed work."
- **Counter:** **Timer Coalescing** — when the cost is waking up rather than peak load, lining work up is the goal; Apple asks apps to give each timer a tolerance so the system can shift timers "so that multiple apps' timers can be executed at the same time", which "dramatically increases the amount of time that the processor spends idling" (Energy Efficiency Guide for Mac Apps).
- **Guideline:** Put jitter on every periodic timer, poll, retry, cache expiry and reconnect: draw each interval from a range around the period rather than using a fixed value. Do not schedule fleet-wide work at round clock times or in an operating system's default window, and spread start times by host, deriving each host's offset from a stable value such as its ID so that a recurring spike can be traced. After a mass restart or an outage, expect clients to come back in step and stagger them. Jitter inside one shared window spreads load, not risk: give work that can break hosts, such as OS updates and restarts, a different window per region or cell. Where the shared resource gains from batching, as when waking the CPU of a battery-powered device, line timers up on purpose instead.
- **In practice:** On March 8, 2023, at 06:00 UTC, an automatic security update to systemd restarted systemd-networkd on Datadog's VMs, which deleted the routes the container network depended on and took tens of thousands of nodes offline within the hour. The update came through a legacy channel in the base OS image, whose time was set by default to a window between 06:00 and 07:00 UTC, so "it affected multiple regions at the exact same time, even though the regions have no direct network connection or coupling between them." Datadog called it "this very indirect coupling of behavior between regions", and at providers that replaced the failed nodes, tens of thousands of replacements at once "created a thundering herd" that tested regional rate limits. [account ↗](https://www.datadoghq.com/blog/2023-03-08-multiregion-infrastructure-connectivity-issue/)
- **Source:** Sally Floyd & Van Jacobson, *The Synchronization of Periodic Routing Messages* (IEEE/ACM Transactions on Networking, April 1994; expanded from their SIGCOMM 1993 paper) — the DECnet observation, the Periodic Messages model, the abrupt phase transition, the external-clock and Sprite cases, and randomizing the timer over [0.5Tp, 1.5Tp]. Marc Brooker, *Timeouts, retries, and backoff with jitter* (Amazon Builders' Library, 2019) — clients lining up at the start of a minute or after midnight, and jitter on all timers and periodic jobs, chosen consistently per host. The counter-force is from Apple, *Energy Efficiency Guide for Mac Apps*, "Minimize Timer Usage" (Apple Developer Documentation Archive, last revised 2018). — [source ↗](https://ee.lbl.gov/papers/sync_94.pdf)
- **See also:** [Constant Work](#constant-work) · [Kingman's Formula](#kingmans-formula) · [The Tail at Scale](#the-tail-at-scale) · [Heisenbug Hypothesis](#heisenbug-hypothesis) · [Metastable Failures](#metastable-failures)

### No Silver Bullet

`§ 123` · Estimation

- **Concept:** The hard part of software is working out the concepts it embodies, not writing them down, so no single tool or method that only eases the writing can give a tenfold gain on its own within a decade.
- **Keep in mind:** Treat a promise of tenfold as a claim to measure, and bank on steady gains
- **Mechanism:** Following Aristotle, Brooks divided the difficulties of software into essence, "the difficulties inherent in the nature of the software", and accidents, "those difficulties which today attend its production but which are not inherent." The essence is "a construct of interlocking concepts", and "I believe the hard part of building software to be the specification, design, and testing of this conceptual construct, not the labor of representing it and testing the fidelity of the representation." Four properties keep it hard: complexity (no two parts are alike, so complexity grows much faster than size), conformity to arbitrary interfaces "designed by different people, rather than by God", changeability under constant pressure from users, laws and new machines, and invisibility, since software has no ready geometric representation the way land has maps. The big past gains (high-level languages, time-sharing, unified environments such as Unix) each removed an accidental difficulty, and the hopes of 1986 (Ada, object-oriented programming, AI, expert systems, automatic and graphical programming, verification, better tools and workstations) attacked the accidents that were left. Arithmetic caps them: "Unless it is more than 9/10 of all effort, shrinking all the accidental activities to zero time will not give an order of magnitude improvement." Of AI he wrote, "The hard thing about building software is deciding what one wants to say, not saying it." Brooks was not a pessimist: many innovations, pursued with discipline, "should indeed yield an order-of-magnitude improvement. There is no royal road, but there is a road." He pointed it at the essence: buy instead of build, refine requirements with rapid prototypes, grow systems incrementally, and develop great designers.
- **Counter:** **Bet on the More Powerful Tool** — a tool far more powerful than the ones you know can look like mere novelty from where you stand ("What he sees are merely weird languages"); Paul Graham's bet was that writing Viaweb in Lisp would let them "get features done faster than our competitors, and also to do things in our software that they couldn't do", and he warns that "In a startup, if you bet on the wrong technology, your competitors will crush you" (Beating the Averages, 2001).
- **Guideline:** When a language, framework, methodology or AI coding tool promises a step change, write down what share of the team's time it actually removes and cap the expected gain by that share: halving the time spent typing code that takes a fifth of the effort saves a tenth. Try it on real work and measure before reorganizing around it. Put the steady effort where Brooks put it: buy what already exists, show users working prototypes early, grow the system in small running increments, and develop the people who design well. When a far more expressive tool would let a small team building something new do what its competitors cannot, waiting for proof can cost more than a wrong bet; there, commit early.
- **In practice:** In the summer of 2024 Google ran a randomized controlled trial in which 96 of its full-time engineers did a complex, enterprise-grade C++ task, about half of them with three in-house AI coding features (code completion, smart paste and natural language to code). The AI group took 96 minutes on average against 114 without, a significant difference; controlling for other factors, the authors' best estimate was about 21% faster, but the confidence interval was wide enough that the controlled estimate lost its significance. They note that they were evaluating their own team's tools, and caution that the effect may not carry over to other tools or over time. [account ↗](https://arxiv.org/abs/2410.12944)
- **Source:** Frederick P. Brooks, Jr., *No Silver Bullet: Essence and Accidents of Software Engineering* (Technical Report TR86-020, University of North Carolina at Chapel Hill, 1986; also in *Information Processing 86* and *IEEE Computer*, 1987) — the essence/accident split, the four essential properties, the 9/10 arithmetic and the quotes. The counter-force is from Paul Graham, *Beating the Averages* (paulgraham.com, April 2001). Elise Paradis et al., *How much does AI impact development speed? An enterprise-based randomized controlled trial* (arXiv, 2024) — the example. — [source ↗](https://www.cs.unc.edu/techreports/86-020.pdf)
- **See also:** [Amdahl's Law](#amdahls-law) · [Amara's Law](#amaras-law) · [Tesler's Law](#teslers-law) · [Wicked Problems](#wicked-problems) · [Gall's Law](#galls-law)

### Dogfooding

`§ 124` · Operations

- **Concept:** People who build a product but do not use it every day never run into the defects and friction that daily use turns up, so their customers find them first.
- **Keep in mind:** Let your own release hurt you before it hurts a customer
- **Mechanism:** In 1978 Donald Knuth typeset Volume 2 of *The Art of Computer Programming* himself with the first version of TeX. "Between 13 May and 22 June I processed about 250 pages, and added 69 new entries to the log. Those 69 entries included 29 'bugs' and 40 'enhancements'"; he thought of improvements "at a regular rate of about one enhancement for every six pages typed." He could not have delegated that typing to anyone else: "I had to put myself in the rôle of a regular user; there is no substitute for such experience, when a new system is being designed." Real use runs paths and combinations that no test author thought to write down, and it puts each defect in front of someone who can fix it the same day. One person's use runs dry, though. Knuth found the final 200 pages "just drudgework, not really inspirational to me in any way as far as TEX was concerned", and once others had copies, "New users find new bugs": they "made different kinds of mistakes than I had anticipated". Microsoft calls the practice self-hosting: "employees working on Windows run the latest internal versions on their machines to ensure they are living with Windows", and the "aggressive" part refers to "the tenacious push to make sure local teams run their own builds and pursue any issues found." By Paul Maritz's account on a 2025 podcast, as GeekWire relays it, the phrase took hold at Microsoft in the 1980s: he was leading LAN Manager, a product with no customers, and emailed his team that if they didn't have users, they'd need to become their own: they were going to have to eat their own dog food.
- **Counter:** **You Are Not the User** — the people who build a product usually differ from the people it is for in background, mental models and goals, and everyone tends to assume others would choose as they do (the false-consensus effect, first defined by Ross, Greene and House in 1977); when the users are not like the team, Budiu's answer is to test "With real users (not your colleagues)", and GitLab's handbook warns that understanding customers through "our own usage and dogfooding" only "gets you so far and we can be wrong" (Raluca Budiu, NN/g, 2017; GitLab Handbook, Product Principles).
- **Guideline:** Run tomorrow's build on the team's own machines, and put each release candidate on internal systems that matter before any customer gets it; pick internal workloads that differ from one another. Triage what internal users report on the same terms as customer reports, with a short path to the owning team. Do not count it as user research: where your users differ from you in skill, setup or goals, watch real users too, because insiders know the workarounds and run unusual configurations. When internal use stops turning things up, widen who uses it rather than using it harder.
- **In practice:** Before releasing MongoDB 8.0, MongoDB upgraded its own production clusters to the release candidates. When the cluster behind the background jobs of its CI system was upgraded, every node that won the election to be the next primary crashed: a malformed TTL index with two irregularities sent the release candidate down a path that ended in a segfault, and the fix went into the next release candidate. On the main cluster, monitoring showed roughly a 5x jump in index keys and documents scanned, traced to a bug in the new index-pruning feature, which was listed as a known issue for 8.0 and disabled in Atlas. [account ↗](https://www.mongodb.com/company/blog/engineering/mongodb-8-0-eating-our-own-dog-food)
- **Source:** Donald E. Knuth, *The Errors of TeX* (Software—Practice and Experience 19(7), 1989), sections "Early typesetting experience" (the Volume 2 log, "one enhancement for every six pages typed", "there is no substitute for such experience") and "Phases 2 and 3: Users" (the drudgework and "different kinds of mistakes"); "New users find new bugs" is from the paper's overview of its phases; Microsoft, "Windows 10 Quality approach for a complex ecosystem" (Windows Experience Blog, 13 November 2018) — the definition of "self-host". Knuth does not use the word dogfooding; this entry cites his log as a documented case of the practice. The origin of the word is told by Todd Bishop, "'Eat your own dog food': How Microsoft popularized one of the yuckiest terms in tech history" (GeekWire, 28 July 2025), from Maritz's account on TiE Seattle's *From Startup to Exit* podcast; the email itself is not public, and its usual date, 1988, comes from *Inside Out: Microsoft—In Our Own Words* (2000), which we have not seen. The counter-force is from Raluca Budiu, "You Are Not the User: The False-Consensus Effect" (Nielsen Norman Group, 2017), which cites Lee Ross, David Greene & Pamela House, "The 'False Consensus Effect': An Egocentric Bias in Social Perception and Attribution Processes" (Journal of Experimental Social Psychology 13, 1977), and GitLab, "Product Principles" (The GitLab Handbook) — "We are not our only customer". Jonathan Brill, "MongoDB 8.0: Eating Our Own Dog Food" (MongoDB engineering blog, March 2025) — the example. — [source ↗](https://doi.org/10.1002/spe.4380190702)
- **See also:** [You Build It, You Run It](#you-build-it-you-run-it) · [Genchi Genbutsu (Go and See)](#genchi-genbutsu-go-and-see) · [Curse of Knowledge](#curse-of-knowledge) · [Pesticide Paradox](#pesticide-paradox)

### Bad Fix Injection

`§ 125` · Maintainability

- **Concept:** A fix is made from where the failure shows, often by someone who does not know the code, so a sizeable share of fixes leave the bug partly in place or bring in a new one.
- **Keep in mind:** Review a fix as a new change, not as the end of a bug
- **Mechanism:** Brooks put it in *The Mythical Man-Month*: "The fundamental problem with program maintenance is that fixing a defect has a substantial (20-50 percent) chance of introducing another. So the whole process is two steps forward and one step back." He gave two reasons. A subtle defect shows itself as a local failure but "often has system-wide ramifications, usually nonobvious", so a minimum-effort fix "will repair the local and obvious", and unless the structure is pure or the documentation very fine, the far-reaching effects are overlooked; and the repairer "is usually not the man who wrote the code". Brooks gives no study for his range; later measurements, which count somewhat different things, come out within it or somewhat below it, but in the same order. In the 5ESS switching system, Purushothaman and Perry counted a later bug fix to the same lines as a sign that the earlier change was wrong; of the later changes to lines that an earlier fix had touched, about 40% were again fixes, which they summarized as "Nearly 40 percent of changes that were made to fix defects introduced one or more other defects in the software." Yin and colleagues examined 970 fixes to post-release bugs in Linux, FreeBSD, OpenSolaris and a commercial OS and found "at least 14.8%∼24.4%" incorrect, either bringing in a new problem or not fixing the original one completely; 43% of those caused crashes, hangs, data corruption or security problems. Fixes to concurrency bugs were the worst, 39% incorrect, as when a lock added to stop a data race introduced a deadlock. Those who made incorrect fixes knew the code less well: "27% of the incorrect fixes are made by developers who have never touched the source code files associated with the fix", while in most cases the developers who knew it best were still on the project.
- **Counter:** **Fix Bugs Before Writing New Code** — the longer a known bug waits, the more its fix costs and the less its fixer remembers, until it is someone else's code; Spolsky tells how Microsoft, after the first Word for Windows, adopted a "zero defects methodology" in which "the highest priority is to eliminate bugs before writing any new code", so a team that puts off fixes because fixes are risky can end up making costlier ones later, on code it no longer remembers (Spolsky, The Joel Test, 2000).
- **Guideline:** Treat every fix as a change in its own right: write a test that reproduces the bug before fixing it, then look past the symptom for the other callers and paths the same cause reaches. Give the fix, or at least its review, to someone who has worked in that code; when nobody has, say so in the review and test harder. Give fixes to concurrency and locking the closest look. Late in a release, accept only fixes whose bug is worse than the risk of a new one, and when the same lines keep getting fixed, redesign that part instead of patching it again. Otherwise fix bugs while they are fresh, by whoever wrote the code; a deferred fix is made later with less knowledge.
- **In practice:** Apache's Log4j security page lists CVE-2021-44228, which let an attacker who controls log messages execute code loaded from LDAP servers, as fixed in 2.15.0. A second advisory, CVE-2021-45046 (CVSS 9.0, critical), says "the fix to address CVE-2021-44228 in Log4j 2.15.0 was incomplete in certain non-default configurations": with a Thread Context Lookup in the pattern layout, attackers who control the Thread Context Map could still plant a JNDI lookup, resulting in an information leak and remote code execution in some environments, and it took 2.16.0 to close. The same page records it again in a later advisory, CVE-2026-34477: the fix for CVE-2025-68161 covered TLS hostname verification only when enabled through a system property, not through the verifyHostName attribute. [account ↗](https://logging.apache.org/security.html#CVE-2021-45046)
- **Source:** Fred Brooks, *The Mythical Man-Month* (Addison-Wesley, 1975), ch. 11, "Plan to Throw One Away", section "Two Steps Forward and One Step Back" — the 20–50 percent estimate, given without a cited study, and the two reasons. Zuoning Yin, Ding Yuan, Yuanyuan Zhou, Shankar Pasupathy & Lakshmi Bairavasundaram, *How Do Fixes Become Bugs?* (ESEC/FSE 2011) — the incorrect-fix rates, the concurrency figures and the 27%. Ranjith Purushothaman & Dewayne E. Perry, *Toward Understanding the Rhetoric of Small Source Code Changes* (IEEE Transactions on Software Engineering 31(6), 2005) — the 5ESS figure. "Bad fix" is Capers Jones's term for "secondary defects accidentally included in defect repairs" (*Software Defect Removal Efficiency*). The counter-force is from Joel Spolsky, *The Joel Test: 12 Steps to Better Code* (Joel on Software, 2000), step 5. — [source ↗](https://doi.org/10.1145/2025113.2025121)
- **See also:** [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution) · [Programming as Theory Building](#programming-as-theory-building) · [Chesterton's Fence](#chestertons-fence) · [Small Changes](#small-changes) · [Infant Mortality of Change](#infant-mortality-of-change)

### Mum Effect

`§ 126` · Organization

- **Concept:** People who know a project is in trouble tend to leave it out of their status reports, so the bad news reaches the people who could change course late or not at all.
- **Keep in mind:** Read every status report as rosier than what its writer knows
- **Mechanism:** Smith, Keil and Depledge brought the "mum effect", "individuals being reluctant to transmit unpleasant messages", from social psychology to software projects. Their opening case is CONFIRM, a reservation system that Marriott, Hilton and Budget Rent-a-Car set out to build in a joint venture with AMRIS: in April 1992 the AMRIS chairperson wrote to the partners that the individuals responsible for managing it "have apparently deliberately concealed a number of important technical and performance problems", and in July 1992, "after spending 3.5 years and $125 million", it was cancelled. Software is especially prone because "its intangible nature makes it difficult to estimate the proportion of work that has been completed": someone who suspects trouble "may not be completely sure", and that doubt lowers the willingness to report. So the benefit of speaking up is uncertain, while the cost falls on the person who speaks. Someone who will be held accountable for the bad news tends to postpone it or downplay it "in the hope that the problem can be resolved before its seriousness is discovered", and in one of Keil and colleagues' studies people were less likely to report a problem when they were responsible for it or believed there was still time to correct it. Power adds to it: one survey of project managers found indications that "the higher the power distance between the reporter and the report recipient, the greater the level of misreporting", and project managers said they would be less truthful about a project that was the "brainchild of someone in senior management". Asked how often project managers bias their reports, 56 experienced software project managers put it at about 60% of the time, with optimistic bias more than twice as likely as pessimistic; the reason they cited most often for optimistic bias was reluctance to transmit bad news. Two common responses make it worse. "By consistently overreacting to yellow or red reports with micromanagement, the executive may create or reinforce an environment for optimistic bias", and in state government projects Keil and colleagues found several cases in which an audit team set off a cycle of distrust and the audited units misreported more: "When trust is low, adding aggressive auditing procedures may actually result in more misreporting, not less."
- **Counter:** **Attention Is the Scarce Resource** — a reporting chain exists to condense; Simon wrote that "a wealth of information creates a poverty of attention", that attention "is particularly scarce at the tops of organizations", and that the crucial question for a system that feeds a decision maker is "how much information it will allow us to withhold from the attention of other parts of the system", so pulling raw status from every level up to the top can bury the one warning that mattered (Herbert A. Simon, "Designing Organizations for an Information-Rich World", 1969 typescript, published 1971).
- **Guideline:** Do not rely on a single line of reports from the project manager to the sponsor: get the status from more than one level and from someone outside that line, such as a project management office, and do this most for projects a powerful sponsor has championed. Tie status to things that can be checked (a working demo, tests passing in a real environment, a date met) rather than percent complete. Answer a yellow or red with help, not closer supervision, and credit whoever raised it early. Do not answer distrust by adding auditors alone. The extra views are samples for checking the summary, not a replacement for it; a small team whose decision maker works alongside the builders needs little of this.
- **In practice:** The UK National Audit Office's 2013 review of the Universal Credit programme found that the Department for Work and Pensions "did not have any adequate measures of progress", and that a supplier-led review in mid-2012 had reported "a culture of 'good news' reporting that limited open discussion of risks and stifled challenge." After a Major Projects Authority review in February 2013 raised serious concerns, the Major Projects Review Group recommended that the programme "be paused immediately", and in May 2013 the Department identified the need to write off £34 million of its new IT assets. The NAO concluded that the problems raised wider concerns about the Department's ability to deal with weak programme management, over-optimistic timescales, and "a lack of openness about progress." [account ↗](https://www.nao.org.uk/wp-content/uploads/2013/09/10132-001-Universal-credit.pdf)
- **Source:** H. Jeff Smith, Mark Keil & Gordon Depledge, *Keeping Mum as the Project Goes Under: Toward an Explanatory Model* (Journal of Management Information Systems 18(2), 2001) — the mum effect applied to software projects, the CONFIRM case (which they take from Effy Oz, "When Professional Standards Are Lax: The CONFIRM Failure and Its Lessons", Communications of the ACM 37(10), 1994) and the intangibility of progress; quoted from the authors' preprint linked on Mark Keil's site. Andrew P. Snow, Mark Keil & Linda Wallace, *The Effects of Optimistic and Pessimistic Biasing on Software Project Status Reporting* (Information & Management 44(2), 2007) — the survey of 56 project managers, the 60% and twice-as-likely figures, the reasons, and the warning about micromanagement. Mark Keil, H. Jeff Smith, Charalambos L. Iacovou & Ronald L. Thompson, "The Pitfalls of Project Status Reporting" (MIT Sloan Management Review 55(3), 2014) — responsibility and time to fix, power distance, the senior sponsor, and the audit team that made misreporting worse. The term comes from Sidney Rosen & Abraham Tesser, "On Reluctance to Communicate Undesirable Information: The MUM Effect" (Sociometry 33, 1970), cited here through these papers. The counter-force is from Herbert A. Simon, "Designing Organizations for an Information-Rich World" (typescript dated 1 September 1969, Carnegie Mellon University Libraries; published in Martin Greenberger (ed.), *Computers, Communications, and the Public Interest*, Johns Hopkins Press, 1971). National Audit Office, *Universal Credit: early progress* (HC 621, 5 September 2013), paras 14, 19, 2.2, 2.3, 3.23 and 23 — the example. — [source ↗](https://doi.org/10.1080/07421222.2001.11045677)
- **See also:** [Genchi Genbutsu (Go and See)](#genchi-genbutsu-go-and-see) · [Psychological Safety](#psychological-safety) · [Normalization of Deviance](#normalization-of-deviance) · [Sunk Cost Fallacy](#sunk-cost-fallacy) · [Andon (Stop the Line)](#andon-stop-the-line)

### Infant Mortality of Change

`§ 127` · Operations

- **Concept:** In complex equipment, failures cluster right after someone touches it (an overhaul, a part swap) rather than as it ages, and in software most outages are set off by a change (a deploy, a configuration push); so even work meant to prevent failure can make a system less reliable for a while.
- **Keep in mind:** Each touch resets a system to its riskiest age; touch it on evidence
- **Mechanism:** Airline maintenance long rested on "the intuitive belief that because mechanical parts wear out, the reliability of any equipment is directly related to operating age", so "the more frequently equipment was overhauled, the better protected it was against the likelihood of failure." When United Airlines plotted conditional-probability curves for its aircraft components, they fell into six patterns. Only the bathtub curve (curve A) has both an infant-mortality region, "the period immediately after manufacture or overhaul in which there is a relatively high probability of failure", and a wear-out region, and "just 4 percent of the items fell into this pattern"; "Some 89 percent of the items analyzed had no wearout zone." Nowlan and Heap report that the curve for a complex item usually shows some infant mortality, "often the probability of failure right after installation is fairly high", and no age at which wear-out begins. So unless one failure mode dominates, an age limit does little or nothing for a complex item, and "in many cases scheduled overhaul actually increases the overall failure rate by introducing a high infant-mortality rate in an otherwise stable system." The initial maintenance program for the Douglas DC-8, under traditional policies, scheduled overhaul for 339 items; the one for the DC-10, built with the newer MSG-2 method, assigned seven. Software points the same way, though its evidence counts what set each outage off, not the failure rate in the hours after a change. Google's SRE book says "SRE has found that roughly 70% of outages are due to changes in a live system", and in a sample of thousands of Google postmortems from 2010 to 2017 the top two outage triggers were binary pushes (37%) and configuration pushes (31%), against 5% for performance decay and 2% for hardware. A service nobody has touched for months has already shown many of its early failures; a deploy brings in code and settings that have not yet met real traffic.
- **Counter:** **If It Hurts, Do It More Often** — a change made rarely is made big and out of practice; Martin Fowler's soundbite "if it hurts, do it more often" rests on three reasons: most such tasks "become much more difficult as the amount to do increases", doing them often brings feedback sooner, and "we improve as we do it more often"; releasing is among the activities he lists, so a system left alone until there is a reason to touch it saves up the kind of change this law warns about, made larger and less practised (martinfowler.com, 2011).
- **Guideline:** Treat the hours after any change to a stable system (a deploy, a configuration push, a hardware swap, a restart for maintenance) as its riskiest period: roll it out in stages, watch it closely and keep a fast rollback ready. Put new or repaired units through a burn-in or a canary before they take full load, the way airline shops run an overhauled engine in a test cell before it goes back on a wing. Do not overhaul or restart a stable complex system on the calendar alone; change it when there is a reason, such as a fix, a feature someone needs or a measured sign of trouble. Changes that will come anyway, such as dependency and OS upgrades, are the exception: make them often and small rather than saving them up, so each one is easy to watch and to roll back. Where something measurably wears with age, such as a process that leaks memory, disks whose replacement rate climbs year by year or parts subject to fatigue, retire or restart it on a schedule.
- **In practice:** On October 4, 2021, during one of the routine maintenance jobs on Facebook's global backbone, a command issued to assess the availability of backbone capacity unintentionally took down all the connections in the backbone and disconnected its data centers globally; a bug in the audit tool meant to stop such commands kept it from stopping this one. With the backbone gone, Facebook's DNS servers withdrew their BGP advertisements, so the rest of the internet could no longer find its servers. With normal access down, engineers had to be sent onsite to the data centers to debug the issue and restart the systems. [account ↗](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/)
- **Source:** F. Stanley Nowlan & Howard F. Heap, *Reliability-Centered Maintenance* (United Airlines for the Office of the Assistant Secretary of Defense, report AD-A066579, 1978) — §2.8 "Age-Reliability Characteristics": the six patterns, "just 4 percent of the items fell into this pattern (curve A)" and "scheduled overhaul actually increases the overall failure rate by introducing a high infant-mortality rate in an otherwise stable system."; ch. 1 and §1.1: the old belief and the DC-8 and DC-10 programs; §5.3: the test-cell run. The entry's name is ours, built on Nowlan and Heap's phrase. Benjamin Treynor Sloss, "Introduction", in Beyer, Jones, Petoff & Murphy (eds.), *Site Reliability Engineering* (O'Reilly, 2016) — "SRE has found that roughly 70% of outages are due to changes in a live system."; Beyer, Murphy, Rensin, Kawahara & Thorne (eds.), *The Site Reliability Workbook* (O'Reilly, 2018), Appendix C, "Results of Postmortem Analysis" — the top outage triggers, 2010–2017. Yennun Huang, Chandra Kintala, Nick Kolettis & N. Dudley Fulton, *Software Rejuvenation: Analysis, Module and Applications* (25th International Symposium on Fault-Tolerant Computing, 1995) — software rejuvenation as "gracefully terminating an application and immediately restarting it at a clean internal state"; and Bianca Schroeder & Garth A. Gibson, *Disk failures in the real world: What does an MTTF of 1,000,000 hours mean to you?* (FAST, 2007) — the early onset of wear-out in disks; these two back the guideline's scheduled restarts and replacements for what measurably wears. The counter-force is from Martin Fowler, *FrequencyReducesDifficulty* (martinfowler.com, 28 July 2011). — [source ↗](https://archive.org/details/DTIC_ADA066579)
- **See also:** [Small Changes](#small-changes) · [Chaos Engineering](#chaos-engineering) · [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution) · [Test Oracle Problem](#test-oracle-problem) · [Bad Fix Injection](#bad-fix-injection)

### ELIZA Effect

`§ 128` · Interaction

- **Concept:** People read understanding into a program that only keeps a conversation going, and then credit it with knowledge and judgement it does not have.
- **Keep in mind:** Judge what a system understands by its conclusions, not its conversation
- **Mechanism:** Joseph Weizenbaum's ELIZA found keywords in what the user typed and reassembled the user's own words by script rules. Its best-known script imitated a Rogerian psychotherapist, a mode of conversation Weizenbaum chose because in a psychiatric interview one party "is free to assume the pose of knowing almost nothing of the real world." The rest came from the people typing. A user, Weizenbaum wrote, "further defends his impression (which even in real life may be illusory) by attributing to his conversational partner all sorts of background knowledge, insights and reasoning ability. But again, these are the speaker's contribution to the conversation." A reply that is hard to make sense of need not break the picture; it "may well result in an enhancement of the image of the partner", through further rationalisations that make more complicated readings of it seem reasonable, and only when those grow too massive and self-contradictory may the picture crumble. "Some subjects have been very hard to convince that ELIZA (with its present script) is not human." Weizenbaum drew the practical lesson himself: "Important decisions increasingly tend to be made in response to computer output," and ELIZA "shows, if nothing else, how easy it is to create and maintain the illusion of understanding, hence perhaps of judgment deserving of credibility. A certain danger lurks there." Automation bias is about leaning on an aid's output instead of checking it; this is earlier, in what people assume the system knows at all, and the more the exchange looks like talking to a person, the more they assume.
- **Counter:** **The Intentional Stance** — for a system too complex to predict from its design, ascribing beliefs and goals to it is often the only workable way to predict what it will do; Dennett argued that for the best chess-playing computers such prediction "works when no other sort of prediction of their behavior is manageable", that the choice "is pragmatic, and is not intrinsically right or wrong", and that one can take the design stance instead when acting as the system's redesigner (The Journal of Philosophy, 1971).
- **Guideline:** Before a chatbot or agent is trusted with a task, test it the way Weizenbaum said a teacher would: "The crucial test of understanding, as every teacher should know, is not the subject's ability to continue a conversation, but to draw valid conclusions from what he is being told." Check it on cases where you already know the right conclusion, and count a fluent explanation as no evidence. Design the interface to reveal misunderstanding, not to hide it: have it restate the request, show what it based the answer on, and say when it does not know. Do not add a human name, voice or persona to make a system seem more capable than its tested results. Saying an agent "wants" to make the tests pass is fine as a way to predict it; when those predictions fail, go to its design (prompt, tools, training data) instead.
- **In practice:** OpenAI's GPT-4o System Card (August 2024) reports that during early testing, including red teaming and internal user testing, users used language that might indicate forming connections with the model, such as "This is our last day together." The card says the risk of anthropomorphization may be heightened by GPT-4o's audio capabilities, and that generating content through a human-like, high-fidelity voice may exacerbate the problems hallucinations cause, "leading to increasingly miscalibrated trust." [account ↗](https://openai.com/index/gpt-4o-system-card/)
- **Source:** Joseph Weizenbaum, *ELIZA—A Computer Program For the Study of Natural Language Communication Between Man And Machine* (Communications of the ACM 9(1), 1966) — the program, the user's contribution to the conversation, the quotes and the test of understanding; the name "ELIZA effect" came later and is not in the paper. The counter-force is from Daniel C. Dennett, *Intentional Systems* (The Journal of Philosophy 68(4), 1971), p. 91. OpenAI, *GPT-4o System Card* (2024), section 5.1 "Anthropomorphization and Emotional Reliance" — the example. — [source ↗](https://doi.org/10.1145/365153.365168)
- **See also:** [Automation Bias](#automation-bias) · [Test Oracle Problem](#test-oracle-problem)

### Eternal September

`§ 129` · Organization

- **Concept:** When newcomers arrive faster than a community can teach them its norms, the norms stop being passed on and begin to fade.
- **Keep in mind:** Grow the people who teach the norms as fast as the people who need them
- **Mechanism:** In many online communities the norms are never written down. Kraut, Burke and Riedl note that such norms "are implicit and must be learned by observation", that newcomers "do not yet know the norms guiding behavior in the group", and that "Socialization processes in most online communities are informal and individualistic." So a newcomer learns from old-timers, one exchange at a time, and the community can absorb only as many newcomers as its old-timers have time to teach. Usenet saw the limit every autumn. In the Jargon File's account, the yearly drafts of new students "could be assimilated within a few months. But in September 1993, AOL users became able to post to Usenet, nearly overwhelming the old-timers' capacity to acculturate them." In January 1994 Dave Fischer summed it up: "September 1993 will go down in net.history as the September that never ended." The decline is not automatic. When Reddit added NoSleep to its default list in May 2014, its subscriber base doubled in less than a month and newcomers broke its norms in large numbers, yet the members Kiene, Monroy-Hernández and Hill interviewed credited its survival to consistent enforcement by its moderators, norm enforcement by ordinary members and tools that limited violations. Across ten Reddit communities given the same shock, Lin and colleagues found that their results "support a narrative that the communities remain high-quality and similar to their previous selves even post-growth", and that "Strong moderation also helps keep upvotes common and complaint levels low." What the cases point to is whether the capacity to pass the norms on grows with the inflow.
- **Counter:** **Don't Bite the Newcomers** — a community can need its newcomers more than it needs its current norms kept intact, so treat good-faith mistakes gently and let newcomers change the rules; Halfaker, Geiger, Morgan and Riedl found that "several changes the Wikipedia community made to manage quality and consistency in the face of a massive growth in participation have ironically crippled the very growth they were designed to manage": rejecting contributions, especially through algorithmic tools, drove away good-faith newcomers, and the rules calcified against changes proposed by newer editors (American Behavioral Scientist, 2013).
- **Guideline:** Watch the ratio of new arrivals (contributors, hires, users of a forum) to the people who actually answer them: reviewers, mentors, moderators. When it jumps, scale the teaching before you tighten the gate: put the norms where people act (the pull request template, the issue form, the first screen), give regular members a way to flag and fix what breaks them, assign mentors, and cap how much one newcomer can submit at once. Fix and accept a good-faith contribution that only needs reshaping rather than rejecting it. Reserve hard gates such as collaborator-only pull requests or invitation-only contribution for when the inflow is mostly not in good faith, and put a date on them to review once the surge passes. A trickle of newcomers that old-timers can welcome one by one does not need any of this.
- **In practice:** In February 2026 Ashley Wolf of GitHub wrote that open source is experiencing its own Eternal September. In the mailing-list era, she wrote, a contributor "had to subscribe, lurk, understand the culture" before sending a patch; now "it's not just new users. It's the sheer volume of contributions." GitHub had shipped repository-level controls that let maintainers limit pull request creation to collaborators or turn pull requests off entirely, along with temporary interaction limits, and was exploring gates such as requiring a linked issue before a pull request can be opened. The post adds: "Restrictions can disproportionately affect first-time contributors acting in good faith." [account ↗](https://blog.github.com/open-source/maintainers/welcome-to-the-eternal-september-of-open-source-heres-what-we-plan-to-do-for-maintainers/)
- **Source:** Dave Fischer, post to alt.folklore.computers (Usenet, January 1994) — "September 1993 will go down in net.history as the September that never ended."; the Jargon File entry "September that never ended" — the annual drafts and AOL in September 1993. Robert E. Kraut, Moira Burke, John Riedl & Paul Resnick, "The Challenges of Dealing with Newcomers", in Robert E. Kraut & Paul Resnick, *Building Successful Online Communities* (MIT Press, 2012), quoted from Kraut, Burke & Riedl's pre-publication draft "Dealing with Newcomers" — newcomers and informal socialization. Charles Kiene, Andrés Monroy-Hernández & Benjamin Mako Hill, *Surviving an "Eternal September": How an Online Community Managed a Surge of Newcomers* (CHI, 2016) — NoSleep. Zhiyuan Lin, Niloufar Salehi, Bowen Yao, Yiqi Chen & Michael S. Bernstein, *Better When It Was Smaller? Community Content and Behavior After Massive Growth* (ICWSM, 2017) — the ten Reddit communities. The counter-force is from Aaron Halfaker, R. Stuart Geiger, Jonathan T. Morgan & John Riedl, *The Rise and Decline of an Open Collaboration System: How Wikipedia's Reaction to Popularity Is Causing Its Decline* (American Behavioral Scientist 57(5), 2013). Ashley Wolf, "Welcome to the Eternal September of open source. Here's what we plan to do for maintainers." (The GitHub Blog, 12 February 2026) — the example. The counter's name is Wikipedia's guideline "Please do not bite the newcomers". — [source ↗](https://groups.google.com/g/alt.folklore.computers/c/wF4CpYbWuuA/m/jS6ZOyJd10sJ)
- **See also:** [Brandolini's Law](#brandolinis-law) · [Dunbar's Number](#dunbars-number) · [Broken Windows Theory](#broken-windows-theory) · [Curse of Knowledge](#curse-of-knowledge)

### Incentive Compatibility

`§ 130` · Incentives

- **Concept:** When a shared allocator hands out resources according to what each user reports about their own needs, the reports drift toward whatever wins the most, unless telling the truth is each user's best move.
- **Keep in mind:** Before you trust a self-report, ask what the reporter gains by shading it
- **Mechanism:** Hurwicz treated an economic mechanism as an exchange of messages: each participant starts out knowing only about itself, sends a message, and a fixed rule turns everyone's messages into an outcome. The 2007 prize committee put the catch plainly: "There is no presumption that the agents will tell the truth; they will be truthful only if it is in their self-interest." Samuelson had seen it for public goods, where "it is in the selfish interest of each person to give false signals", and in his Nobel lecture Hurwicz, formalising Samuelson's point about one such mechanism, wrote that "if all other players have told the truth, and it is now your turn, you will in general gain by misrepresenting your preferences." Hurwicz (1972) introduced the property that removes the temptation; in the committee's formulation, a mechanism is incentive-compatible if it is a dominant strategy for each participant to report his private information truthfully. A scheduler, a quota system and a severity field are mechanisms of this kind, and the people filling in the request are the only ones who know what they need. Unlike a measure in Goodhart's Law, the number here is the reporter's own private information: nobody else can check it before the allocation is made. The DRF authors, drawing on anecdotal evidence from cloud operators, write that "it is common for users to attempt to manipulate schedulers": in one of Yahoo!'s Hadoop MapReduce datacenters a user who found the map slots contended launched all his jobs as long reduce phases that did, in his own code, the work MapReduce does in its map phase, and at another big search company that gave dedicated machines only to users who could guarantee high utilization, users sprinkled their code with infinite loops to inflate it. The fix is in the rule, not the users: "DRF is strategy-proof, as a user cannot increase her allocation by lying about her requirements", and Savage and his co-authors showed how to modify TCP so that "a receiver can only reduce the data transfer rate by misbehaving, thereby eliminating the incentive to do so." Truthfulness has a price: according to the committee, Hurwicz (1972) also proved that, under some weak assumptions, no incentive-compatible mechanism in a standard exchange economy that leaves nobody worse off for taking part can produce Pareto-optimal outcomes.
- **Counter:** **Cooperation Through Reciprocity** — when the same people will deal with each other again, cooperation can hold without a rule that forces it; Axelrod and Hamilton show that once TIT FOR TAT, "cooperation based on reciprocity", is established, "it can resist invasion by any possible mutant strategy provided that the individuals who interact have a sufficiently large probability, w, of meeting again", while for two individuals "destined never to meet again" the only solution is to defect always; by this entry's reading, a few teams who share a cluster and meet every week can take each other's requests at their word and answer padding in the next round, at less cost than building the mechanism (Science, 1981).
- **Guideline:** List every number users report that decides what they get: CPU and memory requests, quota, job priority, ticket severity. For each one, ask what a user gains by overstating it, then make overstating cost the person who does it: charge quota against what is requested rather than what is used, reclaim what is requested but sits idle, and measure real usage instead of trusting the declared figure. Prefer allocation rules under which lying cannot help, such as DRF, to rules that reward whoever asks for the most. Where the users are anonymous or far away, as receivers on the Internet are, assume they will shade. Where a few teams who meet every week share the resource, skip the strategy-proof machinery: take their requests at their word, look at real usage together, and raise any padding at the next meeting, so that padding costs the padder in the next round.
- **In practice:** Google's 2015 paper on Borg, its cluster manager, says that although Google encourages users to buy no more quota than they need, many overbuy because it insulates them against future shortages, and Google responds by over-selling quota at lower priorities. Some users also request more resources than their tasks will use, because Borg will normally kill a task that uses more RAM or disk than it asked for. When early versions of Borg isolated tasks poorly, some users inflated their resource requests to reduce the number of tasks Borg could schedule next to theirs, lowering utilization; resource reclamation clawed back some of the surplus, but not all. [account ↗](https://research.google.com/pubs/archive/43438.pdf)
- **Source:** Leonid Hurwicz, "On informationally decentralized systems", in C. B. McGuire & R. Radner (eds.), *Decision and Organization* (North-Holland, 1972) — the notion of incentive compatibility and the impossibility result, as summarised by the Prize Committee of the Royal Swedish Academy of Sciences, *Mechanism Design Theory: Scientific background on the Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel 2007* (15 October 2007), which is also the source of the definition, "There is no presumption that the agents will tell the truth" and the Samuelson quotation. Leonid Hurwicz, *But Who Will Guard the Guardians?* (Prize Lecture, 8 December 2007) — "you will in general gain by misrepresenting your preferences". Ali Ghodsi, Matei Zaharia, Benjamin Hindman, Andy Konwinski, Scott Shenker & Ion Stoica, *Dominant Resource Fairness: Fair Allocation of Multiple Resource Types* (NSDI, 2011) — the Yahoo! and search-company anecdotes and strategy-proofness. Stefan Savage, Neal Cardwell, David Wetherall & Tom Anderson, *TCP Congestion Control with a Misbehaving Receiver* (ACM SIGCOMM Computer Communication Review 29(5), 1999) — the TCP modification that removes the incentive. Abhishek Verma, Luis Pedrosa, Madhukar Korupolu, David Oppenheimer, Eric Tune & John Wilkes, *Large-scale cluster management at Google with Borg* (EuroSys, 2015) — the example. The counter-force is Robert Axelrod & William D. Hamilton, *The Evolution of Cooperation* (Science 211(4489), 1981). — [source ↗](https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2007.pdf)
- **See also:** [Goodhart's Law](#goodharts-law) · [Cobra Effect](#cobra-effect) · [Tragedy of the Commons](#tragedy-of-the-commons) · [End-to-End Arguments](#end-to-end-arguments)

### Tragedy of the Commons

`§ 131` · Incentives

- **Concept:** When a resource is open to everyone and nobody manages it, each user keeps the whole gain from using a little more while the cost is spread over all of them, so use keeps growing until the resource is worse for everyone.
- **Keep in mind:** Expect a shared resource with no rules to be used up faster than anyone meant
- **Mechanism:** Hardin took the scenario from William Forster Lloyd's 1833 pamphlet and opened it with "Picture a pasture open to all." Each herdsman asks what one more animal is worth to him. He receives all the proceeds from selling it, so his gain is nearly +1, but "the effects of overgrazing are shared by all the herdsmen", so his part of the loss is "only a fraction of -1." Every herdsman reaches the same answer, and "Freedom in a commons brings ruin to all." Pollution is the same sum in reverse: each polluter's share of the cost of the waste he discharges into the commons is less than the cost of treating it first. Asking people to hold back rewards whoever ignores the request: "we accept compulsory taxes because we recognize that voluntary taxes would favor the conscienceless." Besides private property "or something formally like it", Hardin's remedy was "mutual coercion, mutually agreed upon by the majority of the people affected", on the model of parking meters: "Not prohibition, but carefully biased options are what we offer him." In 1998 he wrote that "to judge from the critical literature, the weightiest mistake" in the essay "was the omission of the modifying adjective 'unmanaged.'" A shared CI runner pool, a staging database, a team's cloud account and a free public API behave the same way when nobody manages them: each job, query or crawler keeps its own speed-up and spreads its cost over everyone else. The NTP Pool Project says it was started in 2003 "as a response to the rapidly increasing resource consumption at the popular NTP servers and the problem of these servers then closing their operations."
- **Counter:** **Governing the Commons** — users who can talk to each other often govern a shared resource themselves, without an owner or a regulator; Ostrom writes that "Public investigators purposely keep prisoners separated so they cannot communicate. The users of a common-pool resource are not so limited.", and of the case studies her team analysed she reports that "In all self-organized systems, we found that users had created boundary rules", along with rules for dividing what the resource yields, monitoring and local sanctions; the bleak prediction found "substantial support" where people "do not know one another, cannot communicate effectively" (Nobel lecture, 2009).
- **Guideline:** For each shared resource (CI runners, a staging environment, a shared database, a team cloud account, a public API), name who sets its rules and write down three of them: who may use it, how much one user may take at a time (a quota, a rate limit, a concurrency cap), and what happens to whoever goes over, starting mild and getting stricter on repeat. Show usage per team or per client so the cost lands on whoever causes it, and give each large outside user its own key or endpoint, as the NTP Pool does with its vendor zones. When the users are a few teams who talk to each other, let them write these rules together rather than handing them down; when they are anonymous or outside, such as crawlers or devices in the field, set the limits yourself before you publish the endpoint.
- **In practice:** In April 2025 the Wikimedia Foundation reported that, since January 2024, bandwidth used for downloading multimedia had grown by 50%, largely from automated programs scraping Wikimedia Commons images to feed AI models. At least 65% of the traffic reaching its core datacenters, the most expensive kind to serve, came from bots, although bots made up about 35% of pageviews; the higher baseline, the post says, leaves less room for surges such as the one after Jimmy Carter's death in December 2024, when many people playing a 1.5-hour video of his 1980 debate with Ronald Reagan doubled the network traffic and for about an hour a few of Wikimedia's connections to the Internet filled up entirely. The Foundation summed it up as "Our content is free, our infrastructure is not" and set out to put boundaries around automatic content consumption. [account ↗](https://diff.wikimedia.org/2025/04/01/how-crawlers-impact-the-operations-of-the-wikimedia-projects/)
- **Source:** Garrett Hardin, *The Tragedy of the Commons* (Science 162(3859), 1968) — the pasture, the herdsman's sum, pollution, voluntary taxes, mutual coercion and parking meters; the essay's own subject is population growth, where it argues for "relinquishing the freedom to breed"; this entry uses only its model of the commons. Hardin credits the scenario to William Forster Lloyd's pamphlet of 1833. Garrett Hardin, *Extensions of "The Tragedy of the Commons"* (Science 280(5364), 1998) — the missing word "unmanaged". NTP Pool Project, *The NTP Pool for vendors* (ntppool.org) — why the pool was started, and its vendor zones. Birgit Mueller, Chris Danis & Giuseppe Lavagetto (Wikimedia Foundation), *How crawlers impact the operations of the Wikimedia projects* (Diff, 1 April 2025) — the example. The counter-force is Elinor Ostrom, *Beyond Markets and States: Polycentric Governance of Complex Economic Systems* (Prize Lecture, 8 December 2009), which also lists the updated design principles from her *Governing the Commons* (Cambridge University Press, 1990); the "do not know one another" line is her quotation of Elinor Ostrom, Roy Gardner & James Walker, *Rules, Games, and Common-Pool Resources* (University of Michigan Press, 1994). — [source ↗](https://doi.org/10.1126/science.162.3859.1243)
- **See also:** [Incentive Compatibility](#incentive-compatibility) · [Mechanisms, Not Good Intentions](#mechanisms-not-good-intentions) · [Bystander Effect](#bystander-effect)

### Optimizer's Curse

`§ 132` · Decision

- **Concept:** When you choose the best-looking option from several noisy estimates, the winner's estimate is biased high even if every estimate was honest, so what you chose will on average do worse than the number that chose it.
- **Keep in mind:** Expect the option you picked to fall short of the number that picked it
- **Mechanism:** James Smith and Robert Winkler start from a decision analysis that estimates the value of each alternative and recommends the highest: "We show that if we take these value estimates at face value and select accordingly, we should expect the value of the chosen alternative to be less than its estimate, even if the value estimates are unbiased." Every estimate carries some error, and an alternative whose value happens to be overestimated is more likely to come out on top, so ranking picks up error along with value. In their simplest case, three alternatives of equal true value with independent, normally distributed, unbiased estimates, the top estimate overstates its true value by 85% of the estimates' standard deviation on average; with ten alternatives the gap is 154%. It shrinks as the true values pull apart and as the estimates get more accurate, and grows with the number of alternatives compared. In a simulation that took 38 decision analyses at Kodak as the truth, $487 million of value added, and gave each estimate an error of 10%, the average claimed value added came to $678 million. The disappointment comes "not because of any inherent bias in the estimates themselves, but because of the selection process itself." The authors call it an analogue of the winner's curse in auctions that potentially affects "all kinds of intelligent decision making", not only bidding. Their correction is Bayesian: combine each estimate with a prior and shrink it, more when it is noisy, and that can change the ranking, because "alternatives whose values are hard to estimate may be passed over by alternatives with lower, but more accurate, value estimates." Machine learning meets the same force when it tunes hyper-parameters: Cawley and Talbot show that optimising a noisy cross-validation score can over-fit the model selection step and gives an "optimistic bias" if the same data then reports performance, so "model selection must be treated as an integral part of the model fitting process". Unlike Twyman's Law, nothing here is a bug: every number can be honest, and the winner is still inflated.
- **Counter:** **Optimism Under Uncertainty** — when the same choice comes round again and each try teaches you something, give the options you know least about a bonus instead of marking them down; upper-confidence-bound selection ranks options by how good they could plausibly be, and Sutton and Barto write that "It would be better to select among the non-greedy actions according to their potential for actually being optimal, taking into account both how close their estimates are to being maximal and the uncertainties in those estimates" (Reinforcement Learning: An Introduction, 2nd ed., 2018); shrinkage pushes the other way and passes over exactly those options.
- **Guideline:** When you pick a winner from many candidates (A/B variants, benchmark runs, hyper-parameter settings, vendor bake-offs, competing proposals), do not report the winner's number as what you will get. Measure it again on data that played no part in picking it: a holdout group, an untouched test set, a confirmation run. Where you cannot, mark the estimate down toward what you expected before looking, more when the measurement was noisy and when there were many candidates. If the winner beats the rest by far more than the noise, the correction is small and not worth the trouble. For a cheap choice you will make again, such as which variant to try next, explore the uncertain option instead.
- **In practice:** Over a couple of months, an Airbnb team launched six experiments that had each shown a statistically significant lift on the team's target metric. Their measured effects added up to 7.2%, while the holdout group kept out of all six showed 4%. Among several possible causes, including plain noise (the post notes the two numbers may not differ significantly) and seasonality, the team singled out selection bias, the winner's curse, as one that "exists in almost all online experimentation platforms", built a correction into its experiment reporting framework, and adjusted the total to 5.3%. [account ↗](https://medium.com/airbnb-engineering/selection-bias-in-online-experimentation-c3d67795cceb)
- **Source:** James E. Smith & Robert L. Winkler, *The Optimizer's Curse: Skepticism and Postdecision Surprise in Decision Analysis* (Management Science 52(3), 2006) — the result that choosing the highest of conditionally unbiased estimates leads to expected disappointment, the expected-disappointment figures, the Kodak simulation, the link to the winner's curse (Capen, Clapp & Campbell, 1971, as cited in the paper) and Bayesian shrinkage. Gavin C. Cawley & Nicola L. C. Talbot, *On Over-fitting in Model Selection and Subsequent Selection Bias in Performance Evaluation* (Journal of Machine Learning Research 11, 2010) — the same effect in hyper-parameter tuning. Milan Shen & Minyong Lee, "Selection Bias in Online Experimentation" (The Airbnb Tech Blog, 2017; the paper version is Minyong R. Lee & Milan Shen, KDD 2018) — the example. The counter-force is Richard S. Sutton & Andrew G. Barto, *Reinforcement Learning: An Introduction* (MIT Press, 2nd ed., 2018), §2.7, upper-confidence-bound action selection. — [source ↗](https://jimsmith.host.dartmouth.edu/wp-content/uploads/2022/04/The_Optimizers_Curse.pdf)
- **See also:** [Survivorship Bias](#survivorship-bias) · [Twyman's Law](#twymans-law) · [Most Ideas Fail](#most-ideas-fail)

### Metastable Failures

`§ 133` · Distributed Systems

- **Concept:** A system run efficiently below its advertised capacity can be knocked by a brief trigger into an overload that its own retries, cache misses or failovers keep going after the trigger is gone, until someone pushes hard enough to break it, by shedding load, turning retries off or rebooting.
- **Keep in mind:** Ask what kept the outage going, not only what started it
- **Mechanism:** Nathan Bronson, Abutalib Aghayev, Aleksey Charapko and Timothy Zhu describe failures in open systems with an uncontrolled source of load, in which "a trigger causes the system to enter a bad state that persists even when the trigger is removed." A system starts stable. Once load passes a threshold, "implicit and invisible", it is vulnerable: still healthy, and "many production systems choose to run in the vulnerable state all the time because it has much higher efficiency than the stable state." A trigger, such as a network blip, a lost cache or a load spike, then causes a temporary overload, and a sustaining effect, often extra work or a drop in efficiency, holds the system there. In their retry case, a database answers fast below 300 queries per second and the application, at 280, retries any query that takes longer than a second; after a 10-second network outage the retries keep the load at 560, every query times out, and the system recovers only if load drops below 150 or retries below 20 per second. In the cache case, a 90% hit rate lets a 300-QPS database serve 3,000 QPS, but if the cache is lost while load is above 300 QPS the database overloads and the cache never refills, because the application that fills it times out: "losing a cache with a 90% hit-rate causes a 10× query amplification." So "the root cause of these failures is often features that improve the efficiency or reliability of the system", and the authors place the root cause in the sustaining loop, not the trigger, although outages tend to be blamed on the trigger first. Lexiang Huang and colleagues then went through public incident reports and found 21 such failures; with one case from inside Twitter they studied 22 at 11 organizations. At least 4 of 15 major AWS outages in the last decade were among them, and retries sustained more than half of the failures studied. Static stability and constant work are designs that avoid this; this entry is the failure they guard against, a loop that outlives its cause.
- **Counter:** **Heisenbug Hypothesis** — most production software faults are soft and go away when the operation is retried from a clean state, so retries and failover turn failures users would have seen into nothing on an ordinary day; Gray's conjecture that a retried operation "will usually not fail the second time" is the case for them, and every retry budget, shed or pause that bounds them lets through some of the soft faults they would otherwise have hidden.
- **Guideline:** For every mechanism that adds work when something goes wrong (retries at each layer, failover, cache misses that fall through to the database, slow error handling), write down its worst-case amplification and put a bound on it: a retry budget, lower priority for retried requests, a cheap error path, a cache that keeps filling after the caller has given up. Find the load at which the system still recovers by itself after a trigger, by injecting one (a dropped cache, a short partition) in a load test at realistic scale, and alert on a metric that stays high after the trigger ends, such as queueing delay or the timeout rate. Keep a switch that sheds load or pauses retries, because the loop holds until something cuts the load far below where the trigger found it. In the postmortem, ask what kept the outage going. Where load stays well below that recovery point, plain retries with backoff are fine.
- **In practice:** At 2:19 a.m. PDT on September 20, 2015, a brief network disruption hit some of DynamoDB's storage servers in US-East. Some servers' membership lists had grown large enough that the metadata service was already near the time limit to return them; renewals failed, servers took themselves out of service, and "Unavailable servers continued to retry requests for membership data, maintaining high load on the metadata service", while the customer error rate settled at about 55%. AWS could not add capacity because the overloaded metadata service would not accept the administrative requests; at 5:06 a.m. it paused requests to the service, which "decreased retry activity", then added capacity and had DynamoDB serving most customers again by 7:10 a.m. [account ↗](https://aws.amazon.com/message/5467D2/)
- **Source:** Nathan Bronson, Abutalib Aghayev, Aleksey Charapko & Timothy Zhu, *Metastable Failures in Distributed Systems* (HotOS, 2021) — the definition, the stable, vulnerable and metastable states, the retry and look-aside cache cases, running in the vulnerable state for efficiency, and the sustaining effect as the root cause. Lexiang Huang et al., *Metastable Failures in the Wild* (OSDI, 2022) — 22 failures at 11 organizations, 21 of them from public incident reports and one from inside Twitter, at least 4 of 15 major AWS outages, and retries as the most common sustaining effect. Amazon Web Services, *Summary of the Amazon DynamoDB Service Disruption and Related Impacts in the US-East Region* (2015) — the example. The counter-force is the Heisenbug Hypothesis, from Jim Gray, *Why Do Computers Stop and What Can Be Done About It?* (Tandem Technical Report 85.7, 1985). — [source ↗](https://sigops.org/s/conferences/hotos/2021/papers/hotos21-s11-bronson.pdf)
- **See also:** [Constant Work](#constant-work) · [Static Stability](#static-stability) · [Avoid Fallback](#avoid-fallback) · [Heisenbug Hypothesis](#heisenbug-hypothesis) · [Synchronization of Periodic Messages](#synchronization-of-periodic-messages) · [Kingman's Formula](#kingmans-formula)

<!-- CODEX:END -->

## The site

An engraved, editorial companion site renders the codex as a numbered code of articles, framed by a prologue and an epilogue, in English and Japanese.

```bash
cd website
npm install
npm run dev
```

Visit `http://localhost:3000` to read the codex.

## Contributing

Laws with a strong basis in cognitive science, safety engineering, or engineering history are very welcome. So are corrections — a wrong attribution is the most valuable issue you can file here.

**`data/laws.yaml` is the only file you edit.** `README.md`, `translations/ja.md` and the website's data module are all generated from it, and CI fails if they are out of date. See [CONTRIBUTING.md](./CONTRIBUTING.md) for the full workflow.

```bash
npm install
npm run validate      # structural checks on data/laws.yaml
npm run generate      # rewrite README.md, translations/ja.md, website data
npm run check:links   # verify every source URL still resolves
```

## Contributors

Thanks to everyone who has added an article, fixed an attribution, or corrected a translation.

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="16.66%"><a href="https://github.com/kanywst"><img src="https://avatars.githubusercontent.com/u/45947799?v=4?s=80" width="80px;" alt="kanywst"/><br /><sub><b>kanywst</b></sub></a><br /><a href="#content-kanywst" title="Content">🖋</a> <a href="https://github.com/kanywst/hammurabi/commits?author=kanywst" title="Code">💻</a> <a href="#design-kanywst" title="Design">🎨</a> <a href="#translation-kanywst" title="Translation">🌍</a> <a href="#maintenance-kanywst" title="Maintenance">🚧</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This list is maintained with [all-contributors](https://allcontributors.org). Contributions of every kind count — a corrected source is worth as much as a new law.

## License

- **Content** — the codex text in `data/`, `README.md` and `translations/` — is licensed under [CC BY-SA 4.0](./LICENSE). Use it, translate it, build on it; keep the attribution and share alike.
- **Code** — everything under `website/` and `scripts/` — is licensed under [MIT](./website/LICENSE).
