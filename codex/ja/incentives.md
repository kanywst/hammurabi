<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[目次に戻る](../../translations/ja.md) · [English](../en/incentives.md)

# インセンティブ

[意思決定](./decision.md) (17 条) · [認知](./cognition.md) (11 条) · [見積り](./estimation.md) (5 条) · [システム](./systems.md) (12 条) · [分散システム](./distributed-systems.md) (12 条) · [性能](./performance.md) (8 条) · [保守性](./maintainability.md) (22 条) · [安全工学](./safety.md) (6 条) · [セキュリティ](./security.md) (3 条) · [組織](./organization.md) (19 条) · [インセンティブ](./incentives.md) (6 条) · [ヒューマンインタフェース](./interaction.md) (4 条) · [運用](./operations.md) (9 条)

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `14` | [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) | [インセンティブ](./incentives.md) | 数字を動かすことに報酬がつくと、その数字は実態を測らなくなる。 |
| `23` | [コブラ効果 (Cobra Effect)](#コブラ効果-cobra-effect) | [インセンティブ](./incentives.md) | 問題を減らすための報酬が、問題を増やす行動に報いてしまう。 |
| `55` | [ジェヴォンズのパラドックス (Jevons Paradox)](#ジェヴォンズのパラドックス-jevons-paradox) | [インセンティブ](./incentives.md) | 資源を安く使えるようにすると、かえって総使用量が増えることがある。 |
| `71` | [シャーキーの原理 (Shirky Principle)](#シャーキーの原理-shirky-principle) | [インセンティブ](./incentives.md) | 組織は、自分たちが存在する理由である問題を残そうとする。 |
| `130` | [インセンティブ両立性 (Incentive Compatibility)](#インセンティブ両立性-incentive-compatibility) | [インセンティブ](./incentives.md) | 共有の資源を、利用者が自分について申告した内容で配る仕組みでは、申告はいちばん得になる方向へずれていく。正直に申告することが各自にとって最善の手になっていない限り、そうなる。 |
| `131` | [共有地の悲劇 (Tragedy of the Commons)](#共有地の悲劇-tragedy-of-the-commons) | [インセンティブ](./incentives.md) | 誰にでも開かれ、誰も管理していない資源では、少し多く使った得は使った本人がすべて受け取り、費用は全員に薄く広がる。だから使う量は増え続け、やがて資源は全員にとって悪くなる。 |

## グッドハートの法則 (Goodhart's Law)

`§ 14` · インセンティブ · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/goodharts-law/)

- **概念:** 数字を動かすことに報酬がつくと、その数字は実態を測らなくなる。
- **心得:** 数字ではなく、数字が表しているはずの結果を見る
- **メカニズム:** Marilyn Strathern の言い方では「ある指標が目標になると、それは良い指標ではなくなる」。数字が役に立つのは、気にしている実態と一緒に動くからだ。数字に報酬がつくと、人は実態を変えずに数字だけを動かす安上がりな方法を見つける。「コミット数」で評価すれば、意味のない小さなコミットが量産される。
- **対立概念:** **バランスト・スコアカード** — それでも数字なしでは舵を取れない。まとめて操作するのが難しい複数の指標を、仕事そのものと並べて読めば、測るのをやめるよりも長く信号を保てる。
- **判断の指針:** 単一の指標で成果を評価しない。代わりの指標ではなく、システムが実際に出しているものを見る。
- **実例:** 2016年9月、米消費者金融保護局(CFPB)は Wells Fargo に1億ドルの制裁金を科した。銀行自身の分析で、顧客が承認していない可能性のある預金口座とクレジットカード口座が200万件以上、従業員によって開設されていたことがわかったからだ。CFPB はこの行為が販売目標と報酬のインセンティブに後押しされたもので、従業員は販売目標を達成すると報酬を得ていたとした。 [記録 ↗](https://www.consumerfinance.gov/about-us/newsroom/consumer-financial-protection-bureau-fines-wells-fargo-100-million-widespread-illegal-practice-secretly-opening-unauthorized-accounts/)
- **出典:** Charles Goodhart『Problems of Monetary Management: The U.K. Experience』(Papers in Monetary Economics, Reserve Bank of Australia, 1975)。元の法則の出典。よく引用される「指標が目標になると」の言い回しは Marilyn Strathern『'Improving ratings': audit in the British University system』(European Review, 1997) による。 — [原典 ↗](https://en.wikipedia.org/wiki/Goodhart%27s_law)
- **関連:** [コブラ効果 (Cobra Effect)](#コブラ効果-cobra-effect) · [シャーキーの原理 (Shirky Principle)](#シャーキーの原理-shirky-principle) · [エラーバジェット (Error Budget)](./operations.md#エラーバジェット-error-budget) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](./organization.md#善意ではなく仕組み-mechanisms-not-good-intentions) · [現地現物 (Genchi Genbutsu (Go and See))](./decision.md#現地現物-genchi-genbutsu-go-and-see) · [マクナマラの誤謬 (McNamara Fallacy)](./decision.md#マクナマラの誤謬-mcnamara-fallacy) · [トワイマンの法則 (Twyman's Law)](./cognition.md#トワイマンの法則-twymans-law) · [インセンティブ両立性 (Incentive Compatibility)](#インセンティブ両立性-incentive-compatibility)

## コブラ効果 (Cobra Effect)

`§ 23` · インセンティブ · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/cobra-effect/)

- **概念:** 問題を減らすための報酬が、問題を増やす行動に報いてしまう。
- **心得:** どの報酬も、問題を解かずに稼ぐ道がないか疑う
- **メカニズム:** 報奨金が支払われるのは問題の証拠に対してで、問題が消えたことに対してではない。そして証拠は、たいてい成果より安く作れる。Siebert はこの効果を、英領インドのデリーでコブラに懸賞金をかけたら養殖が始まったという逸話から名付けたが、この逸話には記録上の裏付けがない。記録に残っている例は1902年のハノイだ。フランス当局がネズミの尻尾に報奨金を出すと、人々は尻尾だけを切ってネズミを放し、繁殖させた。市外ではネズミの養殖まで始まった。報奨金をやめると、それまでに増やされた分が放たれ、問題は前より大きくなる。
- **対立概念:** **インセンティブはたいてい効く** — 報奨金や目標の多くは、意図した方向に行動を動かす。悪用されうるからといって成果に報いなければ、問題の解決に誰もお金を払わないままになる。
- **判断の指針:** インセンティブを作るたびに、問題を直さずに報酬を得る方法がないかを考える。できるなら証拠ではなく成果に支払い、終わらせ方を先に決めておく。
- **実例:** 京都議定書のクリーン開発メカニズム(CDM)では、冷媒 HCFC-22 を作る工場が、その製造で出る強力な温室効果ガス HFC-23 を破壊すると排出削減クレジットを得られた。Lambert Schneider が2011年に Climate Policy 誌で発表した研究によれば、こうした工場はクレジットを請求できない期間には HFC-23 の発生量がはっきり少なく、HCFC-22 の生産量もおもに CDM のルールで決まっているように見えた。Schneider は、この制度が HFC-23 を余計に生み出すゆがんだ動機を与えていると結論づけた。 [記録 ↗](https://ideas.repec.org/a/taf/tcpoxx/v11y2011i2p851-864.html)
- **出典:** Horst Siebert『Der Kobra-Effekt: Wie man Irrwege der Wirtschaftspolitik vermeidet』(DVA, 2001)。この効果の命名の出典。記録に残るハノイの例は Michael G. Vann『Of Rats, Rice, and Race: The Great Hanoi Rat Massacre』(French Colonial History, 2003) による。 — [原典 ↗](https://en.wikipedia.org/wiki/Perverse_incentive)
- **関連:** [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [ジェヴォンズのパラドックス (Jevons Paradox)](#ジェヴォンズのパラドックス-jevons-paradox) · [インセンティブ両立性 (Incentive Compatibility)](#インセンティブ両立性-incentive-compatibility)

## ジェヴォンズのパラドックス (Jevons Paradox)

`§ 55` · インセンティブ · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/jevons-paradox/)

- **概念:** 資源を安く使えるようにすると、かえって総使用量が増えることがある。
- **心得:** 安くすれば、使われる量は増えると見込む
- **メカニズム:** 資源を単位あたり安く使えるようになると実効価格が下がり、総消費量は減るどころか増えることがある。効率化で浮いた分は節約として残らず、さらなる利用に回る。
- **対立概念:** **反動に上限を設ける** — 効率化には割当、上限、価格シグナルを組み合わせ、節約分を実際に手元に残す。
- **判断の指針:** 計算資源、ストレージ、社内 API などを安くしたら、需要が大きく膨らむと見込む。全体として減ると決めつけず、反動を見込んで容量と予算を確保する。
- **実例:** サンディア国立研究所の Jeff Tsao らは、3世紀、6大陸、5つの照明技術にわたる照明のデータを集めた。効率が上がるたびに使う光の量が増え、照明に使う世界のエネルギーは100%のリバウンドを示した。効率化の分はすべて相殺され、照明のエネルギー消費は減らなかった。それでも著者らは照明技術の改良を進めるべきだとし、この結果が効率化は逆効果だという意味に誤読されていると述べている。 [記録 ↗](https://www.sandia.gov/-jytsao/energy/)
- **出典:** William Stanley Jevons『The Coal Question』(Macmillan, 1865) 第 7 章。「燃料を経済的に使うことが消費の減少に等しいと考えるのは、まったくの考え違いである」の出典。 — [原典 ↗](https://archive.org/details/in.ernet.dli.2015.224624)
- **関連:** [コブラ効果 (Cobra Effect)](#コブラ効果-cobra-effect) · [ヴィルトの法則 (Wirth's Law)](./performance.md#ヴィルトの法則-wirths-law)

## シャーキーの原理 (Shirky Principle)

`§ 71` · インセンティブ · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/shirky-principle/)

- **概念:** 組織は、自分たちが存在する理由である問題を残そうとする。
- **心得:** 解決役の組織には、「解けた」とは何かを問う
- **メカニズム:** ある問題を解くために作られた組織は、その問題が残り続けることで予算、人員、地位を得る。これが起きるのに、誰かが冷笑的である必要はない。チームを不要にする方向には、インセンティブが一度も向かないだけだ。時間が経つうちに、解決策はいつの間にか問題を残しておく理由に変わっていく。
- **対立概念:** **なくならない問題もある** — 長く続くチームをすべて自己保身だとみなすと、必要な保守をしているチームまでなくしてしまう。保守は、うまくいっているときほど目に見えない。
- **判断の指針:** 何かを直すために作ったチームやツールには、「直った」とはどういう状態か、いつそれを確かめるかを書き出しておく。自分たちが不要になる条件を説明できないプラットフォームチームは、自分たちの存続を目的にしている。
- **実例:** ProPublica は2019年10月、Intuit の社内文書をもとに、TurboTax を売るこの会社が20年にわたり米国の確定申告を無料で簡単にする提案に反対してきたと報じた。対象には政府が運営する無料の申告手段や、IRS が申告書を事前に記入しておく方式も含まれる。2007年の取締役会資料には「10年間、IRS の税務ソフトや ReturnFree Tax System を作る提案が出てきたが、すべて止めた」とある。ProPublica の見立てでは、面倒な手続きの手助けを売る会社が、その手続きを面倒なままにしようとしていた。 [記録 ↗](https://www.propublica.org/article/inside-turbotax-20-year-fight-to-stop-americans-from-filing-their-taxes-for-free)
- **出典:** Clay Shirky の言。Kevin Kelly『The Shirky Principle』(The Technium, 2010) で命名・引用された。 — [原典 ↗](https://kk.org/thetechnium/the-shirky-prin/)
- **関連:** [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [ピーターの法則 (Peter Principle)](./organization.md#ピーターの法則-peter-principle)

## インセンティブ両立性 (Incentive Compatibility)

`§ 130` · インセンティブ · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/incentive-compatibility/)

- **概念:** 共有の資源を、利用者が自分について申告した内容で配る仕組みでは、申告はいちばん得になる方向へずれていく。正直に申告することが各自にとって最善の手になっていない限り、そうなる。
- **心得:** 自己申告を信じる前に、ずらすと何が得かを問う
- **メカニズム:** Hurwicz は経済のメカニズムを、メッセージのやりとりとして捉えた。参加者ははじめ、それぞれ自分のことしか知らず、メッセージを送る。決まった規則が、全員のメッセージから結果を決める。2007年の選考委員会は、その落とし穴をはっきり書いている。「エージェントが真実を語るという前提はない。真実を語るのは、それが自分の利益になるときだけだ」。Samuelson は公共財についてこれに気づいていた。「誰にとっても、偽りの信号を送ることが利己的な利益になる」。Hurwicz 自身もノーベル賞講演で、そうしたメカニズムの一つについての Samuelson の指摘を定式化し、「ほかの全員が真実を告げていて、いまあなたの番なら、たいていは自分の選好を偽ったほうが得をする」と書いている。この誘惑を消す性質を持ち込んだのは、Hurwicz の1972年の論文だ。委員会の言い方では、自分の私的な情報を正直に報告することがどの参加者にとっても支配戦略になっているとき、そのメカニズムはインセンティブ両立的だという。スケジューラ、クォータの仕組み、重大度の欄はどれもこの種のメカニズムで、自分に何が要るかを知っているのは申請を書く本人だけだ。グッドハートの法則の指標と違い、ここでの数字は申告する本人しか知らない私的な情報で、割り当てを決める前に誰かが確かめることはできない。DRF の著者らはクラウド運用者から聞いた話をもとに、「利用者がスケジューラを操作しようとするのはよくあることだ」と書く。Yahoo! のある Hadoop MapReduce データセンターでは、map のスロットが混んでいると気づいた利用者が、自分のジョブをすべて長い reduce フェーズとして投入し、MapReduce が map フェーズでやる仕事をその中で自前でこなした。高い利用率を約束できる利用者にだけ専用マシンを与えた別の大手検索企業では、利用者が利用率をかさ上げするためにコードのあちこちへ無限ループを仕込んだ。直すのは利用者ではなく規則のほうだ。「DRF は耐戦略的だ。利用者が要求について嘘をついても、自分の割り当てを増やせない」。Savage らは TCP の直し方を示し、「受信側は不正をしても転送速度を下げることしかできず、不正をする動機がなくなる」ようにした。正直さにも代価がある。委員会によれば、Hurwicz は同じ論文で、いくつかの弱い仮定のもとで、標準的な交換経済では、参加して損をする人を出さないインセンティブ両立的なメカニズムで、パレート最適な結果を出せるものはないことも証明した。
- **対立概念:** **互恵による協力** — 同じ相手とまた付き合うことになるなら、協力を強制する規則がなくても、協力は続きうる。Axelrod と Hamilton は、「互恵にもとづく協力」である TIT FOR TAT がいったん定着すれば、「互いに関わる個体がふたたび出会う確率 w が十分に大きい限り、どんな突然変異の戦略の侵入にも耐えられる」ことを示した。一方で「二度と出会わない」二者にとっては、常に裏切るのが唯一の解だ。本項の読みでは、毎週顔を合わせる数チームでクラスタを分け合うなら、仕組みを作るより、申告をそのまま受けて水増しには次の回で応えるほうが安くつく（Science, 1981年）。
- **判断の指針:** 利用者が申告し、それで取り分が決まる数字をすべて書き出す。CPU とメモリの要求量、クォータ、ジョブの優先度、チケットの重大度などだ。それぞれについて、多めに申告すると何が得かを考え、多めに申告した本人に代価がかかるようにする。クォータは使った量でなく要求した量で差し引く。要求したまま使っていない分は回収する。申告された数字を信じるのでなく、実際の使用量を測る。割り当ての規則は、多く求めた人ほど得をするものより、DRF のように嘘をついても得をしないものを選ぶ。インターネット上の受信側のように、利用者が匿名か遠い相手なら、申告はずらされると考える。毎週顔を合わせる数チームで資源を分け合うなら、耐戦略的な仕組みまでは作らない。申告はそのまま受け、実際の使用量を一緒に見て、水増しがあれば次の場で取り上げる。水増しすれば次の回で本人が損をする形にしておく。
- **実例:** Google が2015年に発表したクラスタ管理システム Borg の論文によれば、Google は必要以上のクォータを買わないよう利用者に勧めているが、将来の不足に備えられるので多くの利用者は買いすぎる。Google は低い優先度のクォータを売りすぎることで、これに対応している。タスクが実際に使うより多くの資源を要求する利用者もいる。要求より多くの RAM やディスクを使ったタスクを、Borg はふつう強制終了するからだ。初期の Borg はタスクの隔離が弱く、一部の利用者は自分のタスクの隣に置かれるタスクを減らすために資源の要求をかさ上げし、利用率を下げた。資源の回収で余った分の一部は取り戻せたが、すべてではなかった。 [記録 ↗](https://research.google.com/pubs/archive/43438.pdf)
- **出典:** Leonid Hurwicz「On informationally decentralized systems」、C. B. McGuire & R. Radner 編『Decision and Organization』(North-Holland, 1972)。インセンティブ両立性の概念と不可能性の結果の出典で、本項はスウェーデン王立科学アカデミーの賞選考委員会『Mechanism Design Theory: Scientific background on the Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel 2007』(2007年10月15日) の要約による。定義、"There is no presumption that the agents will tell the truth"、Samuelson の引用も同じ文書から。Leonid Hurwicz『But Who Will Guard the Guardians?』(ノーベル賞講演, 2007年12月8日)。"you will in general gain by misrepresenting your preferences" の出典。Ali Ghodsi, Matei Zaharia, Benjamin Hindman, Andy Konwinski, Scott Shenker & Ion Stoica『Dominant Resource Fairness: Fair Allocation of Multiple Resource Types』(NSDI, 2011)。Yahoo! と検索企業の話、耐戦略性の出典。Stefan Savage, Neal Cardwell, David Wetherall & Tom Anderson『TCP Congestion Control with a Misbehaving Receiver』(ACM SIGCOMM Computer Communication Review 29(5), 1999)。不正の動機をなくす TCP の改変の出典。Abhishek Verma, Luis Pedrosa, Madhukar Korupolu, David Oppenheimer, Eric Tune & John Wilkes『Large-scale cluster management at Google with Borg』(EuroSys, 2015)。事例の出典。対抗原理は Robert Axelrod & William D. Hamilton『The Evolution of Cooperation』(Science 211(4489), 1981) から。 — [原典 ↗](https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2007.pdf)
- **関連:** [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [コブラ効果 (Cobra Effect)](#コブラ効果-cobra-effect) · [共有地の悲劇 (Tragedy of the Commons)](#共有地の悲劇-tragedy-of-the-commons) · [エンドツーエンド原理 (End-to-End Arguments)](./distributed-systems.md#エンドツーエンド原理-end-to-end-arguments)

## 共有地の悲劇 (Tragedy of the Commons)

`§ 131` · インセンティブ · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/tragedy-of-the-commons/)

- **概念:** 誰にでも開かれ、誰も管理していない資源では、少し多く使った得は使った本人がすべて受け取り、費用は全員に薄く広がる。だから使う量は増え続け、やがて資源は全員にとって悪くなる。
- **心得:** ルールのない共有資源は、使いすぎられると見ておく
- **メカニズム:** Hardin は William Forster Lloyd の1833年の小冊子から筋書きを借り、「誰にでも開かれた牧草地を思い浮かべてほしい」と書き出した。牛飼いはそれぞれ、牛をもう一頭増やすと自分にどれだけ得かを考える。売った代金はすべて自分のものなので、得はほぼ +1 になる。だが「過放牧の影響は牛飼い全員で分け合う」ので、その牛飼いが負う損は「-1 のほんの一部にすぎない」。どの牛飼いも同じ答えにたどり着き、「共有地での自由は、全員に破滅をもたらす」。汚染は同じ計算の裏返しだ。共有地に流した廃棄物の費用のうち自分が負う分は、先に処理する費用より小さい。控えるよう頼むだけでは、頼みを聞かない者が得をする。「自発的な税は良心のない者を利するとわかっているから、私たちは強制的な税を受け入れる」。Hardin は私有財産「あるいはそれに形の上で似たもの」のほかに、「影響を受ける人々の大多数が合意した、相互の強制」を処方に挙げ、手本にパーキングメーターを使った。「禁止ではなく、注意深く傾けた選択肢」を差し出す。1998年に Hardin は、批判の文献から判断すると、元の論文の「いちばん重い誤り」は「管理されていない」という形容詞を落としたことだったと書いた。共有の CI ランナー、ステージングのデータベース、チームのクラウドアカウント、無料の公開 API も、誰も管理していなければ同じように動く。ジョブもクエリもクローラも、速くなった分は自分のものにし、費用はほかの全員に広げる。NTP Pool Project は、自分たちが2003年に始まったのは「人気の NTP サーバで資源の消費が急速に増え、それらのサーバが運用をやめていくという問題への対応」だったと書いている。
- **対立概念:** **コモンズを治める** — 互いに話し合える利用者は、持ち主や規制する役所がいなくても、共有の資源を自分たちで治めることが多い。Ostrom は「取調官は、囚人どうしが話せないようわざと引き離しておく。共有資源の利用者には、そんな制約はない」と書く。彼女のチームが分析した事例研究について、彼女は「自分たちで組織した仕組みではどれも」利用者が誰が使えるかの境界のルール、資源から得られる分の分け方のルール、監視、地元での制裁を自ら作っていたと書く。人々が「互いを知らず、うまく話し合えない」場合には、悲観的な予測が「かなりの支持」を得た（ノーベル賞講演, 2009年）。
- **判断の指針:** 共有の資源（CI ランナー、ステージング環境、共有データベース、チームのクラウドアカウント、公開 API）ごとに、ルールを決めるのが誰かをはっきりさせ、三つのルールを書く。誰が使えるか。一人が一度にどれだけ取れるか（クォータ、レート制限、同時実行数の上限）。超えた人がどうなるか。罰は軽く始め、繰り返すほど重くする。使用量はチームやクライアントごとに見えるようにし、費用が原因を作った側にかかるようにする。大口の外部利用者には、NTP Pool がベンダーゾーンでやっているように、専用のキーかエンドポイントを渡す。利用者が互いに話し合える数チームなら、ルールは上から渡さず一緒に書いてもらう。クローラや出荷済みの機器のように、利用者が匿名か外部なら、エンドポイントを公開する前に自分で上限を決める。
- **実例:** 2025年4月、Wikimedia Foundation は、2024年1月以降マルチメディアのダウンロードに使われる帯域が50%増え、その多くは AI モデルに画像を与えるために Wikimedia Commons を収集する自動プログラムによるものだと報告した。配信がいちばん高くつくコアデータセンターまで届くトラフィックの少なくとも65%がボットからで、ページビュー全体ではボットの割合は約35%にすぎない。記事によれば、底上げされた平常時の負荷のせいで急増に対応する余裕が減っている。2024年12月に Jimmy Carter が亡くなったあとは、多くの人が1980年の Ronald Reagan との討論会の1時間半の動画を再生してネットワークのトラフィックが平常の倍になり、約1時間、Wikimedia のインターネット接続のいくつかが完全に埋まった。Foundation はこれを「コンテンツは無料だが、インフラは無料ではない」とまとめ、自動的なコンテンツの消費に境界を設ける取り組みを始めた。 [記録 ↗](https://diff.wikimedia.org/2025/04/01/how-crawlers-impact-the-operations-of-the-wikimedia-projects/)
- **出典:** Garrett Hardin『The Tragedy of the Commons』(Science 162(3859), 1968)。牧草地、牛飼いの損得の計算、汚染、自発的な税、相互の強制、パーキングメーターの出典。この論文の主題は人口の増加で、そこでは「産む自由を手放す」ことを説いている。本項が使うのは共有地のモデルだけだ。Hardin は、筋書きを William Forster Lloyd の1833年の小冊子から借りたと書いている。Garrett Hardin「Extensions of "The Tragedy of the Commons"」(Science 280(5364), 1998)。抜け落ちた "unmanaged" という語の出典。NTP Pool Project「The NTP Pool for vendors」(ntppool.org)。プールが始まった理由とベンダーゾーンの出典。Birgit Mueller, Chris Danis & Giuseppe Lavagetto (Wikimedia Foundation)「How crawlers impact the operations of the Wikimedia projects」(Diff, 2025年4月1日)。事例の出典。対抗原理は Elinor Ostrom『Beyond Markets and States: Polycentric Governance of Complex Economic Systems』(ノーベル賞講演, 2009年12月8日) から。講演は著書『Governing the Commons』(Cambridge University Press, 1990) の設計原理の改訂版も挙げている。「互いを知らず」の一文は、講演が引く Elinor Ostrom, Roy Gardner & James Walker『Rules, Games, and Common-Pool Resources』(University of Michigan Press, 1994) の言葉。 — [原典 ↗](https://doi.org/10.1126/science.162.3859.1243)
- **関連:** [インセンティブ両立性 (Incentive Compatibility)](#インセンティブ両立性-incentive-compatibility) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](./organization.md#善意ではなく仕組み-mechanisms-not-good-intentions) · [傍観者効果 (Bystander Effect)](./organization.md#傍観者効果-bystander-effect)
