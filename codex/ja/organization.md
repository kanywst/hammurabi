<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[目次に戻る](../../translations/ja.md) · [English](../en/organization.md)

# 組織

[意思決定](./decision.md) (17 条) · [認知](./cognition.md) (11 条) · [見積り](./estimation.md) (5 条) · [システム](./systems.md) (12 条) · [分散システム](./distributed-systems.md) (13 条) · [性能](./performance.md) (8 条) · [保守性](./maintainability.md) (22 条) · [安全工学](./safety.md) (6 条) · [セキュリティ](./security.md) (3 条) · [組織](./organization.md) (20 条) · [インセンティブ](./incentives.md) (6 条) · [ヒューマンインタフェース](./interaction.md) (4 条) · [運用](./operations.md) (9 条)

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `05` | [パーキンソンの凡俗法則 (Law of Triviality)](#パーキンソンの凡俗法則-law-of-triviality) | [組織](./organization.md) | 議論は重要な部分ではなく、誰でも口を出せる簡単な部分に集中する。 |
| `07` | [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law) | [組織](./organization.md) | システムの構造は、作るチーム同士の意思疎通の形に似てくる。 |
| `09` | [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law) | [組織](./organization.md) | 遅れたプロジェクトに人を足すと、立ち上がりと調整にかかる手間が、増えた人の働きを上回り、かえって遅れがちだ。 |
| `12` | [ハンロンの剃刀 (Hanlon's Razor)](#ハンロンの剃刀-hanlons-razor) | [組織](./organization.md) | 疲労や文脈不足で説明がつく遅れやバグに、人は悪意を読み取ってしまう。 |
| `24` | [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) | [組織](./organization.md) | 人が安定して保てる関係は150人ほどだ。エンジニアリングではそこから、文脈を共有できる規模を超えると増員分は調整に消えると類推している。 |
| `26` | [カニンガムの法則 (Cunningham's Law)](#カニンガムの法則-cunninghams-law) | [組織](./organization.md) | 人は質問に答えるより、間違った答えを訂正するほうに熱心だ。 |
| `27` | [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect) | [組織](./organization.md) | 問題を目にする人が多いほど、一人ひとりが自分から動く可能性は下がる。 |
| `39` | [ピーターの法則 (Peter Principle)](#ピーターの法則-peter-principle) | [組織](./organization.md) | 人は苦手な役職にたどり着くまで昇進し、そこにとどまりがちだ。 |
| `40` | [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) | [組織](./organization.md) | 仕事は、完了までに使える時間をすべて使い切るまで膨らむ。 |
| `70` | [リンゲルマン効果 (Ringelmann Effect)](#リンゲルマン効果-ringelmann-effect) | [組織](./organization.md) | 集団が大きくなるほど、一人ひとりが出す力は減る。誰の成果か見えないと特にそうだ。 |
| `81` | [善意ではなく仕組み (Mechanisms, Not Good Intentions)](#善意ではなく仕組み-mechanisms-not-good-intentions) | [組織](./organization.md) | 失敗のあとで「もっと気をつけろ」と求めても、ほとんど何も変わらない。失敗した人は、もともと気をつけていたからだ。 |
| `85` | [統制ではなく文脈を (Context, Not Control)](#統制ではなく文脈を-context-not-control) | [組織](./organization.md) | 組織が大きくなるほど、ルールと承認は共有された理解ほどにはスケールしにくい。手順を渡された人より目標の背景を渡された人のほうが現場でよい判断をする、というのが Netflix の主張だ。 |
| `88` | [チャーンルール (Churn Rule)](#チャーンルール-churn-rule) | [組織](./organization.md) | 共有基盤を変えるチームが移行作業を利用者に押しつけられると、変更のコストは利用者の数だけ膨らむ。 |
| `94` | [バス係数 (Bus Factor)](#バス係数-bus-factor) | [組織](./organization.md) | システムを動かし続けられる人が少ないほど、その将来は一人ひとりが辞めずにいることにかかってくる。 |
| `100` | [ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))](#ブレイントラスト-権限を持たない助言-braintrust-notes-without-authority) | [組織](./organization.md) | オーナーを覆せる人からの意見は、活かされるより先に防御の対象になる。修正を強制できない仲間なら率直に言えるし、オーナーも落ち着いて聞ける。 |
| `113` | [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule) | [組織](./organization.md) | ものを作る人には途切れない長い時間が要る。一時間刻みで回る予定表は、その時間を使えないほど細かく切ってしまう。 |
| `116` | [心理的安全性 (Psychological Safety)](#心理的安全性-psychological-safety) | [組織](./organization.md) | チームが学べるのは、メンバーが間違いを認め、助けを求め、異を唱えるときだ。人がそうしやすくなるのは、そうしても安全だと信じているときだ。 |
| `126` | [マム効果 (Mum Effect)](#マム効果-mum-effect) | [組織](./organization.md) | プロジェクトが危ないと知っている人は、それを状況報告に書かないことが多い。だから悪い知らせは、方針を変えられる人のところに遅れて届くか、届かない。 |
| `129` | [終わらない九月 (Eternal September)](#終わらない九月-eternal-september) | [組織](./organization.md) | コミュニティが規範を教えられる速さを超えて新しい人が来ると、規範は受け継がれなくなり、薄れはじめる。 |
| `136` | [離脱としてのフォーク (Fork as Exit)](#離脱としてのフォーク-fork-as-exit) | [組織](./organization.md) | 利用者がコードを持って出ていくことが現実にできるほど、プロジェクトを動かす人たちには耳を傾ける理由ができる。 |

## パーキンソンの凡俗法則 (Law of Triviality)

`§ 05` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/law-of-triviality/)

- **概念:** 議論は重要な部分ではなく、誰でも口を出せる簡単な部分に集中する。
- **心得:** 議論は、意見の多いところでなくリスクの大きいところに使う
- **メカニズム:** Parkinson の委員会は原子炉の計画を数分で承認し、自転車置き場には45分かける。自転車置き場なら誰でも思い描けるが、原子炉を判断できる人は少ないからだ。分かることに口を出すと役に立った気になれるし、議論のコストは議題によらず変わらない。そのため注意は、最も重要な議題ではなく、最も口を出しやすい議題に流れる。
- **対立概念:** **名前はインタフェースである** — 議論しやすい小さなことが、後から変えられないこともある。公開 API の名前や設定キーは、議論するのは安いが、リリース後に変えるのは高くつく。
- **判断の指針:** ツールで決められること（整形、import の順序、lint ルール）は人のレビューから外す。レビューのやり取りがスタイルの話ばかりになったら打ち切り、変更のうち最もリスクの高い部分について一つ質問する。会議では、金額やリスクの最も大きい議題を最初に置く。
- **実例:** 1999年10月2日、FreeBSD 開発者の Poul-Henning Kamp は、sleep(1)に小数の秒数を渡せるようにするかで延々と続いた議論のあと、プロジェクトのメーリングリストに投稿した。彼はこのスレッドを「FreeBSD でこれまでにあった中で最もあからさまな自転車置き場の議論」と呼び、誰でもわかる小さな変更ほど議論が尽きず、複雑な変更はほとんど意見が出ないまま通ると書いた。 [記録 ↗](https://phk.freebsd.dk/sagas/bikeshed/)
- **出典:** C. Northcote Parkinson『Parkinson's Law and Other Studies in Administration』(Houghton Mifflin, 1957) 所収「High Finance, or the Point of Vanishing Interest」。自転車置き場の委員会の寓話の出典。英国版は『Parkinson's Law: The Pursuit of Progress』(John Murray, 1958)。 — [原典 ↗](https://en.wikipedia.org/wiki/Law_of_triviality)
- **関連:** [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) · [反対してもコミットする (Disagree and Commit)](./decision.md#反対してもコミットする-disagree-and-commit) · [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](./maintainability.md#コードの健全性を上げるなら承認する-approve-what-improves-code-health) · [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](./decision.md#信頼度で重みづけする意思決定-believability-weighted-decisions)

## コンウェイの法則 (Conway's Law)

`§ 07` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/conways-law/)

- **概念:** システムの構造は、作るチーム同士の意思疎通の形に似てくる。
- **心得:** アーキテクチャを変えたいなら、先にチームを変える
- **メカニズム:** システムのインタフェースは、どれもその両側にいる人たちの合意で決まる。毎日話す相手となら、インタフェースは細かくでき、頻繁に変えられる。めったに話さない相手となら、粗く、形式張った、変えにくいものになる。だから作りやすい境界は意思疎通の経路に沿った境界で、誰かが意図したかどうかに関係なく、設計はそこに落ち着く。
- **対立概念:** **まずモノリス** — チームごとにサービスを持たせると、分散システムのコストまで抱え込む。組織図がどうであれ、一つのチームが一つのデプロイ単位を持つべき場合もある。
- **判断の指針:** モジュール化されたアーキテクチャが欲しいなら、先にチームを独立したモジュールとして編成する。組織構造にコードで逆らわない。
- **実例:** 2008年、ハーバード・ビジネス・スクールの Alan MacCormack、John Rusnak、Carliss Baldwin は、同じ役割を果たすソフトウェアを対にして比べた。一方は結びつきの強い商用企業が、もう一方は結びつきの緩いオープンソースのコミュニティが作ったものだ。どの対でもオープンソース側のほうがはっきりモジュール化されており、ある部品への変更が他へ波及する度合いは商用側で最大8倍あった。著者らはこれを、製品の構造が作り手の組織構造を映すことと整合する証拠とした。 [記録 ↗](https://ideas.repec.org/p/hbs/wpaper/08-039.html)
- **出典:** Melvin E. Conway『How Do Committees Invent?』(Datamation, 1968 年 4 月号)。 — [原典 ↗](https://www.melconway.com/Home/Committees_Paper.html)
- **関連:** [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) · [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law) · [単一責任の原則 (Single Responsibility Principle)](./maintainability.md#単一責任の原則-single-responsibility-principle) · [作った者が運用する (You Build It, You Run It)](./operations.md#作った者が運用する-you-build-it-you-run-it) · [統制ではなく文脈を (Context, Not Control)](#統制ではなく文脈を-context-not-control)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/conways-law-ja-dark.svg">
  <img alt="2つのチーム構造と、それぞれが生むアーキテクチャ" src="../../assets/diagrams/conways-law-ja-light.svg">
</picture>

アーキテクチャはコミュニケーション構造の下流にある。紙の上の組織図ではなく、実際に誰が誰と話しているかのほうだ。チームを引き直せば継ぎ目もついてくる。図だけを引き直せば、古い継ぎ目が生えてくる。

## ブルックスの法則 (Brooks' Law)

`§ 09` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/brooks-law/)

- **概念:** 遅れたプロジェクトに人を足すと、立ち上がりと調整にかかる手間が、増えた人の働きを上回り、かえって遅れがちだ。
- **心得:** 遅れたら、人を足す前に範囲か期限を動かす
- **メカニズム:** 遅れているプロジェクトに人を足すと、意思疎通のコストは人数のほぼ二乗で増える（n人ならn(n-1)/2本の経路）。新しく入った人は、しばらくの間、自分がこなす仕事より多くの時間をベテランから奪う。
- **対立概念:** **分割できる仕事** — Brooks 自身、この法則を「とんでもなく単純化すれば」と断って述べている。早い段階で、ほとんど意思疎通なしにきれいに分けられる仕事に人を足せば、速くなる。
- **判断の指針:** プロジェクトが遅れたら、まずスコープを削るか期限を動かす。人を足すのは、きれいに分けられて、ベテランの日々の手助けなしに始められる仕事に限る。それも最後の月ではなく、早いうちに足す。
- **出典:** Fred Brooks『人月の神話 (The Mythical Man-Month)』(Addison-Wesley, 1975、20 周年記念版 1995) 第 2 章。この法則が述べられた箇所の出典。 — [原典 ↗](https://en.wikipedia.org/wiki/Brooks%27s_law)
- **関連:** [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law) · [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) · [セカンドシステム症候群 (Second-System Effect)](./systems.md#セカンドシステム症候群-second-system-effect) · [メトカーフの法則 (Metcalfe's Law)](./systems.md#メトカーフの法則-metcalfes-law)

## ハンロンの剃刀 (Hanlon's Razor)

`§ 12` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/hanlons-razor/)

- **概念:** 疲労や文脈不足で説明がつく遅れやバグに、人は悪意を読み取ってしまう。
- **心得:** 悪意を疑う前に、相手に何が見えていなかったかを探す
- **メカニズム:** チームの中では、自分の仕事に影響する人たちの事情はほとんど見えない。見えるのは壊れたビルドで、午前4時に彼らを起こした呼び出しや、彼らが知らされていなかった要件は見えない。見えない部分は意図で補われ、いちばん思い浮かびやすい意図が悪意だ。悪意を前提に動くと、直せたはずの文脈の欠落が、人と人との対立に変わる。
- **対立概念:** **侵害を前提にする** — 悪意による失敗もあり、攻撃者は正直なミスに見えることを当てにしている。xz utils のバックドア（2024年）は、親切で辛抱強い貢献者が持ち込んだものだった。
- **判断の指針:** 失敗を意図のせいにする前に、その人がその時点で何を見られたかを確かめ、欠けていたものを補う。意図を問題にするのは証拠があるときだけにし、その場合も一対一で話す。
- **実例:** 2025年11月18日に Cloudflare のネットワークが障害を起こしたとき、チームは当初、超大規模な DDoS 攻撃を疑った。別の場所で運用していたステータスページが偶然同時に落ちたことで、その疑いは強まった。実際の原因はデータベースの権限変更で、クエリが重複行を返すようになり、Bot Management の特徴量ファイルが倍の大きさになってルーティングソフトウェアのサイズ上限を超えた。Cloudflare の事後報告は、攻撃や悪意ある行為によるものではなかったと明記している。 [記録 ↗](https://blog.cloudflare.com/18-november-2025-outage/)
- **出典:** Robert J. Hanlon が『Murphy's Law Book Two』(Arthur Bloch 編, 1980) に寄稿した格言。 — [原典 ↗](https://en.wikipedia.org/wiki/Hanlon%27s_razor)
- **関連:** [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect) · [オッカムの剃刀 (Occam's Razor)](./cognition.md#オッカムの剃刀-occams-razor) · [非難なきポストモーテム (Blameless Postmortem)](./operations.md#非難なきポストモーテム-blameless-postmortem) · [心理的安全性 (Psychological Safety)](#心理的安全性-psychological-safety)

## ダンバー数 (Dunbar's Number)

`§ 24` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/dunbars-number/)

- **概念:** 人が安定して保てる関係は150人ほどだ。エンジニアリングではそこから、文脈を共有できる規模を超えると増員分は調整に消えると類推している。
- **心得:** 互いの仕事が見えなくなったら、分けどきだ
- **メカニズム:** 人間が安定した社会関係を保てるのはおよそ150人とされる。ダンバーの結果は霊長類全般の新皮質の大きさと群れの大きさの関係を扱ったもので、仕事のチームの話ではない。エンジニアリングがそこから類推しているのは別の議論だ。意思疎通の経路は n(n-1)/2 で増えるので、全員が全員の文脈をまだ把握できる規模を超えると、増えた人員は成果ではなく調整に消える。
- **対立概念:** **インタフェースによる協調** — 部品間のインタフェースが十分に安定していて、ほとんどの人が互いの文脈を必要としないなら、大きな集団でも一貫したシステムを出せる（Linux カーネルには数千人の貢献者がいる）。
- **判断の指針:** 人数ではなく症状を見る。チームの誰もが他の全員の作業内容を言えなくなったり、状況共有の会議が増え始めたりしたら、システムの継ぎ目に沿ってチームを分ける。具体的な人数の上限は、知見ではなく慣習として扱う。
- **出典:** Robin I. M. Dunbar『Neocortex size as a constraint on group size in primates』(Journal of Human Evolution, 1992)。併せて引かれる小さいチーム規模の数字はダンバーの知見ではない。7±2 は通俗的な外挿で、ツー・ピザ・ルールは Jeff Bezos の言葉とされる Amazon の慣行だ ("We try to create teams that are no larger than can be fed by two pizzas"、AWS『Introduction to DevOps on AWS』)。 — [原典 ↗](https://doi.org/10.1016/0047-2484(92)90081-J)
- **関連:** [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law) · [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law) · [ミラーの法則 (Miller's Law)](./cognition.md#ミラーの法則-millers-law) · [メトカーフの法則 (Metcalfe's Law)](./systems.md#メトカーフの法則-metcalfes-law) · [リンゲルマン効果 (Ringelmann Effect)](#リンゲルマン効果-ringelmann-effect) · [終わらない九月 (Eternal September)](#終わらない九月-eternal-september)

## カニンガムの法則 (Cunningham's Law)

`§ 26` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/cunninghams-law/)

- **概念:** 人は質問に答えるより、間違った答えを訂正するほうに熱心だ。
- **心得:** 正解がほしければ、まず自分の答えを出して直してもらう
- **メカニズム:** 一つの解釈として、質問に答えるのは、見知らぬ人を助ける暇があると認めることになる。間違いを正すのは記録を守る行為のように感じられ、しかも間違った答えがすでに骨組みを示しているので手間も少ない。だから自信ありげな誤りには、答えの出ていない質問には来ない返事が集まる。この法則自体がその例で、Cunningham 本人は否定しているのに、今も彼の名前で出回っている。
- **対立概念:** **誤答は残る** — 訂正が来るとは限らず、その間に誤答は複製され、検索に載る。共有ドキュメントでは、推測は推測だと明記しなければならない。
- **判断の指針:** ドキュメントがないときは、自分の理解を書いて未確認だと明記し、知っていそうな人に送る。
- **出典:** Steven McGeady が 2010 年に New York Times のブログに寄せたコメント。1980 年代初めに Ward Cunningham から Usenet について受けた助言として紹介した。Cunningham 本人は「インターネット上で Cunningham の法則として広まることで、自らの誤りを証明している誤引用だ」と否定している。 — [原典 ↗](https://meta.wikimedia.org/wiki/Cunningham%27s_Law)
- **関連:** [リーナスの法則 (Linus's Law)](./maintainability.md#リーナスの法則-linuss-law) · [ブランドリーニの法則 (Brandolini's Law)](./cognition.md#ブランドリーニの法則-brandolinis-law)

## 傍観者効果 (Bystander Effect)

`§ 27` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/bystander-effect/)

- **概念:** 問題を目にする人が多いほど、一人ひとりが自分から動く可能性は下がる。
- **心得:** 全員の担当は誰の担当でもない。一人を名指しする
- **メカニズム:** 緊急時には、居合わせる人が多いほど、一人ひとりが動く可能性は下がる。「誰かが対応するだろう」と思うからだ。50年分の研究をまとめたメタ分析（Fischer ら、Psychological Bulletin、2011年）によれば、危険が明白な場面ではこの効果は弱まる。だが、人の多いチャンネルへの呼び出しが危険に見えることはまれだ。エンジニアリングでは、グループチャンネルに送った呼び出しには誰も応答しないことが多い。
- **対立概念:** **単一障害点** — 毎回一人を名指しすると、その人がボトルネックになり、いなくなれば止まる。担当者は対応を調整する役であって、全部を自分でやる役ではない。
- **判断の指針:** 「誰か見てもらえますか」とは言わない。「@名前 さん、これの調査をお願いします」と名指しで頼む。インシデントには必ず、名前のついた担当者を一人割り当てる。
- **出典:** John M. Darley & Bibb Latané『Bystander Intervention in Emergencies: Diffusion of Responsibility』(Journal of Personality and Social Psychology, 1968)。 — [原典 ↗](https://doi.org/10.1037/h0025589)
- **関連:** [ハンロンの剃刀 (Hanlon's Razor)](#ハンロンの剃刀-hanlons-razor) · [リンゲルマン効果 (Ringelmann Effect)](#リンゲルマン効果-ringelmann-effect) · [非難なきポストモーテム (Blameless Postmortem)](./operations.md#非難なきポストモーテム-blameless-postmortem) · [バス係数 (Bus Factor)](#バス係数-bus-factor) · [共有地の悲劇 (Tragedy of the Commons)](./incentives.md#共有地の悲劇-tragedy-of-the-commons)

## ピーターの法則 (Peter Principle)

`§ 39` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/peter-principle/)

- **概念:** 人は苦手な役職にたどり着くまで昇進し、そこにとどまりがちだ。
- **心得:** 昇進は、いまの役の褒美でなく次の役への適性で決める
- **メカニズム:** 階層組織では、人は*一つ上*の職務ではなく*今の*職務の成績で昇進する。そのため誰もが、自分に向かない職位に着くまで昇進を続け、そこにとどまる。有能な人は昇進して今の職務からいなくなり、無能が積み上がっていく。
- **対立概念:** **人は役職に合わせて育つ** — 一つ上の職務ですでに実績がある人しか昇進させなければ、誰もその職務を学ぶ機会を得られない。良いマネージャーの多くは、支援と戻り道のある背伸びの役割から育ってきた。
- **判断の指針:** 一番優秀なエンジニアを、褒美としてマネジメントに昇進させない。優秀なエンジニアを一人失ううえに、力不足のマネージャーを生むおそれがある。技術職のキャリアラダーを用意し、候補者は、すでに習熟した職務ではなく一つ上の職務への適性で評価する。
- **実例:** Alan Benson、Danielle Li、Kelly Shue の3人は米国131社の営業職のデータを分析し、2019年に結果を発表した。企業は、管理職としての適性をよく予測する別の特徴があっても、売上の高い営業担当者を管理職に昇進させていた。管理職としての適性が低い人を昇進させるコストは大きいと推計している。管理職の責任が重い場合には、企業は売上の数字に頼る度合いを下げていた。 [記録 ↗](https://doi.org/10.1093/qje/qjz017)
- **出典:** Laurence J. Peter & Raymond Hull『The Peter Principle』(1969)。 — [原典 ↗](https://en.wikipedia.org/wiki/Peter_principle)
- **関連:** [ダニング・クルーガー効果 (Dunning-Kruger Effect)](./cognition.md#ダニングクルーガー効果-dunning-kruger-effect) · [シャーキーの原理 (Shirky Principle)](./incentives.md#シャーキーの原理-shirky-principle)

## パーキンソンの法則 (Parkinson's Law)

`§ 40` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/parkinsons-law/)

- **概念:** 仕事は、完了までに使える時間をすべて使い切るまで膨らむ。
- **心得:** 終わりの見えない仕事には、短い箱を与える
- **メカニズム:** 「仕事は、それを完了するために与えられた時間を満たすまで膨張する。」一週間与えれば一週間かかり、同じ作業でも締切が二日なら二日で終わる。余った時間 (slack) は貯まらず、使い切られる。
- **対立概念:** **余裕** — いつも最短の箱に押し込まれる仕事には、品質を保つための思考、学習、回復の余地がない（DeMarco『Slack』2001年）。
- **判断の指針:** 終わりの見えない作業には、あえて短いタイムボックスを設け、締切の時点で見直す。期限がきついと、ゆるい期限ならいつまでも先送りできるスコープの判断をその場で下すことになる。
- **出典:** C. Northcote Parkinson『Parkinson's Law』(The Economist, 1955 年 11 月 19 日)。『Parkinson's Law and Other Studies in Administration』(Houghton Mifflin, 1957) に発展した。 — [原典 ↗](https://www.economist.com/news/1955/11/19/parkinsons-law)
- **関連:** [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](./decision.md#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [パーキンソンの凡俗法則 (Law of Triviality)](#パーキンソンの凡俗法則-law-of-triviality) · [ホフスタッターの法則 (Hofstadter's Law)](./estimation.md#ホフスタッターの法則-hofstadters-law) · [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](./estimation.md#時間を固定しスコープを変える-fixed-time-variable-scope) · [キングマンの公式 (Kingman's Formula)](./performance.md#キングマンの公式-kingmans-formula) · [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule)

## リンゲルマン効果 (Ringelmann Effect)

`§ 70` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/ringelmann-effect/)

- **概念:** 集団が大きくなるほど、一人ひとりが出す力は減る。誰の成果か見えないと特にそうだ。
- **心得:** 誰が何をしたかを見えるようにし、担当を決める
- **メカニズム:** リンゲルマンは、綱を一人で引かせた場合とチームで引かせた場合の力を測った。人を増やすたびに、一人あたりの力は単独のときより小さくなった。一部は連携のロスで、一部は誰がどれだけやったか分からなくなったとたんに個人の努力が減ることによる。成果が合算され、誰がどの部分を出したか見えない場所なら、どこでも起きる。
- **対立概念:** **一人ずつの仕事を見えるようにする** — この効果は人の性質ではなく、仕事の測り方から生まれる。誰がどれだけやったかが見えるようにすれば、効果の大半は消える。
- **判断の指針:** 作業の流れごとに、名前の分かる担当者を一人と、目に見える成果物を決める。結果のどの部分を誰が出したか言えないなら、その集団は全員の力の合計より少ない成果しか出さないと見ておく。
- **実例:** 1979年、オハイオ州立大学の Latané、Williams、Harkins は、学生に一人で、または集団で、できるだけ大きな声を出させた。2人組では一人のときの能力の66%、6人組では36%しか出なかった。目隠しとヘッドホンをつけ、他の人も叫んでいると思い込ませただけの条件でも、声の強さは一人のときの82%（相手が1人）と74%（相手が5人）に落ちた。損失のおよそ半分は連携のずれではなく、努力の減少から来ていた。 [記録 ↗](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Dynamics/required_reading/4Latane_et_al_1979_Many_hands_make_light_the_work.pdf)
- **出典:** Maximilien Ringelmann『Recherches sur les moteurs animés: Travail de l'homme』(Annales de l'Institut National Agronomique, 1913)。 — [原典 ↗](https://en.wikipedia.org/wiki/Ringelmann_effect)
- **関連:** [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect) · [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number)

## 善意ではなく仕組み (Mechanisms, Not Good Intentions)

`§ 81` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/mechanisms-not-good-intentions/)

- **概念:** 失敗のあとで「もっと気をつけろ」と求めても、ほとんど何も変わらない。失敗した人は、もともと気をつけていたからだ。
- **心得:** 「気をつける」を、誰も覚えていなくても効く仕組みに置き換える
- **メカニズム:** ミスの多くは、善意があってルールも知っている人が起こす。だから言い聞かせ直しても、その人に足りなかったものは何も増えない。注意力には限りがあり、時間とともに薄れる。誰かが覚えていることに頼る対策もしばしば薄れ、同じ誤りがまた起きる。行動を変えるのは仕組みだ。ここでいう仕組みは、道具、その道具が実際に使われていること（採用）、機能しているかを確かめる点検（検査）の三つがそろったものを指す。誰も読まないチェックリストは仕組みではないが、マージを止めるゲートは仕組みだ。
- **対立概念:** **代理指標に抗う** — 仕組みは、それ自体が目的として固まることがある。プロセスに従ったかどうかで評価されるようになると、人は悪い結果を「プロセスどおりにやった」と弁護し、そのプロセスがまだ結果の役に立っているかを誰も問わなくなる。
- **判断の指針:** ポストモーテムの対策項目が「注意する」「チームに周知する」「ダブルチェックする」なら、誰も覚えていなくても働く変更に置き換える。CI のチェック、安全な既定値、飛ばせない入力欄などだ。それぞれに担当者と、使われているか、効果があったかを点検する期日を付ける。もう結果を変えていない仕組みは廃止する。
- **実例:** 2019年7月2日、Cloudflare の WAF ルールに入っていた正規表現ひとつが破滅的なバックトラックを起こし、世界中の HTTP 処理用の CPU を使い切って、27分間トラフィックを止めた。Cloudflare は「もっと安全な正規表現を書こう」と呼びかけるかわりに、仕組みで直した。実行時間が保証される re2 か Rust の正規表現エンジンへの切り替え、全ルールの性能測定をテストに組み込むこと、外されていた CPU 使用量の保護を戻すこと、ルールの段階的なリリースの義務化である。 [記録 ↗](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)
- **出典:** Amazon 社内の言い回しで、Bezos の公表文書が出典ではない。Gregor Hohpe『Strategy Is a Winding Road. Mechanisms Keep You on Track.』(AWS Enterprise Strategy blog, 2021) が "At Amazon we have a common saying: 'Good intentions don't work—mechanisms do'" と記録し、仕組みを道具・採用・点検からなるものと定義している。Jeff Bezos の言葉とする説は二次資料による。対抗する力は Jeff Bezos『2016 年 株主への手紙』(Amazon.com, Inc., 2017 年) の "The process is not the thing." から。 — [原典 ↗](https://aws.amazon.com/blogs/enterprise-strategy/strategy-is-a-winding-road-mechanisms-keep-you-on-track/)
- **関連:** [非難なきポストモーテム (Blameless Postmortem)](./operations.md#非難なきポストモーテム-blameless-postmortem) · [グッドハートの法則 (Goodhart's Law)](./incentives.md#グッドハートの法則-goodharts-law) · [作った者が運用する (You Build It, You Run It)](./operations.md#作った者が運用する-you-build-it-you-run-it) · [統制ではなく文脈を (Context, Not Control)](#統制ではなく文脈を-context-not-control) · [共有地の悲劇 (Tragedy of the Commons)](./incentives.md#共有地の悲劇-tragedy-of-the-commons)

## 統制ではなく文脈を (Context, Not Control)

`§ 85` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/context-not-control/)

- **概念:** 組織が大きくなるほど、ルールと承認は共有された理解ほどにはスケールしにくい。手順を渡された人より目標の背景を渡された人のほうが現場でよい判断をする、というのが Netflix の主張だ。
- **心得:** ルールを書く前に、足りなかった文脈を渡す
- **メカニズム:** ルールは、書いた人が予見できた場面についての判断を固めたものだ。だから予見できなかった場面には合わない。承認を一段挟むたびに、判断は申請者より細部を知らない人に回される。会社が大きくなると、障害のたびにルールが一つ増え、誰かが減らすより速く積み上がる。やがて人は結果を考えずに手順に従うだけになる。管理者が「なぜ」（目標、制約、何がよい状態か）に力を注げば、仕事にいちばん近い人がすばやく決め、それでも同じ方向に進める。Netflix はこの状態を「高度に整合し、疎に結合した」と呼ぶ。
- **対立概念:** **ガードレール** — 一部の失敗（認証情報の漏洩、コンプライアンス違反、取り消せない削除）は、判断に任せるには代償が大きすぎる。また文脈は、まだそれを身につけていない新人には役に立たない。
- **判断の指針:** 自分なら別の判断をしたと思う決定をチームが下したら、ルールを書く前に、チームに欠けていた文脈は何かを問い、まず文脈を補う。強い統制（承認ゲート、強制されるポリシー）は、取り返しのつかない決定、倫理に反する決定、重大なリスクを伴う決定に限る。統制ごとに存在理由を書き残し、理由がなくなったら外せるようにする。
- **出典:** Netflix『Netflix Culture Memo』(jobs.netflix.com, 2024 年頃の版)。同じ原則は Reed Hastings & Erin Meyer『No Rules Rules: Netflix and the Culture of Reinvention』(Penguin Press, 2020) にもまとめられている。「context not control」、「highly aligned and loosely coupled」、成長に伴うプロセスの肥大を避けるためにルールを最小限に保つという方針の出典。 — [原典 ↗](https://jobs.netflix.com/culture)
- **関連:** [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](#善意ではなく仕組み-mechanisms-not-good-intentions) · [知識の呪い (Curse of Knowledge)](./cognition.md#知識の呪い-curse-of-knowledge) · [反対してもコミットする (Disagree and Commit)](./decision.md#反対してもコミットする-disagree-and-commit)

## チャーンルール (Churn Rule)

`§ 88` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/churn-rule/)

- **概念:** 共有基盤を変えるチームが移行作業を利用者に押しつけられると、変更のコストは利用者の数だけ膨らむ。
- **心得:** 共有のコードを変える側が、移行の費用も持つ
- **メカニズム:** 利用側のチームはどれも、初めて見る問題にゼロから取りかかり、自分の分だけ片づけて、得た知識を捨てる。チームが何百もあれば、浅い学習が何百回も繰り返され、依存するプロジェクトは追従するだけで年々多くの手間を取られる。変更したチームにはその請求書が届かないので、変更を減らしたり安くしたりする理由がない。移行を変更する側の仕事と決めれば、コストは決定を下した場所に戻り、一度問題を深く学んだ少数の専門家がそれをすべての箇所に適用できる。
- **対立概念:** **コードオーナーシップ** — 普段触っていないコードを変える人は、そのコードにある固有の事情を見落とす。だから中央で一括して行う移行でもオーナーチームのレビューは要るし、オーナーにしか安全にできない変更もある。
- **判断の指針:** ライブラリやサービス、プラットフォームを持つ側なら、移行作業を変更の一部として見積もる。呼び出し側は自分たちで移すか、後方互換を保ったままその場で変える。非推奨の告知と期限だけを移行計画として出さない。コードベースをまたぐ変更を安くする道具に投資し、変更は黙って入れず、一つずつオーナーチームのレビューに回す。
- **出典:** Titus Winters「What Is Software Engineering?」、Winters, Manshreck & Wright『Software Engineering at Google』(O'Reilly, 2020) 第 1 章。2012 年に定めた「Churn Rule」("infrastructure teams must do the work to move their internal users to new versions themselves or do the update in place, in backward-compatible fashion") の出典。 — [原典 ↗](https://abseil.io/resources/swe-book/html/ch01.html)
- **関連:** [ビヨンセ・ルール (Beyoncé Rule)](./maintainability.md#ビヨンセルール-beyoncé-rule) · [ハイラムの法則 (Hyrum's Law)](./systems.md#ハイラムの法則-hyrums-law) · [トイル (Toil)](./operations.md#トイル-toil) · [ワン・バージョン・ルール (One-Version Rule)](./maintainability.md#ワンバージョンルール-one-version-rule)

## バス係数 (Bus Factor)

`§ 94` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/bus-factor/)

- **概念:** システムを動かし続けられる人が少ないほど、その将来は一人ひとりが辞めずにいることにかかってくる。
- **心得:** 一人しかできないことは、いま潰すべきリスクだ
- **メカニズム:** 知識は放っておくと偏りやすい。ある部分を書いた人が一番速く直せるので、次の変更もその人に回り、そのたびに差が開く。誰か一人を欠かせない存在にしようと決めた人はいない。その都度いちばん安い選択をした結果で、そのリスクは本人が辞めるか、病気になるか、ただ休暇を取るまで見えない。Avelino らが GitHub の人気プロジェクト133件を調べたところ、65%はトラック係数が2以下だった。開発者が一人か二人抜けるだけで、大半のファイルを書いた人がいなくなる。知識を広げるのは、来ないかもしれない損失に備えて今の時間を使うことなので、誰かがはっきり目標に掲げない限り、スケジュールの議論ではたいてい負ける。
- **対立概念:** **所有の深さ** — ある領域を持つ専門家は、少しずつ知っている人の持ち回りよりずっと速く動き、問題にも多く気づく。小さなチームがあらゆる知識を二人目にも持たせようとすると、ない時間を使うことになる。
- **判断の指針:** 一人しか変更も運用もできない箇所を洗い出す。それぞれについて、誰も読まない引き継ぎ文書を書くのではなく、次の実際の変更で二人目をペアにつける。オンコールとコードレビューを持ち回りにして、普段の仕事のついでに知識が移るようにする。予定された不在は訓練として扱う。一週間の休みでシステムが止まるなら、誰かが本当に辞める前に直す。
- **出典:** 出所は口伝。主要人物が「バスにはねられたら」プロジェクトはどうなるのかという問いは 1994 年には出回っており、この年 Michael McLay が Python のメーリングリストに「If Guido was hit by a bus?」を投稿している (1994 年 6 月 29 日。python.org のメーリングリストアーカイブ python-1994q2 の 1040 番)。計測は Guilherme Avelino, Leonardo Passos, Andre Hora & Marco Tulio Valente『A Novel Approach for Estimating Truck Factors』(ICPC, 2016)。トラック係数の定義 ("the minimal number of developers that have to be hit by a truck (or quit) before a project is incapacitated") と、"the majority of our target systems (65%) have TF ≤ 2" という結果の出典。 — [原典 ↗](https://doi.org/10.1109/ICPC.2016.7503718)
- **関連:** [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect) · [知識の呪い (Curse of Knowledge)](./cognition.md#知識の呪い-curse-of-knowledge) · [プログラミングは理論の構築である (Programming as Theory Building)](./maintainability.md#プログラミングは理論の構築である-programming-as-theory-building)

## ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))

`§ 100` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/braintrust/)

- **概念:** オーナーを覆せる人からの意見は、活かされるより先に防御の対象になる。修正を強制できない仲間なら率直に言えるし、オーナーも落ち着いて聞ける。
- **心得:** 率直に指摘し、直し方は持ち主に任せる
- **メカニズム:** 仕事に深く入り込んだ人は全体が見えなくなり、外の目を必要とする。ところがその目が修正を押しつけられるなら、オーナーは話を聞くためではなく作品を守るために部屋に入り、レビュアーは問題を指摘するところから自分の解決策を指図するところへずれていく。拒否権を外すと両側が変わる。言ったことに拘束力がないからレビュアーは遠慮なく言え、聞いたことが命令ではないからオーナーは耳を傾けられる。そのうえで、結果に責任を持ち、その場の誰も知らない制約を知っているオーナーが直し方を選ぶ。
- **対立概念:** **関門としてのレビュー** — 死角のツケがオーナー以外の誰か (セキュリティの穴、失われたデータ、別チームのオンコール) に回るなら、無視できる助言では足りず、レビュアーが止められなければならない。
- **判断の指針:** 設計レビューや RFC のレビューでは、レビュアーは問題とその原因と思われるものを指摘するが、直し方は指図しない。判断は作者に任せ、作者は指摘の一つひとつに書面で答える。部屋には、作者を評価する上司ではなく、似たものを作った経験のある仲間を集める。誤りのツケが他人に回るもの (セキュリティ、データ消失、取り消せない移行) では、止める権限のある承認を残す。ただし助言のためのレビューとは別の手順にする。
- **出典:** Ed Catmull の発言。「Spark Creativity with These Tips from Pixar's President」(『First Round Review』, 2015) による。"the Braintrust should have no authority" と、責任者が "would never have to come into the room in a defensive posture" で済むようにするという点の出典。仕組みの全体は Ed Catmull with Amy Wallace『Creativity, Inc.』(Random House, 2014) に詳しい。対抗原理は、"the reviewer can certainly deny approval" とするコードレビューの承認者モデル (Google『The Standard of Code Review』) から。 — [原典 ↗](https://review.firstround.com/spark-creativity-with-these-tips-from-pixars-president/)
- **関連:** [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](./maintainability.md#コードの健全性を上げるなら承認する-approve-what-improves-code-health) · [非難なきポストモーテム (Blameless Postmortem)](./operations.md#非難なきポストモーテム-blameless-postmortem) · [知識の呪い (Curse of Knowledge)](./cognition.md#知識の呪い-curse-of-knowledge) · [心理的安全性 (Psychological Safety)](#心理的安全性-psychological-safety)

## メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)

`§ 113` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/makers-schedule/)

- **概念:** ものを作る人には途切れない長い時間が要る。一時間刻みで回る予定表は、その時間を使えないほど細かく切ってしまう。
- **心得:** 会議の代償は、一時間ではなく壊す時間のまとまりで数える
- **メカニズム:** Paul Graham は一日の使い方を二つに分ける。「マネージャーの時間割は上司のためのものだ」。一日は一時間ごとに区切られ、会議は枠がひとつ埋まるだけだ。プログラムを書いたり文章を書いたりするメイカーは、ふつう少なくとも半日単位で時間を使いたがる。難しい仕事は、動き出すまでに長い助走が要るからだ。メイカーにとっては「会議がひとつあるだけで午後がまるごと吹き飛ぶ。午後が二つに割れ、どちらも難しいことをするには短すぎるからだ」。どちらの時間割も間違いではない。「どちらの時間割も、それだけならうまくいく。問題は両者がぶつかったときに起きる」。会議を入れる側には自分の予定表の一時間しか見えないので、メイカーの損は数えられないまま終わりがちだ。Google のコードレビューのガイドも、レビューする側に同じ線を引いている。"If you are in the middle of a focused task, such as writing code, don’t interrupt yourself to do a code review."
- **対立概念:** **ラインを止めて対処する** — トヨタは、問題が起きたら誰でもラインを止められるようにして、問題を後工程に溜めずにその場で扱う。メイカーのまとまった時間を同じように守りすぎるチームは、止まっている仲間や欠陥を、その後ろで待たせてしまうことがある。
- **判断の指針:** 会議は一日の端に寄せるか、決まった曜日にまとめる。作る人には、会議のない半日以上のまとまりを残す。メイカーの予定を押さえる前に、取る一時間ではなく壊すまとまりを数える。障害対応はすぐ答える。レビューを待っているチームメイトには、次の区切りで、遅くとも一日以内に答える。
- **実例:** Pinterest のプロダクトエンジニアリング組織は、火曜から木曜まで、エンジニアの予定表に 9 時から 17 時の会議禁止枠を入れる「週三日は会議なし」を試した。約100日後、マネージャーにはとても好意的な声が届き、調査でも大半のエンジニアが同じ意見だった。月曜と金曜の会議がよくはみ出すという声もあった。その後、Pinterest のほかのエンジニアリング組織もいくつか同じやり方を取り入れた。 [記録 ↗](https://bthdonohue.com/2018/05/02/three-day-no-meeting-schedule-for-engineers.html)
- **出典:** Paul Graham『Maker's Schedule, Manager's Schedule』(paulgraham.com, 2009年7月)。二つの時間割と、会議ひとつがメイカーに負わせる代償の出典。Google「Speed of Code Reviews」『Google Engineering Practices Documentation』は、集中している作業をレビューのために中断しないこと、そして一営業日以内に答えることの出典。Pinterest の事例は Brian Donohue「Three day no-meeting schedule for engineers」(2018 年。Pinterest のエンジニアリングブログに載り、本人のサイトに転載)。対抗原理はトヨタのアンドンで、出典はトヨタ自動車『Toyota Production System』(global.toyota)。 — [原典 ↗](https://paulgraham.com/makersschedule.html)
- **関連:** [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) · [キングマンの公式 (Kingman's Formula)](./performance.md#キングマンの公式-kingmans-formula) · [リトルの法則 (Little's Law)](./performance.md#リトルの法則-littles-law) · [アンドン（ラインを止める） (Andon (Stop the Line))](./operations.md#アンドンラインを止める-andon-stop-the-line)

## 心理的安全性 (Psychological Safety)

`§ 116` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/psychological-safety/)

- **概念:** チームが学べるのは、メンバーが間違いを認め、助けを求め、異を唱えるときだ。人がそうしやすくなるのは、そうしても安全だと信じているときだ。
- **心得:** 「間違えた」「知らない」を言いやすくしておく
- **メカニズム:** Amy Edmondson はチームの心理的安全性を「このチームでは対人関係のリスクを取っても安全だという、メンバーが共有する信念」と定義した。質問する、ミスを報告する、計画に異を唱える。どれも同僚の前で無知に見えたり面倒な人に見えたりするリスクがある。そのリスクが高く感じられると人は黙りがちで、チームはまさに必要だった情報を失う。製造業の会社の51チームを調べた研究では、心理的安全性は学習行動と結びつき、学習行動が心理的安全性とチームの成果をつないでいた。
- **対立概念:** **説明責任の実感** — Higgins らがニューヨーク市の公立学校545校を3年間追った研究では、成果が最も高かったのは心理的安全性が相対的に低く、説明責任の実感が相対的に高い学校だった。Edmondson のモデルが言う両方とも高い学校ではない。彼らは心理的安全性を「ひとつまみのイースト」にたとえる。成果が伸びないときは、居心地を足す前に、共有の目標への説明責任を上げる（Academy of Management Discoveries, 2022年）。
- **判断の指針:** まずリーダーがやって見せる。自分のミスと分からないことを口に出し、決める前に反対意見を求め、悪い知らせには知らせた人に礼を言って仕組みを直す。水準と締切は動かさない。心理的安全性は声を上げられることであって、基準を下げることではない。Edmondson 本人も「心理的安全性だけをつくるなら、それはコンフォートゾーンをつくっているにすぎない」と言う。
- **実例:** Google の re:Work にある、Project Aristotle という名のチームの効果性の研究のガイド（2015年初出）によれば、研究者は180チームを調べ、大事なのは誰がチームにいるかより、チームがどう一緒に働くかだとわかった。重要な順に挙げた五つの要素の一番目が心理的安全性で、定義には Edmondson の言葉を使っている。 [記録 ↗](https://rework.withgoogle.com/intl/en/guides/understand-team-effectiveness)
- **出典:** Amy C. Edmondson『Psychological Safety and Learning Behavior in Work Teams』(Administrative Science Quarterly, 1999)。定義と、51チームを対象にした現場研究の出典。「コンフォートゾーン」の警告は、Harvard Business School の採用サイトにある Q&A「Leading in Tough Times: HBS Faculty member Amy C. Edmondson on Psychological Safety」での Edmondson の答え（「Does Creating Psychological Safety Undermine Accountability?」の項）。対抗原理は M. Higgins, Shoshana R. Dobrow, J. M. Weiner & Haiyang Liu『When is psychological safety helpful in organizations? A longitudinal study』(Academy of Management Discoveries, 2022) から。"the best conditions for fostering organizational performance occur when psychological safety is relatively low and felt accountability is relatively high." の出典。 — [原典 ↗](https://doi.org/10.2307/2666999)
- **関連:** [非難なきポストモーテム (Blameless Postmortem)](./operations.md#非難なきポストモーテム-blameless-postmortem) · [ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))](#ブレイントラスト-権限を持たない助言-braintrust-notes-without-authority) · [プレモーテム (Pre-Mortem)](./decision.md#プレモーテム-pre-mortem) · [ハンロンの剃刀 (Hanlon's Razor)](#ハンロンの剃刀-hanlons-razor) · [マム効果 (Mum Effect)](#マム効果-mum-effect)

## マム効果 (Mum Effect)

`§ 126` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/mum-effect/)

- **概念:** プロジェクトが危ないと知っている人は、それを状況報告に書かないことが多い。だから悪い知らせは、方針を変えられる人のところに遅れて届くか、届かない。
- **心得:** 上がってくる報告は、書き手が知っている実態より明るいと読む
- **メカニズム:** Smith、Keil、Depledge は、社会心理学の「マム効果」、つまり「人は不快な知らせを伝えたがらない」ことをソフトウェアプロジェクトに持ち込んだ。最初に挙げる事例は CONFIRM だ。Marriott、Hilton、Budget Rent-a-Car が AMRIS との合弁で作ろうとした予約システムで、1992年4月、AMRIS の会長はパートナー各社に、管理を任せた者たちが「技術と性能の重大な問題をいくつも、どうやら意図的に隠していた」と書き送った。1992年7月、「3年半と1億2500万ドルを費やした末に」プロジェクトは中止された。ソフトウェアがとくにこうなりやすいのは、「形がないので、作業がどこまで終わったかを見積もるのが難しい」からだ。問題を疑っている人も「完全には確信が持てず」、その迷いが報告する気をそぐ。声を上げて得るものは不確かで、代償は声を上げた本人にかかる。悪い知らせの責任を問われる人は、「深刻さが知られる前に問題を片づけられることを期待して」知らせるのを先送りしたり、深刻さを軽く見せたりしがちだ。Keil らの研究の一つでは、問題の責任が自分にあると思う人や、まだ直す時間が十分あると思う人ほど、問題を報告しにくかった。力の差もこれを強める。プロジェクトマネージャーへのある調査では、「報告する側と受け取る側の権力の距離が大きいほど、誤った報告は増える」ことをうかがわせる結果が出た。プロジェクトが「上級幹部の肝いり」なら、正直に報告する気は下がるとプロジェクトマネージャーは答えた。経験豊富なソフトウェアのプロジェクトマネージャー56人に、マネージャーが報告を偏らせる頻度を尋ねると、答えはおよそ60%で、楽観方向の偏りは悲観方向の2倍以上起きやすかった。楽観方向に偏らせる理由として最も多く挙がったのは、悪い知らせを伝えたくないことだった。よくある二つの対応が、事態をさらに悪くする。「黄や赤の報告に毎回過剰に反応して細かく管理すると、幹部は楽観的な偏りを生む環境をつくるか強めてしまう」。Keil らは州政府のプロジェクトで、監査チームが不信の悪循環を引き起こし、監査される側の誤った報告が増えた例をいくつか見つけた。「信頼が低いところで厳しい監査の手続きを足すと、誤った報告はかえって増えかねない」。
- **対立概念:** **注意こそ希少な資源** — 報告の階層は要約するためにある。Simon は「情報の豊かさは注意の貧しさを生む」と書き、注意は「組織の上のほうでとりわけ乏しい」と述べた。意思決定者に情報を送る仕組みで決め手になる問いは「組織のほかの部分の注意から、どれだけの情報を遠ざけておけるか」だという。どの階層からも生の状況をトップまで引き上げると、大事だった一つの警告がかえって埋もれかねない（Herbert A. Simon「Designing Organizations for an Information-Rich World」1969年のタイプ原稿、1971年刊）。
- **判断の指針:** プロジェクトマネージャーからスポンサーへの一本の報告だけに頼らない。複数の階層と、その報告線の外にいる人（PMO など）からも状況を聞く。力のあるスポンサーが推しているプロジェクトほど、そうする。状況は進捗率ではなく、確かめられるものに結びつける。動くデモ、実環境で通るテスト、守られた期日などだ。黄や赤の報告には細かい管理ではなく助けで応え、早く声を上げた人を評価する。不信に、監査を足すことだけで応えない。追加で聞く声は要約を確かめるためのサンプルであって、要約の代わりではない。意思決定者が作り手と並んで働く小さなチームなら、ここまでは要らない。
- **実例:** 英国会計検査院（NAO）は2013年、ユニバーサルクレジットのプログラムを検査し、雇用年金省が「進捗を測る十分な尺度をまったく持っていなかった」と指摘した。2012年半ばにサプライヤー主導のレビューが「リスクを率直に話し合うことを妨げ、異議を封じる『良い知らせ』だけの報告文化」を報告していたことも挙げている。2013年2月の Major Projects Authority のレビューが深刻な懸念を示した後、Major Projects Review Group はプログラムを「直ちに一時停止する」よう勧告した。同年5月、省は新しい IT 資産のうち3400万ポンドを償却する必要があると判断した。NAO は、これらの問題が、弱いプログラム管理、楽観的すぎる日程、「進捗についての透明性の欠如」に省が対処できるのかという広い懸念を生むと結論づけた。 [記録 ↗](https://www.nao.org.uk/wp-content/uploads/2013/09/10132-001-Universal-credit.pdf)
- **出典:** H. Jeff Smith, Mark Keil & Gordon Depledge『Keeping Mum as the Project Goes Under: Toward an Explanatory Model』(Journal of Management Information Systems 18(2), 2001)。マム効果をソフトウェアプロジェクトに当てはめた研究で、CONFIRM の事例（Effy Oz「When Professional Standards Are Lax: The CONFIRM Failure and Its Lessons」Communications of the ACM 37(10), 1994 から引いたもの）と、進捗に形がないという指摘の出典。引用は Mark Keil のサイトにある著者版による。Andrew P. Snow, Mark Keil & Linda Wallace『The Effects of Optimistic and Pessimistic Biasing on Software Project Status Reporting』(Information & Management 44(2), 2007)。プロジェクトマネージャー56人への調査、60%と2倍という数字、偏りの理由、細かい管理への警告の出典。Mark Keil, H. Jeff Smith, Charalambos L. Iacovou & Ronald L. Thompson「The Pitfalls of Project Status Reporting」(MIT Sloan Management Review 55(3), 2014)。責任と直す時間、権力の距離、上級スポンサー、誤った報告を増やした監査チームの出典。用語は Sidney Rosen & Abraham Tesser「On Reluctance to Communicate Undesirable Information: The MUM Effect」(Sociometry 33, 1970) によるもので、本項は上の論文を通して引いている。対抗原理は Herbert A. Simon「Designing Organizations for an Information-Rich World」(1969年9月1日付のタイプ原稿、Carnegie Mellon University Libraries 所蔵。Martin Greenberger 編『Computers, Communications, and the Public Interest』Johns Hopkins Press, 1971 に収録) から。事例は National Audit Office『Universal Credit: early progress』(HC 621, 2013年9月5日) の第14、19、2.2、2.3、3.23、23段落による。 — [原典 ↗](https://doi.org/10.1080/07421222.2001.11045677)
- **関連:** [現地現物 (Genchi Genbutsu (Go and See))](./decision.md#現地現物-genchi-genbutsu-go-and-see) · [心理的安全性 (Psychological Safety)](#心理的安全性-psychological-safety) · [逸脱の常態化 (Normalization of Deviance)](./safety.md#逸脱の常態化-normalization-of-deviance) · [サンクコストの誤謬 (Sunk Cost Fallacy)](./decision.md#サンクコストの誤謬-sunk-cost-fallacy) · [アンドン（ラインを止める） (Andon (Stop the Line))](./operations.md#アンドンラインを止める-andon-stop-the-line)

## 終わらない九月 (Eternal September)

`§ 129` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/eternal-september/)

- **概念:** コミュニティが規範を教えられる速さを超えて新しい人が来ると、規範は受け継がれなくなり、薄れはじめる。
- **心得:** 規範を教える人も、教わる人と同じ速さで増やす
- **メカニズム:** 多くのオンラインコミュニティでは、規範はどこにも書かれていない。Kraut、Burke、Riedl は、そうした規範は「暗黙のもので、観察して学ぶしかない」とし、新しく来た人は「集団の中でのふるまいを導く規範をまだ知らない」と書き、「たいていのオンラインコミュニティでは、社会化の過程は非公式で、一人ひとり個別だ」と指摘する。新しい人は古参から一回ずつのやり取りで学ぶ。だから、受け入れられる新人の数は、古参が教えるのに割ける時間で決まる。Usenet では毎年秋にこの限界が見えていた。Jargon File の記述では、毎年やって来る新入生の波は「数か月で同化できた。だが1993年9月、AOL の利用者が Usenet に投稿できるようになり、古参が彼らをなじませる力はほとんど追いつかなくなった」。1994年1月、Dave Fischer はこうまとめた。「1993年9月は、終わらなかった九月としてネットの歴史に残るだろう」。衰退は自動的に起きるわけではない。2014年5月に Reddit が NoSleep を既定の購読先に加えると、購読者は一か月足らずで倍になり、新しい人が大勢で規範を破った。それでも Kiene、Monroy-Hernández、Hill が話を聞いたメンバーは、NoSleep が持ちこたえたのは、モデレーターの一貫した取り締まり、ふつうのメンバーによる規範の徹底、違反を抑える道具のおかげだとした。同じ衝撃を受けた Reddit の10のコミュニティを調べた Lin らの結果は、それらが「成長の後も質が高く、以前の姿に近いまま」だという見方を支持し、「強いモデレーションも、高評価を多く、苦情を少なく保つのに役立つ」ことも示した。どの事例も、規範を伝える力が流入に合わせて増えるかどうかを指している。
- **対立概念:** **新人に噛みつくな** — コミュニティには、いまの規範をそのまま守ることより新人のほうが必要なことがある。善意の失敗にはやさしく接し、新人がルールを変えられるようにしておく。Halfaker、Geiger、Morgan、Riedl によれば、「参加の大幅な増加に直面して質と一貫性を保つために Wikipedia のコミュニティが加えたいくつかの変更は、皮肉にも、それらが管理しようとした成長そのものを損なった」。投稿を差し戻すこと、とくにアルゴリズムによる道具で差し戻すことが善意の新人を追い払い、ルールは新しい編集者が出す変更に対して硬直した（American Behavioral Scientist, 2013年）。
- **判断の指針:** 新しく来る人（コントリビュータ、新しく採用した人、フォーラムの利用者）と、実際に応対する人（レビュアー、メンター、モデレーター）の比を見ておく。その比が跳ね上がったら、門を狭める前に教える力を増やす。規範は人が手を動かす場所に置く（プルリクエストのテンプレート、issue のフォーム、最初の画面）。ふつうのメンバーが規範破りを指摘して直せるようにする。メンターを割り当てる。一人の新人が一度に出せる量に上限を設ける。形を直せば使える善意の投稿は、差し戻さずに直して受け入れる。コラボレーター限定のプルリクエストや招待した人だけが参加できる仕組みのような固い門は、流入の大半が善意でないときのためにとっておき、波が引いたら見直す日付を付けておく。古参が一人ずつ迎えられる程度の新人しか来ないなら、どれも要らない。
- **実例:** 2026年2月、GitHub の Ashley Wolf は、オープンソースはいま独自の終わらない九月を迎えていると書いた。メーリングリストの時代には、コントリビュータはパッチを送る前に「購読し、しばらく読むだけで過ごし、文化を理解」しなければならなかった、と彼女は書く。いまは「新しい利用者だけではない。投稿の量そのものだ」。GitHub はすでに、メンテナがプルリクエストの作成をコラボレーターに限ったり、プルリクエストを完全に止めたりできるリポジトリ単位の設定と、一時的なやり取りの制限を出していた。プルリクエストを開く前に紐づいた issue を求めるといった門も検討していた。記事はこうも書いている。「制限は、善意で動く初めてのコントリビュータに不釣り合いに重くのしかかることがある」。 [記録 ↗](https://blog.github.com/open-source/maintainers/welcome-to-the-eternal-september-of-open-source-heres-what-we-plan-to-do-for-maintainers/)
- **出典:** Dave Fischer の alt.folklore.computers への投稿 (Usenet, 1994年1月)。"September 1993 will go down in net.history as the September that never ended." の出典。毎年の新入生の波と 1993年9月の AOL の話は Jargon File の項目「September that never ended」による。新人と、非公式な社会化の話は Robert E. Kraut, Moira Burke, John Riedl & Paul Resnick「The Challenges of Dealing with Newcomers」、Robert E. Kraut & Paul Resnick『Building Successful Online Communities』(MIT Press, 2012) から。引用は Kraut, Burke & Riedl による出版前の原稿「Dealing with Newcomers」による。NoSleep の事例は Charles Kiene, Andrés Monroy-Hernández & Benjamin Mako Hill『Surviving an "Eternal September": How an Online Community Managed a Surge of Newcomers』(CHI, 2016)。Reddit の10のコミュニティは Zhiyuan Lin, Niloufar Salehi, Bowen Yao, Yiqi Chen & Michael S. Bernstein『Better When It Was Smaller? Community Content and Behavior After Massive Growth』(ICWSM, 2017)。対抗原理は Aaron Halfaker, R. Stuart Geiger, Jonathan T. Morgan & John Riedl『The Rise and Decline of an Open Collaboration System: How Wikipedia's Reaction to Popularity Is Causing Its Decline』(American Behavioral Scientist 57(5), 2013) から。事例は Ashley Wolf「Welcome to the Eternal September of open source. Here's what we plan to do for maintainers.」(The GitHub Blog, 2026年2月12日) による。対抗原理の名前は Wikipedia のガイドライン「Please do not bite the newcomers」から。 — [原典 ↗](https://groups.google.com/g/alt.folklore.computers/c/wF4CpYbWuuA/m/jS6ZOyJd10sJ)
- **関連:** [ブランドリーニの法則 (Brandolini's Law)](./cognition.md#ブランドリーニの法則-brandolinis-law) · [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) · [割れ窓理論 (Broken Windows Theory)](./safety.md#割れ窓理論-broken-windows-theory) · [知識の呪い (Curse of Knowledge)](./cognition.md#知識の呪い-curse-of-knowledge)

## 離脱としてのフォーク (Fork as Exit)

`§ 136` · 組織 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/fork-as-exit/)

- **概念:** 利用者がコードを持って出ていくことが現実にできるほど、プロジェクトを動かす人たちには耳を傾ける理由ができる。
- **心得:** 意見が通ると期待する前に、出ていけるかを確かめる
- **メカニズム:** Albert Hirschman は、衰えていく組織への応じ方を二つに分けた。去る「離脱」と、中から不満を言う「発言」だ。この二つは打ち消し合うことも、強め合うこともある。簡単に去れるなら、わざわざ意見を言う人は減る。それでも言う人にとって、発言は「離脱の脅しに裏打ちされていれば、かなり強まる」。発言が最もよく効くには「離脱の脅しに信憑性がなければならない」。Robert Viseur と Amel Charleux は、オープンソースのフォークを、ライセンスが認めた離脱の一種として読み解いた。ただし、ライセンスで脅しは合法になっても、本気にされるとは限らない。リポジトリの複製は1分で済む。名前、リリース用の鍵、ビルドの基盤、メンテナー、利用者の信頼は付いてこない。メンテナーが全員同じ会社の社員なら、ライセンスがオープンでも、利用者に行き場がないことはある。
- **対立概念:** **フォークのタブー** — フォークは「あとからコードをやり取りできない競合プロジェクトを生み、開発者になりえた人たちのコミュニティを割る」。Eric Raymond は「プロジェクトのフォークには強い社会的圧力がかかる」と記し、例外は「やむにやまれぬ必要を訴える」場合だけだとした。メンテナーが反対意見に答えているうちは、残って議論する。フォークの代償は両方が払う。
- **判断の指針:** オープンソースのプロジェクトに依存する前に、次を調べる。商標は誰のものか。リリース用の鍵は誰が持っているか。一社がライセンスを変えられるような契約に、貢献者が署名しているか。その会社の外に保守できる人がいるか。誰もいなければ、ベンダー製品として扱い、移行の計画を持っておく。プロジェクトに意見を通したいなら、もめる前からメンテナーを出しておく。運営する側なら、本気のフォークの提案には、まだ答えていない反対意見と同じように答える。フォークするのは、反対が退けられ、保守する人を確保できたときだけにする。
- **出典:** Albert O. Hirschman『Exit, Voice, and Loyalty』(Harvard University Press, 1970。邦訳『離脱・発言・忠誠』)。離脱と発言、離脱の脅しの出典。Robert Viseur & Amel Charleux『Open Source Communities and Forks: A Rereading in the Light of Albert Hirschman's Writings』(IFIP AICT 624, 2021) は、フォークをライセンスが認めた離脱とみる読み方の出典。対抗原理は Eric S. Raymond『Homesteading the Noosphere』の「Promiscuous Theory, Puritan Practice」の節から。 — [原典 ↗](https://www.hup.harvard.edu/books/9780674276604)
- **関連:** [ラフコンセンサスと動くコード (Rough Consensus and Running Code)](./decision.md#ラフコンセンサスと動くコード-rough-consensus-and-running-code) · [反対してもコミットする (Disagree and Commit)](./decision.md#反対してもコミットする-disagree-and-commit)
