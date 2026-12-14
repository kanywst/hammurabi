<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[Back to the index](../../README.md) · [日本語](../ja/interaction.md)

# Interaction

[Decision](./decision.md) (16 laws) · [Cognition](./cognition.md) (11 laws) · [Estimation](./estimation.md) (5 laws) · [Systems](./systems.md) (12 laws) · [Distributed Systems](./distributed-systems.md) (12 laws) · [Performance](./performance.md) (8 laws) · [Maintainability](./maintainability.md) (22 laws) · [Safety](./safety.md) (6 laws) · [Security](./security.md) (3 laws) · [Organization](./organization.md) (19 laws) · [Incentives](./incentives.md) (6 laws) · [Interaction](./interaction.md) (4 laws) · [Operations](./operations.md) (9 laws)

| § | Law | Category | The core idea |
| --- | --- | --- | --- |
| `44` | [Hick's Law](#hicks-law) | [Interaction](./interaction.md) | The more options people are given, the longer they take to choose one. |
| `45` | [Fitts's Law](#fittss-law) | [Interaction](./interaction.md) | Small, distant targets take longer to hit and get missed more often. |
| `64` | [Principle of Least Astonishment](#principle-of-least-astonishment) | [Interaction](./interaction.md) | Behavior that surprises users costs more than behavior that is slightly worse but expected. |
| `128` | [ELIZA Effect](#eliza-effect) | [Interaction](./interaction.md) | People read understanding into a program that only keeps a conversation going, and then credit it with knowledge and judgement it does not have. |

## Hick's Law

`§ 44` · Interaction · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/hicks-law/)

- **Concept:** The more options people are given, the longer they take to choose one.
- **Keep in mind:** Make each option earn its place
- **Mechanism:** The time to make a decision grows logarithmically with the number of choices: **T = b·log₂(n+1)**. More options do not just add visual clutter — they measurably slow every user down. Hick measured choice among equally likely options; on a menu people already know, they search rather than choose, so the law applies most to unfamiliar screens.
- **Counter:** **Expert Efficiency** — hiding options behind menus and defaults costs frequent users clicks and discoverability; a dense screen that experts learn once can be faster than a sparse one.
- **Guideline:** Cut the number of choices on any screen or API surface to the few that matter; push the rest behind defaults and progressive disclosure. Fewer doors, faster decisions.
- **Source:** William E. Hick (1952) and Ray Hyman (1953) — the "Hick–Hyman Law." — [source ↗](https://doi.org/10.1080/17470215208416600)
- **See also:** [Miller's Law](./cognition.md#millers-law) · [Fitts's Law](#fittss-law)

## Fitts's Law

`§ 45` · Interaction · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/fitts-law/)

- **Concept:** Small, distant targets take longer to hit and get missed more often.
- **Keep in mind:** Make frequent actions big and close, and dangerous ones small and far
- **Mechanism:** The time to move to a target depends on its distance and size: distant, small targets are slow and error-prone; near, large targets are fast. Pointing is a physical act with a measurable cost.
- **Counter:** **Deliberate Friction** — the same law that makes a button easy to hit makes it easy to hit by accident; for irreversible actions a slower, harder target is the point.
- **Guideline:** Make frequent actions big and close to where the pointer already is; make destructive ones small, far from the frequent ones, and behind a confirmation. Screen edges and corners are effectively infinite targets, because the pointer stops there, so put primary actions there.
- **In practice:** Apple put the Macintosh menu bar at the top edge of the screen, while Microsoft, Sun and others attached menu bars to each window. Bruce Tognazzini, who wrote Apple's early interface guidelines, explained in 1999 that a menu on the screen edge has effectively infinite height, because the pointer stops there, so users can fling the mouse up without aiming, and he called Mac menus at least five times faster to reach. In a test he ran at Apple with a second monitor stacked above, so the menu bar was no longer on an edge, users overshot, slowed down, and their access times fell to about those of Windows users. [account ↗](https://www.asktog.com/columns/022DesignedToGiveFitts.html)
- **Source:** Paul M. Fitts, *The Information Capacity of the Human Motor System in Controlling the Amplitude of Movement* (Journal of Experimental Psychology, 1954). — [source ↗](https://doi.org/10.1037/h0055392)
- **See also:** [Hick's Law](#hicks-law)

## Principle of Least Astonishment

`§ 64` · Interaction · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/principle-of-least-astonishment/)

- **Concept:** Behavior that surprises users costs more than behavior that is slightly worse but expected.
- **Keep in mind:** When in doubt, do what users already expect
- **Mechanism:** Users arrive with a model assembled from every similar thing they have used. A behavior that is defensible but surprising costs more than a behavior that is slightly worse but predicted, because the surprise is paid again by every user, every time, forever.
- **Counter:** **Astonishment Is Relative** — designing only for today's expectations freezes bad conventions in place; sometimes the right move is to surprise everyone once, loudly, with a migration path.
- **Guideline:** When two designs are close, take the one that matches the convention your users already know — the flag name, the exit code, the sort order. Spend deliberate surprise only where you can afford to announce it.
- **In practice:** On August 11, 2020, Citibank meant to send Revlon's lenders only an interest payment but wired out nearly $900 million, including about $894 million of principal. In its Flexcube software, suppressing a principal payment required setting three fields (FRONT, FUND and PRINCIPAL) to an internal wash account, yet all three employees who built and approved the payment believed setting PRINCIPAL alone was enough. The approver wrote, "Principal is going to wash." [account ↗](https://www.nysd.uscourts.gov/sites/default/files/2021-02/20cv6539%20Citibank%20Opinion.pdf)
- **Source:** Long-standing folklore in language and interface design; stated explicitly in Michael F. Cowlishaw, *The Design of the REXX Language* (IBM Systems Journal, 1984). — [source ↗](https://en.wikipedia.org/wiki/Principle_of_least_astonishment)
- **See also:** [Hyrum's Law](./systems.md#hyrums-law) · [Curse of Knowledge](./cognition.md#curse-of-knowledge) · [Zero-One-Infinity Rule](./maintainability.md#zero-one-infinity-rule)

## ELIZA Effect

`§ 128` · Interaction · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/eliza-effect/)

- **Concept:** People read understanding into a program that only keeps a conversation going, and then credit it with knowledge and judgement it does not have.
- **Keep in mind:** Judge what a system understands by its conclusions, not its conversation
- **Mechanism:** Joseph Weizenbaum's ELIZA found keywords in what the user typed and reassembled the user's own words by script rules. Its best-known script imitated a Rogerian psychotherapist, a mode of conversation Weizenbaum chose because in a psychiatric interview one party "is free to assume the pose of knowing almost nothing of the real world." The rest came from the people typing. A user, Weizenbaum wrote, "further defends his impression (which even in real life may be illusory) by attributing to his conversational partner all sorts of background knowledge, insights and reasoning ability. But again, these are the speaker's contribution to the conversation." A reply that is hard to make sense of need not break the picture; it "may well result in an enhancement of the image of the partner", through further rationalisations that make more complicated readings of it seem reasonable, and only when those grow too massive and self-contradictory may the picture crumble. "Some subjects have been very hard to convince that ELIZA (with its present script) is not human." Weizenbaum drew the practical lesson himself: "Important decisions increasingly tend to be made in response to computer output," and ELIZA "shows, if nothing else, how easy it is to create and maintain the illusion of understanding, hence perhaps of judgment deserving of credibility. A certain danger lurks there." Automation bias is about leaning on an aid's output instead of checking it; this is earlier, in what people assume the system knows at all, and the more the exchange looks like talking to a person, the more they assume.
- **Counter:** **The Intentional Stance** — for a system too complex to predict from its design, ascribing beliefs and goals to it is often the only workable way to predict what it will do; Dennett argued that for the best chess-playing computers such prediction "works when no other sort of prediction of their behavior is manageable", that the choice "is pragmatic, and is not intrinsically right or wrong", and that one can take the design stance instead when acting as the system's redesigner (The Journal of Philosophy, 1971).
- **Guideline:** Before a chatbot or agent is trusted with a task, test it the way Weizenbaum said a teacher would: "The crucial test of understanding, as every teacher should know, is not the subject's ability to continue a conversation, but to draw valid conclusions from what he is being told." Check it on cases where you already know the right conclusion, and count a fluent explanation as no evidence. Design the interface to reveal misunderstanding, not to hide it: have it restate the request, show what it based the answer on, and say when it does not know. Do not add a human name, voice or persona to make a system seem more capable than its tested results. Saying an agent "wants" to make the tests pass is fine as a way to predict it; when those predictions fail, go to its design (prompt, tools, training data) instead.
- **In practice:** OpenAI's GPT-4o System Card (August 2024) reports that during early testing, including red teaming and internal user testing, users used language that might indicate forming connections with the model, such as "This is our last day together." The card says the risk of anthropomorphization may be heightened by GPT-4o's audio capabilities, and that generating content through a human-like, high-fidelity voice may exacerbate the problems hallucinations cause, "leading to increasingly miscalibrated trust." [account ↗](https://openai.com/index/gpt-4o-system-card/)
- **Source:** Joseph Weizenbaum, *ELIZA—A Computer Program For the Study of Natural Language Communication Between Man And Machine* (Communications of the ACM 9(1), 1966) — the program, the user's contribution to the conversation, the quotes and the test of understanding; the name "ELIZA effect" came later and is not in the paper. The counter-force is from Daniel C. Dennett, *Intentional Systems* (The Journal of Philosophy 68(4), 1971), p. 91. OpenAI, *GPT-4o System Card* (2024), section 5.1 "Anthropomorphization and Emotional Reliance" — the example. — [source ↗](https://doi.org/10.1145/365153.365168)
- **See also:** [Automation Bias](./cognition.md#automation-bias) · [Test Oracle Problem](./maintainability.md#test-oracle-problem)
