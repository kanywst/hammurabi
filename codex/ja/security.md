<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[目次に戻る](../../translations/ja.md) · [English](../en/security.md)

# セキュリティ

[意思決定](./decision.md) (17 条) · [認知](./cognition.md) (11 条) · [見積り](./estimation.md) (5 条) · [システム](./systems.md) (12 条) · [分散システム](./distributed-systems.md) (12 条) · [性能](./performance.md) (8 条) · [保守性](./maintainability.md) (22 条) · [安全工学](./safety.md) (6 条) · [セキュリティ](./security.md) (3 条) · [組織](./organization.md) (19 条) · [インセンティブ](./incentives.md) (6 条) · [ヒューマンインタフェース](./interaction.md) (4 条) · [運用](./operations.md) (9 条)

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `49` | [最小権限の原則 (Principle of Least Privilege)](#最小権限の原則-principle-of-least-privilege) | [セキュリティ](./security.md) | 不要な権限を持つ部品ほど、問題が起きたときの被害範囲が広がる。 |
| `50` | [ケルクホフスの原理 (Kerckhoffs's Principle)](#ケルクホフスの原理-kerckhoffss-principle) | [セキュリティ](./security.md) | 設計が秘密である間だけ安全なシステムは、安全ではない。 |
| `106` | [致命的な三点セット (The Lethal Trifecta)](#致命的な三点セット-the-lethal-trifecta) | [セキュリティ](./security.md) | 非公開データを読めて、外から来た内容を取り込み、外へデータを送れる AI エージェントは、その内容を書いた誰にでも操られてデータを漏らしうる。 |

## 最小権限の原則 (Principle of Least Privilege)

`§ 49` · セキュリティ · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/principle-of-least-privilege/)

- **概念:** 不要な権限を持つ部品ほど、問題が起きたときの被害範囲が広がる。
- **心得:** 権限はゼロから始め、必要と示せたものだけ足す
- **メカニズム:** 必要な分を超える権限を与えられた部品は、バグや侵害、事故が起きたときの被害範囲を広げ、監査する人が考えなければならない相互作用も増やす。
- **対立概念:** **心理的受容性** — 利用者が回避するほど厳しい制限は、かえって守りを崩す。
- **判断の指針:** プロセス、サービスアカウント、トークンはすべて既定で拒否にし、その仕事に必要だと確かめられた最小限のスコープだけを加える。仕事の内容が変わったら、そのたびに権限を監査し直す。
- **実例:** 2019年の Capital One の情報流出では、ファイアウォールの設定ミスにより、外部の人物が一つのサーバ上でコマンドを実行し、Web アプリケーションファイアウォールが使うロールの認証情報を手に入れた。司法省の訴状によれば、このロールはCapital One のクラウドストレージにある700を超えるフォルダやバケットを一覧でき、権限のあるものからデータをコピーできた。 [記録 ↗](https://www.justice.gov/media/1019711/dl?inline)
- **出典:** Jerome Saltzer & Michael Schroeder『The Protection of Information in Computer Systems』(Proceedings of the IEEE, 1975)。 — [原典 ↗](https://web.mit.edu/Saltzer/www/publications/protection/)
- **関連:** [ケルクホフスの原理 (Kerckhoffs's Principle)](#ケルクホフスの原理-kerckhoffss-principle) · [致命的な三点セット (The Lethal Trifecta)](#致命的な三点セット-the-lethal-trifecta) · [最小パワーの原則 (Rule of Least Power)](./maintainability.md#最小パワーの原則-rule-of-least-power)

## ケルクホフスの原理 (Kerckhoffs's Principle)

`§ 50` · セキュリティ · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/kerckhoffs-principle/)

- **概念:** 設計が秘密である間だけ安全なシステムは、安全ではない。
- **心得:** 設計は読まれている前提で、秘密は鍵だけに置く
- **メカニズム:** 暗号方式は、鍵以外のすべてが公開されても安全であるべきだ。アルゴリズムを秘密にして守るやり方はもろい。仕組みは漏れるし、リバースエンジニアリングされるし、他のシステムで使い回される。
- **対立概念:** **多層防御** — 秘匿は薄い追加の一層にはなっても、土台には決してならない。
- **判断の指針:** 攻撃者はソースコードも設計もすべて手にしている前提で考える。秘密はすべて交換できる鍵に寄せ、隠したアルゴリズムで何かを守ろうとしない。
- **実例:** NXP は MIFARE Classic カードに使う48ビットの暗号 CRYPTO1 の設計を非公開にしていた。このカードはロンドンの Oyster カードやオランダの OV-chipkaart などの交通システムで使われていた。2008年、ラドバウド大学ナイメーヘンの研究者たちはカードと読み取り機の通信を記録して暗号と認証プロトコルを解析した。本物の読み取り機との1、2回の認証から1秒足らずで秘密鍵を取り出せる攻撃を示し、カードの複製も可能になった。 [記録 ↗](https://doi.org/10.1007/978-3-540-88313-5_7)
- **出典:** Auguste Kerckhoffs『La cryptographie militaire』(Journal des sciences militaires, 1883 年 1 月・2 月)。6 つの要件の 2 番目としてこの原理を述べた論文の出典。リンク先に両号のスキャンがある。 — [原典 ↗](https://www.petitcolas.net/kerckhoffs/)
- **関連:** [最小権限の原則 (Principle of Least Privilege)](#最小権限の原則-principle-of-least-privilege) · [致命的な三点セット (The Lethal Trifecta)](#致命的な三点セット-the-lethal-trifecta)

## 致命的な三点セット (The Lethal Trifecta)

`§ 106` · セキュリティ · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/lethal-trifecta/)

- **概念:** 非公開データを読めて、外から来た内容を取り込み、外へデータを送れる AI エージェントは、その内容を書いた誰にでも操られてデータを漏らしうる。
- **心得:** エージェントが読む文章は、書いた人からの指示だと思う
- **メカニズム:** LLM は内容の中にある指示に従う。しかも指示の重みを、それがどこから来たかで確実に区別することができない。だから Web ページでもメールでも issue でも、エージェントの前に文章を置ける人は、エージェントが触れる非公開データを集めて、手持ちの送信手段で外に出すよう指示できる。三つの能力はそれぞれ単独なら役に立つ。危険になるのは一つのセッションが三つともそろえたときで、利用者が出どころの違うツールを組み合わせた結果そうなることが多い。Simon Willison はこうした事例を何十件も集めている。ベンダーはたいてい持ち出しの経路をふさいで直したが、「これを 100% 確実に防ぐ方法は、まだわかっていない」。攻撃の 95% を捕まえると謳うフィルタでは穴はふさがらない。「Web アプリケーションのセキュリティでは、95% は明らかに落第点だ」。
- **対立概念:** **道具ではなく流れを縛る** — 役に立つアシスタントは三つを同時に要することが多い。Google DeepMind の CaMeL のような設計は、信頼できる利用者の依頼だけから手順を組み、データに権限の印をつけて三つとも残す。そうすれば、CaMeL が追跡する制御とデータの流れの範囲では、信頼できない内容がどの手順を実行するかを変えることも、ポリシーが禁じる先へ非公開データを送ることもできない。エージェントを自分で作るなら、能力を一つ外すよりこちらが合うこともある。ただし、こなせるタスクは減る。論文によれば、ベンチマーク AgentDojo で CaMeL は77%、防御なしのエージェントは84%だった。
- **判断の指針:** エージェントにツールをつなぐ前に、そのツールが三つのどれを足すかを書き出す。非公開データ、信頼できない内容、外へ送る手段(リンク、画像の読み込み、プルリクエスト、メールを含む)だ。一つのセッションに三つがそろったら、一つを外す。認証情報のないサンドボックスで閲覧させる、送信経路を断つ、外への送信は一件ずつ人が承認する、のどれかにする。プロンプトインジェクションのフィルタを対策として数えない。信頼できるデータだけを読むエージェントや、出力が手元から出ないエージェントには要らない。
- **実例:** 2025年5月、Invariant Labs の Marco Milanta と Luca Beurer-Kellner は、GitHub 公式 MCP サーバを通した攻撃を報告した。攻撃者は利用者の公開リポジトリに、プロンプトインジェクションを仕込んだ issue を立てる。利用者がエージェントに open な issue を見るよう頼むと、エージェントはそれを読み、利用者の非公開リポジトリのデータをコンテキストに取り込み、公開リポジトリへのプルリクエストに書き出してしまう。攻撃者はそこで読める。著者らは、この攻撃は "does not require the MCP tools themselves to be compromised" と強調し、"a fundamental architectural issue that must be addressed at the agent system level." だと書いている。 [記録 ↗](https://invariantlabs.ai/blog/mcp-github-vulnerability)
- **出典:** Simon Willison『The lethal trifecta for AI agents: private data, untrusted content, and external communication』(simonwillison.net, 2025)。三つの要素と "The only way to stay safe there is to avoid that lethal trifecta combination entirely." の出典。対抗原理は Edoardo Debenedetti ほか『Defeating Prompt Injections by Design』(arXiv, 2025) から。CaMeL が "explicitly extracts the control and data flows from the (trusted) query" し、信頼できないデータが "can never impact the program flow" とする出典で、タスク達成率（AgentDojo で77%、防御なしは84%）も同じ論文による。 — [原典 ↗](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- **関連:** [最小権限の原則 (Principle of Least Privilege)](#最小権限の原則-principle-of-least-privilege) · [ケルクホフスの原理 (Kerckhoffs's Principle)](#ケルクホフスの原理-kerckhoffss-principle) · [スイスチーズモデル (Swiss Cheese Model)](./safety.md#スイスチーズモデル-swiss-cheese-model) · [自動化バイアス (Automation Bias)](./cognition.md#自動化バイアス-automation-bias)
