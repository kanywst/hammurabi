<img src="./website/public/banner-stele.jpg" alt="Hammurabi — Laws Every Engineer Should Know" width="100%" />

**Engineering laws, each with its counter-force.** Every article also carries a field guideline and a primary source.

[![stars](https://img.shields.io/github/stars/kanywst/hammurabi?style=for-the-badge&color=1d47b8&labelColor=17181a)](https://github.com/kanywst/hammurabi/stargazers)
[![laws](https://img.shields.io/badge/laws-134-1d47b8?style=for-the-badge&labelColor=17181a)](#the-codex)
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

The full articles are on [the site](https://kanywst.github.io/hammurabi/) and, on GitHub, in one file per category under [`codex/en/`](./codex/en/). Every link below goes straight to the article.

<!-- CODEX:START -->

<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

**Start from a situation**

- **Estimates keep slipping:** [Hofstadter's Law](./codex/en/estimation.md#hofstadters-law) · [Ninety-Ninety Rule](./codex/en/estimation.md#ninety-ninety-rule) · [Parkinson's Law](./codex/en/organization.md#parkinsons-law) · [Brooks' Law](./codex/en/organization.md#brooks-law) · [Fixed Time, Variable Scope](./codex/en/estimation.md#fixed-time-variable-scope) · [Mum Effect](./codex/en/organization.md#mum-effect)
- **The team is growing:** [Brooks' Law](./codex/en/organization.md#brooks-law) · [Dunbar's Number](./codex/en/organization.md#dunbars-number) · [Ringelmann Effect](./codex/en/organization.md#ringelmann-effect) · [Conway's Law](./codex/en/organization.md#conways-law) · [Bystander Effect](./codex/en/organization.md#bystander-effect) · [Context, Not Control](./codex/en/organization.md#context-not-control) · [Bus Factor](./codex/en/organization.md#bus-factor) · [Eternal September](./codex/en/organization.md#eternal-september)
- **A metric is being gamed:** [Goodhart's Law](./codex/en/incentives.md#goodharts-law) · [Cobra Effect](./codex/en/incentives.md#cobra-effect) · [Shirky Principle](./codex/en/incentives.md#shirky-principle) · [McNamara Fallacy](./codex/en/decision.md#mcnamara-fallacy) · [Twyman's Law](./codex/en/cognition.md#twymans-law) · [Incentive Compatibility](./codex/en/incentives.md#incentive-compatibility)
- **The decision is stuck:** [Type 1 vs Type 2 Decisions](./codex/en/decision.md#type-1-vs-type-2-decisions) · [Disagree and Commit](./codex/en/decision.md#disagree-and-commit) · [Law of Triviality](./codex/en/organization.md#law-of-triviality) · [Sunk Cost Fallacy](./codex/en/decision.md#sunk-cost-fallacy) · [Narratives, Not Slides](./codex/en/decision.md#narratives-not-slides) · [Believability-Weighted Decisions](./codex/en/decision.md#believability-weighted-decisions) · [The Last Responsible Moment](./codex/en/decision.md#the-last-responsible-moment) · [Rough Consensus and Running Code](./codex/en/decision.md#rough-consensus-and-running-code)
- **After an incident:** [Blameless Postmortem](./codex/en/operations.md#blameless-postmortem) · [Swiss Cheese Model](./codex/en/safety.md#swiss-cheese-model) · [Normalization of Deviance](./codex/en/safety.md#normalization-of-deviance) · [Normal Accident Theory](./codex/en/safety.md#normal-accident-theory) · [Hanlon's Razor](./codex/en/organization.md#hanlons-razor) · [Ironies of Automation](./codex/en/safety.md#ironies-of-automation) · [Five Whys](./codex/en/operations.md#five-whys) · [Mechanisms, Not Good Intentions](./codex/en/organization.md#mechanisms-not-good-intentions) · [Pesticide Paradox](./codex/en/maintainability.md#pesticide-paradox) · [Genchi Genbutsu (Go and See)](./codex/en/decision.md#genchi-genbutsu-go-and-see) · [Automation Bias](./codex/en/cognition.md#automation-bias) · [Psychological Safety](./codex/en/organization.md#psychological-safety) · [Heisenbug Hypothesis](./codex/en/distributed-systems.md#heisenbug-hypothesis) · [Bad Fix Injection](./codex/en/maintainability.md#bad-fix-injection) · [Metastable Failures](./codex/en/distributed-systems.md#metastable-failures)
- **Reliability versus shipping speed:** [Error Budget](./codex/en/operations.md#error-budget) · [Toil](./codex/en/operations.md#toil) · [Normalization of Deviance](./codex/en/safety.md#normalization-of-deviance) · [Murphy's Law](./codex/en/safety.md#murphys-law) · [You Build It, You Run It](./codex/en/operations.md#you-build-it-you-run-it) · [Andon (Stop the Line)](./codex/en/operations.md#andon-stop-the-line) · [Chaos Engineering](./codex/en/operations.md#chaos-engineering) · [Technical Debt](./codex/en/maintainability.md#technical-debt) · [Dogfooding](./codex/en/operations.md#dogfooding) · [Infant Mortality of Change](./codex/en/operations.md#infant-mortality-of-change)
- **Something is too slow:** [Amdahl's Law](./codex/en/performance.md#amdahls-law) · [Theory of Constraints](./codex/en/performance.md#theory-of-constraints) · [Premature Optimization](./codex/en/performance.md#premature-optimization) · [The Tail at Scale](./codex/en/distributed-systems.md#the-tail-at-scale) · [Little's Law](./codex/en/performance.md#littles-law) · [Kingman's Formula](./codex/en/performance.md#kingmans-formula) · [Wheel of Reincarnation](./codex/en/systems.md#wheel-of-reincarnation) · [Synchronization of Periodic Messages](./codex/en/distributed-systems.md#synchronization-of-periodic-messages) · [Tragedy of the Commons](./codex/en/incentives.md#tragedy-of-the-commons)
- **Deleting or rewriting old code:** [Chesterton's Fence](./codex/en/systems.md#chestertons-fence) · [Second-System Effect](./codex/en/systems.md#second-system-effect) · [Gall's Law](./codex/en/systems.md#galls-law) · [Hyrum's Law](./codex/en/systems.md#hyrums-law) · [Eagleson's Law](./codex/en/maintainability.md#eaglesons-law) · [Boy Scout Rule](./codex/en/maintainability.md#boy-scout-rule) · [Strangler Fig](./codex/en/maintainability.md#strangler-fig) · [Beyoncé Rule](./codex/en/maintainability.md#beyoncé-rule) · [Churn Rule](./codex/en/organization.md#churn-rule) · [Technical Debt](./codex/en/maintainability.md#technical-debt) · [Lehman's Laws of Software Evolution](./codex/en/maintainability.md#lehmans-laws-of-software-evolution) · [One-Version Rule](./codex/en/maintainability.md#one-version-rule) · [Programming as Theory Building](./codex/en/maintainability.md#programming-as-theory-building) · [Bad Fix Injection](./codex/en/maintainability.md#bad-fix-injection) · [Infant Mortality of Change](./codex/en/operations.md#infant-mortality-of-change)
- **Designing an API or interface:** [Hyrum's Law](./codex/en/systems.md#hyrums-law) · [Postel's Law](./codex/en/distributed-systems.md#postels-law) · [Principle of Least Astonishment](./codex/en/interaction.md#principle-of-least-astonishment) · [Law of Leaky Abstractions](./codex/en/systems.md#law-of-leaky-abstractions) · [Tesler's Law](./codex/en/systems.md#teslers-law) · [Beyoncé Rule](./codex/en/maintainability.md#beyoncé-rule) · [Rule of Least Power](./codex/en/maintainability.md#rule-of-least-power) · [Zero-One-Infinity Rule](./codex/en/maintainability.md#zero-one-infinity-rule) · [ELIZA Effect](./codex/en/interaction.md#eliza-effect) · [Incentive Compatibility](./codex/en/incentives.md#incentive-compatibility) · [Tragedy of the Commons](./codex/en/incentives.md#tragedy-of-the-commons)
- **Starting something new:** [Working Backwards](./codex/en/decision.md#working-backwards) · [YAGNI](./codex/en/maintainability.md#yagni) · [Gall's Law](./codex/en/systems.md#galls-law) · [Worse is Better](./codex/en/systems.md#worse-is-better) · [KISS Principle](./codex/en/maintainability.md#kiss-principle) · [XY Problem](./codex/en/cognition.md#xy-problem) · [Pre-Mortem](./codex/en/decision.md#pre-mortem) · [Wicked Problems](./codex/en/decision.md#wicked-problems) · [Most Ideas Fail](./codex/en/decision.md#most-ideas-fail) · [No Silver Bullet](./codex/en/estimation.md#no-silver-bullet) · [Dogfooding](./codex/en/operations.md#dogfooding) · [Optimizer's Curse](./codex/en/decision.md#optimizers-curse)
- **Choosing a technology:** [Lindy Effect](./codex/en/systems.md#lindy-effect) · [Cargo Cult Engineering](./codex/en/cognition.md#cargo-cult-engineering) · [Amara's Law](./codex/en/estimation.md#amaras-law) · [Survivorship Bias](./codex/en/cognition.md#survivorship-bias) · [Choose Boring Technology](./codex/en/decision.md#choose-boring-technology) · [Rule of Least Power](./codex/en/maintainability.md#rule-of-least-power) · [Wheel of Reincarnation](./codex/en/systems.md#wheel-of-reincarnation) · [No Silver Bullet](./codex/en/estimation.md#no-silver-bullet) · [Optimizer's Curse](./codex/en/decision.md#optimizers-curse)
- **Building a distributed system:** [Fallacies of Distributed Computing](./codex/en/distributed-systems.md#fallacies-of-distributed-computing) · [CAP Theorem](./codex/en/distributed-systems.md#cap-theorem) · [Two Generals Problem](./codex/en/distributed-systems.md#two-generals-problem) · [The Tail at Scale](./codex/en/distributed-systems.md#the-tail-at-scale) · [Static Stability](./codex/en/distributed-systems.md#static-stability) · [Avoid Fallback](./codex/en/distributed-systems.md#avoid-fallback) · [Constant Work](./codex/en/distributed-systems.md#constant-work) · [Chaos Engineering](./codex/en/operations.md#chaos-engineering) · [End-to-End Arguments](./codex/en/distributed-systems.md#end-to-end-arguments) · [Heisenbug Hypothesis](./codex/en/distributed-systems.md#heisenbug-hypothesis) · [Synchronization of Periodic Messages](./codex/en/distributed-systems.md#synchronization-of-periodic-messages) · [Metastable Failures](./codex/en/distributed-systems.md#metastable-failures)
- **Designing permissions and secrets:** [Principle of Least Privilege](./codex/en/security.md#principle-of-least-privilege) · [Kerckhoffs's Principle](./codex/en/security.md#kerckhoffss-principle) · [The Lethal Trifecta](./codex/en/security.md#the-lethal-trifecta)
- **AI produces more than we can check:** [Brandolini's Law](./codex/en/cognition.md#brandolinis-law) · [Automation Bias](./codex/en/cognition.md#automation-bias) · [Small Changes](./codex/en/maintainability.md#small-changes) · [Test Oracle Problem](./codex/en/maintainability.md#test-oracle-problem) · [Programming as Theory Building](./codex/en/maintainability.md#programming-as-theory-building) · [The Lethal Trifecta](./codex/en/security.md#the-lethal-trifecta) · [Ironies of Automation](./codex/en/safety.md#ironies-of-automation) · [ELIZA Effect](./codex/en/interaction.md#eliza-effect) · [Eternal September](./codex/en/organization.md#eternal-september)
- **Nobody agrees what to build next:** [Cost of Delay](./codex/en/decision.md#cost-of-delay) · [Wicked Problems](./codex/en/decision.md#wicked-problems) · [Most Ideas Fail](./codex/en/decision.md#most-ideas-fail) · [Working Backwards](./codex/en/decision.md#working-backwards) · [The Last Responsible Moment](./codex/en/decision.md#the-last-responsible-moment) · [McNamara Fallacy](./codex/en/decision.md#mcnamara-fallacy) · [Optimizer's Curse](./codex/en/decision.md#optimizers-curse)
- **Too much work, too many interruptions:** [Kingman's Formula](./codex/en/performance.md#kingmans-formula) · [Maker's Schedule, Manager's Schedule](./codex/en/organization.md#makers-schedule-managers-schedule) · [Little's Law](./codex/en/performance.md#littles-law) · [Theory of Constraints](./codex/en/performance.md#theory-of-constraints) · [Parkinson's Law](./codex/en/organization.md#parkinsons-law) · [Toil](./codex/en/operations.md#toil)

**Columns**

- **[Working as a team](https://kanywst.github.io/hammurabi/columns/working-as-a-team/):** [Brooks' Law](./codex/en/organization.md#brooks-law) → [Dunbar's Number](./codex/en/organization.md#dunbars-number) → [Ringelmann Effect](./codex/en/organization.md#ringelmann-effect) → [Bystander Effect](./codex/en/organization.md#bystander-effect) → [Conway's Law](./codex/en/organization.md#conways-law) → [Bus Factor](./codex/en/organization.md#bus-factor) → [Curse of Knowledge](./codex/en/cognition.md#curse-of-knowledge) → [Context, Not Control](./codex/en/organization.md#context-not-control) → [Law of Triviality](./codex/en/organization.md#law-of-triviality) → [Narratives, Not Slides](./codex/en/decision.md#narratives-not-slides) → [Disagree and Commit](./codex/en/decision.md#disagree-and-commit)
- **[When AI writes the code](https://kanywst.github.io/hammurabi/columns/when-ai-writes-the-code/):** [Jevons Paradox](./codex/en/incentives.md#jevons-paradox) → [Theory of Constraints](./codex/en/performance.md#theory-of-constraints) → [Small Changes](./codex/en/maintainability.md#small-changes) → [Brandolini's Law](./codex/en/cognition.md#brandolinis-law) → [Automation Bias](./codex/en/cognition.md#automation-bias) → [Test Oracle Problem](./codex/en/maintainability.md#test-oracle-problem) → [Kernighan's Law](./codex/en/maintainability.md#kernighans-law) → [Programming as Theory Building](./codex/en/maintainability.md#programming-as-theory-building) → [Ironies of Automation](./codex/en/safety.md#ironies-of-automation) → [The Lethal Trifecta](./codex/en/security.md#the-lethal-trifecta)
- **[Deciding what to build](https://kanywst.github.io/hammurabi/columns/deciding-what-to-build/):** [XY Problem](./codex/en/cognition.md#xy-problem) → [Wicked Problems](./codex/en/decision.md#wicked-problems) → [Working Backwards](./codex/en/decision.md#working-backwards) → [Most Ideas Fail](./codex/en/decision.md#most-ideas-fail) → [Cost of Delay](./codex/en/decision.md#cost-of-delay) → [The Last Responsible Moment](./codex/en/decision.md#the-last-responsible-moment) → [Pre-Mortem](./codex/en/decision.md#pre-mortem) → [Disagree and Commit](./codex/en/decision.md#disagree-and-commit) → [McNamara Fallacy](./codex/en/decision.md#mcnamara-fallacy)
- **[Before and after an incident](https://kanywst.github.io/hammurabi/columns/before-and-after-an-incident/):** [Normalization of Deviance](./codex/en/safety.md#normalization-of-deviance) → [Broken Windows Theory](./codex/en/safety.md#broken-windows-theory) → [Normalcy Bias](./codex/en/cognition.md#normalcy-bias) → [Andon (Stop the Line)](./codex/en/operations.md#andon-stop-the-line) → [Blameless Postmortem](./codex/en/operations.md#blameless-postmortem) → [Five Whys](./codex/en/operations.md#five-whys) → [Swiss Cheese Model](./codex/en/safety.md#swiss-cheese-model) → [Normal Accident Theory](./codex/en/safety.md#normal-accident-theory) → [Mechanisms, Not Good Intentions](./codex/en/organization.md#mechanisms-not-good-intentions) → [Chaos Engineering](./codex/en/operations.md#chaos-engineering)
- **[When the numbers run the work](https://kanywst.github.io/hammurabi/columns/when-numbers-run-the-work/):** [Pareto Principle](./codex/en/decision.md#pareto-principle) → [McNamara Fallacy](./codex/en/decision.md#mcnamara-fallacy) → [Goodhart's Law](./codex/en/incentives.md#goodharts-law) → [Cobra Effect](./codex/en/incentives.md#cobra-effect) → [Survivorship Bias](./codex/en/cognition.md#survivorship-bias) → [Twyman's Law](./codex/en/cognition.md#twymans-law) → [Genchi Genbutsu (Go and See)](./codex/en/decision.md#genchi-genbutsu-go-and-see) → [Error Budget](./codex/en/operations.md#error-budget)
- **[Making it faster](https://kanywst.github.io/hammurabi/columns/making-it-faster/):** [Premature Optimization](./codex/en/performance.md#premature-optimization) → [Theory of Constraints](./codex/en/performance.md#theory-of-constraints) → [Amdahl's Law](./codex/en/performance.md#amdahls-law) → [Little's Law](./codex/en/performance.md#littles-law) → [Kingman's Formula](./codex/en/performance.md#kingmans-formula) → [The Tail at Scale](./codex/en/distributed-systems.md#the-tail-at-scale) → [Constant Work](./codex/en/distributed-systems.md#constant-work) → [Wirth's Law](./codex/en/performance.md#wirths-law)
- **[Living with old code](https://kanywst.github.io/hammurabi/columns/living-with-old-code/):** [Chesterton's Fence](./codex/en/systems.md#chestertons-fence) → [Programming as Theory Building](./codex/en/maintainability.md#programming-as-theory-building) → [Hyrum's Law](./codex/en/systems.md#hyrums-law) → [Lehman's Laws of Software Evolution](./codex/en/maintainability.md#lehmans-laws-of-software-evolution) → [Technical Debt](./codex/en/maintainability.md#technical-debt) → [Boy Scout Rule](./codex/en/maintainability.md#boy-scout-rule) → [Second-System Effect](./codex/en/systems.md#second-system-effect) → [Gall's Law](./codex/en/systems.md#galls-law) → [Strangler Fig](./codex/en/maintainability.md#strangler-fig) → [Beyoncé Rule](./codex/en/maintainability.md#beyoncé-rule)
- **[Why estimates slip](https://kanywst.github.io/hammurabi/columns/why-estimates-slip/):** [Hofstadter's Law](./codex/en/estimation.md#hofstadters-law) → [Ninety-Ninety Rule](./codex/en/estimation.md#ninety-ninety-rule) → [Parkinson's Law](./codex/en/organization.md#parkinsons-law) → [Kingman's Formula](./codex/en/performance.md#kingmans-formula) → [Brooks' Law](./codex/en/organization.md#brooks-law) → [Fixed Time, Variable Scope](./codex/en/estimation.md#fixed-time-variable-scope) → [Cost of Delay](./codex/en/decision.md#cost-of-delay)

**Read by category**

[Decision](./codex/en/decision.md) (17 laws) · [Cognition](./codex/en/cognition.md) (11 laws) · [Estimation](./codex/en/estimation.md) (5 laws) · [Systems](./codex/en/systems.md) (12 laws) · [Distributed Systems](./codex/en/distributed-systems.md) (12 laws) · [Performance](./codex/en/performance.md) (8 laws) · [Maintainability](./codex/en/maintainability.md) (22 laws) · [Safety](./codex/en/safety.md) (6 laws) · [Security](./codex/en/security.md) (3 laws) · [Organization](./codex/en/organization.md) (19 laws) · [Incentives](./codex/en/incentives.md) (6 laws) · [Interaction](./codex/en/interaction.md) (4 laws) · [Operations](./codex/en/operations.md) (9 laws)

**All laws**

| § | Law | Category | The core idea |
| --- | --- | --- | --- |
| `01` | [Type 1 vs Type 2 Decisions](./codex/en/decision.md#type-1-vs-type-2-decisions) | [Decision](./codex/en/decision.md) | Teams spend the caution meant for irreversible decisions on ones they could easily undo. |
| `02` | [Normalization of Deviance](./codex/en/safety.md#normalization-of-deviance) | [Safety](./codex/en/safety.md) | A broken rule that causes no immediate harm quietly becomes the new normal. |
| `03` | [Chesterton's Fence](./codex/en/systems.md#chestertons-fence) | [Systems](./codex/en/systems.md) | Code or rules whose origin you don't know look like clutter, which makes them tempting to delete. |
| `04` | [Normalcy Bias](./codex/en/cognition.md#normalcy-bias) | [Cognition](./codex/en/cognition.md) | Faced with a real anomaly, people reach for the familiar, harmless explanation. |
| `05` | [Law of Triviality](./codex/en/organization.md#law-of-triviality) | [Organization](./codex/en/organization.md) | Discussion goes to the parts everyone understands, not the parts that matter. |
| `06` | [Gall's Law](./codex/en/systems.md#galls-law) | [Systems](./codex/en/systems.md) | Complex systems that work usually grew from simple systems that worked; designed ones rarely do. |
| `07` | [Conway's Law](./codex/en/organization.md#conways-law) | [Organization](./codex/en/organization.md) | Systems end up shaped like the communication paths of the teams that build them. |
| `08` | [Hyrum's Law](./codex/en/systems.md#hyrums-law) | [Systems](./codex/en/systems.md) | With enough users, every observable behavior of a system, bugs included, is depended on. |
| `09` | [Brooks' Law](./codex/en/organization.md#brooks-law) | [Organization](./codex/en/organization.md) | Adding people to a late project tends to make it later, because ramp-up and coordination cost more than they add. |
| `10` | [XY Problem](./codex/en/cognition.md#xy-problem) | [Cognition](./codex/en/cognition.md) | People ask for help with their attempted fix instead of the problem they actually have. |
| `11` | [Postel's Law](./codex/en/distributed-systems.md#postels-law) | [Distributed Systems](./codex/en/distributed-systems.md) | Systems that assume every peer follows the spec exactly tend to be brittle against the first one that doesn't. |
| `12` | [Hanlon's Razor](./codex/en/organization.md#hanlons-razor) | [Organization](./codex/en/organization.md) | People read malice into delays and bugs that are better explained by fatigue or missing context. |
| `13` | [Hofstadter's Law](./codex/en/estimation.md#hofstadters-law) | [Estimation](./codex/en/estimation.md) | Work takes longer than estimated, even when the estimate already allows for that. |
| `14` | [Goodhart's Law](./codex/en/incentives.md#goodharts-law) | [Incentives](./codex/en/incentives.md) | A number stops measuring well once people are rewarded for moving it. |
| `15` | [Lindy Effect](./codex/en/systems.md#lindy-effect) | [Systems](./codex/en/systems.md) | For ideas and software, the longer something has survived, the longer it is likely to last. |
| `16` | [Sunk Cost Fallacy](./codex/en/decision.md#sunk-cost-fallacy) | [Decision](./codex/en/decision.md) | Teams keep funding a failing project because of what they have already spent on it. |
| `17` | [Cargo Cult Engineering](./codex/en/cognition.md#cargo-cult-engineering) | [Cognition](./codex/en/cognition.md) | Teams copy another company's practices without the conditions that made them work. |
| `18` | [Amdahl's Law](./codex/en/performance.md#amdahls-law) | [Performance](./codex/en/performance.md) | Speeding up one part of a system barely helps when the bottleneck is somewhere else. |
| `19` | [Law of Leaky Abstractions](./codex/en/systems.md#law-of-leaky-abstractions) | [Systems](./codex/en/systems.md) | Every non-trivial abstraction eventually exposes the details it was meant to hide. |
| `20` | [Pareto Principle](./codex/en/decision.md#pareto-principle) | [Decision](./codex/en/decision.md) | Most of the effect comes from a small share of the causes, such as bugs in a few modules. |
| `21` | [Survivorship Bias](./codex/en/cognition.md#survivorship-bias) | [Cognition](./codex/en/cognition.md) | Conclusions drawn only from successes ignore the failures that used the same strategy. |
| `22` | [Kernighan's Law](./codex/en/maintainability.md#kernighans-law) | [Maintainability](./codex/en/maintainability.md) | Debugging is harder than writing, so code written at your cleverest is beyond your debugging. |
| `23` | [Cobra Effect](./codex/en/incentives.md#cobra-effect) | [Incentives](./codex/en/incentives.md) | An incentive meant to reduce a problem rewards people for producing more of it. |
| `24` | [Dunbar's Number](./codex/en/organization.md#dunbars-number) | [Organization](./codex/en/organization.md) | People keep only about 150 stable relationships. Engineers extrapolate: past shared context, added headcount goes to coordination. |
| `25` | [Worse is Better](./codex/en/systems.md#worse-is-better) | [Systems](./codex/en/systems.md) | A simpler design that is easy to build and adopt tends to beat a more correct but complex one. |
| `26` | [Cunningham's Law](./codex/en/organization.md#cunninghams-law) | [Organization](./codex/en/organization.md) | People are quicker to correct a wrong answer than to answer a question. |
| `27` | [Bystander Effect](./codex/en/organization.md#bystander-effect) | [Organization](./codex/en/organization.md) | The more people who see a problem, the less likely any one of them is to act on it. |
| `28` | [Murphy's Law](./codex/en/safety.md#murphys-law) | [Safety](./codex/en/safety.md) | Given enough time and traffic, a failure mode that can happen eventually will. |
| `29` | [Boy Scout Rule](./codex/en/maintainability.md#boy-scout-rule) | [Maintainability](./codex/en/maintainability.md) | Code decays because cleanup tends to be deferred to a refactor that rarely happens. |
| `30` | [Tesler's Law](./codex/en/systems.md#teslers-law) | [Systems](./codex/en/systems.md) | A system's inherent complexity can't be removed, only moved to someone else. |
| `31` | [Dunning-Kruger Effect](./codex/en/cognition.md#dunning-kruger-effect) | [Cognition](./codex/en/cognition.md) | People who are least skilled at something tend to overrate their ability the most. |
| `32` | [Curse of Knowledge](./codex/en/cognition.md#curse-of-knowledge) | [Cognition](./codex/en/cognition.md) | Once you know something, you can't easily imagine what it's like not to know it. |
| `33` | [Swiss Cheese Model](./codex/en/safety.md#swiss-cheese-model) | [Safety](./codex/en/safety.md) | Every safeguard has holes; accidents happen when the holes in several layers line up. |
| `34` | [Premature Optimization](./codex/en/performance.md#premature-optimization) | [Performance](./codex/en/performance.md) | Optimizing before measuring spends effort on code that isn't the bottleneck. |
| `35` | [Linus's Law](./codex/en/maintainability.md#linuss-law) | [Maintainability](./codex/en/maintainability.md) | A bug that stumps one person is often obvious to someone else looking at the same code. |
| `36` | [CAP Theorem](./codex/en/distributed-systems.md#cap-theorem) | [Distributed Systems](./codex/en/distributed-systems.md) | During a network partition, a data store must give up either consistency or availability. |
| `37` | [Little's Law](./codex/en/performance.md#littles-law) | [Performance](./codex/en/performance.md) | In a stable system, the average number of items inside equals arrival rate times average time spent. |
| `38` | [Two Generals Problem](./codex/en/distributed-systems.md#two-generals-problem) | [Distributed Systems](./codex/en/distributed-systems.md) | Over an unreliable channel, two parties can never be certain they have agreed. |
| `39` | [Peter Principle](./codex/en/organization.md#peter-principle) | [Organization](./codex/en/organization.md) | People tend to get promoted until they reach a role they are bad at, and stay there. |
| `40` | [Parkinson's Law](./codex/en/organization.md#parkinsons-law) | [Organization](./codex/en/organization.md) | Work expands to fill the time available for it. |
| `41` | [Wirth's Law](./codex/en/performance.md#wirths-law) | [Performance](./codex/en/performance.md) | Software gets slower faster than hardware gets faster. |
| `42` | [Ninety-Ninety Rule](./codex/en/estimation.md#ninety-ninety-rule) | [Estimation](./codex/en/estimation.md) | The last 10% of the work tends to take as long as the first 90% did. |
| `43` | [Eagleson's Law](./codex/en/maintainability.md#eaglesons-law) | [Maintainability](./codex/en/maintainability.md) | Your own code that you haven't read in six months might as well be someone else's. |
| `44` | [Hick's Law](./codex/en/interaction.md#hicks-law) | [Interaction](./codex/en/interaction.md) | The more options people are given, the longer they take to choose one. |
| `45` | [Fitts's Law](./codex/en/interaction.md#fittss-law) | [Interaction](./codex/en/interaction.md) | Small, distant targets take longer to hit and get missed more often. |
| `46` | [Miller's Law](./codex/en/cognition.md#millers-law) | [Cognition](./codex/en/cognition.md) | Working memory holds only a handful of chunks (Miller said about seven; later estimates are lower). |
| `47` | [Fallacies of Distributed Computing](./codex/en/distributed-systems.md#fallacies-of-distributed-computing) | [Distributed Systems](./codex/en/distributed-systems.md) | Networked code quietly assumes eight things about the network that are false in production. |
| `48` | [Ironies of Automation](./codex/en/safety.md#ironies-of-automation) | [Safety](./codex/en/safety.md) | Automation leaves people only the hardest cases, after their skills have faded from disuse. |
| `49` | [Principle of Least Privilege](./codex/en/security.md#principle-of-least-privilege) | [Security](./codex/en/security.md) | Every permission a component doesn't need widens the damage when something goes wrong. |
| `50` | [Kerckhoffs's Principle](./codex/en/security.md#kerckhoffss-principle) | [Security](./codex/en/security.md) | A system that is secure only while its design stays secret is not secure. |
| `51` | [Gustafson's Law](./codex/en/performance.md#gustafsons-law) | [Performance](./codex/en/performance.md) | When the problem grows with the machine, parallel speedup keeps growing nearly linearly. |
| `52` | [The Tail at Scale](./codex/en/distributed-systems.md#the-tail-at-scale) | [Distributed Systems](./codex/en/distributed-systems.md) | When one request fans out to many servers, the slowest one sets the response time. |
| `53` | [Ashby's Law of Requisite Variety](./codex/en/systems.md#ashbys-law-of-requisite-variety) | [Systems](./codex/en/systems.md) | A controller can only handle a system if it can respond to as many states as the system has. |
| `54` | [Law of Demeter](./codex/en/maintainability.md#law-of-demeter) | [Maintainability](./codex/en/maintainability.md) | Code that reaches through other objects' internals breaks when anything in the chain changes. |
| `55` | [Jevons Paradox](./codex/en/incentives.md#jevons-paradox) | [Incentives](./codex/en/incentives.md) | Making a resource cheaper to use can increase how much of it is used in total. |
| `56` | [Normal Accident Theory](./codex/en/safety.md#normal-accident-theory) | [Safety](./codex/en/safety.md) | In complex, tightly coupled systems, accidents are built into the structure. |
| `57` | [Broken Windows Theory](./codex/en/safety.md#broken-windows-theory) | [Safety](./codex/en/safety.md) | Visible disorder left unrepaired can signal that standards are optional, inviting more. |
| `58` | [YAGNI](./codex/en/maintainability.md#yagni) | [Maintainability](./codex/en/maintainability.md) | Code built for imagined future needs costs time now and rarely fits the need that arrives. |
| `59` | [KISS Principle](./codex/en/maintainability.md#kiss-principle) | [Maintainability](./codex/en/maintainability.md) | A system has to be simple enough for an ordinary person to fix under bad conditions. |
| `60` | [DRY Principle](./codex/en/maintainability.md#dry-principle) | [Maintainability](./codex/en/maintainability.md) | Knowledge kept in two places drifts apart, because nothing makes the copies change together. |
| `61` | [Theory of Constraints](./codex/en/performance.md#theory-of-constraints) | [Performance](./codex/en/performance.md) | A system's throughput is set by its single tightest bottleneck. |
| `62` | [Occam's Razor](./codex/en/cognition.md#occams-razor) | [Cognition](./codex/en/cognition.md) | The explanation that needs the fewest unverified assumptions is usually the right one. |
| `63` | [Single Responsibility Principle](./codex/en/maintainability.md#single-responsibility-principle) | [Maintainability](./codex/en/maintainability.md) | A module serving two groups gets conflicting change requests from both. |
| `64` | [Principle of Least Astonishment](./codex/en/interaction.md#principle-of-least-astonishment) | [Interaction](./codex/en/interaction.md) | Behavior that surprises users costs more than behavior that is slightly worse but expected. |
| `65` | [Second-System Effect](./codex/en/systems.md#second-system-effect) | [Systems](./codex/en/systems.md) | After a first success, designers tend to pack the ideas they deferred into the second system. |
| `66` | [Moore's Law](./codex/en/performance.md#moores-law) | [Performance](./codex/en/performance.md) | The number of transistors on a chip at lowest cost per part doubles about every two years. |
| `67` | [Amara's Law](./codex/en/estimation.md#amaras-law) | [Estimation](./codex/en/estimation.md) | New technology is overrated in its first years and underrated over a decade. |
| `68` | [The Bitter Lesson](./codex/en/systems.md#the-bitter-lesson) | [Systems](./codex/en/systems.md) | In AI, general methods that scale with compute have, in the long run, beaten hand-coded human knowledge. |
| `69` | [Metcalfe's Law](./codex/en/systems.md#metcalfes-law) | [Systems](./codex/en/systems.md) | Each new node adds value to every existing one, so a network's value outgrows its size. |
| `70` | [Ringelmann Effect](./codex/en/organization.md#ringelmann-effect) | [Organization](./codex/en/organization.md) | Each person contributes less as a group grows, most of all when no one can see who did what. |
| `71` | [Shirky Principle](./codex/en/incentives.md#shirky-principle) | [Incentives](./codex/en/incentives.md) | Institutions tend to keep alive the problem they exist to solve. |
| `72` | [Error Budget](./codex/en/operations.md#error-budget) | [Operations](./codex/en/operations.md) | An SLO below 100% leaves a measurable allowance of failure, and that allowance can be spent. |
| `73` | [Toil](./codex/en/operations.md#toil) | [Operations](./codex/en/operations.md) | Manual, repetitive operational work grows with the service and, left unchecked, crowds out engineering. |
| `74` | [Blameless Postmortem](./codex/en/operations.md#blameless-postmortem) | [Operations](./codex/en/operations.md) | Punishing the person nearest a failure teaches people to hide what they did. |
| `75` | [Working Backwards](./codex/en/decision.md#working-backwards) | [Decision](./codex/en/decision.md) | Teams that start from a solution often build things no customer needed; starting from the announcement exposes that early. |
| `76` | [Disagree and Commit](./codex/en/decision.md#disagree-and-commit) | [Decision](./codex/en/decision.md) | Waiting for everyone to agree is often slower than committing and correcting course if the call turns out wrong. |
| `77` | [You Build It, You Run It](./codex/en/operations.md#you-build-it-you-run-it) | [Operations](./codex/en/operations.md) | When the team that writes a service also operates it, the cost of every operational weakness lands on the people who can fix it. |
| `78` | [Static Stability](./codex/en/distributed-systems.md#static-stability) | [Distributed Systems](./codex/en/distributed-systems.md) | A system that has to take new action to survive a failure depends on that action succeeding at the moment things are going wrong. |
| `79` | [Avoid Fallback](./codex/en/distributed-systems.md#avoid-fallback) | [Distributed Systems](./codex/en/distributed-systems.md) | A fallback path runs only after something has already failed, so the least-tested code in the system runs under the worst conditions. |
| `80` | [Constant Work](./codex/en/distributed-systems.md#constant-work) | [Distributed Systems](./codex/en/distributed-systems.md) | A system whose work grows with the number of changes or failures does the most work exactly when it has the least headroom. |
| `81` | [Mechanisms, Not Good Intentions](./codex/en/organization.md#mechanisms-not-good-intentions) | [Organization](./codex/en/organization.md) | Asking people to try harder after a failure changes little, because the failure happened to people who were already trying. |
| `82` | [Andon (Stop the Line)](./codex/en/operations.md#andon-stop-the-line) | [Operations](./codex/en/operations.md) | Letting anyone who sees an abnormality stop the line keeps a defect from traveling downstream, where it costs more to find and fix. |
| `83` | [Five Whys](./codex/en/operations.md#five-whys) | [Operations](./codex/en/operations.md) | The first answer to "why did this fail" is usually a symptom, and fixing a symptom leaves the cause in place to fail again. |
| `84` | [Chaos Engineering](./codex/en/operations.md#chaos-engineering) | [Operations](./codex/en/operations.md) | Resilience that has never been exercised is a hypothesis, and production will test it whether or not you schedule the test. |
| `85` | [Context, Not Control](./codex/en/organization.md#context-not-control) | [Organization](./codex/en/organization.md) | As an organization grows, rules and approvals tend to scale worse than shared understanding; Netflix's argument is that people given the reasons behind a goal make better local decisions than people given a procedure. |
| `86` | [Approve What Improves Code Health](./codex/en/maintainability.md#approve-what-improves-code-health) | [Maintainability](./codex/en/maintainability.md) | Holding every change to a standard of perfection makes review slow, and slow review leaves the codebase worse, not better. |
| `87` | [Beyoncé Rule](./codex/en/maintainability.md#beyoncé-rule) | [Maintainability](./codex/en/maintainability.md) | In a shared codebase, the behavior no test checks is the behavior that changes without warning. |
| `88` | [Churn Rule](./codex/en/organization.md#churn-rule) | [Organization](./codex/en/organization.md) | When the team that changes shared infrastructure can push the migration onto its users, the cost of the change multiplies by the number of users. |
| `89` | [Fixed Time, Variable Scope](./codex/en/estimation.md#fixed-time-variable-scope) | [Estimation](./codex/en/estimation.md) | When scope is fixed and time is not, the date slips and the scope stays; fixing the time instead forces a choice about what matters. |
| `90` | [Strangler Fig](./codex/en/maintainability.md#strangler-fig) | [Maintainability](./codex/en/maintainability.md) | Replacing a live system piece by piece around its edges is usually safer than replacing it all at once. |
| `91` | [Choose Boring Technology](./codex/en/decision.md#choose-boring-technology) | [Decision](./codex/en/decision.md) | Every unfamiliar technology a team adopts brings unknown failure modes and a permanent operating cost, and a team can afford only a few of them. |
| `92` | [Technical Debt](./codex/en/maintainability.md#technical-debt) | [Maintainability](./codex/en/maintainability.md) | Code shipped before the team fully understands the problem charges extra on later changes to that code until someone rewrites it. |
| `93` | [Lehman's Laws of Software Evolution](./codex/en/maintainability.md#lehmans-laws-of-software-evolution) | [Maintainability](./codex/en/maintainability.md) | A program in real use must keep changing or grow less useful, and each change makes it more complex unless work is spent to simplify it. |
| `94` | [Bus Factor](./codex/en/organization.md#bus-factor) | [Organization](./codex/en/organization.md) | The fewer people who can keep a system running, the more its future depends on each of them staying. |
| `95` | [Pesticide Paradox](./codex/en/maintainability.md#pesticide-paradox) | [Maintainability](./codex/en/maintainability.md) | Every way of finding bugs leaves behind the bugs it cannot find, so a test suite that never changes finds fewer and fewer. |
| `96` | [Narratives, Not Slides](./codex/en/decision.md#narratives-not-slides) | [Decision](./codex/en/decision.md) | An argument cut down to slides and bullets loses the links between its points, so the gaps and warnings that prose would have exposed pass through the review unnoticed. |
| `97` | [One-Version Rule](./codex/en/maintainability.md#one-version-rule) | [Maintainability](./codex/en/maintainability.md) | When consumers may choose which version of a shared dependency to use, each choice becomes a conflict for someone who never made it. |
| `98` | [Genchi Genbutsu (Go and See)](./codex/en/decision.md#genchi-genbutsu-go-and-see) | [Decision](./codex/en/decision.md) | Decisions made from reports drift away from what is actually happening, because each layer of summary drops the detail that did not fit its form. |
| `99` | [Believability-Weighted Decisions](./codex/en/decision.md#believability-weighted-decisions) | [Decision](./codex/en/decision.md) | When a group counts every opinion the same, or defers to rank, the people who have actually done the thing before are outvoted by those who have not. |
| `100` | [Braintrust (Notes Without Authority)](./codex/en/organization.md#braintrust-notes-without-authority) | [Organization](./codex/en/organization.md) | Feedback from people who can overrule the owner gets defended against rather than used; peers with no power to impose a fix can be candid, and the owner can afford to hear them. |
| `101` | [Brandolini's Law](./codex/en/cognition.md#brandolinis-law) | [Cognition](./codex/en/cognition.md) | Refuting a false claim takes far more effort than making it, so a stream of cheap claims can swamp the people who have to check them. |
| `102` | [Automation Bias](./codex/en/cognition.md#automation-bias) | [Cognition](./codex/en/cognition.md) | People working with an automated aid tend to let it stand in for their own checking: they miss what it fails to flag and follow it when it is wrong. |
| `103` | [Small Changes](./codex/en/maintainability.md#small-changes) | [Maintainability](./codex/en/maintainability.md) | The larger a change sent for review, the less closely each line is read: defects slip through and the change waits longer for a first look. |
| `104` | [Programming as Theory Building](./codex/en/maintainability.md#programming-as-theory-building) | [Maintainability](./codex/en/maintainability.md) | A program's design lives in the heads of the people who built it, and the code and documents carry only part of it, so once those people are gone, changes tend to erode the design even with full documentation in hand. |
| `105` | [Test Oracle Problem](./codex/en/maintainability.md#test-oracle-problem) | [Maintainability](./codex/en/maintainability.md) | A test can only catch a wrong answer if something independent of the code knows the right one, and for many programs nothing does. |
| `106` | [The Lethal Trifecta](./codex/en/security.md#the-lethal-trifecta) | [Security](./codex/en/security.md) | An AI agent that can read private data, takes in content from outside and can send data out can be steered into leaking that data by whoever wrote the content. |
| `107` | [Cost of Delay](./codex/en/decision.md#cost-of-delay) | [Decision](./codex/en/decision.md) | Work gets ordered by size, by gut feel or by whoever asks loudest, while what each item loses every week it waits goes uncounted, so the most valuable work often waits behind the merely visible. |
| `108` | [The Last Responsible Moment](./codex/en/decision.md#the-last-responsible-moment) | [Decision](./codex/en/decision.md) | Commit too early and a guess hardens into the design; wait too long and an option quietly expires, so the decision gets made by default without anyone making it. |
| `109` | [Pre-Mortem](./codex/en/decision.md#pre-mortem) | [Decision](./codex/en/decision.md) | People who doubt a plan the team has already committed to tend to keep quiet; asking them to explain a failure that has already happened draws the doubts out. |
| `110` | [Wicked Problems](./codex/en/decision.md#wicked-problems) | [Decision](./codex/en/decision.md) | For some problems, working out what the problem is and choosing a solution are the same act, so the requirements cannot be settled before the design starts and there is no point at which the problem is done. |
| `111` | [Most Ideas Fail](./codex/en/decision.md#most-ideas-fail) | [Decision](./codex/en/decision.md) | In online controlled experiments at large web companies, most ideas that survived the team's own pruning do nothing or make things worse once they are measured, and experts tend to be poor at telling in advance which ones. |
| `112` | [Kingman's Formula](./codex/en/performance.md#kingmans-formula) | [Performance](./codex/en/performance.md) | As a server's utilization approaches 100%, the time work spends waiting for it climbs steeply, and variability in arrivals and service multiplies the climb. |
| `113` | [Maker's Schedule, Manager's Schedule](./codex/en/organization.md#makers-schedule-managers-schedule) | [Organization](./codex/en/organization.md) | People who make things need long unbroken blocks of time, and a calendar run in one-hour slots breaks those blocks into pieces too small to use. |
| `114` | [McNamara Fallacy](./codex/en/decision.md#mcnamara-fallacy) | [Decision](./codex/en/decision.md) | Decisions drift toward whatever can be counted, until what cannot be counted is treated as if it did not exist. |
| `115` | [Twyman's Law](./codex/en/cognition.md#twymans-law) | [Cognition](./codex/en/cognition.md) | When real effects that large are rare, a metric that moves surprisingly far is more often a bug in the measurement or the analysis than a real effect. |
| `116` | [Psychological Safety](./codex/en/organization.md#psychological-safety) | [Organization](./codex/en/organization.md) | A team learns when its members admit mistakes, ask for help and disagree, and they do that far more readily when they believe it is safe to. |
| `117` | [End-to-End Arguments](./codex/en/distributed-systems.md#end-to-end-arguments) | [Distributed Systems](./codex/en/distributed-systems.md) | A function that only the endpoints can get fully right has to be built at the endpoints anyway, so building it into the layers below mostly adds cost. |
| `118` | [Rule of Least Power](./codex/en/maintainability.md#rule-of-least-power) | [Maintainability](./codex/en/maintainability.md) | The more powerful the language that data, configuration or rules are written in, the less anything else can analyse, transform or reuse them. |
| `119` | [Wheel of Reincarnation](./codex/en/systems.md#wheel-of-reincarnation) | [Systems](./codex/en/systems.md) | Hardware added to take one job off the main processor gains features one cheap step at a time until it is a general-purpose computer itself; then it either gets a helper of its own or is folded back into the main processor, and the cycle starts again. |
| `120` | [Zero-One-Infinity Rule](./codex/en/maintainability.md#zero-one-infinity-rule) | [Maintainability](./codex/en/maintainability.md) | A cap on how many of something a design allows, set at some number above one with no reason behind it, is a special case users have to memorise and that a real need will eventually hit. |
| `121` | [Heisenbug Hypothesis](./codex/en/distributed-systems.md#heisenbug-hypothesis) | [Distributed Systems](./codex/en/distributed-systems.md) | Software that has been tested and has run in production for a while fails, by Jim Gray's conjecture, mostly on rare conditions of timing, load or hardware, so a retry from a clean state often succeeds; the bugs that fail every time are the ones redundancy cannot hide. |
| `122` | [Synchronization of Periodic Messages](./codex/en/distributed-systems.md#synchronization-of-periodic-messages) | [Distributed Systems](./codex/en/distributed-systems.md) | Periodic work on separate machines (timers, polls, routing updates, retries, scheduled jobs) does not stay spread out on its own; weak coupling and shared triggers pull it into step, and the switch from smooth to spiky load is abrupt. |
| `123` | [No Silver Bullet](./codex/en/estimation.md#no-silver-bullet) | [Estimation](./codex/en/estimation.md) | The hard part of software is working out the concepts it embodies, not writing them down, so no single tool or method that only eases the writing can give a tenfold gain on its own within a decade. |
| `124` | [Dogfooding](./codex/en/operations.md#dogfooding) | [Operations](./codex/en/operations.md) | People who build a product but do not use it every day never run into the defects and friction that daily use turns up, so their customers find them first. |
| `125` | [Bad Fix Injection](./codex/en/maintainability.md#bad-fix-injection) | [Maintainability](./codex/en/maintainability.md) | A fix is made from where the failure shows, often by someone who does not know the code, so a sizeable share of fixes leave the bug partly in place or bring in a new one. |
| `126` | [Mum Effect](./codex/en/organization.md#mum-effect) | [Organization](./codex/en/organization.md) | People who know a project is in trouble tend to leave it out of their status reports, so the bad news reaches the people who could change course late or not at all. |
| `127` | [Infant Mortality of Change](./codex/en/operations.md#infant-mortality-of-change) | [Operations](./codex/en/operations.md) | In complex equipment, failures cluster right after someone touches it (an overhaul, a part swap) rather than as it ages, and in software most outages are set off by a change (a deploy, a configuration push); so even work meant to prevent failure can make a system less reliable for a while. |
| `128` | [ELIZA Effect](./codex/en/interaction.md#eliza-effect) | [Interaction](./codex/en/interaction.md) | People read understanding into a program that only keeps a conversation going, and then credit it with knowledge and judgement it does not have. |
| `129` | [Eternal September](./codex/en/organization.md#eternal-september) | [Organization](./codex/en/organization.md) | When newcomers arrive faster than a community can teach them its norms, the norms stop being passed on and begin to fade. |
| `130` | [Incentive Compatibility](./codex/en/incentives.md#incentive-compatibility) | [Incentives](./codex/en/incentives.md) | When a shared allocator hands out resources according to what each user reports about their own needs, the reports drift toward whatever wins the most, unless telling the truth is each user's best move. |
| `131` | [Tragedy of the Commons](./codex/en/incentives.md#tragedy-of-the-commons) | [Incentives](./codex/en/incentives.md) | When a resource is open to everyone and nobody manages it, each user keeps the whole gain from using a little more while the cost is spread over all of them, so use keeps growing until the resource is worse for everyone. |
| `132` | [Optimizer's Curse](./codex/en/decision.md#optimizers-curse) | [Decision](./codex/en/decision.md) | When you choose the best-looking option from several noisy estimates, the winner's estimate is biased high even if every estimate was honest, so what you chose will on average do worse than the number that chose it. |
| `133` | [Metastable Failures](./codex/en/distributed-systems.md#metastable-failures) | [Distributed Systems](./codex/en/distributed-systems.md) | A system run efficiently below its advertised capacity can be knocked by a brief trigger into an overload that its own retries, cache misses or failovers keep going after the trigger is gone, until someone pushes hard enough to break it, by shedding load, turning retries off or rebooting. |
| `134` | [Rough Consensus and Running Code](./codex/en/decision.md#rough-consensus-and-running-code) | [Decision](./codex/en/decision.md) | When a group that nobody commands settles a design by counting heads, a valid technical objection can lose to numbers without ever being answered, and the design keeps the flaw. |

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
