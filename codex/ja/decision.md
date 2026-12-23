<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

[目次に戻る](../../translations/ja.md) · [English](../en/decision.md)

# 意思決定

[意思決定](./decision.md) (17 条) · [認知](./cognition.md) (11 条) · [見積り](./estimation.md) (5 条) · [システム](./systems.md) (12 条) · [分散システム](./distributed-systems.md) (13 条) · [性能](./performance.md) (8 条) · [保守性](./maintainability.md) (22 条) · [安全工学](./safety.md) (6 条) · [セキュリティ](./security.md) (3 条) · [組織](./organization.md) (20 条) · [インセンティブ](./incentives.md) (6 条) · [ヒューマンインタフェース](./interaction.md) (4 条) · [運用](./operations.md) (9 条)

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `01` | [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) | [意思決定](./decision.md) | やり直せる決定にまで、やり直せない決定と同じ慎重さを払ってしまう。 |
| `16` | [サンクコストの誤謬 (Sunk Cost Fallacy)](#サンクコストの誤謬-sunk-cost-fallacy) | [意思決定](./decision.md) | すでに注ぎ込んだ分が惜しくて、失敗しているプロジェクトに投資し続ける。 |
| `20` | [パレートの法則 (Pareto Principle)](#パレートの法則-pareto-principle) | [意思決定](./decision.md) | 結果の大半は少数の原因から生まれる。たとえば、バグは一部のモジュールに集中する。 |
| `75` | [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) | [意思決定](./decision.md) | 解決策から始めると、誰も必要としないものを作ることが多い。発表文から始めれば早く気づける。 |
| `76` | [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit) | [意思決定](./decision.md) | 全員の同意を待つより、決めて実行し、誤りなら軌道修正するほうが速いことが多い。 |
| `91` | [退屈な技術を選べ (Choose Boring Technology)](#退屈な技術を選べ-choose-boring-technology) | [意思決定](./decision.md) | 不慣れな技術を採り入れるたびに、未知の故障モードと恒久的な運用コストが付いてくる。チームが抱えられる数は多くない。 |
| `96` | [スライドではなく文章で (Narratives, Not Slides)](#スライドではなく文章で-narratives-not-slides) | [意思決定](./decision.md) | スライドと箇条書きに縮めた議論は、論点どうしのつながりを失う。文章なら露わになったはずの穴や警告が、気づかれないままレビューを通り抜ける。 |
| `98` | [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) | [意思決定](./decision.md) | 報告をもとに下す判断は、実際に起きていることから離れていく。要約が一段挟まるたびに、その形式に収まらなかった細部が落ちるからだ。 |
| `99` | [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](#信頼度で重みづけする意思決定-believability-weighted-decisions) | [意思決定](./decision.md) | 集団がどの意見も同じ一票と数えたり、役職に従ったりすると、実際にそれをやったことのある人が、やったことのない人に多数決で負ける。 |
| `107` | [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay) | [意思決定](./decision.md) | 仕事は大きさや勘、声の大きさで並べられ、待たせた週ごとに失う価値は数えられない。だから一番価値のある仕事が、目立つだけの仕事の後ろで待たされることが多い。 |
| `108` | [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment) | [意思決定](./decision.md) | 早く決めすぎると推測がそのまま設計として固まる。待ちすぎると選択肢が黙って消え、誰も決めないまま成り行きで決まってしまう。 |
| `109` | [プレモーテム (Pre-Mortem)](#プレモーテム-pre-mortem) | [意思決定](./decision.md) | すでに決まった計画に疑問を持つ人は、黙っていることが多い。失敗はもう起きたことにして、その理由を説明してもらうと、疑問が表に出てくる。 |
| `110` | [厄介な問題 (Wicked Problems)](#厄介な問題-wicked-problems) | [意思決定](./decision.md) | 問題によっては、何が問題かを見極めることと解決策を選ぶことが同じ作業になる。だから設計を始める前に要求を固めることはできず、ここで終わりという地点もない。 |
| `111` | [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail) | [意思決定](./decision.md) | 大手 Web 企業のオンライン対照実験では、チームが自分たちでふるいにかけた後のアイデアでも、測ってみると大半は効果がないか逆効果で、どれがそうかを専門家が事前に見分けるのも苦手なことが多い。 |
| `114` | [マクナマラの誤謬 (McNamara Fallacy)](#マクナマラの誤謬-mcnamara-fallacy) | [意思決定](./decision.md) | 判断は数えられるものに寄っていき、やがて数えられないものは存在しないかのように扱われる。 |
| `132` | [最適化者の呪い (Optimizer's Curse)](#最適化者の呪い-optimizers-curse) | [意思決定](./decision.md) | 誤差のある見積りをいくつか並べていちばん良く見えるものを選ぶと、どの見積りも正直に出したものでも、勝った案の見積りは高めに偏る。だから選んだ案は平均すると、選ぶ決め手になった数字に届かない。 |
| `134` | [ラフコンセンサスと動くコード (Rough Consensus and Running Code)](#ラフコンセンサスと動くコード-rough-consensus-and-running-code) | [意思決定](./decision.md) | 命令できる人のいない集団が設計を頭数で決めると、正しい技術的な反対が、答えをもらえないまま数で負けることがある。欠陥は設計に残る。 |

## タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)

`§ 01` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/type-1-vs-type-2-decisions/)

- **概念:** やり直せる決定にまで、やり直せない決定と同じ慎重さを払ってしまう。
- **心得:** 確信の度合いより先に、やり直せるかを問う
- **メカニズム:** Bezos の手紙は組織について論じている。会社は大きくなるにつれ、取り返しのつかない決定（タイプ1）向けの重い手順を、やり直せる決定（タイプ2）も含めたほとんどの決定に使うようになる。手紙によれば、その結果は「遅さ、考えなしのリスク回避、実験の不足、そしてその帰結としての発明の減少」だ。
- **対立概念:** **隠れた一方通行のドア** — やり直せるように見えて実はやり直せない決定は多い（公開 API、ディスクに書いたデータ形式、顧客に告知した価格）。こうした決定を速く通すと、取り消せない約束を世に出してしまう。
- **判断の指針:** 議論の予定を組む前に、その決定がどちらの種類かを見極める。1スプリント以内に、受け入れられるコストでやり直せるなら、一人か少人数が今週中に決める。完全なレビューは、永続化するデータ、公開インタフェース、セキュリティ、顧客にすでに約束したことに関わる決定に限る。
- **出典:** Jeff Bezos『2015 年 株主への手紙』(Amazon.com, Inc., 2016 年 4 月提出)。"Type 1 / Type 2 decisions" という枠組みの出典。1997 年の手紙は「Day 1」の手紙で、この枠組みは含まれていない。 — [原典 ↗](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm)
- **関連:** [サンクコストの誤謬 (Sunk Cost Fallacy)](#サンクコストの誤謬-sunk-cost-fallacy) · [パーキンソンの法則 (Parkinson's Law)](./organization.md#パーキンソンの法則-parkinsons-law) · [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit) · [スライドではなく文章で (Narratives, Not Slides)](#スライドではなく文章で-narratives-not-slides) · [テストオラクル問題 (Test Oracle Problem)](./maintainability.md#テストオラクル問題-test-oracle-problem) · [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment)

## サンクコストの誤謬 (Sunk Cost Fallacy)

`§ 16` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/sunk-cost-fallacy/)

- **概念:** すでに注ぎ込んだ分が惜しくて、失敗しているプロジェクトに投資し続ける。
- **心得:** 使ったコストではなく、この先の見込みで決める
- **メカニズム:** プロジェクトを止めると、使ったお金は「投資」から「損失」に変わり、誰かがその損失を公に認めなければならない。続ければ認めるのを先送りでき、自分が正しかったと証明される望みも残る。Arkes と Blumer は、自分のお金で劇場のチケットを買う人にもこの効果を見つけた。定価で買った人は、割引で買った人よりも多く劇場に足を運んだ。
- **対立概念:** **J カーブ** — 価値あるプロジェクトの多くは、途中でいちばん悪く見える。最初の谷で何でも打ち切るチームは、何も完成させられない。過去の投資は判断材料にならないが、完成までに残るコストは小さいかもしれない。
- **判断の指針:** 「今日、何も投資していない状態から始めるとしたら、この道を選ぶか」と問う。選ばないなら、やめる。
- **出典:** Hal R. Arkes & Catherine Blumer『The Psychology of Sunk Cost』(Organizational Behavior and Human Decision Processes, 1985)。 — [原典 ↗](https://doi.org/10.1016/0749-5978(85)90049-4)
- **関連:** [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](./estimation.md#時間を固定しスコープを変える-fixed-time-variable-scope) · [マム効果 (Mum Effect)](./organization.md#マム効果-mum-effect)

## パレートの法則 (Pareto Principle)

`§ 20` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/pareto-principle/)

- **概念:** 結果の大半は少数の原因から生まれる。たとえば、バグは一部のモジュールに集中する。
- **心得:** 効いている少数の原因を見つけて、そこから手をつける
- **メカニズム:** 原因が均等に散らばることはめったにない。Pareto はイタリアの土地所有でこれに気づき、Juran は品質管理に一般化して「重要な少数と些細な多数」と呼んだ。ソフトウェアでも、欠陥や負荷、問い合わせは一部のモジュール、エンドポイント、顧客に集中しやすい。比率がちょうど80対20になることはまれだが、偏りはたいてい大きいので、均等に手をかけるより順位を付けて取り組むほうが効果が大きい。
- **対立概念:** **ロングテール** — 小さな原因も数が多ければ、少数の大きな原因を合計で上回ることがある。可用性やセキュリティでは、後回しにしたまれな経路から障害や侵害が起きる。
- **判断の指針:** 品質改善を始める前に、直近の四半期の欠陥やインシデントの件数でモジュールを並べ、上から手を付ける。重要な少数は入れ替わるので、順位は四半期ごとに付け直す。
- **実例:** 約10億台のマシンから集まるクラッシュ報告をもとにした Microsoft の2009年の SOSP 論文は、Windows Error Reporting のエラー報告が「パレート分布に従い、少数のバグが報告の大半を占める」と述べている。Windows Vista では上位500のバケットが全エラー報告の65%を占め、件数順に並べると報告の最初の4分の1は全バケットの1%にはるかに満たない数から来ていた。 [記録 ↗](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/sosp153-glerum-web.pdf)
- **出典:** Vilfredo Pareto『Cours d'Économie Politique』(1896)。品質工学への応用は Joseph M. Juran『Quality Control Handbook』(1951)。 — [原典 ↗](https://en.wikipedia.org/wiki/Pareto_principle)
- **関連:** [早すぎる最適化 (Premature Optimization)](./performance.md#早すぎる最適化-premature-optimization) · [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay)

## ワーキング・バックワーズ (Working Backwards)

`§ 75` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/working-backwards/)

- **概念:** 解決策から始めると、誰も必要としないものを作ることが多い。発表文から始めれば早く気づける。
- **心得:** 顧客が何を得るか言えないうちは、作り始めない
- **メカニズム:** エンジニアは作れるものから考え始め、顧客は後から探しがちだ。コードを書く前にプレスリリースを書くと、誰が顧客で、どんな問題を抱え、既存の手段がなぜ駄目なのかを、顧客自身の言葉で書かざるを得なくなる。その一枚が書きにくいなら、製品の輪郭がぼやけている。紙一枚を書き直すほうが、製品を作り直すよりずっと安い。
- **対立概念:** **作って学ぶ** — 顧客が紙の上では判断できないもの（新しいプラットフォーム、基盤の変更、前例のないもの）では、磨いたプレスリリースより安い試作品のほうが多くを教えてくれる。
- **判断の指針:** プロジェクトを始める前に、顧客向けのプレスリリース一枚と FAQ を書き、チームでレビューする。最初の段落で顧客とその問題を言えないなら、作り始めない。
- **出典:** Werner Vogels『Working Backwards』(All Things Distributed, 2006)。Amazon の CTO がプレスリリースから書き始める手順を説明したもの。「プレスリリースが書きにくいなら、その製品はたぶんひどい」は Ian McAllister の Quora の回答「What is Amazon's approach to product development and product management?」から。PR/FAQ の全体像は Colin Bryar & Bill Carr『Working Backwards』(St. Martin's Press, 2021)。 — [原典 ↗](https://www.allthingsdistributed.com/2006/11/working_backwards.html)
- **関連:** [XY問題 (XY Problem)](./cognition.md#xy問題-xy-problem) · [YAGNI (YAGNI)](./maintainability.md#yagni-yagni) · [スライドではなく文章で (Narratives, Not Slides)](#スライドではなく文章で-narratives-not-slides) · [プレモーテム (Pre-Mortem)](#プレモーテム-pre-mortem) · [厄介な問題 (Wicked Problems)](#厄介な問題-wicked-problems) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail)

## 反対してもコミットする (Disagree and Commit)

`§ 76` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/disagree-and-commit/)

- **概念:** 全員の同意を待つより、決めて実行し、誤りなら軌道修正するほうが速いことが多い。
- **心得:** 反対は一度きっちり言い、戻せない決定以外は乗る
- **メカニズム:** 合意を求める集団では、決定はいちばんしつこい懐疑派の速さでしか進まない。しかも議論も終盤になると、正解はどのみち分からないことが多い。議論に負けた反対者が、決まった方針を中途半端にしか実行しないこともあり、そうなるとどちらが正しかったにせよ結果は悪くなる。「同意するか」と「コミットするか」を分ければ、反対は言い尽くしたうえで、実行には全力を注げる。
- **対立概念:** **集団浅慮** — コミットを重んじる文化では、人は早いうちに反対するのをやめるようになる。黙って従う人が増えると、誤りに気づけたはずの異論が表に出てこない。
- **判断の指針:** 反対意見は一度だけ、理由を添えて全部言う。そのうえで「反対だがコミットする」と言い、自分の案だったつもりで実行する。立場が上の人も同じようにする。チームに自分を説得させるのではなく、チームの判断を後押しする。ただし取り返しのつかない決定や、安全・倫理上のリスクがある決定では、黙ってコミットせずエスカレーションする。
- **出典:** Jeff Bezos『2016 年 株主への手紙』(Amazon.com, Inc., 2017 年)。"use the phrase 'disagree and commit'" と Amazon Studios の例。語句自体は Amazon 以前からある。Karen Southwick『High Noon』(1999) は Sun Microsystems の Scott McNealy がこの語を使っていたと記している。Andy Grove の伝記を書いた Richard Tedlow は、Grove 時代の Intel の文化の一部として "constructive confrontation" と並べて "disagree and then commit" を挙げている (「Andy Grove: A Biographer's Tale」『HBS Working Knowledge』2006)。Netflix のカルチャーメモ (jobs.netflix.com の現行版) も "disagree then commit" という同じ決まりを "informed captain" のモデルの中で使う。重要な決定はそれぞれ名指しされた一人が、"farming for dissent" (異論を集めること) を経て下す。 — [原典 ↗](https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders)
- **関連:** [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [パーキンソンの凡俗法則 (Law of Triviality)](./organization.md#パーキンソンの凡俗法則-law-of-triviality) · [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](#信頼度で重みづけする意思決定-believability-weighted-decisions) · [統制ではなく文脈を (Context, Not Control)](./organization.md#統制ではなく文脈を-context-not-control) · [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment) · [ラフコンセンサスと動くコード (Rough Consensus and Running Code)](#ラフコンセンサスと動くコード-rough-consensus-and-running-code) · [離脱としてのフォーク (Fork as Exit)](./organization.md#離脱としてのフォーク-fork-as-exit)

## 退屈な技術を選べ (Choose Boring Technology)

`§ 91` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/choose-boring-technology/)

- **概念:** 不慣れな技術を採り入れるたびに、未知の故障モードと恒久的な運用コストが付いてくる。チームが抱えられる数は多くない。
- **心得:** 新しい技術は、差がつくところにだけ使う
- **メカニズム:** 技術のコストの大半はリリース後に払う。システムを何年も安定して動かし続けるコストは、作る段階で得た便利さよりはるかに大きい。成熟した道具は、誰かがすでに落とし穴を踏んでいるので壊れ方がよく分かっている。新しい道具では「知らないことすら知らない」領域が広く、チームはそれを本番で見つけることになる。一つ増えるたびに、監視し、扱える人を採用し、パッチを当て続けなければならない対象が増え、目新しさが消えてもそのコストは残る。だから新しさは自由に選べるものではなく予算だ。McKinley は、どの会社にもイノベーショントークンはおよそ三枚しかないとする。
- **対立概念:** **目的への適合** — 退屈な技術を選ぶとは、新しいものを決して入れないことではない。今の技術スタックでは本当に仕事ができないなら、無理に使い続けるほうがトークン一枚より高くつく。まったく変わらないスタックは、誰も触りたがらないレガシーになる。
- **判断の指針:** 言語、データストア、フレームワークを足す前に、今動かしているもので同じ仕事をするには何が要り、なぜそれでは足りないのかを書き出す。そのうえで、一つのチームの中ではなく、それを運用することになる全員で決める。新しい技術は、製品を他と差別化する場所にだけ使う。何かを採り入れるなら、それが置き換えるものを廃止する計画も立てる。
- **出典:** Dan McKinley『Choose Boring Technology』(mcfunley.com, 2015)。"every company gets about three innovation tokens" の出典。Etsy 在籍時の経験に基づく。 — [原典 ↗](https://mcfunley.com/choose-boring-technology)
- **関連:** [KISS の原則 (KISS Principle)](./maintainability.md#kiss-の原則-kiss-principle) · [リンディ効果 (Lindy Effect)](./systems.md#リンディ効果-lindy-effect)

## スライドではなく文章で (Narratives, Not Slides)

`§ 96` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/narratives-not-slides/)

- **概念:** スライドと箇条書きに縮めた議論は、論点どうしのつながりを失う。文章なら露わになったはずの穴や警告が、気づかれないままレビューを通り抜ける。
- **心得:** 重い決定は、箇条書きではなく文章で書く
- **メカニズム:** 箇条書きは主張を並べるが、主張どうしのつながりは書かない。どの点がどの点に支えられ、どれがいちばん重要なのかが抜け落ちる。分析をスライドに収めようとすると、穴や警告を示すはずの推論から先に削られ、組織の階層を一段上がるたびにまた縮められる。スペースシャトル・コロンビア号の事故を調べた委員会は、こうして情報は「必ず失われる」と指摘した。文章で書くと、書き手はつながりを言葉にせざるを得ない。会議の冒頭に全員が黙って読めば、発表者の話しぶりではなく、同じ文面をもとに議論できる。代わりに時間がかかる。Bezos によれば、よいメモには一週間以上かかることもある。だから割に合うのは、その一週間に見合う決定だけだ。
- **対立概念:** **包括的なドキュメントよりも動くソフトウェア** — 動くコードのほうが文章より早く設計上の問いに答えを出せるなら、先に書く文書は推測を一週間かけて書き留めるだけになる。実のところ実装手順書でしかない設計文書は、そもそも書かない。
- **判断の指針:** 取り消すのに高くつく決定や、チームの外の人の承認が要る決定は、数ページの文章で提案する。問題、検討した選択肢、トレードオフ、推奨案を書く。レビューは全員が黙って読むところから始め、それから議論する。取り消しやすい変更や、簡単な試作で答えが出る問いには書かない。試作を作る。
- **出典:** Jeff Bezos『2017 年 株主への手紙』(Amazon.com, Inc., 2018 年)。"We don't do PowerPoint (or any other slide-oriented) presentations at Amazon. Instead, we write narratively structured six-page memos."、会議の冒頭に黙って読むこと、メモに "a week or more" かかりうることの出典。Columbia Accident Investigation Board『Report』第 1 巻 (2003) 第 7 章「Engineering by Viewgraphs」。"When engineering analyses and risk assessments are condensed to fit on a standard form or overhead slide, information is inevitably lost." の出典。Malte Ubl『Design Docs at Google』(industrialempathy.com, 2020)。エンジニアリングでの形と、設計文書が "really implementation manuals" になっているなら、そもそも要らなかったしるしだという指摘の出典。対抗原理は『アジャイルソフトウェア開発宣言』(2001) から。 — [原典 ↗](https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders)
- **関連:** [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [知識の呪い (Curse of Knowledge)](./cognition.md#知識の呪い-curse-of-knowledge) · [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [プログラミングは理論の構築である (Programming as Theory Building)](./maintainability.md#プログラミングは理論の構築である-programming-as-theory-building)

## 現地現物 (Genchi Genbutsu (Go and See))

`§ 98` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/genchi-genbutsu/)

- **概念:** 報告をもとに下す判断は、実際に起きていることから離れていく。要約が一段挟まるたびに、その形式に収まらなかった細部が落ちるからだ。
- **心得:** 要約を信じる前に、現物を自分の目で見る
- **メカニズム:** 報告は、何を入れるかを選んだ誰かが、問題が起きる前に決まっていた区分に沿って書く。だから肝心の異常が、平均にならされたり書き漏らされたりする。ダッシュボードには、誰かが測ろうと思ったものしか映らず、誰も予想しなかった障害の画面はない。判断する人が現場から遠いほど、間に挟まる要約は増える。どの段も、書き手が読み手の求めていると思うものに寄っていく。トヨタは現地現物を、トヨタウェイの五つのキーワードの一つに据えた。判断の前に、仕事が行われている場所で事実をつかむ。
- **対立概念:** **集計を信じる** — 現場で見られるのは一つのシフト、一人の利用者、一本のトレースだ。人は小さな標本を全体の代表のように扱いがちだ (少数の法則の信念)。全体についての問いなら、すべての事例を含むダッシュボードのほうが確かな証人になる。
- **判断の指針:** 修正、優先順位、ポストモーテムの結論を決める前に、一次情報を自分の目で確かめる。バグを再現する、生のログと失敗したリクエスト一件のトレースを読む、実際の利用者が問題にぶつかる様子を見る、一時間サポートの窓口に座る。見たものはダッシュボードを疑うのに使い、置き換えるのには使わない。
- **出典:** トヨタ自動車『トヨタウェイ 2001』。公式社史『トヨタ自動車75年史』第 4 章第 7 節の記録による。"Genchi Genbutsu (go to the source to find the facts)" は 2001 年 4 月にまとめられた五つのキーワードの一つ。トヨタ『Sustainable Management Report 2016』p. 23 の "go to the source to find the facts to make correct decisions, build consensus and achieve goals at our best speed." も参照。75年史の巻頭メッセージで張富士夫会長は、創業者がこの原則を徹底して実践したと述べている ("Kiichiro thoroughly applied the principle of genchi genbutsu (going and seeing for oneself)"、2012)。対抗原理の背景にあるバイアスは Amos Tversky & Daniel Kahneman『Belief in the Law of Small Numbers』(Psychological Bulletin, 1971) から。 — [原典 ↗](https://www.toyota-global.com/company/history_of_toyota/75years/text/leaping_forward_as_a_global_corporation/chapter4/section7/item4.html)
- **関連:** [なぜなぜ分析 (Five Whys)](./operations.md#なぜなぜ分析-five-whys) · [アンドン（ラインを止める） (Andon (Stop the Line))](./operations.md#アンドンラインを止める-andon-stop-the-line) · [グッドハートの法則 (Goodhart's Law)](./incentives.md#グッドハートの法則-goodharts-law) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail) · [マクナマラの誤謬 (McNamara Fallacy)](#マクナマラの誤謬-mcnamara-fallacy) · [ドッグフーディング (Dogfooding)](./operations.md#ドッグフーディング-dogfooding) · [マム効果 (Mum Effect)](./organization.md#マム効果-mum-effect)

## 信頼度で重みづけする意思決定 (Believability-Weighted Decisions)

`§ 99` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/believability-weighted-decisions/)

- **概念:** 集団がどの意見も同じ一票と数えたり、役職に従ったりすると、実際にそれをやったことのある人が、やったことのない人に多数決で負ける。
- **心得:** 意見の重みは、肩書きや人数ではなく実績で決める
- **メカニズム:** 設計レビューでは誰でもどの部分にも意見を持てるが、似たものを作ったり運用したりした経験があるのは一部の人だけだ。挙手で決めれば、初めて触る人も前回の移行をやり遂げたエンジニアも同じ一票になる。いちばん上の人に従っても、別の死角に置き換わるだけだ。Dalio の基準は狭く、確かめられる。最も信頼できるのは、問題になっていることを「繰り返し成功させてきた」うえで、自分の見解の因果を説明できる人だ。Bridgewater では、均等に数えた票と信頼度で重みづけした票を並べて示す。両者が一致すれば決着とし、割れたらもう一度すり合わせ、それでも決まらなければ重みづけした票に従う。割れたこと自体に情報がある。
- **対立概念:** **群衆の知恵** — 判断が互いに独立していれば、均等な重みの単純な集計を上回るのは難しい (Galton が見た品評会の群衆の推定の中央値は、牛の重さとの差が 1% もなかった)。専門家を前もって選ぶのは、過去の実績が新しい問いにも通じるほうに賭けることだ。
- **判断の指針:** 意見の割れる技術判断の前に、この種のものを作ったり運用したりした人は誰か、それはうまくいったかを確かめ、その人の見解を人数や肩書きより重く扱う。議論の前に意見を書面で集めて独立性を保ち、単純な集計と重みづけした集計の両方を見る。両者が食い違ったら、重みづけした側を自動的に勝たせず、掘り下げる。信頼度は、出荷したシステムやポストモーテムなど、確かめられる結果をもとに決める。チームの誰も経験したことのない問いでは、重みづけをやめる。
- **出典:** Ray Dalio『Principles: Life & Work』(Simon & Schuster, 2017) の仕事の原則「Believability Weight Your Decision Making」(principles.com)。"the best decisions are made by an idea meritocracy with believability-weighted decision making"、最も信頼できる人の条件 "have repeatedly and successfully accomplished the thing in question"、"displays both the equal-weighted average and the believability-weighted results" という道具の出典。Netflix のカルチャーメモ (jobs.netflix.com の現行版) も "not all opinions are created equal" と同じことを言う。対抗原理は Francis Galton『Vox Populi』(Nature, 1907) から。 — [原典 ↗](https://www.principles.com/principles/633d5d13-8610-425f-ad62-cd62347d9165/)
- **関連:** [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit) · [ダニング・クルーガー効果 (Dunning-Kruger Effect)](./cognition.md#ダニングクルーガー効果-dunning-kruger-effect) · [パーキンソンの凡俗法則 (Law of Triviality)](./organization.md#パーキンソンの凡俗法則-law-of-triviality) · [ラフコンセンサスと動くコード (Rough Consensus and Running Code)](#ラフコンセンサスと動くコード-rough-consensus-and-running-code)

## 遅延コスト (Cost of Delay)

`§ 107` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/cost-of-delay/)

- **概念:** 仕事は大きさや勘、声の大きさで並べられ、待たせた週ごとに失う価値は数えられない。だから一番価値のある仕事が、目立つだけの仕事の後ろで待たされることが多い。
- **心得:** 作る費用より先に、一週間待たせる費用を聞く
- **メカニズム:** たいていの仕事は待っている間に価値を失う。まだ入ってこない売上、閉じていく市場の窓、近づいてくる違約金の期日。工数や中身の決まっていない「優先度」で並べたバックログは、その損失について何も言わない。しかも、その損失を各自が頭の中で見積もると大きく食い違う。数字にすべきだと説いた Reinertsen は、その幅をこう言う。"The intuition of members of the same team typically differs by 50 to 1, so the real estimate surprises most team members." 遅延コストを数字にすれば、それを見込み期間で割る（CD3）ことで、限られた人手の一週間あたりに最も多くの価値を出す仕事が先に来る。価値だけ、大きさだけで並べてもこうはならない。
- **対立概念:** **開発時間の取り置き** — エンジニアリングの仕事に一件ずつ順位を勝ち取らせるのではなく、人手の取り分をルールで決めておく。Google は SRE の運用作業を時間の50%までに抑え、"Their remaining time should be spent using their coding skills on project work." としている。SRE 本は遅延コストの話をしていないが、本項の読みでは、決まった取り分があれば負債の返済のように一週間あたりの損が小さく見え、順位の上に来にくい仕事を守れる。
- **判断の指針:** バックログの上位について、一週間待たせるごとに失う額を見積り、その前提を数字の横に書く。それを見込み期間で割り、その順に着手する。幅のある大まかな見積りで構わない。狙いは正確さではなく、各自の見積りがどれだけ食い違っているかを表に出すことだ。効果が長期にわたる仕事のために、順位の外に一定の人手を残しておく。
- **実例:** Maersk Line は Global Customer Service System の要求それぞれに遅延コストをドルで付け、CD3 の順に着手した。その分布を見ると、最も価値が高く緊急な上位25%の要求は、下位25%より三桁大きな価値を持っていた。"Not ten times, or one hundred times, but a thousand times more valuable." [記録 ↗](https://blackswanfarming.com/black-swan-farming-using-cost-of-delay/)
- **出典:** Don Reinertsen への『Lean Magazine』のインタビュー (2012)。著書『The Principles of Product Development Flow』(Celeritas, 2009) の内容を語ったもので、"A cost-of-delay calculation establishes the value of time on the critical path of the project." と、直感が50対1も食い違うという話、仕事を "with the highest cost of delay per unit of scarce resource consumed." の順に並べるという話の出典。"If you only quantify one thing, quantify the Cost of Delay" は、Ben Linders による Joshua Arnold への InfoQ のインタビュー (2015) で Reinertsen の言葉として引かれたもの。CD3 は Joshua J. Arnold のサイト Black Swan Farming の『Cost of Delay Divided by Duration』による。"a prioritisation/scheduling method that maximises the value delivered in a given time period when you have limited capacity." の出典。対抗原理は Benjamin Treynor Sloss「Introduction」、Beyer, Jones, Petoff & Murphy 編『Site Reliability Engineering』(O'Reilly, 2016) とその「Ensuring a Durable Focus on Engineering」節から。運用作業を50%までに抑えるという出典で、これを順位づけに当てはめたのは本項の読みだ。Joshua J. Arnold, Özlem Yüce「Black Swan Farming using Cost of Delay」(2013 年に IEEE 形式の論文として書かれ、Arnold のサイト Black Swan Farming に再掲)。Maersk Line の事例の出典。 — [原典 ↗](https://leanmagazine.net/lean/cost-of-delay-don-reinertsen/)
- **関連:** [リトルの法則 (Little's Law)](./performance.md#リトルの法則-littles-law) · [制約理論 (Theory of Constraints)](./performance.md#制約理論-theory-of-constraints) · [パレートの法則 (Pareto Principle)](#パレートの法則-pareto-principle) · [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](./estimation.md#時間を固定しスコープを変える-fixed-time-variable-scope) · [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail)

## 最終責任時点 (The Last Responsible Moment)

`§ 108` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/last-responsible-moment/)

- **概念:** 早く決めすぎると推測がそのまま設計として固まる。待ちすぎると選択肢が黙って消え、誰も決めないまま成り行きで決まってしまう。
- **心得:** 決定ごとの期限を知り、その手前で決める
- **メカニズム:** プロジェクトの初めはチームが最も物を知らない時期で、早い段階で決めると事実が出そろう前に視野が狭まる。決定を保留すれば、学びが追いつく時間ができる。だが保留中の決定には、誰も知らせてくれない期限がある。Poppendieck 夫妻は最終責任時点を "the moment at which failing to make a decision eliminates an important alternative." と定義する。契約が自動更新される、API が出て呼び出し元がつく、別のチームがある前提の上に作り始める。そうして選択肢は消える。"If commitments are delayed beyond the last responsible moment, then decisions are made by default, which is generally not a good approach to making decisions." 夫妻は、使い勝手の設計、レイヤ分け、コンポーネントのまとめ方のように早く決めたほうがよいものもあるとし、"A bias toward late commitment must not degenerate into a bias toward no commitment." とも書いている。
- **対立概念:** **最も責任ある時点** — Wirfs-Brock は、最終責任時点がいつなのか自分には見分けられないと書く。それを狙うと、いつでも考え直す時間があると思い込んでしまうという。だから、決めることで良い影響が出る時点が来たら決めるほうを選ぶ。その時点は、多くの場合もっと早く来る。
- **判断の指針:** 保留中の設計判断ごとに、選択肢を消してしまう出来事（契約の期日、インタフェースが固まるリリース、別チームがその上に作り始めること）を書き出し、その日付をカレンダーに入れる。その日になってからではなく、その前に決める。他の作業を止めている決定や、レイヤ分けのように後のすべてを形づくる決定を先送りする口実には使わない。
- **出典:** Mary & Tom Poppendieck『Lean Software Development: An Agile Toolkit』(Addison-Wesley, 2003) 第3章「Tool 8: The Last Responsible Moment」(pp. 57–59)。定義、「decisions are made by default」、決めないことへの偏りへの警告の出典。用語は Lean Construction Institute の造語だと同書が書いている。「最も責任ある時点」は Rebecca Wirfs-Brock「Agile Architecture Myths #2 Architecture Decisions Should Be Made At the Last Responsible Moment」(2011)。 — [原典 ↗](https://ptgmedia.pearsoncmg.com/images/9780321150783/samplepages/0321150783.pdf)
- **関連:** [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [YAGNI (YAGNI)](./maintainability.md#yagni-yagni) · [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay) · [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit)

## プレモーテム (Pre-Mortem)

`§ 109` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/pre-mortem/)

- **概念:** すでに決まった計画に疑問を持つ人は、黙っていることが多い。失敗はもう起きたことにして、その理由を説明してもらうと、疑問が表に出てくる。
- **心得:** 計画はもう失敗したと考え、理由を見つけた人が賢い場にする
- **メカニズム:** 普通の計画レビューには、Klein の言う "silent pressure in these meetings not to surface doubts that might disturb the team's harmony" がある。人は "for fear of being impolitic"、ふだんなら問題として口にしないことを胸にしまう。Klein の HBR 記事は冒頭の段落で "too many people are reluctant to speak up about their reservations during the all-important planning phase." と書いている。プレモーテムは前提を入れ替える。リーダーが計画は失敗したと告げ、なぜかを尋ねる。Klein の言葉では "The pre-mortem reverses this dynamic—people show how smart they are by the quality of the issues that they raise." 誰かが話す前に各自で理由を書かせれば、上の立場の一人がリストを決めてしまうことも防げる。Klein が紹介する大学生178人の研究では、架空の計画について、計画を批評した組や長所と短所を挙げた組に比べ、プレモーテムの組で計画への自信が最も大きく下がった。測ったのは自信で、計画がうまくいったかどうかではない。Klein の HBR 記事は、未来の出来事を起きたことにして考えると "increases the ability to correctly identify reasons for future outcomes by 30%" と書く。だが元になった1989年の研究が測ったのは、結果を確実なものとして示したときに挙がる理由の数と種類で、その理由が正しいかどうかは測っていない。
- **対立概念:** **行動を優先する** — どの計画でも失敗探しをすると、慎重になりすぎる。Klein 自身、プレモーテムは "tend to encourage risk aversion" と書いている。安く戻せる一歩なら、失敗を想像するより試したほうが多くを学べる。
- **判断の指針:** 失敗すると痛いプロジェクトでは、キックオフで計画の説明が終わったら、このプロジェクトは失敗したとチームに告げる。各自に二分間、一人で理由を書かせ、それから一人一つずつ順に、リストが尽きるまで読み上げてもらう。上位のいくつかには担当者と計画の変更を割り当てる。小さく戻せる変更ではやらない。出して様子を見るほうが安い。
- **出典:** Gary Klein「Performing a Project Premortem」『Harvard Business Review』(2007年9月号)。手法の出典。Gary Klein「The Pre-Mortem Method」『Psychology Today』(2021) は手順と学生の研究についての本人による詳しい説明で、"silent pressure" の一文と "The pre-mortem reverses this dynamic" の出典。リスク回避への警告は Gary Klein「Double-Barreled Pre-Mortems」『Psychology Today』(2025)。30%という数字の元になった研究は Deborah J. Mitchell, J. Edward Russo & Nancy Pennington「Back to the future: Temporal perspective in the explanation of events」『Journal of Behavioral Decision Making』2 (1989)。測ったのは理由の数と種類で、正しさではない。カウンターの名前は Amazon「Leadership Principles」(amazon.jobs) の Bias for Action から。"Many decisions and actions are reversible and do not need extensive study." の出典。 — [原典 ↗](https://hbr.org/2007/09/performing-a-project-premortem)
- **関連:** [非難なきポストモーテム (Blameless Postmortem)](./operations.md#非難なきポストモーテム-blameless-postmortem) · [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [マーフィーの法則 (Murphy's Law)](./safety.md#マーフィーの法則-murphys-law) · [心理的安全性 (Psychological Safety)](./organization.md#心理的安全性-psychological-safety)

## 厄介な問題 (Wicked Problems)

`§ 110` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/wicked-problems/)

- **概念:** 問題によっては、何が問題かを見極めることと解決策を選ぶことが同じ作業になる。だから設計を始める前に要求を固めることはできず、ここで終わりという地点もない。
- **心得:** 解くたびに問題が変わるなら、問題の書き方は関門でなく下書きだ
- **メカニズム:** Rittel と Webber は、方程式を解く、五手で詰めるといった「飼いならされた（tame）」問題と、「厄介な（wicked）」問題を対比した。前者は目的がはっきりしていて、解けたかどうかもはっきりしている。後者には公共政策の問題のほぼすべてが含まれる。厄介な問題では "The information needed to understand the problem depends upon one's idea for solving it" であり、だから "The formulation of a wicked problem is the problem!" となる。"understand the problems or the mission" から始まる段階的な手法は、まず理解し、それから解けると仮定している。厄介な問題では "one cannot first understand, then solve." しかも "Wicked problems have no stopping rule"。作業が終わるのは時間か金か根気が尽きたからで、問題が終わったと告げるからではない。関係者の多いプロダクトや組織の問いは、案を出すたびに皆の言う要望が変わり、こうなることがある。
- **対立概念:** **まず問題を理解する** — Pólya の方法は "You have to understand the problem." で始まり、計画を立てる前に "What is the unknown?" と問う。バグや移行、レイテンシの目標のような技術の仕事の多くは、先に未知のもの、与えられたもの、条件を書き出すことで解けるようになる。そうした仕事を「厄介な問題」と呼ぶのは、その手順を飛ばす言い訳になる。
- **判断の指針:** 要求を書く前に二つ確かめる。誰かが解決策を出すたびに問題の書き方が変わるか。解けたと判定できるテストがないか。両方とも当てはまるなら、要求を先に固めようとしない。意見の違う人を同じレビューに集め、小さな版を早く見せ、いつやめるかを先に決めておく。問題のほうは終わりを教えてくれない。どちらかが当てはまらないなら、飼いならされた問題として扱い、問題記述を書く。
- **出典:** Horst W. J. Rittel & Melvin M. Webber「Dilemmas in a General Theory of Planning」『Policy Sciences』4 (1973), 155–169。飼いならされた問題と厄介な問題の区別、厄介な問題の十の性質の出典。George Pólya『How to Solve It』(Princeton University Press, 1945)。計画を立てる前に問題を理解するという、カウンターの出典。 — [原典 ↗](https://doi.org/10.1007/BF01405730)
- **関連:** [XY問題 (XY Problem)](./cognition.md#xy問題-xy-problem) · [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail) · [銀の弾丸はない (No Silver Bullet)](./estimation.md#銀の弾丸はない-no-silver-bullet)

## 大半のアイデアは失敗する (Most Ideas Fail)

`§ 111` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/most-ideas-fail/)

- **概念:** 大手 Web 企業のオンライン対照実験では、チームが自分たちでふるいにかけた後のアイデアでも、測ってみると大半は効果がないか逆効果で、どれがそうかを専門家が事前に見分けるのも苦手なことが多い。
- **心得:** 気に入っている案ほど、たぶん外れる仮説として扱う
- **メカニズム:** どの機能も、誰かが価値があると信じたから作られる。それを承認するレビューも同じ信念で動く。Microsoft がアイデアをオンラインの対照実験で測ると "only about 1/3 of ideas improve the metrics they were designed to improve" だった。測らずに十のアイデアを出したチームは、およそ三分の一が良く、三分の一が変化なし、三分の一が悪い結果になり、全体の価値は小さいと著者らは見積もる。実験は自信のない案ほど行われやすいが、論文によれば新機能をすべて評価していた Amazon でも成功率は50%を下回った。しかも測らなければ誰も気づかない。"For most ideas, the change in key metrics will be too small to detect over time." 勘で当てようとしても当たらない。"It is humbling to see how bad experts are at estimating the value of features (us included)." 著者らが自分たちの A/B テスト八件の結果を当てさせた調査では、200件を超える回答のうち、六件以上当てた人は一人もいなかった。
- **対立概念:** **確信への賭け** — 対照実験にそもそもかけられない決定もある。同じ論文は、実験が向くのは戦略の実行で戦略の立案ではなく、"not suited for assessing a major change in business models, a large merger or acquisition" だという Davenport の指摘に同意し、測るのが "non-economical" な場合があることも認めている。本項の読みでは、そこでは誰かが判断で決めるしかない。
- **判断の指針:** 作る前に、そのアイデアで動かしたい指標とその幅を書いておき、フラグの裏に置いてランダムに選んだ一部の利用者に出す。指標が動かなければ、チームがどれだけ自信を持っていても捨てるか作り直す。ランダムに割り振れないとき（トラフィックが少ない、長期の賭け、戻せない変更）はそう明記し、測ったふりをせずに判断で決める。
- **出典:** Ronny Kohavi ほか『Online Experimentation at Microsoft』(Microsoft ThinkWeek, 2009)。"only about 1/3 of ideas improve the metrics they were designed to improve" と、良い・変化なし・悪いがそれぞれ三分の一という見積り、A/B テスト八件の調査の出典。対抗原理は同じ論文の 6.7 節による。Thomas H. Davenport『How to Design Smart Business Experiments』(2009, 論文での引用による) の、実験は戦略の立案に向かないという指摘に同意し、"not measurable" と "non-economical to measure" を分けている。それを判断で決めてよい根拠と読むのは本項の解釈で、論文の主張ではない。 — [原典 ↗](https://exp-platform.com/Documents/ExPThinkWeek2009Public.pdf)
- **関連:** [生存者バイアス (Survivorship Bias)](./cognition.md#生存者バイアス-survivorship-bias) · [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) · [トワイマンの法則 (Twyman's Law)](./cognition.md#トワイマンの法則-twymans-law) · [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay) · [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [厄介な問題 (Wicked Problems)](#厄介な問題-wicked-problems) · [最適化者の呪い (Optimizer's Curse)](#最適化者の呪い-optimizers-curse)

## マクナマラの誤謬 (McNamara Fallacy)

`§ 114` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/mcnamara-fallacy/)

- **概念:** 判断は数えられるものに寄っていき、やがて数えられないものは存在しないかのように扱われる。
- **心得:** 数えられないものも、数字の横に名前を書いておく
- **メカニズム:** Daniel Yankelovich は 1971 年の講演で、これを四つの段階で示した。「第一段階は、簡単に測れるものを測ることだ。それ自体は、その範囲では問題ない」。次に「第二段階は、簡単に測れないものを無視するか、適当な数値を与えることだ」。そして「第三段階は、簡単に測れないものは実はあまり重要でないと決めてかかることだ」。最後に「第四段階は、簡単に測れないものは実は存在しないと言うことだ」。彼はこの行き着く先を自殺行為と呼び、Robert McNamara の名をとって名づけ、米国のベトナムでの経験を挙げた。数字は集めやすく、比べやすく、会議で守りやすい。信頼、士気、コードの状態についての判断はそうではないので、黙っていると負けがちだ。グッドハートの法則とは違う。あちらは数字が操作される。こちらは数字が正直でも、外したものから害が出る。
- **対立概念:** **それでも測る** — 測れないように見えるものの多くは粗くなら測れる。粗い数字でも、確かめていない勘よりは多くを教えてくれる。Hubbard は、何かが測れないという思い込みは誤解に基づいていると論じる（『How to Measure Anything』2007年）。
- **判断の指針:** ダッシュボードで判断するときは、ダッシュボードに出てこないが大事なもの（利用者の信頼、オンコールの負担、コードの健全さなど）を書き出し、少なくとも一つは直接見たものかアンケートを数字の横に置く。SPACE の著者も、開発者の生産性は単一の指標や次元では測れないと書いている。一つのエンドポイントのレイテンシのように、狭くて計測が行き届いた問いなら数字だけで足りる。
- **出典:** Daniel Yankelovich『The New Odds』(Sales Executives Club of New York の Marketing Strategy Conference での講演, 1971)。四つの段階と名前の出典。よく見る『Corporate Priorities』(1972) は、この講演で紹介される彼の会社の調査プログラムの名前だ。四つの段階は講演そのものにある。リンク先は Ryan Madden が公開した書き起こし (2026) で、本人によれば UCSD の図書館アーカイブから元の書き起こしを入手し、著作権者の許可を得て載せている。ページからはその写しの PDF にもリンクしている。ネットで見つかった講演の全文はこれだけだ。Douglas W. Hubbard『How to Measure Anything: Finding the Value of "Intangibles" in Business』(Wiley, 2007)。測れないように見えるものの多くは測れるという、カウンターの主張の出典。Nicole Forsgren, Margaret-Anne Storey, Chandra Maddila, Thomas Zimmermann, Brian Houck, Jenna Butler「The SPACE of Developer Productivity」(『ACM Queue』19(1), 2021)。開発者の生産性は単一の指標や次元では測れないという指摘の出典。 — [原典 ↗](https://ryanmadden.net/the-new-odds-transcript/)
- **関連:** [グッドハートの法則 (Goodhart's Law)](./incentives.md#グッドハートの法則-goodharts-law) · [生存者バイアス (Survivorship Bias)](./cognition.md#生存者バイアス-survivorship-bias) · [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) · [トワイマンの法則 (Twyman's Law)](./cognition.md#トワイマンの法則-twymans-law)

## 最適化者の呪い (Optimizer's Curse)

`§ 132` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/optimizers-curse/)

- **概念:** 誤差のある見積りをいくつか並べていちばん良く見えるものを選ぶと、どの見積りも正直に出したものでも、勝った案の見積りは高めに偏る。だから選んだ案は平均すると、選ぶ決め手になった数字に届かない。
- **心得:** 選んだ案は、選ばせた数字に届かないと見ておく
- **メカニズム:** James Smith と Robert Winkler は、案ごとの価値を見積もっていちばん高いものを勧める意思決定分析から話を始める。「見積りを額面どおりに受け取ってそれに従って選ぶと、見積りが偏っていなくても、選んだ案の価値は見積りより低くなると予想すべきだと示す」。どの見積りにも誤差があり、たまたま高く見積もられた案ほど一位になりやすい。だから順位づけは、価値と一緒に誤差も拾ってしまう。いちばん単純な例では、本当の価値が等しい三つの案を、互いに独立で正規分布に従う偏りのない見積りで比べると、一位の見積りは本当の価値を、平均で見積りの標準偏差の85%ぶん上回る。案が十個なら154%になる。この差は、本当の価値どうしが離れているほど、見積りが正確なほど小さくなり、比べる案の数が増えるほど大きくなる。Kodak の38件の意思決定分析を正解とみなし（付加価値の合計は4億8,700万ドル）、それぞれの見積りに10%の誤差を加えたシミュレーションでは、主張される付加価値の平均は6億7,800万ドルになった。期待が外れる理由は「見積りそのものに偏りがあるからではなく、選ぶという過程そのもののせいだ」。著者らはこれをオークションの勝者の呪いにあたるものと呼び、入札に限らず「あらゆる知的な意思決定」に及びうると書く。対策はベイズ的だ。それぞれの見積りを事前の見込みと組み合わせて縮め、誤差の大きい見積りほど強く縮める。これで順位が変わることもある。「価値を見積もりにくい案は、見積りは低いがより正確な案に抜かれることがある」。機械学習でもハイパーパラメータを調整するときに同じ力が働く。Cawley と Talbot によれば、ばらつきのある交差検証のスコアを最適化すると、モデル選択の段階が過学習を起こしうる。同じデータで性能を報告すれば「楽観的な偏り」が出る。だから「モデル選択は、モデルを当てはめる過程の一部として扱わなければならない」。トワイマンの法則とは違い、ここにはバグがない。数字がすべて正直でも、勝者の数字は膨らんでいる。
- **対立概念:** **不確かさには楽観で臨む** — 同じ選択が何度も回ってきて、試すたびに何かがわかるなら、よくわかっていない案ほど、割り引くのではなく上乗せして評価する。上側信頼限界による選択は、どこまで良くありうるかで案を並べる。Sutton と Barto は「貪欲でない行動のなかからは、見積りが最大にどれだけ近いかと、その見積りの不確かさの両方を考えに入れて、本当に最適である見込みに応じて選ぶほうがよい」と書いている（『Reinforcement Learning: An Introduction』第2版, 2018年）。縮める補正は逆向きに働き、まさにそういう案を見送らせる。
- **判断の指針:** 多くの候補から勝者を選んだとき（A/B テストの案、ベンチマークの実行、ハイパーパラメータの設定、ベンダーの比較、競合する企画）、勝者の数字をそのまま得られる効果として報告しない。選ぶのに使っていないデータで測り直す。ホールドアウト群、手をつけていないテストセット、確認のための再実験だ。それができないときは、結果を見る前に予想していた値に向けて見積りを割り引く。測定の誤差が大きいほど、候補が多いほど強く割り引く。勝者がほかを誤差よりはるかに大きく引き離しているなら、補正は小さく、手間をかけるまでもない。次にどの案を試すかのように、安くて何度も繰り返す選択なら、割り引くより不確かな案を試す。
- **実例:** Airbnb のあるチームは2か月ほどのあいだに、それぞれチームの目標指標で統計的に有意な改善を示した六つの実験をリリースした。測った効果を足すと7.2%だったが、六つのどれも受けていないホールドアウト群で測ると4%だった。ただの誤差（記事は二つの数字に有意な差がないかもしれないと断っている）や季節性などいくつかの原因を挙げたうえで、チームは選択バイアス、つまり勝者の呪いを「ほぼすべてのオンライン実験基盤に存在する」原因として取り上げた。補正を実験レポートの基盤に組み込み、合計を5.3%に直した。 [記録 ↗](https://medium.com/airbnb-engineering/selection-bias-in-online-experimentation-c3d67795cceb)
- **出典:** James E. Smith & Robert L. Winkler『The Optimizer's Curse: Skepticism and Postdecision Surprise in Decision Analysis』(Management Science 52(3), 2006)。条件付きで偏りのない見積りから最大のものを選ぶと期待外れになるという結果、期待外れの大きさの数値、Kodak のシミュレーション、勝者の呪い (Capen, Clapp & Campbell, 1971, 論文での引用による) とのつながり、ベイズ的な縮小の出典。Gavin C. Cawley & Nicola L. C. Talbot『On Over-fitting in Model Selection and Subsequent Selection Bias in Performance Evaluation』(Journal of Machine Learning Research 11, 2010)。ハイパーパラメータ調整で起きる同じ現象の出典。Milan Shen & Minyong Lee「Selection Bias in Online Experimentation」(The Airbnb Tech Blog, 2017。論文版は Minyong R. Lee & Milan Shen, KDD 2018)。事例の出典。対抗原理は Richard S. Sutton & Andrew G. Barto『Reinforcement Learning: An Introduction』(MIT Press, 第2版, 2018) の 2.7 節、上側信頼限界による行動選択から。 — [原典 ↗](https://jimsmith.host.dartmouth.edu/wp-content/uploads/2022/04/The_Optimizers_Curse.pdf)
- **関連:** [生存者バイアス (Survivorship Bias)](./cognition.md#生存者バイアス-survivorship-bias) · [トワイマンの法則 (Twyman's Law)](./cognition.md#トワイマンの法則-twymans-law) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail)

## ラフコンセンサスと動くコード (Rough Consensus and Running Code)

`§ 134` · 意思決定 · [サイトで読む ↗](https://kanywst.github.io/hammurabi/ja/laws/rough-consensus/)

- **概念:** 命令できる人のいない集団が設計を頭数で決めると、正しい技術的な反対が、答えをもらえないまま数で負けることがある。欠陥は設計に残る。
- **心得:** 賛成の数を数えず、反対意見に答える
- **メカニズム:** David Clark は1992年7月の IETF 会合のスライドに、信条としてこう書いた。「我々は王も大統領も投票も拒む。我々が信じるのは、ラフコンセンサスと動くコードだ」。IETF には参加者がいるだけで会員はいない。誰に票があるのかを決められないし、頭数は動員で増やせる。Pete Resnick の RFC 7282は、見る対象を人から論点に移した。ラフコンセンサスは「すべての論点に対処したとき」に成り立ち、「必ずしも受け入れる必要はない」。5人が「これではネットワークが輻輳する」と言い、誰もそれに答えていないなら、100人が「もう公開してよい」と言っても合意ではない。逆に、答えの出た論点は、100人を動員しても蒸し返せない。賛成かどうかを聞くと、全員の好みが返ってくる。「案 A ではどうしても困る人はいるか」と聞けば、効いてくる理由が出てくる。議論だけでは決着しにくいことも、動くコードなら確かめられることがある。RFC 7942は、公開前に実装する利点の一つに、そもそも仕様が理解できるものかどうかが分かることを挙げている。
- **対立概念:** **コンセプトの完全性** — すべての反対に答えた設計でも、個々には良い案の寄せ集めで終わることがある。Brooks は、システムは「一組の設計思想を反映している」ほうがよいと考えた。そのためには、設計は「一人の頭脳か、互いに響き合うごく少数の頭脳から生まれなければならない」。一つのチームがシステム全体を持ち、アーキテクトを決められるなら、その人に決めさせる。
- **判断の指針:** 互いに命令できないチームにまたがる設計では、未解決の反対意見を一覧に書き出し、一つずつ、設計を直すか、直さない理由を書いて閉じる。賛成の人を募るのではなく、どうしても困る点を聞く。挙手を使うのは、どこから議論を始めるかを選ぶときだけにする。反対に答えが出たかを判断する人を最初に一人決め、その判断に異議があるときの持ち込み先も決めておく。決定を告げる前に、残っている反対とそれへの答えを読み上げ、別の反対がないかを聞く。「もういい、好きにして」を納得とみなさない。インタフェースを固める前に、二つのチームが別々に実装し、互いにつないでみる。答えの出た反対が繰り返されるだけなら、先へ進む。
- **出典:** Pete Resnick『On Consensus and Humming in the IETF』(RFC 7282, 2014)。論点に対処することと受け入れることの区別、100人と5人の例、どうしても困る点を聞くという問い方の出典。信条は David D. Clark『A Cloudy Crystal Ball: Visions of the Future』(IETF でのスライド, 1992年7月) の19枚目から。Yaron Sheffer & Adrian Farrel『Improving Awareness of Running Code』(RFC 7942, 2016) は、公開前に実装する利点の出典。Russell Housley, Dave Crocker & Eric Burger『Reducing the Standards Track to Two Maturity Levels』(RFC 6410, 2011) は、Internet Standard に「相互運用できる独立した実装が少なくとも二つ」あることを求めていて、二つのチームに実装させるという指針の元になっている。対抗原理は Frederick P. Brooks Jr.『人月の神話』(原著 1975) 第4章から。 — [原典 ↗](https://www.rfc-editor.org/rfc/rfc7282.html)
- **関連:** [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit) · [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](#信頼度で重みづけする意思決定-believability-weighted-decisions) · [劣っている方が勝つ (Worse is Better)](./systems.md#劣っている方が勝つ-worse-is-better) · [離脱としてのフォーク (Fork as Exit)](./organization.md#離脱としてのフォーク-fork-as-exit)
