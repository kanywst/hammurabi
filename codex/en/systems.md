<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[Back to the index](../../README.md) · [日本語](../ja/systems.md)

# Systems

[Decision](./decision.md) (17 laws) · [Cognition](./cognition.md) (11 laws) · [Estimation](./estimation.md) (5 laws) · [Systems](./systems.md) (12 laws) · [Distributed Systems](./distributed-systems.md) (13 laws) · [Performance](./performance.md) (8 laws) · [Maintainability](./maintainability.md) (22 laws) · [Safety](./safety.md) (6 laws) · [Security](./security.md) (3 laws) · [Organization](./organization.md) (20 laws) · [Incentives](./incentives.md) (6 laws) · [Interaction](./interaction.md) (4 laws) · [Operations](./operations.md) (9 laws)

| § | Law | Category | The core idea |
| --- | --- | --- | --- |
| `03` | [Chesterton's Fence](#chestertons-fence) | [Systems](./systems.md) | Code or rules whose origin you don't know look like clutter, which makes them tempting to delete. |
| `06` | [Gall's Law](#galls-law) | [Systems](./systems.md) | Complex systems that work usually grew from simple systems that worked; designed ones rarely do. |
| `08` | [Hyrum's Law](#hyrums-law) | [Systems](./systems.md) | With enough users, every observable behavior of a system, bugs included, is depended on. |
| `15` | [Lindy Effect](#lindy-effect) | [Systems](./systems.md) | For ideas and software, the longer something has survived, the longer it is likely to last. |
| `19` | [Law of Leaky Abstractions](#law-of-leaky-abstractions) | [Systems](./systems.md) | Every non-trivial abstraction eventually exposes the details it was meant to hide. |
| `25` | [Worse is Better](#worse-is-better) | [Systems](./systems.md) | A simpler design that is easy to build and adopt tends to beat a more correct but complex one. |
| `30` | [Tesler's Law](#teslers-law) | [Systems](./systems.md) | A system's inherent complexity can't be removed, only moved to someone else. |
| `53` | [Ashby's Law of Requisite Variety](#ashbys-law-of-requisite-variety) | [Systems](./systems.md) | A controller can only handle a system if it can respond to as many states as the system has. |
| `65` | [Second-System Effect](#second-system-effect) | [Systems](./systems.md) | After a first success, designers tend to pack the ideas they deferred into the second system. |
| `68` | [The Bitter Lesson](#the-bitter-lesson) | [Systems](./systems.md) | In AI, general methods that scale with compute have, in the long run, beaten hand-coded human knowledge. |
| `69` | [Metcalfe's Law](#metcalfes-law) | [Systems](./systems.md) | Each new node adds value to every existing one, so a network's value outgrows its size. |
| `119` | [Wheel of Reincarnation](#wheel-of-reincarnation) | [Systems](./systems.md) | Hardware added to take one job off the main processor gains features one cheap step at a time until it is a general-purpose computer itself; then it either gets a helper of its own or is folded back into the main processor, and the cycle starts again. |

## Chesterton's Fence

`§ 03` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/chestertons-fence/)

- **Concept:** Code or rules whose origin you don't know look like clutter, which makes them tempting to delete.
- **Keep in mind:** Learn why it is there before you remove it, but set a deadline on the search
- **Mechanism:** A rule or a branch of code records the answer to a problem, not the problem. The incident it prevents, the customer it was written for and the person who added it are rarely in the file, so the answer looks like noise. Removing it is cheap and instant; the cost arrives later, often to someone else, when the problem it answered comes back.
- **Counter:** **Time-Boxed Archaeology** — taken absolutely the rule removes nothing ever, because the reason is sometimes gone with the person who had it.
- **Guideline:** You are forbidden from removing a "fence" (code/rule) until you can explain why it was put there — but put a deadline on the search. When it expires, take the fence down behind a flag, with a rollback ready, and watch what complains.
- **In practice:** In 2006 a Debian maintainer removed a line from OpenSSL's random number generator because Valgrind flagged it for reading uninitialized memory, writing that he had "no idea what effect this really has on the RNG." That line was what added the caller's data to the entropy pool, leaving the process ID as the only unpredictable input. Until the flaw was announced in May 2008, ssh-keygen on Debian-based systems could produce only about 32,767 different keys of each type and size. [account ↗](https://research.swtch.com/openssl)
- **Source:** G. K. Chesterton, *The Thing* (1929) — the original parable of the fence in the road. — [source ↗](https://www.chesterton.org/taking-a-fence-down/)
- **See also:** [Eagleson's Law](./maintainability.md#eaglesons-law) · [YAGNI](./maintainability.md#yagni) · [Bad Fix Injection](./maintainability.md#bad-fix-injection)

## Gall's Law

`§ 06` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/galls-law/)

- **Concept:** Complex systems that work usually grew from simple systems that worked; designed ones rarely do.
- **Keep in mind:** Distrust a design that has to work all at once to work at all
- **Mechanism:** A design written from scratch has to anticipate every interaction between its parts, and in a complex system most interactions are only discovered by running it. A simple system that works has already had its interactions tested by use; each addition is then a small change to something known. A system designed whole has to discover all its interactions at once, after the investment has been made.
- **Counter:** **Some Systems Cannot Grow From a Toy** — a payments ledger, a safety interlock or a protocol with many independent implementers has to be right in its first version, and evolving it in production means running the incorrect versions on real money or real people.
- **Guideline:** Ship the smallest version that does one real job end to end, and grow it in steps that each keep it working. When a rewrite is proposed, ask which working system it will grow from.
- **In practice:** In March 2005 the FBI terminated the Virtual Case File, a three-year, $170 million effort to replace its paper-based case management in one system, after a pilot in a field office confirmed the project was not working. The Justice Department's Inspector General recorded that its replacement, Sentinel, would instead be built in four overlapping phases, each delivering distinct capabilities, starting with a web portal. [account ↗](https://oig.justice.gov/sites/default/files/legacy/reports/FBI/a0614/final.pdf)
- **Source:** John Gall, *General Systemantics: An Essay on How Systems Work, and Especially How They Fail* (General Systemantics Press, 1975); reissued as *Systemantics: How Systems Work and Especially How They Fail* (Quadrangle, 1977) — "A complex system that works is invariably found to have evolved from a simple system that worked." — [source ↗](https://en.wikipedia.org/wiki/John_Gall_(author))
- **See also:** [Worse is Better](#worse-is-better) · [YAGNI](./maintainability.md#yagni) · [Second-System Effect](#second-system-effect) · [Strangler Fig](./maintainability.md#strangler-fig) · [No Silver Bullet](./estimation.md#no-silver-bullet)

## Hyrum's Law

`§ 08` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/hyrums-law/)

- **Concept:** With enough users, every observable behavior of a system, bugs included, is depended on.
- **Keep in mind:** Assume everything users can observe has been promised
- **Mechanism:** A contract says what is promised; users see what happens. Response order, timing, error text, the exact rounding: each is observable, and with enough users someone builds on each one, usually without knowing it was never promised. The cost lands on the maintainer, who discovers the dependency only when a "safe" internal change breaks a customer.
- **Counter:** **Deliberate Variance** — if every observable behavior were sacred nothing could ever change, so vary what you never promised — randomized iteration order, planned outages — and the dependency never forms.
- **Guideline:** "Internal" doesn't exist once you have users. Version and feature-flag what you promise; deliberately vary what you do not, so nobody can build on it in the first place.
- **In practice:** In 2010 a Fedora 14 development build of glibc shipped a faster memcpy for some Intel CPUs that copied memory backward, and audio in Adobe's 64-bit Flash plugin turned to noise. Flash had been calling memcpy on overlapping buffers, which the C standard leaves undefined but the old forward copy had happened to handle. The bug thread split over whether glibc should keep the old behavior, with Linus Torvalds arguing memcpy should simply act like memmove. [account ↗](https://bugzilla.redhat.com/show_bug.cgi?id=638477)
- **Source:** Hyrum Wright, *hyrumslaw.com*; canonicalized in *Software Engineering at Google* (Winters, Manshreck, Wright, 2020). — [source ↗](https://www.hyrumslaw.com/)
- **See also:** [Postel's Law](./distributed-systems.md#postels-law) · [Principle of Least Astonishment](./interaction.md#principle-of-least-astonishment) · [Beyoncé Rule](./maintainability.md#beyoncé-rule) · [Churn Rule](./organization.md#churn-rule) · [One-Version Rule](./maintainability.md#one-version-rule) · [Protocol Ossification](./distributed-systems.md#protocol-ossification)

## Lindy Effect

`§ 15` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/lindy-effect/)

- **Concept:** For ideas and software, the longer something has survived, the longer it is likely to last.
- **Keep in mind:** For things that must last, bet on what has already lasted
- **Mechanism:** For things that do not wear out, every year of survival is evidence of having passed tests that killed the alternatives: changes in hardware, fashion, maintainers and scale. Software that has lasted twenty years has had its bugs found, its edge cases documented and its operators trained. A new tool has not been tested yet, so its expected remaining life is short, however good it looks.
- **Counter:** **The Substrate Changes** — age measures survival under past conditions; when the hardware, scale or threat model shifts, the long-lived choice can be the one that was optimized for a world that no longer exists.
- **Guideline:** If you need a stable system for 10 years, choose a technology that has already been around for 10 years (e.g., PostgreSQL over a new NoSQL).
- **Source:** Coined by Albert Goldman (*New Republic*, 1964); formalized by Benoit Mandelbrot and popularized by Nassim Taleb, *Antifragile* (2012). — [source ↗](https://en.wikipedia.org/wiki/Lindy_effect)
- **See also:** [Worse is Better](#worse-is-better) · [Amara's Law](./estimation.md#amaras-law) · [Choose Boring Technology](./decision.md#choose-boring-technology)

## Law of Leaky Abstractions

`§ 19` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/leaky-abstractions/)

- **Concept:** Every non-trivial abstraction eventually exposes the details it was meant to hide.
- **Keep in mind:** Use the abstraction, but keep someone who knows what is under it
- **Mechanism:** An abstraction hides details by assuming they behave well, and they behave well only most of the time. TCP hides packet loss until the cable is cut; SQL hides access paths until a missing index turns a query from milliseconds into minutes. When the assumption breaks, the problem shows up in terms of the hidden layer, and only someone who understands that layer can read it.
- **Counter:** **Information Hiding** — most users of an abstraction never hit the leak, and the point of a layer is that most people do not have to learn what is underneath (Parnas, 1972).
- **Guideline:** Use abstractions to move fast, but ensure at least one person on the team understands the layer beneath it.
- **In practice:** At midnight UTC on January 1, 2017, a leap second stepped the clock back, and Cloudflare's RRDNS DNS software computed a negative response time by subtracting a start time from Go's time.Now(), which at the time was not monotonic. The negative value eventually reached rand.Int63n(), which panicked, and some DNS lookups for customers using CNAME records failed, peaking at about 0.2% of queries. [account ↗](https://blog.cloudflare.com/how-and-why-the-leap-second-affected-cloudflare-dns/)
- **Source:** Joel Spolsky, *The Law of Leaky Abstractions* (Joel on Software, 2002). — [source ↗](https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/)
- **See also:** [Tesler's Law](#teslers-law) · [Law of Demeter](./maintainability.md#law-of-demeter) · [End-to-End Arguments](./distributed-systems.md#end-to-end-arguments)

## Worse is Better

`§ 25` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/worse-is-better/)

- **Concept:** A simpler design that is easy to build and adopt tends to beat a more correct but complex one.
- **Keep in mind:** Keep the implementation simple and spend the care on the interface
- **Mechanism:** A simpler, "inferior" design that is easy to implement and adopt will beat a theoretically "correct" but complex design in the real world. Unix beat Lisp. HTTP beat CORBA.
- **Counter:** **The Right Thing** — Gabriel's own opposite: when the interface is hard to change later (a protocol, a file format, a security boundary) getting it right first can matter more than getting it out first.
- **Guideline:** For anything users will build on, ship the simplest version whose interface you can live with for years; keep the implementation simple and spend the care on the interface.
- **In practice:** In the 1980s the OSI networking standards were written by international committees that, unable to settle disputes between the computer and telecom camps, put options for both designs into the standard, making it larger and more complex. TCP/IP was already running on ARPA's network and its specifications were free, while OSI documents had to be bought from ISO. By the early 1990s TCP/IP had won, and in 1992 Internet engineers loudly rejected an ISO protocol offered as a replacement for IP. [account ↗](https://spectrum.ieee.org/osi-the-internet-that-wasnt)
- **Source:** Richard P. Gabriel, *Lisp: Good News, Bad News, How to Win Big* (1991) — the "Worse is Better" essay. — [source ↗](https://www.dreamsongs.com/RiseOfWorseIsBetter.html)
- **See also:** [Gall's Law](#galls-law) · [Lindy Effect](#lindy-effect) · [Second-System Effect](#second-system-effect) · [Rough Consensus and Running Code](./decision.md#rough-consensus-and-running-code)

## Tesler's Law

`§ 30` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/teslers-law/)

- **Concept:** A system's inherent complexity can't be removed, only moved to someone else.
- **Keep in mind:** Complexity only moves, so know who you moved it to
- **Mechanism:** Every system has an irreducible amount of complexity that cannot be removed — only relocated. Hide it from the user and it lands on the developer. Hide it from the developer and it lands on the operator. Hide it from the operator and it lands on the customer at 3 AM.
- **Counter:** **Accidental Complexity** — Brooks split complexity into essential and accidental; much of what a system carries is the accidental kind, and that can be deleted rather than moved.
- **Guideline:** When a "simple API" feels too clean, ask: who absorbed the complexity I just removed? If you can't name them, you didn't simplify — you displaced.
- **Source:** Larry Tesler, interviewed in Dan Saffer, *Designing for Interaction* (New Riders, 2006) — recalling that he formulated the Law of Conservation of Complexity at Apple in the mid-1980s while arguing for MacApp. — [source ↗](https://en.wikipedia.org/wiki/Law_of_conservation_of_complexity)
- **See also:** [Law of Leaky Abstractions](#law-of-leaky-abstractions) · [Ashby's Law of Requisite Variety](#ashbys-law-of-requisite-variety) · [No Silver Bullet](./estimation.md#no-silver-bullet)

## Ashby's Law of Requisite Variety

`§ 53` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/ashbys-law/)

- **Concept:** A controller can only handle a system if it can respond to as many states as the system has.
- **Keep in mind:** Match the system's variety, or cut it down
- **Mechanism:** A controller can regulate a system only if it can match the variety of states that system can produce. Under-powered control simply cannot cope with a sufficiently rich environment.
- **Counter:** **Constrain the Environment** — excess control variety is itself cost and complexity.
- **Guideline:** When incidents keep escaping your alerts and runbooks, either add matching response capability or deliberately shrink the system's state space: fewer configurations, stricter inputs.
- **Source:** W. Ross Ashby, *An Introduction to Cybernetics* (Chapman & Hall, 1956; the linked scan is the Wiley, New York, printing of the same year), ch. 11 — the law of requisite variety. — [source ↗](https://archive.org/details/introductiontocy00ashb)
- **See also:** [Tesler's Law](#teslers-law) · [Normal Accident Theory](./safety.md#normal-accident-theory) · [KISS Principle](./maintainability.md#kiss-principle)

## Second-System Effect

`§ 65` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/second-system-effect/)

- **Concept:** After a first success, designers tend to pack the ideas they deferred into the second system.
- **Keep in mind:** In a rewrite, carry over the constraints, not the wish list
- **Mechanism:** The first system is built cautiously, by someone unsure of the ground. Its success converts that caution into confidence, and every idea deferred the first time is loaded into the rewrite at once. The result, Brooks warns, is the most dangerous system a designer ever builds: over-general and late.
- **Counter:** **Dead-End Architecture** — some first systems cannot be grown: a data model, a platform or a security boundary that blocks the next step outright, and there a deliberate, scoped second system is the right call.
- **Guideline:** When rewriting, carry forward the constraints and not just the wish list. Cut the deferred features to the few that actually blocked users, and replace the original one piece at a time.
- **Source:** Fred Brooks, *The Mythical Man-Month* (Addison-Wesley, 1975), chapter 5. — [source ↗](https://en.wikipedia.org/wiki/Second-system_effect)
- **See also:** [Brooks' Law](./organization.md#brooks-law) · [Gall's Law](#galls-law) · [Worse is Better](#worse-is-better) · [Strangler Fig](./maintainability.md#strangler-fig)

## The Bitter Lesson

`§ 68` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/the-bitter-lesson/)

- **Concept:** In AI, general methods that scale with compute have, in the long run, beaten hand-coded human knowledge.
- **Keep in mind:** Bet on what gets better on its own when the budget doubles
- **Mechanism:** Across seven decades of AI research the approaches that won were search and learning scaled with available computation, not the ones that encoded human insight about the domain. Built-in knowledge helps in the short run and becomes the ceiling in the long run, because unlike computation it does not get cheaper every year.
- **Counter:** **Compute Is Not Free** — inside a fixed budget domain knowledge is often the only lever you have, and the lesson describes the trajectory of a field rather than the right move this quarter.
- **Guideline:** When choosing between encoding what you know and building something that learns from more data or more compute, ask which one improves on its own when the budget doubles. Bet on that one for anything with a multi-year horizon.
- **Source:** Richard S. Sutton, *The Bitter Lesson* (13 March 2019). — [source ↗](https://web.archive.org/web/2024/http://www.incompleteideas.net/IncIdeas/BitterLesson.html)
- **See also:** [Cargo Cult Engineering](./cognition.md#cargo-cult-engineering) · [Moore's Law](./performance.md#moores-law)

## Metcalfe's Law

`§ 69` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/metcalfes-law/)

- **Concept:** Each new node adds value to every existing one, so a network's value outgrows its size.
- **Keep in mind:** Add connections in a product, cut them in a team
- **Mechanism:** A network of n nodes has n(n−1)/2 possible connections, so its value was claimed to scale with n². The exponent is disputed — n log n fits real networks better — but the shape holds: each new node adds value to every existing node, which is why networks tip rather than grow smoothly.
- **Counter:** **The Same Quadratic Is a Cost** — connections are an asset between users and a liability between colleagues; Brooks' Law is Metcalfe's Law with the sign flipped.
- **Guideline:** For a product whose value comes from other users, spend early effort on the smallest network that is already useful to its own members, not on features. For a team, do the opposite and cut connections.
- **In practice:** In 2015 researchers at the Chinese Academy of Sciences tested four proposed network-value laws against real financial and user data from Tencent and Facebook. Metcalfe's law, value proportional to the square of the number of users, fit both companies' data better than the alternatives they tested, and the paper reports that costs also grew with the square of network size. It is one fit on two social platforms; the n log n critique by Briscoe, Odlyzko and Tilly still stands. [account ↗](https://doi.org/10.1007/s11390-015-1518-1)
- **Source:** Attributed to Robert Metcalfe (c. 1980); the n log n critique is Bob Briscoe, Andrew Odlyzko & Benjamin Tilly, *Metcalfe's Law is Wrong* (IEEE Spectrum, July 2006). — [source ↗](https://en.wikipedia.org/wiki/Metcalfe%27s_law)
- **See also:** [Dunbar's Number](./organization.md#dunbars-number) · [Brooks' Law](./organization.md#brooks-law)

## Wheel of Reincarnation

`§ 119` · Systems · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/wheel-of-reincarnation/)

- **Concept:** Hardware added to take one job off the main processor gains features one cheap step at a time until it is a general-purpose computer itself; then it either gets a helper of its own or is folded back into the main processor, and the cycle starts again.
- **Keep in mind:** Count each cheap extra on an offload unit as a step toward a second computer
- **Mechanism:** In mid-1967 Myer and Sutherland set out to specify a research display for an SDS-940 time-shared computer, and their paper walks through the cycle one step at a time. The simplest displays, such as the DEC Type 30 on the PDP-1, plot points from the computer's own registers, which ties the processor up generating the picture. "For just a little more money one can buy a data channel for the display," and the processor is free. Then a jump command lets the channel refresh the picture by itself; a subroutine feature draws repeated circuit symbols; a pushdown stack, conditional branches that react to light-pen hits and button pushes, and addressable load and store follow, and finally an interrupt system, since "considering what one has spent so far, that should not cost much to add." Each step solves a real problem, and almost every one is bought for "just a little more money." Then: "We have built up the display channel until it is itself a general purpose processor with a display." "In short, we have come exactly once around the wheel of reincarnation." The second turn starts the same way: much of the new processor's power is idle, tying it up to refresh a static picture seems wasteful, so one adds a channel to it. "The display processor starts simple and grows until it has become a full computer. Then it gives birth to a second processor which in turn begins to grow." The authors admit "It was not until we had traveled around the wheel several times that we realized what was happening." Following a view of Daniel Bobrow's, they left their display processor deliberately limited, with no addressable store command, and settled on a rule: "General computing power, whatever its purpose, should come from the central resources of the system. If these resources should prove inadequate, then it is the system, not the display, that needs more computing power." The Jargon File's entry adds the way back: someone "notices that it is inefficient to support two asymmetrical processors in the architecture and folds the function back into the main CPU, at which point the cycle begins again." The wheel kept turning after them: in 2014 the authors of GPUfs, a file system for code running on GPUs, wrote that their work "marks yet another turn of the “wheel of reincarnation”".
- **Counter:** **Domain-Specific Architectures** — Myer and Sutherland's way out assumes the central system can be given more power whenever it falls short, and that is no longer a safe bet; with the end of Dennard scaling and Moore's Law, Hennessy and Patterson judge it "highly unlikely, in our view, that processor architects and designers can sustain significant rates of performance improvements in general-purpose processors"; Google's TPU paper opens with "Many architects believe that major improvements in cost-energy-performance must now come from domain-specific hardware" and reports inference about 15 to 30 times faster than contemporary CPUs and GPUs (CACM, 2019; ISCA, 2017).
- **Guideline:** Before adding a feature to an offload device, a sidecar or a gateway, ask whether it adds control flow of its own: branches, subroutines, scripting, a scheduler. If it does, decide on purpose instead of drifting: keep the unit narrow and fixed in function, or move the work back to the general-purpose pool and give that pool more capacity. When measurements show the general-purpose path cannot meet the target at an acceptable cost, build the dedicated unit, and keep it minimal.
- **In practice:** In 2003 Jeffrey Mogul of HP Labs examined why "Network interface implementors have repeatedly attempted to offload TCP processing from the host CPU" with little success. A transport protocol makes a NIC far more complex, complexity lengthens time to market, and because Moore's Law rapidly speeds up general-purpose CPUs, "complex special-purpose NIC chips can fall behind CPU performance"; Mike O'Dell, quoted in the paper, observed that the protocol for talking to the front-end processor "was just as complex (often more so, in fact) as the protocol being `offloaded'." Mogul argued that offload was justified for RDMA NICs, but warned that the temptation to route ordinary TCP connections through them "must be resisted, because it will lead to over-complex RNICs, interfaces, and host OS modifications." [account ↗](https://www.usenix.org/legacy/events/hotos03/tech/full_papers/mogul/mogul.pdf)
- **Source:** T. H. Myer & I. E. Sutherland, *On the Design of Display Processors* (Communications of the ACM 11(6), 1968) — the wheel, the step-by-step cycle, the quotes and the rule that let them escape. Mark Silberstein, Bryan Ford & Emmett Witchel, *GPUfs: The Case for Operating System Services on GPUs* (Communications of the ACM 57(12), 2014) — "yet another turn". *wheel of reincarnation*, The Jargon File — the fold back into the main CPU. The counter-force is from John L. Hennessy & David A. Patterson, *A New Golden Age for Computer Architecture* (Communications of the ACM 62(2), 2019), and Norman P. Jouppi et al., *In-Datacenter Performance Analysis of a Tensor Processing Unit* (ISCA, 2017). Jeffrey C. Mogul, *TCP offload is a dumb idea whose time has come* (HotOS IX, 2003) — the example; Mogul does not use the term. Applying the wheel to sidecars and gateways is this entry's reading. — [source ↗](https://doi.org/10.1145/363347.363368)
- **See also:** [End-to-End Arguments](./distributed-systems.md#end-to-end-arguments) · [Rule of Least Power](./maintainability.md#rule-of-least-power) · [Moore's Law](./performance.md#moores-law)
