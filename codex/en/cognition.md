<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[Back to the index](../../README.md) · [日本語](../ja/cognition.md)

# Cognition

[Decision](./decision.md) (17 laws) · [Cognition](./cognition.md) (11 laws) · [Estimation](./estimation.md) (5 laws) · [Systems](./systems.md) (12 laws) · [Distributed Systems](./distributed-systems.md) (12 laws) · [Performance](./performance.md) (8 laws) · [Maintainability](./maintainability.md) (22 laws) · [Safety](./safety.md) (6 laws) · [Security](./security.md) (3 laws) · [Organization](./organization.md) (19 laws) · [Incentives](./incentives.md) (6 laws) · [Interaction](./interaction.md) (4 laws) · [Operations](./operations.md) (9 laws)

| § | Law | Category | The core idea |
| --- | --- | --- | --- |
| `04` | [Normalcy Bias](#normalcy-bias) | [Cognition](./cognition.md) | Faced with a real anomaly, people reach for the familiar, harmless explanation. |
| `10` | [XY Problem](#xy-problem) | [Cognition](./cognition.md) | People ask for help with their attempted fix instead of the problem they actually have. |
| `17` | [Cargo Cult Engineering](#cargo-cult-engineering) | [Cognition](./cognition.md) | Teams copy another company's practices without the conditions that made them work. |
| `21` | [Survivorship Bias](#survivorship-bias) | [Cognition](./cognition.md) | Conclusions drawn only from successes ignore the failures that used the same strategy. |
| `31` | [Dunning-Kruger Effect](#dunning-kruger-effect) | [Cognition](./cognition.md) | People who are least skilled at something tend to overrate their ability the most. |
| `32` | [Curse of Knowledge](#curse-of-knowledge) | [Cognition](./cognition.md) | Once you know something, you can't easily imagine what it's like not to know it. |
| `46` | [Miller's Law](#millers-law) | [Cognition](./cognition.md) | Working memory holds only a handful of chunks (Miller said about seven; later estimates are lower). |
| `62` | [Occam's Razor](#occams-razor) | [Cognition](./cognition.md) | The explanation that needs the fewest unverified assumptions is usually the right one. |
| `101` | [Brandolini's Law](#brandolinis-law) | [Cognition](./cognition.md) | Refuting a false claim takes far more effort than making it, so a stream of cheap claims can swamp the people who have to check them. |
| `102` | [Automation Bias](#automation-bias) | [Cognition](./cognition.md) | People working with an automated aid tend to let it stand in for their own checking: they miss what it fails to flag and follow it when it is wrong. |
| `115` | [Twyman's Law](#twymans-law) | [Cognition](./cognition.md) | When real effects that large are rare, a metric that moves surprisingly far is more often a bug in the measurement or the analysis than a real effect. |

## Normalcy Bias

`§ 04` · Cognition · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/normalcy-bias/)

- **Concept:** Faced with a real anomaly, people reach for the familiar, harmless explanation.
- **Keep in mind:** Ask what it would mean if it were real before you explain it away
- **Mechanism:** Most anomalies really are the usual thing, so the usual explanation is right most of the time, and people learn to reach for it. In a real emergency that habit becomes delay: people look for confirmation, check with others, and finish what they were doing before acting. In an incident it sounds like "probably a transient network blip" while the database is corrupting.
- **Counter:** **Alarm Fatigue** — treating every anomaly as the start of a collapse burns out the on-call rotation, and an engineer who escalates everything is soon ignored; most anomalies really are the usual thing.
- **Guideline:** When an error occurs, ask: "If this were the start of a total system collapse, what would the next 10 minutes look like?" If that scares you, investigate now.
- **Source:** No single originator; the term grew out of disaster-response research on why people delay evacuating. Amanda Ripley, *The Unthinkable: Who Survives When Disaster Strikes — and Why* (Crown, 2008) — the survey this entry relies on, including delay on 9/11 in the World Trade Center. Hirotada Hirose, *Hito wa naze nigeokureru no ka* (Why People Are Late to Evacuate; Shueisha Shinsho, 2004, in Japanese) covers the same pattern. — [source ↗](https://en.wikipedia.org/wiki/Normalcy_bias)
- **See also:** [Murphy's Law](./safety.md#murphys-law) · [Normalization of Deviance](./safety.md#normalization-of-deviance) · [Occam's Razor](#occams-razor)

## XY Problem

`§ 10` · Cognition · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/xy-problem/)

- **Concept:** People ask for help with their attempted fix instead of the problem they actually have.
- **Keep in mind:** Look past the question to what the asker is trying to do
- **Mechanism:** Once someone has picked an approach, the approach becomes the problem in their head, and they ask about the step that failed rather than the goal. The helper sees only Y, so they answer Y, and both sides can spend an hour on a solution to a problem that a different X-level approach makes disappear.
- **Counter:** **Answer the Question Asked** — sometimes the asker has already weighed X and needs Y for reasons they do not owe you; interrogating every question is patronizing and slows down the people who knew what they were doing.
- **Guideline:** When someone asks "How do I do Y?", answer Y if it is cheap, then ask once what they are trying to achieve.
- **Source:** Folklore from the Perl IRC and sysadmin communities; canonical write-up at *xyproblem.info*. — [source ↗](https://xyproblem.info/)
- **See also:** [Curse of Knowledge](#curse-of-knowledge) · [Working Backwards](./decision.md#working-backwards) · [Five Whys](./operations.md#five-whys) · [Wicked Problems](./decision.md#wicked-problems)

## Cargo Cult Engineering

`§ 17` · Cognition · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/cargo-cult-engineering/)

- **Concept:** Teams copy another company's practices without the conditions that made them work.
- **Keep in mind:** Copy a practice only if you have the problem it solved
- **Mechanism:** A practice is visible; the conditions that made it work are not. Another company's process, tool or team model gets published as a description of what they do, without the scale, people and problems that made it pay off, so copying it reproduces the form and not the conditions. Feynman's islanders built a runway, a hut for a controller and wooden headphones, and the planes did not land.
- **Counter:** **Proven Practice** — deriving everything from first principles throws away other people's hard-won lessons; copying a practice that is widely known to work is usually cheaper than reinventing it.
- **Guideline:** Do not adopt a tool/process because Google uses it. Adopt it because you have the exact problem Google had at that scale.
- **Source:** Richard P. Feynman, *Cargo Cult Science* (Caltech commencement address, 1974). — [source ↗](https://calteches.library.caltech.edu/51/2/CargoCult.htm)
- **See also:** [Survivorship Bias](#survivorship-bias) · [The Bitter Lesson](./systems.md#the-bitter-lesson)

## Survivorship Bias

`§ 21` · Cognition · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/survivorship-bias/)

- **Concept:** Conclusions drawn only from successes ignore the failures that used the same strategy.
- **Keep in mind:** Count the failures before you copy the success
- **Mechanism:** Success stories are easy to find because the successes are still around to tell them; the projects that used the same strategy and failed left no blog post, no conference talk and no case study. Any sample built from what survived is skewed toward whatever survival looks like. Wald's bombers are the classic case: the planes that came back showed where a plane could be hit and still return, so the armor belonged where the returning planes had no holes.
- **Counter:** **Learning From Success (Safety-II)** — studying only failures misses why things usually go right; most of the time the same messy practices succeed, and that is evidence too.
- **Guideline:** Before adopting a strategy because "Company X succeeded with it," research how many companies failed using the same approach. The dead don't write blog posts.
- **Source:** Abraham Wald, *A Method of Estimating Plane Vulnerability Based on Damage of Survivors* (Statistical Research Group, Columbia University, 1943; reprinted by the Center for Naval Analyses, 1980) — the WWII bomber-armor analysis. — [source ↗](https://en.wikipedia.org/wiki/Survivorship_bias)
- **See also:** [Cargo Cult Engineering](#cargo-cult-engineering) · [Amara's Law](./estimation.md#amaras-law) · [Most Ideas Fail](./decision.md#most-ideas-fail) · [McNamara Fallacy](./decision.md#mcnamara-fallacy) · [Twyman's Law](#twymans-law) · [Optimizer's Curse](./decision.md#optimizers-curse)

## Dunning-Kruger Effect

`§ 31` · Cognition · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/dunning-kruger-effect/)

- **Concept:** People who are least skilled at something tend to overrate their ability the most.
- **Keep in mind:** Treat confidence as a reason to check the record, not as evidence
- **Mechanism:** Lacking expertise in a domain also means lacking the meta-skill required to recognize one's own incompetence. In the original study the bottom quartile scored around the 12th percentile and placed themselves near the 60th. Top performers *under*-rated themselves, because they assumed others found the task as easy as they did.
- **Counter:** **Calibrated Confidence** — the effect is contested — much of the classic pattern is reproduced by regression to the mean in noisy self-assessment, so treat overconfidence as a prompt to check the record rather than as a diagnosis.
- **Guideline:** When someone declares a hard problem "easy," check their domain history before trusting the estimate. During scoping, pair confident newcomers with quiet veterans and weight the quiet voice.
- **Source:** Justin Kruger & David Dunning, *Unskilled and Unaware of It* (JPSP, 1999). — [source ↗](https://doi.org/10.1037/0022-3514.77.6.1121)
- **See also:** [Curse of Knowledge](#curse-of-knowledge) · [Peter Principle](./organization.md#peter-principle) · [Believability-Weighted Decisions](./decision.md#believability-weighted-decisions)

## Curse of Knowledge

`§ 32` · Cognition · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/curse-of-knowledge/)

- **Concept:** Once you know something, you can't easily imagine what it's like not to know it.
- **Keep in mind:** You cannot see your own assumptions, so watch a newcomer try
- **Mechanism:** Once you know a thing, you cannot easily imagine not knowing it. Engineers write docs, error messages, and APIs that are obvious to themselves and opaque to the next person who has to use them.
- **Counter:** **Write for Your Audience** — docs that explain everything bury the expert reader; an operator at 3 AM needs the command, not the tutorial.
- **Guideline:** Before shipping documentation or a public API, have someone who has never touched the system attempt the task while you watch silently. Their confusion points exactly at the assumptions you forgot to spell out.
- **Source:** Colin Camerer, George Loewenstein & Martin Weber, *The Curse of Knowledge in Economic Settings: An Experimental Analysis* (Journal of Political Economy, 1989). — [source ↗](https://doi.org/10.1086/261651)
- **See also:** [XY Problem](#xy-problem) · [Dunning-Kruger Effect](#dunning-kruger-effect) · [Principle of Least Astonishment](./interaction.md#principle-of-least-astonishment) · [Context, Not Control](./organization.md#context-not-control) · [Bus Factor](./organization.md#bus-factor) · [Narratives, Not Slides](./decision.md#narratives-not-slides) · [Braintrust (Notes Without Authority)](./organization.md#braintrust-notes-without-authority) · [Programming as Theory Building](./maintainability.md#programming-as-theory-building) · [Dogfooding](./operations.md#dogfooding) · [Eternal September](./organization.md#eternal-september)

## Miller's Law

`§ 46` · Cognition · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/millers-law/)

- **Concept:** Working memory holds only a handful of chunks (Miller said about seven; later estimates are lower).
- **Keep in mind:** Don't make people hold more than a few things at once
- **Mechanism:** Miller put the span of immediate memory at about seven chunks; later work, notably Cowan (2001), puts working memory nearer four. Either way the limit is small, and past it people drop items rather than slow down.
- **Counter:** **Too Much Chunking** — every grouping is a level of indirection; split a short list into named groups and people now have to remember the groups as well.
- **Guideline:** Group related items into a handful of named chunks — phone-number style — wherever a person must hold state in their head: function arguments, form fields, menu groups, on-call steps.
- **Source:** George A. Miller, *The Magical Number Seven, Plus or Minus Two* (Psychological Review, 1956); Nelson Cowan, *The magical number 4 in short-term memory: A reconsideration of mental storage capacity* (Behavioral and Brain Sciences, 2001) — the lower estimate. — [source ↗](https://doi.org/10.1037/h0043158)
- **See also:** [Dunbar's Number](./organization.md#dunbars-number) · [Hick's Law](./interaction.md#hicks-law) · [Zero-One-Infinity Rule](./maintainability.md#zero-one-infinity-rule)

## Occam's Razor

`§ 62` · Cognition · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/occams-razor/)

- **Concept:** The explanation that needs the fewest unverified assumptions is usually the right one.
- **Keep in mind:** Test the explanation with the fewest assumptions first
- **Mechanism:** Under incident pressure the mind reaches for the interesting hypothesis — a kernel bug, a bad disk, an attacker. The explanation requiring the fewest unverified assumptions is often the deploy that went out twenty minutes ago.
- **Counter:** **Hickam's Dictum** — a system can carry several independent faults at once, and the simplest story that fits the symptoms is not automatically the true one.
- **Guideline:** Rank your hypotheses by how many unverified assumptions each needs, and test the cheapest first. Ask "what changed?" before "what is broken?"
- **Source:** Attributed to William of Ockham (c. 1287–1347); the shaving metaphor and the formula *entia non sunt multiplicanda praeter necessitatem* are both later glosses on his principle of parsimony. — [source ↗](https://en.wikipedia.org/wiki/Occam%27s_razor)
- **See also:** [Normalcy Bias](#normalcy-bias) · [Hanlon's Razor](./organization.md#hanlons-razor)

## Brandolini's Law

`§ 101` · Cognition · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/brandolinis-law/)

- **Concept:** Refuting a false claim takes far more effort than making it, so a stream of cheap claims can swamp the people who have to check them.
- **Keep in mind:** Make a claim carry its own evidence before you spend yours on it
- **Mechanism:** A claim can be stated in one line; showing it is wrong means reading the context, reproducing the case and writing up why it fails. The person making the claim pays the first cost and the checker pays the second, and nothing stops the first from being much cheaper. curl's security team has seven members; in 2025 each incoming report drew three or four of them, by Stenberg's estimate for 30 minutes and sometimes up to three hours each; as of early July 2025, about 20% of that year's submissions so far were AI slop and about 5% had turned out to be genuine vulnerabilities. When producing a claim gets cheaper, as generated text has made it, the gap widens.
- **Counter:** **Cunningham's Law** — in front of people who know the subject, a wrong claim often draws its correction quickly and for free, so posting your best guess and letting others fix it can beat holding back until every claim is checked.
- **Guideline:** Where claims arrive faster than you can check them (bug reports, review comments, security disclosures), ask the claimant for the evidence up front: steps to reproduce, a failing test, the log. Timebox the first look, and watch what a reward attracts: even one paid only for confirmed results can draw more claims than you can check, and then it is better dropped. Do not use this to wave away a short report from someone with nothing to gain; a terse report that reproduces deserves full attention.
- **In practice:** curl ended its bug bounty, officially on January 31, 2026. In his January 2026 post, Daniel Stenberg wrote that in previous years somewhere north of 15% of submissions ended up as confirmed vulnerabilities, but "Starting 2025, the confirmed-rate plummeted to below 5%." He named AI slop among the reasons and said the change was "In an attempt to remove the incentives for submitting made up lies." [account ↗](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- **Source:** Alberto Brandolini, tweet (Twitter, 11 January 2013) — "The bullshit asimmetry: the amount of energy needed to refute bullshit is an order of magnitude bigger than to produce it." (spelling as in the tweet itself; Wikipedia's citation retitles it); Daniel Stenberg, "Death by a thousand slops" (daniel.haxx.se, July 2025) — the curl security team's numbers as of early July 2025; Daniel Stenberg, "The end of the curl bug-bounty" (daniel.haxx.se, January 2026) — the example, including the confirmed rate from 2025 on. — [source ↗](https://en.wikipedia.org/wiki/Brandolini%27s_law)
- **See also:** [Cunningham's Law](./organization.md#cunninghams-law) · [Linus's Law](./maintainability.md#linuss-law) · [Kernighan's Law](./maintainability.md#kernighans-law) · [Automation Bias](#automation-bias) · [Eternal September](./organization.md#eternal-september)

## Automation Bias

`§ 102` · Cognition · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/automation-bias/)

- **Concept:** People working with an automated aid tend to let it stand in for their own checking: they miss what it fails to flag and follow it when it is wrong.
- **Keep in mind:** Answer for the outcome, not for having followed the tool
- **Mechanism:** Checking costs attention, and an aid that is usually right makes each check feel wasted, so its output quietly replaces the search a person would otherwise do. Parasuraman and Manzey's review describes two kinds of error: "Automation bias results in making both omission and commission errors when decision aids are imperfect." It is not a beginner's mistake: "Automation bias occurs in both naive and expert participants, cannot be prevented by training or instructions, and can affect decision making in individuals as well as in teams." In a user study by Perry et al., participants with an AI code assistant wrote significantly less secure code than those without one, and were more likely to believe their code was secure.
- **Counter:** **Algorithm Aversion** — the opposite error is common too: Dietvorst, Simmons and Massey found that "people more quickly lose confidence in algorithmic than human forecasters after seeing them make the same mistake", and so drop an aid that still beats them.
- **Guideline:** Wherever an automated aid feeds a decision (generated code, scanner results, an alert that says all clear), name a person who answers for the outcome, not for having followed the tool. On high-stakes paths such as security, data migrations and production changes, have the reviewer check against the requirement, not against the tool's own output, and keep a record of what the aid missed. Do not re-derive by hand what the tool has shown it does better; spot-check low-stakes output instead.
- **In practice:** On March 23, 2018, a Tesla Model X operating with Traffic-Aware Cruise Control and Autosteer moved into a gore area on US-101 in Mountain View, California, and struck a damaged crash attenuator; the driver died. The NTSB's probable cause included the Autopilot steering the SUV into the gore area due to system limitations, and the driver's lack of response due to distraction "likely from a cell phone game application and overreliance on the Autopilot partial driving automation system." [account ↗](https://www.ntsb.gov/investigations/Pages/HWY18FH011.aspx)
- **Source:** Kathleen L. Mosier, Linda J. Skitka, Susan Heers & Mark Burdick, *Automation Bias: Decision Making and Performance in High-Tech Cockpits* (International Journal of Aviation Psychology, 1998) and Linda J. Skitka, Kathleen L. Mosier & Mark Burdick, *Does automation bias decision-making?* (International Journal of Human-Computer Studies, 1999) — early empirical studies of the bias; Raja Parasuraman & Dietrich H. Manzey, *Complacency and Bias in Human Use of Automation: An Attentional Integration* (Human Factors, 2010) — the review quoted above; Neil Perry, Megha Srivastava, Deepak Kumar & Dan Boneh, *Do Users Write More Insecure Code with AI Assistants?* (CCS, 2023) — the code assistant study; Berkeley J. Dietvorst, Joseph P. Simmons & Cade Massey, *Algorithm Aversion: People Erroneously Avoid Algorithms After Seeing Them Err* (Journal of Experimental Psychology: General, 2015) — the counter. — [source ↗](https://doi.org/10.1177/0018720810376055)
- **See also:** [Ironies of Automation](./safety.md#ironies-of-automation) · [Swiss Cheese Model](./safety.md#swiss-cheese-model) · [Brandolini's Law](#brandolinis-law) · [Test Oracle Problem](./maintainability.md#test-oracle-problem) · [Small Changes](./maintainability.md#small-changes) · [The Lethal Trifecta](./security.md#the-lethal-trifecta) · [ELIZA Effect](./interaction.md#eliza-effect)

## Twyman's Law

`§ 115` · Cognition · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/twymans-law/)

- **Concept:** When real effects that large are rare, a metric that moves surprisingly far is more often a bug in the measurement or the analysis than a real effect.
- **Keep in mind:** Treat a surprising number as a bug report until it survives checking
- **Mechanism:** In its usual wording, "Any figure that looks interesting or different is usually wrong!" Kohavi and his co-authors explain it with Bayes' rule. Breakthroughs are rare: if experiment results centre on 0 with a standard deviation of 0.25%, a +2.0% gain in sessions per user is eight standard deviations out, so even a statistically significant result is more likely a bug, such as an instrumentation error. With 5% significance and 80% power, if real breakthroughs are one in 500 experiments, the chance that a significant result is a true positive drops to 3.1%. People also check results unevenly: a bad result for a favoured feature gets questioned, a great one gets celebrated, so the errors that flatter us survive longest.
- **Counter:** **Trivial Changes Can Have a Big Impact** — the same paper's Rule #1: trivial changes sometimes move key metrics a lot, like a Bing font-colour change worth over $10M a year; a team that treats every big win as a bug stops running the cheap long-shot experiments that find them.
- **Guideline:** When a result is far better or worse than past experiments, hold the announcement and check the plumbing first: how the metric is logged, whether the treatment changed what gets recorded, and whether the analysis compares like with like. Then replicate on a fresh sample. Ordinary, expected moves do not need this treatment.
- **In practice:** An MSN experiment with a new auto-suggest algorithm looked like a huge success: searches on Bing referred from MSN rose dramatically. Investigating because of this rule, the team found the new code was effectively issuing two searches whenever a user picked a suggestion, one of which the browser always dropped. [account ↗](https://exp-platform.com/Documents/2014%20experimentersRulesOfThumb.pdf)
- **Source:** Folklore, attributed to Tony Twyman via A. S. C. Ehrenberg, *The Teaching of Statistics: Corrections and Comments* (Journal of the Royal Statistical Society, Series A, 1975); documented in Ron Kohavi, Alex Deng, Roger Longbotham & Ya Xu, *Seven Rules of Thumb for Web Site Experimenters* (KDD, 2014) — the wording, the Bayes argument and the examples. — [source ↗](https://exp-platform.com/Documents/2014%20experimentersRulesOfThumb.pdf)
- **See also:** [Goodhart's Law](./incentives.md#goodharts-law) · [Survivorship Bias](#survivorship-bias) · [Most Ideas Fail](./decision.md#most-ideas-fail) · [McNamara Fallacy](./decision.md#mcnamara-fallacy) · [Optimizer's Curse](./decision.md#optimizers-curse)
