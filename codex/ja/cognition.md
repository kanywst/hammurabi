<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[目次に戻る](../../translations/ja.md) · [English](../en/cognition.md)

# 認知

[意思決定](./decision.md) (17 条) · [認知](./cognition.md) (11 条) · [見積り](./estimation.md) (5 条) · [システム](./systems.md) (12 条) · [分散システム](./distributed-systems.md) (13 条) · [性能](./performance.md) (8 条) · [保守性](./maintainability.md) (22 条) · [安全工学](./safety.md) (6 条) · [セキュリティ](./security.md) (3 条) · [組織](./organization.md) (20 条) · [インセンティブ](./incentives.md) (6 条) · [ヒューマンインタフェース](./interaction.md) (4 条) · [運用](./operations.md) (9 条)

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `04` | [正常性バイアス (Normalcy Bias)](#正常性バイアス-normalcy-bias) | [認知](./cognition.md) | 本物の異常を前にしても、人はいつもの無害な説明に飛びつく。 |
| `10` | [XY問題 (XY Problem)](#xy問題-xy-problem) | [認知](./cognition.md) | 人は本当の問題ではなく、自分が試している解決策について助けを求める。 |
| `17` | [カーゴ・カルト・エンジニアリング (Cargo Cult Engineering)](#カーゴカルトエンジニアリング-cargo-cult-engineering) | [認知](./cognition.md) | うまくいった理由を理解しないまま、他社のやり方の形だけを真似る。 |
| `21` | [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) | [認知](./cognition.md) | 成功例だけから結論を出すと、同じやり方で失敗した例が見えなくなる。 |
| `31` | [ダニング・クルーガー効果 (Dunning-Kruger Effect)](#ダニングクルーガー効果-dunning-kruger-effect) | [認知](./cognition.md) | ある分野に疎い人ほど、自分の能力を過大評価しがちだ。 |
| `32` | [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) | [認知](./cognition.md) | 一度知ってしまうと、知らなかったときの感覚を想像できなくなる。 |
| `46` | [ミラーの法則 (Miller's Law)](#ミラーの法則-millers-law) | [認知](./cognition.md) | 作業記憶に保てるのは数個のまとまりだけだ（Miller は7前後とし、後の研究はもっと少ないとする）。 |
| `62` | [オッカムの剃刀 (Occam's Razor)](#オッカムの剃刀-occams-razor) | [認知](./cognition.md) | 検証されていない仮定が最も少ない説明が、たいてい正しい。 |
| `101` | [ブランドリーニの法則 (Brandolini's Law)](#ブランドリーニの法則-brandolinis-law) | [認知](./cognition.md) | 誤った主張を論破するには、それを言うよりはるかに手間がかかる。だから安い主張が大量に来ると、確かめる側の手が回らなくなりうる。 |
| `102` | [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias) | [認知](./cognition.md) | 自動化された補助を使う人は、自分で確かめる代わりにそれを頼りがちだ。補助が指摘しないものを見落とし、補助が間違っていてもそれに従う。 |
| `115` | [トワイマンの法則 (Twyman's Law)](#トワイマンの法則-twymans-law) | [認知](./cognition.md) | それほど大きな本物の効果がめったにない場で指標が驚くほど大きく動いたら、本当の効果より、計測か分析のバグであることのほうが多い。 |

## 正常性バイアス (Normalcy Bias)

`§ 04` · 認知 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/normalcy-bias/)

- **概念:** 本物の異常を前にしても、人はいつもの無害な説明に飛びつく。
- **心得:** 打ち消す前に、本物だったら何が起きるかを考える
- **メカニズム:** たいていの異常は本当にいつものことなので、いつもの説明はたいてい当たる。だから人はその説明に飛びつく癖がつく。本物の緊急事態では、この癖が対応を遅らせる。人は確証を探し、周りに確かめ、やりかけの作業を片付けてから動く。障害対応では、データベースの破損が進んでいる最中に「たぶん一時的なネットワークの瞬断だろう」という声が上がる。
- **対立概念:** **アラーム疲れ** — 異常のたびに崩壊の始まりとして扱えばオンコールが燃え尽き、何でもエスカレーションする人はやがて相手にされなくなる。たいていの異常は本当にいつものことだ。
- **判断の指針:** 異常が起きたら、「これがシステム全体の崩壊の始まりだとしたら、この先10分で何が起きるか」を考える。その答えが怖いなら、すぐに調査する。
- **出典:** 特定の提唱者はいない。避難が遅れる理由を調べた災害研究から生まれた言葉である。Amanda Ripley『The Unthinkable: Who Survives When Disaster Strikes — and Why』(Crown, 2008) が本項の拠り所で、世界貿易センターでの避難の遅れも扱う。広瀬弘忠『人はなぜ逃げおくれるのか ―災害の心理学』(集英社新書, 2004) も同じ現象を扱う。 — [原典 ↗](https://en.wikipedia.org/wiki/Normalcy_bias)
- **関連:** [マーフィーの法則 (Murphy's Law)](./safety.md#マーフィーの法則-murphys-law) · [逸脱の常態化 (Normalization of Deviance)](./safety.md#逸脱の常態化-normalization-of-deviance) · [オッカムの剃刀 (Occam's Razor)](#オッカムの剃刀-occams-razor)

## XY問題 (XY Problem)

`§ 10` · 認知 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/xy-problem/)

- **概念:** 人は本当の問題ではなく、自分が試している解決策について助けを求める。
- **心得:** 質問された手段より、その先の目的を見る
- **メカニズム:** いったん手段を選ぶと、頭の中ではその手段が問題そのものになる。そのため目的ではなく、つまずいた一歩について質問する。助ける側には Y しか見えないので Y に答える。こうして、X の段階で別のやり方を選べば消えていた問題に、双方が1時間を費やすことになる。
- **対立概念:** **聞かれたことに答える** — 質問者が X をすでに検討したうえで、こちらに説明する義理のない理由で Y を必要としていることもある。毎回問いただすのは相手を見下す態度で、分かっている人の足を引っ張る。
- **判断の指針:** 「Y はどうやるのか」と聞かれたら、手早く答えられるなら Y に答える。そのうえで、何を達成したいのかを一度だけ聞く。
- **出典:** Perl IRC やシステム管理者コミュニティ発の口承。標準的な解説は『xyproblem.info』。 — [原典 ↗](https://xyproblem.info/)
- **関連:** [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) · [ワーキング・バックワーズ (Working Backwards)](./decision.md#ワーキングバックワーズ-working-backwards) · [なぜなぜ分析 (Five Whys)](./operations.md#なぜなぜ分析-five-whys) · [厄介な問題 (Wicked Problems)](./decision.md#厄介な問題-wicked-problems)

## カーゴ・カルト・エンジニアリング (Cargo Cult Engineering)

`§ 17` · 認知 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/cargo-cult-engineering/)

- **概念:** うまくいった理由を理解しないまま、他社のやり方の形だけを真似る。
- **心得:** その手法が解いた問題を抱えているときだけ真似る
- **メカニズム:** やり方は目に見えるが、それをうまくいかせた条件は見えない。他社のプロセスや道具、チームの組み方は「何をしているか」の説明として公開され、元が取れた理由である規模や人、抱えていた問題は書かれない。だから真似しても再現されるのは形だけで、条件は再現されない。Feynman が描いた島の人々は、滑走路と管制官の小屋と木製のヘッドフォンを作ったが、飛行機は降りてこなかった。
- **対立概念:** **実績あるやり方** — すべてを第一原理から導くと、他人が苦労して得た教訓を捨てることになる。うまくいくと広く知られたやり方を真似るほうが、作り直すよりたいてい安い。
- **判断の指針:** Google が使っているという理由で道具やプロセスを導入しない。導入するのは、Google があの規模で抱えていたのと同じ問題を自分たちが抱えているときに限る。
- **出典:** Richard P. Feynman『Cargo Cult Science』(Caltech 卒業式講演, 1974)。 — [原典 ↗](https://calteches.library.caltech.edu/51/2/CargoCult.htm)
- **関連:** [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) · [苦い教訓 (The Bitter Lesson)](./systems.md#苦い教訓-the-bitter-lesson)

## 生存者バイアス (Survivorship Bias)

`§ 21` · 認知 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/survivorship-bias/)

- **概念:** 成功例だけから結論を出すと、同じやり方で失敗した例が見えなくなる。
- **心得:** 成功例を真似る前に、同じことをして消えた例を数える
- **メカニズム:** 成功談が見つけやすいのは、成功した側が今も残っていて語れるからだ。同じやり方で失敗したプロジェクトは、ブログ記事も講演も事例研究も残さない。生き残ったものだけで作った標本は、生き残ったものの特徴に偏る。典型例は Wald の爆撃機だ。帰還した機体が示していたのは、被弾しても戻れる場所だった。だから装甲が要るのは、帰還機に穴がなかった場所だった。
- **対立概念:** **成功から学ぶ（Safety-II）** — 失敗だけを調べると、なぜ普段はうまくいくのかを見落とす。たいていは同じ雑なやり方で成功しており、それも証拠になる。
- **判断の指針:** 「X社がこの方法で成功した」を根拠に採用する前に、同じ方法で失敗した企業がどれだけあるかを調べる。死者はブログ記事を書かない。
- **出典:** Abraham Wald『A Method of Estimating Plane Vulnerability Based on Damage of Survivors』(Statistical Research Group, Columbia University, 1943、Center for Naval Analyses が 1980 年に再刊)。第二次大戦時の爆撃機の装甲分析の出典。 — [原典 ↗](https://en.wikipedia.org/wiki/Survivorship_bias)
- **関連:** [カーゴ・カルト・エンジニアリング (Cargo Cult Engineering)](#カーゴカルトエンジニアリング-cargo-cult-engineering) · [アマラの法則 (Amara's Law)](./estimation.md#アマラの法則-amaras-law) · [大半のアイデアは失敗する (Most Ideas Fail)](./decision.md#大半のアイデアは失敗する-most-ideas-fail) · [マクナマラの誤謬 (McNamara Fallacy)](./decision.md#マクナマラの誤謬-mcnamara-fallacy) · [トワイマンの法則 (Twyman's Law)](#トワイマンの法則-twymans-law) · [最適化者の呪い (Optimizer's Curse)](./decision.md#最適化者の呪い-optimizers-curse)

## ダニング・クルーガー効果 (Dunning-Kruger Effect)

`§ 31` · 認知 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/dunning-kruger-effect/)

- **概念:** ある分野に疎い人ほど、自分の能力を過大評価しがちだ。
- **心得:** 自信は根拠ではなく、実績を確かめるきっかけにする
- **メカニズム:** ある分野の専門性がない人は、自分の無能さに気づくためのメタスキルも持っていない。元の研究では、下位四分位の被験者は実際の成績が12パーセンタイル程度だったのに、自己評価は60パーセンタイル付近だった。逆に上位の被験者は、他人にも同じくらい簡単だろうと考えて自分を過小評価した。
- **対立概念:** **較正された自信** — この効果には異論がある。古典的なパターンの多くは、ノイズの多い自己評価で起きる平均への回帰でも再現できる。だから過信は診断としてではなく、実績を確かめるきっかけとして扱う。
- **判断の指針:** 誰かが難しい問題を「簡単」と言い切ったら、その見積りを信じる前にその分野での実績を確認する。スコープを決める段階では、自信のある新人と口数の少ないベテランを組ませ、口数の少ない側の意見を重く見る。
- **出典:** Justin Kruger & David Dunning『Unskilled and Unaware of It』(Journal of Personality and Social Psychology, 1999)。 — [原典 ↗](https://doi.org/10.1037/0022-3514.77.6.1121)
- **関連:** [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) · [ピーターの法則 (Peter Principle)](./organization.md#ピーターの法則-peter-principle) · [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](./decision.md#信頼度で重みづけする意思決定-believability-weighted-decisions)

## 知識の呪い (Curse of Knowledge)

`§ 32` · 認知 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/curse-of-knowledge/)

- **概念:** 一度知ってしまうと、知らなかったときの感覚を想像できなくなる。
- **心得:** 自分の前提は自分には見えない。初めての人に試してもらう
- **メカニズム:** 一度知ってしまうと、知らなかった頃の状態はなかなか想像できない。エンジニアは、自分には自明でも次に使う人には分かりにくいドキュメントやエラーメッセージ、API を書いてしまう。
- **対立概念:** **読み手に合わせて書く** — 何もかも説明する文書では、熟練した読み手が必要な情報にたどり着けない。午前3時の運用担当に必要なのはチュートリアルではなくコマンドだ。
- **判断の指針:** ドキュメントや公開 API を出す前に、システムを触ったことのない人にその作業を実際にやってもらい、自分は黙って見る。その人がつまずいた箇所が、そのまま書き忘れた前提を示している。
- **出典:** Colin Camerer, George Loewenstein & Martin Weber『The Curse of Knowledge in Economic Settings: An Experimental Analysis』(Journal of Political Economy, 1989)。 — [原典 ↗](https://doi.org/10.1086/261651)
- **関連:** [XY問題 (XY Problem)](#xy問題-xy-problem) · [ダニング・クルーガー効果 (Dunning-Kruger Effect)](#ダニングクルーガー効果-dunning-kruger-effect) · [驚き最小の原則 (Principle of Least Astonishment)](./interaction.md#驚き最小の原則-principle-of-least-astonishment) · [統制ではなく文脈を (Context, Not Control)](./organization.md#統制ではなく文脈を-context-not-control) · [バス係数 (Bus Factor)](./organization.md#バス係数-bus-factor) · [スライドではなく文章で (Narratives, Not Slides)](./decision.md#スライドではなく文章で-narratives-not-slides) · [ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))](./organization.md#ブレイントラスト-権限を持たない助言-braintrust-notes-without-authority) · [プログラミングは理論の構築である (Programming as Theory Building)](./maintainability.md#プログラミングは理論の構築である-programming-as-theory-building) · [ドッグフーディング (Dogfooding)](./operations.md#ドッグフーディング-dogfooding) · [終わらない九月 (Eternal September)](./organization.md#終わらない九月-eternal-september)

## ミラーの法則 (Miller's Law)

`§ 46` · 認知 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/millers-law/)

- **概念:** 作業記憶に保てるのは数個のまとまりだけだ（Miller は7前後とし、後の研究はもっと少ないとする）。
- **心得:** 人に一度に覚えさせるのは、数個までにする
- **メカニズム:** Miller は即時記憶の範囲を約7チャンクとした。後の研究、特に Cowan (2001) は作業記憶を4前後とする。どちらにしても限界は小さく、それを超えると人は遅くなるのではなく、項目を取りこぼす。
- **対立概念:** **まとめすぎ** — まとめるたびに間接参照が一段増える。短い一覧を名前付きのグループに分けると、グループ名まで覚えなければならなくなる。
- **判断の指針:** 関数の引数、フォーム項目、メニューのグループ、オンコール手順のように、人が状態を頭の中に保たなければならない場所では、関連する項目を電話番号のように少数の名前付きチャンクにまとめる。
- **出典:** George A. Miller『The Magical Number Seven, Plus or Minus Two』(Psychological Review, 1956)。低い見積りは Nelson Cowan『The magical number 4 in short-term memory: A reconsideration of mental storage capacity』(Behavioral and Brain Sciences, 2001) の出典。 — [原典 ↗](https://doi.org/10.1037/h0043158)
- **関連:** [ダンバー数 (Dunbar's Number)](./organization.md#ダンバー数-dunbars-number) · [ヒックの法則 (Hick's Law)](./interaction.md#ヒックの法則-hicks-law) · [ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)](./maintainability.md#ゼロワン無限の法則-zero-one-infinity-rule)

## オッカムの剃刀 (Occam's Razor)

`§ 62` · 認知 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/occams-razor/)

- **概念:** 検証されていない仮定が最も少ない説明が、たいてい正しい。
- **心得:** 仮定の少ない説明から確かめる
- **メカニズム:** インシデント対応で追い込まれると、人は面白い仮説に飛びつく。カーネルのバグ、壊れたディスク、攻撃者。だが、未検証の仮定がいちばん少なくて済む説明は、多くの場合「20分前に出たデプロイ」だ。
- **対立概念:** **ヒッカムの格言** — システムは独立した障害を同時にいくつも抱えることがある。症状に合ういちばん単純な説明が、そのまま真実とは限らない。
- **判断の指針:** 仮説を「未検証の仮定がいくつ必要か」で並べ、安く確かめられるものから検証する。「何が壊れたか」より先に「何が変わったか」を聞く。
- **出典:** オッカムのウィリアム (1287 年頃–1347) に帰される。「剃刀」の比喩も、定式 *entia non sunt multiplicanda praeter necessitatem* も、彼の倹約の原理に対する後世の注釈である。 — [原典 ↗](https://en.wikipedia.org/wiki/Occam%27s_razor)
- **関連:** [正常性バイアス (Normalcy Bias)](#正常性バイアス-normalcy-bias) · [ハンロンの剃刀 (Hanlon's Razor)](./organization.md#ハンロンの剃刀-hanlons-razor)

## ブランドリーニの法則 (Brandolini's Law)

`§ 101` · 認知 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/brandolinis-law/)

- **概念:** 誤った主張を論破するには、それを言うよりはるかに手間がかかる。だから安い主張が大量に来ると、確かめる側の手が回らなくなりうる。
- **心得:** 反論に手間をかける前に、まず主張に証拠を出させる
- **メカニズム:** 主張は一行で言える。それが誤りだと示すには、文脈を読み、事例を再現し、なぜ成り立たないかを書かなければならない。主張する側が払うのは前者で、確かめる側が払うのは後者だ。前者がずっと安くて済むのを止める仕組みはない。curl のセキュリティチームは7人で、2025年は報告が来るたびに3〜4人が、Stenberg の見積りでそれぞれ30分、ときには3時間ほどかけていた。2025年7月初めの時点で、その年にそれまで送られてきたものの約20%は AI が生成したゴミで、本物の脆弱性だったのは約5%だった。生成されたテキストのせいで主張を作るのが安くなるほど、この差は広がる。
- **対立概念:** **カニンガムの法則** — 詳しい人が見ている場では、間違った主張にはすぐに無料で訂正がつくことが多い。主張を一つ残らず確かめてから出すより、自分の推測を出して直してもらうほうが早い場合もある。
- **判断の指針:** 確かめる速さを超えて主張が届く場所（バグ報告、レビューコメント、脆弱性の報告）では、最初に証拠を求める。再現手順、失敗するテスト、ログを出してもらう。最初の確認には時間の上限を決める。報酬が何を呼び込むかも見ておく。確認済みの結果にだけ払う報酬でも、確かめきれないほどの主張を集めるなら、やめたほうがいい。ただし、得るもののない人からの短い報告を切り捨てる口実にはしない。短くても再現する報告は、きちんと見る。
- **実例:** curl はバグバウンティを終え、正式な終了日は2026年1月31日だった。2026年1月の記事での Daniel Stenberg によれば、以前は報告の15%強が確認済みの脆弱性になっていたが、2025年からその割合は5%未満に落ちた。理由の一つに AI が生成したゴミを挙げ、でっち上げの嘘を送る動機をなくすための措置だと書いている。 [記録 ↗](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- **出典:** Alberto Brandolini のツイート (Twitter, 2013年1月11日)。"The bullshit asimmetry: the amount of energy needed to refute bullshit is an order of magnitude bigger than to produce it."（綴りはツイートの原文のまま。Wikipedia の出典表記は題を言い換えている）。2025年7月初め時点の curl のセキュリティチームの数字は Daniel Stenberg「Death by a thousand slops」(daniel.haxx.se, 2025年7月) による。事例と、2025年以降の確認率は Daniel Stenberg「The end of the curl bug-bounty」(daniel.haxx.se, 2026年1月) による。 — [原典 ↗](https://en.wikipedia.org/wiki/Brandolini%27s_law)
- **関連:** [カニンガムの法則 (Cunningham's Law)](./organization.md#カニンガムの法則-cunninghams-law) · [リーナスの法則 (Linus's Law)](./maintainability.md#リーナスの法則-linuss-law) · [カーニハンの法則 (Kernighan's Law)](./maintainability.md#カーニハンの法則-kernighans-law) · [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias) · [終わらない九月 (Eternal September)](./organization.md#終わらない九月-eternal-september)

## 自動化バイアス (Automation Bias)

`§ 102` · 認知 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/automation-bias/)

- **概念:** 自動化された補助を使う人は、自分で確かめる代わりにそれを頼りがちだ。補助が指摘しないものを見落とし、補助が間違っていてもそれに従う。
- **心得:** ツールに従ったかではなく、結果に責任を持つ
- **メカニズム:** 確かめるには注意がいる。たいてい正しい補助を使っていると、一回ごとの確認が無駄に思えてきて、本来なら自分でする探索がいつのまにか補助の出力に置き換わる。Parasuraman と Manzey のレビューは誤りを二種類に分け、補助が不完全なとき、自動化バイアスは見落とし（omission）と誤った指示への追従（commission）の両方を生むとしている。初心者だけの問題でもない。初心者にも熟練者にも起き、訓練や指示では防げず、個人の判断にもチームの判断にも影響するという。Perry らのユーザ実験では、AI のコードアシスタントを使った参加者は使わなかった参加者より有意に安全性の低いコードを書き、しかも自分のコードは安全だと思いやすかった。
- **対立概念:** **アルゴリズム嫌悪** — 逆向きの誤りもよく起きる。Dietvorst、Simmons、Massey によれば、人は同じ間違いを見たとき、人間の予測者よりアルゴリズムのほうに早く信頼を失う。そのため、まだ自分より正確な補助を手放してしまう。
- **判断の指針:** 自動化された補助が判断に入る場所（生成されたコード、スキャナの結果、異常なしと告げるアラート）では、ツールに従ったかどうかではなく、結果に責任を持つ人を一人決める。セキュリティ、データ移行、本番の変更のように影響の大きい経路では、レビュアーはツールの出力ではなく要件と照らし合わせて確かめ、補助が見落としたものを記録しておく。ツールのほうが確かだとわかっている作業を手でやり直すことはしない。影響の小さい出力は抜き取りで確かめる。
- **実例:** 2018年3月23日、カリフォルニア州マウンテンビューの US-101 で、Traffic-Aware Cruise Control と Autosteer を使って走っていた Tesla Model X が分岐部の導流帯に入り、損傷していた衝撃吸収装置に衝突して、運転者が亡くなった。NTSB は推定原因として、システムの限界から Autopilot が車を導流帯に向けたことと、運転者が反応しなかったことを挙げた。運転者が反応しなかったのは、おそらく携帯電話のゲームアプリに気を取られていたことと、部分的な運転自動化システムである Autopilot に頼りすぎていたためだとしている。 [記録 ↗](https://www.ntsb.gov/investigations/Pages/HWY18FH011.aspx)
- **出典:** Kathleen L. Mosier, Linda J. Skitka, Susan Heers & Mark Burdick『Automation Bias: Decision Making and Performance in High-Tech Cockpits』(International Journal of Aviation Psychology, 1998) と Linda J. Skitka, Kathleen L. Mosier & Mark Burdick『Does automation bias decision-making?』(International Journal of Human-Computer Studies, 1999)。このバイアスを検証した初期の研究。Raja Parasuraman & Dietrich H. Manzey『Complacency and Bias in Human Use of Automation: An Attentional Integration』(Human Factors, 2010) は本文で引いたレビュー。コードアシスタントの実験は Neil Perry, Megha Srivastava, Deepak Kumar & Dan Boneh『Do Users Write More Insecure Code with AI Assistants?』(CCS, 2023)。反対の力は Berkeley J. Dietvorst, Joseph P. Simmons & Cade Massey『Algorithm Aversion: People Erroneously Avoid Algorithms After Seeing Them Err』(Journal of Experimental Psychology: General, 2015)。 — [原典 ↗](https://doi.org/10.1177/0018720810376055)
- **関連:** [自動化の皮肉 (Ironies of Automation)](./safety.md#自動化の皮肉-ironies-of-automation) · [スイスチーズモデル (Swiss Cheese Model)](./safety.md#スイスチーズモデル-swiss-cheese-model) · [ブランドリーニの法則 (Brandolini's Law)](#ブランドリーニの法則-brandolinis-law) · [テストオラクル問題 (Test Oracle Problem)](./maintainability.md#テストオラクル問題-test-oracle-problem) · [小さな変更 (Small Changes)](./maintainability.md#小さな変更-small-changes) · [致命的な三点セット (The Lethal Trifecta)](./security.md#致命的な三点セット-the-lethal-trifecta) · [ELIZA 効果 (ELIZA Effect)](./interaction.md#eliza-効果-eliza-effect)

## トワイマンの法則 (Twyman's Law)

`§ 115` · 認知 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/twymans-law/)

- **概念:** それほど大きな本物の効果がめったにない場で指標が驚くほど大きく動いたら、本当の効果より、計測か分析のバグであることのほうが多い。
- **心得:** 意外な数字は、確かめるまでバグ報告として扱う
- **メカニズム:** よく知られた言い方では「面白く見える数字、変わって見える数字は、たいてい間違っている！」。Kohavi らはベイズの定理で説明する。大当たりはまれだ。実験結果が平均 0、標準偏差 0.25% に分布しているなら、ユーザーあたりセッション数の +2.0% は平均から標準偏差 8 個分も外れている。統計的に有意でも、計測の誤りのようなバグである可能性のほうが高い。有意水準 5%、検出力 80% で、本物の大当たりが 500 回に 1 回なら、有意な結果が本当に効いている確率は 3.1% まで下がる。人の確かめ方も偏っている。肩入れした機能の悪い結果は疑うのに、良い結果は祝ってしまう。だから自分に都合のよい誤りほど長く生き残る。
- **対立概念:** **ささいな変更が大きく効くこともある** — 同じ論文のルール1。ささいな変更が主要な指標を大きく動かすことがある。Bing のフォントの色の変更は年間1000万ドル以上の価値があった。大きな勝ちをすべてバグ扱いするチームは、それを見つける安くて当たりにくい実験をやめてしまう。
- **判断の指針:** 過去の実験よりはるかに良い、あるいは悪い結果が出たら、発表を止めてまず配管を確かめる。指標がどう記録されているか、変更が記録される中身を変えていないか、分析が同じものどうしを比べているか。そのうえで新しいサンプルで再現する。予想どおりのふつうの動きには、ここまでしなくてよい。
- **実例:** MSN で新しいオートサジェストのアルゴリズムを試した実験は、大成功に見えた。MSN から Bing に送られる検索が劇的に増えたからだ。この法則に従って調べると、新しいコードは利用者が候補を選ぶたびに実質二回検索を投げていて、そのうち一回は必ずブラウザが切っていた。 [記録 ↗](https://exp-platform.com/Documents/2014%20experimentersRulesOfThumb.pdf)
- **出典:** Tony Twyman のものとされる言い伝え（フォークロア）で、A. S. C. Ehrenberg『The Teaching of Statistics: Corrections and Comments』(Journal of the Royal Statistical Society, Series A, 1975) を経て伝わった。Ron Kohavi, Alex Deng, Roger Longbotham & Ya Xu『Seven Rules of Thumb for Web Site Experimenters』(KDD, 2014) に記録されている。言い回し、ベイズによる説明、事例の出典。 — [原典 ↗](https://exp-platform.com/Documents/2014%20experimentersRulesOfThumb.pdf)
- **関連:** [グッドハートの法則 (Goodhart's Law)](./incentives.md#グッドハートの法則-goodharts-law) · [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) · [大半のアイデアは失敗する (Most Ideas Fail)](./decision.md#大半のアイデアは失敗する-most-ideas-fail) · [マクナマラの誤謬 (McNamara Fallacy)](./decision.md#マクナマラの誤謬-mcnamara-fallacy) · [最適化者の呪い (Optimizer's Curse)](./decision.md#最適化者の呪い-optimizers-curse)
