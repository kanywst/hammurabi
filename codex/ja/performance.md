<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[目次に戻る](../../translations/ja.md) · [English](../en/performance.md)

# 性能

[意思決定](./decision.md) (16 条) · [認知](./cognition.md) (11 条) · [見積り](./estimation.md) (5 条) · [システム](./systems.md) (12 条) · [分散システム](./distributed-systems.md) (12 条) · [性能](./performance.md) (8 条) · [保守性](./maintainability.md) (22 条) · [安全工学](./safety.md) (6 条) · [セキュリティ](./security.md) (3 条) · [組織](./organization.md) (19 条) · [インセンティブ](./incentives.md) (6 条) · [ヒューマンインタフェース](./interaction.md) (4 条) · [運用](./operations.md) (9 条)

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `18` | [アムダールの法則 (Amdahl's Law)](#アムダールの法則-amdahls-law) | [性能](./performance.md) | ボトルネックが別の場所にあれば、一部を速くしても全体はほとんど速くならない。 |
| `34` | [早すぎる最適化 (Premature Optimization)](#早すぎる最適化-premature-optimization) | [性能](./performance.md) | 計測する前に最適化すると、ボトルネックでない箇所に工数を使ってしまう。 |
| `37` | [リトルの法則 (Little's Law)](#リトルの法則-littles-law) | [性能](./performance.md) | 安定した系では、系の中にある件数の平均は、到着率と平均滞在時間の積に等しい。 |
| `41` | [ヴィルトの法則 (Wirth's Law)](#ヴィルトの法則-wirths-law) | [性能](./performance.md) | ソフトウェアが遅くなる速さは、ハードウェアが速くなる速さを上回る。 |
| `51` | [グスタフソンの法則 (Gustafson's Law)](#グスタフソンの法則-gustafsons-law) | [性能](./performance.md) | 問題の規模が計算機とともに大きくなるなら、並列化の効果はほぼ比例して伸びる。 |
| `61` | [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) | [性能](./performance.md) | システムの処理量は、最も詰まっている一か所で決まる。 |
| `66` | [ムーアの法則 (Moore's Law)](#ムーアの法則-moores-law) | [性能](./performance.md) | 部品単価が最も安くなるチップのトランジスタ数は、約2年ごとに倍になる。 |
| `112` | [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) | [性能](./performance.md) | サーバの稼働率が 100% に近づくほど、仕事がその前で待つ時間は急に伸びる。到着と処理のばらつきは、その伸びをさらに大きくする。 |

## アムダールの法則 (Amdahl's Law)

`§ 18` · 性能 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/amdahls-law/)

- **概念:** ボトルネックが別の場所にあれば、一部を速くしても全体はほとんど速くならない。
- **心得:** 何かを速くする前に、ボトルネックを見つける
- **メカニズム:** 仕事のうち割合 s が並列化も高速化もできないなら、残りをどれだけ改善しても、全体は1/s倍より速くならない。逐次部分が5%なら、プロセッサを無限に足しても速くなるのは最大20倍だ。並列化できる部分に労力をかけても効果は次第に小さくなり、上限は逐次部分で決まる。
- **対立概念:** **グスタフソンの法則** — 問題の規模が計算機とともに大きくなるなら、逐次部分の割合は縮み、速度向上は伸び続ける。
- **判断の指針:** まずプロファイルを取る。時間はたいていコードのごく一部に集中していて、1%のコードが90%の時間を占めることも多い。最適化するのはその部分だけにして、残りは気にしなくてよい。
- **出典:** Gene Amdahl『Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities』(AFIPS, 1967)。 — [原典 ↗](https://doi.org/10.1145/1465482.1465560)
- **関連:** [グスタフソンの法則 (Gustafson's Law)](#グスタフソンの法則-gustafsons-law) · [早すぎる最適化 (Premature Optimization)](#早すぎる最適化-premature-optimization) · [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) · [銀の弾丸はない (No Silver Bullet)](./estimation.md#銀の弾丸はない-no-silver-bullet)

## 早すぎる最適化 (Premature Optimization)

`§ 34` · 性能 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/premature-optimization/)

- **概念:** 計測する前に最適化すると、ボトルネックでない箇所に工数を使ってしまう。
- **心得:** 測ってから直す。後で直せない設計だけは先に考える
- **メカニズム:** Knuth の原文は「小さな効率のことは、まあ 97% の場面では忘れるべきだ。早すぎる最適化は諸悪の根源である。とはいえ、決定的な 3% での機会は逃すべきではない」だ。時間がどこで使われているかの勘はたいてい外れるので、計測前の最適化はホットでないコードに工数を使うことになる。そのうえ複雑さが増え、ホットパスとコールドパスが絡み合って、本当に必要な最適化が後からやりにくくなる。
- **対立概念:** **性能は設計で決まる** — 性能の一部は初期の設計（データ配置、往復回数、同期か非同期か）で決まり、後からプロファイルしても直せない。そうした判断では、測れるものができる前から速さを考える。
- **判断の指針:** まず素直なコードを書く。最適化するのは、プロファイラでボトルネックだと確かめたホットパスだけにする。残り97%のクリティカルでないコードは単純なまま残す。次のメンテナーが日々触るのはそこだ。
- **実例:** GTA Online は長年、読み込みに何分もかかっていた。2021年、t0st と名乗るプレイヤーがプロファイルを取ると、時間のほとんどは平凡な2か所のコードで使われていた。10MB の JSON を読むパーサーが sscanf を、その中で strlen を何度も呼んでいたことと、6万3,000件の項目を1件ずつそれまでの全項目と比べる重複チェックだ。この2か所を直すだけで読み込みは約6分から1分50秒に縮み、Rockstar も2021年3月に修正を出した。 [記録 ↗](https://nee.lv/2021/02/28/How-I-cut-GTA-Online-loading-times-by-70/)
- **出典:** Donald E. Knuth『Structured Programming with go to Statements』(Computing Surveys, 1974)。Jon Bentley『Programming Pearls』の回「Bumper-Sticker Computer Science」(CACM 28(9), 1985年9月) は、Michael Jackson の最適化の規則を引いている。第一の規則は「するな (Don't do it.)」、第二の規則は熟練者向けで「まだするな (Don't do it yet.)」。計測で決定的な 3% が分かれば最適化してよいとする Knuth より、ずっと率直な規則だ。 — [原典 ↗](https://doi.org/10.1145/356635.356640)
- **関連:** [アムダールの法則 (Amdahl's Law)](#アムダールの法則-amdahls-law) · [パレートの法則 (Pareto Principle)](./decision.md#パレートの法則-pareto-principle)

## リトルの法則 (Little's Law)

`§ 37` · 性能 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/littles-law/)

- **概念:** 安定した系では、系の中にある件数の平均は、到着率と平均滞在時間の積に等しい。
- **心得:** 早く終わらせたければ、始める数を減らす
- **メカニズム:** 安定したシステムでは、系内の平均件数 (L) は平均到着率 (λ) と平均滞在時間 (W) の積に等しく、**L = λW** となる。到着の分布やサービス規律に関係なく成り立つ。
- **対立概念:** **稼働率** — 仕掛りを削りすぎると到着の合間にサーバが遊び、スループットが落ちる。断った仕事も、どこかで誰かがやらなければならない。
- **判断の指針:** 容量を増やさずに滞在時間を縮めたいなら、始める仕事を減らす。仕掛りに上限を設け、上限を超えた分は捨てるか断るか後回しにする。そうすれば超過分は行列で長く待たされず、すぐに断られる。捨てずに上限だけ設けても、行列は測っていない場所に移るだけだ。
- **実例:** Netflix は以前、サービスごとの同時実行数の上限を手間のかかる性能試験で決めて固定していた。だがオートスケールする環境ではその値がすぐ古くなり、サービスは余分な負荷を捨てられずに落ちることがあった。そこでオープンソースの concurrency-limits ライブラリでは、リトルの法則（上限 = 平均 RPS × 平均レイテンシ）から上限を求め、計測したレイテンシをもとに実行中に調整するようにした。 [記録 ↗](https://github.com/Netflix/concurrency-limits)
- **出典:** John D. C. Little『A Proof for the Queuing Formula L = λW』(Operations Research, 1961)。 — [原典 ↗](https://doi.org/10.1287/opre.9.3.383)
- **関連:** [スケールの裾野 (The Tail at Scale)](./distributed-systems.md#スケールの裾野-the-tail-at-scale) · [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) · [小さな変更 (Small Changes)](./maintainability.md#小さな変更-small-changes) · [遅延コスト (Cost of Delay)](./decision.md#遅延コスト-cost-of-delay) · [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) · [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](./organization.md#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/littles-law-ja-dark.svg">
  <img alt="到着率 λ、系内の item 数 L、滞在時間 W を持つ待ち行列" src="../../assets/diagrams/littles-law-ja-light.svg">
</picture>

L = λW は3つの量を縛り合う。ひとつを動かせば必ず別のものが動く。到着率を決めるのは利用者であってこちらではない。残る、実際に握れているレバーはひとつ——仕掛りに上限を掛ければ、レイテンシは算術として落ちる。速いサーバは要らない。

## ヴィルトの法則 (Wirth's Law)

`§ 41` · 性能 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/wirths-law/)

- **概念:** ソフトウェアが遅くなる速さは、ハードウェアが速くなる速さを上回る。
- **心得:** ハードの進歩は、使い切らずに守る予算と考える
- **メカニズム:** 「ソフトウェアは、ハードウェアが速くなるよりも速く遅くなっている。」ハードウェアが速くなるたびに、その分は抽象層や機能の追加と不注意に吸収され、利用者が体感する速度は変わらないか、むしろ悪くなる。
- **対立概念:** **機械の時間より人の時間** — ハードウェアは安く、エンジニアは高い。「肥大」の多くは、機能を数か月ではなく数週間で出すための抽象化だ。
- **判断の指針:** マシンが速くなって得た余裕は、使ってよい分ではなく守るべき予算として扱う。性能予算を決め、リリースがそれより遅くなったらビルドを失敗させる。
- **出典:** Niklaus Wirth『A Plea for Lean Software』(IEEE Computer, 1995 年 2 月)。Wirth 自身は同僚 Martin Reiser の言葉として「Reiser の法則」の名で引いている。「Wirth の法則」という呼び名は後から付いた。 — [原典 ↗](https://doi.org/10.1109/2.348001)
- **関連:** [ジェヴォンズのパラドックス (Jevons Paradox)](./incentives.md#ジェヴォンズのパラドックス-jevons-paradox) · [ムーアの法則 (Moore's Law)](#ムーアの法則-moores-law)

## グスタフソンの法則 (Gustafson's Law)

`§ 51` · 性能 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/gustafsons-law/)

- **概念:** 問題の規模が計算機とともに大きくなるなら、並列化の効果はほぼ比例して伸びる。
- **心得:** マシンと一緒に問題も大きくなるかを問う
- **メカニズム:** 使える時間を固定すると、大きな計算機ではそれに比例して大きな問題を解ける。そのため規模が大きくなるほど逐次部分の割合は小さくなり、速度向上はほぼ線形に伸びる。作業量を固定して考えるアムダールの悲観的な見方に対する、楽観的な側の見方だ。
- **対立概念:** **アムダールの法則** — 作業量の大きさが固定なら、やはり逐次部分が速度向上の上限を決める。
- **判断の指針:** コアの追加を求める前に、問題の規模がハードウェアに合わせて大きくなるかを確かめる。作業量が固定ならアムダールで考え、規模とともに増えるならグスタフソンで考える。
- **実例:** 2023年の論文で、AMD の技術者たちはスーパーコンピュータ Frontier 向けの Linpack 実装 rocHPL を、Frontier の先行利用システム Crusher の1から128ノードで動かした。ノード数を増やすたびに、問題サイズ N を固定せず、GPU のメモリをまた埋めるところまで大きくした。性能は1ノードの153 TFLOPS から128ノードの17.75 PFLOPS まで伸び、弱スケーリング効率は90%を超えた。 [記録 ↗](https://arxiv.org/abs/2304.10397)
- **出典:** John L. Gustafson『Reevaluating Amdahl's Law』(Communications of the ACM, 1988)。 — [原典 ↗](https://doi.org/10.1145/42411.42415)
- **関連:** [アムダールの法則 (Amdahl's Law)](#アムダールの法則-amdahls-law) · [ムーアの法則 (Moore's Law)](#ムーアの法則-moores-law)

## 制約理論 (Theory of Constraints)

`§ 61` · 性能 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/theory-of-constraints/)

- **概念:** システムの処理量は、最も詰まっている一か所で決まる。
- **心得:** 改善はボトルネックに集める。ほかはそれを待っているだけだ
- **メカニズム:** 鎖には必ずいちばん弱い環が一つある。それ以外のどこを改善しても、その場所の効率は上がるが、全体のスループットは変わらない。むしろ悪化することが多い。速くなった上流工程が、本当のボトルネックの前に仕掛品をさらに積み上げるからだ。
- **対立概念:** **制約は移動する** — 一つを緩めれば別のものが制約になる。昨日のボトルネックに合わせて恒久的に最適化した工程は、新しい制約の前で立ち往生する。
- **判断の指針:** 制約を特定し、能力を買い足す前にまずそれを目一杯使い切り、他の全工程をそれに従わせる。そのあと測り直す。今の改善で、別の場所に新しいボトルネックができているからだ。
- **実例:** 2001年、ジョージア州オールバニの海兵隊整備センターは、月10台の需要に対して大型輸送車両 MK-48 を月5台しか整備できず、ほぼすべての工程がボトルネックだと思われていた。制約理論による分析では、物理的な能力は十分にあり、本当の制約は資源の状況に関係なく作業を投入するプッシュ型の計画方針だった。プル型の計画に切り替えると、MK-48 の修理リードタイムは平均167日から58日に縮んだ。 [記録 ↗](https://www.dbrmfg.co.nz/Critical%20Chain%20in%20Marine%20Corps%20Depot.pdf)
- **出典:** Eliyahu M. Goldratt & Jeff Cox『The Goal: A Process of Ongoing Improvement』(North River Press, 1984)。 — [原典 ↗](https://en.wikipedia.org/wiki/Theory_of_constraints)
- **関連:** [アムダールの法則 (Amdahl's Law)](#アムダールの法則-amdahls-law) · [リトルの法則 (Little's Law)](#リトルの法則-littles-law) · [遅延コスト (Cost of Delay)](./decision.md#遅延コスト-cost-of-delay) · [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula)

## ムーアの法則 (Moore's Law)

`§ 66` · 性能 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/moores-law/)

- **概念:** 部品単価が最も安くなるチップのトランジスタ数は、約2年ごとに倍になる。
- **心得:** 来年のハードが設計を救ってくれると当てにしない
- **メカニズム:** ムーアの観察は物理ではなく経済の話だった。部品あたりのコストが最小になる集積度が、およそ2年で倍になるというものだ。これは半世紀にわたって成り立ち、「いずれハードウェアが何とかしてくれる」と見込んだあらゆる計画を暗黙のうちに支えてきた。だが2005年頃にデナードスケーリングが終わってから、シングルスレッド性能はこの曲線に乗らなくなった。
- **対立概念:** **ヴィルトの法則** — 得られた余力は貯めておかれずに使い切られる。しかもクロック速度は、トランジスタ数よりずっと早く頭打ちになった。
- **判断の指針:** 設計の問題をハードウェアが救ってくれる前提で予算を組まない。ワークロードがシングルスレッドでレイテンシ律速なら、来年のマシンでも解決しない。並列化するか、処理の量を減らすしかない。
- **出典:** Gordon E. Moore『Cramming More Components onto Integrated Circuits』(Electronics, 1965 年 4 月 19 日、IEEE Solid-State Circuits Society Newsletter 2006 年の再録が本項のリンク先) は毎年の倍増を予測した。2 年ごとへの修正は『Progress in Digital Integrated Electronics』(IEDM, 1975)。 — [原典 ↗](https://doi.org/10.1109/N-SSC.2006.4785860)
- **関連:** [ヴィルトの法則 (Wirth's Law)](#ヴィルトの法則-wirths-law) · [グスタフソンの法則 (Gustafson's Law)](#グスタフソンの法則-gustafsons-law) · [苦い教訓 (The Bitter Lesson)](./systems.md#苦い教訓-the-bitter-lesson) · [輪廻の輪 (Wheel of Reincarnation)](./systems.md#輪廻の輪-wheel-of-reincarnation)

## キングマンの公式 (Kingman's Formula)

`§ 112` · 性能 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/kingmans-formula/)

- **概念:** サーバの稼働率が 100% に近づくほど、仕事がその前で待つ時間は急に伸びる。到着と処理のばらつきは、その伸びをさらに大きくする。
- **心得:** 誰かが答えを待つところには、余裕を残す
- **メカニズム:** 単一サーバの待ち行列 (G/G/1) の平均待ち時間について、Kingman の近似式は **E(Wq) ≈ (ρ/(1−ρ)) · ((ca² + cs²)/2) · τ** となる。ρ は稼働率、ca と cs は到着間隔と処理時間の変動係数、τ は平均処理時間だ。三つの因子の頭文字から VUT 式とも呼ばれる。効いてくるのは稼働率の項で、ρ/(1−ρ) は 80% で 4、90% で 9、95% で 19 になる。ほかが同じなら、90% から 95% に上げるだけで待ち時間はほぼ倍になる。この倍率も式そのものも、サーバが一台の場合の話だ。複数のサーバが一つの待ち行列を分け合うなら、もっと高い稼働率まで待ちは短いままで、そこから伸び始める。ばらつきの項は掛け算で効くので、到着の偏りや仕事の大きさの不揃いは、どの負荷でも待ちを長くする。この近似はおおむね正確で、飽和に近い系ほどよく合う。リトルの法則は L = λW を言うだけで、W がなぜ伸びるかは言わない。キングマンの公式はその伸びがどこから来るかを示す。同じ計算はおそらく人にも当てはまり、予定が埋まりきったチームでは新しい依頼がどれも待たされがちになる。これはモデルからの推論で、Kingman が測ったものではない。
- **対立概念:** **余裕にも金がかかる** — 余らせた容量は、使われなくても費用がかかる。だから予算を持つ側は稼働率を上げようとし、それが正しいことも多い。Google の SRE 本は "Efficient use of resources is important any time a service cares about money." と書き、容量の確保がサービスの総費用を大きく左右すると見ている。答えが遅くなっても損が小さいところでは、詰めて回して浮いたお金をもっと大事な仕事に回せる。
- **判断の指針:** レイテンシが問題になるもの（サービス、共有のビルドランナー、オンコール担当）には、飽和より下に稼働率の上限を決める。サーバが一台、担当が一人ならかなり下に置き、代わりの利く担当が何人もいるプールなら、もっと満杯に近づけて回してよい。上限を超えたら容量を足すか負荷を捨てる。レイテンシが跳ねてからでは遅い。ばらつきも減らす。仕事を小さく揃えれば、同じ負荷でも待ちは短くなる。上限は、答えが遅くなる損と遊ばせる容量の費用を比べて決め、待ちの安いところでは上げる。
- **実例:** 2026年2月、DNSimple は権威 DNS サーバ erldns のバージョン10を紹介した。スケジューラの稼働率が 90% を超えると、サーバは仕事を受け付ける速さを落とす。記事はなぜ 100% を目指さないのかと問い、キングマンの公式で答えている。待ち行列のレイテンシは稼働率に対して双曲線的に伸びるので、上限を 90% に置くのはレイテンシの崖から距離を取るための意図的なトレードオフだという。 [記録 ↗](https://blog.dnsimple.com/2026/02/erldns-v10-release/)
- **出典:** J. F. C. Kingman『The single server queue in heavy traffic』(Mathematical Proceedings of the Cambridge Philosophical Society, 1961)。単一サーバの待ち行列の平均待ち時間について、重負荷での近似を示した出典。Beyer, Jones, Petoff & Murphy 編『Site Reliability Engineering』(O'Reilly, 2016) の Introduction の「Efficiency and Performance」。カウンターの、資源を効率よく使えという圧力の出典。 — [原典 ↗](https://doi.org/10.1017/S0305004100036094)
- **関連:** [リトルの法則 (Little's Law)](#リトルの法則-littles-law) · [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) · [スケールの裾野 (The Tail at Scale)](./distributed-systems.md#スケールの裾野-the-tail-at-scale) · [パーキンソンの法則 (Parkinson's Law)](./organization.md#パーキンソンの法則-parkinsons-law) · [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](./organization.md#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule) · [周期メッセージの同期 (Synchronization of Periodic Messages)](./distributed-systems.md#周期メッセージの同期-synchronization-of-periodic-messages) · [メタステーブル障害 (Metastable Failures)](./distributed-systems.md#メタステーブル障害-metastable-failures)
