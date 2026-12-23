<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[Back to the index](../../README.md) · [日本語](../ja/safety.md)

# Safety

[Decision](./decision.md) (17 laws) · [Cognition](./cognition.md) (11 laws) · [Estimation](./estimation.md) (5 laws) · [Systems](./systems.md) (12 laws) · [Distributed Systems](./distributed-systems.md) (13 laws) · [Performance](./performance.md) (8 laws) · [Maintainability](./maintainability.md) (22 laws) · [Safety](./safety.md) (6 laws) · [Security](./security.md) (3 laws) · [Organization](./organization.md) (20 laws) · [Incentives](./incentives.md) (6 laws) · [Interaction](./interaction.md) (4 laws) · [Operations](./operations.md) (9 laws)

| § | Law | Category | The core idea |
| --- | --- | --- | --- |
| `02` | [Normalization of Deviance](#normalization-of-deviance) | [Safety](./safety.md) | A broken rule that causes no immediate harm quietly becomes the new normal. |
| `28` | [Murphy's Law](#murphys-law) | [Safety](./safety.md) | Given enough time and traffic, a failure mode that can happen eventually will. |
| `33` | [Swiss Cheese Model](#swiss-cheese-model) | [Safety](./safety.md) | Every safeguard has holes; accidents happen when the holes in several layers line up. |
| `48` | [Ironies of Automation](#ironies-of-automation) | [Safety](./safety.md) | Automation leaves people only the hardest cases, after their skills have faded from disuse. |
| `56` | [Normal Accident Theory](#normal-accident-theory) | [Safety](./safety.md) | In complex, tightly coupled systems, accidents are built into the structure. |
| `57` | [Broken Windows Theory](#broken-windows-theory) | [Safety](./safety.md) | Visible disorder left unrepaired can signal that standards are optional, inviting more. |

## Normalization of Deviance

`§ 02` · Safety · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/normalization-of-deviance/)

- **Concept:** A broken rule that causes no immediate harm quietly becomes the new normal.
- **Keep in mind:** An exception that caused no harm is not proof that it is safe
- **Mechanism:** Vaughan found no rule-breaking villains at NASA. Each time O-ring erosion appeared and the shuttle came back safely, engineers documented it, judged it acceptable, and widened what counted as acceptable for the next flight. Every step was reasoned and signed off. The deviation became the standard through the organization's normal process, which is why nobody felt they were taking a risk.
- **Counter:** **Error Budget** — not every deviation is a precursor; a team that investigates every one stops shipping and starts ignoring the investigations, so an agreed allowance keeps the real alarms visible.
- **Guideline:** When a check fails and you ship anyway, write down who decided, why, and when it will be reviewed. In postmortems, ask which past exceptions made this one look normal.
- **In practice:** The board that investigated the 2003 loss of Space Shuttle Columbia found that foam had been shed on many earlier flights, with left bipod ramp foam lost on 10 percent of the flights with visible evidence, and that NASA had come to treat it as normal. When a large piece of bipod foam struck the booster on STS-112 in October 2002, management did not classify it as an In-Flight Anomaly and downgraded it to an "action" item. [account ↗](https://govinfo.library.unt.edu/caib/news/report/pdf/vol1/chapters/chapter8.pdf)
- **Source:** Diane Vaughan, *The Challenger Launch Decision: Risky Technology, Culture, and Deviance at NASA* (University of Chicago Press, 1996; enlarged edition 2016, which is what this links to) — where the term is coined, from the Challenger O-ring decisions. — [source ↗](https://www.press.uchicago.edu/ucp/books/book/chicago/C/bo22781921.html)
- **See also:** [Swiss Cheese Model](#swiss-cheese-model) · [Normal Accident Theory](#normal-accident-theory) · [Boy Scout Rule](./maintainability.md#boy-scout-rule) · [Normalcy Bias](./cognition.md#normalcy-bias) · [Broken Windows Theory](#broken-windows-theory) · [Blameless Postmortem](./operations.md#blameless-postmortem) · [Error Budget](./operations.md#error-budget) · [Andon (Stop the Line)](./operations.md#andon-stop-the-line) · [Mum Effect](./organization.md#mum-effect)

## Murphy's Law

`§ 28` · Safety · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/murphys-law/)

- **Concept:** Given enough time and traffic, a failure mode that can happen eventually will.
- **Keep in mind:** Build the failure path as if it will run, because in time it will
- **Mechanism:** The popular form is "Anything that can go wrong, will go wrong." Given enough time, traffic, or unexpected input, every latent failure mode eventually fires. Engineers who design only for the happy path build systems that are one network blip away from collapse.
- **Counter:** **Risk Budgeting** — defending against every conceivable failure costs more than some of the failures; rank failure modes by likelihood and cost and accept the cheap, rare ones.
- **Guideline:** Treat every external dependency, retry, and timeout as something that *will* fail in production. Build the failure path before the success path.
- **In practice:** On February 28, 2017, an AWS engineer running a playbook to remove a few servers from an S3 billing subsystem in US-EAST-1 mistyped one input, and the command removed far more servers, including ones the S3 index and placement subsystems depended on. S3 in the region could not serve requests until those subsystems restarted, about four hours later. AWS's fix was to change the tool so it removes capacity more slowly and refuses to take any subsystem below its minimum required capacity. [account ↗](https://aws.amazon.com/message/41926/)
- **Source:** Capt. Edward A. Murphy Jr., USAF Project MX981 (1949); popularized by Maj. John Paul Stapp. Accounts of the original words conflict; see Nick T. Spark, *A History of Murphy's Law* (2006). — [source ↗](https://en.wikipedia.org/wiki/Murphy%27s_law)
- **See also:** [Normalcy Bias](./cognition.md#normalcy-bias) · [Fallacies of Distributed Computing](./distributed-systems.md#fallacies-of-distributed-computing) · [Chaos Engineering](./operations.md#chaos-engineering) · [Pre-Mortem](./decision.md#pre-mortem)

## Swiss Cheese Model

`§ 33` · Safety · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/swiss-cheese-model/)

- **Concept:** Every safeguard has holes; accidents happen when the holes in several layers line up.
- **Keep in mind:** Never stop at the one layer that failed
- **Mechanism:** Every protective layer (review, test, alert, runbook, rollback) has holes. Accidents happen when holes across multiple independent layers happen to align. No single layer can ever be perfect, so resilience comes from layers that fail in independent ways.
- **Counter:** **Normal Accident Theory** — layers are not independent and each one adds interactions of its own; past a point, another safeguard is another way to fail.
- **Guideline:** During an incident review, do not stop at "the one thing that failed." Enumerate every layer that should have caught the failure and ask why each hole was open at exactly that moment. The fix is rarely a single layer; prefer changes that make the layers fail independently of each other.
- **In practice:** On January 31, 2017, a GitLab.com engineer meant to wipe the data directory of a lagging PostgreSQL replica but ran the command on the primary. Then every safeguard turned out to have its own hole: the daily pg_dump backups had been failing because of a version mismatch, the failure emails were rejected so nobody saw them, and disk snapshots were not enabled for the database servers. GitLab restored from a six-hour-old staging snapshot and lost about 5,000 projects, 5,000 comments and 700 user accounts created in that window. [account ↗](https://about.gitlab.com/blog/2017/02/10/postmortem-of-database-outage-of-january-31/)
- **Source:** James Reason, *Human Error* (Cambridge University Press, 1990) — the layered-defenses model; the Swiss-cheese picture of it is from Reason, *Human error: models and management* (BMJ, 2000), which is what this links to. Larouzée & Le Coze (Safety Science, 2020) trace the cheese metaphor to Rob Lee. — [source ↗](https://doi.org/10.1136/bmj.320.7237.768)
- **See also:** [Normalization of Deviance](#normalization-of-deviance) · [Normal Accident Theory](#normal-accident-theory) · [Blameless Postmortem](./operations.md#blameless-postmortem) · [Five Whys](./operations.md#five-whys) · [Automation Bias](./cognition.md#automation-bias) · [The Lethal Trifecta](./security.md#the-lethal-trifecta) · [Heisenbug Hypothesis](./distributed-systems.md#heisenbug-hypothesis)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/swiss-cheese-model-en-dark.svg">
  <img alt="Four defensive layers, each with holes; an incident happens where the holes line up" src="../../assets/diagrams/swiss-cheese-model-en-light.svg">
</picture>

Every layer has holes, and the holes move. The incident is not the failure of one layer — it is the moment four independent holes happen to align. Which is why the fix is rarely the layer that failed last.

## Ironies of Automation

`§ 48` · Safety · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/ironies-of-automation/)

- **Concept:** Automation leaves people only the hardest cases, after their skills have faded from disuse.
- **Keep in mind:** The more you automate, the more people must practise by hand
- **Mechanism:** Automating the routine parts of a task leaves the human only the rarest, hardest exceptions — while their manual skill and situational awareness atrophy from disuse, precisely at the moment a failing automated system hands control back to them.
- **Counter:** **Toil** — keeping people on routine manual work only to keep them practiced has its own cost: repetitive work that scales with load, burns time and invites slips, so the push to automate is real, and the tension is resolved by better human-machine teaming rather than by automating less.
- **Guideline:** Keep operators sharp with regular game-days and hands-on drills, and design handoffs so a human takes over with context, not cold.
- **In practice:** On June 1, 2009, ice crystals likely blocked the pitot probes of Air France flight 447, the speed readings disagreed, and the autopilot disconnected over the Atlantic. The crew's manual inputs destabilized the flight path and they did not recognize the stall that followed. France's BEA listed among the causes an absence of training in manual handling at high altitude. [account ↗](https://bea.aero/fileadmin/uploads/tx_elyextendttnews/presentation.rapport.final.05juillet2012.en_04.pdf)
- **Source:** Lisanne Bainbridge, *Ironies of Automation* (Automatica, 1983). — [source ↗](https://doi.org/10.1016/0005-1098(83)90046-8)
- **See also:** [Normal Accident Theory](#normal-accident-theory) · [Toil](./operations.md#toil) · [Avoid Fallback](./distributed-systems.md#avoid-fallback) · [Automation Bias](./cognition.md#automation-bias)

## Normal Accident Theory

`§ 56` · Safety · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/normal-accident-theory/)

- **Concept:** In complex, tightly coupled systems, accidents are built into the structure.
- **Keep in mind:** Loosen the coupling before you add more safeguards
- **Mechanism:** In systems that are both interactively complex and tightly coupled, small independent failures interact in ways no designer anticipated and propagate faster than operators can intervene — so accidents become a property of the structure, not bad luck. Redundancy can bring failure modes of its own. Scott Sagan notes that "each additional engine on an aircraft both increases the likelihood that the redundant engine will keep the plane in the air if all others fail in flight and increases the probability that a single engine will cause an accident", because "[i]n complex systems, independence in theory (or in design) is not necessarily independence in fact."
- **Counter:** **High-Reliability Organizations** — organizations such as aircraft carriers and air-traffic control run tightly coupled, complex systems with very few accidents, through redundancy, deference to expertise and constant attention to small failures.
- **Guideline:** Reduce coupling — add buffers, timeouts, bulkheads, and circuit breakers — and cut complexity before adding more safety interlocks, which themselves add interactions.
- **Source:** Charles Perrow, *Normal Accidents: Living with High-Risk Technologies* (Basic Books, 1984). Scott D. Sagan, "The Problem of Redundancy Problem: Why More Nuclear Security Forces May Produce Less Nuclear Security" (*Risk Analysis* 24(4), 2004) — redundancy as a source of common-mode errors. — [source ↗](https://en.wikipedia.org/wiki/Normal_Accidents)
- **See also:** [Normalization of Deviance](#normalization-of-deviance) · [Swiss Cheese Model](#swiss-cheese-model) · [Ironies of Automation](#ironies-of-automation) · [Ashby's Law of Requisite Variety](./systems.md#ashbys-law-of-requisite-variety) · [Five Whys](./operations.md#five-whys)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/normal-accident-theory-en-dark.svg">
  <img alt="Perrow's two axes: interaction complexity against coupling, with the accident-prone quadrant marked" src="../../assets/diagrams/normal-accident-theory-en-light.svg">
</picture>

Perrow put systems on two axes. Only the top-right quadrant produces accidents nobody designed and nobody can catch in time. Both axes are yours to move: decouple with buffers, timeouts and bulkheads, or cut the interactions. Adding another safety interlock moves you the wrong way on the horizontal one.

## Broken Windows Theory

`§ 57` · Safety · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/broken-windows-theory/)

- **Concept:** Visible disorder left unrepaired can signal that standards are optional, inviting more.
- **Keep in mind:** Fix the defect in front of you before it becomes the standard
- **Mechanism:** An unrepaired broken window signals that nobody is watching, which lowers the cost of the next violation. In a codebase, one tolerated hack, one skipped test and one permanently silenced alert together announce that the standard is optional.
- **Counter:** **Repair Is Not Free** — attention spent on paint is attention not spent on the foundation, and the criminological evidence for the original claim is contested.
- **Guideline:** Repair the first visible defect in a file you are already touching, and give every tolerated exception an owner and a date. Do not open a refactor for a window you are not standing next to.
- **In practice:** In a 2008 field experiment in Groningen, researchers attached flyers to bicycles parked in an alley with no trash cans and varied only the wall: clean, or covered in graffiti next to a no-graffiti sign. With the clean wall, 33% of cyclists littered the flyer; with graffiti, 69% did. One visible violation made people more likely to break a different rule. [account ↗](https://www.rug.nl/staff/e.m.steg/keizerlindenbergstegdisorder.pdf)
- **Source:** James Q. Wilson & George L. Kelling, *Broken Windows* (The Atlantic, March 1982). — [source ↗](https://www.theatlantic.com/magazine/archive/1982/03/broken-windows/304465/)
- **See also:** [Normalization of Deviance](#normalization-of-deviance) · [Boy Scout Rule](./maintainability.md#boy-scout-rule) · [Approve What Improves Code Health](./maintainability.md#approve-what-improves-code-health) · [Eternal September](./organization.md#eternal-september)
