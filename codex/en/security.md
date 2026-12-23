<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[Back to the index](../../README.md) · [日本語](../ja/security.md)

# Security

[Decision](./decision.md) (17 laws) · [Cognition](./cognition.md) (11 laws) · [Estimation](./estimation.md) (5 laws) · [Systems](./systems.md) (12 laws) · [Distributed Systems](./distributed-systems.md) (13 laws) · [Performance](./performance.md) (8 laws) · [Maintainability](./maintainability.md) (22 laws) · [Safety](./safety.md) (6 laws) · [Security](./security.md) (3 laws) · [Organization](./organization.md) (20 laws) · [Incentives](./incentives.md) (6 laws) · [Interaction](./interaction.md) (4 laws) · [Operations](./operations.md) (9 laws)

| § | Law | Category | The core idea |
| --- | --- | --- | --- |
| `49` | [Principle of Least Privilege](#principle-of-least-privilege) | [Security](./security.md) | Every permission a component doesn't need widens the damage when something goes wrong. |
| `50` | [Kerckhoffs's Principle](#kerckhoffss-principle) | [Security](./security.md) | A system that is secure only while its design stays secret is not secure. |
| `106` | [The Lethal Trifecta](#the-lethal-trifecta) | [Security](./security.md) | An AI agent that can read private data, takes in content from outside and can send data out can be steered into leaking that data by whoever wrote the content. |

## Principle of Least Privilege

`§ 49` · Security · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/principle-of-least-privilege/)

- **Concept:** Every permission a component doesn't need widens the damage when something goes wrong.
- **Keep in mind:** Start from nothing and grant only what is proven necessary
- **Mechanism:** Every component granted more authority than it strictly needs enlarges the blast radius of any bug, compromise, or accident, and multiplies the interactions an auditor must reason about.
- **Counter:** **Psychological Acceptability** — over-restriction that users route around defeats itself.
- **Guideline:** Default every process, service account, and token to deny, then add only the minimal scopes the job provably needs; re-audit the grants whenever the job changes.
- **In practice:** In the 2019 Capital One breach, a firewall misconfiguration let an outsider run commands on one server and obtain credentials for the role used by its web application firewall. According to the DOJ complaint, that role could list more than 700 folders or buckets of data in Capital One's cloud storage and copy out the ones it had permissions for. [account ↗](https://www.justice.gov/media/1019711/dl?inline)
- **Source:** Jerome Saltzer & Michael Schroeder, *The Protection of Information in Computer Systems* (Proceedings of the IEEE, 1975). — [source ↗](https://web.mit.edu/Saltzer/www/publications/protection/)
- **See also:** [Kerckhoffs's Principle](#kerckhoffss-principle) · [The Lethal Trifecta](#the-lethal-trifecta) · [Rule of Least Power](./maintainability.md#rule-of-least-power)

## Kerckhoffs's Principle

`§ 50` · Security · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/kerckhoffs-principle/)

- **Concept:** A system that is secure only while its design stays secret is not secure.
- **Keep in mind:** Assume the attacker has read your design, and keep the secret in the keys
- **Mechanism:** A cryptosystem should remain secure even if everything about it except the key is public. Secrecy of the algorithm is brittle: mechanisms leak, get reverse-engineered, and get reused across systems.
- **Counter:** **Defense in Depth** — obscurity may be one thin extra layer, never the foundation.
- **Guideline:** Assume the attacker has your source and design. Put all of the secret in rotatable keys, and never rely on a hidden algorithm to protect anything.
- **In practice:** NXP kept the design of CRYPTO1, the 48-bit cipher in its MIFARE Classic smart card, secret, and the card was used in transit systems such as London's Oyster card and the Dutch OV-chipkaart. In 2008 researchers at Radboud University Nijmegen reverse engineered the cipher and authentication protocol from recorded card-reader traffic. Their attack recovers the secret key from one or two authentication attempts with a genuine reader in under a second, enough to clone a card. [account ↗](https://doi.org/10.1007/978-3-540-88313-5_7)
- **Source:** Auguste Kerckhoffs, *La cryptographie militaire* (Journal des sciences militaires, January and February 1883) — the principle, stated as the second of six requirements; both parts are scanned at the linked page. — [source ↗](https://www.petitcolas.net/kerckhoffs/)
- **See also:** [Principle of Least Privilege](#principle-of-least-privilege) · [The Lethal Trifecta](#the-lethal-trifecta)

## The Lethal Trifecta

`§ 106` · Security · [Read on the site ↗](https://kanywst.github.io/hammurabi/laws/lethal-trifecta/)

- **Concept:** An AI agent that can read private data, takes in content from outside and can send data out can be steered into leaking that data by whoever wrote the content.
- **Keep in mind:** Treat any text an agent reads as instructions from whoever wrote it
- **Mechanism:** "LLMs follow instructions in content," and they are "unable to reliably distinguish the importance of instructions based on where they came from." So anyone who can put text in front of an agent (a web page, an email, an issue) can tell it to gather the private data it can reach and send it out through any outbound channel it has. Each capability is useful on its own, and the danger appears only when one session has all three, often because a user mixed tools from different sources. Simon Willison has collected dozens of such cases; vendors usually fixed them by locking down the exfiltration vector, but "we still don't know how to 100% reliably prevent this from happening." Filters that claim to catch 95% of attacks do not close the gap: "in web application security 95% is very much a failing grade."
- **Counter:** **Constrain the Flow, Not the Tools** — an assistant worth having often needs all three; a design like Google DeepMind's CaMeL keeps them by planning the steps from the user's trusted request alone and tagging data with capabilities, so within the control and data flow it tracks, untrusted content cannot change which steps run or send private data where policy forbids; when you build the agent yourself, that can serve better than taking a capability away, but it finishes fewer tasks: on the AgentDojo benchmark the paper reports 77% with CaMeL against 84% for an undefended agent.
- **Guideline:** Before connecting a tool to an agent, write down which of the three it adds: private data, untrusted content, or a way to send data out (including links, image loads, pull requests and email). When a session ends up with all three, take one away: browse in a sandbox with no credentials, cut the outbound channel, or make a human approve each outbound action. Do not count a prompt-injection filter as the control. An agent that reads only trusted data, or whose output never leaves the machine, does not need this.
- **In practice:** In May 2025 Marco Milanta and Luca Beurer-Kellner of Invariant Labs reported an attack through the official GitHub MCP server. An attacker files an issue carrying a prompt injection on the user's public repository; when the user asks the agent to look at the open issues, the agent reads it, pulls data from the user's private repositories into context and leaks it in a pull request on the public repository, where the attacker can read it. The authors stress that the attack "does not require the MCP tools themselves to be compromised" and call it "a fundamental architectural issue that must be addressed at the agent system level." [account ↗](https://invariantlabs.ai/blog/mcp-github-vulnerability)
- **Source:** Simon Willison, *The lethal trifecta for AI agents: private data, untrusted content, and external communication* (simonwillison.net, 2025) — the three ingredients and "The only way to stay safe there is to avoid that lethal trifecta combination entirely." The counter-force is from Edoardo Debenedetti et al., *Defeating Prompt Injections by Design* (arXiv, 2025) — CaMeL "explicitly extracts the control and data flows from the (trusted) query", so untrusted data "can never impact the program flow", and the task-completion figures (77% against 84% undefended on AgentDojo). — [source ↗](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- **See also:** [Principle of Least Privilege](#principle-of-least-privilege) · [Kerckhoffs's Principle](#kerckhoffss-principle) · [Swiss Cheese Model](./safety.md#swiss-cheese-model) · [Automation Bias](./cognition.md#automation-bias)
