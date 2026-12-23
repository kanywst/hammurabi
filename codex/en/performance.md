<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[Back to the index](../../README.md) · [日本語](../ja/performance.md)

# Performance

[Decision](./decision.md) (17 laws) · [Cognition](./cognition.md) (11 laws) · [Estimation](./estimation.md) (5 laws) · [Systems](./systems.md) (12 laws) · [Distributed Systems](./distributed-systems.md) (12 laws) · [Performance](./performance.md) (8 laws) · [Maintainability](./maintainability.md) (22 laws) · [Safety](./safety.md) (6 laws) · [Security](./security.md) (3 laws) · [Organization](./organization.md) (19 laws) · [Incentives](./incentives.md) (6 laws) · [Interaction](./interaction.md) (4 laws) · [Operations](./operations.md) (9 laws)

| § | Law | Category | The core idea |
| --- | --- | --- | --- |
| `18` | [Amdahl's Law](#amdahls-law) | [Performance](./performance.md) | Speeding up one part of a system barely helps when the bottleneck is somewhere else. |
| `34` | [Premature Optimization](#premature-optimization) | [Performance](./performance.md) | Optimizing before measuring spends effort on code that isn't the bottleneck. |
| `37` | [Little's Law](#littles-law) | [Performance](./performance.md) | In a stable system, the average number of items inside equals arrival rate times average time spent. |
| `41` | [Wirth's Law](#wirths-law) | [Performance](./performance.md) | Software gets slower faster than hardware gets faster. |
| `51` | [Gustafson's Law](#gustafsons-law) | [Performance](./performance.md) | When the problem grows with the machine, parallel speedup keeps growing nearly linearly. |
| `61` | [Theory of Constraints](#theory-of-constraints) | [Performance](./performance.md) | A system's throughput is set by its single tightest bottleneck. |
| `66` | [Moore's Law](#moores-law) | [Performance](./performance.md) | The number of transistors on a chip at lowest cost per part doubles about every two years. |
| `112` | [Kingman's Formula](#kingmans-formula) | [Performance](./performance.md) | As a server's utilization approaches 100%, the time work spends waiting for it climbs steeply, and variability in arrivals and service multiplies the climb. |

## Amdahl's Law

`§ 18` · Performance · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/amdahls-law/)

- **Concept:** Speeding up one part of a system barely helps when the bottleneck is somewhere else.
- **Keep in mind:** Find the bottleneck before you speed anything up
- **Mechanism:** If a fraction s of the work cannot be parallelized or sped up, the whole job can never run faster than 1/s, however much the rest improves. With 5% serial work, even infinite processors give at most a 20× speedup. Effort spent on the parallel part has diminishing returns, and the serial part sets the ceiling.
- **Counter:** **Gustafson's Law** — when the problem grows with the machine, the serial fraction shrinks and speedup keeps climbing.
- **Guideline:** Profile first; time usually concentrates in a small part of the code, often around 1% of it taking 90% of the time. Optimize that part only, and ignore the rest.
- **Source:** Gene Amdahl, *Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities* (AFIPS, 1967). — [source ↗](https://doi.org/10.1145/1465482.1465560)
- **See also:** [Gustafson's Law](#gustafsons-law) · [Premature Optimization](#premature-optimization) · [Theory of Constraints](#theory-of-constraints) · [No Silver Bullet](./estimation.md#no-silver-bullet)

## Premature Optimization

`§ 34` · Performance · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/premature-optimization/)

- **Concept:** Optimizing before measuring spends effort on code that isn't the bottleneck.
- **Keep in mind:** Tune only what you measured; decide early only what you cannot tune later
- **Mechanism:** Knuth's full sentence is: "We should forget about small efficiencies, say about 97% of the time: premature optimization is the root of all evil. Yet we should not pass up our opportunities in that critical 3%." Intuition about where time goes is usually wrong, so effort spent before measuring lands on code that is not hot. It adds complexity, and by entangling hot and cold paths it makes the real optimization harder to do later.
- **Counter:** **Performance Is Architecture** — some performance is set by early design (data layout, number of round trips, sync vs async) and cannot be profiled in later; for those decisions, think about speed before there is anything to measure.
- **Guideline:** Write the obvious code first. Only optimize hot paths that a profiler proves are bottlenecks. Leave the other 97% of the code simple — that's where the next maintainer will live.
- **In practice:** For years GTA Online took minutes to load. In 2021 a player who goes by t0st profiled it and found that almost all the time went to two plain pieces of code: a parser that called sscanf, and through it strlen, again and again over a 10 MB JSON file, and a duplicate check that compared each of 63,000 items against every item before it. Patching just those two spots cut his load time from about six minutes to 1 minute 50 seconds, and Rockstar shipped a fix in March 2021. [account ↗](https://nee.lv/2021/02/28/How-I-cut-GTA-Online-loading-times-by-70/)
- **Source:** Donald E. Knuth, *Structured Programming with go to Statements* (Computing Surveys, 1974). Jon Bentley, "Bumper-Sticker Computer Science", *Programming Pearls* (CACM 28(9), September 1985) — Michael Jackson's two rules of program optimization, as quoted there: "Don't do it." and, for experts only, "Don't do it yet." A blunter rule than Knuth's, which allows optimizing once measurement shows the critical 3%. — [source ↗](https://doi.org/10.1145/356635.356640)
- **See also:** [Amdahl's Law](#amdahls-law) · [Pareto Principle](./decision.md#pareto-principle)

## Little's Law

`§ 37` · Performance · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/littles-law/)

- **Concept:** In a stable system, the average number of items inside equals arrival rate times average time spent.
- **Keep in mind:** To finish faster, start less
- **Mechanism:** In any stable system, the average number of items in the system (L) equals the average arrival rate (λ) times the average time each item spends in it (W): **L = λW**. It holds regardless of arrival distribution or service discipline.
- **Counter:** **Utilization** — cut work-in-progress too far and servers sit idle between arrivals; throughput drops and the work you refused still has to be done somewhere.
- **Guideline:** To cut time-in-system without adding capacity, start less work: cap work-in-progress and shed, reject or defer what exceeds the cap, so the excess is refused quickly instead of queuing slowly. A cap without shedding just moves the queue somewhere you are not measuring.
- **In practice:** Netflix used to configure fixed concurrency limits for its services through laborious performance testing, and in auto-scaling systems those limits went stale, so a service could fall over instead of shedding excess load. Its open-source concurrency-limits library instead derives each service's limit from Little's Law, limit = average RPS × average latency, and adjusts it at runtime from measured latency. [account ↗](https://github.com/Netflix/concurrency-limits)
- **Source:** John D. C. Little, *A Proof for the Queuing Formula L = λW* (Operations Research, 1961). — [source ↗](https://doi.org/10.1287/opre.9.3.383)
- **See also:** [The Tail at Scale](./distributed-systems.md#the-tail-at-scale) · [Theory of Constraints](#theory-of-constraints) · [Small Changes](./maintainability.md#small-changes) · [Cost of Delay](./decision.md#cost-of-delay) · [Kingman's Formula](#kingmans-formula) · [Maker's Schedule, Manager's Schedule](./organization.md#makers-schedule-managers-schedule)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/littles-law-en-dark.svg">
  <img alt="A queue with arrival rate lambda, L items in the system, and time W spent in it" src="../../assets/diagrams/littles-law-en-light.svg">
</picture>

L = λW binds the three quantities, so you cannot move one without moving another. Arrival rate is set by your users, not by you. That leaves one lever you actually control: cap the work in progress, and latency falls out of the arithmetic — no faster server required.

## Wirth's Law

`§ 41` · Performance · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/wirths-law/)

- **Concept:** Software gets slower faster than hardware gets faster.
- **Keep in mind:** Treat faster hardware as a budget to protect, not to spend
- **Mechanism:** "Software is getting slower more rapidly than hardware becomes faster." Each hardware gain is absorbed by added abstraction layers, features, and carelessness, so user-perceived speed stays flat or worsens.
- **Counter:** **Programmer Time Over Machine Time** — hardware is cheap and engineers are not; much of the "bloat" is abstraction that let a feature ship in weeks instead of months.
- **Guideline:** Treat the speed a faster machine buys you as a budget to protect, not a license to spend. Set a performance budget and fail the build when a release regresses against it.
- **Source:** Niklaus Wirth, *A Plea for Lean Software* (IEEE Computer, February 1995) — where Wirth quotes the line as "Reiser's law", crediting his colleague Martin Reiser; the name Wirth's Law was attached later. — [source ↗](https://doi.org/10.1109/2.348001)
- **See also:** [Jevons Paradox](./incentives.md#jevons-paradox) · [Moore's Law](#moores-law)

## Gustafson's Law

`§ 51` · Performance · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/gustafsons-law/)

- **Concept:** When the problem grows with the machine, parallel speedup keeps growing nearly linearly.
- **Keep in mind:** Ask whether the problem grows with the machine
- **Mechanism:** For a fixed time budget, a larger machine lets you solve a proportionally larger problem, so the serial fraction shrinks with scale and speedup grows near-linearly — the optimistic counterpart to Amdahl's fixed-workload pessimism.
- **Counter:** **Amdahl's Law** — for a fixed-size workload, the serial fraction still hard-caps speedup.
- **Guideline:** Before justifying more cores, ask whether the problem size grows with the hardware. If the workload is fixed, reason with Amdahl; if it scales, Gustafson applies.
- **In practice:** In a 2023 paper, AMD engineers ran rocHPL, their Linpack implementation for the Frontier supercomputer, on 1 to 128 nodes of Frontier's early-access system Crusher. At each node count they grew the problem size N to fill the GPUs' memory again, rather than holding it fixed. Performance went from 153 TFLOPS on one node to 17.75 PFLOPS on 128 nodes, over 90% weak-scaling efficiency. [account ↗](https://arxiv.org/abs/2304.10397)
- **Source:** John L. Gustafson, *Reevaluating Amdahl's Law* (Communications of the ACM, 1988). — [source ↗](https://doi.org/10.1145/42411.42415)
- **See also:** [Amdahl's Law](#amdahls-law) · [Moore's Law](#moores-law)

## Theory of Constraints

`§ 61` · Performance · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/theory-of-constraints/)

- **Concept:** A system's throughput is set by its single tightest bottleneck.
- **Keep in mind:** Improve the bottleneck first, because everything else is waiting on it
- **Mechanism:** Every chain has one weakest link. Improvement anywhere else raises local efficiency while total throughput stays flat — and often makes things worse, because the faster upstream stage simply piles more work in front of the real bottleneck.
- **Counter:** **The Constraint Moves** — relieve one and another takes its place, so a process permanently optimized around yesterday's bottleneck starves at the new one.
- **Guideline:** Find the constraint, exploit it fully before you buy capacity, and subordinate every other stage to it. Then measure again — you have just created a different bottleneck somewhere else.
- **In practice:** In 2001 the Marine Corps Maintenance Center in Albany, Georgia, was overhauling five MK-48 heavy haulers a month against demand for ten, and nearly every shop was thought to be a bottleneck. A Theory of Constraints analysis found enough physical capacity; the real constraint was a push scheduling policy that released work regardless of resource status. After switching to pull scheduling, MK-48 repair cycle time fell from an average of 167 days to 58. [account ↗](https://www.dbrmfg.co.nz/Critical%20Chain%20in%20Marine%20Corps%20Depot.pdf)
- **Source:** Eliyahu M. Goldratt & Jeff Cox, *The Goal: A Process of Ongoing Improvement* (North River Press, 1984). — [source ↗](https://en.wikipedia.org/wiki/Theory_of_constraints)
- **See also:** [Amdahl's Law](#amdahls-law) · [Little's Law](#littles-law) · [Cost of Delay](./decision.md#cost-of-delay) · [Kingman's Formula](#kingmans-formula)

## Moore's Law

`§ 66` · Performance · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/moores-law/)

- **Concept:** The number of transistors on a chip at lowest cost per part doubles about every two years.
- **Keep in mind:** Don't count on next year's hardware to save the design
- **Mechanism:** Moore's observation was economic rather than physical: the component count giving the lowest cost per component doubles about every two years. It held for half a century and quietly underwrote every plan that assumed hardware would rescue it — but single-thread performance stopped following it once Dennard scaling ended around 2005.
- **Counter:** **Wirth's Law** — the gains get spent rather than banked, and clock speed stopped rising long before transistor counts did.
- **Guideline:** Do not budget for the hardware bailing out a design. If the workload is single-threaded and latency-bound, next year's machine will not save it — you have to parallelize it or do less work.
- **Source:** Gordon E. Moore, *Cramming More Components onto Integrated Circuits* (Electronics, 19 April 1965; reprinted in IEEE Solid-State Circuits Society Newsletter, 2006, which is what this links to), which projected a doubling every year; Moore revised it to every two years in *Progress in Digital Integrated Electronics* (IEDM, 1975). — [source ↗](https://doi.org/10.1109/N-SSC.2006.4785860)
- **See also:** [Wirth's Law](#wirths-law) · [Gustafson's Law](#gustafsons-law) · [The Bitter Lesson](./systems.md#the-bitter-lesson) · [Wheel of Reincarnation](./systems.md#wheel-of-reincarnation)

## Kingman's Formula

`§ 112` · Performance · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/kingmans-formula/)

- **Concept:** As a server's utilization approaches 100%, the time work spends waiting for it climbs steeply, and variability in arrivals and service multiplies the climb.
- **Keep in mind:** Keep headroom wherever someone is waiting on the answer
- **Mechanism:** Kingman's approximation for the mean wait in a single-server queue (G/G/1) is **E(Wq) ≈ (ρ/(1−ρ)) · ((ca² + cs²)/2) · τ**, where ρ is utilization, ca and cs are the coefficients of variation of arrival and service times, and τ is the mean service time; it is also called the VUT equation, after its three factors. The utilization term does the damage: ρ/(1−ρ) is 4 at 80%, 9 at 90% and 19 at 95%, so going from 90% to 95% busy roughly doubles the wait with nothing else changed. Those multipliers, like the formula, are for one server; a pool of several servers sharing a queue keeps the wait short up to a higher utilization before it starts to climb. Variability multiplies it, so bursty arrivals and uneven job sizes lengthen the wait at any load. The approximation is generally accurate, and most accurate for a system close to saturation. Little's Law says L = λW but not why W grows; Kingman's formula shows where the growth comes from. The same arithmetic plausibly applies to people: a team whose every hour is booked tends to make every new request wait. That is an inference from the model, not something Kingman measured.
- **Counter:** **Headroom Costs Money** — spare capacity is paid for whether or not anyone uses it, so whoever owns the budget pushes utilization up, and often rightly; the Google SRE book says "Efficient use of resources is important any time a service cares about money." and treats provisioning as a large lever on a service's total cost, so where a slower answer costs little, running hotter frees money for work that matters more.
- **Guideline:** For anything latency-sensitive (a service, a shared build runner, the on-call engineer), set a utilization ceiling below saturation (well below for a single server or a single person; a pool of interchangeable workers can run closer to full) and add capacity or shed load when you cross it, not after latency has already spiked. Cut variability too: smaller, more uniform jobs wait less at the same load. Set the ceiling by weighing what a slower answer costs against what the idle capacity costs, and raise it where waiting is cheap.
- **In practice:** In February 2026 DNSimple described version 10 of erldns, its authoritative DNS server: when scheduler utilization goes above 90%, the server reduces the rate at which it accepts work. The post asks why not push for 100% utilization and answers with Kingman's formula, saying queueing latency grows hyperbolically with utilization, so the 90% ceiling is a deliberate trade-off to stay away from the latency cliff. [account ↗](https://blog.dnsimple.com/2026/02/erldns-v10-release/)
- **Source:** J. F. C. Kingman, *The single server queue in heavy traffic* (Mathematical Proceedings of the Cambridge Philosophical Society, 1961) — the heavy-traffic approximation for the mean wait in a single-server queue. Beyer, Jones, Petoff & Murphy (eds.), *Site Reliability Engineering* (O'Reilly, 2016), Introduction, "Efficiency and Performance" — the counter, the pressure to use resources efficiently. — [source ↗](https://doi.org/10.1017/S0305004100036094)
- **See also:** [Little's Law](#littles-law) · [Theory of Constraints](#theory-of-constraints) · [The Tail at Scale](./distributed-systems.md#the-tail-at-scale) · [Parkinson's Law](./organization.md#parkinsons-law) · [Maker's Schedule, Manager's Schedule](./organization.md#makers-schedule-managers-schedule) · [Synchronization of Periodic Messages](./distributed-systems.md#synchronization-of-periodic-messages) · [Metastable Failures](./distributed-systems.md#metastable-failures)
