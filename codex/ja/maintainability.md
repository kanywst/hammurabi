<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[目次に戻る](../../translations/ja.md) · [English](../en/maintainability.md)

# 保守性

[意思決定](./decision.md) (17 条) · [認知](./cognition.md) (11 条) · [見積り](./estimation.md) (5 条) · [システム](./systems.md) (12 条) · [分散システム](./distributed-systems.md) (13 条) · [性能](./performance.md) (8 条) · [保守性](./maintainability.md) (22 条) · [安全工学](./safety.md) (6 条) · [セキュリティ](./security.md) (3 条) · [組織](./organization.md) (20 条) · [インセンティブ](./incentives.md) (6 条) · [ヒューマンインタフェース](./interaction.md) (4 条) · [運用](./operations.md) (9 条)

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `22` | [カーニハンの法則 (Kernighan's Law)](#カーニハンの法則-kernighans-law) | [保守性](./maintainability.md) | デバッグは書くより難しい。だから、最大限に凝って書いたコードは自分でもデバッグできない。 |
| `29` | [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) | [保守性](./maintainability.md) | コードが劣化するのは、片付けが、めったに実施されないリファクタリングに先送りされがちだからだ。 |
| `35` | [リーナスの法則 (Linus's Law)](#リーナスの法則-linuss-law) | [保守性](./maintainability.md) | 一人では見つからないバグも、同じコードを見る別の人にはあっさり分かることが多い。 |
| `43` | [イーグルソンの法則 (Eagleson's Law)](#イーグルソンの法則-eaglesons-law) | [保守性](./maintainability.md) | 半年見ていない自分のコードは、他人が書いたコードも同然だ。 |
| `54` | [デメテルの法則 (Law of Demeter)](#デメテルの法則-law-of-demeter) | [保守性](./maintainability.md) | 他のオブジェクトの内部をたどるコードは、その連鎖のどこが変わっても壊れる。 |
| `58` | [YAGNI (YAGNI)](#yagni-yagni) | [保守性](./maintainability.md) | 想像した将来のために書いたコードは、今の工数を食い、実際の要件に合うこともまれだ。 |
| `59` | [KISS の原則 (KISS Principle)](#kiss-の原則-kiss-principle) | [保守性](./maintainability.md) | システムは、普通の人が悪条件の中でも直せる程度に単純である必要がある。 |
| `60` | [DRY 原則 (DRY Principle)](#dry-原則-dry-principle) | [保守性](./maintainability.md) | 同じ知識を二か所に置くと、一緒に変わる保証がないので食い違っていく。 |
| `63` | [単一責任の原則 (Single Responsibility Principle)](#単一責任の原則-single-responsibility-principle) | [保守性](./maintainability.md) | 二つの利用者グループに使われるモジュールには、両方から食い違う変更要求が届く。 |
| `86` | [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](#コードの健全性を上げるなら承認する-approve-what-improves-code-health) | [保守性](./maintainability.md) | すべての変更に完璧を求めるとレビューが遅くなり、遅いレビューはコードベースを良くするどころか悪くする。 |
| `87` | [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule) | [保守性](./maintainability.md) | 共有コードベースでは、どのテストも確かめていない挙動こそが予告なく変わる。 |
| `90` | [ストラングラーフィグ (Strangler Fig)](#ストラングラーフィグ-strangler-fig) | [保守性](./maintainability.md) | 稼働中のシステムは、一度に置き換えるより、周縁から少しずつ置き換えるほうがたいてい安全だ。 |
| `92` | [技術的負債 (Technical Debt)](#技術的負債-technical-debt) | [保守性](./maintainability.md) | 問題を十分に理解する前に出したコードは、誰かが書き直すまで、そのコードをその後変えるたびに余計なコストを生む。 |
| `93` | [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) | [保守性](./maintainability.md) | 実際に使われているプログラムは、変わり続けなければ役に立たなくなる。そして変えるたびに、手をかけて単純にしない限り複雑になっていく。 |
| `95` | [殺虫剤のパラドックス (Pesticide Paradox)](#殺虫剤のパラドックス-pesticide-paradox) | [保守性](./maintainability.md) | バグを見つける方法はどれも、その方法では見つからないバグを残す。だから変わらないテストスイートが見つけるバグは減っていく。 |
| `97` | [ワン・バージョン・ルール (One-Version Rule)](#ワンバージョンルール-one-version-rule) | [保守性](./maintainability.md) | 共有する依存先のどのバージョンを使うかを利用者が選べると、選ぶたびに、選んでいない誰かが衝突を抱える。 |
| `103` | [小さな変更 (Small Changes)](#小さな変更-small-changes) | [保守性](./maintainability.md) | レビューに出す変更が大きいほど、一行ずつは丁寧に読まれなくなる。欠陥はすり抜け、最初に見てもらうまでの待ちも長くなる。 |
| `104` | [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building) | [保守性](./maintainability.md) | プログラムの設計は作った人たちの頭の中にあり、コードや文書が運べるのはその一部だけだ。だから作った人たちがいなくなると、文書がそろっていても、変更を重ねるうちに設計が崩れやすい。 |
| `105` | [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem) | [保守性](./maintainability.md) | テストが誤った答えを捕まえられるのは、コードとは別に正しい答えを知っているものがあるときだけだ。そして多くのプログラムには、それがない。 |
| `118` | [最小パワーの原則 (Rule of Least Power)](#最小パワーの原則-rule-of-least-power) | [保守性](./maintainability.md) | データ、設定、ルールを書く言語が強力になるほど、ほかのものがそれを分析し、変換し、再利用することは難しくなる。 |
| `120` | [ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)](#ゼロワン無限の法則-zero-one-infinity-rule) | [保守性](./maintainability.md) | 設計で許す数に、根拠のないまま一より大きな上限を設けると、それは利用者が覚えておくしかない例外になり、いずれ本当に必要な数がそこにぶつかる。 |
| `125` | [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection) | [保守性](./maintainability.md) | 修正は不具合が見えた場所から始まり、そのコードを知らない人が直すことも多い。だから修正のかなりの割合は、元のバグを残すか、新しいバグを持ち込む。 |

## カーニハンの法則 (Kernighan's Law)

`§ 22` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/kernighans-law/)

- **概念:** デバッグは書くより難しい。だから、最大限に凝って書いたコードは自分でもデバッグできない。
- **心得:** 疲れた他人でもデバッグできるコードを書く
- **メカニズム:** Kernighan と Plauger の原文はこうだ。「デバッグがそもそもプログラムを書くことの2倍難しいのは誰でも知っている。だから、書くときに精一杯賢く書いたら、いったいどうやってデバッグするのか」。書くときは設計全体が頭に入っている。デバッグは症状から始まり、たいていは数か月後で、別の人が担当することも多い。その人はコードだけを手がかりに文脈を組み立て直さなければならない。書く手間を減らす技巧は、どれもこの組み立て直しを長引かせる。
- **対立概念:** **抽象化の力** — 凝った版のほうが、短くて正しいこともある。うまく選んだデータ構造やライブラリは、「単純な」手書きのループに残り続ける種類のバグを丸ごとなくせる。
- **判断の指針:** レビューでは、次のオンコール担当が作者に聞かずにそのコードを説明できるかを確かめる。残す価値のある技巧なら、名前を付け、解説へのリンクを置き、振る舞いを固定するテストを足す。
- **出典:** Brian W. Kernighan & P. J. Plauger『The Elements of Programming Style』第 2 版 (McGraw-Hill, 1978) 第 2 章。原文の出典。「定義上、デバッグするだけの賢さが足りない」という形は後世の言い換えである。 — [原典 ↗](https://en.wikipedia.org/wiki/The_Elements_of_Programming_Style)
- **関連:** [イーグルソンの法則 (Eagleson's Law)](#イーグルソンの法則-eaglesons-law) · [KISS の原則 (KISS Principle)](#kiss-の原則-kiss-principle) · [ブランドリーニの法則 (Brandolini's Law)](./cognition.md#ブランドリーニの法則-brandolinis-law)

## ボーイスカウトの規則 (Boy Scout Rule)

`§ 29` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/boy-scout-rule/)

- **概念:** コードが劣化するのは、片付けが、めったに実施されないリファクタリングに先送りされがちだからだ。
- **心得:** 触ったところは、同じ差分の中で少しだけきれいにする
- **メカニズム:** コードベースが劣化するのは、片付けがいつも「誰か別の人の仕事」になるからだ。エンジニアはそれぞれ散らかった状態の影響を受けながら、直すのは将来のリファクタリングに回し、そのリファクタリングは結局来ない。グラフは右肩下がりになる。
- **対立概念:** **1つの差分に1つの理由** — 振る舞いの変更に片付けが相乗りすると、変更そのものが埋もれる。ついでに40箇所をリネームした PR は、誰もレビューしない。
- **判断の指針:** コードは必ず来たときよりもきれいにして去る。ただし片付けは、同じ差分の中で読み切れる大きさにとどめる。1行のリネーム、分かりやすくしたコメント、使われていない分岐の削除くらいだ。それより大きい片付けは別のコミットにする。
- **出典:** Robert C. Martin『The Boy Scout Rule』(Kevlin Henney 編『97 Things Every Programmer Should Know』O'Reilly, 2010 所収)。ベーデン＝パウエルの「この世界を来たときより少しだけ良くして去れ」を翻案した規則の出典。『Clean Code』(2008) にも記述がある。 — [原典 ↗](https://www.oreilly.com/library/view/97-things-every/9780596809515/ch08.html)
- **関連:** [逸脱の常態化 (Normalization of Deviance)](./safety.md#逸脱の常態化-normalization-of-deviance) · [割れ窓理論 (Broken Windows Theory)](./safety.md#割れ窓理論-broken-windows-theory) · [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](#コードの健全性を上げるなら承認する-approve-what-improves-code-health) · [技術的負債 (Technical Debt)](#技術的負債-technical-debt) · [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) · [小さな変更 (Small Changes)](#小さな変更-small-changes)

## リーナスの法則 (Linus's Law)

`§ 35` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/linus-law/)

- **概念:** 一人では見つからないバグも、同じコードを見る別の人にはあっさり分かることが多い。
- **心得:** 同じ種類のバグが抜けるなら、目を凝らすより違う目を足す
- **メカニズム:** 「十分な目玉があれば、あらゆるバグは浅い。」一人では手に負えないように見える欠陥も、独立した多くの視点が加わると簡単な問題に変わることが多い。ただし、その人たちが実際にコードを見られることが前提だ。
- **対立概念:** **目は多くても見ていない** — 公開されていることとレビューされていることは別だ。Heartbleed のバグは2014年に公表されるまで、2年間 OpenSSL の公開ソースに残っていた。コードによっては、気軽に眺める大勢より、報酬を受けた少数の専門家の目が必要になる。
- **判断の指針:** 同じ種類のバグが何度もすり抜けるなら、同じ人がもっと慎重にレビューしても解決しない。視点の違う多くの人にコードを見せる。レビュアーを入れ替え、社内ライブラリを公開し、バグバウンティを実施する。
- **実例:** Heartbleed のバグは2011年12月に OpenSSL に入り、2012年3月の OpenSSL 1.0.1 で出荷された。誰でも読めるコードで、ウェブの多くのサーバーで動いていた。それでも公になったのは2014年4月7日で、Codenomicon のエンジニアたちと Google Security の Neel Mehta がそれぞれ独立に見つけてからだった。読める目が多いことと、実際に読む人が多いことは違う。 [記録 ↗](https://heartbleed.com/)
- **出典:** Eric S. Raymond『The Cathedral and the Bazaar』(1999)。Linus Torvalds にちなんで名付けられた法則の出典。 — [原典 ↗](https://web.archive.org/web/2024/http://www.catb.org/~esr/writings/cathedral-bazaar/cathedral-bazaar/)
- **関連:** [カニンガムの法則 (Cunningham's Law)](./organization.md#カニンガムの法則-cunninghams-law) · [ブランドリーニの法則 (Brandolini's Law)](./cognition.md#ブランドリーニの法則-brandolinis-law) · [小さな変更 (Small Changes)](#小さな変更-small-changes)

## イーグルソンの法則 (Eagleson's Law)

`§ 43` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/eaglesons-law/)

- **概念:** 半年見ていない自分のコードは、他人が書いたコードも同然だ。
- **心得:** 半年後の、他人になった自分に向けて書く
- **メカニズム:** 「半年見ていない自分のコードは、他人が書いたも同然である。」コードについての頭の中のモデルは、コードそのものよりずっと早く消えていく。文脈はソースには残らない。
- **対立概念:** **コメントは腐る** — 最新だと確実に言えるのはコードだけだ。保守されないコメントや ADR は自信ありげな嘘になり、何もないより悪い。
- **判断の指針:** コードとコミットメッセージは、半年後には他人同然になる自分に向けて書く。コードを読んでも分からない判断は、その「なぜ」を頭の中だけにとどめず、コメントか ADR に残す。
- **出典:** 出所は不明。Peter Eagleson という人物に帰されるプログラミングの口伝だが、その人物について他の記録はなく、初出も見つかっていない。プログラミングの法則集の中で流布している。 — [原典 ↗](https://wiki.c2.com/?EaglesonsLaw)
- **関連:** [チェスタトンの柵 (Chesterton's Fence)](./systems.md#チェスタトンの柵-chestertons-fence) · [カーニハンの法則 (Kernighan's Law)](#カーニハンの法則-kernighans-law) · [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building)

## デメテルの法則 (Law of Demeter)

`§ 54` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/law-of-demeter/)

- **概念:** 他のオブジェクトの内部をたどるコードは、その連鎖のどこが変わっても壊れる。
- **心得:** 隣とだけ話し、隣の隣には手を伸ばさない
- **メカニズム:** 他のオブジェクトの内部をたどって呼び出すコード（`a.getB().getC().doThing()`）は、依存の連鎖全体と結びついてしまう。そのため連鎖のどこかが変わると、その影響が伝わってこのコードが壊れる。
- **対立概念:** **教条より実用** — 厳密に適用すると、転送メソッドやラッパーが増えすぎる。
- **判断の指針:** メソッドを呼ぶ相手は、直接の協力オブジェクト、引数、自分で生成したオブジェクト、自分のフィールドに限る。getter をつなげて呼んでいるなら、データを持っているオブジェクトの側にメソッドを足す。
- **出典:** Karl Lieberherr & Ian Holland『Assuring Good Style for Object-Oriented Programs』(IEEE Software, 1989)。 — [原典 ↗](https://doi.org/10.1109/52.35588)
- **関連:** [リーキー・アブストラクション (Law of Leaky Abstractions)](./systems.md#リーキーアブストラクション-law-of-leaky-abstractions) · [DRY 原則 (DRY Principle)](#dry-原則-dry-principle) · [単一責任の原則 (Single Responsibility Principle)](#単一責任の原則-single-responsibility-principle)

## YAGNI (YAGNI)

`§ 58` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/yagni/)

- **概念:** 想像した将来のために書いたコードは、今の工数を食い、実際の要件に合うこともまれだ。
- **心得:** 想像した将来ではなく、いまある要件のために作る
- **メカニズム:** 推測で一般化したコードには、3回コストを払う。抽象を書くとき、使われないまま抱えているとき、そして予想した要件が実際には違う形で来て、抽象をほどくときだ。将来の要件の予測は、たいていその抽象が固定してしまった細部で外れる。
- **対立概念:** **チェスタトンの柵** — YAGNI が認めるのは作らないことだけで、目的を確かめていないものを消すことまでは認めていない。
- **判断の指針:** 実装するのは、いま実際にあるケースだけにする。一般化したくなったら、まず2つ目の具体的なケースを挙げる。挙げられないなら、それはパターンではなく当て推量だ。
- **出典:** Ron Jeffries による Extreme Programming の実践ノート。"You Aren't Gonna Need It" として命名され、Kent Beck『Extreme Programming Explained』(1999) で広まった。 — [原典 ↗](https://ronjeffries.com/xprog/articles/practices/pracnotneed/)
- **関連:** [チェスタトンの柵 (Chesterton's Fence)](./systems.md#チェスタトンの柵-chestertons-fence) · [ガルの法則 (Gall's Law)](./systems.md#ガルの法則-galls-law) · [ワーキング・バックワーズ (Working Backwards)](./decision.md#ワーキングバックワーズ-working-backwards) · [最終責任時点 (The Last Responsible Moment)](./decision.md#最終責任時点-the-last-responsible-moment) · [プロトコルの硬直化 (Protocol Ossification)](./distributed-systems.md#プロトコルの硬直化-protocol-ossification)

## KISS の原則 (KISS Principle)

`§ 59` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/kiss-principle/)

- **概念:** システムは、普通の人が悪条件の中でも直せる程度に単純である必要がある。
- **心得:** 単純とは、夜中の3時に他人が直せることだ
- **メカニズム:** "Keep it simple, stupid" は航空機設計から出た言葉で、要件は「平均的な整備兵が、基本的な工具だけで、野戦で直せること」だった。問われたのは優雅さではなく、その機体が実際に出会う最悪の状況で、普通の人が直せるかどうかだった。
- **対立概念:** **アシュビーの必要多様性の法則** — 制御すべき問題より単純な系は、その問題に対処できない。その下限を下回る単純さは、複雑さを減らしたのではなく、よそへ移しただけだ。
- **判断の指針:** 設計は、レビューでの読みやすさではなく「午前3時に誰が直せるか」で評価する。オンコール担当が作者を呼ばないと直せないなら、それは単純なのではなく、一人が慣れているだけだ。
- **出典:** Lockheed Skunk Works の Kelly Johnson に帰される (1960 年頃)。戦闘機の野戦整備性の要求として。 — [原典 ↗](https://en.wikipedia.org/wiki/KISS_principle)
- **関連:** [カーニハンの法則 (Kernighan's Law)](#カーニハンの法則-kernighans-law) · [アシュビーの必要多様性の法則 (Ashby's Law of Requisite Variety)](./systems.md#アシュビーの必要多様性の法則-ashbys-law-of-requisite-variety) · [退屈な技術を選べ (Choose Boring Technology)](./decision.md#退屈な技術を選べ-choose-boring-technology) · [最小パワーの原則 (Rule of Least Power)](#最小パワーの原則-rule-of-least-power)

## DRY 原則 (DRY Principle)

`§ 60` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/dry-principle/)

- **概念:** 同じ知識を二か所に置くと、一緒に変わる保証がないので食い違っていく。
- **心得:** 重複をなくすのは、テキストではなく知識
- **メカニズム:** 重複した知識はいずれずれる。コピー同士を一緒に変えさせるものが何もないからだ。問題は余分な文字数ではない。将来誰かが片方だけを直し、気づかないうちに矛盾を抱えたシステムを出してしまうことだ。
- **対立概念:** **誤った抽象より重複のほうが安い** — 今たまたま似ているだけの2つのブロックは、別々に変える必要が出たとたんに互いの足かせになる。
- **判断の指針:** なくすのはテキストの重複ではなく知識の重複だ。似た2つのブロックをまとめる前に、同じ理由で、同じ人の要求によって変わるかを確かめる。そうでなければ分けたままにする。
- **出典:** Andrew Hunt & David Thomas『The Pragmatic Programmer』(Addison-Wesley, 1999)。「あらゆる知識は、システムの中で単一かつ明確で権威ある表現を持たねばならない」の出典。 — [原典 ↗](https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/)
- **関連:** [デメテルの法則 (Law of Demeter)](#デメテルの法則-law-of-demeter) · [単一責任の原則 (Single Responsibility Principle)](#単一責任の原則-single-responsibility-principle)

## 単一責任の原則 (Single Responsibility Principle)

`§ 63` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/single-responsibility-principle/)

- **概念:** 二つの利用者グループに使われるモジュールには、両方から食い違う変更要求が届く。
- **心得:** コードは、変更を頼んでくる人の境目で分ける
- **メカニズム:** 一つのモジュールを二つの利用者グループが使っていると、それぞれの変更要求は別々のタイミングで届き、同じファイルの上でぶつかる。結合の問題は、実はモジュール間の呼び出しではなく、誰があなたにそのモジュールの修正を迫れるかにある。
- **対立概念:** **早すぎる分解** — 想像した責務で分割すると、メソッドが一つしかないクラスが散らばり、複雑さはすべてクラス同士のつなぎ込みに移るだけになる。
- **判断の指針:** 責務は、コードが何をするかではなく、誰が変更を求めてくるかで決める。同じモジュールに対して別々の人がそれぞれ修正を求められるなら、その線で分割し、それ以外では分けない。
- **出典:** Robert C. Martin『Agile Software Development: Principles, Patterns, and Practices』(2002)。『The Single Responsibility Principle』(The Clean Code Blog, 2014 年 5 月 8 日、本項のリンク先) で「モジュールはただ一人のアクターに対して責任を負う」と鋭くされ、『Clean Architecture』(2017) で再掲された。 — [原典 ↗](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html)
- **関連:** [DRY 原則 (DRY Principle)](#dry-原則-dry-principle) · [デメテルの法則 (Law of Demeter)](#デメテルの法則-law-of-demeter) · [コンウェイの法則 (Conway's Law)](./organization.md#コンウェイの法則-conways-law)

## コードの健全性を上げるなら承認する (Approve What Improves Code Health)

`§ 86` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/code-health-standard/)

- **概念:** すべての変更に完璧を求めるとレビューが遅くなり、遅いレビューはコードベースを良くするどころか悪くする。
- **心得:** 完璧でなくても、良くなるなら通す
- **メカニズム:** 完璧なコードは存在しない。あるのは、より良いコードだけだ。完璧を待つレビュアーは誰も届かない基準にこだわり、その間、変更は止まったままになる。作者は作業をまとめて大きな変更にするようになり、そのぶんレビューは粗くなる。あるいは直すべきコードに手を出さなくなり、変更に含まれていたはずの改善はいつまでも入らない。差し引きで良くなるかを基準にすれば、マージのたびにコードベースは正しい方向へ進み、それでいてレビュアーは悪くする変更を拒める。
- **対立概念:** **割れ窓理論** — 差し引きで改善だからと小さな欠点を一つずつ通していくと、見過ごされた欠点だらけのコードベースが残る。一つ通すたびに、次も通しやすくなる。
- **判断の指針:** 変更によってコードが以前より確実に健全になるなら、自分なら違う書き方をしたとしても承認する。磨き込みの指摘には「Nit:」を付けて、作者が見送れるようにする。ブロックするのはコードを悪くする点だけにする。緊急時を除き、全体としてコードの健全性を確実に悪くする変更は承認しない。
- **出典:** Google「The Standard of Code Review」『Google Engineering Practices Documentation』(2019)。"favor approving a CL once it is in a state where it definitely improves the overall code health"、"there is no such thing as 'perfect' code—there is only better code"、任意の指摘に付ける「Nit:」の出典。 — [原典 ↗](https://google.github.io/eng-practices/review/reviewer/standard.html)
- **関連:** [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) · [割れ窓理論 (Broken Windows Theory)](./safety.md#割れ窓理論-broken-windows-theory) · [パーキンソンの凡俗法則 (Law of Triviality)](./organization.md#パーキンソンの凡俗法則-law-of-triviality) · [ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))](./organization.md#ブレイントラスト-権限を持たない助言-braintrust-notes-without-authority) · [小さな変更 (Small Changes)](#小さな変更-small-changes)

## ビヨンセ・ルール (Beyoncé Rule)

`§ 87` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/beyonce-rule/)

- **概念:** 共有コードベースでは、どのテストも確かめていない挙動こそが予告なく変わる。
- **心得:** 頼っている挙動には、テストを置く
- **メカニズム:** コードベース全体が使う基盤を変えるチームは、呼び出し側をすべて読むことはできない。この規模で確かめられる契約は、テストスイートしかない。スイートが確かめていない挙動は変更する側から見えず、予告なく変わる。不注意のせいではなく、それが大事だと知らせるものが何もないからだ。このルールは、その死角を責任の分担に置き換える。無関係な変更が自分たちのテストを全部通ったのに製品に問題が出たなら、修正も、足りなかったテストも自分たちの仕事になる。このルールが公平なのは、誰の変更に対しても全員のテストを走らせる CI が行き渡っている場合に限られる。
- **対立概念:** **チャーンルール** — テストの形をした契約は、変更する側に何を壊したかを教えるだけで、壊してよかったことにはならない。変更するチームは、利用者の移行作業をそれでも負う。
- **判断の指針:** 共有ライブラリや依存先に頼っている挙動には、すべてテストを書く。そのテストが、他人の変更を止める CI の中で走るようにする。テストで捕まえられずに何かが壊れたら、障害を閉じる前にそのテストを足す。共有コードを持つ側なら、テストが契約だと前もって宣言する。ただし、自分の変更で利用者側のテストを実際に走らせていないなら、このルールを持ち出さない。
- **出典:** Adam Bender「Testing Overview」、Winters, Manshreck & Wright『Software Engineering at Google』(O'Reilly, 2020) 第 11 章。"If you liked it, then you shoulda put a test on it" と、コードベース全体に変更をかける基盤チームがこのルールを使うことの出典。 — [原典 ↗](https://abseil.io/resources/swe-book/html/ch11.html)
- **関連:** [ハイラムの法則 (Hyrum's Law)](./systems.md#ハイラムの法則-hyrums-law) · [チャーンルール (Churn Rule)](./organization.md#チャーンルール-churn-rule) · [殺虫剤のパラドックス (Pesticide Paradox)](#殺虫剤のパラドックス-pesticide-paradox) · [ワン・バージョン・ルール (One-Version Rule)](#ワンバージョンルール-one-version-rule) · [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem)

## ストラングラーフィグ (Strangler Fig)

`§ 90` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/strangler-fig/)

- **概念:** 稼働中のシステムは、一度に置き換えるより、周縁から少しずつ置き換えるほうがたいてい安全だ。
- **心得:** 移行は一歩ずつ出せる形にし、旧系の削除まで計画する
- **メカニズム:** 全面的な書き直しは、誰も書き残していない何年分もの挙動を再現しなければならない。その間も利用者は新しい機能を必要とし、それは古いシステムに足すしかないので、新システムが使えるようになる前に目標が動いていく。最後まで本番に何も出ないので、リスクも価値も切り替え日に一度に来る。しかもその日は来ないことが多い。機能を一つずつ新しいコードへ回せば、一歩ごとに検証も切り戻しもできる大きさに収まり、出したそばから元が取れ始める。その代わり、捨てる前提で作る振り分け層やアダプタなど、移行のためだけのアーキテクチャが要る。
- **対立概念:** **一括切り替え** — 古いシステムにきれいな振り分け点を置けないときや、移行用の層が書き直しより高くつくときは、計画した一度の切り替えのほうが、段階的移行のありがちな末路を避けられる。簡単な経路だけが移り、いちばん絡み合った部分はいつまでも移らず、組織は二つのシステムを運用し、その費用を払い続ける。
- **判断の指針:** レガシーシステムの前に振り分け点（プロキシ、ルーター、ファサード）を置き、挙動を一部分ずつその裏へ移す。最初は、それだけで価値を生む部分を選ぶ。「完了」の定義を最初に決め、古い経路に残っているトラフィックの割合を追う。古いコードと移行用の層を消す作業は、後片づけではなくプロジェクトの一部として見積もる。
- **出典:** Martin Fowler『Strangler Fig Application』(martinfowler.com。原題「Strangler Application」、2004 年。2024 年に書き直し)。絞め殺しのイチジクのたとえと、段階的な刷新ではリスクの低さと早く得られる価値が移行用アーキテクチャのコストを上回るという主張の出典。 — [原典 ↗](https://martinfowler.com/bliki/StranglerFigApplication.html)
- **関連:** [セカンドシステム症候群 (Second-System Effect)](./systems.md#セカンドシステム症候群-second-system-effect) · [ガルの法則 (Gall's Law)](./systems.md#ガルの法則-galls-law) · [90対90の法則 (Ninety-Ninety Rule)](./estimation.md#90対90の法則-ninety-ninety-rule) · [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution)

## 技術的負債 (Technical Debt)

`§ 92` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/technical-debt/)

- **概念:** 問題を十分に理解する前に出したコードは、誰かが書き直すまで、そのコードをその後変えるたびに余計なコストを生む。
- **心得:** 近道は借金として記録し、よく触るところから返す
- **メカニズム:** プログラムの最初の版には、書いた時点でチームが理解していたことが刻まれる。コードが変わらなくなった後も、理解は深まり続ける。その後の変更はどれも両者のずれをよけて進めることになり、その余計な手間は、借金の利息のように変更のたびにかかる。コストは薄く広がって次にそのコードに触る人にかかるので、どの変更から見ても返すほどではないように見え、残高はチーム全体が遅くなるまで増えていく。Cunningham は手抜きそのものを責めてはいない。問題にしたのは、小さいうちに書き直して返さない負債だ。
- **対立概念:** **早すぎる返済** — 負債を早く返すと、設計がまだ変わるかもしれないコードや、次に誰かが触る前に消えるかもしれないコードに時間を使うことになる。次の変更の前に片づけるほうが、節約できる利息より高くつくこともある。
- **判断の指針:** 問題を十分に理解する前に書いたコードは借金として扱う。どこにあり、返すには何が要るかを書き残し、コードが誰かの記憶に新しいうちに書き直しの予定を立てる。返済は、見た目が一番ひどいコードではなく、チームが一番よく変えるコードから始める。記録のないまま負債をためない。
- **出典:** Ward Cunningham『The WyCash Portfolio Management System』(OOPSLA '92 Experience Report, 1992)。"Shipping first time code is like going into debt. A little debt speeds development so long as it is paid back promptly with a rewrite." と "Every minute spent on not-quite-right code counts as interest on that debt." の出典。慎重な負債と無謀な負債の区別は Martin Fowler『Technical Debt Quadrant』(martinfowler.com, 2009)。 — [原典 ↗](https://c2.com/doc/oopsla92.html)
- **関連:** [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) · [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) · [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](./estimation.md#時間を固定しスコープを変える-fixed-time-variable-scope)

## レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)

`§ 93` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/lehmans-laws/)

- **概念:** 実際に使われているプログラムは、変わり続けなければ役に立たなくなる。そして変えるたびに、手をかけて単純にしない限り複雑になっていく。
- **心得:** 変更だけでなく、単純化にも予算を割く
- **メカニズム:** 世の中の仕事の一部を自動化するプログラムは、その世界のモデルであり、世界は動き続ける。利用者の求めるものは移り、業務は変わり、プログラムが入ったこと自体が人の働き方を変える。だからプログラムが完成することはなく、リリースのたびにモデルと現実のずれがまた開く。変更は時間に追われ、設計の全体を頭に入れていない人の手で入るので、例外処理や依存は減るより速く増え、構造は傷んでいく。Lehman はこれらの法則を、大規模システムが何度ものリリースを経て変わっていく様子から導いた。同じ論文で、物理法則のように不変なものではなく、人と組織の習慣ややり方から生まれるものだと述べている。
- **対立概念:** **安定も機能のうち** — 変更のたびに利用者は覚え直しを強いられ、古い挙動に頼っていた誰かが壊れる。他人がその上に作るプロトコルやファイル形式、ツールなら、世の中に追従するより設計を凍結するほうが価値を生むこともある。
- **判断の指針:** 継続的な変更は、リリース後の例外ではなく、使われているプログラムの通常のコストとして予算に入れる。毎回のサイクルの一部を、使われない経路の削除や例外処理の統合など、複雑さを減らす作業にあてる。複雑さの指標をリリースごとに追い、身動きが取れなくなる前に傾向をつかむ。凍結するのは他人がその上に作るものだけにし、凍結するときはそう明言する。
- **出典:** Meir M. Lehman『Programs, Life Cycles, and Laws of Software Evolution』(Proceedings of the IEEE, vol. 68, no. 9, 1980) の表 I。継続的変化 ("A program that is used and that as an implementation of its specification reflects some other reality, undergoes continual change or becomes progressively less useful.") と複雑さの増大 ("As an evolving program is continually changed, its complexity, reflecting deteriorating structure, increases unless work is done to maintain or reduce it.") の出典。p. 1069 の "clearly not immutable, as for example, are the laws of physics" と "arise from the habits and practices of people and organizations" も同じ論文から。 — [原典 ↗](https://doi.org/10.1109/PROC.1980.11805)
- **関連:** [技術的負債 (Technical Debt)](#技術的負債-technical-debt) · [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) · [ストラングラーフィグ (Strangler Fig)](#ストラングラーフィグ-strangler-fig) · [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection) · [変更の初期故障 (Infant Mortality of Change)](./operations.md#変更の初期故障-infant-mortality-of-change)

## 殺虫剤のパラドックス (Pesticide Paradox)

`§ 95` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/pesticide-paradox/)

- **概念:** バグを見つける方法はどれも、その方法では見つからないバグを残す。だから変わらないテストスイートが見つけるバグは減っていく。
- **心得:** バグの探し方を変え続ける
- **メカニズム:** テスト手法は特定の種類のバグを捕まえる。しばらく使い続けると、その種類のバグは直され、開発者もそれを書かなくなる。残るのはその手法から見えないバグなので、同じテストは通り続け、欠陥はテストが見ていない場所へ移っていく。同じ殺虫剤を何シーズンも撒いた後に残るのが、その薬では死なない虫であるのと同じだ。そうなると、テストが全部通ることが示すのは、コードが昨日のバグをどれだけ避けているかであって、バグがどれだけ少ないかではない。
- **対立概念:** **古いテストの守り** — 何年も落ちていないテストも、直したバグの再発を止め、他人が頼る挙動を固定している。新しいバグを追うために古いテストを捨てれば、今も効いている守りを失う。
- **判断の指針:** 回帰テストは残すが、それで新しいバグが見つかるとは期待しない。新しい入力、ファジング、プロパティベーステスト、探索的テストなど、スイートが確かめていないところを狙うテストを足す。本番にバグが漏れたら、どの種類のテストなら捕まえられたかを考え、その一件だけでなく、その種類のテストを足す。スイートは定期的に見直し、互いに重複するテストは消す。
- **出典:** Boris Beizer『Software Testing Techniques』(第 2 版、Van Nostrand Reinhold, 1990)「The Pesticide Paradox and the Complexity Barrier」。"Every method you use to prevent or find bugs leaves a residue of subtler bugs against which those methods are ineffectual" と "Test suites wear out." の出典。 — [原典 ↗](https://openlibrary.org/books/OL2205629M/Software_testing_techniques)
- **関連:** [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule) · [カオスエンジニアリング (Chaos Engineering)](./operations.md#カオスエンジニアリング-chaos-engineering) · [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem) · [ドッグフーディング (Dogfooding)](./operations.md#ドッグフーディング-dogfooding)

## ワン・バージョン・ルール (One-Version Rule)

`§ 97` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/one-version-rule/)

- **概念:** 共有する依存先のどのバージョンを使うかを利用者が選べると、選ぶたびに、選んでいない誰かが衝突を抱える。
- **心得:** 二つ目のバージョンは、持ち主と期限つきの負債とみなす
- **メカニズム:** 同じライブラリの別々のバージョンに固定した二つのコンポーネントは、それぞれ単独では動く。両方に依存するプログラムができると、よくてリンクエラー、悪ければ実行時にどちらか一方がでたらめに選ばれる。そのツケを払うのは固定したチームではなく、二つを組み合わせたチームだ。バージョンが一つ増えるたびに、セキュリティ修正やアップグレードを入れる場所も一つ増える。コピーどうしの差は広がっていき、古いほうから移るだけで一つのプロジェクトになる。シェーディングや名前の付け替えで二つ目のコピーを隠しても、衝突は消えない。依存先ごとにバージョンを一つだけと決めれば選択肢がなくなり、アップグレードを全呼び出し側に対して一度で済ませられ、依存を足しても、バージョンの衝突で無関係な誰かが壊れることはなくなる。
- **対立概念:** **セマンティック・インポート・バージョニング** — オープンソースのエコシステムのように、すべての呼び出し側を持つ者がいない場では、全員を一度に移す変更は誰にもできない。互換性のないメジャーバージョンを別のインポートパスで並べて置けば、呼び出し側はそれぞれの都合でアップグレードでき、コピーが重複するのはその代価として受け入れる。Go のモジュールはこのやり方を採っている。
- **判断の指針:** 社内のものも外部のものも、共有する依存先はバージョンを一つに保つ。アップグレードは、すべての呼び出し側を一度に移す一つの変更にする。一度で入らないアップグレードに限り、二つ目のバージョンを別の名前で、オーナーと期限を付けて許し、期限が来たら消す。チームが共有ライブラリを勝手にフォークしたり固定したりするのは認めない。セキュリティ、法務、リリースの要件が本当に違うプロジェクトはリポジトリを分けてよいが、それぞれの中では依存先ごとにバージョンを一つに保つ。
- **出典:** Titus Winters「Version Control and Branch Management」、Winters, Manshreck & Wright『Software Engineering at Google』(O'Reilly, 2020) 第 16 章。"For every dependency in our repository, there must be only one version of that dependency to choose."、シェーディングは "work neither in theory nor in practice"、"What is important is not whether we focus on monorepo; it's to adhere to the One-Version principle to the greatest extent possible" の出典。Google Open Source『The One Version Rule』(サードパーティのポリシー) の "There may only be one version of a package in `//third_party`." も参照。対抗原理は Russ Cox『Semantic Import Versioning』(research!rsc, 2018) の "to make it possible to upgrade the clients of that package one at a time and still have a buildable result" から。 — [原典 ↗](https://abseil.io/resources/swe-book/html/ch16.html)
- **関連:** [チャーンルール (Churn Rule)](./organization.md#チャーンルール-churn-rule) · [ハイラムの法則 (Hyrum's Law)](./systems.md#ハイラムの法則-hyrums-law) · [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule)

## 小さな変更 (Small Changes)

`§ 103` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/small-changes/)

- **概念:** レビューに出す変更が大きいほど、一行ずつは丁寧に読まれなくなる。欠陥はすり抜け、最初に見てもらうまでの待ちも長くなる。
- **心得:** 一度に読み切れる大きさで変更を出す
- **メカニズム:** レビュアーの注意には限りがある。SmartBear が Cisco で 2,500件のレビューを調べた研究では、200行未満のレビューは比較的高い率で欠陥を見つけ、それを超えると結果は大きく落ちた。著者たちは、それより大きいとレビュアーは手に負えなくなり、欠陥は見つからないと結論している。Google のガイドは時間の取り方の面を挙げる。大きな変更一つのために30分のまとまった時間を空けるより、小さな変更のために5分を何度か見つけるほうがレビュアーには楽だ。Google では変更の行数の中央値は24行で、最初のフィードバックまでの待ち時間の中央値は、小さな変更で1時間未満、とても大きな変更で約5時間だった。
- **対立概念:** **変更ごとの固定費** — 変更には大きさに関係なくかかる固定費がある（レビューの往復、CI の実行、レビュアーの頭の切り替え）。細かく割るほどその費用と待ちが増える。レビューが遅い場では、依存し合う小さな変更を順に通すほうが、まとまった一つの変更より取り込みまでずっと時間がかかることがある。
- **判断の指針:** 変更は一つで完結するものにする。100行くらいならたいてい妥当で、1000行はたいてい大きすぎる。ただし最後はレビュアーが決める。リファクタリングは振る舞いの変更と別に出し、依存し合う変更は一つにまとめず、順番に積んで出す。名前の変更や生成コードのような機械的な変更を、行数を合わせるためだけに割ることはしない。レビュアーが全体として何をするのか見えなくなるほど、設計を細かく切り分けることもしない。
- **出典:** Google「Small CLs」『Google Engineering Practices Documentation』。"100 lines is usually a reasonable size for a CL, and 1000 lines is usually too large, but it’s up to the judgment of your reviewer." SmartBear Software「Code Review at Cisco Systems」、『Best Kept Secrets of Peer Code Review』(Smart Bear, 2006) 所収。2,500件のレビューを扱ったベンダー自身の事例研究で、"LOC under review should be under 200, not to exceed 400." と勧めている。変更の大きさとレビュー待ちの数字は Caitlin Sadowski, Emma Söderberg, Luke Church, Michal Sipko & Alberto Bacchelli『Modern Code Review: A Case Study at Google』(ICSE-SEIP, 2018) による。変更ごとの固定費というカウンターは DORA「Working in small batches」(dora.dev) による。"One reason work is done in large batches is because of the large fixed cost of handing off changes." — [原典 ↗](https://google.github.io/eng-practices/review/developer/small-cls.html)
- **関連:** [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](#コードの健全性を上げるなら承認する-approve-what-improves-code-health) · [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) · [リーナスの法則 (Linus's Law)](#リーナスの法則-linuss-law) · [リトルの法則 (Little's Law)](./performance.md#リトルの法則-littles-law) · [自動化バイアス (Automation Bias)](./cognition.md#自動化バイアス-automation-bias) · [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection) · [変更の初期故障 (Infant Mortality of Change)](./operations.md#変更の初期故障-infant-mortality-of-change)

## プログラミングは理論の構築である (Programming as Theory Building)

`§ 104` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/programming-as-theory-building/)

- **概念:** プログラムの設計は作った人たちの頭の中にあり、コードや文書が運べるのはその一部だけだ。だから作った人たちがいなくなると、文書がそろっていても、変更を重ねるうちに設計が崩れやすい。
- **心得:** 理由を言える人がいるうちが、保守できるコードだ
- **メカニズム:** Peter Naur は、プログラミングとは主にプログラマが対象についての理論を組み立てることだと論じた。プログラムが現実のどこに対応しているか、各部分がなぜそうなっているか、新しい要求をどこにどう収めるか。その知識は人に残り、文書は「補助的で二次的な産物」にすぎない。Naur が挙げる例では、コンパイラを拡張することになった別のグループが、完全な文書、注釈つきのプログラム、設計の議論を書いたもの、原作者からの直接の助言まで受け取っていた。それでも彼らが出した修正案は、元の構造の力と簡潔さを「事実上壊す」パッチで、原作者のグループはすぐにそれを見抜いた。その後、原作者の助言なしに別の人たちが手を入れ続け、約10年後には元の構造は「まだ見えるが、さまざまな種類の無定形な追加によってまったく役に立たなくなっていた」。Naur の結論は「プログラムの死は、その理論を持つプログラマのチームが解散したときに起きる」であり、文書だけから理論を立て直すのは「厳密に不可能」だとした。チームの誰も筋道を追っていない生成コードを受け入れると、最初からこの状態に近くなりやすい。
- **対立概念:** **合理的な設計を装う** — Parnas と Clements は、設計を合理的に導いたかのように書き残し、変更のたびにその記録を最新に保つべきだと論じた。そうすれば新しく入った人は古いメンバーだけに頼らずにすむ。人の入れ替わりが多い職場では、誰が残るかに賭けるより、保たれた記録のほうが確かだ。
- **判断の指針:** システムの担当が替わるときは、重なる期間を取る。新しい担当が実際に変更を加え、前のチームがそれをレビューする。設計に逆らうパッチを前のチームが見つけなくなったら、引き継ぎを終える。生成コードや外注のコードをマージする前に、それを持つことになる人に、なぜこういう形なのかを説明させる。誰も説明できないなら、持ち主のいないコードとして扱う。チームがいなくなったプログラムについて、Naur は古いプログラムを捨てて新しいチームに問題を解き直させるよう勧め、そのほうが復活させるより高くはつかないとした。書き直せないなら、何かを組み替える前に、実際の変更をペアで進めて理論を組み立て直す。
- **出典:** Peter Naur『Programming as Theory Building』(Microprocessing and Microprogramming, 1985)。プログラミングを "a certain kind of insight, a theory, of the matters at hand" を組み立てる活動とみる見方、コンパイラの例、"The death of a program happens when the programmer team possessing its theory is dissolved."、文書からの復活が "strictly impossible" だという主張の出典。対抗原理は David L. Parnas & Paul C. Clements『A Rational Design Process: How and Why to Fake It』(IEEE Transactions on Software Engineering, 1986) から。"When new programmers join the project they do not have to depend completely on the old staff for their information." の出典。 — [原典 ↗](https://doi.org/10.1016/0165-6074(85)90032-8)
- **関連:** [バス係数 (Bus Factor)](./organization.md#バス係数-bus-factor) · [知識の呪い (Curse of Knowledge)](./cognition.md#知識の呪い-curse-of-knowledge) · [イーグルソンの法則 (Eagleson's Law)](#イーグルソンの法則-eaglesons-law) · [スライドではなく文章で (Narratives, Not Slides)](./decision.md#スライドではなく文章で-narratives-not-slides) · [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection)

## テストオラクル問題 (Test Oracle Problem)

`§ 105` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/test-oracle-problem/)

- **概念:** テストが誤った答えを捕まえられるのは、コードとは別に正しい答えを知っているものがあるときだけだ。そして多くのプログラムには、それがない。
- **心得:** 通ったテストは、何と照合したかを問う
- **メカニズム:** Elaine Weyuker は「プログラムのテストでよく持ち出される前提は、オラクルがあるというものだ」と指摘した。テストする人か何らかの仕組みが、出力が正しいかどうかを判定できるという前提だ。オラクルが存在しないか、出力の確認にテストする人が途方もない時間をかけなければならないなら、そのプログラムはテストできない。正しい答えを誰も言えないとき、テストの期待値はコードを動かした結果から取られやすい。そうなると、テストが記録するのはコードがすべきことではなく、コードがしていることになり、書いた時点ですでにあったバグはすべて通してしまう。実装から生成したテストは、とくにこうなりやすい。Chen、Cheung、Yiu は Weyuker を踏まえて「テストオラクルが手に入ることは、たいていの状況で現実的に望めない」と書き、メタモーフィックテストを提案した。通ったテストから次の入力を作り、出力どうしが満たすべき関係を満たしているかを確かめる。これならオラクルは要らない。
- **対立概念:** **本番を判定役にする** — 安くて取り消せる変更なら、一部に期間を限って出し、実際のトラフィックと SLO に照らして見るほうが、テストを書く人が思いつかなかった問題を拾える。
- **判断の指針:** 大事なものを守るテストは、期待値の出どころを言えるようにする。仕様、手計算、独立した別実装、その分野の専門家などだ。現在の出力をそのまま期待値にしたスナップショットテストや生成テストは、変化の検知器として扱い、コードが正しい証拠とはみなさない。オラクルがないところでは、どのみち成り立つはずのことを確かめる。不変条件、往復変換、関連する入力どうしの出力の関係などだ。監視の整った取り消せる変更なら、カナリアを確認手段にしてよい。手で作るオラクルは、取り消しが高くつく変更のためにとっておく。
- **出典:** Elaine J. Weyuker『On Testing Non-Testable Programs』(The Computer Journal, 1982)。"A frequently invoked assumption in program testing is that there is an oracle" と、オラクルがないか確認に途方もない時間がかかるプログラムをテスト不能とする定義の出典。T. Y. Chen, S. C. Cheung & S. M. Yiu『Metamorphic Testing: A New Approach for Generating Next Test Cases』(Technical Report HKUST-CS98-01, Hong Kong University of Science and Technology, 1998)。"the availability of test oracles is pragmatically unattainable in most situations" と、オラクルの要らないテストの出典。対抗原理は Alec Warner & Štěpán Davidovič「Canarying Releases」『The Site Reliability Workbook』(O'Reilly, 2018) から。カナリアを "a partial and time-limited deployment of a change in a service and its evaluation" とする定義の出典。 — [原典 ↗](https://doi.org/10.1093/comjnl/25.4.465)
- **関連:** [殺虫剤のパラドックス (Pesticide Paradox)](#殺虫剤のパラドックス-pesticide-paradox) · [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule) · [自動化バイアス (Automation Bias)](./cognition.md#自動化バイアス-automation-bias) · [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](./decision.md#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [変更の初期故障 (Infant Mortality of Change)](./operations.md#変更の初期故障-infant-mortality-of-change) · [ELIZA 効果 (ELIZA Effect)](./interaction.md#eliza-効果-eliza-effect)

## 最小パワーの原則 (Rule of Least Power)

`§ 118` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/rule-of-least-power/)

- **概念:** データ、設定、ルールを書く言語が強力になるほど、ほかのものがそれを分析し、変換し、再利用することは難しくなる。
- **心得:** まずデータとして書き、足りなくなってからコードにする
- **メカニズム:** W3C の TAG（技術アーキテクチャグループ）は所見『The Rule of Least Power』で「強力な言語は情報の再利用を妨げる」と述べる。言語には幅がある。HTML やデータベースの中身のような純粋な記述から、アクセス制御リストや正規表現のような限られた論理を経て、Java や C のような命令型でチューリング完全な言語まで並ぶ。強さの代わりに失うものがある。「チューリング完全な言語のプログラムが何をするかは、ふつう実際に動かしてみないと分からない」。単純で宣言的な形で書かれた情報は、作者が想定しなかった道具でも見た目を変え、索引を作り、分析できる。所見は、RDF で公開された気象データと、同じデータを載せた Java アプレットを比べる。前者は利用者が表にし、平均をとり、グラフにできる。後者だと、検索エンジンはほかに手がかりがなければ、気象のデータかどうかさえ分からない。強力でない言語はふつう安全にしやすく、残るセキュリティの問題も見つけやすい。
- **対立概念:** **プログラムで書く設定を受け入れる** — Google で Borg、Omega、Kubernetes を作った著者たちによれば、設定管理の仕組みは「やがてチューリング完全になる」設定用の独自言語を作りがちで、その言語はデバッガや単体テストの枠組みのような道具が弱い。彼らの答えは、プログラムで書く設定は避けられないと受け入れることだ。データは JSON や YAML のような単純な形式に置き、それを変えるのは本物のプログラミング言語でやる（ACM Queue, 2016年）。
- **判断の指針:** 設定、ポリシー、公開するデータは、素の JSON やスキーマで検証する YAML のような宣言的な形式から始め、一段ずつ上げる。汎用言語の前に、CEL のような制限された式言語や正規表現を検討する。宣言的なファイルに、取り決めだけで条件分岐やループやテンプレートを持ち込み始めたら、そこで止めて、制限された言語か汎用言語かを意図して選ぶ。形式がなし崩しに言語になっていくのを放っておかない。本当にプログラムであるロジックはコードに書く。
- **出典:** Tim Berners-Lee & Noah Mendelsohn 編『The Rule of Least Power』(W3C TAG Finding, 2006年2月23日)。原則、言語の幅、気象データの例、引用の出典。Berners-Lee『Axioms of Web Architecture』(1998) の Principle of Least Power をもとにしている。対抗原理は Brendan Burns, Brian Grant, David Oppenheimer, Eric Brewer & John Wilkes『Borg, Omega, and Kubernetes』(ACM Queue 14(1), 2016) から。 — [原典 ↗](https://www.w3.org/2001/tag/doc/leastPower.html)
- **関連:** [KISS の原則 (KISS Principle)](#kiss-の原則-kiss-principle) · [最小権限の原則 (Principle of Least Privilege)](./security.md#最小権限の原則-principle-of-least-privilege) · [輪廻の輪 (Wheel of Reincarnation)](./systems.md#輪廻の輪-wheel-of-reincarnation)

## ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)

`§ 120` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/zero-one-infinity-rule/)

- **概念:** 設計で許す数に、根拠のないまま一より大きな上限を設けると、それは利用者が覚えておくしかない例外になり、いずれ本当に必要な数がそこにぶつかる。
- **心得:** 一つを超えて許すなら、本物の制約がない限りいくつでも許す
- **メカニズム:** Bruce MacLennan が Marc Brooker の記事に寄せた連絡によれば、この原則を考えたのは1970年代初め、「プログラミング言語の設計をしていて、当時のいくつかの言語に出てくるあれこれの恣意的な数にうんざりしていた」ころだ。意図は「プログラミング言語や似たものを、頭で扱える大きさに保つための設計原則」だった。Brooker の引用では「妥当な数はゼロと一と無限だけだ」。理屈は Jargon File が説明している。何かを一つも許さないより一つ許すほうが理にかなう場面は多い。だが「さらに進んで N（N > 1）を許すと決めたなら、なぜ N+1 ではないのか。N+1 なら、なぜ N+2 ではないのか。一を超えたら、どんな N も許さない言い訳はない。だから無限だ」。例に挙がるのは、ウィンドウシステムのウィンドウの数や、OS のファイル名の文字数だ。上限は「アドレス空間とメモリが許す限り」であるべきだという。そうした上限は何からも導けないので、利用者は覚えておくしかなく、コードはそれを確かめなければならない。しかも必要な数が増えても、上限はそのまま残る。標的は恣意的な数で、数そのものではない。MacLennan 本人も Brooker にこう伝えている。「見積りにも、上限にも、数一般にも、まったく異論はない。おっしゃるとおり、問題は恣意的な数だ」。MacLennan は、名前を George Gamow の本『1, 2, 3…無限大』から取った。この法則はオランダの計算機の先駆者 Willem van der Poel のものだとも言い伝えられている。ただしその根拠は、van der Poel 本人に確かめたら認めたという、c2 wiki の投稿者の報告だけだ。
- **対立概念:** **すべてに上限を設ける** — 誰も書き出していない上限も存在はしていて、試されていないだけだ。Marc Brooker は、この法則の価値は「恣意的という言葉が忘れられると失われる」とし、数ごとに問うべきは「なぜ無限ではないのか」ではなく「この数はどこから来たのか」だと書く。SQLite は「もともと恣意的な上限を避ける方針で設計されていた」。だが「上限がはっきり決まっていなかったので試験されず、SQLite を極端な条件で使うとバグがよく見つかった」。そこで2008年ごろからは上限をはっきり定め、それを試験している。TigerBeetle のスタイルガイドは「すべてに上限を設けよ。現実には、すべてに上限があると考えているからだ」と求める（brooker.co.za, 2015年。SQLite『Limits In SQLite』、TigerBeetle『TIGER_STYLE.md』）。
- **判断の指針:** 言語、スキーマ、設定の形式、API にある数の上限ごとに、その数の出どころを書き出す。誰も言えないなら、ゼロか一か上限なしにする。メモリ、レイテンシ、下流のシステムの処理能力のような本物の資源から来ているなら、残して名前を付け、文書にし、上限ちょうどと少し超えたときの動きを試験し、本番の値が上限に近づく前にアラートを出す。安全が最優先のコードや、信頼できない入力を受けるところでは、「上限なし」より、はっきり決めて試験した上限を選ぶ。
- **実例:** Windows API では「パスの最大長は MAX_PATH で、260文字と定義されている」。Microsoft のドキュメントは、「長いファイル名を含む git リポジトリを、それ自体の名前も長いフォルダにクローンすると、この制限にぶつかることがある」と注意している。多くの関数の Unicode 版は、`\\?\` という接頭辞を付ければ約32,767文字までのパスを受け付ける。ただし相対パスにはこの接頭辞を付けられないので、相対パスは「常に合計 MAX_PATH 文字に制限される」。Windows 10 バージョン 1607 は「よく使われる多くの Win32 のファイル・ディレクトリ関数」から MAX_PATH の制限を外したが、既定のままでは効かない。マシン全体のレジストリ値を設定し、アプリケーションごとにマニフェストで長いパスに対応していると宣言する必要がある。この設定は「新しい機能を使うように手を入れたアプリケーションにしか効かない」からだ。 [記録 ↗](https://learn.microsoft.com/en-us/windows/win32/fileio/maximum-file-path-limitation)
- **出典:** Bruce MacLennan『Principles of Programming Language Design』(テネシー大学の講義ページ, 1998)。著書『Principles of Programming Languages: Design, Evaluation, and Implementation』(第3版, Oxford University Press, 1999。初版は1983) をもとにしたもので、原則の出典。Marc Brooker『The Zero, One, Infinity Disease』(brooker.co.za, 2015)。"The only reasonable numbers are zero, one and infinity." という言い回しと、起源についての MacLennan 本人の説明（Brooker に寄せたもの）と、対抗原理の問いの出典。Jargon File の「Zero-One-Infinity Rule」。N+1 の理屈と例の出典。Willem van der Poel を考案者とするのは言い伝えで、c2 wiki の「WillemLouisVanDerPoel」のページによる。対抗原理は SQLite『Limits In SQLite』(sqlite.org) と TigerBeetle『TIGER_STYLE.md』(GitHub) から。事例は Microsoft『Maximum Path Length Limitation』(Microsoft Learn) による。 — [原典 ↗](https://web.eecs.utk.edu/~bmaclenn/Classes/365/principles.html)
- **関連:** [ミラーの法則 (Miller's Law)](./cognition.md#ミラーの法則-millers-law) · [驚き最小の原則 (Principle of Least Astonishment)](./interaction.md#驚き最小の原則-principle-of-least-astonishment) · [一定の作業量 (Constant Work)](./distributed-systems.md#一定の作業量-constant-work)

## バグ修正が持ち込むバグ (Bad Fix Injection)

`§ 125` · 保守性 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/bad-fix-injection/)

- **概念:** 修正は不具合が見えた場所から始まり、そのコードを知らない人が直すことも多い。だから修正のかなりの割合は、元のバグを残すか、新しいバグを持ち込む。
- **心得:** 修正は、バグの終わりではなく新しい変更として見る
- **メカニズム:** Brooks は『人月の神話』でこう書いた。「プログラム保守の根本的な問題は、欠陥を一つ直すと、別の欠陥を持ち込む可能性がかなり（20〜50パーセント）あることだ。だから全体は二歩進んで一歩下がる過程になる」。理由は二つあるという。微妙な欠陥も症状は局所的な失敗として現れるが、実際には「システム全体に、たいていは目立たない形で波及している」ことが多い。最小の手間で直そうとすれば「局所的で明らかな部分は直る」が、構造がよほど純粋か文書がよほど整っていない限り、遠くへの影響は見落とされる。そして直す人は「たいてい、そのコードを書いた本人ではない」。Brooks はこの数字の元になる研究を示していない。その後の測定は、数えているものが少しずつ違うが、この範囲の中かやや下に収まり、桁は同じだ。Purushothaman と Perry は電話交換機 5ESS で、同じ行への後のバグ修正を先の変更が誤っていた印として数えた。先の修正が触れた行への後の変更のうち約40%がまた修正で、彼らはこれを「欠陥を直すための変更の40パーセント近くが、ソフトウェアに別の欠陥を一つ以上持ち込んだ」とまとめた。Yin らは Linux、FreeBSD、OpenSolaris と商用 OS について、リリース後に見つかったバグへの修正970件を調べ、「少なくとも14.8%〜24.4%」が誤りだったとした。新しい問題を持ち込んだか、元の問題を直しきれなかったものだ。そのうち43%はクラッシュ、ハング、データ破損、セキュリティの問題を起こした。最も誤りやすかったのは並行処理のバグの修正で、39%が誤りだった。データ競合を止めるために足したロックがデッドロックを生んだ例もある。誤った修正をした人はそのコードをあまり知らず、「誤った修正の27%は、修正に関わるソースファイルに一度も触れたことのない開発者によるもの」だった。一方で、たいていの場合、そのコードを最もよく知る開発者はまだプロジェクトにいた。
- **対立概念:** **新しいコードより先にバグを直す** — 知られたバグは待たせるほど直すのが高くつき、直す人の記憶も薄れ、やがて他人のコードになる。Spolsky によれば、最初の Word for Windows の後、Microsoft は「ゼロ欠陥方式」を採り、「最優先は、新しいコードを書く前にバグをなくすこと」とした。修正は危ないからと先送りするチームは、後でコードの記憶も薄れたまま、もっと高くつく修正をすることになりかねない（Spolsky, The Joel Test, 2000年）。
- **判断の指針:** 修正はそれ自体ひとつの変更として扱う。直す前にバグを再現するテストを書き、症状の先まで見て、同じ原因が届くほかの呼び出し元や経路を確かめる。修正か、少なくともそのレビューは、そのコードを触ったことのある人に回す。誰もいなければレビューでそう明記し、テストを厚くする。並行処理とロックの修正はいちばん念入りに見る。リリース間際は、新しいバグを持ち込む危険より重いバグの修正だけを受け入れる。同じ行が何度も直されるなら、また継ぎを当てずにその部分を設計し直す。それ以外は、バグは記憶が新しいうちに、書いた本人が直す。先送りした修正は、後でもっと少ない知識で書くことになる。
- **実例:** Apache の Log4j のセキュリティページは、ログメッセージを操れる攻撃者に LDAP サーバから読み込んだコードを実行させてしまう CVE-2021-44228 を、2.15.0 で修正済みとしている。だが別の勧告 CVE-2021-45046（CVSS 9.0、Critical）は「Log4j 2.15.0 で CVE-2021-44228 に対処した修正は、標準でない一部の設定では不完全だった」と書く。パターンレイアウトでスレッドコンテキストのルックアップを使っていると、スレッドコンテキストマップを操れる攻撃者はなお JNDI のルックアップを仕込め、情報漏えいと、一部の環境ではリモートからのコード実行に至るおそれがあった。塞がったのは 2.16.0 だ。同じページは後の勧告 CVE-2026-34477 でも同じことを記録している。CVE-2025-68161 の修正は TLS のホスト名検証をシステムプロパティで有効にした場合しか扱っておらず、verifyHostName 属性で設定した場合が抜けていた。 [記録 ↗](https://logging.apache.org/security.html#CVE-2021-45046)
- **出典:** Fred Brooks『人月の神話 (The Mythical Man-Month)』(Addison-Wesley, 1975) 第11章「Plan to Throw One Away」の節「Two Steps Forward and One Step Back」。20〜50パーセントという見積り（研究の出典は示されていない）と二つの理由の出典。Zuoning Yin, Ding Yuan, Yuanyuan Zhou, Shankar Pasupathy & Lakshmi Bairavasundaram『How Do Fixes Become Bugs?』(ESEC/FSE 2011)。誤った修正の割合、並行処理の数字、27%の出典。Ranjith Purushothaman & Dewayne E. Perry『Toward Understanding the Rhetoric of Small Source Code Changes』(IEEE Transactions on Software Engineering 31(6), 2005)。5ESS の数字の出典。「bad fix」は Capers Jones の用語で、"secondary defects accidentally included in defect repairs" を指す（『Software Defect Removal Efficiency』）。対抗原理は Joel Spolsky『The Joel Test: 12 Steps to Better Code』(Joel on Software, 2000) の5番目の項目から。 — [原典 ↗](https://doi.org/10.1145/2025113.2025121)
- **関連:** [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) · [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building) · [チェスタトンの柵 (Chesterton's Fence)](./systems.md#チェスタトンの柵-chestertons-fence) · [小さな変更 (Small Changes)](#小さな変更-small-changes) · [変更の初期故障 (Infant Mortality of Change)](./operations.md#変更の初期故障-infant-mortality-of-change)
