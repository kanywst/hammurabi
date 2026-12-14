<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[目次に戻る](../../translations/ja.md) · [English](../en/safety.md)

# 安全工学

[意思決定](./decision.md) (16 条) · [認知](./cognition.md) (11 条) · [見積り](./estimation.md) (5 条) · [システム](./systems.md) (12 条) · [分散システム](./distributed-systems.md) (12 条) · [性能](./performance.md) (8 条) · [保守性](./maintainability.md) (22 条) · [安全工学](./safety.md) (6 条) · [セキュリティ](./security.md) (3 条) · [組織](./organization.md) (19 条) · [インセンティブ](./incentives.md) (6 条) · [ヒューマンインタフェース](./interaction.md) (4 条) · [運用](./operations.md) (9 条)

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `02` | [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) | [安全工学](./safety.md) | すぐに害が出なかったルール違反は、いつの間にか当たり前になる。 |
| `28` | [マーフィーの法則 (Murphy's Law)](#マーフィーの法則-murphys-law) | [安全工学](./safety.md) | 時間と負荷が十分にあれば、起こりうる故障はいずれ起きる。 |
| `33` | [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) | [安全工学](./safety.md) | どの防御層にも穴がある。事故は複数の層の穴がそろったときに起きる。 |
| `48` | [自動化の皮肉 (Ironies of Automation)](#自動化の皮肉-ironies-of-automation) | [安全工学](./safety.md) | 自動化は人に最も難しい例外だけを残し、その対応に要る腕は使わないうちに鈍る。 |
| `56` | [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) | [安全工学](./safety.md) | 複雑で密に結合したシステムでは、事故は構造そのものから生じる。 |
| `57` | [割れ窓理論 (Broken Windows Theory)](#割れ窓理論-broken-windows-theory) | [安全工学](./safety.md) | 放置された小さな乱れは、基準は守らなくてよいという合図になり、さらに乱れを呼びやすい。 |

## 逸脱の常態化 (Normalization of Deviance)

`§ 02` · 安全工学 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/normalization-of-deviance/)

- **概念:** すぐに害が出なかったルール違反は、いつの間にか当たり前になる。
- **心得:** 何も起きなかった例外は、安全の証明ではない
- **メカニズム:** Vaughan が NASA で見つけたのは、ルールを破る悪人ではなかった。O リングの侵食が見つかってもシャトルが無事に戻るたびに、技術者はそれを記録し、許容範囲内と判断し、次の飛行で許容する範囲を広げた。どの段階にも理由があり、承認も通っていた。逸脱は組織の通常の手続きを経て標準になったので、誰もリスクを取っているとは感じなかった。
- **対立概念:** **エラーバジェット** — 逸脱がすべて前兆とは限らない。一つ残らず調べるチームは出荷が止まり、やがて調査そのものを無視し始める。許容量を合意しておけば、本物の警報が埋もれない。
- **判断の指針:** チェックが失敗したまま出荷するなら、誰がなぜ決めたか、いつ見直すかを書き残す。ポストモーテムでは、過去のどの例外のせいで今回が当たり前に見えたのかを問う。
- **実例:** 2003年のスペースシャトル・コロンビア喪失を調べた事故調査委員会は、断熱材の剥落がそれ以前の多くの飛行で起きており、目視で確認できた飛行の10%では左バイポッド部の断熱材が剥がれていたと指摘した。NASA はこれを普通のことと見なすようになっていた。2002年10月の STS-112 で大きな断熱材片が固体ロケットブースターに当たったときも、経営陣は飛行中異常に指定せず、格下げした「対応事項」として扱った。 [記録 ↗](https://govinfo.library.unt.edu/caib/news/report/pdf/vol1/chapters/chapter8.pdf)
- **出典:** Diane Vaughan『The Challenger Launch Decision: Risky Technology, Culture, and Deviance at NASA』(University of Chicago Press, 1996、増補版 2016、本項のリンク先)。チャレンジャー号の O リングをめぐる判断の分析から生まれたこの用語の出典。 — [原典 ↗](https://www.press.uchicago.edu/ucp/books/book/chicago/C/bo22781921.html)
- **関連:** [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) · [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) · [ボーイスカウトの規則 (Boy Scout Rule)](./maintainability.md#ボーイスカウトの規則-boy-scout-rule) · [正常性バイアス (Normalcy Bias)](./cognition.md#正常性バイアス-normalcy-bias) · [割れ窓理論 (Broken Windows Theory)](#割れ窓理論-broken-windows-theory) · [非難なきポストモーテム (Blameless Postmortem)](./operations.md#非難なきポストモーテム-blameless-postmortem) · [エラーバジェット (Error Budget)](./operations.md#エラーバジェット-error-budget) · [アンドン（ラインを止める） (Andon (Stop the Line))](./operations.md#アンドンラインを止める-andon-stop-the-line) · [マム効果 (Mum Effect)](./organization.md#マム効果-mum-effect)

## マーフィーの法則 (Murphy's Law)

`§ 28` · 安全工学 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/murphys-law/)

- **概念:** 時間と負荷が十分にあれば、起こりうる故障はいずれ起きる。
- **心得:** 失敗する経路は、いつか通るものとして作る
- **メカニズム:** よく知られた形は「うまくいかない可能性のあることは、必ずうまくいかない」だ。時間、トラフィック、想定外の入力が十分にあれば、潜んでいる故障モードはいずれ必ず表に出る。ハッピーパスだけを設計するエンジニアは、ネットワークが一瞬揺れただけで崩れるシステムを作る。
- **対立概念:** **リスクの予算化** — 考えうる故障すべてに備えると、故障の一部が起きたときの損失より高くつく。故障モードを起こりやすさとコストで並べ、安くてまれなものは受け入れる。
- **判断の指針:** 外部依存、リトライ、タイムアウトはすべて、本番でいつか必ず失敗するものとして扱う。成功パスより先に失敗パスを作る。
- **実例:** 2017年2月28日、AWS のエンジニアが US-EAST-1 の S3 課金系サブシステムから数台のサーバーを外す手順を実行した際、入力を1つ打ち間違え、コマンドは S3 のインデックスと配置のサブシステムが頼るサーバーまで大量に外してしまった。そのリージョンの S3 は、これらのサブシステムが再起動するまでおよそ4時間リクエストを処理できなかった。AWS はツールを改め、容量の削除をゆっくりにし、どのサブシステムも必要最小限の容量を下回るような削除は拒むようにした。 [記録 ↗](https://aws.amazon.com/message/41926/)
- **出典:** Capt. Edward A. Murphy Jr. (USAF MX981 計画, 1949)。Maj. John Paul Stapp により広まった。原文の言い回しについては証言が食い違う。Nick T. Spark『A History of Murphy's Law』(2006) を参照。 — [原典 ↗](https://en.wikipedia.org/wiki/Murphy%27s_law)
- **関連:** [正常性バイアス (Normalcy Bias)](./cognition.md#正常性バイアス-normalcy-bias) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](./distributed-systems.md#分散コンピューティングの誤謬-fallacies-of-distributed-computing) · [カオスエンジニアリング (Chaos Engineering)](./operations.md#カオスエンジニアリング-chaos-engineering) · [プレモーテム (Pre-Mortem)](./decision.md#プレモーテム-pre-mortem)

## スイスチーズモデル (Swiss Cheese Model)

`§ 33` · 安全工学 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/swiss-cheese-model/)

- **概念:** どの防御層にも穴がある。事故は複数の層の穴がそろったときに起きる。
- **心得:** 失敗した一層で止まらず、すべての層の穴を見る
- **メカニズム:** レビュー、テスト、アラート、ランブック、ロールバックといった防御層には、どれも穴がある。事故は、独立した複数の層の穴がたまたま一列にそろったときに起きる。どの層も完璧にはできないので、信頼性は、それぞれ別の理由で失敗する層を重ねることで得る。
- **対立概念:** **通常事故理論** — 層は互いに独立しておらず、層を足すたびにその層の相互作用も増える。ある程度を超えると、安全策を一つ足すことは失敗の経路を一つ足すことになる。
- **判断の指針:** インシデントレビューでは「失敗した一か所」で終わらせない。その失敗を止めるはずだった層をすべて挙げ、なぜその瞬間に各層の穴が開いていたのかを問う。一つの層を直すだけで済むことはまれだ。層同士が互いに独立して失敗するようにする変更を優先する。
- **実例:** 2017年1月31日、GitLab.com のエンジニアは遅れていた PostgreSQL のレプリカのデータディレクトリを消すつもりで、プライマリで消してしまった。そこから先の防御にもそれぞれ穴があった。毎日の pg_dump バックアップはバージョンの不一致で失敗し続けており、その失敗通知のメールは受信側で拒否されて誰も気づかず、データベースサーバーではディスクのスナップショットも有効になっていなかった。GitLab は6時間前のステージング用スナップショットから復旧し、その間に作られた約5,000のプロジェクト、約5,000のコメント、約700のユーザーアカウントを失った。 [記録 ↗](https://about.gitlab.com/blog/2017/02/10/postmortem-of-database-outage-of-january-31/)
- **出典:** James Reason『Human Error』(Cambridge University Press, 1990) が多層防護のモデルを示した。スイスチーズの図は Reason『Human error: models and management』(BMJ, 2000、本項のリンク先) から。チーズの比喩そのものは Rob Lee によるものだと Larouzée & Le Coze (Safety Science, 2020) が跡づけている。 — [原典 ↗](https://doi.org/10.1136/bmj.320.7237.768)
- **関連:** [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) · [非難なきポストモーテム (Blameless Postmortem)](./operations.md#非難なきポストモーテム-blameless-postmortem) · [なぜなぜ分析 (Five Whys)](./operations.md#なぜなぜ分析-five-whys) · [自動化バイアス (Automation Bias)](./cognition.md#自動化バイアス-automation-bias) · [致命的な三点セット (The Lethal Trifecta)](./security.md#致命的な三点セット-the-lethal-trifecta) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](./distributed-systems.md#ハイゼンバグ仮説-heisenbug-hypothesis)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/swiss-cheese-model-ja-dark.svg">
  <img alt="穴のある4つの防護層。穴が一直線に並んだところで事故が起きる" src="../../assets/diagrams/swiss-cheese-model-ja-light.svg">
</picture>

どの層にも穴があり、穴は動く。事故とは「ある層が失敗したこと」ではなく、独立した4つの穴がたまたま一直線に並んだ瞬間である。だから対策は、最後に破れた層とは限らない。

## 自動化の皮肉 (Ironies of Automation)

`§ 48` · 安全工学 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/ironies-of-automation/)

- **概念:** 自動化は人に最も難しい例外だけを残し、その対応に要る腕は使わないうちに鈍る。
- **心得:** 自動化するほど、手で扱う練習が要る
- **メカニズム:** 作業の定型部分を自動化すると、人には一番まれで難しい例外だけが残る。しかも手作業の技能と状況の把握は、使わないうちに衰えていく。自動化システムが失敗して制御を人に返すのは、ちょうどそういうときだ。
- **対立概念:** **トイル** — 腕を鈍らせないためだけに定型作業を人に続けさせるのにもコストがある。負荷に比例して増える繰り返し作業は時間を食い、ミスを招くので、自動化を進める理由は確かにある。この対立は、自動化を減らすことではなく、人と機械の連携をよくすることで解く。
- **判断の指針:** 定期的なゲームデーと実地訓練で、運用担当の勘を保つ。引き継ぎは、人が何も知らないままいきなり引き取るのではなく、状況を把握したうえで引き取れるように設計する。
- **実例:** 2009年6月1日、大西洋上のエールフランス447便で、ピトー管が氷晶でふさがったとみられ、速度の計測値が食い違って自動操縦が切れた。乗員の手動操作は飛行経路を不安定にし、その後の失速にも気づかなかった。フランスの事故調査機関 BEA は、高高度での手動操縦の訓練がなかったことを原因の一つに挙げた。 [記録 ↗](https://bea.aero/fileadmin/uploads/tx_elyextendttnews/presentation.rapport.final.05juillet2012.en_04.pdf)
- **出典:** Lisanne Bainbridge『Ironies of Automation』(Automatica, 1983)。 — [原典 ↗](https://doi.org/10.1016/0005-1098(83)90046-8)
- **関連:** [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) · [トイル (Toil)](./operations.md#トイル-toil) · [フォールバックを避ける (Avoid Fallback)](./distributed-systems.md#フォールバックを避ける-avoid-fallback) · [自動化バイアス (Automation Bias)](./cognition.md#自動化バイアス-automation-bias)

## 通常事故理論 (Normal Accident Theory)

`§ 56` · 安全工学 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/normal-accident-theory/)

- **概念:** 複雑で密に結合したシステムでは、事故は構造そのものから生じる。
- **心得:** 安全装置を足す前に、結合を緩める
- **メカニズム:** 相互作用が複雑で、しかも密に結合した系では、独立した小さな故障が設計者の予想しない形で絡み合い、運用者が手を打つより速く広がる。そのため事故は運の悪さではなく、構造がもつ性質になる。冗長化にも、それ自体が持ち込む故障の型がある。Scott Sagan によれば、航空機にエンジンを1基足すと、ほかが止まっても飛び続けられる見込みは上がるが、どれか1基が事故を起こす確率も上がる。「複雑なシステムでは、理論上（設計上）の独立は、必ずしも実際の独立ではない」からだ。
- **対立概念:** **高信頼性組織（HRO）** — 空母や航空管制のような組織は、冗長性、専門性への敬意、小さな失敗への絶え間ない注意によって、密結合で複雑な系をごく少ない事故で動かしている。
- **判断の指針:** 安全のための連動装置を足す前に、バッファ、タイムアウト、バルクヘッド、サーキットブレーカで結合を緩め、複雑さを減らす。連動装置そのものも相互作用を増やす。
- **出典:** Charles Perrow『Normal Accidents: Living with High-Risk Technologies』(Basic Books, 1984)。冗長化が共通モード故障を生む点は Scott D. Sagan「The Problem of Redundancy Problem: Why More Nuclear Security Forces May Produce Less Nuclear Security」(*Risk Analysis* 24(4), 2004) から。 — [原典 ↗](https://en.wikipedia.org/wiki/Normal_Accidents)
- **関連:** [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) · [自動化の皮肉 (Ironies of Automation)](#自動化の皮肉-ironies-of-automation) · [アシュビーの必要多様性の法則 (Ashby's Law of Requisite Variety)](./systems.md#アシュビーの必要多様性の法則-ashbys-law-of-requisite-variety) · [なぜなぜ分析 (Five Whys)](./operations.md#なぜなぜ分析-five-whys)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/normal-accident-theory-ja-dark.svg">
  <img alt="ペローの2軸——相互作用の複雑さと結合度。事故が構造的になる象限を示す" src="../../assets/diagrams/normal-accident-theory-ja-light.svg">
</picture>

ペローは系を2軸に置いた。誰も設計せず、誰も間に合わないタイプの事故が出るのは右上の象限だけである。どちらの軸も動かせる——バッファ・タイムアウト・隔壁で疎結合にするか、相互作用そのものを削るか。安全連動装置を足す対策は、横軸を悪い方向に動かす。

## 割れ窓理論 (Broken Windows Theory)

`§ 57` · 安全工学 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/broken-windows-theory/)

- **概念:** 放置された小さな乱れは、基準は守らなくてよいという合図になり、さらに乱れを呼びやすい。
- **心得:** 目の前の小さな乱れは、それが基準になる前に直す
- **メカニズム:** 割れたまま放置された窓は「誰も見ていない」という合図になり、次の違反のハードルを下げる。コードベースでも、見逃されたハック、飛ばされたテスト、ずっとミュートされたままのアラートが一つずつあれば、合わせて「この基準は守らなくてよい」と知らせることになる。
- **対立概念:** **修繕もタダではない** — 塗装に注意を向ければ、その分だけ土台への注意が減る。そもそも元の犯罪学的な主張を裏づける証拠には異論がある。
- **判断の指針:** いま触っているファイルに目に見える欠陥があれば、最初の一つを直す。黙認する例外にはすべて担当者と期限を付ける。自分がいま手を入れていない場所の窓を直すために、リファクタリングを始めない。
- **実例:** 2008年、オランダのフローニンゲンで行われた実地実験では、ゴミ箱のない路地に停めた自転車にチラシを付け、壁の状態だけを変えた。壁がきれいなときと、落書き禁止の掲示の横に落書きがあるときである。壁がきれいなときにチラシを捨てたのは33%、落書きがあるときは69%だった。目に見える違反が一つあると、人は別のルールも破りやすくなった。 [記録 ↗](https://www.rug.nl/staff/e.m.steg/keizerlindenbergstegdisorder.pdf)
- **出典:** James Q. Wilson & George L. Kelling『Broken Windows』(The Atlantic, 1982 年 3 月号)。 — [原典 ↗](https://www.theatlantic.com/magazine/archive/1982/03/broken-windows/304465/)
- **関連:** [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [ボーイスカウトの規則 (Boy Scout Rule)](./maintainability.md#ボーイスカウトの規則-boy-scout-rule) · [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](./maintainability.md#コードの健全性を上げるなら承認する-approve-what-improves-code-health) · [終わらない九月 (Eternal September)](./organization.md#終わらない九月-eternal-september)
