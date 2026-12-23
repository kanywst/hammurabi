<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[目次に戻る](../../translations/ja.md) · [English](../en/distributed-systems.md)

# 分散システム

[意思決定](./decision.md) (17 条) · [認知](./cognition.md) (11 条) · [見積り](./estimation.md) (5 条) · [システム](./systems.md) (12 条) · [分散システム](./distributed-systems.md) (13 条) · [性能](./performance.md) (8 条) · [保守性](./maintainability.md) (22 条) · [安全工学](./safety.md) (6 条) · [セキュリティ](./security.md) (3 条) · [組織](./organization.md) (20 条) · [インセンティブ](./incentives.md) (6 条) · [ヒューマンインタフェース](./interaction.md) (4 条) · [運用](./operations.md) (9 条)

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `11` | [ポステルの法則 (Postel's Law)](#ポステルの法則-postels-law) | [分散システム](./distributed-systems.md) | 相手が仕様どおりに動く前提のシステムは、最初の逸脱にもろくなりがちだ。 |
| `36` | [CAP定理 (CAP Theorem)](#cap定理-cap-theorem) | [分散システム](./distributed-systems.md) | ネットワーク分断が起きたら、データストアは一貫性か可用性のどちらかを捨てる。 |
| `38` | [二人の将軍問題 (Two Generals Problem)](#二人の将軍問題-two-generals-problem) | [分散システム](./distributed-systems.md) | 信頼できない通信路では、二者は合意できたと確信できない。 |
| `47` | [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing) | [分散システム](./distributed-systems.md) | ネットワーク越しのコードは、本番では成り立たない8つの前提を暗に置いている。 |
| `52` | [スケールの裾野 (The Tail at Scale)](#スケールの裾野-the-tail-at-scale) | [分散システム](./distributed-systems.md) | 一つのリクエストが多数のサーバに分かれると、最も遅いサーバが応答時間を決める。 |
| `78` | [静的安定性 (Static Stability)](#静的安定性-static-stability) | [分散システム](./distributed-systems.md) | 障害を乗り切るのに新しい動作が必要なシステムは、状況がいちばん悪いときにその動作が成功することに頼っている。 |
| `79` | [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) | [分散システム](./distributed-systems.md) | フォールバック経路は何かがすでに失敗したあとでしか動かない。だから、システムでいちばん試されていないコードが最悪の条件で動く。 |
| `80` | [一定の作業量 (Constant Work)](#一定の作業量-constant-work) | [分散システム](./distributed-systems.md) | 変更や障害の数に応じて仕事が増えるシステムは、余力がいちばん少ないときにいちばん多くの仕事をする。 |
| `117` | [エンドツーエンド原理 (End-to-End Arguments)](#エンドツーエンド原理-end-to-end-arguments) | [分散システム](./distributed-systems.md) | 端点でしか完全に正しく作れない機能は、どのみち端点で作ることになる。下の層に作り込んでも、ほとんどはコストが増えるだけだ。 |
| `121` | [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) | [分散システム](./distributed-systems.md) | テストを経て本番でしばらく動いたソフトウェアが落ちるのは、Jim Gray の推測では、ほとんどがタイミングや負荷、ハードウェアのまれな状態のせいだ。だから状態をきれいにしてやり直せば、通ることが多い。毎回同じように落ちるバグは、冗長化しても隠せない。 |
| `122` | [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages) | [分散システム](./distributed-systems.md) | 別々のマシンで動く周期的な仕事（タイマー、ポーリング、経路更新、再試行、定時ジョブ）は、放っておいてもばらけたままではいない。弱い結びつきと共通のきっかけが足並みをそろえさせ、なめらかな負荷が突然とがった負荷に変わる。 |
| `133` | [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures) | [分散システム](./distributed-systems.md) | 公称の容量より下で効率よく回しているシステムでも、短いきっかけで過負荷に押し込まれることがある。そうなると、システム自身の再試行、キャッシュミス、フェイルオーバーが、きっかけが消えたあとも過負荷を続けさせる。負荷を捨てる、再試行を止める、再起動するといった強い手を誰かが打つまで抜け出せない。 |
| `135` | [プロトコルの硬直化 (Protocol Ossification)](#プロトコルの硬直化-protocol-ossification) | [分散システム](./distributed-systems.md) | 変えられるように設計したのに一度も変わらないプロトコルの部分は、固定値のつもりで実装される。そして、初めて必要になったときに動かないことが多い。 |

## ポステルの法則 (Postel's Law)

`§ 11` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/postels-law/)

- **概念:** 相手が仕様どおりに動く前提のシステムは、最初の逸脱にもろくなりがちだ。
- **心得:** 送るものは厳密に、受け入れる逸脱は明示して
- **メカニズム:** 仕様は不完全で、実装は別々の人が別々の時期に書く。少しでも外れた入力を拒む受信側は、仕様を違うふうに読んだ最初の相手に対して動かなくなる。仕様に厳密に沿った部分だけを送る送信側は、受信側が解釈で食い違う余地をいちばん小さくする。Postel のこの非対称な原則は、仕様が固まる前の初期インターネットで、実装同士の相互運用を助けた。
- **対立概念:** **堅牢なプロトコルの維持（RFC 9413）** — 不正な入力を許すと、壊れた送信側がそのまま出荷される。受信側はみな同じ寛容さを真似るしかなくなり、事実上のプロトコルが仕様から離れていく。IAB は現在、寛容さが恒久化しないよう仕様を保守し続けることを設計者に求めており、不正な入力を無視するのはほぼ常に誤った対処だとしている。
- **判断の指針:** 送るものは仕様どおりにする。受け取る側の小さな逸脱は、文書化してログに残すときに限って境界で受け入れ、受け入れをやめる期日を決めておく。
- **実例:** 堅牢性原則を見直すために2023年に Martin Thomson と David Schinazi が書いた RFC 9413は、広く使われていた一部の TLS サーバーが、空の拡張で終わる ClientHello を受け取ると接続を切っていた例を挙げている。TLS では拡張をどの順序で並べてもよいことになっている。仕様どおりに動くクライアントはこうしたサーバーとつながらず、その並び順を避けて回避するしかなかった。 [記録 ↗](https://www.rfc-editor.org/rfc/rfc9413.html)
- **出典:** Jon Postel『RFC 761』(DoD Standard TCP, 1980 年 1 月) §2.10。"be conservative in what you do, be liberal in what you accept from others" の出典。同じ趣旨は『RFC 760』(IP) §3.2 に別の言い回しで、『RFC 793』(1981) に同文で再掲される。 — [原典 ↗](https://www.rfc-editor.org/rfc/rfc761)
- **関連:** [ハイラムの法則 (Hyrum's Law)](./systems.md#ハイラムの法則-hyrums-law) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing) · [プロトコルの硬直化 (Protocol Ossification)](#プロトコルの硬直化-protocol-ossification)

## CAP定理 (CAP Theorem)

`§ 36` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/cap-theorem/)

- **概念:** ネットワーク分断が起きたら、データストアは一貫性か可用性のどちらかを捨てる。
- **心得:** 分断が来る前に、何を諦めるか決めておく
- **メカニズム:** ネットワーク越しに使うデータストアは、**一貫性 (C)**・**可用性 (A)**・**分断耐性 (P)** を同時には保証できない。現実にはネットワーク分断を避けられないので、実際に選ぶのは*分断が起きたときに*一貫性と可用性のどちらを取るかだ。
- **対立概念:** **PACELC / 調整可能な一貫性** — 分断はまれだ。毎日払っているのは、レイテンシと一貫性のトレードオフのほうだ（Abadi, 2012）。CAP の言葉だけで議論した設計は、平常時を考えていない。
- **判断の指針:** 障害が起きる*前*に、操作ごとに一貫性と可用性のどちらを優先するかを決めておく。分断はいずれ起きる。問題は、そのときシステムがどう動くかだけだ。
- **実例:** 2018年10月21日、GitHub の東海岸のネットワーク拠点と東海岸のメインのデータセンターの間で通信が43秒途切れ、MySQL のフェイルオーバーの仕組みが西海岸のデータベースを昇格させた。その結果、両方のサイトに相手にない書き込みが残った。GitHub はサイトを完全に動かし続けるよりデータの一貫性を守ることを選び、Webhook と Pages のビルドを止め、データを突き合わせる間、24時間11分にわたって機能を落として運用した。ポストモーテムには、長い機能低下はユーザーのデータの一貫性を守るためなら払う価値があったと書かれている。 [記録 ↗](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/)
- **出典:** Eric Brewer『Towards Robust Distributed Systems』(PODC 基調講演, 2000)。Seth Gilbert & Nancy Lynch が証明した (SIGACT News, 2002)。 — [原典 ↗](https://doi.org/10.1145/564585.564601)
- **関連:** [二人の将軍問題 (Two Generals Problem)](#二人の将軍問題-two-generals-problem) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/cap-theorem-ja-dark.svg">
  <img alt="CAP の三角形。分断耐性は選択肢ではなく、実際の選択は残る一辺の上にある" src="../../assets/diagrams/cap-theorem-ja-light.svg">
</picture>

この三角形はよく「3つから2つを選ぶ」と描かれるが、それは誤解を招く。分断を断る権利はこちらにはなく、ネットワークが勝手に断ってくる。P は選択ではなく世界の事実である。実際に選べるのは底辺の上の一点だけで、しかもそれを選ぶのは分断の最中ではなく、その前だ。

## 二人の将軍問題 (Two Generals Problem)

`§ 38` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/two-generals-problem/)

- **概念:** 信頼できない通信路では、二者は合意できたと確信できない。
- **心得:** 送ったことは届いたことではない。再送を前提に作る
- **メカニズム:** 信頼できない通信路でやりとりする二者は、合意できたと決して*確信*できない。どのメッセージにも確認応答が要り、その応答にも確認応答が要り、これが永遠に続く。何往復しても共有知識には届かない。
- **対立概念:** **十分な確からしさ** — 確実さは得られないが、必要になることもまれだ。TCP も決済もあらゆる RPC も、高い確率と後から突き合わせる手段で動いている。証明を待っていたら何もできない。
- **判断の指針:** 「送ったから届いた」とは決して考えない。ネットワークをまたぐ操作はすべて安全に再試行できるようにべき等にし、一往復の結果を信じるのではなく状態を突き合わせる。
- **実例:** Stripe が2017年に書いた API の冪等性についての記事は、クライアントには判断のつかない状況から始まる。サーバー側では呼び出しが成功していても、応答が届く前に接続が切れれば、クライアントには課金が済んだかどうか分からない。Stripe は確実さを得ようとするのをやめ、クライアントにリクエストごとの冪等キーを送らせる。同じキーで再送すれば、二重に課金せず保存済みの結果を返す。 [記録 ↗](https://stripe.com/blog/idempotency)
- **出典:** E. A. Akkoyunlu, K. Ekanadham & R. V. Huber『Some Constraints and Tradeoffs in the Design of Network Communications』(SOSP, 1975)。この問題を初めて述べた論文。「二人の将軍問題」と名付け、データベースの問題として定式化したのは Jim Gray『Notes on Data Base Operating Systems』(1978)。 — [原典 ↗](https://doi.org/10.1145/800213.806523)
- **関連:** [CAP定理 (CAP Theorem)](#cap定理-cap-theorem) · [エンドツーエンド原理 (End-to-End Arguments)](#エンドツーエンド原理-end-to-end-arguments)

## 分散コンピューティングの誤謬 (Fallacies of Distributed Computing)

`§ 47` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/fallacies-of-distributed-computing/)

- **概念:** ネットワーク越しのコードは、本番では成り立たない8つの前提を暗に置いている。
- **心得:** ネットワークは落ちるし遅いしタダではない、と思って書く
- **メカニズム:** 分散システムに慣れていない人は、ネットワークは信頼できる、遅延はゼロ、帯域は無限、通信は安全、構成は変わらない、管理者は一人、転送コストはゼロ、ネットワークは均質だ、と無意識に仮定する。この8つの仮定はどれも本番で崩れうるし、崩れればそれを前提にしたコードも一緒に壊れる。
- **対立概念:** **分散させない** — Fowler の分散オブジェクト設計の第一法則。8つの誤謬を乗り切る一番安い方法は、そもそも呼び出しをリモートにしないことだ。
- **判断の指針:** プロセス間呼び出しを出す前に、8つの仮定のどれに頼っているかを書き出し、それぞれにタイムアウト、リトライ、失敗時の処理を明示的に用意する。
- **出典:** L. Peter Deutsch が 1994 年に Sun Microsystems で 7 つにまとめた。そこには Bill Joy と Lyon (出典では Dave Lyon、Tom Lyon とされることも多い) が同社ですでに挙げていた「Fallacies of Networked Computing」の 4 つが含まれる。8 つ目は 1997 年頃に James Gosling が加えた。Ingrid Van Den Hoogen『Deutsch's Fallacies, 10 Years After』(Java Developer's Journal, 2004) が経緯の出典。解説の定番は Arnon Rotem-Gal-Oz『Fallacies of Distributed Computing Explained』(2006)。 — [原典 ↗](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing)
- **関連:** [ポステルの法則 (Postel's Law)](#ポステルの法則-postels-law) · [マーフィーの法則 (Murphy's Law)](./safety.md#マーフィーの法則-murphys-law) · [CAP定理 (CAP Theorem)](#cap定理-cap-theorem) · [静的安定性 (Static Stability)](#静的安定性-static-stability) · [カオスエンジニアリング (Chaos Engineering)](./operations.md#カオスエンジニアリング-chaos-engineering) · [エンドツーエンド原理 (End-to-End Arguments)](#エンドツーエンド原理-end-to-end-arguments)

## スケールの裾野 (The Tail at Scale)

`§ 52` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/tail-at-scale/)

- **概念:** 一つのリクエストが多数のサーバに分かれると、最も遅いサーバが応答時間を決める。
- **心得:** ファンアウトでは、平均でなく遅い裾を見る
- **メカニズム:** 多数の部品に処理を広げるサービスでは、ノードごとにはまれな遅延（GC の停止、競合、故障しかけのディスク）が、ほぼすべてのリクエストでどこかのノードに当たる。そのため中央値が健全に見えても、テールレイテンシ（p99、p99.9）が利用者の体感を左右する。
- **対立概念:** **冗長化には代償がある** — ヘッジドリクエストや連動リクエストは負荷を増やす。利用者の体感を決めるのが中央値なら、テールを追いかけない。
- **判断の指針:** SLO は平均ではなく p99／p99.9 に設定する。すべてのノードを同じように速くしようとするのではなく、ヘッジドリクエストやマイクロパーティショニングのようなテール対策を入れる。
- **実例:** 2021年8月、Grafana のトレーシング基盤 Tempo 1.1 はヘッジドリクエストを加えた。オブジェクトストレージへの読み出しが設定したしきい値より長くかかると、もう一度リクエストを送り、先に返ってきた方を使う。しきい値をバックエンドの p99 にすれば、再送されるのは最も遅い1%のリクエストだけになる。Grafana によると、p99 は約4.5秒から2.5秒に下がり、45%改善した。 [記録 ↗](https://grafana.com/blog/2021/08/27/grafana-tempo-1.1-released-new-hedged-requests-reduce-latency-by-45/)
- **出典:** Jeffrey Dean & Luiz André Barroso『The Tail at Scale』(Communications of the ACM, 2013)。 — [原典 ↗](https://doi.org/10.1145/2408776.2408794)
- **関連:** [リトルの法則 (Little's Law)](./performance.md#リトルの法則-littles-law) · [エラーバジェット (Error Budget)](./operations.md#エラーバジェット-error-budget) · [キングマンの公式 (Kingman's Formula)](./performance.md#キングマンの公式-kingmans-formula) · [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/diagrams/tail-at-scale-ja-dark.svg">
  <img alt="1リクエストが100枚の葉に扇状展開したとき、少なくとも1枚が遅い確率" src="../../assets/diagrams/tail-at-scale-ja-light.svg">
</picture>

100回に1回だけ遅い葉は、単体では見えない。それを100枚に扇状展開すると、同じ葉レベルの p99 が利用者の体感の中央値になる——63%のリクエストが遅れた1枚を待つ。スケールにおける裾野レイテンシは、ノード単体の性質ではなく、扇状展開の算術的な帰結である。

## 静的安定性 (Static Stability)

`§ 78` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/static-stability/)

- **概念:** 障害を乗り切るのに新しい動作が必要なシステムは、状況がいちばん悪いときにその動作が成功することに頼っている。
- **心得:** 障害の最中に何かをしないと助からない作りにしない
- **メカニズム:** 障害からの復旧には、普段はしない操作がつきものだ。代わりのインスタンスを起動する、コントロールプレーンを呼ぶ、経路を切り替える、などだ。コントロールプレーンはデータプレーンより可動部が多く、そのぶん劣化しやすい。つまり復旧は、いちばん必要なときに、システムの弱いほうに頼ることになる。静的に安定した設計では、依存先が劣化しても動き続ける。必要な容量と状態が前もってそろっているからだ。Amazon はステートレスなサービスを3つのアベイラビリティーゾーンで50%の余剰を持たせて動かしており、1つを失っても残りの2つが何も起動せずに負荷を引き受けられる。
- **対立概念:** **遊休容量のコスト** — まれにしか起きない障害のための容量にも、毎日お金がかかる。復旧が遅くても許される場所では、需要に合わせて伸縮させるほうが安い。リージョン単位ではなくゾーン単位でサービスを作ると複雑さが増すことは、出典自身も認めている。
- **判断の指針:** ゾーンや依存先を一つ失ったとき、サービスが復旧のために何をしなければならないかを書き出す。コントロールプレーンを呼ぶ手順や何かを起動する手順ごとに、代わりに前もって用意しておけないかを判断する。たとえば全ゾーンに予備の容量を置く、最後に正常だった設定を手元にキャッシュする、コントロールプレーンが落ちても配信を続ける、といった形だ。これは失敗が許されない経路に限り、それ以外は需要に応じて伸縮させる。
- **実例:** 2021年12月7日、AWS の us-east-1 で内部ネットワークの障害が起き、インスタンスを起動したり一覧したりする EC2 の API が数時間使えなくなった。新規起動が戻ったのは太平洋標準時の14時40分だった。AWS のまとめには「稼働中の EC2 インスタンスはこの事象の影響を受けなかった」とある。データプレーンは止まったコントロールプレーンを必要としないので、すでに動いていたものは動き続け、回復に新しい容量の起動を必要とするものだけが止まった。 [記録 ↗](https://aws.amazon.com/message/12721/)
- **出典:** Becky Weiss & Mike Furr『Static stability using Availability Zones』(Amazon Builders' Library, 2019)。"In a statically stable design, the overall system keeps working even when a dependency becomes impaired" という定義、EC2 のコントロールプレーンとデータプレーンの区別、3 ゾーンでの 50% の余剰の出典。 — [原典 ↗](https://builder.aws.com/content/3K9SiqiJ369TGkkGzqPM95BuYWI/static-stability-using-availability-zones)
- **関連:** [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) · [一定の作業量 (Constant Work)](#一定の作業量-constant-work) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)

## フォールバックを避ける (Avoid Fallback)

`§ 79` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/avoid-fallback/)

- **概念:** フォールバック経路は何かがすでに失敗したあとでしか動かない。だから、システムでいちばん試されていないコードが最悪の条件で動く。
- **心得:** 壊れたときにしか動かないコードを信用しない
- **メカニズム:** フォールバックのコードは平常時には使われないので、そのバグも、容量の限界も、データが古くなっていることも、必要になるまで誰も気づかない。そのコードが、障害の最中、つまり負荷がいつもと違い、ほかの部分も劣化しているときに動き出し、すでに挙動のおかしいシステムに新しい動作モードを一つ加える。キャッシュを迂回してデータベースへ直接向かうフォールバックや、予備のサービスに切り替えるフォールバックは、その負荷を想定していない場所に負荷を移し、部分的な障害を広げることがある。2001年頃の Amazon.com の障害はそうして始まった。Amazon は、その労力はたいてい主経路の可用性を上げるほうに使ったほうがよいと結論づけている。
- **対立概念:** **グレースフル・デグラデーション** — 縮退した経路が普段から動いているなら、エラーを返すより縮退した答えを返すほうがよい。おすすめ欄が、普段から出している固定リストに切り替える場合などだ。危ないのは縮退そのものではなく、普段一度も動かない経路のほうだ。
- **判断の指針:** フォールバックを足す前に、同じ労力で主経路の可用性を上げられないかを考える。リクエストのたびに取りに行く代わりに呼び出し側へ前もってデータをプッシュしておく、冗長化する、といった方法がある。フォールバックを残すなら、障害時だけでなく本番で常に動かし、その出力を主経路と同等に正当なデータ源として扱う。誰も動かしたことのないフォールバック経路は消す。
- **実例:** 2023年11月2日、Cloudflare のポートランドの主要データセンターで電源が落ち、コントロールプレーンと分析機能が止まった。Cloudflare は欧州の災害復旧サイトに切り替えたが、この退避がその規模で試されたことはなかった。「PDX-04 の施設全体を落とす試験はしたことがなかった」うえ、一部の新しい製品には試験済みの復旧手順がなく、ログ処理は復旧サイトでそもそも動かず、立ち上がったサービスにはクライアントの再試行が殺到した。完全な復旧は11月4日までかかった。 [記録 ↗](https://blog.cloudflare.com/post-mortem-on-cloudflare-control-plane-and-analytics-outage/)
- **出典:** Jacob Gabrielson『Avoiding fallback in distributed systems』(Amazon Builders' Library, 2019)。キャッシュが一斉に落ちてすべての Web サーバがデータベースへ直接問い合わせた、2001 年頃の Amazon.com の障害と、"At Amazon, we avoid fallback in our systems because it's difficult to prove and its effectiveness is hard to test." の出典。 — [原典 ↗](https://builder.aws.com/content/3EuS9Sakq7L3VLQIF3qzfMfke1Y/avoiding-fallback-in-distributed-systems)
- **関連:** [静的安定性 (Static Stability)](#静的安定性-static-stability) · [一定の作業量 (Constant Work)](#一定の作業量-constant-work) · [自動化の皮肉 (Ironies of Automation)](./safety.md#自動化の皮肉-ironies-of-automation) · [カオスエンジニアリング (Chaos Engineering)](./operations.md#カオスエンジニアリング-chaos-engineering) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)

## 一定の作業量 (Constant Work)

`§ 80` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/constant-work/)

- **概念:** 変更や障害の数に応じて仕事が増えるシステムは、余力がいちばん少ないときにいちばん多くの仕事をする。
- **心得:** 制御系では、変化の有無に関係なく同じ量の仕事をさせる
- **メカニズム:** 多くのシステムは、状況が悪くなるほど仕事が増える。再試行が増え、伝播すべき変更が増え、処理すべきヘルス状態の遷移が増える。その追加の仕事は余力がいちばん少ないときにやって来て、それを処理するのは、ふだんいちばん実行されないコードだ。一定の作業量で動く設計は、状況にかかわらず同じだけ仕事をする。Route 53 ではヘルスチェックの集約役が、全ステータスを収めた固定長の表を数秒ごとに DNS サーバーへ送り、Network Load Balancer のノードは何も変わっていなくても数秒ごとに S3 から設定全体を読み込み直す。障害が一斉に起きても仕事は増えないので、本番で初めて出会う過負荷モードがない。
- **対立概念:** **伸縮性** — 毎回すべての仕事をすれば、ほとんど何も変わっていないときには資源の無駄になる。設定やヘルス状態の伝播ならコストは無視できるが、Web サーバー群では、ピーク容量を一日中動かすより、負荷に合わせて伸縮させて節約するほうがたいてい得になる。
- **判断の指針:** 設定やヘルス状態を伝える制御ループでは、変更のたびに差分を送るのではなく、決まった間隔で状態全体を送る。ペイロードの大きさは平均ではなく最大に合わせる。仕事の量を、変わったものの数に左右させない。この方式は仕事が小さい場所で使い、リクエストを処理する容量は負荷に応じて伸縮させ、過負荷時の振る舞いを明示的に設計する。
- **出典:** Colm MacCárthaigh『Reliability, constant work, and a good cup of coffee』(Amazon Builders' Library, 2021)。コーヒーアーン (大型の給茶器) のたとえ、Route 53 のヘルスチェックと Network Load Balancer の設定配布の例、物理的な一定作業は "usually come at the cost of waste" と認めている箇所の出典。 — [原典 ↗](https://builder.aws.com/content/3F05oqNtNUWxHJ5r6L6I2HrH4rI/reliability-constant-work-and-a-good-cup-of-coffee)
- **関連:** [静的安定性 (Static Stability)](#静的安定性-static-stability) · [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) · [ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)](./maintainability.md#ゼロワン無限の法則-zero-one-infinity-rule) · [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)

## エンドツーエンド原理 (End-to-End Arguments)

`§ 117` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/end-to-end-arguments/)

- **概念:** 端点でしか完全に正しく作れない機能は、どのみち端点で作ることになる。下の層に作り込んでも、ほとんどはコストが増えるだけだ。
- **心得:** データは通り道だけでなく、使う場所で確かめる
- **メカニズム:** Saltzer, Reed, Clark はこう書いた。「問題の機能は、通信システムの端点に立つアプリケーションの知識と助けがあって初めて、完全かつ正しく実装できる」。例に挙げたのは、ファイルを慎重に転送する場面だ。ネットワークがパケットを一つも壊さなくても、ディスクやバッファや転送プログラムがファイルを壊すことはある。だからアプリケーションは結局、受け取った側でファイル全体のチェックサムを比べ、合わなければやり直す。そうするなら、ネットワークが高めた信頼性は、やり直しの回数を減らすだけだ。MIT では実際にこれが起きた。ゲートウェイ間の区間ごとにパケットのチェックサムを確かめるネットワークで、ゲートウェイの一台がバッファ間のコピー中に、約百万バイトに一度、2バイトの順番を入れ替えていた。アプリケーションのプログラマはネットワークが確実に届けてくれると思い込んでいた。そのゲートウェイを何度も通ったオペレーティングシステムのソースファイルの一部が壊れ、持ち主は古い印刷リストと手で見比べて直した。論文は同じ議論を暗号化、重複の除去、配達の確認、クラッシュからの回復にも当てはめる。下の層にも役目はあるが、「これらの機能を支える低レベルの仕組みは、性能の改善としてしか正当化されない」。共有された下の層に機能を入れると、それを必要としないアプリケーションまで代価を払うことになる。
- **対立概念:** **ネットワークの中に置くしかない機能** — 端点どうしが信頼し合えなくなると、ファイアウォールのように一方の端点に逆らって働く機能が出てくる。Blumenthal と Clark によれば、そうした中間の要素はアプリケーションが自分から組み込むとは期待できないので、ネットワークの「中」に置くしかない。「互いに信頼し合う利用者が透明なネットワークにつながる」という初期のインターネットの姿は、彼らの言葉では「永遠に失われた」（ACM TOIT, 2001年）。
- **判断の指針:** 完全性の確認、重複の排除、暗号化は、データを持つアプリケーションに置く。オブジェクト全体のハッシュを受け取り側で比べる。冪等キーは書き込みが着地する場所で確かめる。暗号化はプロキシではなく読み手のところで解く。TCP のチェックサムやキューの配達保証のような下の層の仕組みは、失敗を減らすものとして扱い、正しさの証明とは考えない。下の層に仕組みを足すのは、端から端までのやり直しが遅すぎる、または多すぎると測って分かったときと、ファイアウォールのように端点に逆らって働かせる必要があるときだけにする。
- **出典:** J. H. Saltzer, D. P. Reed & D. D. Clark『End-to-End Arguments in System Design』(ACM Transactions on Computer Systems 2(4), 1984。初出は Second International Conference on Distributed Computing Systems, 1981)。原理、ファイル転送の例、MIT のゲートウェイの件、引用の出典。対抗原理は Marjory S. Blumenthal & David D. Clark『Rethinking the Design of the Internet: The End-to-End Arguments vs. the Brave New World』(ACM Transactions on Internet Technology 1(1), 2001) から。 — [原典 ↗](https://web.mit.edu/Saltzer/www/publications/endtoend/endtoend.pdf)
- **関連:** [二人の将軍問題 (Two Generals Problem)](#二人の将軍問題-two-generals-problem) · [リーキー・アブストラクション (Law of Leaky Abstractions)](./systems.md#リーキーアブストラクション-law-of-leaky-abstractions) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing) · [輪廻の輪 (Wheel of Reincarnation)](./systems.md#輪廻の輪-wheel-of-reincarnation) · [インセンティブ両立性 (Incentive Compatibility)](./incentives.md#インセンティブ両立性-incentive-compatibility)

## ハイゼンバグ仮説 (Heisenbug Hypothesis)

`§ 121` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/heisenbug-hypothesis/)

- **概念:** テストを経て本番でしばらく動いたソフトウェアが落ちるのは、Jim Gray の推測では、ほとんどがタイミングや負荷、ハードウェアのまれな状態のせいだ。だから状態をきれいにしてやり直せば、通ることが多い。毎回同じように落ちるバグは、冗長化しても隠せない。
- **心得:** 一時的な失敗は再試行に任せ、二度失敗したら直す
- **メカニズム:** Jim Gray は、Tandem に7か月間で報告された障害を分析した。対象は2,000台を超えるフォールトトレラントなシステム、延べ1,300システム年を超える稼働で、停止のおよそ4分の1はソフトウェアが原因だった。設計レビュー、品質保証、ベータテストを経ても千行に一つはバグが残ると彼は見積もった。つまりシステムには数千のバグがあったはずなのに、障害はごくわずかしか起きていなかった。彼の説明はこうだ。「ソフトウェアにも同じような現象があると推測する。本番のソフトウェアの障害のほとんどはソフトなものだ。プログラムの状態を初期化して、失敗した操作をやり直せば、二度目はたいてい失敗しない」。構造化設計、テスト、何か月から何年もの本番稼働を経ると、やり直しても必ず落ちるハードなバグはほとんど取り除かれる。残るのは、ハードウェアの奇妙な状態、記憶域の枯渇やカウンタのあふれのような限界条件、競合状態にからむまれなケースだ。根拠が薄いことを彼は隠していない。聞き取りでは「定量的なことは何もわからない」。唯一の実験として数十台のシステムのスプーラのエラーログを調べると、「ソフトウェア障害132件のうちボーアバグは1件で、残りはハイゼンバグだった」。IBM の MVS/XA についての調査では、回復ルーチンが、対象としたソフトウェア障害の76%でシステムを動かし続けていた。ここから彼が組み立てた設計では、各プロセスをフェイルファストにする。入力、途中の結果、出力を確かめ、誤りを見つけたらすぐ止まる。そこに待機側のプロセスを組み合わせ、引き継いでやり直させる。失敗した試みが中途半端に残したものは、トランザクションが取り消す。同じ理屈が限界も示す。一つの命令列を二つのプロセッサで同時に実行するロックステップ方式は「ハイゼンバグにまったく耐えられない」。「どちらの命令列もプログラムのバグを足並みそろえて実行し、まったく同じように失敗する」。Gray はこれを新しい考えとしては出しておらず、「システムプログラマにはよく知られている」と書いている。AWS はクラウドのシステム向けにこう言い直す。「本番の障害のほとんどは一時的で、操作をやり直せば再び失敗する見込みは低い」。そしてボーアバグに耐えるソフトウェアを目指すべきではないとし、その理由を「どれだけ冗長化しても正しい結果にはならない」からだと書く。
- **対立概念:** **すべての失敗を再現できるようにする** — やり直しが成功すると、ぶつかったバグも隠れてしまう。FoundationDB は本物のコードを決定論的なシミュレーションの中で故障を注入しながら動かし、「決定性があるので、こうして見つけたバグはどれも再現でき、原因を突き止めて直せる」としている。著者らは、ある部品の潜在的なバグを再起動が人知れず治していたことに、その部品を長く動き続けるプロセスにして、テストでバグが表に出るまで気づかなかった（SIGMOD, 2021年）。
- **判断の指針:** 安い操作では、再試行する層は一つに絞り、上限つきの指数バックオフとジッタを入れ、きれいな状態からやり直す。新しいプロセス、中止したトランザクション、冪等なリクエストなどだ。失敗がタイムアウトや過負荷なら、再試行はすでに苦しんでいる側に負荷を足す。再試行には予算を設け、原因が去ったあとまで依存先を倒し続けないようにする。再試行で吸収した失敗はすべてログに残して数え、増えてきたら雑音ではなく探すべきバグとして扱う。過負荷のせいでもないのに、きれいな状態からの再試行でも待機系でも同じように落ちる失敗はボーアバグなので、修正に回す。同じコードを動かす同一のレプリカを、その対策に数えない。データベースのように隠れたバグがデータを黙って壊しうるところでは、再試行で乗り切るより、失敗を再現できるようにするほうに手間をかける。飛行制御のように時間内に再起動できない部品では、想定外のエラーで止まらせず、最善の推定値を出し続けさせる。
- **実例:** 1996年6月4日、初飛行の Ariane 5 は飛行シーケンス開始から約40秒後に空中分解した。2台の慣性基準装置はハードウェアもソフトウェアも同一で、1台が稼働し、もう1台がホットスタンバイで待機していた。先に待機側が止まり、「約0.05秒後、ハードウェアもソフトウェアも待機側と同一の稼働側の慣性基準装置が、同じ理由で故障した」。原因は、64ビット浮動小数点数を16ビット符号付き整数に変換する、保護されていない処理のあふれだった。調査委員会はこの設計の背景に「ランダムな故障の緩和に偏った姿勢」を見た。仕様は例外が起きたらプロセッサを止めると定めており、その扱いは「待機系で処理するのが十分合理的な、ランダムなハードウェア故障」を想定したものだった。委員会は停止そのものも問題にした。「最終的に致命的だったのは、プロセッサの動作を止めるという決定だった。プロセッサを止めたあとでは姿勢を計算し直すのが難しすぎるので、再起動はできない」。 [記録 ↗](https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf)
- **出典:** Jim Gray『Why Do Computers Stop and What Can Be Done About It?』(Tandem Technical Report 85.7, 1985)。Tandem の障害統計、"most production software faults are soft" という推測、ソフトウェア障害132件中ボーアバグ1件というスプーラのログ、フェイルファストなモジュール、プロセスペア、ロックステップ方式の限界の出典。Amazon Web Services『Availability and Beyond: Understanding and Improving the Resilience of Distributed Systems on AWS』(AWS ホワイトペーパー, 2021)。"most failures in production are transient" と、ボーアバグについての "no level of redundancy will ever achieve a correct outcome" の出典。Marc Brooker『Timeouts, retries, and backoff with jitter』(Amazon Builders' Library, 2019)。層ごとの再試行が掛け算で増えることと、再試行は "at a single point in the stack" に絞るという助言の出典。対抗原理は Jingyu Zhou ほか『FoundationDB: A Distributed Unbundled Transactional Key Value Store』(SIGMOD, 2021) から。事例は『Ariane 5 Flight 501 Failure: Report by the Inquiry Board』(ESA, 1996) による。 — [原典 ↗](https://jimgray.azurewebsites.net/papers/TandemTR85.7_WhyDoComputersStop.pdf)
- **関連:** [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) · [静的安定性 (Static Stability)](#静的安定性-static-stability) · [カオスエンジニアリング (Chaos Engineering)](./operations.md#カオスエンジニアリング-chaos-engineering) · [スイスチーズモデル (Swiss Cheese Model)](./safety.md#スイスチーズモデル-swiss-cheese-model) · [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)

## 周期メッセージの同期 (Synchronization of Periodic Messages)

`§ 122` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/synchronization-of-periodic-messages/)

- **概念:** 別々のマシンで動く周期的な仕事（タイマー、ポーリング、経路更新、再試行、定時ジョブ）は、放っておいてもばらけたままではいない。弱い結びつきと共通のきっかけが足並みをそろえさせ、なめらかな負荷が突然とがった負荷に変わる。
- **心得:** 独立したタイマーも、離しておく仕掛けがなければそろうと考える
- **メカニズム:** Sally Floyd と Van Jacobson は「独立した送信元からは相関のない合計トラフィックが生まれる、という設計者の直感は単に間違っている」と書いた。1988年、二人は Lawrence Berkeley Laboratory の Ethernet で、120秒ごとに経路メッセージを送る DECnet のルータを観察した。「障害のあとネットワーク上のルータを立ち上げてから数時間のうちに、各ルータの経路メッセージは完全に同期した」。二人のモデルが、その仕組みを示す。ルータは自分の更新を送り終え、その間に届いた更新を処理し終えてから、タイマーを掛け直す。だからタイマーがほぼ同時に切れた2台は、同時に処理を終え、同時にタイマーを掛け直す。こうしてできた組は単独のルータより周期が長いので、ほかのルータのタイミングのほうへずれていって次々に取り込み、組が大きいほどずれる速さも増す。タイミングのランダムなゆらぎは組を作りもし、壊しもする。どちらが勝つかはしきい値で決まる。「同期していないトラフィックから同期したトラフィックへの移り変わりは、徐々に悪くなるのではなく、非常に急な『相転移』だ。一般に、ルータを1台足すだけで、まったく同期していなかったトラフィックが完全に同期したものに変わる」。小さな規模でうまく動いていても、大きな規模のことはほとんどわからない。経路制御は道筋の一つにすぎない。同じ外部の時計に従っても足並みはそろう。DECnet のトラフィックは毎時0分と30分に山があった。忙しいサーバや回復中のサーバを一緒に待ってもそろう。Sprite オペレーティングシステムの初期の版では、ファイルサーバの障害のあとクライアントのタイムアウトがそろい、「回復の手順が大幅に遅れた」。一つずつ手当てしても解決しない。「決定論的なプロトコルを変えて同期の一例を直しても、別の例が現れやすい」からだ。対策はランダムさで、それも直感より多く要る。二人が示した簡単な方法は、毎回の間隔を周期の0.5倍から1.5倍までの一様分布から選ぶことだ。Marc Brooker も Amazon で同じことを報告している。クライアントが同じ予定で動くサーバを多数持つと、それらが「足並みをそろえて同時にリクエストを送る」ことがあり、それは毎分の最初の数秒や、日次ジョブなら深夜0時の直後に来る。Amazon では「すべてのタイマー、定期ジョブ、その他の遅延させる仕事に、いくらかジッタを足す」ことを検討する。
- **対立概念:** **タイマーをまとめる** — 負荷の山よりプロセッサを起こすこと自体が高くつくなら、仕事をそろえることが目的になる。Apple はアプリに、タイマーごとに許容幅を指定するよう求める。そうすればシステムがタイマーをずらして「複数のアプリのタイマーを同時に実行できる」ようになり、「プロセッサがアイドルでいる時間が劇的に増える」（Energy Efficiency Guide for Mac Apps）。
- **判断の指針:** 周期的なタイマー、ポーリング、再試行、キャッシュの期限切れ、再接続には、すべてジッタを入れる。間隔は固定値にせず、周期の前後の幅から選ぶ。フリート全体の仕事をきりのいい時刻や OS の既定の時間帯に置かない。開始時刻はホストごとにずらし、そのずれはホスト ID のような変わらない値から決めて、繰り返す山をたどれるようにする。一斉の再起動や障害のあとは、クライアントがそろって戻ってくると見込み、間隔をあけて戻す。同じ時間帯の中でのジッタは負荷を散らすが、危険は散らさない。OS の更新や再起動のようにホストを壊しうる仕事は、リージョンやセルごとに別の時間帯に置く。バッテリーで動く端末の CPU を起こす場合のように、まとめたほうが得をする資源なら、逆にタイマーを意図してそろえる。
- **実例:** 2023年3月8日 06:00 UTC、systemd のセキュリティ更新が Datadog の VM に自動で適用され、systemd-networkd が再起動した。これがコンテナネットワークの頼る経路を消し、1時間のうちに数万台のノードがオフラインになった。更新はベースの OS イメージに残っていた古い更新チャネルから来ており、その実行時刻は既定で 06:00 から 07:00 UTC の時間帯に設定されていた。そのため「リージョンどうしには直接のネットワーク接続も結びつきもないのに、複数のリージョンにまったく同時に影響した」。Datadog はこれを「リージョン間の、非常に間接的な振る舞いの結びつき」と呼んだ。故障したノードを入れ替えるクラウド事業者では、数万台の一斉の入れ替えが「サンダリングハードを生み」、リージョンごとのレート制限を試すことになった。 [記録 ↗](https://www.datadoghq.com/blog/2023-03-08-multiregion-infrastructure-connectivity-issue/)
- **出典:** Sally Floyd & Van Jacobson『The Synchronization of Periodic Routing Messages』(IEEE/ACM Transactions on Networking, 1994年4月。SIGCOMM 1993 の論文を拡張したもの)。DECnet の観察、Periodic Messages モデル、急な相転移、外部の時計と Sprite の例、タイマーを [0.5Tp, 1.5Tp] でランダムにするという対策の出典。Marc Brooker『Timeouts, retries, and backoff with jitter』(Amazon Builders' Library, 2019)。クライアントが毎分の最初や深夜0時の直後にそろうことと、すべてのタイマーと定期ジョブにホストごとに一貫したジッタを入れるという助言の出典。対抗原理は Apple『Energy Efficiency Guide for Mac Apps』の「Minimize Timer Usage」(Apple Developer Documentation Archive, 最終改訂2018年) から。 — [原典 ↗](https://ee.lbl.gov/papers/sync_94.pdf)
- **関連:** [一定の作業量 (Constant Work)](#一定の作業量-constant-work) · [キングマンの公式 (Kingman's Formula)](./performance.md#キングマンの公式-kingmans-formula) · [スケールの裾野 (The Tail at Scale)](#スケールの裾野-the-tail-at-scale) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)

## メタステーブル障害 (Metastable Failures)

`§ 133` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/metastable-failures/)

- **概念:** 公称の容量より下で効率よく回しているシステムでも、短いきっかけで過負荷に押し込まれることがある。そうなると、システム自身の再試行、キャッシュミス、フェイルオーバーが、きっかけが消えたあとも過負荷を続けさせる。負荷を捨てる、再試行を止める、再起動するといった強い手を誰かが打つまで抜け出せない。
- **心得:** 障害が何で始まったかだけでなく、何で続いたかを問う
- **メカニズム:** Nathan Bronson、Abutalib Aghayev、Aleksey Charapko、Timothy Zhu は、負荷の出どころを制御できないオープンなシステムで、「きっかけによってシステムが悪い状態に入り、きっかけを取り除いてもその状態が続く」障害を描いた。システムは安定した状態から始まる。負荷が「暗黙の、目に見えない」しきい値を超えると、脆弱な状態になる。まだ健全で、「多くの本番システムは、安定した状態よりはるかに効率がよいので、脆弱な状態でずっと動かすことを選んでいる」。そこへネットワークの一瞬の途切れ、キャッシュの喪失、負荷の急増のようなきっかけが一時的な過負荷を起こし、持続効果（多くは仕事の増幅か効率の低下）がシステムをその状態に留める。再試行の例では、データベースは毎秒300クエリ未満なら速く答える。アプリケーションは毎秒280クエリで動いていて、1秒以内に返らないクエリを再試行する。10秒のネットワーク障害のあと、再試行が負荷を毎秒560に保ち、すべてのクエリがタイムアウトする。回復するのは、負荷が毎秒150未満か、再試行が毎秒20未満に下がったときだけだ。キャッシュの例では、ヒット率90%のおかげで毎秒300クエリのデータベースが毎秒3,000をさばける。だが毎秒300を超える負荷でキャッシュを失うとデータベースが過負荷になり、キャッシュは二度と埋まらない。キャッシュを埋める役のアプリケーションがタイムアウトしてしまうからだ。「ヒット率90%のキャッシュを失うと、クエリは10倍に増幅される」。つまり「こうした障害の根本原因は、システムの効率や信頼性を高める機能であることが多い」。著者らは根本原因を、きっかけではなく持続させるループに置く。障害は最初はきっかけのせいにされがちだ。その後 Lexiang Huang らは公開された障害報告を調べてこうした障害を21件見つけ、Twitter 社内の1件を加えた11組織22件を分析した。過去10年の AWS の大きな障害15件のうち少なくとも4件がこれで、調べた障害の半数以上は再試行が持続させていた。静的安定性や一定の作業量は、これを避けるための設計だ。本項はそれらが防ごうとしている障害そのもの、原因より長生きするループを扱う。
- **対立概念:** **ハイゼンバグ仮説** — 本番のソフトウェアの障害の大半は一時的で、きれいな状態からやり直せば消える。だから再試行とフェイルオーバーは、ふだんの日には利用者に見えたはずの失敗を何もなかったことにしてくれる。やり直した操作は「二度目はたいてい失敗しない」という Gray の推測が、その根拠だ。再試行の予算、負荷の切り捨て、一時停止で上限をかけるたびに、本来なら隠せたはずの一時的な障害の一部が利用者に届く。
- **判断の指針:** 何かがうまくいかないときに仕事を増やす仕組み（各層の再試行、フェイルオーバー、データベースまで落ちてくるキャッシュミス、遅いエラー処理）ごとに、最悪の増幅率を書き出し、上限を設ける。再試行の予算を決める、再試行したリクエストの優先度を下げる、エラー処理の経路を軽くする、呼び出し側があきらめてもキャッシュは埋め続ける、といった形だ。本番に近い規模の負荷試験できっかけ（キャッシュの消失、短いネットワーク分断）を起こし、システムが自力で戻れる負荷を確かめる。きっかけが終わっても高いままの指標、たとえば待ち行列の遅延やタイムアウト率にアラートを置く。ループは、きっかけが来たときよりずっと低い水準まで負荷が下がるまで続くので、負荷を捨てるか再試行を止めるスイッチを用意しておく。ポストモーテムでは、何が障害を続けさせたかを問う。負荷がその回復できる水準より十分低いところでは、バックオフ付きのふつうの再試行で構わない。
- **実例:** 2015年9月20日の太平洋夏時間午前2時19分、US-East の DynamoDB のストレージサーバの一部を短いネットワーク障害が襲った。一部のサーバのメンバーシップ情報はすでに大きくなっていて、メタデータサービスはそれを返す制限時間ぎりぎりで動いていた。更新に失敗したサーバは自分をサービスから外し、「使えなくなったサーバはメンバーシップ情報の要求を再試行し続け、メタデータサービスに高い負荷をかけ続けた」。顧客のリクエストのエラー率は約55%で落ち着いた。過負荷のメタデータサービスが管理用のリクエストを受け付けないので、AWS は容量を足せなかった。午前5時6分にメタデータサービスへの要求を一時止めると「再試行が減り」、そこで容量を足して、午前7時10分にはほとんどの顧客が DynamoDB をまた使えるようになった。 [記録 ↗](https://aws.amazon.com/message/5467D2/)
- **出典:** Nathan Bronson, Abutalib Aghayev, Aleksey Charapko & Timothy Zhu『Metastable Failures in Distributed Systems』(HotOS, 2021)。定義、安定・脆弱・メタステーブルの三つの状態、再試行とルックアサイドキャッシュの例、効率のために脆弱な状態で動かすこと、持続効果を根本原因とみなす考え方の出典。Lexiang Huang ほか『Metastable Failures in the Wild』(OSDI, 2022)。11組織22件（うち21件は公開された障害報告から、1件は Twitter 社内の事例）、AWS の大きな障害15件のうち少なくとも4件、最も多い持続効果が再試行だったことの出典。Amazon Web Services「Summary of the Amazon DynamoDB Service Disruption and Related Impacts in the US-East Region」(2015)。事例の出典。対抗原理はハイゼンバグ仮説で、Jim Gray『Why Do Computers Stop and What Can Be Done About It?』(Tandem Technical Report 85.7, 1985) から。 — [原典 ↗](https://sigops.org/s/conferences/hotos/2021/papers/hotos21-s11-bronson.pdf)
- **関連:** [一定の作業量 (Constant Work)](#一定の作業量-constant-work) · [静的安定性 (Static Stability)](#静的安定性-static-stability) · [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) · [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages) · [キングマンの公式 (Kingman's Formula)](./performance.md#キングマンの公式-kingmans-formula)

## プロトコルの硬直化 (Protocol Ossification)

`§ 135` · 分散システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/protocol-ossification/)

- **概念:** 変えられるように設計したのに一度も変わらないプロトコルの部分は、固定値のつもりで実装される。そして、初めて必要になったときに動かないことが多い。
- **心得:** 残したい拡張点は、ふだんから使い続ける
- **メカニズム:** 実装する人は、いま流れている通信を相手にテストする。バージョンの欄にいつも同じ値しか入っていなければ、ほかの値を拒むコードでもテストは全部通る。たいていは、新しい値が届くまで誰もバグに気づかない。気づいたときにはもう配備されていて、「不寛容な実装は、配備されている期間が長いほど直しにくくなる」。途中にあるミドルボックスも同じ思い込みで作られていて、通信の両端からは手が出せない。Internet Architecture Board は RFC 9170で、よい設計だけでは足りないと結論した。「プロトコルの拡張機能は、実際に使うことでしか、使える状態を保証できない」。メールや HTTP のヘッダーが今も拡張しやすいのは、新しいヘッダーが届き続けているからだ。TCP Fast Open は、受け付けない経路がごくわずかだったのに、狙いどおりには配備できなかった。ハイラムの法則は、誰も約束していない挙動の話だ。こちらは、仕様に書いた約束が、使われないうちに守られなくなる話だ。
- **対立概念:** **YAGNI** — 拡張点そのものが、先回りして書いたコードだ。使わない拡張点を生かしておくには、ダミーの通信と監視が要り、見つかった失敗にも耐えなければならない。両端を自分で管理していて一緒に更新できるなら、拡張点は作らず、必要になったときにインタフェースを変える。
- **判断の指針:** プロトコルや API の中で、変わる前提の欄を書き出す。バージョン、列挙値、フラグ、省略できる項目などだ。それぞれについて、最初のリリースからいろいろな値を送るか、欄ごとなくすかを決める。意味を持たない値をいくつか予約し、ランダムに送り、受信側には無視することを義務づける。TLS ではこれを GREASE と呼ぶ。対応する最高のバージョンを一つだけ送る欄は、この方法では試せない。対応バージョンの一覧を送る形にして、意味のない値を混ぜられるようにする。そこで見つかった失敗は、黙ってフォールバックせずに報告させる。めったに使わない拡張点をいくつも置くより、何にでも使う拡張点を一つにする。絶対に変えない部分も書いておく。これをやるのは、変更の途中に他人の実装が挟まるときだ。一つのコードベースの中なら要らない。
- **実例:** TLS 1.3 の展開について Cloudflare が書いた記事によると、クライアントが新しいバージョン番号を提示すると、TLS 1.2 までしか話せないサーバーの多くが、交渉の決まりどおり 1.2 で答えずに接続を切った。多くの測定で、失敗率は3%を超えた。設計者たちは元の欄をあきらめた。クライアントの最初のメッセージは TLS 1.2 を名乗る形に戻し、本当のバージョン一覧は新しい拡張に移した。その後ブラウザは、一部のミドルボックスも接続を壊すことを知った。記事は、これをさびにたとえた Adam Langley の言葉を紹介している。めったに開けない扉ほど、蝶番がさびついて開かなくなりやすい。 [記録 ↗](https://blog.cloudflare.com/why-tls-1-3-isnt-in-browsers-yet/)
- **出典:** Martin Thomson & Tommy Pauly『Long-Term Viability of Protocol Extension Mechanisms』(RFC 9170, Internet Architecture Board, 2021)。使わないことが原因で、使い続けることが対策だという主張、GREASE とその限界、拡張点を減らすこと、メール、HTTP、TCP の例の出典。David Benjamin『Applying Generate Random Extensions And Sustain Extensibility (GREASE) to TLS Extensibility』(RFC 8701, 2020) は、受信側が無視すべき予約値の出典。事例は「Why TLS 1.3 isn't in browsers yet」(Cloudflare Blog, 2017) から。対抗原理は、エクストリーム・プログラミングの YAGNI。 — [原典 ↗](https://www.rfc-editor.org/rfc/rfc9170.html)
- **関連:** [ハイラムの法則 (Hyrum's Law)](./systems.md#ハイラムの法則-hyrums-law) · [ポステルの法則 (Postel's Law)](#ポステルの法則-postels-law) · [カオスエンジニアリング (Chaos Engineering)](./operations.md#カオスエンジニアリング-chaos-engineering) · [YAGNI (YAGNI)](./maintainability.md#yagni-yagni)
