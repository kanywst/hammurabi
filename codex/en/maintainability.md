<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[Back to the index](../../README.md) · [日本語](../ja/maintainability.md)

# Maintainability

[Decision](./decision.md) (17 laws) · [Cognition](./cognition.md) (11 laws) · [Estimation](./estimation.md) (5 laws) · [Systems](./systems.md) (12 laws) · [Distributed Systems](./distributed-systems.md) (13 laws) · [Performance](./performance.md) (8 laws) · [Maintainability](./maintainability.md) (22 laws) · [Safety](./safety.md) (6 laws) · [Security](./security.md) (3 laws) · [Organization](./organization.md) (20 laws) · [Incentives](./incentives.md) (6 laws) · [Interaction](./interaction.md) (4 laws) · [Operations](./operations.md) (9 laws)

| § | Law | Category | The core idea |
| --- | --- | --- | --- |
| `22` | [Kernighan's Law](#kernighans-law) | [Maintainability](./maintainability.md) | Debugging is harder than writing, so code written at your cleverest is beyond your debugging. |
| `29` | [Boy Scout Rule](#boy-scout-rule) | [Maintainability](./maintainability.md) | Code decays because cleanup tends to be deferred to a refactor that rarely happens. |
| `35` | [Linus's Law](#linuss-law) | [Maintainability](./maintainability.md) | A bug that stumps one person is often obvious to someone else looking at the same code. |
| `43` | [Eagleson's Law](#eaglesons-law) | [Maintainability](./maintainability.md) | Your own code that you haven't read in six months might as well be someone else's. |
| `54` | [Law of Demeter](#law-of-demeter) | [Maintainability](./maintainability.md) | Code that reaches through other objects' internals breaks when anything in the chain changes. |
| `58` | [YAGNI](#yagni) | [Maintainability](./maintainability.md) | Code built for imagined future needs costs time now and rarely fits the need that arrives. |
| `59` | [KISS Principle](#kiss-principle) | [Maintainability](./maintainability.md) | A system has to be simple enough for an ordinary person to fix under bad conditions. |
| `60` | [DRY Principle](#dry-principle) | [Maintainability](./maintainability.md) | Knowledge kept in two places drifts apart, because nothing makes the copies change together. |
| `63` | [Single Responsibility Principle](#single-responsibility-principle) | [Maintainability](./maintainability.md) | A module serving two groups gets conflicting change requests from both. |
| `86` | [Approve What Improves Code Health](#approve-what-improves-code-health) | [Maintainability](./maintainability.md) | Holding every change to a standard of perfection makes review slow, and slow review leaves the codebase worse, not better. |
| `87` | [Beyoncé Rule](#beyoncé-rule) | [Maintainability](./maintainability.md) | In a shared codebase, the behavior no test checks is the behavior that changes without warning. |
| `90` | [Strangler Fig](#strangler-fig) | [Maintainability](./maintainability.md) | Replacing a live system piece by piece around its edges is usually safer than replacing it all at once. |
| `92` | [Technical Debt](#technical-debt) | [Maintainability](./maintainability.md) | Code shipped before the team fully understands the problem charges extra on later changes to that code until someone rewrites it. |
| `93` | [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution) | [Maintainability](./maintainability.md) | A program in real use must keep changing or grow less useful, and each change makes it more complex unless work is spent to simplify it. |
| `95` | [Pesticide Paradox](#pesticide-paradox) | [Maintainability](./maintainability.md) | Every way of finding bugs leaves behind the bugs it cannot find, so a test suite that never changes finds fewer and fewer. |
| `97` | [One-Version Rule](#one-version-rule) | [Maintainability](./maintainability.md) | When consumers may choose which version of a shared dependency to use, each choice becomes a conflict for someone who never made it. |
| `103` | [Small Changes](#small-changes) | [Maintainability](./maintainability.md) | The larger a change sent for review, the less closely each line is read: defects slip through and the change waits longer for a first look. |
| `104` | [Programming as Theory Building](#programming-as-theory-building) | [Maintainability](./maintainability.md) | A program's design lives in the heads of the people who built it, and the code and documents carry only part of it, so once those people are gone, changes tend to erode the design even with full documentation in hand. |
| `105` | [Test Oracle Problem](#test-oracle-problem) | [Maintainability](./maintainability.md) | A test can only catch a wrong answer if something independent of the code knows the right one, and for many programs nothing does. |
| `118` | [Rule of Least Power](#rule-of-least-power) | [Maintainability](./maintainability.md) | The more powerful the language that data, configuration or rules are written in, the less anything else can analyse, transform or reuse them. |
| `120` | [Zero-One-Infinity Rule](#zero-one-infinity-rule) | [Maintainability](./maintainability.md) | A cap on how many of something a design allows, set at some number above one with no reason behind it, is a special case users have to memorise and that a real need will eventually hit. |
| `125` | [Bad Fix Injection](#bad-fix-injection) | [Maintainability](./maintainability.md) | A fix is made from where the failure shows, often by someone who does not know the code, so a sizeable share of fixes leave the bug partly in place or bring in a new one. |

## Kernighan's Law

`§ 22` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/kernighans-law/)

- **Concept:** Debugging is harder than writing, so code written at your cleverest is beyond your debugging.
- **Keep in mind:** Write code a tired stranger could debug
- **Mechanism:** Kernighan and Plauger's words are: "Everyone knows that debugging is twice as hard as writing a program in the first place. So if you're as clever as you can be when you write it, how will you ever debug it?" When you write code you hold the whole design in your head. Debugging starts from a symptom, often months later and often by someone else, and has to rebuild that context from the code alone. Every trick that made the code shorter to write makes the rebuilding longer.
- **Counter:** **Leverage of Abstraction** — the clever version is sometimes the short, correct one; a well-chosen data structure or library can remove whole classes of bugs that the "simple" hand-written loop keeps.
- **Guideline:** In review, ask whether the next on-call engineer could explain the code without the author. If a trick is worth keeping, name it, link to where it is explained and add a test that pins its behavior.
- **Source:** Brian W. Kernighan & P. J. Plauger, *The Elements of Programming Style*, 2nd ed. (McGraw-Hill, 1978), ch. 2 — the original wording; the "by definition, not smart enough" version is a later paraphrase. — [source ↗](https://en.wikipedia.org/wiki/The_Elements_of_Programming_Style)
- **See also:** [Eagleson's Law](#eaglesons-law) · [KISS Principle](#kiss-principle) · [Brandolini's Law](./cognition.md#brandolinis-law)

## Boy Scout Rule

`§ 29` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/boy-scout-rule/)

- **Concept:** Code decays because cleanup tends to be deferred to a refactor that rarely happens.
- **Keep in mind:** Leave what you touch a little better, in the same diff
- **Mechanism:** Codebases decay because cleanup is always "someone else's job." Each engineer absorbs the entropy hit but defers the fix to a future refactor that never lands. The graph trends down.
- **Counter:** **One Reason Per Diff** — cleanup riding along with a behavior change hides the change, and a pull request that also renames forty things is one nobody reviews.
- **Guideline:** Always leave the code cleaner than you found it, and keep the cleanup small enough to read inside the same diff — a one-line rename, a clearer comment, a deleted dead branch. Anything bigger gets its own commit.
- **Source:** Robert C. Martin, *The Boy Scout Rule*, in Kevlin Henney (ed.), *97 Things Every Programmer Should Know* (O'Reilly, 2010) — adapting Baden-Powell's "leave this world a little better than you found it". Also stated in *Clean Code* (2008). — [source ↗](https://www.oreilly.com/library/view/97-things-every/9780596809515/ch08.html)
- **See also:** [Normalization of Deviance](./safety.md#normalization-of-deviance) · [Broken Windows Theory](./safety.md#broken-windows-theory) · [Approve What Improves Code Health](#approve-what-improves-code-health) · [Technical Debt](#technical-debt) · [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution) · [Small Changes](#small-changes)

## Linus's Law

`§ 35` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/linus-law/)

- **Concept:** A bug that stumps one person is often obvious to someone else looking at the same code.
- **Keep in mind:** When the same bugs slip through, add different eyes, not harder looks
- **Mechanism:** "Given enough eyeballs, all bugs are shallow." A defect that looks impossible to one person often becomes trivial when many independent perspectives are applied to it — provided the code is actually visible to those perspectives.
- **Counter:** **Many Eyes, Few Looking** — visibility is not review; the Heartbleed bug sat in OpenSSL's public source for two years before its disclosure in 2014, and some code needs a few paid, expert eyes rather than many casual ones.
- **Guideline:** If the same class of bug keeps slipping through, the fix is not more careful review by the same people — it is exposing the code to more, differently-shaped eyes. Rotate reviewers, open up internal libraries, run bug bounties.
- **In practice:** The Heartbleed bug entered OpenSSL in December 2011 and shipped in OpenSSL 1.0.1 in March 2012, in code that was open for anyone to read and ran on a large part of the web's servers. It became public only on April 7, 2014, after engineers at Codenomicon and Neel Mehta of Google Security found it independently. Many potential eyeballs did not mean many actual reviewers. [account ↗](https://heartbleed.com/)
- **Source:** Eric S. Raymond, *The Cathedral and the Bazaar* (1999) — named for Linus Torvalds. — [source ↗](https://web.archive.org/web/2024/http://www.catb.org/~esr/writings/cathedral-bazaar/cathedral-bazaar/)
- **See also:** [Cunningham's Law](./organization.md#cunninghams-law) · [Brandolini's Law](./cognition.md#brandolinis-law) · [Small Changes](#small-changes)

## Eagleson's Law

`§ 43` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/eaglesons-law/)

- **Concept:** Your own code that you haven't read in six months might as well be someone else's.
- **Keep in mind:** Write for the stranger you will be in six months
- **Mechanism:** "Any code of your own that you haven't looked at for six months might as well have been written by someone else." Your mental model of the code evaporates far faster than the code does; context is not stored in the source.
- **Counter:** **Comments Rot** — the code is the only description that is guaranteed current; a comment or ADR that is not maintained becomes a confident lie, which is worse than nothing.
- **Guideline:** Write code and commit messages for the stranger you will become in six months. If a decision is not obvious from the code, record the *why* in a comment or an ADR — not just in your head.
- **Source:** Origin unknown. Programming folklore attributed to a Peter Eagleson, of whom nothing else is recorded; the line circulates in collections of programming laws, with no first publication found. — [source ↗](https://wiki.c2.com/?EaglesonsLaw)
- **See also:** [Chesterton's Fence](./systems.md#chestertons-fence) · [Kernighan's Law](#kernighans-law) · [Programming as Theory Building](#programming-as-theory-building)

## Law of Demeter

`§ 54` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/law-of-demeter/)

- **Concept:** Code that reaches through other objects' internals breaks when anything in the chain changes.
- **Keep in mind:** Talk to your neighbours, not to their neighbours
- **Mechanism:** An object that reaches through other objects' internals (`a.getB().getC().doThing()`) couples itself to the entire dependency chain, so a change anywhere along that chain ripples back and breaks it.
- **Counter:** **Pragmatism over Dogma** — strict application breeds forwarding and wrapper bloat.
- **Guideline:** Only call methods on your direct collaborators, your arguments, objects you create, and your own fields. If you are chaining getters, add a method to the object that owns the data.
- **Source:** Karl Lieberherr & Ian Holland, *Assuring Good Style for Object-Oriented Programs* (IEEE Software, 1989). — [source ↗](https://doi.org/10.1109/52.35588)
- **See also:** [Law of Leaky Abstractions](./systems.md#law-of-leaky-abstractions) · [DRY Principle](#dry-principle) · [Single Responsibility Principle](#single-responsibility-principle)

## YAGNI

`§ 58` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/yagni/)

- **Concept:** Code built for imagined future needs costs time now and rarely fits the need that arrives.
- **Keep in mind:** Build for the case you have, not the one you imagine
- **Mechanism:** Speculative generality is paid for three times: writing the abstraction, carrying it while it is unused, and unpicking it when the anticipated requirement finally arrives in a different shape. Predictions about future requirements are usually wrong in exactly the details the abstraction fixed.
- **Counter:** **Chesterton's Fence** — YAGNI licenses you not to build something; it never licenses you to delete something whose purpose you have not established.
- **Guideline:** Implement the case you actually have. When you feel the pull to generalize, name the second concrete case first — if you cannot, you do not have a pattern, you have a guess.
- **Source:** Ron Jeffries, Extreme Programming practice notes; named "You Aren't Gonna Need It" and popularized in Kent Beck, *Extreme Programming Explained* (1999). — [source ↗](https://ronjeffries.com/xprog/articles/practices/pracnotneed/)
- **See also:** [Chesterton's Fence](./systems.md#chestertons-fence) · [Gall's Law](./systems.md#galls-law) · [Working Backwards](./decision.md#working-backwards) · [The Last Responsible Moment](./decision.md#the-last-responsible-moment) · [Protocol Ossification](./distributed-systems.md#protocol-ossification)

## KISS Principle

`§ 59` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/kiss-principle/)

- **Concept:** A system has to be simple enough for an ordinary person to fix under bad conditions.
- **Keep in mind:** Simple means someone else can fix it at 3 AM
- **Mechanism:** "Keep it simple, stupid" came out of aircraft design, where the requirement was that a jet be repairable by an average mechanic in a field with basic tools. The test was never elegance — it was whether an ordinary person could fix it in the worst circumstances the thing would actually meet.
- **Counter:** **Ashby's Law of Requisite Variety** — a system simpler than the problem it has to regulate cannot cope with it, and simplicity below that floor is displaced complexity rather than less of it.
- **Guideline:** Judge a design by who can repair it at 3 AM, not by how it reads in review. If the on-call engineer needs the author on the call, it is not simple — it is familiar to one person.
- **Source:** Attributed to Kelly Johnson at Lockheed's Skunk Works (c. 1960), as a field-maintainability requirement for combat aircraft. — [source ↗](https://en.wikipedia.org/wiki/KISS_principle)
- **See also:** [Kernighan's Law](#kernighans-law) · [Ashby's Law of Requisite Variety](./systems.md#ashbys-law-of-requisite-variety) · [Choose Boring Technology](./decision.md#choose-boring-technology) · [Rule of Least Power](#rule-of-least-power)

## DRY Principle

`§ 60` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/dry-principle/)

- **Concept:** Knowledge kept in two places drifts apart, because nothing makes the copies change together.
- **Keep in mind:** Deduplicate knowledge, not text
- **Mechanism:** Duplicated knowledge drifts, because nothing forces the copies to change together. The cost is not the extra characters — it is that some future editor fixes one copy and ships a system that now quietly contradicts itself.
- **Counter:** **Duplication Is Cheaper Than the Wrong Abstraction** — two blocks that merely look alike today will fight each other the moment they need to diverge.
- **Guideline:** Deduplicate knowledge, not text. Before merging two similar blocks, ask whether they change for the same reason and at the request of the same person; if not, leave them apart.
- **Source:** Andrew Hunt & David Thomas, *The Pragmatic Programmer* (Addison-Wesley, 1999) — "every piece of knowledge must have a single, unambiguous, authoritative representation within a system." — [source ↗](https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/)
- **See also:** [Law of Demeter](#law-of-demeter) · [Single Responsibility Principle](#single-responsibility-principle)

## Single Responsibility Principle

`§ 63` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/single-responsibility-principle/)

- **Concept:** A module serving two groups gets conflicting change requests from both.
- **Keep in mind:** Split code along the line of who asks for changes
- **Mechanism:** When one module serves two audiences, their change requests arrive on different schedules and collide in the same file. Coupling is not really about calls between modules — it is about who is entitled to force you to edit them.
- **Counter:** **Premature Decomposition** — splitting by imagined responsibilities produces a scatter of one-method classes and moves all the complexity into the wiring between them.
- **Guideline:** Define responsibility by who asks for the change, not by what the code does. If two different people can each demand an edit to the same module, split it along that line and nowhere else.
- **Source:** Robert C. Martin, *Agile Software Development: Principles, Patterns, and Practices* (2002); sharpened to "a module should be responsible to one, and only one, actor" in *The Single Responsibility Principle* (The Clean Code Blog, 8 May 2014), which is what this links to, and restated in *Clean Architecture* (2017). — [source ↗](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html)
- **See also:** [DRY Principle](#dry-principle) · [Law of Demeter](#law-of-demeter) · [Conway's Law](./organization.md#conways-law)

## Approve What Improves Code Health

`§ 86` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/code-health-standard/)

- **Concept:** Holding every change to a standard of perfection makes review slow, and slow review leaves the codebase worse, not better.
- **Keep in mind:** Approve better, not perfect
- **Mechanism:** There is no perfect code, only better code, so a reviewer who waits for perfect is holding out for a bar nobody reaches while the change sits. Authors respond by batching work into large changes that get reviewed less carefully, or by not touching the code that needs it, and the improvement the change carried never lands. A bar of net improvement keeps each merge moving the codebase in the right direction, while still letting the reviewer refuse anything that makes it worse.
- **Counter:** **Broken Windows Theory** — a reviewer who waves each small flaw through because the change is a net improvement can still leave a codebase full of tolerated flaws, each one making the next easier to accept.
- **Guideline:** Approve a change once it definitely leaves the code healthier than before, even if you would have written it differently. Prefix polish with "Nit:" so the author can skip it, and block only on what makes the code worse: outside an emergency, do not approve a change that definitely worsens overall code health.
- **Source:** Google, "The Standard of Code Review", *Google Engineering Practices Documentation* (2019) — "favor approving a CL once it is in a state where it definitely improves the overall code health", "there is no such thing as 'perfect' code—there is only better code", and "Nit:" for optional comments. — [source ↗](https://google.github.io/eng-practices/review/reviewer/standard.html)
- **See also:** [Boy Scout Rule](#boy-scout-rule) · [Broken Windows Theory](./safety.md#broken-windows-theory) · [Law of Triviality](./organization.md#law-of-triviality) · [Braintrust (Notes Without Authority)](./organization.md#braintrust-notes-without-authority) · [Small Changes](#small-changes)

## Beyoncé Rule

`§ 87` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/beyonce-rule/)

- **Concept:** In a shared codebase, the behavior no test checks is the behavior that changes without warning.
- **Keep in mind:** If you depend on it, put a test on it
- **Mechanism:** A team changing infrastructure that the whole codebase uses cannot read every caller, so the only contract it can check at scale is the test suite. Whatever the suite does not exercise is invisible to them and changes without warning, not through carelessness but because nothing told them it mattered. The rule turns that blind spot into an assignment of responsibility: if an unrelated change passes all your tests and still breaks your product, the fix and the missing test are yours. It is only fair where a pervasive CI system runs everyone's tests against everyone's changes.
- **Counter:** **Churn Rule** — a test-shaped contract tells the changer what it broke, not that breaking it was free; the team making the change still owes its users the migration.
- **Guideline:** Write a test for every behavior your product relies on in a shared library or dependency, and make sure it runs in the CI that gates other people's changes. When something breaks and no test caught it, add that test before closing the incident. If you own the shared code, say up front that tests are the contract, and do not invoke the rule unless your changes actually run consumers' tests.
- **Source:** Adam Bender, "Testing Overview", in Winters, Manshreck & Wright, *Software Engineering at Google* (O'Reilly, 2020), ch. 11 — "If you liked it, then you shoulda put a test on it", invoked by infrastructure teams making changes across the entire codebase. — [source ↗](https://abseil.io/resources/swe-book/html/ch11.html)
- **See also:** [Hyrum's Law](./systems.md#hyrums-law) · [Churn Rule](./organization.md#churn-rule) · [Pesticide Paradox](#pesticide-paradox) · [One-Version Rule](#one-version-rule) · [Test Oracle Problem](#test-oracle-problem)

## Strangler Fig

`§ 90` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/strangler-fig/)

- **Concept:** Replacing a live system piece by piece around its edges is usually safer than replacing it all at once.
- **Keep in mind:** Make every step of a migration shippable, and plan the deletion up front
- **Mechanism:** A complete rewrite has to reproduce years of behavior nobody wrote down, while users keep needing features the old system must still deliver, so the target moves while the new system is not yet usable. Nothing reaches production until the end, so the risk and the value both land on a cutover day that often never comes. Routing one capability at a time to new code keeps each step small enough to verify and roll back, and each step starts paying back as soon as it lands. The price is transitional architecture: interception layers and adapters built to be thrown away.
- **Counter:** **Clean Cutover** — when the old system cannot be intercepted cleanly, or the transitional layer would cost more than the rewrite, a single planned switch avoids the common end state of incremental migration: the easy routes move, the tangled core never does, and the organization runs and pays for two systems indefinitely.
- **Guideline:** Put an interception point (a proxy, router or facade) in front of the legacy system and move one slice of behavior behind it at a time, starting with one that delivers value on its own. Define "done" at the start, track the share of traffic still on the old path, and budget deleting the old code and the transitional layer as part of the project, not as cleanup for later.
- **Source:** Martin Fowler, *Strangler Fig Application* (martinfowler.com; originally "Strangler Application", 2004; rewritten 2024) — the fig metaphor and the case that the reduced risk and earlier value of gradual modernization outweigh the cost of transitional architecture. — [source ↗](https://martinfowler.com/bliki/StranglerFigApplication.html)
- **See also:** [Second-System Effect](./systems.md#second-system-effect) · [Gall's Law](./systems.md#galls-law) · [Ninety-Ninety Rule](./estimation.md#ninety-ninety-rule) · [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution)

## Technical Debt

`§ 92` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/technical-debt/)

- **Concept:** Code shipped before the team fully understands the problem charges extra on later changes to that code until someone rewrites it.
- **Keep in mind:** Record shortcuts as loans, and repay them where you change code most
- **Mechanism:** The first version of a program records what the team understood when it wrote it, and that understanding keeps improving after the code stops changing. Every later change has to work around the gap between the two, and the extra effort recurs on each change the way interest recurs on a loan. The cost is spread thin and lands on whoever touches the code next, so no single change makes repaying it look worthwhile, and the balance grows until the whole team slows down. Cunningham did not object to the shortcut itself; his warning was about debt that is not paid back with a rewrite while it is still small.
- **Counter:** **Premature Repayment** — paying down debt early spends time on code whose design may still change or that may be deleted before anyone touches it again, so cleaning up ahead of the next change can cost more than the interest it saves.
- **Guideline:** Treat code written before the team fully understood the problem as a loan: write down where it is and what repaying it would take, and schedule the rewrite while the code is still fresh in someone's head. Repay first where the team changes code most often, not where the code merely looks worst. Do not let debt pile up unrecorded.
- **Source:** Ward Cunningham, *The WyCash Portfolio Management System* (OOPSLA '92 Experience Report, 1992) — "Shipping first time code is like going into debt. A little debt speeds development so long as it is paid back promptly with a rewrite." and "Every minute spent on not-quite-right code counts as interest on that debt." The prudent/reckless distinction is from Martin Fowler, *Technical Debt Quadrant* (martinfowler.com, 2009). — [source ↗](https://c2.com/doc/oopsla92.html)
- **See also:** [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution) · [Boy Scout Rule](#boy-scout-rule) · [Fixed Time, Variable Scope](./estimation.md#fixed-time-variable-scope)

## Lehman's Laws of Software Evolution

`§ 93` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/lehmans-laws/)

- **Concept:** A program in real use must keep changing or grow less useful, and each change makes it more complex unless work is spent to simplify it.
- **Keep in mind:** Budget for simplifying, not just for changing
- **Mechanism:** A program that automates part of the world is a model of that world, and the world keeps moving: users' needs shift, the business changes, and the program's own arrival changes how people work. So the program is never finished, and each release reopens the gap between the model and what it models. Changes are made under pressure by people who do not hold the whole design in mind, so special cases and dependencies are added faster than they are removed, and the structure decays. Lehman drew the laws from watching large systems evolve over many releases, and in the same paper describes them as arising from the habits and practices of people and organizations rather than being immutable like the laws of physics.
- **Counter:** **Stability Is a Feature** — every change makes users relearn something and breaks someone who relied on the old behavior, so for a protocol, file format or tool that others build on, freezing the design can be worth more than keeping up with the world.
- **Guideline:** Budget ongoing change as the normal cost of a program in use, not as an exception after launch. Reserve part of every cycle for work that reduces complexity, such as deleting dead paths and merging special cases, and track a complexity measure across releases so you see the trend before it stalls you. Freeze only what other people build on, and say so when you do.
- **Source:** Meir M. Lehman, *Programs, Life Cycles, and Laws of Software Evolution* (Proceedings of the IEEE, vol. 68, no. 9, 1980), Table I — Continuing Change: "A program that is used and that as an implementation of its specification reflects some other reality, undergoes continual change or becomes progressively less useful."; Increasing Complexity: "As an evolving program is continually changed, its complexity, reflecting deteriorating structure, increases unless work is done to maintain or reduce it."; p. 1069: the laws are "clearly not immutable, as for example, are the laws of physics" and "arise from the habits and practices of people and organizations". — [source ↗](https://doi.org/10.1109/PROC.1980.11805)
- **See also:** [Technical Debt](#technical-debt) · [Boy Scout Rule](#boy-scout-rule) · [Strangler Fig](#strangler-fig) · [Bad Fix Injection](#bad-fix-injection) · [Infant Mortality of Change](./operations.md#infant-mortality-of-change)

## Pesticide Paradox

`§ 95` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/pesticide-paradox/)

- **Concept:** Every way of finding bugs leaves behind the bugs it cannot find, so a test suite that never changes finds fewer and fewer.
- **Keep in mind:** Keep changing how you look for bugs
- **Mechanism:** A test method catches a particular kind of bug, and once a team has run it for a while those bugs are fixed and developers learn not to write them. What remains are the bugs the method is blind to, so the same tests keep passing while the defects move to places they do not look. As with insects after seasons of the same pesticide, what survives is what the treatment cannot kill. A green suite then shows how well the code avoids yesterday's bugs, not how few bugs it has.
- **Counter:** **Old Tests Still Guard** — a test that has not failed in years still keeps a fixed bug from coming back and pins behavior others rely on, so retiring old tests to chase new bugs gives up protection they still provide.
- **Guideline:** Keep the regression suite, but do not count on it to find new bugs. Add tests aimed at what the suite does not exercise: new inputs, fuzzing, property-based tests, exploratory sessions. When a bug escapes to production, ask which kind of test would have caught it and add that kind, not only that one case. Review the suite on a schedule and remove tests that duplicate each other.
- **Source:** Boris Beizer, *Software Testing Techniques* (2nd ed., Van Nostrand Reinhold, 1990), "The Pesticide Paradox and the Complexity Barrier" — "Every method you use to prevent or find bugs leaves a residue of subtler bugs against which those methods are ineffectual", and "Test suites wear out." — [source ↗](https://openlibrary.org/books/OL2205629M/Software_testing_techniques)
- **See also:** [Beyoncé Rule](#beyoncé-rule) · [Chaos Engineering](./operations.md#chaos-engineering) · [Test Oracle Problem](#test-oracle-problem) · [Dogfooding](./operations.md#dogfooding)

## One-Version Rule

`§ 97` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/one-version-rule/)

- **Concept:** When consumers may choose which version of a shared dependency to use, each choice becomes a conflict for someone who never made it.
- **Keep in mind:** Treat every second version as a debt with an owner and an end date
- **Mechanism:** Two components that pin different versions of the same library each work on their own. A program that comes to depend on both gets a link failure at best, or one copy picked at random at runtime, and the team that pays is the one that combined them, not the ones that pinned. Every extra version also adds another place a security fix or an upgrade has to land, and the copies drift apart until moving off the old one is a project of its own. Hiding the second copy, by shading or renaming, does not make the conflict go away. Allowing exactly one version per dependency removes the choice, so an upgrade can be done once for every caller, and adding a dependency no longer breaks a bystander through a version conflict.
- **Counter:** **Semantic Import Versioning** — where no one owns every caller, as across an open-source ecosystem, nobody can make the single change that moves everyone, so letting incompatible major versions live side by side under different import paths lets each caller upgrade on its own schedule and accepts the duplicate copies as the price, which is the approach Go modules take.
- **Guideline:** Keep one version of every shared dependency, internal or third-party, and do each upgrade as one change that moves every caller. When an upgrade cannot land in one step, allow a second version only under a different name, with an owner and an end date, and delete it when the date comes. Do not let a team fork or pin a shared library on its own. Where projects have genuinely different security, legal or release requirements, split them into separate repositories, but hold each one to a single version per dependency.
- **Source:** Titus Winters, "Version Control and Branch Management", in Winters, Manshreck & Wright, *Software Engineering at Google* (O'Reilly, 2020), ch. 16 — "For every dependency in our repository, there must be only one version of that dependency to choose.", shading solutions that "work neither in theory nor in practice", and "What is important is not whether we focus on monorepo; it's to adhere to the One-Version principle to the greatest extent possible"; Google Open Source, *The One Version Rule* (third-party policy) — "There may only be one version of a package in `//third_party`." The counter-force is Russ Cox, *Semantic Import Versioning* (research!rsc, 2018) — "to make it possible to upgrade the clients of that package one at a time and still have a buildable result". — [source ↗](https://abseil.io/resources/swe-book/html/ch16.html)
- **See also:** [Churn Rule](./organization.md#churn-rule) · [Hyrum's Law](./systems.md#hyrums-law) · [Beyoncé Rule](#beyoncé-rule)

## Small Changes

`§ 103` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/small-changes/)

- **Concept:** The larger a change sent for review, the less closely each line is read: defects slip through and the change waits longer for a first look.
- **Keep in mind:** Send a change small enough to read in one sitting
- **Mechanism:** A reviewer's attention runs out. In SmartBear's study of 2,500 reviews at Cisco, reviews of under 200 lines found defects at a relatively high rate and the results trailed off considerably above that; its authors concluded that "Anything larger overwhelms reviewers and defects are not uncovered." Google's guide adds the scheduling side: "It’s easier for a reviewer to find five minutes several times to review small CLs than to set aside a 30 minute block to review one large CL." At Google the median change modifies 24 lines, and authors wait a median of under an hour for initial feedback on small changes and about 5 hours on very large ones.
- **Counter:** **Per-Change Overhead** — every change pays a fixed cost whatever its size (a review round trip, a CI run, the reviewer switching context), so splitting work multiplies those costs and the waits between them; when reviews are slow, a chain of tiny dependent changes can take far longer to land than one coherent change.
- **Guideline:** Make each change one self-contained thing: about 100 lines is usually reasonable and 1000 lines usually too large, though the reviewer has the final say. Send refactoring separately from behaviour changes, and stack dependent changes instead of piling them into one. Do not split a purely mechanical change (a rename, generated code) just to hit a number, and do not cut a design so finely that the reviewer can no longer see what it does.
- **Source:** Google, "Small CLs", *Google Engineering Practices Documentation* — "100 lines is usually a reasonable size for a CL, and 1000 lines is usually too large, but it’s up to the judgment of your reviewer."; SmartBear Software, "Code Review at Cisco Systems", in *Best Kept Secrets of Peer Code Review* (Smart Bear, 2006) — a vendor's case study of 2,500 reviews, which recommends that "LOC under review should be under 200, not to exceed 400."; Caitlin Sadowski, Emma Söderberg, Luke Church, Michal Sipko & Alberto Bacchelli, *Modern Code Review: A Case Study at Google* (ICSE-SEIP, 2018) — the change size and review latency figures. DORA, "Working in small batches" (dora.dev) — the counter, the fixed cost per change: "One reason work is done in large batches is because of the large fixed cost of handing off changes." — [source ↗](https://google.github.io/eng-practices/review/developer/small-cls.html)
- **See also:** [Approve What Improves Code Health](#approve-what-improves-code-health) · [Boy Scout Rule](#boy-scout-rule) · [Linus's Law](#linuss-law) · [Little's Law](./performance.md#littles-law) · [Automation Bias](./cognition.md#automation-bias) · [Bad Fix Injection](#bad-fix-injection) · [Infant Mortality of Change](./operations.md#infant-mortality-of-change)

## Programming as Theory Building

`§ 104` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/programming-as-theory-building/)

- **Concept:** A program's design lives in the heads of the people who built it, and the code and documents carry only part of it, so once those people are gone, changes tend to erode the design even with full documentation in hand.
- **Keep in mind:** Code stays maintainable only while someone can say why it is the way it is
- **Mechanism:** Peter Naur argued that programming is mainly the programmers building up a theory of the matters at hand: how the program maps onto the world it serves, why each part is the way it is, and how a new demand fits into it. That knowledge stays with the people, "any documentation being an auxiliary, secondary product." In one case he describes, a second group extending a compiler had full documentation, annotated program texts, written design discussion and personal advice from the original authors, and still proposed patches that "effectively destroyed its power and simplicity"; the original group spotted them instantly. About ten years later, after others had changed it without that guidance, the original structure was "still visible, but made entirely ineffective by amorphous additions of many different kinds." Naur's conclusion: "The death of a program happens when the programmer team possessing its theory is dissolved," and rebuilding the theory merely from the documentation is "strictly impossible." Code accepted from a generator that nobody on the team has reasoned through is likely to start out in that state.
- **Counter:** **Fake the Rational Design** — Parnas and Clements argue for writing the design down as if it had been derived rationally and keeping that record current with every change, so new programmers do not have to depend completely on the old staff; where people move on often, a maintained record is a safer bet than counting on who stays.
- **Guideline:** When a system changes hands, plan an overlap: the new owners make real changes while the old team reviews them, and the handover ends when the old team stops catching patches that fight the design. Before merging code from a generator or a contractor, have the person who will own it explain why it is shaped the way it is; if nobody can, treat it as unowned. When a program's team is gone, Naur's advice is to discard the old text and let the new team solve the problem afresh, which he expects to cost no more than reviving it; where a rewrite is out of reach, rebuild the theory by pairing on real changes before restructuring anything.
- **Source:** Peter Naur, *Programming as Theory Building* (Microprocessing and Microprogramming, 1985) — programming as building "a certain kind of insight, a theory, of the matters at hand", the compiler case, "The death of a program happens when the programmer team possessing its theory is dissolved.", and revival from documentation being "strictly impossible". The counter-force is from David L. Parnas & Paul C. Clements, *A Rational Design Process: How and Why to Fake It* (IEEE Transactions on Software Engineering, 1986) — "When new programmers join the project they do not have to depend completely on the old staff for their information." — [source ↗](https://doi.org/10.1016/0165-6074(85)90032-8)
- **See also:** [Bus Factor](./organization.md#bus-factor) · [Curse of Knowledge](./cognition.md#curse-of-knowledge) · [Eagleson's Law](#eaglesons-law) · [Narratives, Not Slides](./decision.md#narratives-not-slides) · [Bad Fix Injection](#bad-fix-injection)

## Test Oracle Problem

`§ 105` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/test-oracle-problem/)

- **Concept:** A test can only catch a wrong answer if something independent of the code knows the right one, and for many programs nothing does.
- **Keep in mind:** Before trusting a passing test, ask what it was checked against
- **Mechanism:** Elaine Weyuker pointed out that "A frequently invoked assumption in program testing is that there is an oracle": the tester, or some other mechanism, can tell whether an output is correct. "A program is non-testable if either an oracle does not exist" or checking the output would take the tester an extraordinary amount of time. When nobody can say what the right answer is, the expected value in a test tends to come from running the code itself, and then the test records what the code does, not what it should do; it passes on every bug that was already there when it was written. Tests generated from the implementation are especially prone to this. Chen, Cheung and Yiu, building on Weyuker, wrote that "the availability of test oracles is pragmatically unattainable in most situations," and proposed metamorphic testing: derive follow-up inputs from tests that passed and check that the outputs relate the way they must, which needs no oracle.
- **Counter:** **Production as the Oracle** — for a cheap, reversible change, a partial and time-limited deployment judged against real traffic and SLOs catches problems no test author thought to write down.
- **Guideline:** For every test that guards something important, be able to say where its expected value came from: a spec, a hand calculation, an independent implementation, a domain expert. Treat snapshot tests and generated tests whose expectations were copied from the current output as change detectors, not as evidence the code is right. Where no oracle exists, test what must hold anyway: invariants, round trips, and relations between the outputs of related inputs. For a reversible change behind good monitoring, a canary can be the check; keep hand-built oracles for changes that are expensive to undo.
- **Source:** Elaine J. Weyuker, *On Testing Non-Testable Programs* (The Computer Journal, 1982) — "A frequently invoked assumption in program testing is that there is an oracle", and a program as non-testable when no oracle exists or checking takes an extraordinary amount of time; T. Y. Chen, S. C. Cheung & S. M. Yiu, *Metamorphic Testing: A New Approach for Generating Next Test Cases* (Technical Report HKUST-CS98-01, Hong Kong University of Science and Technology, 1998) — "the availability of test oracles is pragmatically unattainable in most situations", and tests that need no oracle. The counter-force is from Alec Warner & Štěpán Davidovič, "Canarying Releases", in *The Site Reliability Workbook* (O'Reilly, 2018) — canarying as "a partial and time-limited deployment of a change in a service and its evaluation." — [source ↗](https://doi.org/10.1093/comjnl/25.4.465)
- **See also:** [Pesticide Paradox](#pesticide-paradox) · [Beyoncé Rule](#beyoncé-rule) · [Automation Bias](./cognition.md#automation-bias) · [Type 1 vs Type 2 Decisions](./decision.md#type-1-vs-type-2-decisions) · [Infant Mortality of Change](./operations.md#infant-mortality-of-change) · [ELIZA Effect](./interaction.md#eliza-effect)

## Rule of Least Power

`§ 118` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/rule-of-least-power/)

- **Concept:** The more powerful the language that data, configuration or rules are written in, the less anything else can analyse, transform or reuse them.
- **Keep in mind:** Write it as data first, and reach for code only when data runs out
- **Mechanism:** The W3C TAG finding states it as "Powerful languages inhibit information reuse." Languages range from plain description such as HTML or the contents of a database, through limited logic such as access control lists and regular expressions, to imperative, Turing-complete languages such as Java or C. The price of that power is that "you typically cannot determine what a program in a Turing-complete language will do without actually running it." Information in a simple declarative form can be styled, indexed and analysed by tools its author never planned for. The finding contrasts weather data published in RDF, which a user can turn into a table, average or plot, with the same data inside a Java applet, which a search engine, without other information, cannot even tell is about weather. Less powerful languages are also usually easier to secure, and the security problems they do have are easier to find.
- **Counter:** **Embrace Programmatic Configuration** — the Borg, Omega and Kubernetes authors at Google found that configuration-management systems "tend to invent a domain-specific configuration language that (eventually) becomes Turing complete", with weaker tools such as debuggers and unit test frameworks; their answer is to "embrace the inevitability of programmatic configuration": keep the data in a simple format such as JSON or YAML and change it with a real programming language (ACM Queue, 2016).
- **Guideline:** For configuration, policy and published data, start with a declarative format such as plain JSON or a schema-checked YAML file, and move up one step at a time: a restricted expression language such as CEL or a regular expression before a general-purpose language. When a declarative file starts growing conditionals, loops or templating by convention, stop and choose a language on purpose, restricted or general, instead of letting the format turn into one. Logic that really is a program belongs in code.
- **Source:** Tim Berners-Lee & Noah Mendelsohn (eds.), *The Rule of Least Power* (W3C TAG Finding, 23 February 2006) — the principle, the range of languages, the weather example and the quotes; adapted from the Principle of Least Power in Berners-Lee's *Axioms of Web Architecture* (1998). Brendan Burns, Brian Grant, David Oppenheimer, Eric Brewer & John Wilkes, *Borg, Omega, and Kubernetes* (ACM Queue 14(1), 2016) — the counter-force. — [source ↗](https://www.w3.org/2001/tag/doc/leastPower.html)
- **See also:** [KISS Principle](#kiss-principle) · [Principle of Least Privilege](./security.md#principle-of-least-privilege) · [Wheel of Reincarnation](./systems.md#wheel-of-reincarnation)

## Zero-One-Infinity Rule

`§ 120` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/zero-one-infinity-rule/)

- **Concept:** A cap on how many of something a design allows, set at some number above one with no reason behind it, is a special case users have to memorise and that a real need will eventually hit.
- **Keep in mind:** Once you allow more than one, allow any number unless something real limits it
- **Mechanism:** Bruce MacLennan, writing to Marc Brooker about his post, says he formulated the principle in the early 1970s, when he was "working on programming language design and annoyed by all the arbitrary numbers that appeared in some of the languages of the day," and meant it "as a design principle for programming languages, and similar things, in order to keep them cognitively manageable." Brooker quotes him as "The only reasonable numbers are zero, one and infinity." The Jargon File gives the reasoning: there are often good reasons to allow one of something instead of none, but "if one decides to go further and allow N (for N > 1), then why not N+1? And if N+1, then why not N+2, and so on? Once above 1, there's no excuse not to allow any N; hence, infinity." Its examples are windows in a window system and letters in an OS's filenames, where the limit should be "address space and memory permitting." A cap like that cannot be worked out from anything, so users have to remember it and the code has to check it, and it stays put while needs grow. The target is arbitrary numbers, not numbers, as MacLennan told Brooker: "I certainly have no argument against estimates, limits, or numbers in general! As you said, the problem is with arbitrary numbers." MacLennan took the name from George Gamow's book *One Two Three... Infinity*. The rule is also credited, as folklore, to the Dutch computer pioneer Willem van der Poel; that attribution rests on a c2 wiki contributor's report that van der Poel confirmed it to him.
- **Counter:** **Put a Limit on Everything** — a limit nobody wrote down is still there, only untested; Marc Brooker warns that the rule's value "is lost when the word arbitrary is forgotten" and that the question to ask of each number is "where did this number come from?", not "why not infinity?"; SQLite "was originally designed with a policy of avoiding arbitrary limits," but "Because the upper bounds were not well defined, they were not tested, and bugs were often found when pushing SQLite to extremes," so since about 2008 it has defined limits and tests them; TigerBeetle's style guide asks engineers to "Put a limit on everything because, in reality, this is what we expect—everything has a limit" (brooker.co.za, 2015; SQLite, *Limits In SQLite*; TigerBeetle, *TIGER_STYLE.md*).
- **Guideline:** For every count limit in a language, schema, config format or API, write down where the number came from. If nobody can say, make it zero, one or unbounded. If it comes from a real resource such as memory, latency or a downstream system's capacity, keep it, name it, document it, test what happens at and just past it, and alarm before production gets close. In safety-critical code, or where input is untrusted, choose an explicit, tested bound over "unbounded".
- **In practice:** In the Windows API, "the maximum length for a path is MAX_PATH, which is defined as 260 characters," and Microsoft's documentation warns that "you may hit this limitation if you are cloning a git repo that has long file names into a folder that itself has a long name." Many functions in their Unicode versions accept paths of about 32,767 characters with the `\\?\` prefix, but the prefix cannot be used with a relative path, so relative paths "are always limited to a total of MAX_PATH characters." Windows 10 version 1607 removed the limit "from many common Win32 file and directory functions," but not by default: a machine-wide registry value has to be set and each application has to declare in its manifest that it is long-path aware, because the setting "will only affect applications that have been modified to take advantage of the new feature." [account ↗](https://learn.microsoft.com/en-us/windows/win32/fileio/maximum-file-path-limitation)
- **Source:** Bruce MacLennan, *Principles of Programming Language Design* (course page, University of Tennessee, 1998), adapted from his *Principles of Programming Languages: Design, Evaluation, and Implementation* (3rd ed., Oxford University Press, 1999; 1st ed. 1983) — the principle. Marc Brooker, *The Zero, One, Infinity Disease* (brooker.co.za, 2015) — the wording "The only reasonable numbers are zero, one and infinity." and MacLennan's own account of its origin (sent to Brooker), and the counter's question. *Zero-One-Infinity Rule*, The Jargon File — the N+1 reasoning and the examples. The attribution to Willem van der Poel is folklore, from the c2 wiki page *WillemLouisVanDerPoel*. The counter-force is from SQLite, *Limits In SQLite* (sqlite.org), and TigerBeetle, *TIGER_STYLE.md* (GitHub). Microsoft, *Maximum Path Length Limitation* (Microsoft Learn) — the example. — [source ↗](https://web.eecs.utk.edu/~bmaclenn/Classes/365/principles.html)
- **See also:** [Miller's Law](./cognition.md#millers-law) · [Principle of Least Astonishment](./interaction.md#principle-of-least-astonishment) · [Constant Work](./distributed-systems.md#constant-work)

## Bad Fix Injection

`§ 125` · Maintainability · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/bad-fix-injection/)

- **Concept:** A fix is made from where the failure shows, often by someone who does not know the code, so a sizeable share of fixes leave the bug partly in place or bring in a new one.
- **Keep in mind:** Review a fix as a new change, not as the end of a bug
- **Mechanism:** Brooks put it in *The Mythical Man-Month*: "The fundamental problem with program maintenance is that fixing a defect has a substantial (20-50 percent) chance of introducing another. So the whole process is two steps forward and one step back." He gave two reasons. A subtle defect shows itself as a local failure but "often has system-wide ramifications, usually nonobvious", so a minimum-effort fix "will repair the local and obvious", and unless the structure is pure or the documentation very fine, the far-reaching effects are overlooked; and the repairer "is usually not the man who wrote the code". Brooks gives no study for his range; later measurements, which count somewhat different things, come out within it or somewhat below it, but in the same order. In the 5ESS switching system, Purushothaman and Perry counted a later bug fix to the same lines as a sign that the earlier change was wrong; of the later changes to lines that an earlier fix had touched, about 40% were again fixes, which they summarized as "Nearly 40 percent of changes that were made to fix defects introduced one or more other defects in the software." Yin and colleagues examined 970 fixes to post-release bugs in Linux, FreeBSD, OpenSolaris and a commercial OS and found "at least 14.8%∼24.4%" incorrect, either bringing in a new problem or not fixing the original one completely; 43% of those caused crashes, hangs, data corruption or security problems. Fixes to concurrency bugs were the worst, 39% incorrect, as when a lock added to stop a data race introduced a deadlock. Those who made incorrect fixes knew the code less well: "27% of the incorrect fixes are made by developers who have never touched the source code files associated with the fix", while in most cases the developers who knew it best were still on the project.
- **Counter:** **Fix Bugs Before Writing New Code** — the longer a known bug waits, the more its fix costs and the less its fixer remembers, until it is someone else's code; Spolsky tells how Microsoft, after the first Word for Windows, adopted a "zero defects methodology" in which "the highest priority is to eliminate bugs before writing any new code", so a team that puts off fixes because fixes are risky can end up making costlier ones later, on code it no longer remembers (Spolsky, The Joel Test, 2000).
- **Guideline:** Treat every fix as a change in its own right: write a test that reproduces the bug before fixing it, then look past the symptom for the other callers and paths the same cause reaches. Give the fix, or at least its review, to someone who has worked in that code; when nobody has, say so in the review and test harder. Give fixes to concurrency and locking the closest look. Late in a release, accept only fixes whose bug is worse than the risk of a new one, and when the same lines keep getting fixed, redesign that part instead of patching it again. Otherwise fix bugs while they are fresh, by whoever wrote the code; a deferred fix is made later with less knowledge.
- **In practice:** Apache's Log4j security page lists CVE-2021-44228, which let an attacker who controls log messages execute code loaded from LDAP servers, as fixed in 2.15.0. A second advisory, CVE-2021-45046 (CVSS 9.0, critical), says "the fix to address CVE-2021-44228 in Log4j 2.15.0 was incomplete in certain non-default configurations": with a Thread Context Lookup in the pattern layout, attackers who control the Thread Context Map could still plant a JNDI lookup, resulting in an information leak and remote code execution in some environments, and it took 2.16.0 to close. The same page records it again in a later advisory, CVE-2026-34477: the fix for CVE-2025-68161 covered TLS hostname verification only when enabled through a system property, not through the verifyHostName attribute. [account ↗](https://logging.apache.org/security.html#CVE-2021-45046)
- **Source:** Fred Brooks, *The Mythical Man-Month* (Addison-Wesley, 1975), ch. 11, "Plan to Throw One Away", section "Two Steps Forward and One Step Back" — the 20–50 percent estimate, given without a cited study, and the two reasons. Zuoning Yin, Ding Yuan, Yuanyuan Zhou, Shankar Pasupathy & Lakshmi Bairavasundaram, *How Do Fixes Become Bugs?* (ESEC/FSE 2011) — the incorrect-fix rates, the concurrency figures and the 27%. Ranjith Purushothaman & Dewayne E. Perry, *Toward Understanding the Rhetoric of Small Source Code Changes* (IEEE Transactions on Software Engineering 31(6), 2005) — the 5ESS figure. "Bad fix" is Capers Jones's term for "secondary defects accidentally included in defect repairs" (*Software Defect Removal Efficiency*). The counter-force is from Joel Spolsky, *The Joel Test: 12 Steps to Better Code* (Joel on Software, 2000), step 5. — [source ↗](https://doi.org/10.1145/2025113.2025121)
- **See also:** [Lehman's Laws of Software Evolution](#lehmans-laws-of-software-evolution) · [Programming as Theory Building](#programming-as-theory-building) · [Chesterton's Fence](./systems.md#chestertons-fence) · [Small Changes](#small-changes) · [Infant Mortality of Change](./operations.md#infant-mortality-of-change)
