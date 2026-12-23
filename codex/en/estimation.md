<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[Back to the index](../../README.md) · [日本語](../ja/estimation.md)

# Estimation

[Decision](./decision.md) (17 laws) · [Cognition](./cognition.md) (11 laws) · [Estimation](./estimation.md) (5 laws) · [Systems](./systems.md) (12 laws) · [Distributed Systems](./distributed-systems.md) (12 laws) · [Performance](./performance.md) (8 laws) · [Maintainability](./maintainability.md) (22 laws) · [Safety](./safety.md) (6 laws) · [Security](./security.md) (3 laws) · [Organization](./organization.md) (19 laws) · [Incentives](./incentives.md) (6 laws) · [Interaction](./interaction.md) (4 laws) · [Operations](./operations.md) (9 laws)

| § | Law | Category | The core idea |
| --- | --- | --- | --- |
| `13` | [Hofstadter's Law](#hofstadters-law) | [Estimation](./estimation.md) | Work takes longer than estimated, even when the estimate already allows for that. |
| `42` | [Ninety-Ninety Rule](#ninety-ninety-rule) | [Estimation](./estimation.md) | The last 10% of the work tends to take as long as the first 90% did. |
| `67` | [Amara's Law](#amaras-law) | [Estimation](./estimation.md) | New technology is overrated in its first years and underrated over a decade. |
| `89` | [Fixed Time, Variable Scope](#fixed-time-variable-scope) | [Estimation](./estimation.md) | When scope is fixed and time is not, the date slips and the scope stays; fixing the time instead forces a choice about what matters. |
| `123` | [No Silver Bullet](#no-silver-bullet) | [Estimation](./estimation.md) | The hard part of software is working out the concepts it embodies, not writing them down, so no single tool or method that only eases the writing can give a tenfold gain on its own within a decade. |

## Hofstadter's Law

`§ 13` · Estimation · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/hofstadters-law/)

- **Concept:** Work takes longer than estimated, even when the estimate already allows for that.
- **Keep in mind:** Trust what past work actually took over how this work looks today
- **Mechanism:** "It always takes longer than you expect, even when you take into account Hofstadter's Law." Estimates are built from the steps you can picture, and the steps you cannot picture (integration surprises, rework, waiting on other people) are exactly the ones missing. Adjusting for that from the inside fails for the same reason: you can only adjust for the surprises you can already imagine.
- **Counter:** **Parkinson's Law** — padding an estimate does not bank the slack; the work expands into it, so a generous estimate can be as late as a tight one.
- **Guideline:** Estimate from what similar past work actually took, not from how this work looks today. Write down, at the start, which scope you will cut when the date is at risk, and re-estimate when a milestone lands rather than only at the end.
- **In practice:** When NASA re-planned the James Webb Space Telescope in 2011, it set an October 2018 launch and built in 13 months of funded schedule reserve, later raised to 14. By early 2018 the GAO reported that the project had used all of that reserve on technical problems such as an anomaly in vibration testing, had moved launch to a window at least five months later, and was likely to slip further. [account ↗](https://www.gao.gov/assets/gao-18-273.pdf)
- **Source:** Douglas Hofstadter, *Gödel, Escher, Bach: an Eternal Golden Braid* (Basic Books, 1979) — where the law is stated. Stanley Gill, "Computers in Great Britain" (*Computers and Automation*, November 1954) — an earlier, related observation, Hartree's Law, as reported by Gill: in 1947 Douglas Hartree stated that "the difference between the date on which any given machine will be completed, and the date of making the observation, is a constant". — [source ↗](https://en.wikipedia.org/wiki/Hofstadter%27s_law)
- **See also:** [Ninety-Ninety Rule](#ninety-ninety-rule) · [Parkinson's Law](./organization.md#parkinsons-law) · [Fixed Time, Variable Scope](#fixed-time-variable-scope)

## Ninety-Ninety Rule

`§ 42` · Estimation · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/ninety-ninety-rule/)

- **Concept:** The last 10% of the work tends to take as long as the first 90% did.
- **Keep in mind:** Expect "almost done" to hide as much work again
- **Mechanism:** "The first 90% of the code accounts for the first 90% of the development time. The remaining 10% of the code accounts for the other 90% of the development time." The visible work hides a second, equally large body of integration, edge cases, and polish.
- **Counter:** **Good Enough to Ship** — the last 10% is sometimes not worth doing; polish nobody uses and edge cases nobody hits can be cut, and the hard part is deciding which.
- **Guideline:** When something looks "almost done," assume an entire second project remains: the last-10% of hardening, edge cases, and integration. Schedule it explicitly instead of treating it as a rounding error.
- **Source:** Tom Cargill (Bell Labs); popularized by Jon Bentley, "Bumper-Sticker Computer Science", *Programming Pearls* (CACM 28(9), September 1985), where it is called the "Rule of Credibility". — [source ↗](https://en.wikipedia.org/wiki/Ninety%E2%80%93ninety_rule)
- **See also:** [Hofstadter's Law](#hofstadters-law) · [Strangler Fig](./maintainability.md#strangler-fig)

## Amara's Law

`§ 67` · Estimation · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/amaras-law/)

- **Concept:** New technology is overrated in its first years and underrated over a decade.
- **Keep in mind:** Discount the two-year hype, but respect the ten-year shift
- **Mechanism:** A new technology is judged on a demo, which flatters it, and then adopted against an installed base, which resists it — so the first two years disappoint. The same compounding that made the early forecast wrong then runs for a decade in the other direction, and the ten-year forecast turns out to be wrong too, this time low.
- **Counter:** **Some Things Simply Do Not Arrive** — survivorship makes the law look inevitable, because the technologies that never got a long run are not the ones quoted back at us.
- **Guideline:** Discount two-year forecasts about a new technology and take ten-year ones seriously — but plan around the version that actually ships, not the one in the demo.
- **Source:** Roy Amara, president of the Institute for the Future; attributed and circulated from the 1970s onward. — [source ↗](https://en.wikipedia.org/wiki/Roy_Amara)
- **See also:** [Survivorship Bias](./cognition.md#survivorship-bias) · [Lindy Effect](./systems.md#lindy-effect) · [No Silver Bullet](#no-silver-bullet)

## Fixed Time, Variable Scope

`§ 89` · Estimation · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/fixed-time-variable-scope/)

- **Concept:** When scope is fixed and time is not, the date slips and the scope stays; fixing the time instead forces a choice about what matters.
- **Keep in mind:** Decide what the work is worth before you ask how long it takes
- **Mechanism:** An estimate starts from a design and ends with a number, and the number is usually wrong in the same direction because the unknowns only surface once the work is under way. When the date slips, the scope stays, since every item already has an advocate and asking for more time feels cheaper than cutting something. Fixing the time first (what *Shape Up* calls the appetite) turns the question from "how long will this take" into "what is the best version we can ship in this much time", so cutting scope becomes the normal move rather than an admission of failure. An overrun project that keeps getting extensions is the same force again, now fed by sunk cost.
- **Counter:** **Quality as the Hidden Variable** — under a fixed date a team that cannot or will not cut scope cuts tests, review and error handling instead, and some work (a protocol, a compliance requirement) has a floor below which no slice is worth shipping.
- **Guideline:** Before the work starts, decide how much time it is worth, not how long it will take, and shape the scope to fit. When the time runs out, stop by default: ship what is done if it stands on its own, otherwise reshape it and decide afresh whether to bet on it again; do not quietly extend. Cut features before tests or review, and do not fix the time on work that cannot be sliced below a coherent minimum.
- **Source:** Ryan Singer, *Shape Up* (Basecamp, 2019), ch. 3 "Set Boundaries" — the appetite and "fixed time, variable scope"; ch. 8 "The Betting Table" — the circuit breaker: "by default the project doesn't get an extension". Earlier, 37signals, *Getting Real* (2006), "Fix Time and Budget, Flex Scope": "Never throw more time or money at a problem, just scale back the scope." — [source ↗](https://basecamp.com/shapeup/1.2-chapter-03)
- **See also:** [Parkinson's Law](./organization.md#parkinsons-law) · [Hofstadter's Law](#hofstadters-law) · [Sunk Cost Fallacy](./decision.md#sunk-cost-fallacy) · [Technical Debt](./maintainability.md#technical-debt) · [Cost of Delay](./decision.md#cost-of-delay)

## No Silver Bullet

`§ 123` · Estimation · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/no-silver-bullet/)

- **Concept:** The hard part of software is working out the concepts it embodies, not writing them down, so no single tool or method that only eases the writing can give a tenfold gain on its own within a decade.
- **Keep in mind:** Treat a promise of tenfold as a claim to measure, and bank on steady gains
- **Mechanism:** Following Aristotle, Brooks divided the difficulties of software into essence, "the difficulties inherent in the nature of the software", and accidents, "those difficulties which today attend its production but which are not inherent." The essence is "a construct of interlocking concepts", and "I believe the hard part of building software to be the specification, design, and testing of this conceptual construct, not the labor of representing it and testing the fidelity of the representation." Four properties keep it hard: complexity (no two parts are alike, so complexity grows much faster than size), conformity to arbitrary interfaces "designed by different people, rather than by God", changeability under constant pressure from users, laws and new machines, and invisibility, since software has no ready geometric representation the way land has maps. The big past gains (high-level languages, time-sharing, unified environments such as Unix) each removed an accidental difficulty, and the hopes of 1986 (Ada, object-oriented programming, AI, expert systems, automatic and graphical programming, verification, better tools and workstations) attacked the accidents that were left. Arithmetic caps them: "Unless it is more than 9/10 of all effort, shrinking all the accidental activities to zero time will not give an order of magnitude improvement." Of AI he wrote, "The hard thing about building software is deciding what one wants to say, not saying it." Brooks was not a pessimist: many innovations, pursued with discipline, "should indeed yield an order-of-magnitude improvement. There is no royal road, but there is a road." He pointed it at the essence: buy instead of build, refine requirements with rapid prototypes, grow systems incrementally, and develop great designers.
- **Counter:** **Bet on the More Powerful Tool** — a tool far more powerful than the ones you know can look like mere novelty from where you stand ("What he sees are merely weird languages"); Paul Graham's bet was that writing Viaweb in Lisp would let them "get features done faster than our competitors, and also to do things in our software that they couldn't do", and he warns that "In a startup, if you bet on the wrong technology, your competitors will crush you" (Beating the Averages, 2001).
- **Guideline:** When a language, framework, methodology or AI coding tool promises a step change, write down what share of the team's time it actually removes and cap the expected gain by that share: halving the time spent typing code that takes a fifth of the effort saves a tenth. Try it on real work and measure before reorganizing around it. Put the steady effort where Brooks put it: buy what already exists, show users working prototypes early, grow the system in small running increments, and develop the people who design well. When a far more expressive tool would let a small team building something new do what its competitors cannot, waiting for proof can cost more than a wrong bet; there, commit early.
- **In practice:** In the summer of 2024 Google ran a randomized controlled trial in which 96 of its full-time engineers did a complex, enterprise-grade C++ task, about half of them with three in-house AI coding features (code completion, smart paste and natural language to code). The AI group took 96 minutes on average against 114 without, a significant difference; controlling for other factors, the authors' best estimate was about 21% faster, but the confidence interval was wide enough that the controlled estimate lost its significance. They note that they were evaluating their own team's tools, and caution that the effect may not carry over to other tools or over time. [account ↗](https://arxiv.org/abs/2410.12944)
- **Source:** Frederick P. Brooks, Jr., *No Silver Bullet: Essence and Accidents of Software Engineering* (Technical Report TR86-020, University of North Carolina at Chapel Hill, 1986; also in *Information Processing 86* and *IEEE Computer*, 1987) — the essence/accident split, the four essential properties, the 9/10 arithmetic and the quotes. The counter-force is from Paul Graham, *Beating the Averages* (paulgraham.com, April 2001). Elise Paradis et al., *How much does AI impact development speed? An enterprise-based randomized controlled trial* (arXiv, 2024) — the example. — [source ↗](https://www.cs.unc.edu/techreports/86-020.pdf)
- **See also:** [Amdahl's Law](./performance.md#amdahls-law) · [Amara's Law](#amaras-law) · [Tesler's Law](./systems.md#teslers-law) · [Wicked Problems](./decision.md#wicked-problems) · [Gall's Law](./systems.md#galls-law)
