<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[目次に戻る](../../translations/ja.md) · [English](../en/operations.md)

# 運用

[意思決定](./decision.md) (17 条) · [認知](./cognition.md) (11 条) · [見積り](./estimation.md) (5 条) · [システム](./systems.md) (12 条) · [分散システム](./distributed-systems.md) (13 条) · [性能](./performance.md) (8 条) · [保守性](./maintainability.md) (22 条) · [安全工学](./safety.md) (6 条) · [セキュリティ](./security.md) (3 条) · [組織](./organization.md) (20 条) · [インセンティブ](./incentives.md) (6 条) · [ヒューマンインタフェース](./interaction.md) (4 条) · [運用](./operations.md) (9 条)

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `72` | [エラーバジェット (Error Budget)](#エラーバジェット-error-budget) | [運用](./operations.md) | 100% 未満の SLO は許容できる失敗の量を決める。その量は使ってよい予算だ。 |
| `73` | [トイル (Toil)](#トイル-toil) | [運用](./operations.md) | 手作業の繰り返し運用はサービスと一緒に増え、放っておけば開発の時間を食い尽くす。 |
| `74` | [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) | [運用](./operations.md) | 障害のいちばん近くにいた人を罰すると、人は自分のしたことを隠すようになる。 |
| `77` | [作った者が運用する (You Build It, You Run It)](#作った者が運用する-you-build-it-you-run-it) | [運用](./operations.md) | サービスを作るチームが運用も担えば、運用上の弱点のコストは、それを直せる人のところに落ちる。 |
| `82` | [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line) | [運用](./operations.md) | 異常に気づいた人が誰でもラインを止められれば、欠陥は下流へ流れない。下流で見つかれば、見つけるのも直すのも高くつく。 |
| `83` | [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys) | [運用](./operations.md) | 「なぜ失敗したか」への最初の答えはたいてい症状だ。症状だけを直しても原因は残り、また同じ失敗が起きる。 |
| `84` | [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering) | [運用](./operations.md) | 一度も試されていない耐障害性は仮説にすぎない。予定を組もうと組むまいと、本番がいずれそれを試す。 |
| `124` | [ドッグフーディング (Dogfooding)](#ドッグフーディング-dogfooding) | [運用](./operations.md) | 製品を作っていても毎日は使っていない人は、日々使えば出てくる欠陥や使いにくさにぶつからない。だから先に見つけるのは顧客になる。 |
| `127` | [変更の初期故障 (Infant Mortality of Change)](#変更の初期故障-infant-mortality-of-change) | [運用](./operations.md) | 複雑な機器の故障は、古くなるにつれてではなく、誰かが手を入れた直後（オーバーホール、部品の交換）に集まる。ソフトウェアでも、障害の大半は変更（デプロイ、設定のプッシュ）をきっかけに起きる。故障を防ぐための作業でさえ、しばらくはシステムを壊れやすくすることがある。 |

## エラーバジェット (Error Budget)

`§ 72` · 運用 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/error-budget/)

- **概念:** 100% 未満の SLO は許容できる失敗の量を決める。その量は使ってよい予算だ。
- **心得:** 許された失敗は出荷に使い、尽きたら止める
- **メカニズム:** プロダクト開発は速度で、運用は信頼性で評価される。だからリリースのたびに交渉になり、声の大きい側が勝つ。ある水準を超えると利用者は違いに気づかない（信頼性 99% のスマートフォンを使う人には 99.99% と 99.999% の差は分からない）のに、最後のわずかな差にいちばんコストがかかり、いちばん変更を止める。目標を明示すれば、目標と完璧の差が予算になる。30日で 99.9% なら失敗に使えるのは約43分で、残りがいくらかを両者が同じ数字で見られる。
- **対立概念:** **逸脱の常態化** — 失敗を許す枠があると、チームは失敗をいつものことだと覚える。本来なら騒ぎになるはずの障害も予算から差し引かれるだけで、調べられずに終わる。
- **判断の指針:** SLO と、予算を使い切ったときの方針は、障害の最中ではなく事前に合意しておく。予算が残っていればリリースし、使い切ったら機能リリースを止め、回復するまで信頼性に時間を使う。データ消失とセキュリティは、そもそも予算の外に置く。
- **実例:** Evernote は Google Cloud へ移ったあと、一部のサービスに暦月ごとの稼働率99.95%という最初の SLO を置き、メンテナンス時間も停止として数えた。SLO とエラーバジェットを使って開発の手をどこに割くか決め、Google と月に一度その実績を見直したという。2017年に複雑なバグを追っていたときは、SLO の計算で顧客への影響を数字にし、週のリリース枠を5回から2回に減らした。 [記録 ↗](https://sre.google/workbook/slo-engineering-case-studies/)
- **出典:** Marc Alvidrez「Embracing Risk」(「Motivation for Error Budgets」節は Mark Roth)、Beyer, Jones, Petoff & Murphy 編『Site Reliability Engineering』(O'Reilly, 2016) 第 3 章。エラーバジェットの定義と「100% がふさわしい信頼性目標であることはおそらくない」という主張の出典。 — [原典 ↗](https://sre.google/sre-book/embracing-risk/)
- **関連:** [グッドハートの法則 (Goodhart's Law)](./incentives.md#グッドハートの法則-goodharts-law) · [スケールの裾野 (The Tail at Scale)](./distributed-systems.md#スケールの裾野-the-tail-at-scale) · [トイル (Toil)](#トイル-toil) · [逸脱の常態化 (Normalization of Deviance)](./safety.md#逸脱の常態化-normalization-of-deviance) · [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line)

## トイル (Toil)

`§ 73` · 運用 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/toil/)

- **概念:** 手作業の繰り返し運用はサービスと一緒に増え、放っておけば開発の時間を食い尽くす。
- **心得:** 繰り返す手作業は、務めではなく欠陥として扱う
- **メカニズム:** トイルとは、手作業で、繰り返し発生し、自動化でき、割り込みでやって来て、片づけてもシステムが良くならず、トラフィックや利用者数に比例して増える作業だ。一件ずつは小さく急ぎなので、その場では必ずプロジェクト作業より優先される。サービスとともに増えるのに開発の時間は増えないので、押し返さないチームは、最後にはトイルしかしなくなる。
- **対立概念:** **自動化の皮肉** — 作業を自動化すると、自動化がうまく動かなくなったときに人が対処するための慣れが失われる。作って動かし続けるコストが、置き換えたトイルより高くつく自動化もある。
- **判断の指針:** 一人ひとりの時間のうちトイルが占める割合を測り、上限を決める（Google は 50%）。同じ作業が三度目に来たら（本書ではなく経験則）開発タスクとして起票する。利用者数に比例して増える作業は、雑用ではなく欠陥として扱う。
- **実例:** Google のデータセンターネットワークでは、Saturn と Jupiter のスイッチで故障したラインカードを一枚ずつ手で処理していた。トラフィックを移せるか確かめ、スイッチを切り離し、カードを再起動か交換して、元に戻す。Jupiter はそれまでのどのファブリックより6倍以上大きく、修理の件数も同じように増えた。チームは手順を自動化し（1回目は再起動と再インストール、2回目で交換）、エンジニアを別の仕事に回せるようにした。自動化の前にメモリエラーの分析へ3年近く（2012年から2015年）かけたのは不要だったとも結論づけている。 [記録 ↗](https://sre.google/workbook/eliminating-toil/)
- **出典:** Vivek Rau「Eliminating Toil」、Beyer, Jones, Petoff & Murphy 編『Site Reliability Engineering』(O'Reilly, 2016) 第 5 章。トイルの定義と 50% 上限の出典。 — [原典 ↗](https://sre.google/sre-book/eliminating-toil/)
- **関連:** [自動化の皮肉 (Ironies of Automation)](./safety.md#自動化の皮肉-ironies-of-automation) · [エラーバジェット (Error Budget)](#エラーバジェット-error-budget) · [作った者が運用する (You Build It, You Run It)](#作った者が運用する-you-build-it-you-run-it) · [チャーンルール (Churn Rule)](./organization.md#チャーンルール-churn-rule)

## 非難なきポストモーテム (Blameless Postmortem)

`§ 74` · 運用 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/blameless-postmortem/)

- **概念:** 障害のいちばん近くにいた人を罰すると、人は自分のしたことを隠すようになる。
- **心得:** 直すのは人ではなく、間違えやすくしていた仕組み
- **メカニズム:** 障害の現場にいた人だけが、何を見て、何を信じ、なぜその操作がその時点で妥当に思えたかを正確に語れる。語ることで不利益を被るなら、その人は話を短くする。すると組織は、ミスを起こしやすくしていた条件を直すための情報を失う。同じ誤りが、別の人の名前で繰り返される。非難しないことは、何をしても責任を問わないことではない。公正な文化は、悪い仕組みの中での正直なミスと、リスクを承知で無視したこととを区別する。
- **対立概念:** **責任の拡散** — 誰も責任を負わないと、対策項目に持ち主がいなくなり、いつの間にか立ち消える。だから責めないことと引き換えに、修正の担当者だけは名指しするチームもある。
- **判断の指針:** ポストモーテムは、各人が何を見て、なぜその操作がその時点で妥当だったかを時系列で書き、人ではなく仕組みの変更で締めくくる。変更ごとに担当者を一人決め、期日を付ける。根本原因に「ヒューマンエラー」と書くのは禁止し、何がその誤りを起こしやすくしていたかを問う。
- **出典:** John Allspaw『Blameless PostMortems and a Just Culture』(Code as Craft, Etsy, 2012)。実践としては Lunney & Lueder「Postmortem Culture」『Site Reliability Engineering』(O'Reilly, 2016) 第 15 章にまとめられている。 — [原典 ↗](https://www.etsy.com/codeascraft/blameless-postmortems)
- **関連:** [スイスチーズモデル (Swiss Cheese Model)](./safety.md#スイスチーズモデル-swiss-cheese-model) · [逸脱の常態化 (Normalization of Deviance)](./safety.md#逸脱の常態化-normalization-of-deviance) · [ハンロンの剃刀 (Hanlon's Razor)](./organization.md#ハンロンの剃刀-hanlons-razor) · [傍観者効果 (Bystander Effect)](./organization.md#傍観者効果-bystander-effect) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](./organization.md#善意ではなく仕組み-mechanisms-not-good-intentions) · [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys) · [ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))](./organization.md#ブレイントラスト-権限を持たない助言-braintrust-notes-without-authority) · [プレモーテム (Pre-Mortem)](./decision.md#プレモーテム-pre-mortem) · [心理的安全性 (Psychological Safety)](./organization.md#心理的安全性-psychological-safety)

## 作った者が運用する (You Build It, You Run It)

`§ 77` · 運用 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/you-build-it-you-run-it/)

- **概念:** サービスを作るチームが運用も担えば、運用上の弱点のコストは、それを直せる人のところに落ちる。
- **心得:** 直せる人が、起こされる人であるべきだ
- **メカニズム:** ソフトウェアを壁の向こうの運用チームに投げ渡すと、呼び出しを受けて怒った顧客に向き合う人と、コードを変えられる人が別々になる。だから修正は遅れるか、回避策で終わる。自分のサービスで呼び出される開発者は、どの手抜きが痛いかを身をもって知り、夜中に起こされるのが自分なので障害を前提に設計する。運用していれば顧客とも日々接するので、苦情から変更までの距離も縮まる。ただしこの動機づけが働くのは、オーナーシップに実態があるときだけだ。呼び出しの原因になったものを、チーム自身が変えられなければならない。
- **対立概念:** **開発者の認知負荷** — 開発から運用までを丸ごと持つと、開発者一人が知るべきことと毎週抱える優先事項が増える。共通の道具とオンコールのローテーションがなければ燃え尽きに行き着く。このモデルを採る Netflix も、幅より深さを求める人には、そうした役割を見つける手助けをするとしている。
- **判断の指針:** サービスをリリースしたチームを、そのサービスのオンコールに就ける。呼び出しの原因を直す権限とデプロイ権限も渡す。デプロイ、可観測性、アラートの共通基盤（舗装された道）とオンコールのローテーションを用意し、一人が全部を抱えないようにする。呼び出される対象を自分で変えられないチームには適用しない。それでは所有を渡したことにならず、呼び出しを押しつけるだけだ。
- **出典:** Jim Gray「A Conversation with Werner Vogels」『ACM Queue』4(4) (2006)。Amazon の CTO が、各サービスチームが作ったものを自分で運用する理由を語ったインタビューで、"You build it, you run it." の出典。トレードオフは Philip Fisher-Ogden, Greg Burrell & Dianne Marsh『Full Cycle Developers at Netflix — Operate What You Build』(Netflix Technology Blog, 2018) から。 — [原典 ↗](https://queue.acm.org/detail.cfm?id=1142065)
- **関連:** [コンウェイの法則 (Conway's Law)](./organization.md#コンウェイの法則-conways-law) · [トイル (Toil)](#トイル-toil) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](./organization.md#善意ではなく仕組み-mechanisms-not-good-intentions) · [ドッグフーディング (Dogfooding)](#ドッグフーディング-dogfooding)

## アンドン（ラインを止める） (Andon (Stop the Line))

`§ 82` · 運用 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/andon/)

- **概念:** 異常に気づいた人が誰でもラインを止められれば、欠陥は下流へ流れない。下流で見つかれば、見つけるのも直すのも高くつく。
- **心得:** 誰でもラインを止められるようにし、止めた人を咎めない
- **メカニズム:** 欠陥は、作られたその場で捕まえれば原因は一つで、直し方も明らかだ。三工程先で見つかった同じ欠陥は、その上に積まれた作業の下に埋もれ、事情を説明できた人はもう別の仕事をしている。ラインを動かし続けろという圧力があると、作業者は自分が見たものを軽く見積もり、下流の誰かが気づくだろうと考える。トヨタの自働化は、この判断を工程の中に移した。最初は糸が切れると自動で止まる織機で、のちには、どの作業者でも引けばラインが止まってアンドンが点灯する紐になった。止めること自体が目的なのではない。証拠が新しいうちに、異常を調べざるを得なくすることが目的だ。
- **対立概念:** **スループットの圧力** — 止めるたびに生産量は落ちる。スループットで評価されるチームでは、紐を引くことは誰かが理由を説明しなければならないコストになる。頻繁に、あるいは誤って止まる紐があると、人はそれを避けて通るようになる。
- **判断の指針:** main ブランチのビルドが赤い、カナリアが失敗した、SLO を割った、といったときには、全員のマージやデプロイが止まるようにする。その紐は誰でも許可なく引けるようにする。誤発火がめったに起きない程度に条件を絞る。誰も調べない停止は、引いた人ではなく対応する側の欠陥として扱う。
- **実例:** カリフォルニア州フリーモントにあった GM の旧工場（1982年閉鎖）では、ラインは決して止めてはならないというのが決まりで、止めたらクビになったと語る労働者もいた。GM とトヨタがここを NUMMI として再開すると、作業者にアンドンのひもが与えられた。引くとチームリーダーが駆けつけ、その場で直せないときだけラインが止まる。NUMMI の不良率は最初から米国でも最良の水準になり、1984年12月の最初の1台から数か月でほぼ完璧な品質評価を得た。 [記録 ↗](https://www.thisamericanlife.org/403/transcript)
- **出典:** トヨタ自動車『トヨタ生産方式』(global.toyota の公式ページ)。自働化、アンドン (異常表示盤)、どの作業者も引ける停止紐の出典。その源流を、緯糸切断自動停止装置を備えた豊田式汽力織機 (1896 年開発) に求めている。同ページは大野耐一 (1912–1990) がこの方式と、ジャスト・イン・タイムの枠組みを確立したとしている。 — [原典 ↗](https://global.toyota/en/company/vision-and-philosophy/production-system/)
- **関連:** [逸脱の常態化 (Normalization of Deviance)](./safety.md#逸脱の常態化-normalization-of-deviance) · [エラーバジェット (Error Budget)](#エラーバジェット-error-budget) · [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys) · [現地現物 (Genchi Genbutsu (Go and See))](./decision.md#現地現物-genchi-genbutsu-go-and-see) · [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](./organization.md#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule) · [マム効果 (Mum Effect)](./organization.md#マム効果-mum-effect)

## なぜなぜ分析 (Five Whys)

`§ 83` · 運用 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/five-whys/)

- **概念:** 「なぜ失敗したか」への最初の答えはたいてい症状だ。症状だけを直しても原因は残り、また同じ失敗が起きる。
- **心得:** 変えられるものに届くまで、なぜを問い続ける
- **メカニズム:** 調査は、誰かが防げたはずだと言える最初の原因で止まりがちだ。そこで止めればチケットを閉じられ、対策も一つ書けるからだ。その原因はたいてい時間的にいちばん近いもの（誤った設定の投入、ディスクの枯渇）で、直してもこの一件が消えるだけで、それを生んだものには手が付かない。答えが出るたびにもう一度「なぜ」と問えば、連鎖をさかのぼって、直せば同じ種類の失敗をまとめて防げる条件（欠けていたチェック、持ち主のいないプロセス）に行き着く。五回は目安で、その深さまで掘らなければならないわけではない。
- **対立概念:** **スイスチーズモデル** — なぜを一本の鎖でたどると、複数の経路があった事故から一本だけを選ぶことになる。各段で分析者が何を選ぶかによって、出てくる根本原因が変わる。複雑なシステムでは、単一の根本原因がそもそも存在しないことも多い。
- **判断の指針:** ポストモーテムでは、答えが出るたびに「なぜ」を問い、チームが変えられて、しかも変えていれば連鎖を断てたはずのものに行き着くまで続ける。その変更には担当者を付ける。一つの答えに原因が複数あるなら枝分かれさせ、人のところで止めない。「エンジニアがミスをした」は、なぜそのミスが起こしやすかったのかを問う合図だ。
- **出典:** 大野耐一『トヨタ生産方式：脱規模の経営をめざして』(ダイヤモンド社, 1978 年)。英訳『Toyota Production System: Beyond Large-Scale Production』(Productivity Press, 1988) 第 2 章「Evolution of the Toyota Production System」の節「Repeating Why Five Times」。トヨタの問題解決の基本としての「なぜを五回繰り返す」の出典。 — [原典 ↗](https://www.routledge.com/Toyota-Production-System-Beyond-Large-Scale-Production/Ohno/p/book/9780915299140)
- **関連:** [スイスチーズモデル (Swiss Cheese Model)](./safety.md#スイスチーズモデル-swiss-cheese-model) · [通常事故理論 (Normal Accident Theory)](./safety.md#通常事故理論-normal-accident-theory) · [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) · [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line) · [XY問題 (XY Problem)](./cognition.md#xy問題-xy-problem) · [現地現物 (Genchi Genbutsu (Go and See))](./decision.md#現地現物-genchi-genbutsu-go-and-see)

## カオスエンジニアリング (Chaos Engineering)

`§ 84` · 運用 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/chaos-engineering/)

- **概念:** 一度も試されていない耐障害性は仮説にすぎない。予定を組もうと組むまいと、本番がいずれそれを試す。
- **心得:** 本番に壊される前に、自分で壊して確かめる
- **メカニズム:** フェイルオーバー、リトライ、冗長構成は、何かが壊れたときにしか動かない。だから障害と障害の間に劣化していく。設定がずれる、依存が増える、タイムアウトが変わる。そうした変化に、本物の障害が来るまで誰も気づかない。ステージングでは本番のトラフィックもデータも結合も再現できないので、そこでの試験から分かる、人が実際に使うシステムのことは期待するより少ない。定常状態についての仮説を立て、本番で意図的に障害を注入すれば、弱点は深夜3時ではなく、エンジニアが見ている平日の午後に表に出る。Netflix は AWS への移行初期に、インスタンスを無作為に落とす Chaos Monkey を作り、どのサービスにもインスタンスを一台失っても動き続けることを求めた。
- **対立概念:** **まず害をなさない** — 実際の顧客が頼っているシステムをわざと劣化させれば、その顧客の信頼を削ることになる。同じ知見の多くは、障害注入テスト、ゲームデイ、設計レビューでもっと安く得られる。もろいと分かっているシステムで実験しても分かっていたことを確かめるだけなので、まず直す。
- **判断の指針:** 依存先を一つ選び、それが落ちている間の定常状態がどうあるべきかを書き出す。そのうえで業務時間中に、中止スイッチと見張り役を用意して、本番でその依存先を取り除く。トラフィックのごく一部から始め、システムが持ちこたえてから範囲を広げる。落ちると見込んでいるサービスでは実験しない。
- **実例:** 2014年9月末、AWS は Xen の脆弱性を塞ぐため、EC2 のおよそ1割を急に再起動した。Netflix の本番 Cassandra ノード2,700台超のうち218台が再起動され、22台は戻らなかったが、その週末のダウンタイムはゼロだったと Netflix は報告した。チームはその1年前から Cassandra に Chaos Monkey を走らせていたことを理由に挙げた。それで故障ノードを見つけて置き換える自動化を作らざるをえなかったのだ。 [記録 ↗](https://www.infoq.com/news/2014/10/netflix-cassandra)
- **出典:** 『Principles of Chaos Engineering』(principlesofchaos.org, 2019 年 3 月最終更新)。定義、定常状態の仮説、本番での実験、影響範囲の最小化の出典。Netflix Technology Blog『5 Lessons We've Learned Using AWS』(2010) は Chaos Monkey を初めて紹介した記事。 — [原典 ↗](https://principlesofchaos.org/)
- **関連:** [マーフィーの法則 (Murphy's Law)](./safety.md#マーフィーの法則-murphys-law) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](./distributed-systems.md#分散コンピューティングの誤謬-fallacies-of-distributed-computing) · [フォールバックを避ける (Avoid Fallback)](./distributed-systems.md#フォールバックを避ける-avoid-fallback) · [殺虫剤のパラドックス (Pesticide Paradox)](./maintainability.md#殺虫剤のパラドックス-pesticide-paradox) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](./distributed-systems.md#ハイゼンバグ仮説-heisenbug-hypothesis) · [変更の初期故障 (Infant Mortality of Change)](#変更の初期故障-infant-mortality-of-change) · [プロトコルの硬直化 (Protocol Ossification)](./distributed-systems.md#プロトコルの硬直化-protocol-ossification)

## ドッグフーディング (Dogfooding)

`§ 124` · 運用 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/dogfooding/)

- **概念:** 製品を作っていても毎日は使っていない人は、日々使えば出てくる欠陥や使いにくさにぶつからない。だから先に見つけるのは顧客になる。
- **心得:** 自分のリリースで、顧客より先に痛い目を見る
- **メカニズム:** 1978年、Donald Knuth は最初の TeX を使い、『The Art of Computer Programming』第2巻を自分で組版した。「5月13日から6月22日までに約250ページを処理し、ログに69件を追加した。その69件のうち29件が『バグ』、40件が『改良』だった」。改良を思いつく割合は「6ページ打つごとにおよそ1件」で一定だった。その打ち込みは人に任せられなかったと彼は書く。「私は普通の利用者の役に自分を置かなければならなかった。新しいシステムを設計しているとき、そうした経験に代わるものはない」。実際に使えば、テストを書く人が思いつかなかった経路や組み合わせを通る。そして欠陥は、その日のうちに直せる人の目の前に出てくる。ただ、一人の使い方で見つかるものはやがて尽きる。Knuth は最後の200ページを「単調な作業にすぎず、TeX に関しては何のひらめきももたらさなかった」と書いた。ほかの人が使い始めると「新しい利用者は新しいバグを見つける」。彼らは「私が予想していたのとは違う種類の間違いをした」。Microsoft はこれを self-host と呼ぶ。「Windows を作る社員が最新の社内版を自分のマシンで動かし、Windows とともに暮らす」ことだ。「aggressive」な self-host は「各チームが自分たちのビルドを動かし、見つけた問題を追いかけるよう粘り強く押す」ことを指す。Paul Maritz が2025年にポッドキャストで語り、GeekWire が伝えたところでは、この言葉は1980年代の Microsoft で定着した。顧客のいない製品 LAN Manager を率いていた彼はチームにメールを送り、利用者がいないなら自分たちが利用者になるしかない、自分たちのドッグフードを食べるしかないと書いた。
- **対立概念:** **あなたは利用者ではない** — 製品を作る人は、使う人と経歴もメンタルモデルも目的も違うのがふつうだ。しかも人は、他人も自分と同じ選択をすると思い込みやすい（偽の合意効果。1977年に Ross、Greene、House が初めて定義した）。利用者がチームと似ていないなら、Budiu の答えは「同僚ではなく、本物の利用者で」テストすることだ。GitLab のハンドブックも、自分たちで使い、ドッグフーディングして顧客を理解するやり方は「ある程度までしか通用せず、私たちは間違うことがある」と戒めている（Raluca Budiu, NN/g, 2017年。GitLab Handbook「Product Principles」）。
- **判断の指針:** 明日のビルドはチーム自身のマシンで動かし、リリース候補は顧客に渡す前に、止まると困る社内のシステムに入れる。社内で使うワークロードは、互いに違うものを選ぶ。社内の利用者からの報告は、顧客からの報告と同じ基準でトリアージし、担当チームまでの経路を短くしておく。これをユーザーリサーチの代わりにはしない。利用者が技能、環境、目的の点で自分たちと違うなら、本物の利用者が使う様子も見る。社内の人は回避策を知っていて、ふつうでない設定で動かしているからだ。社内で使っても何も見つからなくなったら、使い込むのではなく、使う人の幅を広げる。
- **実例:** MongoDB は 8.0 を出す前に、自社の本番クラスタをリリース候補に上げた。CI システムのバックグラウンドジョブを支えるクラスタを上げると、次のプライマリに選ばれたノードが次々にクラッシュした。不正な TTL インデックスが二つの不備を抱えていたせいで、リリース候補はセグメンテーション違反に行き着く経路に入っていた。修正は次のリリース候補に入った。メインのクラスタでは、走査されるインデックスキーとドキュメントがおよそ5倍に跳ね上がったことが監視に出た。原因は新機能のインデックス刈り込みのバグで、8.0 では既知の問題として挙げられ、Atlas では無効にされた。 [記録 ↗](https://www.mongodb.com/company/blog/engineering/mongodb-8-0-eating-our-own-dog-food)
- **出典:** Donald E. Knuth『The Errors of TeX』(Software—Practice and Experience 19(7), 1989) の「Early typesetting experience」の節が第2巻を組んだときのログ、"one enhancement for every six pages typed"、"there is no substitute for such experience" の出典で、「Phases 2 and 3: Users」の節が単調な作業と "different kinds of mistakes" の出典。"New users find new bugs" は冒頭の段階の概観から。Microsoft「Windows 10 Quality approach for a complex ecosystem」(Windows Experience Blog, 2018年11月13日)。"self-host" の定義の出典。Knuth 自身は dogfooding という語を使っていない。本項は、彼のログをこの習慣の記録された例として引いている。言葉の由来は Todd Bishop「'Eat your own dog food': How Microsoft popularized one of the yuckiest terms in tech history」(GeekWire, 2025年7月28日) による。TiE Seattle のポッドキャスト『From Startup to Exit』での Maritz 本人の話を伝えたものだ。メールそのものは公開されていない。よく挙がる1988年という年は『Inside Out: Microsoft—In Our Own Words』(2000) によるもので、本項では確認できていない。対抗原理は Raluca Budiu「You Are Not the User: The False-Consensus Effect」(Nielsen Norman Group, 2017) から。同記事は Lee Ross, David Greene & Pamela House「The 'False Consensus Effect': An Egocentric Bias in Social Perception and Attribution Processes」(Journal of Experimental Social Psychology 13, 1977) を引いている。GitLab「Product Principles」(The GitLab Handbook) の「We are not our only customer」の項も対抗原理の出典。事例は Jonathan Brill「MongoDB 8.0: Eating Our Own Dog Food」(MongoDB のエンジニアリングブログ, 2025年3月) による。 — [原典 ↗](https://doi.org/10.1002/spe.4380190702)
- **関連:** [作った者が運用する (You Build It, You Run It)](#作った者が運用する-you-build-it-you-run-it) · [現地現物 (Genchi Genbutsu (Go and See))](./decision.md#現地現物-genchi-genbutsu-go-and-see) · [知識の呪い (Curse of Knowledge)](./cognition.md#知識の呪い-curse-of-knowledge) · [殺虫剤のパラドックス (Pesticide Paradox)](./maintainability.md#殺虫剤のパラドックス-pesticide-paradox)

## 変更の初期故障 (Infant Mortality of Change)

`§ 127` · 運用 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/infant-mortality-of-change/)

- **概念:** 複雑な機器の故障は、古くなるにつれてではなく、誰かが手を入れた直後（オーバーホール、部品の交換）に集まる。ソフトウェアでも、障害の大半は変更（デプロイ、設定のプッシュ）をきっかけに起きる。故障を防ぐための作業でさえ、しばらくはシステムを壊れやすくすることがある。
- **心得:** 触るたびに初期故障の時期に戻る。触るのは根拠があるときだけ
- **メカニズム:** 航空会社の整備は長く、「機械部品は摩耗するのだから、どんな装置の信頼性も運用年数に直接結びついている、という直感的な思い込み」の上にあった。だから「装置をオーバーホールする頻度が高いほど、故障から守られている」とされた。United Airlines が機体部品ごとに条件付き故障確率の曲線を描くと、曲線は六つの型に分かれた。初期故障の期間（「製造やオーバーホールの直後で、故障の確率が比較的高い期間」）と摩耗の期間の両方を持つのはバスタブ曲線（曲線 A）だけで、この型に当てはまったのは「品目のわずか4パーセント」だった。「分析した品目のおよそ89パーセントには摩耗の期間がなかった」。Nowlan と Heap によれば、複雑な品目の曲線にはたいてい初期故障があり、「取り付けた直後の故障の確率がかなり高いことも多い」。一方で、摩耗が始まる年齢は見つからない。だから支配的な故障モードがない限り、使用年数に上限を設けても複雑な品目の信頼性はほとんど上がらず、「多くの場合、定期オーバーホールは、ほかの点では安定したシステムに高い初期故障率を持ち込み、全体の故障率をかえって上げている」。従来のやり方で組んだ Douglas DC-8 の初期の整備計画では339品目が定期オーバーホールの対象だったが、新しい MSG-2 の手法で組んだ DC-10 では7品目だった。ソフトウェアの記録も同じ向きを指す。ただしこれは障害ごとのきっかけを数えたもので、変更直後の時間あたりの故障率ではない。Google の SRE 本は「SRE の経験では、障害のおよそ70%は稼働中のシステムへの変更が原因だ」と書く。2010年から2017年までの Google のポストモーテム数千件から見た障害のきっかけの上位二つは、バイナリのプッシュ（37%）と設定のプッシュ（31%）で、性能の劣化は5%、ハードウェアは2%だった。何か月も誰も触っていないサービスは、初期の故障の多くをすでに出し終えている。デプロイは、まだ本物のトラフィックに触れたことのないコードと設定を持ち込む。
- **対立概念:** **痛いならもっと頻繁にやる** — まれにしかしない変更は、大きくなり、手も慣れていない。Martin Fowler の「痛いなら、もっと頻繁にやれ」という言葉には三つの理由がある。こうした作業の多くは「やる量が増えるほどずっと難しくなる」こと、頻繁にやれば手応えが早く返ってくること、「頻繁にやるほど、私たちはうまくなる」ことだ。彼が挙げる作業にはリリースも入っている。触る理由ができるまで放っておいたシステムは、この法則が警告する変更を、より大きく、より慣れない形でため込むことになる（martinfowler.com, 2011年）。
- **判断の指針:** 安定したシステムへの変更（デプロイ、設定のプッシュ、ハードウェアの交換、保守のための再起動）の後の数時間を、いちばん危ない時期として扱う。段階的に出し、よく見張り、すぐ戻せるようにしておく。新しい部品や修理した部品は、全負荷をかける前に慣らし運転かカナリアを通す。航空会社の整備工場が、オーバーホールしたエンジンを翼に戻す前にテストセルで回すのと同じだ。安定した複雑なシステムを、暦だけを理由にオーバーホールしたり再起動したりしない。直すべき不具合、誰かが必要とする機能、測って見えた異常のような理由があるときに変える。依存ライブラリや OS のアップグレードのように、いずれ来る変更は例外だ。ため込まずに小さく頻繁に入れ、一つずつ見張りやすく、戻しやすくしておく。メモリをリークするプロセス、交換率が年々上がるディスク、疲労する部品のように、年数とともに劣化するのが測れているものは、予定を決めて退役させるか再起動する。
- **実例:** 2021年10月4日、Facebook のグローバルなバックボーンで定例の保守作業をしていたとき、バックボーンの容量がどれだけ使えるかを確かめるために出したコマンドが、意図せずバックボーンの接続をすべて落とし、世界中のデータセンターを切り離した。こうしたコマンドを止めるための監査ツールにはバグがあり、このコマンドを止められなかった。バックボーンが消えたため Facebook の DNS サーバは BGP の広告を取り下げ、インターネットのほかの部分からはサーバが見つからなくなった。ふだんの経路ではアクセスできず、エンジニアをデータセンターの現地に送り、問題を調べてシステムを再起動させるしかなかった。 [記録 ↗](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/)
- **出典:** F. Stanley Nowlan & Howard F. Heap『Reliability-Centered Maintenance』(United Airlines が米国防次官補室の委託で作成, 報告書 AD-A066579, 1978)。2.8節「Age-Reliability Characteristics」が六つの型、"just 4 percent of the items fell into this pattern (curve A)"、"scheduled overhaul actually increases the overall failure rate by introducing a high infant-mortality rate in an otherwise stable system." の出典。第1章と1.1節が従来の思い込みと DC-8、DC-10 の整備計画の出典で、5.3節がテストセルでの試運転の出典。項目名は本項がつけたもので、Nowlan と Heap の言い回しをもとにしている。Benjamin Treynor Sloss「Introduction」、Beyer, Jones, Petoff & Murphy 編『Site Reliability Engineering』(O'Reilly, 2016)。"SRE has found that roughly 70% of outages are due to changes in a live system." の出典。Beyer, Murphy, Rensin, Kawahara & Thorne 編『The Site Reliability Workbook』(O'Reilly, 2018) の付録 C「Results of Postmortem Analysis」。2010年から2017年までの障害のきっかけの上位の出典。Yennun Huang, Chandra Kintala, Nick Kolettis & N. Dudley Fulton『Software Rejuvenation: Analysis, Module and Applications』(25th International Symposium on Fault-Tolerant Computing, 1995)。ソフトウェアの若返りを "gracefully terminating an application and immediately restarting it at a clean internal state" とする定義の出典。ディスクで摩耗が早く始まるという知見は Bianca Schroeder & Garth A. Gibson『Disk failures in the real world: What does an MTTF of 1,000,000 hours mean to you?』(FAST, 2007) による。この二つは、年数とともに劣化するのが測れているものを予定を決めて退役させるか再起動するという指針の裏づけ。対抗原理は Martin Fowler「FrequencyReducesDifficulty」(martinfowler.com, 2011年7月28日) から。 — [原典 ↗](https://archive.org/details/DTIC_ADA066579)
- **関連:** [小さな変更 (Small Changes)](./maintainability.md#小さな変更-small-changes) · [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering) · [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](./maintainability.md#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) · [テストオラクル問題 (Test Oracle Problem)](./maintainability.md#テストオラクル問題-test-oracle-problem) · [バグ修正が持ち込むバグ (Bad Fix Injection)](./maintainability.md#バグ修正が持ち込むバグ-bad-fix-injection)
