<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[目次に戻る](../../translations/ja.md) · [English](../en/systems.md)

# システム

[意思決定](./decision.md) (17 条) · [認知](./cognition.md) (11 条) · [見積り](./estimation.md) (5 条) · [システム](./systems.md) (12 条) · [分散システム](./distributed-systems.md) (13 条) · [性能](./performance.md) (8 条) · [保守性](./maintainability.md) (22 条) · [安全工学](./safety.md) (6 条) · [セキュリティ](./security.md) (3 条) · [組織](./organization.md) (20 条) · [インセンティブ](./incentives.md) (6 条) · [ヒューマンインタフェース](./interaction.md) (4 条) · [運用](./operations.md) (9 条)

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `03` | [チェスタトンの柵 (Chesterton's Fence)](#チェスタトンの柵-chestertons-fence) | [システム](./systems.md) | 経緯を知らないコードやルールは無駄に見え、理由も知らずに消したくなる。 |
| `06` | [ガルの法則 (Gall's Law)](#ガルの法則-galls-law) | [システム](./systems.md) | 動く複雑なシステムは、たいてい動く単純なシステムから育ったものだ。最初から設計したものが動くことはまれだ。 |
| `08` | [ハイラムの法則 (Hyrum's Law)](#ハイラムの法則-hyrums-law) | [システム](./systems.md) | 利用者が十分に多ければ、バグも含めた観測可能な挙動すべてに誰かが依存する。 |
| `15` | [リンディ効果 (Lindy Effect)](#リンディ効果-lindy-effect) | [システム](./systems.md) | アイデアやソフトウェアは、長く生き残ったものほどこの先も長く残る可能性が高い。 |
| `19` | [リーキー・アブストラクション (Law of Leaky Abstractions)](#リーキーアブストラクション-law-of-leaky-abstractions) | [システム](./systems.md) | 込み入った抽象化はいずれ、隠したはずの下の層の詳細を露出させる。 |
| `25` | [劣っている方が勝つ (Worse is Better)](#劣っている方が勝つ-worse-is-better) | [システム](./systems.md) | 作りやすく広めやすい単純な設計は、正しいが複雑な設計に勝ちやすい。 |
| `30` | [テスラーの複雑性保存則 (Tesler's Law)](#テスラーの複雑性保存則-teslers-law) | [システム](./systems.md) | システムに本来備わる複雑さは消せない。誰か別の人に移るだけだ。 |
| `53` | [アシュビーの必要多様性の法則 (Ashby's Law of Requisite Variety)](#アシュビーの必要多様性の法則-ashbys-law-of-requisite-variety) | [システム](./systems.md) | 制御側は、対象がとりうる状態と同じだけの対応を持たないと制御できない。 |
| `65` | [セカンドシステム症候群 (Second-System Effect)](#セカンドシステム症候群-second-system-effect) | [システム](./systems.md) | 最初の成功のあと、設計者は先送りしたアイデアを二作目に詰め込みがちだ。 |
| `68` | [苦い教訓 (The Bitter Lesson)](#苦い教訓-the-bitter-lesson) | [システム](./systems.md) | AIでは長い目で見ると、計算量とともに伸びる汎用手法が、人が作り込んだ知識に勝ってきた。 |
| `69` | [メトカーフの法則 (Metcalfe's Law)](#メトカーフの法則-metcalfes-law) | [システム](./systems.md) | ノードが一つ増えるたびに既存の全ノードの価値が上がり、価値は規模より速く増える。 |
| `119` | [輪廻の輪 (Wheel of Reincarnation)](#輪廻の輪-wheel-of-reincarnation) | [システム](./systems.md) | 主プロセッサから仕事を一つ引き取るために足したハードウェアは、安い機能追加を一段ずつ重ね、やがてそれ自体が汎用の計算機になる。するとその計算機に補助装置が付くか、仕事が主プロセッサに戻されるかして、同じ循環がもう一周始まる。 |

## チェスタトンの柵 (Chesterton's Fence)

`§ 03` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/chestertons-fence/)

- **概念:** 経緯を知らないコードやルールは無駄に見え、理由も知らずに消したくなる。
- **心得:** 理由を知ってから消す。ただし探すのは期限つきで
- **メカニズム:** ルールやコードの分岐に残っているのは問題への答えで、問題そのものは残っていない。それが防いでいる障害も、誰のために書かれたかも、誰が足したかも、ファイルにはまず書かれていないので、答えは雑音に見える。消すのは安く、一瞬で済む。そのコストは、元の問題が戻ってきたときに、たいてい別の誰かに回ってくる。
- **対立概念:** **期限付きの経緯調査** — この規則を絶対視すると何ひとつ消せなくなる。理由を知っていた人がいなくなり、理由ごと失われていることもあるからだ。
- **判断の指針:** その「柵」（コードやルール）がなぜ立てられたのかを説明できるまで、取り除かない。ただし調べる期限は決めておく。期限が来たら、ロールバックを用意してフラグの裏で外し、どこから苦情が出るかを見る。
- **実例:** 2006年、Debian のメンテナが OpenSSL の乱数生成器から1行を削除した。Valgrind が未初期化メモリの読み取りとして警告していたからで、本人は「乱数生成器に実際どう影響するのか見当がつかない」と書いていた。その行こそが呼び出し側のデータをエントロピープールに加える処理で、削除後に予測不能な入力として残ったのはプロセス ID だけだった。2008年5月に欠陥が公表されるまで、Debian 系の ssh-keygen は鍵の種類と長さごとに約32,767通りの鍵しか作れなかった。 [記録 ↗](https://research.swtch.com/openssl)
- **出典:** G. K. Chesterton『The Thing』(1929)。道に立つ柵の寓話の出典。 — [原典 ↗](https://www.chesterton.org/taking-a-fence-down/)
- **関連:** [イーグルソンの法則 (Eagleson's Law)](./maintainability.md#イーグルソンの法則-eaglesons-law) · [YAGNI (YAGNI)](./maintainability.md#yagni-yagni) · [バグ修正が持ち込むバグ (Bad Fix Injection)](./maintainability.md#バグ修正が持ち込むバグ-bad-fix-injection)

## ガルの法則 (Gall's Law)

`§ 06` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/galls-law/)

- **概念:** 動く複雑なシステムは、たいてい動く単純なシステムから育ったものだ。最初から設計したものが動くことはまれだ。
- **心得:** 一度に全部動かないと動かない設計を疑う
- **メカニズム:** ゼロから書いた設計は、部品同士のあらゆる相互作用を前もって見込んでおく必要がある。だが複雑なシステムでは、相互作用のほとんどは動かしてみて初めて分かる。うまく動く単純なシステムは、使われるなかで相互作用がすでに試されており、そこに何かを足すのは分かっているものへの小さな変更で済む。丸ごと設計したシステムは、投資を済ませた後で、すべての相互作用を一度に見つけることになる。
- **対立概念:** **おもちゃから育てられないシステムもある** — 決済の元帳、安全インターロック、独立した実装が多いプロトコルは、最初の版から正しくなければならない。こうしたものを本番で育てると、誤った版を本物のお金や人に対して動かすことになる。
- **判断の指針:** 本物の仕事を端から端まで一つこなせる最小の版を出し、動く状態を保ったまま段階的に育てる。書き直しが提案されたら、どの動いているシステムから育てるのかを問う。
- **実例:** 2005年3月、FBI は Virtual Case File を打ち切った。紙中心の事件管理を一つのシステムで置き換えようとした3年がかり、1億7000万ドルの計画で、ある支局での試験運用でもうまくいかないことが確かめられていた。司法省監察総監の報告によれば、後継の Sentinel はそれぞれ別の機能を提供する4つの段階に分けて、まず Web ポータルから順に作る方針に変わった。 [記録 ↗](https://oig.justice.gov/sites/default/files/legacy/reports/FBI/a0614/final.pdf)
- **出典:** John Gall『General Systemantics: An Essay on How Systems Work, and Especially How They Fail』(General Systemantics Press, 1975)。『Systemantics: How Systems Work and Especially How They Fail』(Quadrangle, 1977) として再刊。「うまく動く複雑なシステムは、例外なく、うまく動く単純なシステムから進化したものである」の出典。 — [原典 ↗](https://en.wikipedia.org/wiki/John_Gall_(author))
- **関連:** [劣っている方が勝つ (Worse is Better)](#劣っている方が勝つ-worse-is-better) · [YAGNI (YAGNI)](./maintainability.md#yagni-yagni) · [セカンドシステム症候群 (Second-System Effect)](#セカンドシステム症候群-second-system-effect) · [ストラングラーフィグ (Strangler Fig)](./maintainability.md#ストラングラーフィグ-strangler-fig) · [銀の弾丸はない (No Silver Bullet)](./estimation.md#銀の弾丸はない-no-silver-bullet)

## ハイラムの法則 (Hyrum's Law)

`§ 08` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/hyrums-law/)

- **概念:** 利用者が十分に多ければ、バグも含めた観測可能な挙動すべてに誰かが依存する。
- **心得:** 見えているものは、すべて約束したものとみなす
- **メカニズム:** 契約に書かれているのは約束したことで、利用者が見ているのは実際に起きていることだ。応答の順序、タイミング、エラーメッセージの文面、丸め方の細部は、どれも外から観測できる。利用者が十分に多ければ、そのどれかに依存する人が出てくる。たいていは、それが約束されていなかったことを知らないままだ。コストを負うのは保守する側で、「安全な」はずの内部変更で顧客側が動かなくなって初めて依存に気づく。
- **対立概念:** **意図的なゆらぎ** — 観測できる挙動をすべて不可侵にすると、何も変えられなくなる。約束していない部分は、反復順序のランダム化や計画的な停止のように意図的に揺らしておく。そうすれば依存はそもそも生まれない。
- **判断の指針:** 利用者がいる以上、「内部実装」というものはない。約束した部分はバージョニングと機能フラグで守り、約束していない部分は意図的に揺らして、そもそも依存されないようにする。
- **実例:** 2010年、Fedora 14開発版の glibc に、一部の Intel CPU 向けに後ろからコピーする高速な memcpy が入ると、Adobe の64ビット版 Flash プラグインの音声がノイズになった。Flash は重なり合うバッファに memcpy を使っていた。C 標準では未定義の動作だが、以前の前からコピーする実装ではたまたま動いていた。バグ報告では、glibc が古い挙動を守るべきかで意見が割れ、Linus Torvalds は memcpy を memmove と同じように動かせばよいと主張した。 [記録 ↗](https://bugzilla.redhat.com/show_bug.cgi?id=638477)
- **出典:** Hyrum Wright『hyrumslaw.com』。『Software Engineering at Google』(Winters, Manshreck, Wright, 2020) で正式化された。 — [原典 ↗](https://www.hyrumslaw.com/)
- **関連:** [ポステルの法則 (Postel's Law)](./distributed-systems.md#ポステルの法則-postels-law) · [驚き最小の原則 (Principle of Least Astonishment)](./interaction.md#驚き最小の原則-principle-of-least-astonishment) · [ビヨンセ・ルール (Beyoncé Rule)](./maintainability.md#ビヨンセルール-beyoncé-rule) · [チャーンルール (Churn Rule)](./organization.md#チャーンルール-churn-rule) · [ワン・バージョン・ルール (One-Version Rule)](./maintainability.md#ワンバージョンルール-one-version-rule) · [プロトコルの硬直化 (Protocol Ossification)](./distributed-systems.md#プロトコルの硬直化-protocol-ossification)

## リンディ効果 (Lindy Effect)

`§ 15` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/lindy-effect/)

- **概念:** アイデアやソフトウェアは、長く生き残ったものほどこの先も長く残る可能性が高い。
- **心得:** 長く使うものは、すでに長く生き残ったものから選ぶ
- **メカニズム:** 摩耗しないものにとって、生き延びた1年1年は、ほかの選択肢を消してきた試練をくぐり抜けた証拠になる。試練とは、ハードウェアの変化、流行、保守者の交代、規模の変化だ。20年続いたソフトウェアは、バグが見つかり、エッジケースが文書化され、運用者も育っている。新しい道具はまだ試されていないので、どれほど良く見えても、この先残る見込みは短い。
- **対立概念:** **土台は変わる** — 年数が示すのは、過去の条件で生き延びたことだ。ハードウェアや規模、脅威モデルが変われば、長く使われてきた選択肢こそが、もうない世界に合わせて最適化されていることもある。
- **判断の指針:** 10年安定して動くシステムが必要なら、すでに10年使われてきた技術を選ぶ（例: 新しい NoSQL より PostgreSQL）。
- **出典:** Albert Goldman が命名 (New Republic, 1964)。Benoit Mandelbrot が形式化し、Nassim Taleb『Antifragile』(2012) で広まった。 — [原典 ↗](https://en.wikipedia.org/wiki/Lindy_effect)
- **関連:** [劣っている方が勝つ (Worse is Better)](#劣っている方が勝つ-worse-is-better) · [アマラの法則 (Amara's Law)](./estimation.md#アマラの法則-amaras-law) · [退屈な技術を選べ (Choose Boring Technology)](./decision.md#退屈な技術を選べ-choose-boring-technology)

## リーキー・アブストラクション (Law of Leaky Abstractions)

`§ 19` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/leaky-abstractions/)

- **概念:** 込み入った抽象化はいずれ、隠したはずの下の層の詳細を露出させる。
- **心得:** 抽象化には乗る。ただし下の層を知る人を残す
- **メカニズム:** 抽象化は、下の層がおとなしく動くと仮定して詳細を隠す。だが下の層がおとなしいのは、たいていの場合に限られる。TCP はケーブルが切れるまでパケットの喪失を隠し、SQL はインデックスがなくてクエリが数ミリ秒から数分になるまでアクセス経路を隠す。仮定が崩れると、問題は隠していた層の言葉で現れ、それを読めるのはその層を理解している人だけだ。
- **対立概念:** **情報隠蔽** — 抽象化の利用者のほとんどは漏れに出くわさない。下に何があるかを大半の人が学ばずに済むことが、層を設ける意味だ（Parnas, 1972）。
- **判断の指針:** 抽象化を使って速く進める。ただし、その下の層を理解している人をチームに少なくとも一人置く。
- **実例:** 2017年1月1日0時(UTC)、うるう秒で時計が巻き戻り、Cloudflare の DNS ソフトウェア RRDNS が負の応答時間を計算した。開始時刻を Go の time.Now()から引いて測っていたが、当時の time.Now()は単調増加を保証していなかった。負の値はやがて rand.Int63n()に渡ってパニックを起こし、CNAME レコードを使う顧客の一部で DNS 解決が失敗した。ピーク時には問い合わせの約0.2%が失敗した。 [記録 ↗](https://blog.cloudflare.com/how-and-why-the-leap-second-affected-cloudflare-dns/)
- **出典:** Joel Spolsky『The Law of Leaky Abstractions』(Joel on Software, 2002)。 — [原典 ↗](https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/)
- **関連:** [テスラーの複雑性保存則 (Tesler's Law)](#テスラーの複雑性保存則-teslers-law) · [デメテルの法則 (Law of Demeter)](./maintainability.md#デメテルの法則-law-of-demeter) · [エンドツーエンド原理 (End-to-End Arguments)](./distributed-systems.md#エンドツーエンド原理-end-to-end-arguments)

## 劣っている方が勝つ (Worse is Better)

`§ 25` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/worse-is-better/)

- **概念:** 作りやすく広めやすい単純な設計は、正しいが複雑な設計に勝ちやすい。
- **心得:** 実装は単純に出し、手間はインタフェースにかける
- **メカニズム:** 実装しやすく広めやすい、単純で「劣った」設計は、理論的には「正しい」が複雑な設計に、現実では勝つ。Unix は Lisp に勝ち、HTTP は CORBA に勝った。
- **対立概念:** **正しいもの（The Right Thing）** — Gabriel 自身が対置した考え方。プロトコル、ファイル形式、セキュリティ境界のように後から変えにくいインタフェースでは、先に出すことより先に正しく作ることのほうが大事になる場合がある。
- **判断の指針:** 利用者がその上に何かを作るものは、何年も付き合えるインタフェースを備えた最も単純な版で出す。実装は単純に保ち、手間はインタフェースにかける。
- **実例:** 1980年代、OSI のネットワーク標準は国際委員会が作っていた。委員会はコンピュータ業界と通信業界の対立を解消できず、両方の設計を選択肢として標準に盛り込んだため、規格は大きく複雑になった。一方の TCP/IP はすでに ARPA のネットワークで動いており、仕様は無料で手に入った。OSI の文書は ISO から1部ずつ買う必要があった。1990年代初めには TCP/IP が勝ち、1992年には IP の後継として提案された ISO のプロトコルをインターネットの技術者たちが強く拒んだ。 [記録 ↗](https://spectrum.ieee.org/osi-the-internet-that-wasnt)
- **出典:** Richard P. Gabriel『Lisp: Good News, Bad News, How to Win Big』(1991)。「Worse is Better」の節の出典。 — [原典 ↗](https://www.dreamsongs.com/RiseOfWorseIsBetter.html)
- **関連:** [ガルの法則 (Gall's Law)](#ガルの法則-galls-law) · [リンディ効果 (Lindy Effect)](#リンディ効果-lindy-effect) · [セカンドシステム症候群 (Second-System Effect)](#セカンドシステム症候群-second-system-effect) · [ラフコンセンサスと動くコード (Rough Consensus and Running Code)](./decision.md#ラフコンセンサスと動くコード-rough-consensus-and-running-code)

## テスラーの複雑性保存則 (Tesler's Law)

`§ 30` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/teslers-law/)

- **概念:** システムに本来備わる複雑さは消せない。誰か別の人に移るだけだ。
- **心得:** 複雑さは消えない。誰に移したかを把握する
- **メカニズム:** どのシステムにも取り除けない複雑さがあり、それは消えずに場所を移すだけだ。利用者から隠せば開発者が抱え、開発者から隠せば運用者が抱え、運用者から隠せば午前3時の顧客が抱えることになる。
- **対立概念:** **偶有的な複雑さ** — Brooks は複雑さを本質的なものと偶有的なものに分けた。システムが抱える複雑さの多くは偶有的なもので、それは移すのではなく消せる。
- **判断の指針:** 「シンプルな API」がきれいすぎると感じたら、自分が取り除いた複雑さを誰が引き受けたのかを問う。答えられないなら、単純化したのではなく、よそへ移しただけだ。
- **出典:** Dan Saffer『Designing for Interaction』(New Riders, 2006) 所収の Larry Tesler へのインタビュー。1980 年代半ば、Apple で MacApp を推していた時期に「複雑性保存の法則」を唱えたと本人が語っている。 — [原典 ↗](https://en.wikipedia.org/wiki/Law_of_conservation_of_complexity)
- **関連:** [リーキー・アブストラクション (Law of Leaky Abstractions)](#リーキーアブストラクション-law-of-leaky-abstractions) · [アシュビーの必要多様性の法則 (Ashby's Law of Requisite Variety)](#アシュビーの必要多様性の法則-ashbys-law-of-requisite-variety) · [銀の弾丸はない (No Silver Bullet)](./estimation.md#銀の弾丸はない-no-silver-bullet)

## アシュビーの必要多様性の法則 (Ashby's Law of Requisite Variety)

`§ 53` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/ashbys-law/)

- **概念:** 制御側は、対象がとりうる状態と同じだけの対応を持たないと制御できない。
- **心得:** システムの多様さに見合う手を持つか、多様さを減らす
- **メカニズム:** 制御する側が系を調整できるのは、その系が生み出しうる状態の多様さに見合うだけの対応を持つときだけだ。制御が力不足なら、十分に複雑な環境にはそもそも対処できない。
- **対立概念:** **環境そのものを制約する** — 制御側の多様さが過剰なら、それ自体がコストと複雑さになる。
- **判断の指針:** 障害がアラートや手順書を何度もすり抜けるなら、それに見合うだけ対応能力を増やすか、設定を減らし入力を厳しくして、系がとりうる状態をあえて減らす。
- **出典:** W. Ross Ashby『An Introduction to Cybernetics』(Chapman & Hall, 1956。リンク先のスキャンは同年の Wiley, New York 版) 第 11 章。必要多様性の法則の出典。 — [原典 ↗](https://archive.org/details/introductiontocy00ashb)
- **関連:** [テスラーの複雑性保存則 (Tesler's Law)](#テスラーの複雑性保存則-teslers-law) · [通常事故理論 (Normal Accident Theory)](./safety.md#通常事故理論-normal-accident-theory) · [KISS の原則 (KISS Principle)](./maintainability.md#kiss-の原則-kiss-principle)

## セカンドシステム症候群 (Second-System Effect)

`§ 65` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/second-system-effect/)

- **概念:** 最初の成功のあと、設計者は先送りしたアイデアを二作目に詰め込みがちだ。
- **心得:** 作り直しで持ち越すのは、願望リストではなく制約
- **メカニズム:** 最初のシステムは、足場がどれだけ固いか分からない人が慎重に作る。それが成功すると慎重さは自信に変わり、1回目に見送ったアイデアがまとめて書き直しに注ぎ込まれる。Brooks によれば、そうしてできるのは設計者が作るものの中でいちばん危険なシステムで、汎用にしすぎたうえに遅れる。
- **対立概念:** **行き止まりのアーキテクチャ** — 育てようのない最初のシステムもある。データモデル、プラットフォーム、セキュリティ境界が次の一歩を完全に塞いでいるなら、範囲を絞って意図的に作る2番目のシステムが正しい判断になる。
- **判断の指針:** 書き直すときは、やりたいことの一覧だけでなく制約も引き継ぐ。見送っていた機能は、実際に利用者の妨げになっていた少数まで削り、元のシステムを一つずつ置き換える。
- **出典:** Fred Brooks『人月の神話』(Addison-Wesley, 1975) 第 5 章。 — [原典 ↗](https://en.wikipedia.org/wiki/Second-system_effect)
- **関連:** [ブルックスの法則 (Brooks' Law)](./organization.md#ブルックスの法則-brooks-law) · [ガルの法則 (Gall's Law)](#ガルの法則-galls-law) · [劣っている方が勝つ (Worse is Better)](#劣っている方が勝つ-worse-is-better) · [ストラングラーフィグ (Strangler Fig)](./maintainability.md#ストラングラーフィグ-strangler-fig)

## 苦い教訓 (The Bitter Lesson)

`§ 68` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/the-bitter-lesson/)

- **概念:** AIでは長い目で見ると、計算量とともに伸びる汎用手法が、人が作り込んだ知識に勝ってきた。
- **心得:** 予算が倍になったとき、勝手に良くなるほうに賭ける
- **メカニズム:** AI研究の70年を通じて勝ってきたのは、使える計算量に合わせてスケールする探索と学習で、その分野についての人間の知見を組み込んだ手法ではなかった。作り込んだ知識は短期的には役に立つが、長期的には天井になる。計算資源と違って、毎年安くなるわけではないからだ。
- **対立概念:** **計算資源はタダではない** — 予算が固定されていれば、使える手段が領域知識しかないことも多い。この教訓は分野がたどってきた流れを述べたもので、今四半期に何をすべきかを示すものではない。
- **判断の指針:** 知っていることを組み込むか、より多くのデータや計算から学ぶものを作るかで迷ったら、予算が倍になったときに手を加えなくても良くなるのはどちらかを考える。数年単位の取り組みなら、そちらに賭ける。
- **出典:** Richard S. Sutton『The Bitter Lesson』(2019 年 3 月 13 日)。 — [原典 ↗](https://web.archive.org/web/2024/http://www.incompleteideas.net/IncIdeas/BitterLesson.html)
- **関連:** [カーゴ・カルト・エンジニアリング (Cargo Cult Engineering)](./cognition.md#カーゴカルトエンジニアリング-cargo-cult-engineering) · [ムーアの法則 (Moore's Law)](./performance.md#ムーアの法則-moores-law)

## メトカーフの法則 (Metcalfe's Law)

`§ 69` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/metcalfes-law/)

- **概念:** ノードが一つ増えるたびに既存の全ノードの価値が上がり、価値は規模より速く増える。
- **心得:** プロダクトではつながりを増やし、チームでは減らす
- **メカニズム:** n ノードのネットワークには n(n−1)/2 通りの接続がありうるので、価値は n² に比例すると言われた。指数には異論があり、実際のネットワークには n log n のほうがよく合う。それでも形は変わらない。新しいノードは既存の全ノードに価値を足す。だからネットワークは滑らかには育たず、ある時点で一気に傾く。
- **対立概念:** **同じ二次関数はコストでもある** — 接続は利用者どうしでは資産だが、同僚どうしでは負債になる。ブルックスの法則はメトカーフの法則の符号を反転させたものだ。
- **判断の指針:** 他の利用者から価値が生まれるプロダクトでは、初期の労力を機能ではなく、参加者にとってすでに役に立つ最小のネットワークづくりに注ぐ。チームでは逆に、接続を減らす。
- **実例:** 2015年、中国科学院の研究者たちは、ネットワークの価値に関する4つの法則を、Tencent と Facebook の実際の財務データと利用者数で検証した。価値は利用者数の2乗に比例するというメトカーフの法則が、両社のデータに、検証したほかの法則よりよく当てはまった。論文はコストも規模の2乗で増えていたと報告している。ただしこれは二つのソーシャル基盤での当てはめで、Briscoe、Odlyzko、Tilly による n log n の反論は今も残っている。 [記録 ↗](https://doi.org/10.1007/s11390-015-1518-1)
- **出典:** Robert Metcalfe に帰される (1980 年頃)。n log n による批判は Bob Briscoe, Andrew Odlyzko & Benjamin Tilly『Metcalfe's Law is Wrong』(IEEE Spectrum, 2006 年 7 月)。 — [原典 ↗](https://en.wikipedia.org/wiki/Metcalfe%27s_law)
- **関連:** [ダンバー数 (Dunbar's Number)](./organization.md#ダンバー数-dunbars-number) · [ブルックスの法則 (Brooks' Law)](./organization.md#ブルックスの法則-brooks-law)

## 輪廻の輪 (Wheel of Reincarnation)

`§ 119` · システム · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/wheel-of-reincarnation/)

- **概念:** 主プロセッサから仕事を一つ引き取るために足したハードウェアは、安い機能追加を一段ずつ重ね、やがてそれ自体が汎用の計算機になる。するとその計算機に補助装置が付くか、仕事が主プロセッサに戻されるかして、同じ循環がもう一周始まる。
- **心得:** 補助装置への安い追加は、二台目の計算機への一歩と考える
- **メカニズム:** 1967年半ば、Myer と Sutherland はタイムシェアリングの計算機 SDS-940 につなぐ研究用ディスプレイの仕様を作り始めた。論文はその循環を一段ずつたどる。いちばん単純なディスプレイは、PDP-1 につないだ DEC Type 30 のように計算機本体のレジスタから点を打つだけで、そのあいだプロセッサは表示にかかりきりになる。「もう少しお金を出せば、ディスプレイ用のデータチャネルが買える」。これでプロセッサは手が空く。次に、チャネルが自分で画面を書き直せるようにジャンプ命令を足す。回路記号のように繰り返す部品を描くためにサブルーチンを足す。続いてプッシュダウンスタック、ライトペンやボタンに反応する条件分岐、番地を指定するロードとストアを足し、最後には割り込みの仕組みまで足す。割り込みについては「ここまでの出費を考えれば、大した額ではないはずだ」。どの段も実際の問題を解き、ほとんどの段が「もう少しお金を出せば」手に入る。そして「表示チャネルを作り込んでいった結果、それ自体がディスプレイ付きの汎用プロセッサになった」。「つまり、輪廻の輪をちょうど一周したのだ」。二周目も同じように始まる。新しいプロセッサの能力の大半は遊んでいて、静止した画面の書き直しに汎用プロセッサを縛るのはもったいない。だからそこにチャネルを足す。「ディスプレイプロセッサは単純に始まり、育って完全な計算機になる。すると二台目のプロセッサを産み、それがまた育ち始める」。著者らは「輪を何周も回ってから、ようやく何が起きているのかに気づいた」と認めている。彼らは Daniel Bobrow の考えに従い、自分たちのディスプレイプロセッサにはあえて番地指定のストア命令を持たせず、一つの原則を決めた。「汎用の計算能力は、目的が何であれ、システムの中央の資源から得るべきだ。その資源が足りないなら、計算能力を増やすべきなのはディスプレイではなくシステムのほうだ」。Jargon File の項目は戻り道も書いている。誰かが「構成の中に非対称なプロセッサを二つ抱えるのは非効率だと気づき、その機能を主 CPU に戻す。そこでまた循環が始まる」。輪はその後も回り続けている。2014年、GPU で動くコードのためのファイルシステム GPUfs の著者らは、自分たちの仕事を「輪廻の輪のまた一回転」だと書いた。
- **対立概念:** **ドメイン特化アーキテクチャ** — Myer と Sutherland の抜け出し方は、中央のシステムが足りなければいつでもそちらに計算能力を足せる、という前提に立っている。その前提はもう当てにできない。Hennessy と Patterson は、Dennard スケーリングとムーアの法則が終わった以上、「汎用プロセッサで大きな性能向上を続けられるとは、私たちの見るところ、とても考えにくい」と書く。Google の TPU 論文は「コスト、電力、性能の大きな改善は、いまやドメイン特化のハードウェアから来るしかないと、多くのアーキテクトが考えている」という一文で始まり、推論で同時期の CPU や GPU のおよそ15〜30倍の速さを報告した（CACM, 2019年。ISCA, 2017年）。
- **判断の指針:** オフロード用の装置、サイドカー、ゲートウェイに機能を足す前に、それが独自の制御の流れを持ち込まないかを確かめる。分岐、サブルーチン、スクリプト、スケジューラなどだ。持ち込むなら、なし崩しにせず意図して選ぶ。装置を狭い固定の機能にとどめるか、処理を汎用の側に戻してそちらの能力を増やすかだ。汎用の経路では許せるコストで目標に届かないと測って分かったら、専用の装置を作る。その場合も最小限にとどめる。
- **実例:** 2003年、HP Labs の Jeffrey Mogul は、ネットワークインタフェースの実装者が TCP の処理をホストの CPU から何度も引き取ろうとしては、ほとんど成功しなかった理由を検討した。トランスポートプロトコルを載せると NIC はずっと複雑になり、複雑さは市場に出るまでの時間を延ばす。そのあいだにムーアの法則が汎用 CPU を急速に速くするので、「複雑な専用 NIC チップは CPU の性能に追い越されうる」。論文が引く Mike O'Dell は、フロントエンドのプロセッサとやりとりするプロトコルが「引き取られるプロトコルと同じくらい複雑だった（実際にはもっと複雑なことも多かった）」と指摘している。Mogul は RDMA 用の NIC ならオフロードは正当化できると論じつつ、そこに普通の TCP 接続まで通したくなる誘惑には「抗わなければならない。NIC も、インタフェースも、ホスト OS への変更も複雑になりすぎるからだ」と釘を刺した。 [記録 ↗](https://www.usenix.org/legacy/events/hotos03/tech/full_papers/mogul/mogul.pdf)
- **出典:** T. H. Myer & I. E. Sutherland『On the Design of Display Processors』(Communications of the ACM 11(6), 1968)。輪廻の輪、一段ずつの循環、引用、輪から抜け出すための原則の出典。Mark Silberstein, Bryan Ford & Emmett Witchel『GPUfs: The Case for Operating System Services on GPUs』(Communications of the ACM 57(12), 2014)。「また一回転」の出典。Jargon File の「wheel of reincarnation」。主 CPU に戻す段の出典。対抗原理は John L. Hennessy & David A. Patterson『A New Golden Age for Computer Architecture』(Communications of the ACM 62(2), 2019) と、Norman P. Jouppi ほか『In-Datacenter Performance Analysis of a Tensor Processing Unit』(ISCA, 2017) から。事例は Jeffrey C. Mogul『TCP offload is a dumb idea whose time has come』(HotOS IX, 2003) による。Mogul 自身はこの用語を使っていない。サイドカーやゲートウェイに当てはめるのは本項の読みだ。 — [原典 ↗](https://doi.org/10.1145/363347.363368)
- **関連:** [エンドツーエンド原理 (End-to-End Arguments)](./distributed-systems.md#エンドツーエンド原理-end-to-end-arguments) · [最小パワーの原則 (Rule of Least Power)](./maintainability.md#最小パワーの原則-rule-of-least-power) · [ムーアの法則 (Moore's Law)](./performance.md#ムーアの法則-moores-law)
