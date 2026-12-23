<img src="../website/public/banner-stele.jpg" alt="Hammurabi — Laws Every Engineer Should Know" width="100%" />

**エンジニアリングの法則と、その歯止め。** どの条にも、現場での指針と一次資料の出典を付けている。

[![stars](https://img.shields.io/github/stars/kanywst/hammurabi?style=for-the-badge&color=1d47b8&labelColor=17181a)](https://github.com/kanywst/hammurabi/stargazers)
[![laws](https://img.shields.io/badge/%E6%B3%95%E5%89%87-136-1d47b8?style=for-the-badge&labelColor=17181a)](#法典)
[![site](https://img.shields.io/badge/%E6%B3%95%E5%85%B8%E3%82%92%E8%AA%AD%E3%82%80-1d47b8?style=for-the-badge&labelColor=17181a)](https://kanywst.github.io/hammurabi/ja/)
[![license](https://img.shields.io/badge/content-CC%20BY--SA%204.0-5c5f64?style=for-the-badge&labelColor=17181a)](../LICENSE)

[English](../README.md) • **日本語**

---

**データとして使う:** すべての法則を [JSON](https://kanywst.github.io/hammurabi/api/laws.json)、Markdown (`/ja/laws/<slug>/index.md`)、[llms.txt](https://kanywst.github.io/hammurabi/llms.txt)、[RSS](https://kanywst.github.io/hammurabi/ja/feed.xml) で公開している。どれも CC BY-SA 4.0。

## Hammurabi とは？

複雑性が増し続ける現代において、エンジニアリングの最大のボトルネックは「コード」ではなく、**「不確実な状況下での意思決定」** です。

Hammurabi は、**認知心理学**・**安全工学**・**システム設計**から選び抜いたエンジニアリング法則の法典です。人類最古の成文法典に因んで名付けました。法則が「覚えておくもの」から「引用できるもの」に変わった、その最初の瞬間に因んでいます。

法則集の多くは「解説」で終わります。しかし解説は意思決定ではありません。この法典では、各条文に次の4つが必ず付きます。

- **心得 (Stance)** — 読み終えたあとに持っておく一行。法則が何を言っているかではなく、それにどう構えるか。
- **対抗力 (Counter)** — その法則が独断に硬直するのを止める原理。ここにある法則はすべて、適用しすぎれば害を生みます。対抗力はその境界線です。フェイルファストのないポステルの法則は、破損データを黙って飲み込むシステムを生みます。心理的受容性のない最小権限は、利用者に迂回される統制を生みます。
- **現場の指針 (Guideline)** — 明日から実行できること。観察ではなく、命令形で書かれています。
- **一次資料の出典 (Source)** — その考えが実際に現れた論文・書籍・書簡・RFC。それを要約したブログ記事ではありません。全条文にリンクが付いているので、信じる前に確かめられます。

## 条文の読み方

すべての条文は、同じ6つの部分を同じ順序で持ちます。

| 部分 | 答えている問い |
| --- | --- |
| **概念** | この力は一言で言うと何か？ |
| **心得** | つまり、どう構えておけばいいのか？ |
| **メカニズム** | なぜそれが起きるのか。多くはソフトウェアではなく、人間かシステムの性質に関する事実。 |
| **対立概念** | 何がそれを独断から守るのか？ |
| **判断の指針** | 月曜日に何をすればいいのか？ |
| **出典** | それは実際どこから来たのか。どう検証するのか。 |

`§` 番号は表示用の安定したラベルで、ファイル内の順序から機械的に割り当てられます。条文の恒久的な identity は **slug** であり、ウェブサイトのパーマリンクはこれを使います。前後に条文が追加されても slug は変わりません。

## 法典

条文の全文は[サイト](https://kanywst.github.io/hammurabi/ja/)と、GitHub ではカテゴリごとのファイル ([`codex/ja/`](../codex/ja/)) にあります。下のリンクはどれも条文に直接飛びます。

<!-- CODEX:START -->

<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

**状況から引く**

- **見積りが毎回ずれる:** [ホフスタッターの法則 (Hofstadter's Law)](../codex/ja/estimation.md#ホフスタッターの法則-hofstadters-law) · [90対90の法則 (Ninety-Ninety Rule)](../codex/ja/estimation.md#90対90の法則-ninety-ninety-rule) · [パーキンソンの法則 (Parkinson's Law)](../codex/ja/organization.md#パーキンソンの法則-parkinsons-law) · [ブルックスの法則 (Brooks' Law)](../codex/ja/organization.md#ブルックスの法則-brooks-law) · [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](../codex/ja/estimation.md#時間を固定しスコープを変える-fixed-time-variable-scope) · [マム効果 (Mum Effect)](../codex/ja/organization.md#マム効果-mum-effect)
- **チームが大きくなってきた:** [ブルックスの法則 (Brooks' Law)](../codex/ja/organization.md#ブルックスの法則-brooks-law) · [ダンバー数 (Dunbar's Number)](../codex/ja/organization.md#ダンバー数-dunbars-number) · [リンゲルマン効果 (Ringelmann Effect)](../codex/ja/organization.md#リンゲルマン効果-ringelmann-effect) · [コンウェイの法則 (Conway's Law)](../codex/ja/organization.md#コンウェイの法則-conways-law) · [傍観者効果 (Bystander Effect)](../codex/ja/organization.md#傍観者効果-bystander-effect) · [統制ではなく文脈を (Context, Not Control)](../codex/ja/organization.md#統制ではなく文脈を-context-not-control) · [バス係数 (Bus Factor)](../codex/ja/organization.md#バス係数-bus-factor) · [終わらない九月 (Eternal September)](../codex/ja/organization.md#終わらない九月-eternal-september)
- **指標が数字合わせになっている:** [グッドハートの法則 (Goodhart's Law)](../codex/ja/incentives.md#グッドハートの法則-goodharts-law) · [コブラ効果 (Cobra Effect)](../codex/ja/incentives.md#コブラ効果-cobra-effect) · [シャーキーの原理 (Shirky Principle)](../codex/ja/incentives.md#シャーキーの原理-shirky-principle) · [マクナマラの誤謬 (McNamara Fallacy)](../codex/ja/decision.md#マクナマラの誤謬-mcnamara-fallacy) · [トワイマンの法則 (Twyman's Law)](../codex/ja/cognition.md#トワイマンの法則-twymans-law) · [インセンティブ両立性 (Incentive Compatibility)](../codex/ja/incentives.md#インセンティブ両立性-incentive-compatibility)
- **決めきれない:** [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](../codex/ja/decision.md#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [反対してもコミットする (Disagree and Commit)](../codex/ja/decision.md#反対してもコミットする-disagree-and-commit) · [パーキンソンの凡俗法則 (Law of Triviality)](../codex/ja/organization.md#パーキンソンの凡俗法則-law-of-triviality) · [サンクコストの誤謬 (Sunk Cost Fallacy)](../codex/ja/decision.md#サンクコストの誤謬-sunk-cost-fallacy) · [スライドではなく文章で (Narratives, Not Slides)](../codex/ja/decision.md#スライドではなく文章で-narratives-not-slides) · [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](../codex/ja/decision.md#信頼度で重みづけする意思決定-believability-weighted-decisions) · [最終責任時点 (The Last Responsible Moment)](../codex/ja/decision.md#最終責任時点-the-last-responsible-moment) · [ラフコンセンサスと動くコード (Rough Consensus and Running Code)](../codex/ja/decision.md#ラフコンセンサスと動くコード-rough-consensus-and-running-code)
- **障害が起きた後:** [非難なきポストモーテム (Blameless Postmortem)](../codex/ja/operations.md#非難なきポストモーテム-blameless-postmortem) · [スイスチーズモデル (Swiss Cheese Model)](../codex/ja/safety.md#スイスチーズモデル-swiss-cheese-model) · [逸脱の常態化 (Normalization of Deviance)](../codex/ja/safety.md#逸脱の常態化-normalization-of-deviance) · [通常事故理論 (Normal Accident Theory)](../codex/ja/safety.md#通常事故理論-normal-accident-theory) · [ハンロンの剃刀 (Hanlon's Razor)](../codex/ja/organization.md#ハンロンの剃刀-hanlons-razor) · [自動化の皮肉 (Ironies of Automation)](../codex/ja/safety.md#自動化の皮肉-ironies-of-automation) · [なぜなぜ分析 (Five Whys)](../codex/ja/operations.md#なぜなぜ分析-five-whys) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](../codex/ja/organization.md#善意ではなく仕組み-mechanisms-not-good-intentions) · [殺虫剤のパラドックス (Pesticide Paradox)](../codex/ja/maintainability.md#殺虫剤のパラドックス-pesticide-paradox) · [現地現物 (Genchi Genbutsu (Go and See))](../codex/ja/decision.md#現地現物-genchi-genbutsu-go-and-see) · [自動化バイアス (Automation Bias)](../codex/ja/cognition.md#自動化バイアス-automation-bias) · [心理的安全性 (Psychological Safety)](../codex/ja/organization.md#心理的安全性-psychological-safety) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](../codex/ja/distributed-systems.md#ハイゼンバグ仮説-heisenbug-hypothesis) · [バグ修正が持ち込むバグ (Bad Fix Injection)](../codex/ja/maintainability.md#バグ修正が持ち込むバグ-bad-fix-injection) · [メタステーブル障害 (Metastable Failures)](../codex/ja/distributed-systems.md#メタステーブル障害-metastable-failures)
- **信頼性と開発速度がぶつかる:** [エラーバジェット (Error Budget)](../codex/ja/operations.md#エラーバジェット-error-budget) · [トイル (Toil)](../codex/ja/operations.md#トイル-toil) · [逸脱の常態化 (Normalization of Deviance)](../codex/ja/safety.md#逸脱の常態化-normalization-of-deviance) · [マーフィーの法則 (Murphy's Law)](../codex/ja/safety.md#マーフィーの法則-murphys-law) · [作った者が運用する (You Build It, You Run It)](../codex/ja/operations.md#作った者が運用する-you-build-it-you-run-it) · [アンドン（ラインを止める） (Andon (Stop the Line))](../codex/ja/operations.md#アンドンラインを止める-andon-stop-the-line) · [カオスエンジニアリング (Chaos Engineering)](../codex/ja/operations.md#カオスエンジニアリング-chaos-engineering) · [技術的負債 (Technical Debt)](../codex/ja/maintainability.md#技術的負債-technical-debt) · [ドッグフーディング (Dogfooding)](../codex/ja/operations.md#ドッグフーディング-dogfooding) · [変更の初期故障 (Infant Mortality of Change)](../codex/ja/operations.md#変更の初期故障-infant-mortality-of-change)
- **何かが遅い:** [アムダールの法則 (Amdahl's Law)](../codex/ja/performance.md#アムダールの法則-amdahls-law) · [制約理論 (Theory of Constraints)](../codex/ja/performance.md#制約理論-theory-of-constraints) · [早すぎる最適化 (Premature Optimization)](../codex/ja/performance.md#早すぎる最適化-premature-optimization) · [スケールの裾野 (The Tail at Scale)](../codex/ja/distributed-systems.md#スケールの裾野-the-tail-at-scale) · [リトルの法則 (Little's Law)](../codex/ja/performance.md#リトルの法則-littles-law) · [キングマンの公式 (Kingman's Formula)](../codex/ja/performance.md#キングマンの公式-kingmans-formula) · [輪廻の輪 (Wheel of Reincarnation)](../codex/ja/systems.md#輪廻の輪-wheel-of-reincarnation) · [周期メッセージの同期 (Synchronization of Periodic Messages)](../codex/ja/distributed-systems.md#周期メッセージの同期-synchronization-of-periodic-messages) · [共有地の悲劇 (Tragedy of the Commons)](../codex/ja/incentives.md#共有地の悲劇-tragedy-of-the-commons)
- **古いコードを消す・作り直す:** [チェスタトンの柵 (Chesterton's Fence)](../codex/ja/systems.md#チェスタトンの柵-chestertons-fence) · [セカンドシステム症候群 (Second-System Effect)](../codex/ja/systems.md#セカンドシステム症候群-second-system-effect) · [ガルの法則 (Gall's Law)](../codex/ja/systems.md#ガルの法則-galls-law) · [ハイラムの法則 (Hyrum's Law)](../codex/ja/systems.md#ハイラムの法則-hyrums-law) · [イーグルソンの法則 (Eagleson's Law)](../codex/ja/maintainability.md#イーグルソンの法則-eaglesons-law) · [ボーイスカウトの規則 (Boy Scout Rule)](../codex/ja/maintainability.md#ボーイスカウトの規則-boy-scout-rule) · [ストラングラーフィグ (Strangler Fig)](../codex/ja/maintainability.md#ストラングラーフィグ-strangler-fig) · [ビヨンセ・ルール (Beyoncé Rule)](../codex/ja/maintainability.md#ビヨンセルール-beyoncé-rule) · [チャーンルール (Churn Rule)](../codex/ja/organization.md#チャーンルール-churn-rule) · [技術的負債 (Technical Debt)](../codex/ja/maintainability.md#技術的負債-technical-debt) · [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](../codex/ja/maintainability.md#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) · [ワン・バージョン・ルール (One-Version Rule)](../codex/ja/maintainability.md#ワンバージョンルール-one-version-rule) · [プログラミングは理論の構築である (Programming as Theory Building)](../codex/ja/maintainability.md#プログラミングは理論の構築である-programming-as-theory-building) · [バグ修正が持ち込むバグ (Bad Fix Injection)](../codex/ja/maintainability.md#バグ修正が持ち込むバグ-bad-fix-injection) · [変更の初期故障 (Infant Mortality of Change)](../codex/ja/operations.md#変更の初期故障-infant-mortality-of-change)
- **API やインタフェースを設計する:** [ハイラムの法則 (Hyrum's Law)](../codex/ja/systems.md#ハイラムの法則-hyrums-law) · [ポステルの法則 (Postel's Law)](../codex/ja/distributed-systems.md#ポステルの法則-postels-law) · [驚き最小の原則 (Principle of Least Astonishment)](../codex/ja/interaction.md#驚き最小の原則-principle-of-least-astonishment) · [リーキー・アブストラクション (Law of Leaky Abstractions)](../codex/ja/systems.md#リーキーアブストラクション-law-of-leaky-abstractions) · [テスラーの複雑性保存則 (Tesler's Law)](../codex/ja/systems.md#テスラーの複雑性保存則-teslers-law) · [ビヨンセ・ルール (Beyoncé Rule)](../codex/ja/maintainability.md#ビヨンセルール-beyoncé-rule) · [最小パワーの原則 (Rule of Least Power)](../codex/ja/maintainability.md#最小パワーの原則-rule-of-least-power) · [ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)](../codex/ja/maintainability.md#ゼロワン無限の法則-zero-one-infinity-rule) · [ELIZA 効果 (ELIZA Effect)](../codex/ja/interaction.md#eliza-効果-eliza-effect) · [インセンティブ両立性 (Incentive Compatibility)](../codex/ja/incentives.md#インセンティブ両立性-incentive-compatibility) · [共有地の悲劇 (Tragedy of the Commons)](../codex/ja/incentives.md#共有地の悲劇-tragedy-of-the-commons) · [プロトコルの硬直化 (Protocol Ossification)](../codex/ja/distributed-systems.md#プロトコルの硬直化-protocol-ossification)
- **新しいものを作り始める:** [ワーキング・バックワーズ (Working Backwards)](../codex/ja/decision.md#ワーキングバックワーズ-working-backwards) · [YAGNI (YAGNI)](../codex/ja/maintainability.md#yagni-yagni) · [ガルの法則 (Gall's Law)](../codex/ja/systems.md#ガルの法則-galls-law) · [劣っている方が勝つ (Worse is Better)](../codex/ja/systems.md#劣っている方が勝つ-worse-is-better) · [KISS の原則 (KISS Principle)](../codex/ja/maintainability.md#kiss-の原則-kiss-principle) · [XY問題 (XY Problem)](../codex/ja/cognition.md#xy問題-xy-problem) · [プレモーテム (Pre-Mortem)](../codex/ja/decision.md#プレモーテム-pre-mortem) · [厄介な問題 (Wicked Problems)](../codex/ja/decision.md#厄介な問題-wicked-problems) · [大半のアイデアは失敗する (Most Ideas Fail)](../codex/ja/decision.md#大半のアイデアは失敗する-most-ideas-fail) · [銀の弾丸はない (No Silver Bullet)](../codex/ja/estimation.md#銀の弾丸はない-no-silver-bullet) · [ドッグフーディング (Dogfooding)](../codex/ja/operations.md#ドッグフーディング-dogfooding) · [最適化者の呪い (Optimizer's Curse)](../codex/ja/decision.md#最適化者の呪い-optimizers-curse)
- **技術を選ぶ:** [リンディ効果 (Lindy Effect)](../codex/ja/systems.md#リンディ効果-lindy-effect) · [カーゴ・カルト・エンジニアリング (Cargo Cult Engineering)](../codex/ja/cognition.md#カーゴカルトエンジニアリング-cargo-cult-engineering) · [アマラの法則 (Amara's Law)](../codex/ja/estimation.md#アマラの法則-amaras-law) · [生存者バイアス (Survivorship Bias)](../codex/ja/cognition.md#生存者バイアス-survivorship-bias) · [退屈な技術を選べ (Choose Boring Technology)](../codex/ja/decision.md#退屈な技術を選べ-choose-boring-technology) · [最小パワーの原則 (Rule of Least Power)](../codex/ja/maintainability.md#最小パワーの原則-rule-of-least-power) · [輪廻の輪 (Wheel of Reincarnation)](../codex/ja/systems.md#輪廻の輪-wheel-of-reincarnation) · [銀の弾丸はない (No Silver Bullet)](../codex/ja/estimation.md#銀の弾丸はない-no-silver-bullet) · [最適化者の呪い (Optimizer's Curse)](../codex/ja/decision.md#最適化者の呪い-optimizers-curse) · [離脱としてのフォーク (Fork as Exit)](../codex/ja/organization.md#離脱としてのフォーク-fork-as-exit)
- **分散システムを組む:** [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](../codex/ja/distributed-systems.md#分散コンピューティングの誤謬-fallacies-of-distributed-computing) · [CAP定理 (CAP Theorem)](../codex/ja/distributed-systems.md#cap定理-cap-theorem) · [二人の将軍問題 (Two Generals Problem)](../codex/ja/distributed-systems.md#二人の将軍問題-two-generals-problem) · [スケールの裾野 (The Tail at Scale)](../codex/ja/distributed-systems.md#スケールの裾野-the-tail-at-scale) · [静的安定性 (Static Stability)](../codex/ja/distributed-systems.md#静的安定性-static-stability) · [フォールバックを避ける (Avoid Fallback)](../codex/ja/distributed-systems.md#フォールバックを避ける-avoid-fallback) · [一定の作業量 (Constant Work)](../codex/ja/distributed-systems.md#一定の作業量-constant-work) · [カオスエンジニアリング (Chaos Engineering)](../codex/ja/operations.md#カオスエンジニアリング-chaos-engineering) · [エンドツーエンド原理 (End-to-End Arguments)](../codex/ja/distributed-systems.md#エンドツーエンド原理-end-to-end-arguments) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](../codex/ja/distributed-systems.md#ハイゼンバグ仮説-heisenbug-hypothesis) · [周期メッセージの同期 (Synchronization of Periodic Messages)](../codex/ja/distributed-systems.md#周期メッセージの同期-synchronization-of-periodic-messages) · [メタステーブル障害 (Metastable Failures)](../codex/ja/distributed-systems.md#メタステーブル障害-metastable-failures)
- **権限と秘密を設計する:** [最小権限の原則 (Principle of Least Privilege)](../codex/ja/security.md#最小権限の原則-principle-of-least-privilege) · [ケルクホフスの原理 (Kerckhoffs's Principle)](../codex/ja/security.md#ケルクホフスの原理-kerckhoffss-principle) · [致命的な三点セット (The Lethal Trifecta)](../codex/ja/security.md#致命的な三点セット-the-lethal-trifecta)
- **AI の出力をさばききれない:** [ブランドリーニの法則 (Brandolini's Law)](../codex/ja/cognition.md#ブランドリーニの法則-brandolinis-law) · [自動化バイアス (Automation Bias)](../codex/ja/cognition.md#自動化バイアス-automation-bias) · [小さな変更 (Small Changes)](../codex/ja/maintainability.md#小さな変更-small-changes) · [テストオラクル問題 (Test Oracle Problem)](../codex/ja/maintainability.md#テストオラクル問題-test-oracle-problem) · [プログラミングは理論の構築である (Programming as Theory Building)](../codex/ja/maintainability.md#プログラミングは理論の構築である-programming-as-theory-building) · [致命的な三点セット (The Lethal Trifecta)](../codex/ja/security.md#致命的な三点セット-the-lethal-trifecta) · [自動化の皮肉 (Ironies of Automation)](../codex/ja/safety.md#自動化の皮肉-ironies-of-automation) · [ELIZA 効果 (ELIZA Effect)](../codex/ja/interaction.md#eliza-効果-eliza-effect) · [終わらない九月 (Eternal September)](../codex/ja/organization.md#終わらない九月-eternal-september)
- **何を作るか決まらない:** [遅延コスト (Cost of Delay)](../codex/ja/decision.md#遅延コスト-cost-of-delay) · [厄介な問題 (Wicked Problems)](../codex/ja/decision.md#厄介な問題-wicked-problems) · [大半のアイデアは失敗する (Most Ideas Fail)](../codex/ja/decision.md#大半のアイデアは失敗する-most-ideas-fail) · [ワーキング・バックワーズ (Working Backwards)](../codex/ja/decision.md#ワーキングバックワーズ-working-backwards) · [最終責任時点 (The Last Responsible Moment)](../codex/ja/decision.md#最終責任時点-the-last-responsible-moment) · [マクナマラの誤謬 (McNamara Fallacy)](../codex/ja/decision.md#マクナマラの誤謬-mcnamara-fallacy) · [最適化者の呪い (Optimizer's Curse)](../codex/ja/decision.md#最適化者の呪い-optimizers-curse)
- **仕事と割り込みが多すぎる:** [キングマンの公式 (Kingman's Formula)](../codex/ja/performance.md#キングマンの公式-kingmans-formula) · [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](../codex/ja/organization.md#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule) · [リトルの法則 (Little's Law)](../codex/ja/performance.md#リトルの法則-littles-law) · [制約理論 (Theory of Constraints)](../codex/ja/performance.md#制約理論-theory-of-constraints) · [パーキンソンの法則 (Parkinson's Law)](../codex/ja/organization.md#パーキンソンの法則-parkinsons-law) · [トイル (Toil)](../codex/ja/operations.md#トイル-toil)

**コラム**

- **[チームで働く](https://kanywst.github.io/hammurabi/ja/columns/working-as-a-team/):** [ブルックスの法則 (Brooks' Law)](../codex/ja/organization.md#ブルックスの法則-brooks-law) → [ダンバー数 (Dunbar's Number)](../codex/ja/organization.md#ダンバー数-dunbars-number) → [リンゲルマン効果 (Ringelmann Effect)](../codex/ja/organization.md#リンゲルマン効果-ringelmann-effect) → [傍観者効果 (Bystander Effect)](../codex/ja/organization.md#傍観者効果-bystander-effect) → [コンウェイの法則 (Conway's Law)](../codex/ja/organization.md#コンウェイの法則-conways-law) → [バス係数 (Bus Factor)](../codex/ja/organization.md#バス係数-bus-factor) → [知識の呪い (Curse of Knowledge)](../codex/ja/cognition.md#知識の呪い-curse-of-knowledge) → [統制ではなく文脈を (Context, Not Control)](../codex/ja/organization.md#統制ではなく文脈を-context-not-control) → [パーキンソンの凡俗法則 (Law of Triviality)](../codex/ja/organization.md#パーキンソンの凡俗法則-law-of-triviality) → [スライドではなく文章で (Narratives, Not Slides)](../codex/ja/decision.md#スライドではなく文章で-narratives-not-slides) → [反対してもコミットする (Disagree and Commit)](../codex/ja/decision.md#反対してもコミットする-disagree-and-commit)
- **[AI がコードを書くとき](https://kanywst.github.io/hammurabi/ja/columns/when-ai-writes-the-code/):** [ジェヴォンズのパラドックス (Jevons Paradox)](../codex/ja/incentives.md#ジェヴォンズのパラドックス-jevons-paradox) → [制約理論 (Theory of Constraints)](../codex/ja/performance.md#制約理論-theory-of-constraints) → [小さな変更 (Small Changes)](../codex/ja/maintainability.md#小さな変更-small-changes) → [ブランドリーニの法則 (Brandolini's Law)](../codex/ja/cognition.md#ブランドリーニの法則-brandolinis-law) → [自動化バイアス (Automation Bias)](../codex/ja/cognition.md#自動化バイアス-automation-bias) → [テストオラクル問題 (Test Oracle Problem)](../codex/ja/maintainability.md#テストオラクル問題-test-oracle-problem) → [カーニハンの法則 (Kernighan's Law)](../codex/ja/maintainability.md#カーニハンの法則-kernighans-law) → [プログラミングは理論の構築である (Programming as Theory Building)](../codex/ja/maintainability.md#プログラミングは理論の構築である-programming-as-theory-building) → [自動化の皮肉 (Ironies of Automation)](../codex/ja/safety.md#自動化の皮肉-ironies-of-automation) → [致命的な三点セット (The Lethal Trifecta)](../codex/ja/security.md#致命的な三点セット-the-lethal-trifecta)
- **[何を作るか決める](https://kanywst.github.io/hammurabi/ja/columns/deciding-what-to-build/):** [XY問題 (XY Problem)](../codex/ja/cognition.md#xy問題-xy-problem) → [厄介な問題 (Wicked Problems)](../codex/ja/decision.md#厄介な問題-wicked-problems) → [ワーキング・バックワーズ (Working Backwards)](../codex/ja/decision.md#ワーキングバックワーズ-working-backwards) → [大半のアイデアは失敗する (Most Ideas Fail)](../codex/ja/decision.md#大半のアイデアは失敗する-most-ideas-fail) → [遅延コスト (Cost of Delay)](../codex/ja/decision.md#遅延コスト-cost-of-delay) → [最終責任時点 (The Last Responsible Moment)](../codex/ja/decision.md#最終責任時点-the-last-responsible-moment) → [プレモーテム (Pre-Mortem)](../codex/ja/decision.md#プレモーテム-pre-mortem) → [反対してもコミットする (Disagree and Commit)](../codex/ja/decision.md#反対してもコミットする-disagree-and-commit) → [マクナマラの誤謬 (McNamara Fallacy)](../codex/ja/decision.md#マクナマラの誤謬-mcnamara-fallacy)
- **[障害の前とあと](https://kanywst.github.io/hammurabi/ja/columns/before-and-after-an-incident/):** [逸脱の常態化 (Normalization of Deviance)](../codex/ja/safety.md#逸脱の常態化-normalization-of-deviance) → [割れ窓理論 (Broken Windows Theory)](../codex/ja/safety.md#割れ窓理論-broken-windows-theory) → [正常性バイアス (Normalcy Bias)](../codex/ja/cognition.md#正常性バイアス-normalcy-bias) → [アンドン（ラインを止める） (Andon (Stop the Line))](../codex/ja/operations.md#アンドンラインを止める-andon-stop-the-line) → [非難なきポストモーテム (Blameless Postmortem)](../codex/ja/operations.md#非難なきポストモーテム-blameless-postmortem) → [なぜなぜ分析 (Five Whys)](../codex/ja/operations.md#なぜなぜ分析-five-whys) → [スイスチーズモデル (Swiss Cheese Model)](../codex/ja/safety.md#スイスチーズモデル-swiss-cheese-model) → [通常事故理論 (Normal Accident Theory)](../codex/ja/safety.md#通常事故理論-normal-accident-theory) → [善意ではなく仕組み (Mechanisms, Not Good Intentions)](../codex/ja/organization.md#善意ではなく仕組み-mechanisms-not-good-intentions) → [カオスエンジニアリング (Chaos Engineering)](../codex/ja/operations.md#カオスエンジニアリング-chaos-engineering)
- **[数字で仕事を回すとき](https://kanywst.github.io/hammurabi/ja/columns/when-numbers-run-the-work/):** [パレートの法則 (Pareto Principle)](../codex/ja/decision.md#パレートの法則-pareto-principle) → [マクナマラの誤謬 (McNamara Fallacy)](../codex/ja/decision.md#マクナマラの誤謬-mcnamara-fallacy) → [グッドハートの法則 (Goodhart's Law)](../codex/ja/incentives.md#グッドハートの法則-goodharts-law) → [コブラ効果 (Cobra Effect)](../codex/ja/incentives.md#コブラ効果-cobra-effect) → [生存者バイアス (Survivorship Bias)](../codex/ja/cognition.md#生存者バイアス-survivorship-bias) → [トワイマンの法則 (Twyman's Law)](../codex/ja/cognition.md#トワイマンの法則-twymans-law) → [現地現物 (Genchi Genbutsu (Go and See))](../codex/ja/decision.md#現地現物-genchi-genbutsu-go-and-see) → [エラーバジェット (Error Budget)](../codex/ja/operations.md#エラーバジェット-error-budget)
- **[速くしたいとき](https://kanywst.github.io/hammurabi/ja/columns/making-it-faster/):** [早すぎる最適化 (Premature Optimization)](../codex/ja/performance.md#早すぎる最適化-premature-optimization) → [制約理論 (Theory of Constraints)](../codex/ja/performance.md#制約理論-theory-of-constraints) → [アムダールの法則 (Amdahl's Law)](../codex/ja/performance.md#アムダールの法則-amdahls-law) → [リトルの法則 (Little's Law)](../codex/ja/performance.md#リトルの法則-littles-law) → [キングマンの公式 (Kingman's Formula)](../codex/ja/performance.md#キングマンの公式-kingmans-formula) → [スケールの裾野 (The Tail at Scale)](../codex/ja/distributed-systems.md#スケールの裾野-the-tail-at-scale) → [一定の作業量 (Constant Work)](../codex/ja/distributed-systems.md#一定の作業量-constant-work) → [ヴィルトの法則 (Wirth's Law)](../codex/ja/performance.md#ヴィルトの法則-wirths-law)
- **[古いコードとつきあう](https://kanywst.github.io/hammurabi/ja/columns/living-with-old-code/):** [チェスタトンの柵 (Chesterton's Fence)](../codex/ja/systems.md#チェスタトンの柵-chestertons-fence) → [プログラミングは理論の構築である (Programming as Theory Building)](../codex/ja/maintainability.md#プログラミングは理論の構築である-programming-as-theory-building) → [ハイラムの法則 (Hyrum's Law)](../codex/ja/systems.md#ハイラムの法則-hyrums-law) → [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](../codex/ja/maintainability.md#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) → [技術的負債 (Technical Debt)](../codex/ja/maintainability.md#技術的負債-technical-debt) → [ボーイスカウトの規則 (Boy Scout Rule)](../codex/ja/maintainability.md#ボーイスカウトの規則-boy-scout-rule) → [セカンドシステム症候群 (Second-System Effect)](../codex/ja/systems.md#セカンドシステム症候群-second-system-effect) → [ガルの法則 (Gall's Law)](../codex/ja/systems.md#ガルの法則-galls-law) → [ストラングラーフィグ (Strangler Fig)](../codex/ja/maintainability.md#ストラングラーフィグ-strangler-fig) → [ビヨンセ・ルール (Beyoncé Rule)](../codex/ja/maintainability.md#ビヨンセルール-beyoncé-rule)
- **[見積りがずれるわけ](https://kanywst.github.io/hammurabi/ja/columns/why-estimates-slip/):** [ホフスタッターの法則 (Hofstadter's Law)](../codex/ja/estimation.md#ホフスタッターの法則-hofstadters-law) → [90対90の法則 (Ninety-Ninety Rule)](../codex/ja/estimation.md#90対90の法則-ninety-ninety-rule) → [パーキンソンの法則 (Parkinson's Law)](../codex/ja/organization.md#パーキンソンの法則-parkinsons-law) → [キングマンの公式 (Kingman's Formula)](../codex/ja/performance.md#キングマンの公式-kingmans-formula) → [ブルックスの法則 (Brooks' Law)](../codex/ja/organization.md#ブルックスの法則-brooks-law) → [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](../codex/ja/estimation.md#時間を固定しスコープを変える-fixed-time-variable-scope) → [遅延コスト (Cost of Delay)](../codex/ja/decision.md#遅延コスト-cost-of-delay)

**カテゴリから読む**

[意思決定](../codex/ja/decision.md) (17 条) · [認知](../codex/ja/cognition.md) (11 条) · [見積り](../codex/ja/estimation.md) (5 条) · [システム](../codex/ja/systems.md) (12 条) · [分散システム](../codex/ja/distributed-systems.md) (13 条) · [性能](../codex/ja/performance.md) (8 条) · [保守性](../codex/ja/maintainability.md) (22 条) · [安全工学](../codex/ja/safety.md) (6 条) · [セキュリティ](../codex/ja/security.md) (3 条) · [組織](../codex/ja/organization.md) (20 条) · [インセンティブ](../codex/ja/incentives.md) (6 条) · [ヒューマンインタフェース](../codex/ja/interaction.md) (4 条) · [運用](../codex/ja/operations.md) (9 条)

**すべての法則**

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `01` | [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](../codex/ja/decision.md#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) | [意思決定](../codex/ja/decision.md) | やり直せる決定にまで、やり直せない決定と同じ慎重さを払ってしまう。 |
| `02` | [逸脱の常態化 (Normalization of Deviance)](../codex/ja/safety.md#逸脱の常態化-normalization-of-deviance) | [安全工学](../codex/ja/safety.md) | すぐに害が出なかったルール違反は、いつの間にか当たり前になる。 |
| `03` | [チェスタトンの柵 (Chesterton's Fence)](../codex/ja/systems.md#チェスタトンの柵-chestertons-fence) | [システム](../codex/ja/systems.md) | 経緯を知らないコードやルールは無駄に見え、理由も知らずに消したくなる。 |
| `04` | [正常性バイアス (Normalcy Bias)](../codex/ja/cognition.md#正常性バイアス-normalcy-bias) | [認知](../codex/ja/cognition.md) | 本物の異常を前にしても、人はいつもの無害な説明に飛びつく。 |
| `05` | [パーキンソンの凡俗法則 (Law of Triviality)](../codex/ja/organization.md#パーキンソンの凡俗法則-law-of-triviality) | [組織](../codex/ja/organization.md) | 議論は重要な部分ではなく、誰でも口を出せる簡単な部分に集中する。 |
| `06` | [ガルの法則 (Gall's Law)](../codex/ja/systems.md#ガルの法則-galls-law) | [システム](../codex/ja/systems.md) | 動く複雑なシステムは、たいてい動く単純なシステムから育ったものだ。最初から設計したものが動くことはまれだ。 |
| `07` | [コンウェイの法則 (Conway's Law)](../codex/ja/organization.md#コンウェイの法則-conways-law) | [組織](../codex/ja/organization.md) | システムの構造は、作るチーム同士の意思疎通の形に似てくる。 |
| `08` | [ハイラムの法則 (Hyrum's Law)](../codex/ja/systems.md#ハイラムの法則-hyrums-law) | [システム](../codex/ja/systems.md) | 利用者が十分に多ければ、バグも含めた観測可能な挙動すべてに誰かが依存する。 |
| `09` | [ブルックスの法則 (Brooks' Law)](../codex/ja/organization.md#ブルックスの法則-brooks-law) | [組織](../codex/ja/organization.md) | 遅れたプロジェクトに人を足すと、立ち上がりと調整にかかる手間が、増えた人の働きを上回り、かえって遅れがちだ。 |
| `10` | [XY問題 (XY Problem)](../codex/ja/cognition.md#xy問題-xy-problem) | [認知](../codex/ja/cognition.md) | 人は本当の問題ではなく、自分が試している解決策について助けを求める。 |
| `11` | [ポステルの法則 (Postel's Law)](../codex/ja/distributed-systems.md#ポステルの法則-postels-law) | [分散システム](../codex/ja/distributed-systems.md) | 相手が仕様どおりに動く前提のシステムは、最初の逸脱にもろくなりがちだ。 |
| `12` | [ハンロンの剃刀 (Hanlon's Razor)](../codex/ja/organization.md#ハンロンの剃刀-hanlons-razor) | [組織](../codex/ja/organization.md) | 疲労や文脈不足で説明がつく遅れやバグに、人は悪意を読み取ってしまう。 |
| `13` | [ホフスタッターの法則 (Hofstadter's Law)](../codex/ja/estimation.md#ホフスタッターの法則-hofstadters-law) | [見積り](../codex/ja/estimation.md) | 作業は見積りより長くかかる。それを織り込んで見積もっても、やはり長くかかる。 |
| `14` | [グッドハートの法則 (Goodhart's Law)](../codex/ja/incentives.md#グッドハートの法則-goodharts-law) | [インセンティブ](../codex/ja/incentives.md) | 数字を動かすことに報酬がつくと、その数字は実態を測らなくなる。 |
| `15` | [リンディ効果 (Lindy Effect)](../codex/ja/systems.md#リンディ効果-lindy-effect) | [システム](../codex/ja/systems.md) | アイデアやソフトウェアは、長く生き残ったものほどこの先も長く残る可能性が高い。 |
| `16` | [サンクコストの誤謬 (Sunk Cost Fallacy)](../codex/ja/decision.md#サンクコストの誤謬-sunk-cost-fallacy) | [意思決定](../codex/ja/decision.md) | すでに注ぎ込んだ分が惜しくて、失敗しているプロジェクトに投資し続ける。 |
| `17` | [カーゴ・カルト・エンジニアリング (Cargo Cult Engineering)](../codex/ja/cognition.md#カーゴカルトエンジニアリング-cargo-cult-engineering) | [認知](../codex/ja/cognition.md) | うまくいった理由を理解しないまま、他社のやり方の形だけを真似る。 |
| `18` | [アムダールの法則 (Amdahl's Law)](../codex/ja/performance.md#アムダールの法則-amdahls-law) | [性能](../codex/ja/performance.md) | ボトルネックが別の場所にあれば、一部を速くしても全体はほとんど速くならない。 |
| `19` | [リーキー・アブストラクション (Law of Leaky Abstractions)](../codex/ja/systems.md#リーキーアブストラクション-law-of-leaky-abstractions) | [システム](../codex/ja/systems.md) | 込み入った抽象化はいずれ、隠したはずの下の層の詳細を露出させる。 |
| `20` | [パレートの法則 (Pareto Principle)](../codex/ja/decision.md#パレートの法則-pareto-principle) | [意思決定](../codex/ja/decision.md) | 結果の大半は少数の原因から生まれる。たとえば、バグは一部のモジュールに集中する。 |
| `21` | [生存者バイアス (Survivorship Bias)](../codex/ja/cognition.md#生存者バイアス-survivorship-bias) | [認知](../codex/ja/cognition.md) | 成功例だけから結論を出すと、同じやり方で失敗した例が見えなくなる。 |
| `22` | [カーニハンの法則 (Kernighan's Law)](../codex/ja/maintainability.md#カーニハンの法則-kernighans-law) | [保守性](../codex/ja/maintainability.md) | デバッグは書くより難しい。だから、最大限に凝って書いたコードは自分でもデバッグできない。 |
| `23` | [コブラ効果 (Cobra Effect)](../codex/ja/incentives.md#コブラ効果-cobra-effect) | [インセンティブ](../codex/ja/incentives.md) | 問題を減らすための報酬が、問題を増やす行動に報いてしまう。 |
| `24` | [ダンバー数 (Dunbar's Number)](../codex/ja/organization.md#ダンバー数-dunbars-number) | [組織](../codex/ja/organization.md) | 人が安定して保てる関係は150人ほどだ。エンジニアリングではそこから、文脈を共有できる規模を超えると増員分は調整に消えると類推している。 |
| `25` | [劣っている方が勝つ (Worse is Better)](../codex/ja/systems.md#劣っている方が勝つ-worse-is-better) | [システム](../codex/ja/systems.md) | 作りやすく広めやすい単純な設計は、正しいが複雑な設計に勝ちやすい。 |
| `26` | [カニンガムの法則 (Cunningham's Law)](../codex/ja/organization.md#カニンガムの法則-cunninghams-law) | [組織](../codex/ja/organization.md) | 人は質問に答えるより、間違った答えを訂正するほうに熱心だ。 |
| `27` | [傍観者効果 (Bystander Effect)](../codex/ja/organization.md#傍観者効果-bystander-effect) | [組織](../codex/ja/organization.md) | 問題を目にする人が多いほど、一人ひとりが自分から動く可能性は下がる。 |
| `28` | [マーフィーの法則 (Murphy's Law)](../codex/ja/safety.md#マーフィーの法則-murphys-law) | [安全工学](../codex/ja/safety.md) | 時間と負荷が十分にあれば、起こりうる故障はいずれ起きる。 |
| `29` | [ボーイスカウトの規則 (Boy Scout Rule)](../codex/ja/maintainability.md#ボーイスカウトの規則-boy-scout-rule) | [保守性](../codex/ja/maintainability.md) | コードが劣化するのは、片付けが、めったに実施されないリファクタリングに先送りされがちだからだ。 |
| `30` | [テスラーの複雑性保存則 (Tesler's Law)](../codex/ja/systems.md#テスラーの複雑性保存則-teslers-law) | [システム](../codex/ja/systems.md) | システムに本来備わる複雑さは消せない。誰か別の人に移るだけだ。 |
| `31` | [ダニング・クルーガー効果 (Dunning-Kruger Effect)](../codex/ja/cognition.md#ダニングクルーガー効果-dunning-kruger-effect) | [認知](../codex/ja/cognition.md) | ある分野に疎い人ほど、自分の能力を過大評価しがちだ。 |
| `32` | [知識の呪い (Curse of Knowledge)](../codex/ja/cognition.md#知識の呪い-curse-of-knowledge) | [認知](../codex/ja/cognition.md) | 一度知ってしまうと、知らなかったときの感覚を想像できなくなる。 |
| `33` | [スイスチーズモデル (Swiss Cheese Model)](../codex/ja/safety.md#スイスチーズモデル-swiss-cheese-model) | [安全工学](../codex/ja/safety.md) | どの防御層にも穴がある。事故は複数の層の穴がそろったときに起きる。 |
| `34` | [早すぎる最適化 (Premature Optimization)](../codex/ja/performance.md#早すぎる最適化-premature-optimization) | [性能](../codex/ja/performance.md) | 計測する前に最適化すると、ボトルネックでない箇所に工数を使ってしまう。 |
| `35` | [リーナスの法則 (Linus's Law)](../codex/ja/maintainability.md#リーナスの法則-linuss-law) | [保守性](../codex/ja/maintainability.md) | 一人では見つからないバグも、同じコードを見る別の人にはあっさり分かることが多い。 |
| `36` | [CAP定理 (CAP Theorem)](../codex/ja/distributed-systems.md#cap定理-cap-theorem) | [分散システム](../codex/ja/distributed-systems.md) | ネットワーク分断が起きたら、データストアは一貫性か可用性のどちらかを捨てる。 |
| `37` | [リトルの法則 (Little's Law)](../codex/ja/performance.md#リトルの法則-littles-law) | [性能](../codex/ja/performance.md) | 安定した系では、系の中にある件数の平均は、到着率と平均滞在時間の積に等しい。 |
| `38` | [二人の将軍問題 (Two Generals Problem)](../codex/ja/distributed-systems.md#二人の将軍問題-two-generals-problem) | [分散システム](../codex/ja/distributed-systems.md) | 信頼できない通信路では、二者は合意できたと確信できない。 |
| `39` | [ピーターの法則 (Peter Principle)](../codex/ja/organization.md#ピーターの法則-peter-principle) | [組織](../codex/ja/organization.md) | 人は苦手な役職にたどり着くまで昇進し、そこにとどまりがちだ。 |
| `40` | [パーキンソンの法則 (Parkinson's Law)](../codex/ja/organization.md#パーキンソンの法則-parkinsons-law) | [組織](../codex/ja/organization.md) | 仕事は、完了までに使える時間をすべて使い切るまで膨らむ。 |
| `41` | [ヴィルトの法則 (Wirth's Law)](../codex/ja/performance.md#ヴィルトの法則-wirths-law) | [性能](../codex/ja/performance.md) | ソフトウェアが遅くなる速さは、ハードウェアが速くなる速さを上回る。 |
| `42` | [90対90の法則 (Ninety-Ninety Rule)](../codex/ja/estimation.md#90対90の法則-ninety-ninety-rule) | [見積り](../codex/ja/estimation.md) | 残り1割の作業に、最初の9割と同じくらいの時間がかかりがちだ。 |
| `43` | [イーグルソンの法則 (Eagleson's Law)](../codex/ja/maintainability.md#イーグルソンの法則-eaglesons-law) | [保守性](../codex/ja/maintainability.md) | 半年見ていない自分のコードは、他人が書いたコードも同然だ。 |
| `44` | [ヒックの法則 (Hick's Law)](../codex/ja/interaction.md#ヒックの法則-hicks-law) | [ヒューマンインタフェース](../codex/ja/interaction.md) | 選択肢が増えるほど、人は一つを選ぶのに時間がかかる。 |
| `45` | [フィッツの法則 (Fitts's Law)](../codex/ja/interaction.md#フィッツの法則-fittss-law) | [ヒューマンインタフェース](../codex/ja/interaction.md) | 小さく遠いターゲットほど、押すのに時間がかかり、押し間違えも増える。 |
| `46` | [ミラーの法則 (Miller's Law)](../codex/ja/cognition.md#ミラーの法則-millers-law) | [認知](../codex/ja/cognition.md) | 作業記憶に保てるのは数個のまとまりだけだ（Miller は7前後とし、後の研究はもっと少ないとする）。 |
| `47` | [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](../codex/ja/distributed-systems.md#分散コンピューティングの誤謬-fallacies-of-distributed-computing) | [分散システム](../codex/ja/distributed-systems.md) | ネットワーク越しのコードは、本番では成り立たない8つの前提を暗に置いている。 |
| `48` | [自動化の皮肉 (Ironies of Automation)](../codex/ja/safety.md#自動化の皮肉-ironies-of-automation) | [安全工学](../codex/ja/safety.md) | 自動化は人に最も難しい例外だけを残し、その対応に要る腕は使わないうちに鈍る。 |
| `49` | [最小権限の原則 (Principle of Least Privilege)](../codex/ja/security.md#最小権限の原則-principle-of-least-privilege) | [セキュリティ](../codex/ja/security.md) | 不要な権限を持つ部品ほど、問題が起きたときの被害範囲が広がる。 |
| `50` | [ケルクホフスの原理 (Kerckhoffs's Principle)](../codex/ja/security.md#ケルクホフスの原理-kerckhoffss-principle) | [セキュリティ](../codex/ja/security.md) | 設計が秘密である間だけ安全なシステムは、安全ではない。 |
| `51` | [グスタフソンの法則 (Gustafson's Law)](../codex/ja/performance.md#グスタフソンの法則-gustafsons-law) | [性能](../codex/ja/performance.md) | 問題の規模が計算機とともに大きくなるなら、並列化の効果はほぼ比例して伸びる。 |
| `52` | [スケールの裾野 (The Tail at Scale)](../codex/ja/distributed-systems.md#スケールの裾野-the-tail-at-scale) | [分散システム](../codex/ja/distributed-systems.md) | 一つのリクエストが多数のサーバに分かれると、最も遅いサーバが応答時間を決める。 |
| `53` | [アシュビーの必要多様性の法則 (Ashby's Law of Requisite Variety)](../codex/ja/systems.md#アシュビーの必要多様性の法則-ashbys-law-of-requisite-variety) | [システム](../codex/ja/systems.md) | 制御側は、対象がとりうる状態と同じだけの対応を持たないと制御できない。 |
| `54` | [デメテルの法則 (Law of Demeter)](../codex/ja/maintainability.md#デメテルの法則-law-of-demeter) | [保守性](../codex/ja/maintainability.md) | 他のオブジェクトの内部をたどるコードは、その連鎖のどこが変わっても壊れる。 |
| `55` | [ジェヴォンズのパラドックス (Jevons Paradox)](../codex/ja/incentives.md#ジェヴォンズのパラドックス-jevons-paradox) | [インセンティブ](../codex/ja/incentives.md) | 資源を安く使えるようにすると、かえって総使用量が増えることがある。 |
| `56` | [通常事故理論 (Normal Accident Theory)](../codex/ja/safety.md#通常事故理論-normal-accident-theory) | [安全工学](../codex/ja/safety.md) | 複雑で密に結合したシステムでは、事故は構造そのものから生じる。 |
| `57` | [割れ窓理論 (Broken Windows Theory)](../codex/ja/safety.md#割れ窓理論-broken-windows-theory) | [安全工学](../codex/ja/safety.md) | 放置された小さな乱れは、基準は守らなくてよいという合図になり、さらに乱れを呼びやすい。 |
| `58` | [YAGNI (YAGNI)](../codex/ja/maintainability.md#yagni-yagni) | [保守性](../codex/ja/maintainability.md) | 想像した将来のために書いたコードは、今の工数を食い、実際の要件に合うこともまれだ。 |
| `59` | [KISS の原則 (KISS Principle)](../codex/ja/maintainability.md#kiss-の原則-kiss-principle) | [保守性](../codex/ja/maintainability.md) | システムは、普通の人が悪条件の中でも直せる程度に単純である必要がある。 |
| `60` | [DRY 原則 (DRY Principle)](../codex/ja/maintainability.md#dry-原則-dry-principle) | [保守性](../codex/ja/maintainability.md) | 同じ知識を二か所に置くと、一緒に変わる保証がないので食い違っていく。 |
| `61` | [制約理論 (Theory of Constraints)](../codex/ja/performance.md#制約理論-theory-of-constraints) | [性能](../codex/ja/performance.md) | システムの処理量は、最も詰まっている一か所で決まる。 |
| `62` | [オッカムの剃刀 (Occam's Razor)](../codex/ja/cognition.md#オッカムの剃刀-occams-razor) | [認知](../codex/ja/cognition.md) | 検証されていない仮定が最も少ない説明が、たいてい正しい。 |
| `63` | [単一責任の原則 (Single Responsibility Principle)](../codex/ja/maintainability.md#単一責任の原則-single-responsibility-principle) | [保守性](../codex/ja/maintainability.md) | 二つの利用者グループに使われるモジュールには、両方から食い違う変更要求が届く。 |
| `64` | [驚き最小の原則 (Principle of Least Astonishment)](../codex/ja/interaction.md#驚き最小の原則-principle-of-least-astonishment) | [ヒューマンインタフェース](../codex/ja/interaction.md) | 利用者を驚かせる挙動は、少し劣っても予想どおりの挙動より高くつく。 |
| `65` | [セカンドシステム症候群 (Second-System Effect)](../codex/ja/systems.md#セカンドシステム症候群-second-system-effect) | [システム](../codex/ja/systems.md) | 最初の成功のあと、設計者は先送りしたアイデアを二作目に詰め込みがちだ。 |
| `66` | [ムーアの法則 (Moore's Law)](../codex/ja/performance.md#ムーアの法則-moores-law) | [性能](../codex/ja/performance.md) | 部品単価が最も安くなるチップのトランジスタ数は、約2年ごとに倍になる。 |
| `67` | [アマラの法則 (Amara's Law)](../codex/ja/estimation.md#アマラの法則-amaras-law) | [見積り](../codex/ja/estimation.md) | 新しい技術は、最初の数年は過大評価され、十年単位では過小評価される。 |
| `68` | [苦い教訓 (The Bitter Lesson)](../codex/ja/systems.md#苦い教訓-the-bitter-lesson) | [システム](../codex/ja/systems.md) | AIでは長い目で見ると、計算量とともに伸びる汎用手法が、人が作り込んだ知識に勝ってきた。 |
| `69` | [メトカーフの法則 (Metcalfe's Law)](../codex/ja/systems.md#メトカーフの法則-metcalfes-law) | [システム](../codex/ja/systems.md) | ノードが一つ増えるたびに既存の全ノードの価値が上がり、価値は規模より速く増える。 |
| `70` | [リンゲルマン効果 (Ringelmann Effect)](../codex/ja/organization.md#リンゲルマン効果-ringelmann-effect) | [組織](../codex/ja/organization.md) | 集団が大きくなるほど、一人ひとりが出す力は減る。誰の成果か見えないと特にそうだ。 |
| `71` | [シャーキーの原理 (Shirky Principle)](../codex/ja/incentives.md#シャーキーの原理-shirky-principle) | [インセンティブ](../codex/ja/incentives.md) | 組織は、自分たちが存在する理由である問題を残そうとする。 |
| `72` | [エラーバジェット (Error Budget)](../codex/ja/operations.md#エラーバジェット-error-budget) | [運用](../codex/ja/operations.md) | 100% 未満の SLO は許容できる失敗の量を決める。その量は使ってよい予算だ。 |
| `73` | [トイル (Toil)](../codex/ja/operations.md#トイル-toil) | [運用](../codex/ja/operations.md) | 手作業の繰り返し運用はサービスと一緒に増え、放っておけば開発の時間を食い尽くす。 |
| `74` | [非難なきポストモーテム (Blameless Postmortem)](../codex/ja/operations.md#非難なきポストモーテム-blameless-postmortem) | [運用](../codex/ja/operations.md) | 障害のいちばん近くにいた人を罰すると、人は自分のしたことを隠すようになる。 |
| `75` | [ワーキング・バックワーズ (Working Backwards)](../codex/ja/decision.md#ワーキングバックワーズ-working-backwards) | [意思決定](../codex/ja/decision.md) | 解決策から始めると、誰も必要としないものを作ることが多い。発表文から始めれば早く気づける。 |
| `76` | [反対してもコミットする (Disagree and Commit)](../codex/ja/decision.md#反対してもコミットする-disagree-and-commit) | [意思決定](../codex/ja/decision.md) | 全員の同意を待つより、決めて実行し、誤りなら軌道修正するほうが速いことが多い。 |
| `77` | [作った者が運用する (You Build It, You Run It)](../codex/ja/operations.md#作った者が運用する-you-build-it-you-run-it) | [運用](../codex/ja/operations.md) | サービスを作るチームが運用も担えば、運用上の弱点のコストは、それを直せる人のところに落ちる。 |
| `78` | [静的安定性 (Static Stability)](../codex/ja/distributed-systems.md#静的安定性-static-stability) | [分散システム](../codex/ja/distributed-systems.md) | 障害を乗り切るのに新しい動作が必要なシステムは、状況がいちばん悪いときにその動作が成功することに頼っている。 |
| `79` | [フォールバックを避ける (Avoid Fallback)](../codex/ja/distributed-systems.md#フォールバックを避ける-avoid-fallback) | [分散システム](../codex/ja/distributed-systems.md) | フォールバック経路は何かがすでに失敗したあとでしか動かない。だから、システムでいちばん試されていないコードが最悪の条件で動く。 |
| `80` | [一定の作業量 (Constant Work)](../codex/ja/distributed-systems.md#一定の作業量-constant-work) | [分散システム](../codex/ja/distributed-systems.md) | 変更や障害の数に応じて仕事が増えるシステムは、余力がいちばん少ないときにいちばん多くの仕事をする。 |
| `81` | [善意ではなく仕組み (Mechanisms, Not Good Intentions)](../codex/ja/organization.md#善意ではなく仕組み-mechanisms-not-good-intentions) | [組織](../codex/ja/organization.md) | 失敗のあとで「もっと気をつけろ」と求めても、ほとんど何も変わらない。失敗した人は、もともと気をつけていたからだ。 |
| `82` | [アンドン（ラインを止める） (Andon (Stop the Line))](../codex/ja/operations.md#アンドンラインを止める-andon-stop-the-line) | [運用](../codex/ja/operations.md) | 異常に気づいた人が誰でもラインを止められれば、欠陥は下流へ流れない。下流で見つかれば、見つけるのも直すのも高くつく。 |
| `83` | [なぜなぜ分析 (Five Whys)](../codex/ja/operations.md#なぜなぜ分析-five-whys) | [運用](../codex/ja/operations.md) | 「なぜ失敗したか」への最初の答えはたいてい症状だ。症状だけを直しても原因は残り、また同じ失敗が起きる。 |
| `84` | [カオスエンジニアリング (Chaos Engineering)](../codex/ja/operations.md#カオスエンジニアリング-chaos-engineering) | [運用](../codex/ja/operations.md) | 一度も試されていない耐障害性は仮説にすぎない。予定を組もうと組むまいと、本番がいずれそれを試す。 |
| `85` | [統制ではなく文脈を (Context, Not Control)](../codex/ja/organization.md#統制ではなく文脈を-context-not-control) | [組織](../codex/ja/organization.md) | 組織が大きくなるほど、ルールと承認は共有された理解ほどにはスケールしにくい。手順を渡された人より目標の背景を渡された人のほうが現場でよい判断をする、というのが Netflix の主張だ。 |
| `86` | [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](../codex/ja/maintainability.md#コードの健全性を上げるなら承認する-approve-what-improves-code-health) | [保守性](../codex/ja/maintainability.md) | すべての変更に完璧を求めるとレビューが遅くなり、遅いレビューはコードベースを良くするどころか悪くする。 |
| `87` | [ビヨンセ・ルール (Beyoncé Rule)](../codex/ja/maintainability.md#ビヨンセルール-beyoncé-rule) | [保守性](../codex/ja/maintainability.md) | 共有コードベースでは、どのテストも確かめていない挙動こそが予告なく変わる。 |
| `88` | [チャーンルール (Churn Rule)](../codex/ja/organization.md#チャーンルール-churn-rule) | [組織](../codex/ja/organization.md) | 共有基盤を変えるチームが移行作業を利用者に押しつけられると、変更のコストは利用者の数だけ膨らむ。 |
| `89` | [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](../codex/ja/estimation.md#時間を固定しスコープを変える-fixed-time-variable-scope) | [見積り](../codex/ja/estimation.md) | スコープを固定して時間を固定しないと、ずれるのは期日で、スコープは残る。時間を固定すれば、何が大事かを選ばざるを得なくなる。 |
| `90` | [ストラングラーフィグ (Strangler Fig)](../codex/ja/maintainability.md#ストラングラーフィグ-strangler-fig) | [保守性](../codex/ja/maintainability.md) | 稼働中のシステムは、一度に置き換えるより、周縁から少しずつ置き換えるほうがたいてい安全だ。 |
| `91` | [退屈な技術を選べ (Choose Boring Technology)](../codex/ja/decision.md#退屈な技術を選べ-choose-boring-technology) | [意思決定](../codex/ja/decision.md) | 不慣れな技術を採り入れるたびに、未知の故障モードと恒久的な運用コストが付いてくる。チームが抱えられる数は多くない。 |
| `92` | [技術的負債 (Technical Debt)](../codex/ja/maintainability.md#技術的負債-technical-debt) | [保守性](../codex/ja/maintainability.md) | 問題を十分に理解する前に出したコードは、誰かが書き直すまで、そのコードをその後変えるたびに余計なコストを生む。 |
| `93` | [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](../codex/ja/maintainability.md#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) | [保守性](../codex/ja/maintainability.md) | 実際に使われているプログラムは、変わり続けなければ役に立たなくなる。そして変えるたびに、手をかけて単純にしない限り複雑になっていく。 |
| `94` | [バス係数 (Bus Factor)](../codex/ja/organization.md#バス係数-bus-factor) | [組織](../codex/ja/organization.md) | システムを動かし続けられる人が少ないほど、その将来は一人ひとりが辞めずにいることにかかってくる。 |
| `95` | [殺虫剤のパラドックス (Pesticide Paradox)](../codex/ja/maintainability.md#殺虫剤のパラドックス-pesticide-paradox) | [保守性](../codex/ja/maintainability.md) | バグを見つける方法はどれも、その方法では見つからないバグを残す。だから変わらないテストスイートが見つけるバグは減っていく。 |
| `96` | [スライドではなく文章で (Narratives, Not Slides)](../codex/ja/decision.md#スライドではなく文章で-narratives-not-slides) | [意思決定](../codex/ja/decision.md) | スライドと箇条書きに縮めた議論は、論点どうしのつながりを失う。文章なら露わになったはずの穴や警告が、気づかれないままレビューを通り抜ける。 |
| `97` | [ワン・バージョン・ルール (One-Version Rule)](../codex/ja/maintainability.md#ワンバージョンルール-one-version-rule) | [保守性](../codex/ja/maintainability.md) | 共有する依存先のどのバージョンを使うかを利用者が選べると、選ぶたびに、選んでいない誰かが衝突を抱える。 |
| `98` | [現地現物 (Genchi Genbutsu (Go and See))](../codex/ja/decision.md#現地現物-genchi-genbutsu-go-and-see) | [意思決定](../codex/ja/decision.md) | 報告をもとに下す判断は、実際に起きていることから離れていく。要約が一段挟まるたびに、その形式に収まらなかった細部が落ちるからだ。 |
| `99` | [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](../codex/ja/decision.md#信頼度で重みづけする意思決定-believability-weighted-decisions) | [意思決定](../codex/ja/decision.md) | 集団がどの意見も同じ一票と数えたり、役職に従ったりすると、実際にそれをやったことのある人が、やったことのない人に多数決で負ける。 |
| `100` | [ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))](../codex/ja/organization.md#ブレイントラスト-権限を持たない助言-braintrust-notes-without-authority) | [組織](../codex/ja/organization.md) | オーナーを覆せる人からの意見は、活かされるより先に防御の対象になる。修正を強制できない仲間なら率直に言えるし、オーナーも落ち着いて聞ける。 |
| `101` | [ブランドリーニの法則 (Brandolini's Law)](../codex/ja/cognition.md#ブランドリーニの法則-brandolinis-law) | [認知](../codex/ja/cognition.md) | 誤った主張を論破するには、それを言うよりはるかに手間がかかる。だから安い主張が大量に来ると、確かめる側の手が回らなくなりうる。 |
| `102` | [自動化バイアス (Automation Bias)](../codex/ja/cognition.md#自動化バイアス-automation-bias) | [認知](../codex/ja/cognition.md) | 自動化された補助を使う人は、自分で確かめる代わりにそれを頼りがちだ。補助が指摘しないものを見落とし、補助が間違っていてもそれに従う。 |
| `103` | [小さな変更 (Small Changes)](../codex/ja/maintainability.md#小さな変更-small-changes) | [保守性](../codex/ja/maintainability.md) | レビューに出す変更が大きいほど、一行ずつは丁寧に読まれなくなる。欠陥はすり抜け、最初に見てもらうまでの待ちも長くなる。 |
| `104` | [プログラミングは理論の構築である (Programming as Theory Building)](../codex/ja/maintainability.md#プログラミングは理論の構築である-programming-as-theory-building) | [保守性](../codex/ja/maintainability.md) | プログラムの設計は作った人たちの頭の中にあり、コードや文書が運べるのはその一部だけだ。だから作った人たちがいなくなると、文書がそろっていても、変更を重ねるうちに設計が崩れやすい。 |
| `105` | [テストオラクル問題 (Test Oracle Problem)](../codex/ja/maintainability.md#テストオラクル問題-test-oracle-problem) | [保守性](../codex/ja/maintainability.md) | テストが誤った答えを捕まえられるのは、コードとは別に正しい答えを知っているものがあるときだけだ。そして多くのプログラムには、それがない。 |
| `106` | [致命的な三点セット (The Lethal Trifecta)](../codex/ja/security.md#致命的な三点セット-the-lethal-trifecta) | [セキュリティ](../codex/ja/security.md) | 非公開データを読めて、外から来た内容を取り込み、外へデータを送れる AI エージェントは、その内容を書いた誰にでも操られてデータを漏らしうる。 |
| `107` | [遅延コスト (Cost of Delay)](../codex/ja/decision.md#遅延コスト-cost-of-delay) | [意思決定](../codex/ja/decision.md) | 仕事は大きさや勘、声の大きさで並べられ、待たせた週ごとに失う価値は数えられない。だから一番価値のある仕事が、目立つだけの仕事の後ろで待たされることが多い。 |
| `108` | [最終責任時点 (The Last Responsible Moment)](../codex/ja/decision.md#最終責任時点-the-last-responsible-moment) | [意思決定](../codex/ja/decision.md) | 早く決めすぎると推測がそのまま設計として固まる。待ちすぎると選択肢が黙って消え、誰も決めないまま成り行きで決まってしまう。 |
| `109` | [プレモーテム (Pre-Mortem)](../codex/ja/decision.md#プレモーテム-pre-mortem) | [意思決定](../codex/ja/decision.md) | すでに決まった計画に疑問を持つ人は、黙っていることが多い。失敗はもう起きたことにして、その理由を説明してもらうと、疑問が表に出てくる。 |
| `110` | [厄介な問題 (Wicked Problems)](../codex/ja/decision.md#厄介な問題-wicked-problems) | [意思決定](../codex/ja/decision.md) | 問題によっては、何が問題かを見極めることと解決策を選ぶことが同じ作業になる。だから設計を始める前に要求を固めることはできず、ここで終わりという地点もない。 |
| `111` | [大半のアイデアは失敗する (Most Ideas Fail)](../codex/ja/decision.md#大半のアイデアは失敗する-most-ideas-fail) | [意思決定](../codex/ja/decision.md) | 大手 Web 企業のオンライン対照実験では、チームが自分たちでふるいにかけた後のアイデアでも、測ってみると大半は効果がないか逆効果で、どれがそうかを専門家が事前に見分けるのも苦手なことが多い。 |
| `112` | [キングマンの公式 (Kingman's Formula)](../codex/ja/performance.md#キングマンの公式-kingmans-formula) | [性能](../codex/ja/performance.md) | サーバの稼働率が 100% に近づくほど、仕事がその前で待つ時間は急に伸びる。到着と処理のばらつきは、その伸びをさらに大きくする。 |
| `113` | [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](../codex/ja/organization.md#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule) | [組織](../codex/ja/organization.md) | ものを作る人には途切れない長い時間が要る。一時間刻みで回る予定表は、その時間を使えないほど細かく切ってしまう。 |
| `114` | [マクナマラの誤謬 (McNamara Fallacy)](../codex/ja/decision.md#マクナマラの誤謬-mcnamara-fallacy) | [意思決定](../codex/ja/decision.md) | 判断は数えられるものに寄っていき、やがて数えられないものは存在しないかのように扱われる。 |
| `115` | [トワイマンの法則 (Twyman's Law)](../codex/ja/cognition.md#トワイマンの法則-twymans-law) | [認知](../codex/ja/cognition.md) | それほど大きな本物の効果がめったにない場で指標が驚くほど大きく動いたら、本当の効果より、計測か分析のバグであることのほうが多い。 |
| `116` | [心理的安全性 (Psychological Safety)](../codex/ja/organization.md#心理的安全性-psychological-safety) | [組織](../codex/ja/organization.md) | チームが学べるのは、メンバーが間違いを認め、助けを求め、異を唱えるときだ。人がそうしやすくなるのは、そうしても安全だと信じているときだ。 |
| `117` | [エンドツーエンド原理 (End-to-End Arguments)](../codex/ja/distributed-systems.md#エンドツーエンド原理-end-to-end-arguments) | [分散システム](../codex/ja/distributed-systems.md) | 端点でしか完全に正しく作れない機能は、どのみち端点で作ることになる。下の層に作り込んでも、ほとんどはコストが増えるだけだ。 |
| `118` | [最小パワーの原則 (Rule of Least Power)](../codex/ja/maintainability.md#最小パワーの原則-rule-of-least-power) | [保守性](../codex/ja/maintainability.md) | データ、設定、ルールを書く言語が強力になるほど、ほかのものがそれを分析し、変換し、再利用することは難しくなる。 |
| `119` | [輪廻の輪 (Wheel of Reincarnation)](../codex/ja/systems.md#輪廻の輪-wheel-of-reincarnation) | [システム](../codex/ja/systems.md) | 主プロセッサから仕事を一つ引き取るために足したハードウェアは、安い機能追加を一段ずつ重ね、やがてそれ自体が汎用の計算機になる。するとその計算機に補助装置が付くか、仕事が主プロセッサに戻されるかして、同じ循環がもう一周始まる。 |
| `120` | [ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)](../codex/ja/maintainability.md#ゼロワン無限の法則-zero-one-infinity-rule) | [保守性](../codex/ja/maintainability.md) | 設計で許す数に、根拠のないまま一より大きな上限を設けると、それは利用者が覚えておくしかない例外になり、いずれ本当に必要な数がそこにぶつかる。 |
| `121` | [ハイゼンバグ仮説 (Heisenbug Hypothesis)](../codex/ja/distributed-systems.md#ハイゼンバグ仮説-heisenbug-hypothesis) | [分散システム](../codex/ja/distributed-systems.md) | テストを経て本番でしばらく動いたソフトウェアが落ちるのは、Jim Gray の推測では、ほとんどがタイミングや負荷、ハードウェアのまれな状態のせいだ。だから状態をきれいにしてやり直せば、通ることが多い。毎回同じように落ちるバグは、冗長化しても隠せない。 |
| `122` | [周期メッセージの同期 (Synchronization of Periodic Messages)](../codex/ja/distributed-systems.md#周期メッセージの同期-synchronization-of-periodic-messages) | [分散システム](../codex/ja/distributed-systems.md) | 別々のマシンで動く周期的な仕事（タイマー、ポーリング、経路更新、再試行、定時ジョブ）は、放っておいてもばらけたままではいない。弱い結びつきと共通のきっかけが足並みをそろえさせ、なめらかな負荷が突然とがった負荷に変わる。 |
| `123` | [銀の弾丸はない (No Silver Bullet)](../codex/ja/estimation.md#銀の弾丸はない-no-silver-bullet) | [見積り](../codex/ja/estimation.md) | ソフトウェアで難しいのは、作るものの概念を組み立てることで、それを書き表すことではない。だから書き表す手間を減らすだけの道具や手法は、どれか一つで十年のうちに生産性を十倍にすることはない。 |
| `124` | [ドッグフーディング (Dogfooding)](../codex/ja/operations.md#ドッグフーディング-dogfooding) | [運用](../codex/ja/operations.md) | 製品を作っていても毎日は使っていない人は、日々使えば出てくる欠陥や使いにくさにぶつからない。だから先に見つけるのは顧客になる。 |
| `125` | [バグ修正が持ち込むバグ (Bad Fix Injection)](../codex/ja/maintainability.md#バグ修正が持ち込むバグ-bad-fix-injection) | [保守性](../codex/ja/maintainability.md) | 修正は不具合が見えた場所から始まり、そのコードを知らない人が直すことも多い。だから修正のかなりの割合は、元のバグを残すか、新しいバグを持ち込む。 |
| `126` | [マム効果 (Mum Effect)](../codex/ja/organization.md#マム効果-mum-effect) | [組織](../codex/ja/organization.md) | プロジェクトが危ないと知っている人は、それを状況報告に書かないことが多い。だから悪い知らせは、方針を変えられる人のところに遅れて届くか、届かない。 |
| `127` | [変更の初期故障 (Infant Mortality of Change)](../codex/ja/operations.md#変更の初期故障-infant-mortality-of-change) | [運用](../codex/ja/operations.md) | 複雑な機器の故障は、古くなるにつれてではなく、誰かが手を入れた直後（オーバーホール、部品の交換）に集まる。ソフトウェアでも、障害の大半は変更（デプロイ、設定のプッシュ）をきっかけに起きる。故障を防ぐための作業でさえ、しばらくはシステムを壊れやすくすることがある。 |
| `128` | [ELIZA 効果 (ELIZA Effect)](../codex/ja/interaction.md#eliza-効果-eliza-effect) | [ヒューマンインタフェース](../codex/ja/interaction.md) | 会話を続けられるだけのプログラムに、人は理解を読み込む。そして、持っていない知識や判断力まであると思い込む。 |
| `129` | [終わらない九月 (Eternal September)](../codex/ja/organization.md#終わらない九月-eternal-september) | [組織](../codex/ja/organization.md) | コミュニティが規範を教えられる速さを超えて新しい人が来ると、規範は受け継がれなくなり、薄れはじめる。 |
| `130` | [インセンティブ両立性 (Incentive Compatibility)](../codex/ja/incentives.md#インセンティブ両立性-incentive-compatibility) | [インセンティブ](../codex/ja/incentives.md) | 共有の資源を、利用者が自分について申告した内容で配る仕組みでは、申告はいちばん得になる方向へずれていく。正直に申告することが各自にとって最善の手になっていない限り、そうなる。 |
| `131` | [共有地の悲劇 (Tragedy of the Commons)](../codex/ja/incentives.md#共有地の悲劇-tragedy-of-the-commons) | [インセンティブ](../codex/ja/incentives.md) | 誰にでも開かれ、誰も管理していない資源では、少し多く使った得は使った本人がすべて受け取り、費用は全員に薄く広がる。だから使う量は増え続け、やがて資源は全員にとって悪くなる。 |
| `132` | [最適化者の呪い (Optimizer's Curse)](../codex/ja/decision.md#最適化者の呪い-optimizers-curse) | [意思決定](../codex/ja/decision.md) | 誤差のある見積りをいくつか並べていちばん良く見えるものを選ぶと、どの見積りも正直に出したものでも、勝った案の見積りは高めに偏る。だから選んだ案は平均すると、選ぶ決め手になった数字に届かない。 |
| `133` | [メタステーブル障害 (Metastable Failures)](../codex/ja/distributed-systems.md#メタステーブル障害-metastable-failures) | [分散システム](../codex/ja/distributed-systems.md) | 公称の容量より下で効率よく回しているシステムでも、短いきっかけで過負荷に押し込まれることがある。そうなると、システム自身の再試行、キャッシュミス、フェイルオーバーが、きっかけが消えたあとも過負荷を続けさせる。負荷を捨てる、再試行を止める、再起動するといった強い手を誰かが打つまで抜け出せない。 |
| `134` | [ラフコンセンサスと動くコード (Rough Consensus and Running Code)](../codex/ja/decision.md#ラフコンセンサスと動くコード-rough-consensus-and-running-code) | [意思決定](../codex/ja/decision.md) | 命令できる人のいない集団が設計を頭数で決めると、正しい技術的な反対が、答えをもらえないまま数で負けることがある。欠陥は設計に残る。 |
| `135` | [プロトコルの硬直化 (Protocol Ossification)](../codex/ja/distributed-systems.md#プロトコルの硬直化-protocol-ossification) | [分散システム](../codex/ja/distributed-systems.md) | 変えられるように設計したのに一度も変わらないプロトコルの部分は、固定値のつもりで実装される。そして、初めて必要になったときに動かないことが多い。 |
| `136` | [離脱としてのフォーク (Fork as Exit)](../codex/ja/organization.md#離脱としてのフォーク-fork-as-exit) | [組織](../codex/ja/organization.md) | 利用者がコードを持って出ていくことが現実にできるほど、プロジェクトを動かす人たちには耳を傾ける理由ができる。 |

<!-- CODEX:END -->

## サイト

英語と日本語で、法典を「番号の振られた条文集」として読ませる、石碑のような編集デザインのサイトがあります。

```bash
cd website
npm install
npm run dev
```

`http://localhost:3000` を開いてください。

## コントリビュート

認知科学・安全工学・エンジニアリング史に確かな基盤を持つ法則を歓迎します。訂正はさらに歓迎します——出典の誤りは、このリポジトリに対して最も価値のある issue です。

**編集するファイルは `data/laws.yaml` だけです。** `README.md`・`translations/ja.md`・ウェブサイトのデータモジュールはすべてそこから生成され、内容がずれていると CI が失敗します。詳しい手順は [CONTRIBUTING.md](../CONTRIBUTING.md) を参照してください。

```bash
npm install
npm run validate      # data/laws.yaml の構造検査
npm run generate      # README.md / translations/ja.md / サイトのデータを再生成
npm run check:links   # 全出典 URL が生きているか検証
```

## ライセンス

- **コンテンツ**（`data/`・`README.md`・`translations/` の法典本文）は [CC BY-SA 4.0](../LICENSE)。利用・翻訳・派生は自由です。出典表示と同一ライセンスでの共有をお願いします。
- **コード**（`website/`・`scripts/` 以下）は [MIT](../website/LICENSE)。
