<img src="../website/public/banner.jpg" alt="Hammurabi — Laws Every Engineer Should Know" width="100%" />

**エンジニアリングの法則と、その歯止め。** どの条にも、現場での指針と一次資料の出典を付けている。

[![stars](https://img.shields.io/github/stars/kanywst/hammurabi?style=for-the-badge&color=1d47b8&labelColor=17181a)](https://github.com/kanywst/hammurabi/stargazers)
[![laws](https://img.shields.io/badge/%E6%B3%95%E5%89%87-133-1d47b8?style=for-the-badge&labelColor=17181a)](#法典)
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

<!-- CODEX:START -->

<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->

**状況から引く**

- **見積りが毎回ずれる:** [ホフスタッターの法則 (Hofstadter's Law)](#ホフスタッターの法則-hofstadters-law) · [90対90の法則 (Ninety-Ninety Rule)](#90対90の法則-ninety-ninety-rule) · [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) · [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law) · [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](#時間を固定しスコープを変える-fixed-time-variable-scope) · [マム効果 (Mum Effect)](#マム効果-mum-effect)
- **チームが大きくなってきた:** [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law) · [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) · [リンゲルマン効果 (Ringelmann Effect)](#リンゲルマン効果-ringelmann-effect) · [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law) · [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect) · [統制ではなく文脈を (Context, Not Control)](#統制ではなく文脈を-context-not-control) · [バス係数 (Bus Factor)](#バス係数-bus-factor) · [終わらない九月 (Eternal September)](#終わらない九月-eternal-september)
- **指標が数字合わせになっている:** [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [コブラ効果 (Cobra Effect)](#コブラ効果-cobra-effect) · [シャーキーの原理 (Shirky Principle)](#シャーキーの原理-shirky-principle) · [マクナマラの誤謬 (McNamara Fallacy)](#マクナマラの誤謬-mcnamara-fallacy) · [トワイマンの法則 (Twyman's Law)](#トワイマンの法則-twymans-law) · [インセンティブ両立性 (Incentive Compatibility)](#インセンティブ両立性-incentive-compatibility)
- **決めきれない:** [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit) · [パーキンソンの凡俗法則 (Law of Triviality)](#パーキンソンの凡俗法則-law-of-triviality) · [サンクコストの誤謬 (Sunk Cost Fallacy)](#サンクコストの誤謬-sunk-cost-fallacy) · [スライドではなく文章で (Narratives, Not Slides)](#スライドではなく文章で-narratives-not-slides) · [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](#信頼度で重みづけする意思決定-believability-weighted-decisions) · [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment)
- **障害が起きた後:** [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) · [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) · [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) · [ハンロンの剃刀 (Hanlon's Razor)](#ハンロンの剃刀-hanlons-razor) · [自動化の皮肉 (Ironies of Automation)](#自動化の皮肉-ironies-of-automation) · [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](#善意ではなく仕組み-mechanisms-not-good-intentions) · [殺虫剤のパラドックス (Pesticide Paradox)](#殺虫剤のパラドックス-pesticide-paradox) · [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) · [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias) · [心理的安全性 (Psychological Safety)](#心理的安全性-psychological-safety) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) · [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)
- **信頼性と開発速度がぶつかる:** [エラーバジェット (Error Budget)](#エラーバジェット-error-budget) · [トイル (Toil)](#トイル-toil) · [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [マーフィーの法則 (Murphy's Law)](#マーフィーの法則-murphys-law) · [作った者が運用する (You Build It, You Run It)](#作った者が運用する-you-build-it-you-run-it) · [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line) · [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering) · [技術的負債 (Technical Debt)](#技術的負債-technical-debt) · [ドッグフーディング (Dogfooding)](#ドッグフーディング-dogfooding) · [変更の初期故障 (Infant Mortality of Change)](#変更の初期故障-infant-mortality-of-change)
- **何かが遅い:** [アムダールの法則 (Amdahl's Law)](#アムダールの法則-amdahls-law) · [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) · [早すぎる最適化 (Premature Optimization)](#早すぎる最適化-premature-optimization) · [スケールの裾野 (The Tail at Scale)](#スケールの裾野-the-tail-at-scale) · [リトルの法則 (Little's Law)](#リトルの法則-littles-law) · [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) · [輪廻の輪 (Wheel of Reincarnation)](#輪廻の輪-wheel-of-reincarnation) · [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages) · [共有地の悲劇 (Tragedy of the Commons)](#共有地の悲劇-tragedy-of-the-commons)
- **古いコードを消す・作り直す:** [チェスタトンの柵 (Chesterton's Fence)](#チェスタトンの柵-chestertons-fence) · [セカンドシステム症候群 (Second-System Effect)](#セカンドシステム症候群-second-system-effect) · [ガルの法則 (Gall's Law)](#ガルの法則-galls-law) · [ハイラムの法則 (Hyrum's Law)](#ハイラムの法則-hyrums-law) · [イーグルソンの法則 (Eagleson's Law)](#イーグルソンの法則-eaglesons-law) · [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) · [ストラングラーフィグ (Strangler Fig)](#ストラングラーフィグ-strangler-fig) · [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule) · [チャーンルール (Churn Rule)](#チャーンルール-churn-rule) · [技術的負債 (Technical Debt)](#技術的負債-technical-debt) · [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) · [ワン・バージョン・ルール (One-Version Rule)](#ワンバージョンルール-one-version-rule) · [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building) · [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection) · [変更の初期故障 (Infant Mortality of Change)](#変更の初期故障-infant-mortality-of-change)
- **API やインタフェースを設計する:** [ハイラムの法則 (Hyrum's Law)](#ハイラムの法則-hyrums-law) · [ポステルの法則 (Postel's Law)](#ポステルの法則-postels-law) · [驚き最小の原則 (Principle of Least Astonishment)](#驚き最小の原則-principle-of-least-astonishment) · [リーキー・アブストラクション (Law of Leaky Abstractions)](#リーキーアブストラクション-law-of-leaky-abstractions) · [テスラーの複雑性保存則 (Tesler's Law)](#テスラーの複雑性保存則-teslers-law) · [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule) · [最小パワーの原則 (Rule of Least Power)](#最小パワーの原則-rule-of-least-power) · [ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)](#ゼロワン無限の法則-zero-one-infinity-rule) · [ELIZA 効果 (ELIZA Effect)](#eliza-効果-eliza-effect) · [インセンティブ両立性 (Incentive Compatibility)](#インセンティブ両立性-incentive-compatibility) · [共有地の悲劇 (Tragedy of the Commons)](#共有地の悲劇-tragedy-of-the-commons)
- **新しいものを作り始める:** [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [YAGNI (YAGNI)](#yagni-yagni) · [ガルの法則 (Gall's Law)](#ガルの法則-galls-law) · [劣っている方が勝つ (Worse is Better)](#劣っている方が勝つ-worse-is-better) · [KISS の原則 (KISS Principle)](#kiss-の原則-kiss-principle) · [XY問題 (XY Problem)](#xy問題-xy-problem) · [プレモーテム (Pre-Mortem)](#プレモーテム-pre-mortem) · [厄介な問題 (Wicked Problems)](#厄介な問題-wicked-problems) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail) · [銀の弾丸はない (No Silver Bullet)](#銀の弾丸はない-no-silver-bullet) · [ドッグフーディング (Dogfooding)](#ドッグフーディング-dogfooding) · [最適化者の呪い (Optimizer's Curse)](#最適化者の呪い-optimizers-curse)
- **技術を選ぶ:** [リンディ効果 (Lindy Effect)](#リンディ効果-lindy-effect) · [カーゴ・カルト・エンジニアリング (Cargo Cult Engineering)](#カーゴカルトエンジニアリング-cargo-cult-engineering) · [アマラの法則 (Amara's Law)](#アマラの法則-amaras-law) · [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) · [退屈な技術を選べ (Choose Boring Technology)](#退屈な技術を選べ-choose-boring-technology) · [最小パワーの原則 (Rule of Least Power)](#最小パワーの原則-rule-of-least-power) · [輪廻の輪 (Wheel of Reincarnation)](#輪廻の輪-wheel-of-reincarnation) · [銀の弾丸はない (No Silver Bullet)](#銀の弾丸はない-no-silver-bullet) · [最適化者の呪い (Optimizer's Curse)](#最適化者の呪い-optimizers-curse)
- **分散システムを組む:** [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing) · [CAP定理 (CAP Theorem)](#cap定理-cap-theorem) · [二人の将軍問題 (Two Generals Problem)](#二人の将軍問題-two-generals-problem) · [スケールの裾野 (The Tail at Scale)](#スケールの裾野-the-tail-at-scale) · [静的安定性 (Static Stability)](#静的安定性-static-stability) · [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) · [一定の作業量 (Constant Work)](#一定の作業量-constant-work) · [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering) · [エンドツーエンド原理 (End-to-End Arguments)](#エンドツーエンド原理-end-to-end-arguments) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) · [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)
- **権限と秘密を設計する:** [最小権限の原則 (Principle of Least Privilege)](#最小権限の原則-principle-of-least-privilege) · [ケルクホフスの原理 (Kerckhoffs's Principle)](#ケルクホフスの原理-kerckhoffss-principle) · [致命的な三点セット (The Lethal Trifecta)](#致命的な三点セット-the-lethal-trifecta)
- **AI の出力をさばききれない:** [ブランドリーニの法則 (Brandolini's Law)](#ブランドリーニの法則-brandolinis-law) · [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias) · [小さな変更 (Small Changes)](#小さな変更-small-changes) · [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem) · [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building) · [致命的な三点セット (The Lethal Trifecta)](#致命的な三点セット-the-lethal-trifecta) · [自動化の皮肉 (Ironies of Automation)](#自動化の皮肉-ironies-of-automation) · [ELIZA 効果 (ELIZA Effect)](#eliza-効果-eliza-effect) · [終わらない九月 (Eternal September)](#終わらない九月-eternal-september)
- **何を作るか決まらない:** [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay) · [厄介な問題 (Wicked Problems)](#厄介な問題-wicked-problems) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail) · [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment) · [マクナマラの誤謬 (McNamara Fallacy)](#マクナマラの誤謬-mcnamara-fallacy) · [最適化者の呪い (Optimizer's Curse)](#最適化者の呪い-optimizers-curse)
- **仕事と割り込みが多すぎる:** [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) · [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule) · [リトルの法則 (Little's Law)](#リトルの法則-littles-law) · [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) · [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) · [トイル (Toil)](#トイル-toil)

**コラム**

- **[チームで働く](https://kanywst.github.io/hammurabi/ja/columns/working-as-a-team/):** [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law) → [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) → [リンゲルマン効果 (Ringelmann Effect)](#リンゲルマン効果-ringelmann-effect) → [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect) → [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law) → [バス係数 (Bus Factor)](#バス係数-bus-factor) → [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) → [統制ではなく文脈を (Context, Not Control)](#統制ではなく文脈を-context-not-control) → [パーキンソンの凡俗法則 (Law of Triviality)](#パーキンソンの凡俗法則-law-of-triviality) → [スライドではなく文章で (Narratives, Not Slides)](#スライドではなく文章で-narratives-not-slides) → [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit)
- **[AI がコードを書くとき](https://kanywst.github.io/hammurabi/ja/columns/when-ai-writes-the-code/):** [ジェヴォンズのパラドックス (Jevons Paradox)](#ジェヴォンズのパラドックス-jevons-paradox) → [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) → [小さな変更 (Small Changes)](#小さな変更-small-changes) → [ブランドリーニの法則 (Brandolini's Law)](#ブランドリーニの法則-brandolinis-law) → [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias) → [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem) → [カーニハンの法則 (Kernighan's Law)](#カーニハンの法則-kernighans-law) → [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building) → [自動化の皮肉 (Ironies of Automation)](#自動化の皮肉-ironies-of-automation) → [致命的な三点セット (The Lethal Trifecta)](#致命的な三点セット-the-lethal-trifecta)
- **[何を作るか決める](https://kanywst.github.io/hammurabi/ja/columns/deciding-what-to-build/):** [XY問題 (XY Problem)](#xy問題-xy-problem) → [厄介な問題 (Wicked Problems)](#厄介な問題-wicked-problems) → [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) → [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail) → [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay) → [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment) → [プレモーテム (Pre-Mortem)](#プレモーテム-pre-mortem) → [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit) → [マクナマラの誤謬 (McNamara Fallacy)](#マクナマラの誤謬-mcnamara-fallacy)
- **[障害の前とあと](https://kanywst.github.io/hammurabi/ja/columns/before-and-after-an-incident/):** [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) → [割れ窓理論 (Broken Windows Theory)](#割れ窓理論-broken-windows-theory) → [正常性バイアス (Normalcy Bias)](#正常性バイアス-normalcy-bias) → [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line) → [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) → [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys) → [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) → [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) → [善意ではなく仕組み (Mechanisms, Not Good Intentions)](#善意ではなく仕組み-mechanisms-not-good-intentions) → [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering)
- **[数字で仕事を回すとき](https://kanywst.github.io/hammurabi/ja/columns/when-numbers-run-the-work/):** [パレートの法則 (Pareto Principle)](#パレートの法則-pareto-principle) → [マクナマラの誤謬 (McNamara Fallacy)](#マクナマラの誤謬-mcnamara-fallacy) → [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) → [コブラ効果 (Cobra Effect)](#コブラ効果-cobra-effect) → [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) → [トワイマンの法則 (Twyman's Law)](#トワイマンの法則-twymans-law) → [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) → [エラーバジェット (Error Budget)](#エラーバジェット-error-budget)
- **[速くしたいとき](https://kanywst.github.io/hammurabi/ja/columns/making-it-faster/):** [早すぎる最適化 (Premature Optimization)](#早すぎる最適化-premature-optimization) → [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) → [アムダールの法則 (Amdahl's Law)](#アムダールの法則-amdahls-law) → [リトルの法則 (Little's Law)](#リトルの法則-littles-law) → [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) → [スケールの裾野 (The Tail at Scale)](#スケールの裾野-the-tail-at-scale) → [一定の作業量 (Constant Work)](#一定の作業量-constant-work) → [ヴィルトの法則 (Wirth's Law)](#ヴィルトの法則-wirths-law)
- **[古いコードとつきあう](https://kanywst.github.io/hammurabi/ja/columns/living-with-old-code/):** [チェスタトンの柵 (Chesterton's Fence)](#チェスタトンの柵-chestertons-fence) → [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building) → [ハイラムの法則 (Hyrum's Law)](#ハイラムの法則-hyrums-law) → [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) → [技術的負債 (Technical Debt)](#技術的負債-technical-debt) → [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) → [セカンドシステム症候群 (Second-System Effect)](#セカンドシステム症候群-second-system-effect) → [ガルの法則 (Gall's Law)](#ガルの法則-galls-law) → [ストラングラーフィグ (Strangler Fig)](#ストラングラーフィグ-strangler-fig) → [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule)
- **[見積りがずれるわけ](https://kanywst.github.io/hammurabi/ja/columns/why-estimates-slip/):** [ホフスタッターの法則 (Hofstadter's Law)](#ホフスタッターの法則-hofstadters-law) → [90対90の法則 (Ninety-Ninety Rule)](#90対90の法則-ninety-ninety-rule) → [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) → [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) → [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law) → [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](#時間を固定しスコープを変える-fixed-time-variable-scope) → [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay)

**すべての法則**

| § | 法則 | カテゴリ | 核心 |
| --- | --- | --- | --- |
| `01` | [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) | 意思決定 | やり直せる決定にまで、やり直せない決定と同じ慎重さを払ってしまう。 |
| `02` | [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) | 安全工学 | すぐに害が出なかったルール違反は、いつの間にか当たり前になる。 |
| `03` | [チェスタトンの柵 (Chesterton's Fence)](#チェスタトンの柵-chestertons-fence) | システム | 経緯を知らないコードやルールは無駄に見え、理由も知らずに消したくなる。 |
| `04` | [正常性バイアス (Normalcy Bias)](#正常性バイアス-normalcy-bias) | 認知 | 本物の異常を前にしても、人はいつもの無害な説明に飛びつく。 |
| `05` | [パーキンソンの凡俗法則 (Law of Triviality)](#パーキンソンの凡俗法則-law-of-triviality) | 組織 | 議論は重要な部分ではなく、誰でも口を出せる簡単な部分に集中する。 |
| `06` | [ガルの法則 (Gall's Law)](#ガルの法則-galls-law) | システム | 動く複雑なシステムは、たいてい動く単純なシステムから育ったものだ。最初から設計したものが動くことはまれだ。 |
| `07` | [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law) | 組織 | システムの構造は、作るチーム同士の意思疎通の形に似てくる。 |
| `08` | [ハイラムの法則 (Hyrum's Law)](#ハイラムの法則-hyrums-law) | システム | 利用者が十分に多ければ、バグも含めた観測可能な挙動すべてに誰かが依存する。 |
| `09` | [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law) | 組織 | 遅れたプロジェクトに人を足すと、立ち上がりと調整にかかる手間が、増えた人の働きを上回り、かえって遅れがちだ。 |
| `10` | [XY問題 (XY Problem)](#xy問題-xy-problem) | 認知 | 人は本当の問題ではなく、自分が試している解決策について助けを求める。 |
| `11` | [ポステルの法則 (Postel's Law)](#ポステルの法則-postels-law) | 分散システム | 相手が仕様どおりに動く前提のシステムは、最初の逸脱にもろくなりがちだ。 |
| `12` | [ハンロンの剃刀 (Hanlon's Razor)](#ハンロンの剃刀-hanlons-razor) | 組織 | 疲労や文脈不足で説明がつく遅れやバグに、人は悪意を読み取ってしまう。 |
| `13` | [ホフスタッターの法則 (Hofstadter's Law)](#ホフスタッターの法則-hofstadters-law) | 見積り | 作業は見積りより長くかかる。それを織り込んで見積もっても、やはり長くかかる。 |
| `14` | [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) | インセンティブ | 数字を動かすことに報酬がつくと、その数字は実態を測らなくなる。 |
| `15` | [リンディ効果 (Lindy Effect)](#リンディ効果-lindy-effect) | システム | アイデアやソフトウェアは、長く生き残ったものほどこの先も長く残る可能性が高い。 |
| `16` | [サンクコストの誤謬 (Sunk Cost Fallacy)](#サンクコストの誤謬-sunk-cost-fallacy) | 意思決定 | すでに注ぎ込んだ分が惜しくて、失敗しているプロジェクトに投資し続ける。 |
| `17` | [カーゴ・カルト・エンジニアリング (Cargo Cult Engineering)](#カーゴカルトエンジニアリング-cargo-cult-engineering) | 認知 | うまくいった理由を理解しないまま、他社のやり方の形だけを真似る。 |
| `18` | [アムダールの法則 (Amdahl's Law)](#アムダールの法則-amdahls-law) | 性能 | ボトルネックが別の場所にあれば、一部を速くしても全体はほとんど速くならない。 |
| `19` | [リーキー・アブストラクション (Law of Leaky Abstractions)](#リーキーアブストラクション-law-of-leaky-abstractions) | システム | 込み入った抽象化はいずれ、隠したはずの下の層の詳細を露出させる。 |
| `20` | [パレートの法則 (Pareto Principle)](#パレートの法則-pareto-principle) | 意思決定 | 結果の大半は少数の原因から生まれる。たとえば、バグは一部のモジュールに集中する。 |
| `21` | [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) | 認知 | 成功例だけから結論を出すと、同じやり方で失敗した例が見えなくなる。 |
| `22` | [カーニハンの法則 (Kernighan's Law)](#カーニハンの法則-kernighans-law) | 保守性 | デバッグは書くより難しい。だから、最大限に凝って書いたコードは自分でもデバッグできない。 |
| `23` | [コブラ効果 (Cobra Effect)](#コブラ効果-cobra-effect) | インセンティブ | 問題を減らすための報酬が、問題を増やす行動に報いてしまう。 |
| `24` | [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) | 組織 | 人が安定して保てる関係は150人ほどだ。エンジニアリングではそこから、文脈を共有できる規模を超えると増員分は調整に消えると類推している。 |
| `25` | [劣っている方が勝つ (Worse is Better)](#劣っている方が勝つ-worse-is-better) | システム | 作りやすく広めやすい単純な設計は、正しいが複雑な設計に勝ちやすい。 |
| `26` | [カニンガムの法則 (Cunningham's Law)](#カニンガムの法則-cunninghams-law) | 組織 | 人は質問に答えるより、間違った答えを訂正するほうに熱心だ。 |
| `27` | [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect) | 組織 | 問題を目にする人が多いほど、一人ひとりが自分から動く可能性は下がる。 |
| `28` | [マーフィーの法則 (Murphy's Law)](#マーフィーの法則-murphys-law) | 安全工学 | 時間と負荷が十分にあれば、起こりうる故障はいずれ起きる。 |
| `29` | [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) | 保守性 | コードが劣化するのは、片付けが、めったに実施されないリファクタリングに先送りされがちだからだ。 |
| `30` | [テスラーの複雑性保存則 (Tesler's Law)](#テスラーの複雑性保存則-teslers-law) | システム | システムに本来備わる複雑さは消せない。誰か別の人に移るだけだ。 |
| `31` | [ダニング・クルーガー効果 (Dunning-Kruger Effect)](#ダニングクルーガー効果-dunning-kruger-effect) | 認知 | ある分野に疎い人ほど、自分の能力を過大評価しがちだ。 |
| `32` | [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) | 認知 | 一度知ってしまうと、知らなかったときの感覚を想像できなくなる。 |
| `33` | [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) | 安全工学 | どの防御層にも穴がある。事故は複数の層の穴がそろったときに起きる。 |
| `34` | [早すぎる最適化 (Premature Optimization)](#早すぎる最適化-premature-optimization) | 性能 | 計測する前に最適化すると、ボトルネックでない箇所に工数を使ってしまう。 |
| `35` | [リーナスの法則 (Linus's Law)](#リーナスの法則-linuss-law) | 保守性 | 一人では見つからないバグも、同じコードを見る別の人にはあっさり分かることが多い。 |
| `36` | [CAP定理 (CAP Theorem)](#cap定理-cap-theorem) | 分散システム | ネットワーク分断が起きたら、データストアは一貫性か可用性のどちらかを捨てる。 |
| `37` | [リトルの法則 (Little's Law)](#リトルの法則-littles-law) | 性能 | 安定した系では、系の中にある件数の平均は、到着率と平均滞在時間の積に等しい。 |
| `38` | [二人の将軍問題 (Two Generals Problem)](#二人の将軍問題-two-generals-problem) | 分散システム | 信頼できない通信路では、二者は合意できたと確信できない。 |
| `39` | [ピーターの法則 (Peter Principle)](#ピーターの法則-peter-principle) | 組織 | 人は苦手な役職にたどり着くまで昇進し、そこにとどまりがちだ。 |
| `40` | [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) | 組織 | 仕事は、完了までに使える時間をすべて使い切るまで膨らむ。 |
| `41` | [ヴィルトの法則 (Wirth's Law)](#ヴィルトの法則-wirths-law) | 性能 | ソフトウェアが遅くなる速さは、ハードウェアが速くなる速さを上回る。 |
| `42` | [90対90の法則 (Ninety-Ninety Rule)](#90対90の法則-ninety-ninety-rule) | 見積り | 残り1割の作業に、最初の9割と同じくらいの時間がかかりがちだ。 |
| `43` | [イーグルソンの法則 (Eagleson's Law)](#イーグルソンの法則-eaglesons-law) | 保守性 | 半年見ていない自分のコードは、他人が書いたコードも同然だ。 |
| `44` | [ヒックの法則 (Hick's Law)](#ヒックの法則-hicks-law) | ヒューマンインタフェース | 選択肢が増えるほど、人は一つを選ぶのに時間がかかる。 |
| `45` | [フィッツの法則 (Fitts's Law)](#フィッツの法則-fittss-law) | ヒューマンインタフェース | 小さく遠いターゲットほど、押すのに時間がかかり、押し間違えも増える。 |
| `46` | [ミラーの法則 (Miller's Law)](#ミラーの法則-millers-law) | 認知 | 作業記憶に保てるのは数個のまとまりだけだ（Miller は7前後とし、後の研究はもっと少ないとする）。 |
| `47` | [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing) | 分散システム | ネットワーク越しのコードは、本番では成り立たない8つの前提を暗に置いている。 |
| `48` | [自動化の皮肉 (Ironies of Automation)](#自動化の皮肉-ironies-of-automation) | 安全工学 | 自動化は人に最も難しい例外だけを残し、その対応に要る腕は使わないうちに鈍る。 |
| `49` | [最小権限の原則 (Principle of Least Privilege)](#最小権限の原則-principle-of-least-privilege) | セキュリティ | 不要な権限を持つ部品ほど、問題が起きたときの被害範囲が広がる。 |
| `50` | [ケルクホフスの原理 (Kerckhoffs's Principle)](#ケルクホフスの原理-kerckhoffss-principle) | セキュリティ | 設計が秘密である間だけ安全なシステムは、安全ではない。 |
| `51` | [グスタフソンの法則 (Gustafson's Law)](#グスタフソンの法則-gustafsons-law) | 性能 | 問題の規模が計算機とともに大きくなるなら、並列化の効果はほぼ比例して伸びる。 |
| `52` | [スケールの裾野 (The Tail at Scale)](#スケールの裾野-the-tail-at-scale) | 分散システム | 一つのリクエストが多数のサーバに分かれると、最も遅いサーバが応答時間を決める。 |
| `53` | [アシュビーの必要多様性の法則 (Ashby's Law of Requisite Variety)](#アシュビーの必要多様性の法則-ashbys-law-of-requisite-variety) | システム | 制御側は、対象がとりうる状態と同じだけの対応を持たないと制御できない。 |
| `54` | [デメテルの法則 (Law of Demeter)](#デメテルの法則-law-of-demeter) | 保守性 | 他のオブジェクトの内部をたどるコードは、その連鎖のどこが変わっても壊れる。 |
| `55` | [ジェヴォンズのパラドックス (Jevons Paradox)](#ジェヴォンズのパラドックス-jevons-paradox) | インセンティブ | 資源を安く使えるようにすると、かえって総使用量が増えることがある。 |
| `56` | [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) | 安全工学 | 複雑で密に結合したシステムでは、事故は構造そのものから生じる。 |
| `57` | [割れ窓理論 (Broken Windows Theory)](#割れ窓理論-broken-windows-theory) | 安全工学 | 放置された小さな乱れは、基準は守らなくてよいという合図になり、さらに乱れを呼びやすい。 |
| `58` | [YAGNI (YAGNI)](#yagni-yagni) | 保守性 | 想像した将来のために書いたコードは、今の工数を食い、実際の要件に合うこともまれだ。 |
| `59` | [KISS の原則 (KISS Principle)](#kiss-の原則-kiss-principle) | 保守性 | システムは、普通の人が悪条件の中でも直せる程度に単純である必要がある。 |
| `60` | [DRY 原則 (DRY Principle)](#dry-原則-dry-principle) | 保守性 | 同じ知識を二か所に置くと、一緒に変わる保証がないので食い違っていく。 |
| `61` | [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) | 性能 | システムの処理量は、最も詰まっている一か所で決まる。 |
| `62` | [オッカムの剃刀 (Occam's Razor)](#オッカムの剃刀-occams-razor) | 認知 | 検証されていない仮定が最も少ない説明が、たいてい正しい。 |
| `63` | [単一責任の原則 (Single Responsibility Principle)](#単一責任の原則-single-responsibility-principle) | 保守性 | 二つの利用者グループに使われるモジュールには、両方から食い違う変更要求が届く。 |
| `64` | [驚き最小の原則 (Principle of Least Astonishment)](#驚き最小の原則-principle-of-least-astonishment) | ヒューマンインタフェース | 利用者を驚かせる挙動は、少し劣っても予想どおりの挙動より高くつく。 |
| `65` | [セカンドシステム症候群 (Second-System Effect)](#セカンドシステム症候群-second-system-effect) | システム | 最初の成功のあと、設計者は先送りしたアイデアを二作目に詰め込みがちだ。 |
| `66` | [ムーアの法則 (Moore's Law)](#ムーアの法則-moores-law) | 性能 | 部品単価が最も安くなるチップのトランジスタ数は、約2年ごとに倍になる。 |
| `67` | [アマラの法則 (Amara's Law)](#アマラの法則-amaras-law) | 見積り | 新しい技術は、最初の数年は過大評価され、十年単位では過小評価される。 |
| `68` | [苦い教訓 (The Bitter Lesson)](#苦い教訓-the-bitter-lesson) | システム | AIでは長い目で見ると、計算量とともに伸びる汎用手法が、人が作り込んだ知識に勝ってきた。 |
| `69` | [メトカーフの法則 (Metcalfe's Law)](#メトカーフの法則-metcalfes-law) | システム | ノードが一つ増えるたびに既存の全ノードの価値が上がり、価値は規模より速く増える。 |
| `70` | [リンゲルマン効果 (Ringelmann Effect)](#リンゲルマン効果-ringelmann-effect) | 組織 | 集団が大きくなるほど、一人ひとりが出す力は減る。誰の成果か見えないと特にそうだ。 |
| `71` | [シャーキーの原理 (Shirky Principle)](#シャーキーの原理-shirky-principle) | インセンティブ | 組織は、自分たちが存在する理由である問題を残そうとする。 |
| `72` | [エラーバジェット (Error Budget)](#エラーバジェット-error-budget) | 運用 | 100% 未満の SLO は許容できる失敗の量を決める。その量は使ってよい予算だ。 |
| `73` | [トイル (Toil)](#トイル-toil) | 運用 | 手作業の繰り返し運用はサービスと一緒に増え、放っておけば開発の時間を食い尽くす。 |
| `74` | [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) | 運用 | 障害のいちばん近くにいた人を罰すると、人は自分のしたことを隠すようになる。 |
| `75` | [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) | 意思決定 | 解決策から始めると、誰も必要としないものを作ることが多い。発表文から始めれば早く気づける。 |
| `76` | [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit) | 意思決定 | 全員の同意を待つより、決めて実行し、誤りなら軌道修正するほうが速いことが多い。 |
| `77` | [作った者が運用する (You Build It, You Run It)](#作った者が運用する-you-build-it-you-run-it) | 運用 | サービスを作るチームが運用も担えば、運用上の弱点のコストは、それを直せる人のところに落ちる。 |
| `78` | [静的安定性 (Static Stability)](#静的安定性-static-stability) | 分散システム | 障害を乗り切るのに新しい動作が必要なシステムは、状況がいちばん悪いときにその動作が成功することに頼っている。 |
| `79` | [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) | 分散システム | フォールバック経路は何かがすでに失敗したあとでしか動かない。だから、システムでいちばん試されていないコードが最悪の条件で動く。 |
| `80` | [一定の作業量 (Constant Work)](#一定の作業量-constant-work) | 分散システム | 変更や障害の数に応じて仕事が増えるシステムは、余力がいちばん少ないときにいちばん多くの仕事をする。 |
| `81` | [善意ではなく仕組み (Mechanisms, Not Good Intentions)](#善意ではなく仕組み-mechanisms-not-good-intentions) | 組織 | 失敗のあとで「もっと気をつけろ」と求めても、ほとんど何も変わらない。失敗した人は、もともと気をつけていたからだ。 |
| `82` | [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line) | 運用 | 異常に気づいた人が誰でもラインを止められれば、欠陥は下流へ流れない。下流で見つかれば、見つけるのも直すのも高くつく。 |
| `83` | [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys) | 運用 | 「なぜ失敗したか」への最初の答えはたいてい症状だ。症状だけを直しても原因は残り、また同じ失敗が起きる。 |
| `84` | [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering) | 運用 | 一度も試されていない耐障害性は仮説にすぎない。予定を組もうと組むまいと、本番がいずれそれを試す。 |
| `85` | [統制ではなく文脈を (Context, Not Control)](#統制ではなく文脈を-context-not-control) | 組織 | 組織が大きくなるほど、ルールと承認は共有された理解ほどにはスケールしにくい。手順を渡された人より目標の背景を渡された人のほうが現場でよい判断をする、というのが Netflix の主張だ。 |
| `86` | [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](#コードの健全性を上げるなら承認する-approve-what-improves-code-health) | 保守性 | すべての変更に完璧を求めるとレビューが遅くなり、遅いレビューはコードベースを良くするどころか悪くする。 |
| `87` | [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule) | 保守性 | 共有コードベースでは、どのテストも確かめていない挙動こそが予告なく変わる。 |
| `88` | [チャーンルール (Churn Rule)](#チャーンルール-churn-rule) | 組織 | 共有基盤を変えるチームが移行作業を利用者に押しつけられると、変更のコストは利用者の数だけ膨らむ。 |
| `89` | [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](#時間を固定しスコープを変える-fixed-time-variable-scope) | 見積り | スコープを固定して時間を固定しないと、ずれるのは期日で、スコープは残る。時間を固定すれば、何が大事かを選ばざるを得なくなる。 |
| `90` | [ストラングラーフィグ (Strangler Fig)](#ストラングラーフィグ-strangler-fig) | 保守性 | 稼働中のシステムは、一度に置き換えるより、周縁から少しずつ置き換えるほうがたいてい安全だ。 |
| `91` | [退屈な技術を選べ (Choose Boring Technology)](#退屈な技術を選べ-choose-boring-technology) | 意思決定 | 不慣れな技術を採り入れるたびに、未知の故障モードと恒久的な運用コストが付いてくる。チームが抱えられる数は多くない。 |
| `92` | [技術的負債 (Technical Debt)](#技術的負債-technical-debt) | 保守性 | 問題を十分に理解する前に出したコードは、誰かが書き直すまで、そのコードをその後変えるたびに余計なコストを生む。 |
| `93` | [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) | 保守性 | 実際に使われているプログラムは、変わり続けなければ役に立たなくなる。そして変えるたびに、手をかけて単純にしない限り複雑になっていく。 |
| `94` | [バス係数 (Bus Factor)](#バス係数-bus-factor) | 組織 | システムを動かし続けられる人が少ないほど、その将来は一人ひとりが辞めずにいることにかかってくる。 |
| `95` | [殺虫剤のパラドックス (Pesticide Paradox)](#殺虫剤のパラドックス-pesticide-paradox) | 保守性 | バグを見つける方法はどれも、その方法では見つからないバグを残す。だから変わらないテストスイートが見つけるバグは減っていく。 |
| `96` | [スライドではなく文章で (Narratives, Not Slides)](#スライドではなく文章で-narratives-not-slides) | 意思決定 | スライドと箇条書きに縮めた議論は、論点どうしのつながりを失う。文章なら露わになったはずの穴や警告が、気づかれないままレビューを通り抜ける。 |
| `97` | [ワン・バージョン・ルール (One-Version Rule)](#ワンバージョンルール-one-version-rule) | 保守性 | 共有する依存先のどのバージョンを使うかを利用者が選べると、選ぶたびに、選んでいない誰かが衝突を抱える。 |
| `98` | [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) | 意思決定 | 報告をもとに下す判断は、実際に起きていることから離れていく。要約が一段挟まるたびに、その形式に収まらなかった細部が落ちるからだ。 |
| `99` | [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](#信頼度で重みづけする意思決定-believability-weighted-decisions) | 意思決定 | 集団がどの意見も同じ一票と数えたり、役職に従ったりすると、実際にそれをやったことのある人が、やったことのない人に多数決で負ける。 |
| `100` | [ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))](#ブレイントラスト-権限を持たない助言-braintrust-notes-without-authority) | 組織 | オーナーを覆せる人からの意見は、活かされるより先に防御の対象になる。修正を強制できない仲間なら率直に言えるし、オーナーも落ち着いて聞ける。 |
| `101` | [ブランドリーニの法則 (Brandolini's Law)](#ブランドリーニの法則-brandolinis-law) | 認知 | 誤った主張を論破するには、それを言うよりはるかに手間がかかる。だから安い主張が大量に来ると、確かめる側の手が回らなくなりうる。 |
| `102` | [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias) | 認知 | 自動化された補助を使う人は、自分で確かめる代わりにそれを頼りがちだ。補助が指摘しないものを見落とし、補助が間違っていてもそれに従う。 |
| `103` | [小さな変更 (Small Changes)](#小さな変更-small-changes) | 保守性 | レビューに出す変更が大きいほど、一行ずつは丁寧に読まれなくなる。欠陥はすり抜け、最初に見てもらうまでの待ちも長くなる。 |
| `104` | [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building) | 保守性 | プログラムの設計は作った人たちの頭の中にあり、コードや文書が運べるのはその一部だけだ。だから作った人たちがいなくなると、文書がそろっていても、変更を重ねるうちに設計が崩れやすい。 |
| `105` | [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem) | 保守性 | テストが誤った答えを捕まえられるのは、コードとは別に正しい答えを知っているものがあるときだけだ。そして多くのプログラムには、それがない。 |
| `106` | [致命的な三点セット (The Lethal Trifecta)](#致命的な三点セット-the-lethal-trifecta) | セキュリティ | 非公開データを読めて、外から来た内容を取り込み、外へデータを送れる AI エージェントは、その内容を書いた誰にでも操られてデータを漏らしうる。 |
| `107` | [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay) | 意思決定 | 仕事は大きさや勘、声の大きさで並べられ、待たせた週ごとに失う価値は数えられない。だから一番価値のある仕事が、目立つだけの仕事の後ろで待たされることが多い。 |
| `108` | [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment) | 意思決定 | 早く決めすぎると推測がそのまま設計として固まる。待ちすぎると選択肢が黙って消え、誰も決めないまま成り行きで決まってしまう。 |
| `109` | [プレモーテム (Pre-Mortem)](#プレモーテム-pre-mortem) | 意思決定 | すでに決まった計画に疑問を持つ人は、黙っていることが多い。失敗はもう起きたことにして、その理由を説明してもらうと、疑問が表に出てくる。 |
| `110` | [厄介な問題 (Wicked Problems)](#厄介な問題-wicked-problems) | 意思決定 | 問題によっては、何が問題かを見極めることと解決策を選ぶことが同じ作業になる。だから設計を始める前に要求を固めることはできず、ここで終わりという地点もない。 |
| `111` | [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail) | 意思決定 | 大手 Web 企業のオンライン対照実験では、チームが自分たちでふるいにかけた後のアイデアでも、測ってみると大半は効果がないか逆効果で、どれがそうかを専門家が事前に見分けるのも苦手なことが多い。 |
| `112` | [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) | 性能 | サーバの稼働率が 100% に近づくほど、仕事がその前で待つ時間は急に伸びる。到着と処理のばらつきは、その伸びをさらに大きくする。 |
| `113` | [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule) | 組織 | ものを作る人には途切れない長い時間が要る。一時間刻みで回る予定表は、その時間を使えないほど細かく切ってしまう。 |
| `114` | [マクナマラの誤謬 (McNamara Fallacy)](#マクナマラの誤謬-mcnamara-fallacy) | 意思決定 | 判断は数えられるものに寄っていき、やがて数えられないものは存在しないかのように扱われる。 |
| `115` | [トワイマンの法則 (Twyman's Law)](#トワイマンの法則-twymans-law) | 認知 | それほど大きな本物の効果がめったにない場で指標が驚くほど大きく動いたら、本当の効果より、計測か分析のバグであることのほうが多い。 |
| `116` | [心理的安全性 (Psychological Safety)](#心理的安全性-psychological-safety) | 組織 | チームが学べるのは、メンバーが間違いを認め、助けを求め、異を唱えるときだ。人がそうしやすくなるのは、そうしても安全だと信じているときだ。 |
| `117` | [エンドツーエンド原理 (End-to-End Arguments)](#エンドツーエンド原理-end-to-end-arguments) | 分散システム | 端点でしか完全に正しく作れない機能は、どのみち端点で作ることになる。下の層に作り込んでも、ほとんどはコストが増えるだけだ。 |
| `118` | [最小パワーの原則 (Rule of Least Power)](#最小パワーの原則-rule-of-least-power) | 保守性 | データ、設定、ルールを書く言語が強力になるほど、ほかのものがそれを分析し、変換し、再利用することは難しくなる。 |
| `119` | [輪廻の輪 (Wheel of Reincarnation)](#輪廻の輪-wheel-of-reincarnation) | システム | 主プロセッサから仕事を一つ引き取るために足したハードウェアは、安い機能追加を一段ずつ重ね、やがてそれ自体が汎用の計算機になる。するとその計算機に補助装置が付くか、仕事が主プロセッサに戻されるかして、同じ循環がもう一周始まる。 |
| `120` | [ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)](#ゼロワン無限の法則-zero-one-infinity-rule) | 保守性 | 設計で許す数に、根拠のないまま一より大きな上限を設けると、それは利用者が覚えておくしかない例外になり、いずれ本当に必要な数がそこにぶつかる。 |
| `121` | [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) | 分散システム | テストを経て本番でしばらく動いたソフトウェアが落ちるのは、Jim Gray の推測では、ほとんどがタイミングや負荷、ハードウェアのまれな状態のせいだ。だから状態をきれいにしてやり直せば、通ることが多い。毎回同じように落ちるバグは、冗長化しても隠せない。 |
| `122` | [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages) | 分散システム | 別々のマシンで動く周期的な仕事（タイマー、ポーリング、経路更新、再試行、定時ジョブ）は、放っておいてもばらけたままではいない。弱い結びつきと共通のきっかけが足並みをそろえさせ、なめらかな負荷が突然とがった負荷に変わる。 |
| `123` | [銀の弾丸はない (No Silver Bullet)](#銀の弾丸はない-no-silver-bullet) | 見積り | ソフトウェアで難しいのは、作るものの概念を組み立てることで、それを書き表すことではない。だから書き表す手間を減らすだけの道具や手法は、どれか一つで十年のうちに生産性を十倍にすることはない。 |
| `124` | [ドッグフーディング (Dogfooding)](#ドッグフーディング-dogfooding) | 運用 | 製品を作っていても毎日は使っていない人は、日々使えば出てくる欠陥や使いにくさにぶつからない。だから先に見つけるのは顧客になる。 |
| `125` | [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection) | 保守性 | 修正は不具合が見えた場所から始まり、そのコードを知らない人が直すことも多い。だから修正のかなりの割合は、元のバグを残すか、新しいバグを持ち込む。 |
| `126` | [マム効果 (Mum Effect)](#マム効果-mum-effect) | 組織 | プロジェクトが危ないと知っている人は、それを状況報告に書かないことが多い。だから悪い知らせは、方針を変えられる人のところに遅れて届くか、届かない。 |
| `127` | [変更の初期故障 (Infant Mortality of Change)](#変更の初期故障-infant-mortality-of-change) | 運用 | 複雑な機器の故障は、古くなるにつれてではなく、誰かが手を入れた直後（オーバーホール、部品の交換）に集まる。ソフトウェアでも、障害の大半は変更（デプロイ、設定のプッシュ）をきっかけに起きる。故障を防ぐための作業でさえ、しばらくはシステムを壊れやすくすることがある。 |
| `128` | [ELIZA 効果 (ELIZA Effect)](#eliza-効果-eliza-effect) | ヒューマンインタフェース | 会話を続けられるだけのプログラムに、人は理解を読み込む。そして、持っていない知識や判断力まであると思い込む。 |
| `129` | [終わらない九月 (Eternal September)](#終わらない九月-eternal-september) | 組織 | コミュニティが規範を教えられる速さを超えて新しい人が来ると、規範は受け継がれなくなり、薄れはじめる。 |
| `130` | [インセンティブ両立性 (Incentive Compatibility)](#インセンティブ両立性-incentive-compatibility) | インセンティブ | 共有の資源を、利用者が自分について申告した内容で配る仕組みでは、申告はいちばん得になる方向へずれていく。正直に申告することが各自にとって最善の手になっていない限り、そうなる。 |
| `131` | [共有地の悲劇 (Tragedy of the Commons)](#共有地の悲劇-tragedy-of-the-commons) | インセンティブ | 誰にでも開かれ、誰も管理していない資源では、少し多く使った得は使った本人がすべて受け取り、費用は全員に薄く広がる。だから使う量は増え続け、やがて資源は全員にとって悪くなる。 |
| `132` | [最適化者の呪い (Optimizer's Curse)](#最適化者の呪い-optimizers-curse) | 意思決定 | 誤差のある見積りをいくつか並べていちばん良く見えるものを選ぶと、どの見積りも正直に出したものでも、勝った案の見積りは高めに偏る。だから選んだ案は平均すると、選ぶ決め手になった数字に届かない。 |
| `133` | [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures) | 分散システム | 公称の容量より下で効率よく回しているシステムでも、短いきっかけで過負荷に押し込まれることがある。そうなると、システム自身の再試行、キャッシュミス、フェイルオーバーが、きっかけが消えたあとも過負荷を続けさせる。負荷を捨てる、再試行を止める、再起動するといった強い手を誰かが打つまで抜け出せない。 |

### タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)

`§ 01` · 意思決定

- **概念:** やり直せる決定にまで、やり直せない決定と同じ慎重さを払ってしまう。
- **心得:** 確信の度合いより先に、やり直せるかを問う
- **メカニズム:** Bezos の手紙は組織について論じている。会社は大きくなるにつれ、取り返しのつかない決定（タイプ1）向けの重い手順を、やり直せる決定（タイプ2）も含めたほとんどの決定に使うようになる。手紙によれば、その結果は「遅さ、考えなしのリスク回避、実験の不足、そしてその帰結としての発明の減少」だ。
- **対立概念:** **隠れた一方通行のドア** — やり直せるように見えて実はやり直せない決定は多い（公開 API、ディスクに書いたデータ形式、顧客に告知した価格）。こうした決定を速く通すと、取り消せない約束を世に出してしまう。
- **判断の指針:** 議論の予定を組む前に、その決定がどちらの種類かを見極める。1スプリント以内に、受け入れられるコストでやり直せるなら、一人か少人数が今週中に決める。完全なレビューは、永続化するデータ、公開インタフェース、セキュリティ、顧客にすでに約束したことに関わる決定に限る。
- **出典:** Jeff Bezos『2015 年 株主への手紙』(Amazon.com, Inc., 2016 年 4 月提出)。"Type 1 / Type 2 decisions" という枠組みの出典。1997 年の手紙は「Day 1」の手紙で、この枠組みは含まれていない。 — [原典 ↗](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm)
- **関連:** [サンクコストの誤謬 (Sunk Cost Fallacy)](#サンクコストの誤謬-sunk-cost-fallacy) · [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) · [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit) · [スライドではなく文章で (Narratives, Not Slides)](#スライドではなく文章で-narratives-not-slides) · [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem) · [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment)

### 逸脱の常態化 (Normalization of Deviance)

`§ 02` · 安全工学

- **概念:** すぐに害が出なかったルール違反は、いつの間にか当たり前になる。
- **心得:** 何も起きなかった例外は、安全の証明ではない
- **メカニズム:** Vaughan が NASA で見つけたのは、ルールを破る悪人ではなかった。O リングの侵食が見つかってもシャトルが無事に戻るたびに、技術者はそれを記録し、許容範囲内と判断し、次の飛行で許容する範囲を広げた。どの段階にも理由があり、承認も通っていた。逸脱は組織の通常の手続きを経て標準になったので、誰もリスクを取っているとは感じなかった。
- **対立概念:** **エラーバジェット** — 逸脱がすべて前兆とは限らない。一つ残らず調べるチームは出荷が止まり、やがて調査そのものを無視し始める。許容量を合意しておけば、本物の警報が埋もれない。
- **判断の指針:** チェックが失敗したまま出荷するなら、誰がなぜ決めたか、いつ見直すかを書き残す。ポストモーテムでは、過去のどの例外のせいで今回が当たり前に見えたのかを問う。
- **実例:** 2003年のスペースシャトル・コロンビア喪失を調べた事故調査委員会は、断熱材の剥落がそれ以前の多くの飛行で起きており、目視で確認できた飛行の10%では左バイポッド部の断熱材が剥がれていたと指摘した。NASA はこれを普通のことと見なすようになっていた。2002年10月の STS-112 で大きな断熱材片が固体ロケットブースターに当たったときも、経営陣は飛行中異常に指定せず、格下げした「対応事項」として扱った。 [記録 ↗](https://govinfo.library.unt.edu/caib/news/report/pdf/vol1/chapters/chapter8.pdf)
- **出典:** Diane Vaughan『The Challenger Launch Decision: Risky Technology, Culture, and Deviance at NASA』(University of Chicago Press, 1996、増補版 2016、本項のリンク先)。チャレンジャー号の O リングをめぐる判断の分析から生まれたこの用語の出典。 — [原典 ↗](https://www.press.uchicago.edu/ucp/books/book/chicago/C/bo22781921.html)
- **関連:** [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) · [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) · [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) · [正常性バイアス (Normalcy Bias)](#正常性バイアス-normalcy-bias) · [割れ窓理論 (Broken Windows Theory)](#割れ窓理論-broken-windows-theory) · [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) · [エラーバジェット (Error Budget)](#エラーバジェット-error-budget) · [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line) · [マム効果 (Mum Effect)](#マム効果-mum-effect)

### チェスタトンの柵 (Chesterton's Fence)

`§ 03` · システム

- **概念:** 経緯を知らないコードやルールは無駄に見え、理由も知らずに消したくなる。
- **心得:** 理由を知ってから消す。ただし探すのは期限つきで
- **メカニズム:** ルールやコードの分岐に残っているのは問題への答えで、問題そのものは残っていない。それが防いでいる障害も、誰のために書かれたかも、誰が足したかも、ファイルにはまず書かれていないので、答えは雑音に見える。消すのは安く、一瞬で済む。そのコストは、元の問題が戻ってきたときに、たいてい別の誰かに回ってくる。
- **対立概念:** **期限付きの経緯調査** — この規則を絶対視すると何ひとつ消せなくなる。理由を知っていた人がいなくなり、理由ごと失われていることもあるからだ。
- **判断の指針:** その「柵」（コードやルール）がなぜ立てられたのかを説明できるまで、取り除かない。ただし調べる期限は決めておく。期限が来たら、ロールバックを用意してフラグの裏で外し、どこから苦情が出るかを見る。
- **実例:** 2006年、Debian のメンテナが OpenSSL の乱数生成器から1行を削除した。Valgrind が未初期化メモリの読み取りとして警告していたからで、本人は「乱数生成器に実際どう影響するのか見当がつかない」と書いていた。その行こそが呼び出し側のデータをエントロピープールに加える処理で、削除後に予測不能な入力として残ったのはプロセス ID だけだった。2008年5月に欠陥が公表されるまで、Debian 系の ssh-keygen は鍵の種類と長さごとに約32,767通りの鍵しか作れなかった。 [記録 ↗](https://research.swtch.com/openssl)
- **出典:** G. K. Chesterton『The Thing』(1929)。道に立つ柵の寓話の出典。 — [原典 ↗](https://www.chesterton.org/taking-a-fence-down/)
- **関連:** [イーグルソンの法則 (Eagleson's Law)](#イーグルソンの法則-eaglesons-law) · [YAGNI (YAGNI)](#yagni-yagni) · [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection)

### 正常性バイアス (Normalcy Bias)

`§ 04` · 認知

- **概念:** 本物の異常を前にしても、人はいつもの無害な説明に飛びつく。
- **心得:** 打ち消す前に、本物だったら何が起きるかを考える
- **メカニズム:** たいていの異常は本当にいつものことなので、いつもの説明はたいてい当たる。だから人はその説明に飛びつく癖がつく。本物の緊急事態では、この癖が対応を遅らせる。人は確証を探し、周りに確かめ、やりかけの作業を片付けてから動く。障害対応では、データベースの破損が進んでいる最中に「たぶん一時的なネットワークの瞬断だろう」という声が上がる。
- **対立概念:** **アラーム疲れ** — 異常のたびに崩壊の始まりとして扱えばオンコールが燃え尽き、何でもエスカレーションする人はやがて相手にされなくなる。たいていの異常は本当にいつものことだ。
- **判断の指針:** 異常が起きたら、「これがシステム全体の崩壊の始まりだとしたら、この先10分で何が起きるか」を考える。その答えが怖いなら、すぐに調査する。
- **出典:** 特定の提唱者はいない。避難が遅れる理由を調べた災害研究から生まれた言葉である。Amanda Ripley『The Unthinkable: Who Survives When Disaster Strikes — and Why』(Crown, 2008) が本項の拠り所で、世界貿易センターでの避難の遅れも扱う。広瀬弘忠『人はなぜ逃げおくれるのか ―災害の心理学』(集英社新書, 2004) も同じ現象を扱う。 — [原典 ↗](https://en.wikipedia.org/wiki/Normalcy_bias)
- **関連:** [マーフィーの法則 (Murphy's Law)](#マーフィーの法則-murphys-law) · [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [オッカムの剃刀 (Occam's Razor)](#オッカムの剃刀-occams-razor)

### パーキンソンの凡俗法則 (Law of Triviality)

`§ 05` · 組織

- **概念:** 議論は重要な部分ではなく、誰でも口を出せる簡単な部分に集中する。
- **心得:** 議論は、意見の多いところでなくリスクの大きいところに使う
- **メカニズム:** Parkinson の委員会は原子炉の計画を数分で承認し、自転車置き場には45分かける。自転車置き場なら誰でも思い描けるが、原子炉を判断できる人は少ないからだ。分かることに口を出すと役に立った気になれるし、議論のコストは議題によらず変わらない。そのため注意は、最も重要な議題ではなく、最も口を出しやすい議題に流れる。
- **対立概念:** **名前はインタフェースである** — 議論しやすい小さなことが、後から変えられないこともある。公開 API の名前や設定キーは、議論するのは安いが、リリース後に変えるのは高くつく。
- **判断の指針:** ツールで決められること（整形、import の順序、lint ルール）は人のレビューから外す。レビューのやり取りがスタイルの話ばかりになったら打ち切り、変更のうち最もリスクの高い部分について一つ質問する。会議では、金額やリスクの最も大きい議題を最初に置く。
- **実例:** 1999年10月2日、FreeBSD 開発者の Poul-Henning Kamp は、sleep(1)に小数の秒数を渡せるようにするかで延々と続いた議論のあと、プロジェクトのメーリングリストに投稿した。彼はこのスレッドを「FreeBSD でこれまでにあった中で最もあからさまな自転車置き場の議論」と呼び、誰でもわかる小さな変更ほど議論が尽きず、複雑な変更はほとんど意見が出ないまま通ると書いた。 [記録 ↗](https://phk.freebsd.dk/sagas/bikeshed/)
- **出典:** C. Northcote Parkinson『Parkinson's Law and Other Studies in Administration』(Houghton Mifflin, 1957) 所収「High Finance, or the Point of Vanishing Interest」。自転車置き場の委員会の寓話の出典。英国版は『Parkinson's Law: The Pursuit of Progress』(John Murray, 1958)。 — [原典 ↗](https://en.wikipedia.org/wiki/Law_of_triviality)
- **関連:** [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) · [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit) · [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](#コードの健全性を上げるなら承認する-approve-what-improves-code-health) · [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](#信頼度で重みづけする意思決定-believability-weighted-decisions)

### ガルの法則 (Gall's Law)

`§ 06` · システム

- **概念:** 動く複雑なシステムは、たいてい動く単純なシステムから育ったものだ。最初から設計したものが動くことはまれだ。
- **心得:** 一度に全部動かないと動かない設計を疑う
- **メカニズム:** ゼロから書いた設計は、部品同士のあらゆる相互作用を前もって見込んでおく必要がある。だが複雑なシステムでは、相互作用のほとんどは動かしてみて初めて分かる。うまく動く単純なシステムは、使われるなかで相互作用がすでに試されており、そこに何かを足すのは分かっているものへの小さな変更で済む。丸ごと設計したシステムは、投資を済ませた後で、すべての相互作用を一度に見つけることになる。
- **対立概念:** **おもちゃから育てられないシステムもある** — 決済の元帳、安全インターロック、独立した実装が多いプロトコルは、最初の版から正しくなければならない。こうしたものを本番で育てると、誤った版を本物のお金や人に対して動かすことになる。
- **判断の指針:** 本物の仕事を端から端まで一つこなせる最小の版を出し、動く状態を保ったまま段階的に育てる。書き直しが提案されたら、どの動いているシステムから育てるのかを問う。
- **実例:** 2005年3月、FBI は Virtual Case File を打ち切った。紙中心の事件管理を一つのシステムで置き換えようとした3年がかり、1億7000万ドルの計画で、ある支局での試験運用でもうまくいかないことが確かめられていた。司法省監察総監の報告によれば、後継の Sentinel はそれぞれ別の機能を提供する4つの段階に分けて、まず Web ポータルから順に作る方針に変わった。 [記録 ↗](https://oig.justice.gov/sites/default/files/legacy/reports/FBI/a0614/final.pdf)
- **出典:** John Gall『General Systemantics: An Essay on How Systems Work, and Especially How They Fail』(General Systemantics Press, 1975)。『Systemantics: How Systems Work and Especially How They Fail』(Quadrangle, 1977) として再刊。「うまく動く複雑なシステムは、例外なく、うまく動く単純なシステムから進化したものである」の出典。 — [原典 ↗](https://en.wikipedia.org/wiki/John_Gall_(author))
- **関連:** [劣っている方が勝つ (Worse is Better)](#劣っている方が勝つ-worse-is-better) · [YAGNI (YAGNI)](#yagni-yagni) · [セカンドシステム症候群 (Second-System Effect)](#セカンドシステム症候群-second-system-effect) · [ストラングラーフィグ (Strangler Fig)](#ストラングラーフィグ-strangler-fig) · [銀の弾丸はない (No Silver Bullet)](#銀の弾丸はない-no-silver-bullet)

### コンウェイの法則 (Conway's Law)

`§ 07` · 組織

- **概念:** システムの構造は、作るチーム同士の意思疎通の形に似てくる。
- **心得:** アーキテクチャを変えたいなら、先にチームを変える
- **メカニズム:** システムのインタフェースは、どれもその両側にいる人たちの合意で決まる。毎日話す相手となら、インタフェースは細かくでき、頻繁に変えられる。めったに話さない相手となら、粗く、形式張った、変えにくいものになる。だから作りやすい境界は意思疎通の経路に沿った境界で、誰かが意図したかどうかに関係なく、設計はそこに落ち着く。
- **対立概念:** **まずモノリス** — チームごとにサービスを持たせると、分散システムのコストまで抱え込む。組織図がどうであれ、一つのチームが一つのデプロイ単位を持つべき場合もある。
- **判断の指針:** モジュール化されたアーキテクチャが欲しいなら、先にチームを独立したモジュールとして編成する。組織構造にコードで逆らわない。
- **実例:** 2008年、ハーバード・ビジネス・スクールの Alan MacCormack、John Rusnak、Carliss Baldwin は、同じ役割を果たすソフトウェアを対にして比べた。一方は結びつきの強い商用企業が、もう一方は結びつきの緩いオープンソースのコミュニティが作ったものだ。どの対でもオープンソース側のほうがはっきりモジュール化されており、ある部品への変更が他へ波及する度合いは商用側で最大8倍あった。著者らはこれを、製品の構造が作り手の組織構造を映すことと整合する証拠とした。 [記録 ↗](https://ideas.repec.org/p/hbs/wpaper/08-039.html)
- **出典:** Melvin E. Conway『How Do Committees Invent?』(Datamation, 1968 年 4 月号)。 — [原典 ↗](https://www.melconway.com/Home/Committees_Paper.html)
- **関連:** [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) · [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law) · [単一責任の原則 (Single Responsibility Principle)](#単一責任の原則-single-responsibility-principle) · [作った者が運用する (You Build It, You Run It)](#作った者が運用する-you-build-it-you-run-it) · [統制ではなく文脈を (Context, Not Control)](#統制ではなく文脈を-context-not-control)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagrams/conways-law-ja-dark.svg">
  <img alt="2つのチーム構造と、それぞれが生むアーキテクチャ" src="../assets/diagrams/conways-law-ja-light.svg">
</picture>

アーキテクチャはコミュニケーション構造の下流にある。紙の上の組織図ではなく、実際に誰が誰と話しているかのほうだ。チームを引き直せば継ぎ目もついてくる。図だけを引き直せば、古い継ぎ目が生えてくる。

### ハイラムの法則 (Hyrum's Law)

`§ 08` · システム

- **概念:** 利用者が十分に多ければ、バグも含めた観測可能な挙動すべてに誰かが依存する。
- **心得:** 見えているものは、すべて約束したものとみなす
- **メカニズム:** 契約に書かれているのは約束したことで、利用者が見ているのは実際に起きていることだ。応答の順序、タイミング、エラーメッセージの文面、丸め方の細部は、どれも外から観測できる。利用者が十分に多ければ、そのどれかに依存する人が出てくる。たいていは、それが約束されていなかったことを知らないままだ。コストを負うのは保守する側で、「安全な」はずの内部変更で顧客側が動かなくなって初めて依存に気づく。
- **対立概念:** **意図的なゆらぎ** — 観測できる挙動をすべて不可侵にすると、何も変えられなくなる。約束していない部分は、反復順序のランダム化や計画的な停止のように意図的に揺らしておく。そうすれば依存はそもそも生まれない。
- **判断の指針:** 利用者がいる以上、「内部実装」というものはない。約束した部分はバージョニングと機能フラグで守り、約束していない部分は意図的に揺らして、そもそも依存されないようにする。
- **実例:** 2010年、Fedora 14開発版の glibc に、一部の Intel CPU 向けに後ろからコピーする高速な memcpy が入ると、Adobe の64ビット版 Flash プラグインの音声がノイズになった。Flash は重なり合うバッファに memcpy を使っていた。C 標準では未定義の動作だが、以前の前からコピーする実装ではたまたま動いていた。バグ報告では、glibc が古い挙動を守るべきかで意見が割れ、Linus Torvalds は memcpy を memmove と同じように動かせばよいと主張した。 [記録 ↗](https://bugzilla.redhat.com/show_bug.cgi?id=638477)
- **出典:** Hyrum Wright『hyrumslaw.com』。『Software Engineering at Google』(Winters, Manshreck, Wright, 2020) で正式化された。 — [原典 ↗](https://www.hyrumslaw.com/)
- **関連:** [ポステルの法則 (Postel's Law)](#ポステルの法則-postels-law) · [驚き最小の原則 (Principle of Least Astonishment)](#驚き最小の原則-principle-of-least-astonishment) · [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule) · [チャーンルール (Churn Rule)](#チャーンルール-churn-rule) · [ワン・バージョン・ルール (One-Version Rule)](#ワンバージョンルール-one-version-rule)

### ブルックスの法則 (Brooks' Law)

`§ 09` · 組織

- **概念:** 遅れたプロジェクトに人を足すと、立ち上がりと調整にかかる手間が、増えた人の働きを上回り、かえって遅れがちだ。
- **心得:** 遅れたら、人を足す前に範囲か期限を動かす
- **メカニズム:** 遅れているプロジェクトに人を足すと、意思疎通のコストは人数のほぼ二乗で増える（n人ならn(n-1)/2本の経路）。新しく入った人は、しばらくの間、自分がこなす仕事より多くの時間をベテランから奪う。
- **対立概念:** **分割できる仕事** — Brooks 自身、この法則を「とんでもなく単純化すれば」と断って述べている。早い段階で、ほとんど意思疎通なしにきれいに分けられる仕事に人を足せば、速くなる。
- **判断の指針:** プロジェクトが遅れたら、まずスコープを削るか期限を動かす。人を足すのは、きれいに分けられて、ベテランの日々の手助けなしに始められる仕事に限る。それも最後の月ではなく、早いうちに足す。
- **出典:** Fred Brooks『人月の神話 (The Mythical Man-Month)』(Addison-Wesley, 1975、20 周年記念版 1995) 第 2 章。この法則が述べられた箇所の出典。 — [原典 ↗](https://en.wikipedia.org/wiki/Brooks%27s_law)
- **関連:** [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law) · [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) · [セカンドシステム症候群 (Second-System Effect)](#セカンドシステム症候群-second-system-effect) · [メトカーフの法則 (Metcalfe's Law)](#メトカーフの法則-metcalfes-law)

### XY問題 (XY Problem)

`§ 10` · 認知

- **概念:** 人は本当の問題ではなく、自分が試している解決策について助けを求める。
- **心得:** 質問された手段より、その先の目的を見る
- **メカニズム:** いったん手段を選ぶと、頭の中ではその手段が問題そのものになる。そのため目的ではなく、つまずいた一歩について質問する。助ける側には Y しか見えないので Y に答える。こうして、X の段階で別のやり方を選べば消えていた問題に、双方が1時間を費やすことになる。
- **対立概念:** **聞かれたことに答える** — 質問者が X をすでに検討したうえで、こちらに説明する義理のない理由で Y を必要としていることもある。毎回問いただすのは相手を見下す態度で、分かっている人の足を引っ張る。
- **判断の指針:** 「Y はどうやるのか」と聞かれたら、手早く答えられるなら Y に答える。そのうえで、何を達成したいのかを一度だけ聞く。
- **出典:** Perl IRC やシステム管理者コミュニティ発の口承。標準的な解説は『xyproblem.info』。 — [原典 ↗](https://xyproblem.info/)
- **関連:** [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) · [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys) · [厄介な問題 (Wicked Problems)](#厄介な問題-wicked-problems)

### ポステルの法則 (Postel's Law)

`§ 11` · 分散システム

- **概念:** 相手が仕様どおりに動く前提のシステムは、最初の逸脱にもろくなりがちだ。
- **心得:** 送るものは厳密に、受け入れる逸脱は明示して
- **メカニズム:** 仕様は不完全で、実装は別々の人が別々の時期に書く。少しでも外れた入力を拒む受信側は、仕様を違うふうに読んだ最初の相手に対して動かなくなる。仕様に厳密に沿った部分だけを送る送信側は、受信側が解釈で食い違う余地をいちばん小さくする。Postel のこの非対称な原則は、仕様が固まる前の初期インターネットで、実装同士の相互運用を助けた。
- **対立概念:** **堅牢なプロトコルの維持（RFC 9413）** — 不正な入力を許すと、壊れた送信側がそのまま出荷される。受信側はみな同じ寛容さを真似るしかなくなり、事実上のプロトコルが仕様から離れていく。IAB は現在、寛容さが恒久化しないよう仕様を保守し続けることを設計者に求めており、不正な入力を無視するのはほぼ常に誤った対処だとしている。
- **判断の指針:** 送るものは仕様どおりにする。受け取る側の小さな逸脱は、文書化してログに残すときに限って境界で受け入れ、受け入れをやめる期日を決めておく。
- **実例:** 堅牢性原則を見直すために2023年に Martin Thomson と David Schinazi が書いた RFC 9413は、広く使われていた一部の TLS サーバーが、空の拡張で終わる ClientHello を受け取ると接続を切っていた例を挙げている。TLS では拡張をどの順序で並べてもよいことになっている。仕様どおりに動くクライアントはこうしたサーバーとつながらず、その並び順を避けて回避するしかなかった。 [記録 ↗](https://www.rfc-editor.org/rfc/rfc9413.html)
- **出典:** Jon Postel『RFC 761』(DoD Standard TCP, 1980 年 1 月) §2.10。"be conservative in what you do, be liberal in what you accept from others" の出典。同じ趣旨は『RFC 760』(IP) §3.2 に別の言い回しで、『RFC 793』(1981) に同文で再掲される。 — [原典 ↗](https://www.rfc-editor.org/rfc/rfc761)
- **関連:** [ハイラムの法則 (Hyrum's Law)](#ハイラムの法則-hyrums-law) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing)

### ハンロンの剃刀 (Hanlon's Razor)

`§ 12` · 組織

- **概念:** 疲労や文脈不足で説明がつく遅れやバグに、人は悪意を読み取ってしまう。
- **心得:** 悪意を疑う前に、相手に何が見えていなかったかを探す
- **メカニズム:** チームの中では、自分の仕事に影響する人たちの事情はほとんど見えない。見えるのは壊れたビルドで、午前4時に彼らを起こした呼び出しや、彼らが知らされていなかった要件は見えない。見えない部分は意図で補われ、いちばん思い浮かびやすい意図が悪意だ。悪意を前提に動くと、直せたはずの文脈の欠落が、人と人との対立に変わる。
- **対立概念:** **侵害を前提にする** — 悪意による失敗もあり、攻撃者は正直なミスに見えることを当てにしている。xz utils のバックドア（2024年）は、親切で辛抱強い貢献者が持ち込んだものだった。
- **判断の指針:** 失敗を意図のせいにする前に、その人がその時点で何を見られたかを確かめ、欠けていたものを補う。意図を問題にするのは証拠があるときだけにし、その場合も一対一で話す。
- **実例:** 2025年11月18日に Cloudflare のネットワークが障害を起こしたとき、チームは当初、超大規模な DDoS 攻撃を疑った。別の場所で運用していたステータスページが偶然同時に落ちたことで、その疑いは強まった。実際の原因はデータベースの権限変更で、クエリが重複行を返すようになり、Bot Management の特徴量ファイルが倍の大きさになってルーティングソフトウェアのサイズ上限を超えた。Cloudflare の事後報告は、攻撃や悪意ある行為によるものではなかったと明記している。 [記録 ↗](https://blog.cloudflare.com/18-november-2025-outage/)
- **出典:** Robert J. Hanlon が『Murphy's Law Book Two』(Arthur Bloch 編, 1980) に寄稿した格言。 — [原典 ↗](https://en.wikipedia.org/wiki/Hanlon%27s_razor)
- **関連:** [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect) · [オッカムの剃刀 (Occam's Razor)](#オッカムの剃刀-occams-razor) · [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) · [心理的安全性 (Psychological Safety)](#心理的安全性-psychological-safety)

### ホフスタッターの法則 (Hofstadter's Law)

`§ 13` · 見積り

- **概念:** 作業は見積りより長くかかる。それを織り込んで見積もっても、やはり長くかかる。
- **心得:** 見積りは、いまの見た目より過去の実績を信じる
- **メカニズム:** 「ホフスタッターの法則を考慮に入れても、いつも予想より長くかかる」。見積りは思い描ける手順から組み立てるので、思い描けない手順（統合時の想定外、手戻り、他人待ち）がそっくり抜け落ちる。見積もる本人がそれを補正しようとしても、同じ理由でうまくいかない。補正できるのは、すでに想像できる想定外だけだからだ。
- **対立概念:** **パーキンソンの法則** — 見積りに余裕を足しても、その余裕は貯金されない。仕事のほうが膨らんで埋めるので、余裕のある見積りもきつい見積りと同じくらい遅れる。
- **判断の指針:** 見積りは、今どう見えるかではなく、似た過去の作業に実際にかかった時間から出す。期限が危うくなったときに削るスコープは最初に書いておく。終盤だけでなく、マイルストーンを終えるたびに見積り直す。
- **実例:** 2011年に NASA がジェイムズ・ウェッブ宇宙望遠鏡の計画を立て直したとき、打ち上げを2018年10月とし、予算の裏づけのある13か月のスケジュール予備を組み込んだ。予備はのちに14か月に増えた。それでも2018年初めの GAO 報告によれば、振動試験での異常などの技術的問題で予備を使い切り、打ち上げは少なくとも5か月遅い時期にずれ込み、さらに遅れる見込みだった。 [記録 ↗](https://www.gao.gov/assets/gao-18-273.pdf)
- **出典:** Douglas Hofstadter『ゲーデル、エッシャー、バッハ — あるいは不思議の環 (Gödel, Escher, Bach)』(Basic Books, 1979)。この法則が述べられた箇所の出典。Stanley Gill「Computers in Great Britain」(*Computers and Automation*, 1954年11月) は、関連するより古い観察としてハートリーの法則を伝えている。Gill によれば、Douglas Hartree は1947年に「どの機械についても、完成するとされる日と、その観測をした日との差は一定である」と述べた。 — [原典 ↗](https://en.wikipedia.org/wiki/Hofstadter%27s_law)
- **関連:** [90対90の法則 (Ninety-Ninety Rule)](#90対90の法則-ninety-ninety-rule) · [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) · [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](#時間を固定しスコープを変える-fixed-time-variable-scope)

### グッドハートの法則 (Goodhart's Law)

`§ 14` · インセンティブ

- **概念:** 数字を動かすことに報酬がつくと、その数字は実態を測らなくなる。
- **心得:** 数字ではなく、数字が表しているはずの結果を見る
- **メカニズム:** Marilyn Strathern の言い方では「ある指標が目標になると、それは良い指標ではなくなる」。数字が役に立つのは、気にしている実態と一緒に動くからだ。数字に報酬がつくと、人は実態を変えずに数字だけを動かす安上がりな方法を見つける。「コミット数」で評価すれば、意味のない小さなコミットが量産される。
- **対立概念:** **バランスト・スコアカード** — それでも数字なしでは舵を取れない。まとめて操作するのが難しい複数の指標を、仕事そのものと並べて読めば、測るのをやめるよりも長く信号を保てる。
- **判断の指針:** 単一の指標で成果を評価しない。代わりの指標ではなく、システムが実際に出しているものを見る。
- **実例:** 2016年9月、米消費者金融保護局(CFPB)は Wells Fargo に1億ドルの制裁金を科した。銀行自身の分析で、顧客が承認していない可能性のある預金口座とクレジットカード口座が200万件以上、従業員によって開設されていたことがわかったからだ。CFPB はこの行為が販売目標と報酬のインセンティブに後押しされたもので、従業員は販売目標を達成すると報酬を得ていたとした。 [記録 ↗](https://www.consumerfinance.gov/about-us/newsroom/consumer-financial-protection-bureau-fines-wells-fargo-100-million-widespread-illegal-practice-secretly-opening-unauthorized-accounts/)
- **出典:** Charles Goodhart『Problems of Monetary Management: The U.K. Experience』(Papers in Monetary Economics, Reserve Bank of Australia, 1975)。元の法則の出典。よく引用される「指標が目標になると」の言い回しは Marilyn Strathern『'Improving ratings': audit in the British University system』(European Review, 1997) による。 — [原典 ↗](https://en.wikipedia.org/wiki/Goodhart%27s_law)
- **関連:** [コブラ効果 (Cobra Effect)](#コブラ効果-cobra-effect) · [シャーキーの原理 (Shirky Principle)](#シャーキーの原理-shirky-principle) · [エラーバジェット (Error Budget)](#エラーバジェット-error-budget) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](#善意ではなく仕組み-mechanisms-not-good-intentions) · [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) · [マクナマラの誤謬 (McNamara Fallacy)](#マクナマラの誤謬-mcnamara-fallacy) · [トワイマンの法則 (Twyman's Law)](#トワイマンの法則-twymans-law) · [インセンティブ両立性 (Incentive Compatibility)](#インセンティブ両立性-incentive-compatibility)

### リンディ効果 (Lindy Effect)

`§ 15` · システム

- **概念:** アイデアやソフトウェアは、長く生き残ったものほどこの先も長く残る可能性が高い。
- **心得:** 長く使うものは、すでに長く生き残ったものから選ぶ
- **メカニズム:** 摩耗しないものにとって、生き延びた1年1年は、ほかの選択肢を消してきた試練をくぐり抜けた証拠になる。試練とは、ハードウェアの変化、流行、保守者の交代、規模の変化だ。20年続いたソフトウェアは、バグが見つかり、エッジケースが文書化され、運用者も育っている。新しい道具はまだ試されていないので、どれほど良く見えても、この先残る見込みは短い。
- **対立概念:** **土台は変わる** — 年数が示すのは、過去の条件で生き延びたことだ。ハードウェアや規模、脅威モデルが変われば、長く使われてきた選択肢こそが、もうない世界に合わせて最適化されていることもある。
- **判断の指針:** 10年安定して動くシステムが必要なら、すでに10年使われてきた技術を選ぶ（例: 新しい NoSQL より PostgreSQL）。
- **出典:** Albert Goldman が命名 (New Republic, 1964)。Benoit Mandelbrot が形式化し、Nassim Taleb『Antifragile』(2012) で広まった。 — [原典 ↗](https://en.wikipedia.org/wiki/Lindy_effect)
- **関連:** [劣っている方が勝つ (Worse is Better)](#劣っている方が勝つ-worse-is-better) · [アマラの法則 (Amara's Law)](#アマラの法則-amaras-law) · [退屈な技術を選べ (Choose Boring Technology)](#退屈な技術を選べ-choose-boring-technology)

### サンクコストの誤謬 (Sunk Cost Fallacy)

`§ 16` · 意思決定

- **概念:** すでに注ぎ込んだ分が惜しくて、失敗しているプロジェクトに投資し続ける。
- **心得:** 使ったコストではなく、この先の見込みで決める
- **メカニズム:** プロジェクトを止めると、使ったお金は「投資」から「損失」に変わり、誰かがその損失を公に認めなければならない。続ければ認めるのを先送りでき、自分が正しかったと証明される望みも残る。Arkes と Blumer は、自分のお金で劇場のチケットを買う人にもこの効果を見つけた。定価で買った人は、割引で買った人よりも多く劇場に足を運んだ。
- **対立概念:** **J カーブ** — 価値あるプロジェクトの多くは、途中でいちばん悪く見える。最初の谷で何でも打ち切るチームは、何も完成させられない。過去の投資は判断材料にならないが、完成までに残るコストは小さいかもしれない。
- **判断の指針:** 「今日、何も投資していない状態から始めるとしたら、この道を選ぶか」と問う。選ばないなら、やめる。
- **出典:** Hal R. Arkes & Catherine Blumer『The Psychology of Sunk Cost』(Organizational Behavior and Human Decision Processes, 1985)。 — [原典 ↗](https://doi.org/10.1016/0749-5978(85)90049-4)
- **関連:** [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](#時間を固定しスコープを変える-fixed-time-variable-scope) · [マム効果 (Mum Effect)](#マム効果-mum-effect)

### カーゴ・カルト・エンジニアリング (Cargo Cult Engineering)

`§ 17` · 認知

- **概念:** うまくいった理由を理解しないまま、他社のやり方の形だけを真似る。
- **心得:** その手法が解いた問題を抱えているときだけ真似る
- **メカニズム:** やり方は目に見えるが、それをうまくいかせた条件は見えない。他社のプロセスや道具、チームの組み方は「何をしているか」の説明として公開され、元が取れた理由である規模や人、抱えていた問題は書かれない。だから真似しても再現されるのは形だけで、条件は再現されない。Feynman が描いた島の人々は、滑走路と管制官の小屋と木製のヘッドフォンを作ったが、飛行機は降りてこなかった。
- **対立概念:** **実績あるやり方** — すべてを第一原理から導くと、他人が苦労して得た教訓を捨てることになる。うまくいくと広く知られたやり方を真似るほうが、作り直すよりたいてい安い。
- **判断の指針:** Google が使っているという理由で道具やプロセスを導入しない。導入するのは、Google があの規模で抱えていたのと同じ問題を自分たちが抱えているときに限る。
- **出典:** Richard P. Feynman『Cargo Cult Science』(Caltech 卒業式講演, 1974)。 — [原典 ↗](https://calteches.library.caltech.edu/51/2/CargoCult.htm)
- **関連:** [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) · [苦い教訓 (The Bitter Lesson)](#苦い教訓-the-bitter-lesson)

### アムダールの法則 (Amdahl's Law)

`§ 18` · 性能

- **概念:** ボトルネックが別の場所にあれば、一部を速くしても全体はほとんど速くならない。
- **心得:** 何かを速くする前に、ボトルネックを見つける
- **メカニズム:** 仕事のうち割合 s が並列化も高速化もできないなら、残りをどれだけ改善しても、全体は1/s倍より速くならない。逐次部分が5%なら、プロセッサを無限に足しても速くなるのは最大20倍だ。並列化できる部分に労力をかけても効果は次第に小さくなり、上限は逐次部分で決まる。
- **対立概念:** **グスタフソンの法則** — 問題の規模が計算機とともに大きくなるなら、逐次部分の割合は縮み、速度向上は伸び続ける。
- **判断の指針:** まずプロファイルを取る。時間はたいていコードのごく一部に集中していて、1%のコードが90%の時間を占めることも多い。最適化するのはその部分だけにして、残りは気にしなくてよい。
- **出典:** Gene Amdahl『Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities』(AFIPS, 1967)。 — [原典 ↗](https://doi.org/10.1145/1465482.1465560)
- **関連:** [グスタフソンの法則 (Gustafson's Law)](#グスタフソンの法則-gustafsons-law) · [早すぎる最適化 (Premature Optimization)](#早すぎる最適化-premature-optimization) · [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) · [銀の弾丸はない (No Silver Bullet)](#銀の弾丸はない-no-silver-bullet)

### リーキー・アブストラクション (Law of Leaky Abstractions)

`§ 19` · システム

- **概念:** 込み入った抽象化はいずれ、隠したはずの下の層の詳細を露出させる。
- **心得:** 抽象化には乗る。ただし下の層を知る人を残す
- **メカニズム:** 抽象化は、下の層がおとなしく動くと仮定して詳細を隠す。だが下の層がおとなしいのは、たいていの場合に限られる。TCP はケーブルが切れるまでパケットの喪失を隠し、SQL はインデックスがなくてクエリが数ミリ秒から数分になるまでアクセス経路を隠す。仮定が崩れると、問題は隠していた層の言葉で現れ、それを読めるのはその層を理解している人だけだ。
- **対立概念:** **情報隠蔽** — 抽象化の利用者のほとんどは漏れに出くわさない。下に何があるかを大半の人が学ばずに済むことが、層を設ける意味だ（Parnas, 1972）。
- **判断の指針:** 抽象化を使って速く進める。ただし、その下の層を理解している人をチームに少なくとも一人置く。
- **実例:** 2017年1月1日0時(UTC)、うるう秒で時計が巻き戻り、Cloudflare の DNS ソフトウェア RRDNS が負の応答時間を計算した。開始時刻を Go の time.Now()から引いて測っていたが、当時の time.Now()は単調増加を保証していなかった。負の値はやがて rand.Int63n()に渡ってパニックを起こし、CNAME レコードを使う顧客の一部で DNS 解決が失敗した。ピーク時には問い合わせの約0.2%が失敗した。 [記録 ↗](https://blog.cloudflare.com/how-and-why-the-leap-second-affected-cloudflare-dns/)
- **出典:** Joel Spolsky『The Law of Leaky Abstractions』(Joel on Software, 2002)。 — [原典 ↗](https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/)
- **関連:** [テスラーの複雑性保存則 (Tesler's Law)](#テスラーの複雑性保存則-teslers-law) · [デメテルの法則 (Law of Demeter)](#デメテルの法則-law-of-demeter) · [エンドツーエンド原理 (End-to-End Arguments)](#エンドツーエンド原理-end-to-end-arguments)

### パレートの法則 (Pareto Principle)

`§ 20` · 意思決定

- **概念:** 結果の大半は少数の原因から生まれる。たとえば、バグは一部のモジュールに集中する。
- **心得:** 効いている少数の原因を見つけて、そこから手をつける
- **メカニズム:** 原因が均等に散らばることはめったにない。Pareto はイタリアの土地所有でこれに気づき、Juran は品質管理に一般化して「重要な少数と些細な多数」と呼んだ。ソフトウェアでも、欠陥や負荷、問い合わせは一部のモジュール、エンドポイント、顧客に集中しやすい。比率がちょうど80対20になることはまれだが、偏りはたいてい大きいので、均等に手をかけるより順位を付けて取り組むほうが効果が大きい。
- **対立概念:** **ロングテール** — 小さな原因も数が多ければ、少数の大きな原因を合計で上回ることがある。可用性やセキュリティでは、後回しにしたまれな経路から障害や侵害が起きる。
- **判断の指針:** 品質改善を始める前に、直近の四半期の欠陥やインシデントの件数でモジュールを並べ、上から手を付ける。重要な少数は入れ替わるので、順位は四半期ごとに付け直す。
- **実例:** 約10億台のマシンから集まるクラッシュ報告をもとにした Microsoft の2009年の SOSP 論文は、Windows Error Reporting のエラー報告が「パレート分布に従い、少数のバグが報告の大半を占める」と述べている。Windows Vista では上位500のバケットが全エラー報告の65%を占め、件数順に並べると報告の最初の4分の1は全バケットの1%にはるかに満たない数から来ていた。 [記録 ↗](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/sosp153-glerum-web.pdf)
- **出典:** Vilfredo Pareto『Cours d'Économie Politique』(1896)。品質工学への応用は Joseph M. Juran『Quality Control Handbook』(1951)。 — [原典 ↗](https://en.wikipedia.org/wiki/Pareto_principle)
- **関連:** [早すぎる最適化 (Premature Optimization)](#早すぎる最適化-premature-optimization) · [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay)

### 生存者バイアス (Survivorship Bias)

`§ 21` · 認知

- **概念:** 成功例だけから結論を出すと、同じやり方で失敗した例が見えなくなる。
- **心得:** 成功例を真似る前に、同じことをして消えた例を数える
- **メカニズム:** 成功談が見つけやすいのは、成功した側が今も残っていて語れるからだ。同じやり方で失敗したプロジェクトは、ブログ記事も講演も事例研究も残さない。生き残ったものだけで作った標本は、生き残ったものの特徴に偏る。典型例は Wald の爆撃機だ。帰還した機体が示していたのは、被弾しても戻れる場所だった。だから装甲が要るのは、帰還機に穴がなかった場所だった。
- **対立概念:** **成功から学ぶ（Safety-II）** — 失敗だけを調べると、なぜ普段はうまくいくのかを見落とす。たいていは同じ雑なやり方で成功しており、それも証拠になる。
- **判断の指針:** 「X社がこの方法で成功した」を根拠に採用する前に、同じ方法で失敗した企業がどれだけあるかを調べる。死者はブログ記事を書かない。
- **出典:** Abraham Wald『A Method of Estimating Plane Vulnerability Based on Damage of Survivors』(Statistical Research Group, Columbia University, 1943、Center for Naval Analyses が 1980 年に再刊)。第二次大戦時の爆撃機の装甲分析の出典。 — [原典 ↗](https://en.wikipedia.org/wiki/Survivorship_bias)
- **関連:** [カーゴ・カルト・エンジニアリング (Cargo Cult Engineering)](#カーゴカルトエンジニアリング-cargo-cult-engineering) · [アマラの法則 (Amara's Law)](#アマラの法則-amaras-law) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail) · [マクナマラの誤謬 (McNamara Fallacy)](#マクナマラの誤謬-mcnamara-fallacy) · [トワイマンの法則 (Twyman's Law)](#トワイマンの法則-twymans-law) · [最適化者の呪い (Optimizer's Curse)](#最適化者の呪い-optimizers-curse)

### カーニハンの法則 (Kernighan's Law)

`§ 22` · 保守性

- **概念:** デバッグは書くより難しい。だから、最大限に凝って書いたコードは自分でもデバッグできない。
- **心得:** 疲れた他人でもデバッグできるコードを書く
- **メカニズム:** Kernighan と Plauger の原文はこうだ。「デバッグがそもそもプログラムを書くことの2倍難しいのは誰でも知っている。だから、書くときに精一杯賢く書いたら、いったいどうやってデバッグするのか」。書くときは設計全体が頭に入っている。デバッグは症状から始まり、たいていは数か月後で、別の人が担当することも多い。その人はコードだけを手がかりに文脈を組み立て直さなければならない。書く手間を減らす技巧は、どれもこの組み立て直しを長引かせる。
- **対立概念:** **抽象化の力** — 凝った版のほうが、短くて正しいこともある。うまく選んだデータ構造やライブラリは、「単純な」手書きのループに残り続ける種類のバグを丸ごとなくせる。
- **判断の指針:** レビューでは、次のオンコール担当が作者に聞かずにそのコードを説明できるかを確かめる。残す価値のある技巧なら、名前を付け、解説へのリンクを置き、振る舞いを固定するテストを足す。
- **出典:** Brian W. Kernighan & P. J. Plauger『The Elements of Programming Style』第 2 版 (McGraw-Hill, 1978) 第 2 章。原文の出典。「定義上、デバッグするだけの賢さが足りない」という形は後世の言い換えである。 — [原典 ↗](https://en.wikipedia.org/wiki/The_Elements_of_Programming_Style)
- **関連:** [イーグルソンの法則 (Eagleson's Law)](#イーグルソンの法則-eaglesons-law) · [KISS の原則 (KISS Principle)](#kiss-の原則-kiss-principle) · [ブランドリーニの法則 (Brandolini's Law)](#ブランドリーニの法則-brandolinis-law)

### コブラ効果 (Cobra Effect)

`§ 23` · インセンティブ

- **概念:** 問題を減らすための報酬が、問題を増やす行動に報いてしまう。
- **心得:** どの報酬も、問題を解かずに稼ぐ道がないか疑う
- **メカニズム:** 報奨金が支払われるのは問題の証拠に対してで、問題が消えたことに対してではない。そして証拠は、たいてい成果より安く作れる。Siebert はこの効果を、英領インドのデリーでコブラに懸賞金をかけたら養殖が始まったという逸話から名付けたが、この逸話には記録上の裏付けがない。記録に残っている例は1902年のハノイだ。フランス当局がネズミの尻尾に報奨金を出すと、人々は尻尾だけを切ってネズミを放し、繁殖させた。市外ではネズミの養殖まで始まった。報奨金をやめると、それまでに増やされた分が放たれ、問題は前より大きくなる。
- **対立概念:** **インセンティブはたいてい効く** — 報奨金や目標の多くは、意図した方向に行動を動かす。悪用されうるからといって成果に報いなければ、問題の解決に誰もお金を払わないままになる。
- **判断の指針:** インセンティブを作るたびに、問題を直さずに報酬を得る方法がないかを考える。できるなら証拠ではなく成果に支払い、終わらせ方を先に決めておく。
- **実例:** 京都議定書のクリーン開発メカニズム(CDM)では、冷媒 HCFC-22 を作る工場が、その製造で出る強力な温室効果ガス HFC-23 を破壊すると排出削減クレジットを得られた。Lambert Schneider が2011年に Climate Policy 誌で発表した研究によれば、こうした工場はクレジットを請求できない期間には HFC-23 の発生量がはっきり少なく、HCFC-22 の生産量もおもに CDM のルールで決まっているように見えた。Schneider は、この制度が HFC-23 を余計に生み出すゆがんだ動機を与えていると結論づけた。 [記録 ↗](https://ideas.repec.org/a/taf/tcpoxx/v11y2011i2p851-864.html)
- **出典:** Horst Siebert『Der Kobra-Effekt: Wie man Irrwege der Wirtschaftspolitik vermeidet』(DVA, 2001)。この効果の命名の出典。記録に残るハノイの例は Michael G. Vann『Of Rats, Rice, and Race: The Great Hanoi Rat Massacre』(French Colonial History, 2003) による。 — [原典 ↗](https://en.wikipedia.org/wiki/Perverse_incentive)
- **関連:** [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [ジェヴォンズのパラドックス (Jevons Paradox)](#ジェヴォンズのパラドックス-jevons-paradox) · [インセンティブ両立性 (Incentive Compatibility)](#インセンティブ両立性-incentive-compatibility)

### ダンバー数 (Dunbar's Number)

`§ 24` · 組織

- **概念:** 人が安定して保てる関係は150人ほどだ。エンジニアリングではそこから、文脈を共有できる規模を超えると増員分は調整に消えると類推している。
- **心得:** 互いの仕事が見えなくなったら、分けどきだ
- **メカニズム:** 人間が安定した社会関係を保てるのはおよそ150人とされる。ダンバーの結果は霊長類全般の新皮質の大きさと群れの大きさの関係を扱ったもので、仕事のチームの話ではない。エンジニアリングがそこから類推しているのは別の議論だ。意思疎通の経路は n(n-1)/2 で増えるので、全員が全員の文脈をまだ把握できる規模を超えると、増えた人員は成果ではなく調整に消える。
- **対立概念:** **インタフェースによる協調** — 部品間のインタフェースが十分に安定していて、ほとんどの人が互いの文脈を必要としないなら、大きな集団でも一貫したシステムを出せる（Linux カーネルには数千人の貢献者がいる）。
- **判断の指針:** 人数ではなく症状を見る。チームの誰もが他の全員の作業内容を言えなくなったり、状況共有の会議が増え始めたりしたら、システムの継ぎ目に沿ってチームを分ける。具体的な人数の上限は、知見ではなく慣習として扱う。
- **出典:** Robin I. M. Dunbar『Neocortex size as a constraint on group size in primates』(Journal of Human Evolution, 1992)。併せて引かれる小さいチーム規模の数字はダンバーの知見ではない。7±2 は通俗的な外挿で、ツー・ピザ・ルールは Jeff Bezos の言葉とされる Amazon の慣行だ ("We try to create teams that are no larger than can be fed by two pizzas"、AWS『Introduction to DevOps on AWS』)。 — [原典 ↗](https://doi.org/10.1016/0047-2484(92)90081-J)
- **関連:** [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law) · [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law) · [ミラーの法則 (Miller's Law)](#ミラーの法則-millers-law) · [メトカーフの法則 (Metcalfe's Law)](#メトカーフの法則-metcalfes-law) · [リンゲルマン効果 (Ringelmann Effect)](#リンゲルマン効果-ringelmann-effect) · [終わらない九月 (Eternal September)](#終わらない九月-eternal-september)

### 劣っている方が勝つ (Worse is Better)

`§ 25` · システム

- **概念:** 作りやすく広めやすい単純な設計は、正しいが複雑な設計に勝ちやすい。
- **心得:** 実装は単純に出し、手間はインタフェースにかける
- **メカニズム:** 実装しやすく広めやすい、単純で「劣った」設計は、理論的には「正しい」が複雑な設計に、現実では勝つ。Unix は Lisp に勝ち、HTTP は CORBA に勝った。
- **対立概念:** **正しいもの（The Right Thing）** — Gabriel 自身が対置した考え方。プロトコル、ファイル形式、セキュリティ境界のように後から変えにくいインタフェースでは、先に出すことより先に正しく作ることのほうが大事になる場合がある。
- **判断の指針:** 利用者がその上に何かを作るものは、何年も付き合えるインタフェースを備えた最も単純な版で出す。実装は単純に保ち、手間はインタフェースにかける。
- **実例:** 1980年代、OSI のネットワーク標準は国際委員会が作っていた。委員会はコンピュータ業界と通信業界の対立を解消できず、両方の設計を選択肢として標準に盛り込んだため、規格は大きく複雑になった。一方の TCP/IP はすでに ARPA のネットワークで動いており、仕様は無料で手に入った。OSI の文書は ISO から1部ずつ買う必要があった。1990年代初めには TCP/IP が勝ち、1992年には IP の後継として提案された ISO のプロトコルをインターネットの技術者たちが強く拒んだ。 [記録 ↗](https://spectrum.ieee.org/osi-the-internet-that-wasnt)
- **出典:** Richard P. Gabriel『Lisp: Good News, Bad News, How to Win Big』(1991)。「Worse is Better」の節の出典。 — [原典 ↗](https://www.dreamsongs.com/RiseOfWorseIsBetter.html)
- **関連:** [ガルの法則 (Gall's Law)](#ガルの法則-galls-law) · [リンディ効果 (Lindy Effect)](#リンディ効果-lindy-effect) · [セカンドシステム症候群 (Second-System Effect)](#セカンドシステム症候群-second-system-effect)

### カニンガムの法則 (Cunningham's Law)

`§ 26` · 組織

- **概念:** 人は質問に答えるより、間違った答えを訂正するほうに熱心だ。
- **心得:** 正解がほしければ、まず自分の答えを出して直してもらう
- **メカニズム:** 一つの解釈として、質問に答えるのは、見知らぬ人を助ける暇があると認めることになる。間違いを正すのは記録を守る行為のように感じられ、しかも間違った答えがすでに骨組みを示しているので手間も少ない。だから自信ありげな誤りには、答えの出ていない質問には来ない返事が集まる。この法則自体がその例で、Cunningham 本人は否定しているのに、今も彼の名前で出回っている。
- **対立概念:** **誤答は残る** — 訂正が来るとは限らず、その間に誤答は複製され、検索に載る。共有ドキュメントでは、推測は推測だと明記しなければならない。
- **判断の指針:** ドキュメントがないときは、自分の理解を書いて未確認だと明記し、知っていそうな人に送る。
- **出典:** Steven McGeady が 2010 年に New York Times のブログに寄せたコメント。1980 年代初めに Ward Cunningham から Usenet について受けた助言として紹介した。Cunningham 本人は「インターネット上で Cunningham の法則として広まることで、自らの誤りを証明している誤引用だ」と否定している。 — [原典 ↗](https://meta.wikimedia.org/wiki/Cunningham%27s_Law)
- **関連:** [リーナスの法則 (Linus's Law)](#リーナスの法則-linuss-law) · [ブランドリーニの法則 (Brandolini's Law)](#ブランドリーニの法則-brandolinis-law)

### 傍観者効果 (Bystander Effect)

`§ 27` · 組織

- **概念:** 問題を目にする人が多いほど、一人ひとりが自分から動く可能性は下がる。
- **心得:** 全員の担当は誰の担当でもない。一人を名指しする
- **メカニズム:** 緊急時には、居合わせる人が多いほど、一人ひとりが動く可能性は下がる。「誰かが対応するだろう」と思うからだ。50年分の研究をまとめたメタ分析（Fischer ら、Psychological Bulletin、2011年）によれば、危険が明白な場面ではこの効果は弱まる。だが、人の多いチャンネルへの呼び出しが危険に見えることはまれだ。エンジニアリングでは、グループチャンネルに送った呼び出しには誰も応答しないことが多い。
- **対立概念:** **単一障害点** — 毎回一人を名指しすると、その人がボトルネックになり、いなくなれば止まる。担当者は対応を調整する役であって、全部を自分でやる役ではない。
- **判断の指針:** 「誰か見てもらえますか」とは言わない。「@名前 さん、これの調査をお願いします」と名指しで頼む。インシデントには必ず、名前のついた担当者を一人割り当てる。
- **出典:** John M. Darley & Bibb Latané『Bystander Intervention in Emergencies: Diffusion of Responsibility』(Journal of Personality and Social Psychology, 1968)。 — [原典 ↗](https://doi.org/10.1037/h0025589)
- **関連:** [ハンロンの剃刀 (Hanlon's Razor)](#ハンロンの剃刀-hanlons-razor) · [リンゲルマン効果 (Ringelmann Effect)](#リンゲルマン効果-ringelmann-effect) · [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) · [バス係数 (Bus Factor)](#バス係数-bus-factor) · [共有地の悲劇 (Tragedy of the Commons)](#共有地の悲劇-tragedy-of-the-commons)

### マーフィーの法則 (Murphy's Law)

`§ 28` · 安全工学

- **概念:** 時間と負荷が十分にあれば、起こりうる故障はいずれ起きる。
- **心得:** 失敗する経路は、いつか通るものとして作る
- **メカニズム:** よく知られた形は「うまくいかない可能性のあることは、必ずうまくいかない」だ。時間、トラフィック、想定外の入力が十分にあれば、潜んでいる故障モードはいずれ必ず表に出る。ハッピーパスだけを設計するエンジニアは、ネットワークが一瞬揺れただけで崩れるシステムを作る。
- **対立概念:** **リスクの予算化** — 考えうる故障すべてに備えると、故障の一部が起きたときの損失より高くつく。故障モードを起こりやすさとコストで並べ、安くてまれなものは受け入れる。
- **判断の指針:** 外部依存、リトライ、タイムアウトはすべて、本番でいつか必ず失敗するものとして扱う。成功パスより先に失敗パスを作る。
- **実例:** 2017年2月28日、AWS のエンジニアが US-EAST-1 の S3 課金系サブシステムから数台のサーバーを外す手順を実行した際、入力を1つ打ち間違え、コマンドは S3 のインデックスと配置のサブシステムが頼るサーバーまで大量に外してしまった。そのリージョンの S3 は、これらのサブシステムが再起動するまでおよそ4時間リクエストを処理できなかった。AWS はツールを改め、容量の削除をゆっくりにし、どのサブシステムも必要最小限の容量を下回るような削除は拒むようにした。 [記録 ↗](https://aws.amazon.com/message/41926/)
- **出典:** Capt. Edward A. Murphy Jr. (USAF MX981 計画, 1949)。Maj. John Paul Stapp により広まった。原文の言い回しについては証言が食い違う。Nick T. Spark『A History of Murphy's Law』(2006) を参照。 — [原典 ↗](https://en.wikipedia.org/wiki/Murphy%27s_law)
- **関連:** [正常性バイアス (Normalcy Bias)](#正常性バイアス-normalcy-bias) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing) · [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering) · [プレモーテム (Pre-Mortem)](#プレモーテム-pre-mortem)

### ボーイスカウトの規則 (Boy Scout Rule)

`§ 29` · 保守性

- **概念:** コードが劣化するのは、片付けが、めったに実施されないリファクタリングに先送りされがちだからだ。
- **心得:** 触ったところは、同じ差分の中で少しだけきれいにする
- **メカニズム:** コードベースが劣化するのは、片付けがいつも「誰か別の人の仕事」になるからだ。エンジニアはそれぞれ散らかった状態の影響を受けながら、直すのは将来のリファクタリングに回し、そのリファクタリングは結局来ない。グラフは右肩下がりになる。
- **対立概念:** **1つの差分に1つの理由** — 振る舞いの変更に片付けが相乗りすると、変更そのものが埋もれる。ついでに40箇所をリネームした PR は、誰もレビューしない。
- **判断の指針:** コードは必ず来たときよりもきれいにして去る。ただし片付けは、同じ差分の中で読み切れる大きさにとどめる。1行のリネーム、分かりやすくしたコメント、使われていない分岐の削除くらいだ。それより大きい片付けは別のコミットにする。
- **出典:** Robert C. Martin『The Boy Scout Rule』(Kevlin Henney 編『97 Things Every Programmer Should Know』O'Reilly, 2010 所収)。ベーデン＝パウエルの「この世界を来たときより少しだけ良くして去れ」を翻案した規則の出典。『Clean Code』(2008) にも記述がある。 — [原典 ↗](https://www.oreilly.com/library/view/97-things-every/9780596809515/ch08.html)
- **関連:** [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [割れ窓理論 (Broken Windows Theory)](#割れ窓理論-broken-windows-theory) · [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](#コードの健全性を上げるなら承認する-approve-what-improves-code-health) · [技術的負債 (Technical Debt)](#技術的負債-technical-debt) · [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) · [小さな変更 (Small Changes)](#小さな変更-small-changes)

### テスラーの複雑性保存則 (Tesler's Law)

`§ 30` · システム

- **概念:** システムに本来備わる複雑さは消せない。誰か別の人に移るだけだ。
- **心得:** 複雑さは消えない。誰に移したかを把握する
- **メカニズム:** どのシステムにも取り除けない複雑さがあり、それは消えずに場所を移すだけだ。利用者から隠せば開発者が抱え、開発者から隠せば運用者が抱え、運用者から隠せば午前3時の顧客が抱えることになる。
- **対立概念:** **偶有的な複雑さ** — Brooks は複雑さを本質的なものと偶有的なものに分けた。システムが抱える複雑さの多くは偶有的なもので、それは移すのではなく消せる。
- **判断の指針:** 「シンプルな API」がきれいすぎると感じたら、自分が取り除いた複雑さを誰が引き受けたのかを問う。答えられないなら、単純化したのではなく、よそへ移しただけだ。
- **出典:** Dan Saffer『Designing for Interaction』(New Riders, 2006) 所収の Larry Tesler へのインタビュー。1980 年代半ば、Apple で MacApp を推していた時期に「複雑性保存の法則」を唱えたと本人が語っている。 — [原典 ↗](https://en.wikipedia.org/wiki/Law_of_conservation_of_complexity)
- **関連:** [リーキー・アブストラクション (Law of Leaky Abstractions)](#リーキーアブストラクション-law-of-leaky-abstractions) · [アシュビーの必要多様性の法則 (Ashby's Law of Requisite Variety)](#アシュビーの必要多様性の法則-ashbys-law-of-requisite-variety) · [銀の弾丸はない (No Silver Bullet)](#銀の弾丸はない-no-silver-bullet)

### ダニング・クルーガー効果 (Dunning-Kruger Effect)

`§ 31` · 認知

- **概念:** ある分野に疎い人ほど、自分の能力を過大評価しがちだ。
- **心得:** 自信は根拠ではなく、実績を確かめるきっかけにする
- **メカニズム:** ある分野の専門性がない人は、自分の無能さに気づくためのメタスキルも持っていない。元の研究では、下位四分位の被験者は実際の成績が12パーセンタイル程度だったのに、自己評価は60パーセンタイル付近だった。逆に上位の被験者は、他人にも同じくらい簡単だろうと考えて自分を過小評価した。
- **対立概念:** **較正された自信** — この効果には異論がある。古典的なパターンの多くは、ノイズの多い自己評価で起きる平均への回帰でも再現できる。だから過信は診断としてではなく、実績を確かめるきっかけとして扱う。
- **判断の指針:** 誰かが難しい問題を「簡単」と言い切ったら、その見積りを信じる前にその分野での実績を確認する。スコープを決める段階では、自信のある新人と口数の少ないベテランを組ませ、口数の少ない側の意見を重く見る。
- **出典:** Justin Kruger & David Dunning『Unskilled and Unaware of It』(Journal of Personality and Social Psychology, 1999)。 — [原典 ↗](https://doi.org/10.1037/0022-3514.77.6.1121)
- **関連:** [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) · [ピーターの法則 (Peter Principle)](#ピーターの法則-peter-principle) · [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](#信頼度で重みづけする意思決定-believability-weighted-decisions)

### 知識の呪い (Curse of Knowledge)

`§ 32` · 認知

- **概念:** 一度知ってしまうと、知らなかったときの感覚を想像できなくなる。
- **心得:** 自分の前提は自分には見えない。初めての人に試してもらう
- **メカニズム:** 一度知ってしまうと、知らなかった頃の状態はなかなか想像できない。エンジニアは、自分には自明でも次に使う人には分かりにくいドキュメントやエラーメッセージ、API を書いてしまう。
- **対立概念:** **読み手に合わせて書く** — 何もかも説明する文書では、熟練した読み手が必要な情報にたどり着けない。午前3時の運用担当に必要なのはチュートリアルではなくコマンドだ。
- **判断の指針:** ドキュメントや公開 API を出す前に、システムを触ったことのない人にその作業を実際にやってもらい、自分は黙って見る。その人がつまずいた箇所が、そのまま書き忘れた前提を示している。
- **出典:** Colin Camerer, George Loewenstein & Martin Weber『The Curse of Knowledge in Economic Settings: An Experimental Analysis』(Journal of Political Economy, 1989)。 — [原典 ↗](https://doi.org/10.1086/261651)
- **関連:** [XY問題 (XY Problem)](#xy問題-xy-problem) · [ダニング・クルーガー効果 (Dunning-Kruger Effect)](#ダニングクルーガー効果-dunning-kruger-effect) · [驚き最小の原則 (Principle of Least Astonishment)](#驚き最小の原則-principle-of-least-astonishment) · [統制ではなく文脈を (Context, Not Control)](#統制ではなく文脈を-context-not-control) · [バス係数 (Bus Factor)](#バス係数-bus-factor) · [スライドではなく文章で (Narratives, Not Slides)](#スライドではなく文章で-narratives-not-slides) · [ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))](#ブレイントラスト-権限を持たない助言-braintrust-notes-without-authority) · [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building) · [ドッグフーディング (Dogfooding)](#ドッグフーディング-dogfooding) · [終わらない九月 (Eternal September)](#終わらない九月-eternal-september)

### スイスチーズモデル (Swiss Cheese Model)

`§ 33` · 安全工学

- **概念:** どの防御層にも穴がある。事故は複数の層の穴がそろったときに起きる。
- **心得:** 失敗した一層で止まらず、すべての層の穴を見る
- **メカニズム:** レビュー、テスト、アラート、ランブック、ロールバックといった防御層には、どれも穴がある。事故は、独立した複数の層の穴がたまたま一列にそろったときに起きる。どの層も完璧にはできないので、信頼性は、それぞれ別の理由で失敗する層を重ねることで得る。
- **対立概念:** **通常事故理論** — 層は互いに独立しておらず、層を足すたびにその層の相互作用も増える。ある程度を超えると、安全策を一つ足すことは失敗の経路を一つ足すことになる。
- **判断の指針:** インシデントレビューでは「失敗した一か所」で終わらせない。その失敗を止めるはずだった層をすべて挙げ、なぜその瞬間に各層の穴が開いていたのかを問う。一つの層を直すだけで済むことはまれだ。層同士が互いに独立して失敗するようにする変更を優先する。
- **実例:** 2017年1月31日、GitLab.com のエンジニアは遅れていた PostgreSQL のレプリカのデータディレクトリを消すつもりで、プライマリで消してしまった。そこから先の防御にもそれぞれ穴があった。毎日の pg_dump バックアップはバージョンの不一致で失敗し続けており、その失敗通知のメールは受信側で拒否されて誰も気づかず、データベースサーバーではディスクのスナップショットも有効になっていなかった。GitLab は6時間前のステージング用スナップショットから復旧し、その間に作られた約5,000のプロジェクト、約5,000のコメント、約700のユーザーアカウントを失った。 [記録 ↗](https://about.gitlab.com/blog/2017/02/10/postmortem-of-database-outage-of-january-31/)
- **出典:** James Reason『Human Error』(Cambridge University Press, 1990) が多層防護のモデルを示した。スイスチーズの図は Reason『Human error: models and management』(BMJ, 2000、本項のリンク先) から。チーズの比喩そのものは Rob Lee によるものだと Larouzée & Le Coze (Safety Science, 2020) が跡づけている。 — [原典 ↗](https://doi.org/10.1136/bmj.320.7237.768)
- **関連:** [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) · [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) · [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys) · [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias) · [致命的な三点セット (The Lethal Trifecta)](#致命的な三点セット-the-lethal-trifecta) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagrams/swiss-cheese-model-ja-dark.svg">
  <img alt="穴のある4つの防護層。穴が一直線に並んだところで事故が起きる" src="../assets/diagrams/swiss-cheese-model-ja-light.svg">
</picture>

どの層にも穴があり、穴は動く。事故とは「ある層が失敗したこと」ではなく、独立した4つの穴がたまたま一直線に並んだ瞬間である。だから対策は、最後に破れた層とは限らない。

### 早すぎる最適化 (Premature Optimization)

`§ 34` · 性能

- **概念:** 計測する前に最適化すると、ボトルネックでない箇所に工数を使ってしまう。
- **心得:** 測ってから直す。後で直せない設計だけは先に考える
- **メカニズム:** Knuth の原文は「小さな効率のことは、まあ 97% の場面では忘れるべきだ。早すぎる最適化は諸悪の根源である。とはいえ、決定的な 3% での機会は逃すべきではない」だ。時間がどこで使われているかの勘はたいてい外れるので、計測前の最適化はホットでないコードに工数を使うことになる。そのうえ複雑さが増え、ホットパスとコールドパスが絡み合って、本当に必要な最適化が後からやりにくくなる。
- **対立概念:** **性能は設計で決まる** — 性能の一部は初期の設計（データ配置、往復回数、同期か非同期か）で決まり、後からプロファイルしても直せない。そうした判断では、測れるものができる前から速さを考える。
- **判断の指針:** まず素直なコードを書く。最適化するのは、プロファイラでボトルネックだと確かめたホットパスだけにする。残り97%のクリティカルでないコードは単純なまま残す。次のメンテナーが日々触るのはそこだ。
- **実例:** GTA Online は長年、読み込みに何分もかかっていた。2021年、t0st と名乗るプレイヤーがプロファイルを取ると、時間のほとんどは平凡な2か所のコードで使われていた。10MB の JSON を読むパーサーが sscanf を、その中で strlen を何度も呼んでいたことと、6万3,000件の項目を1件ずつそれまでの全項目と比べる重複チェックだ。この2か所を直すだけで読み込みは約6分から1分50秒に縮み、Rockstar も2021年3月に修正を出した。 [記録 ↗](https://nee.lv/2021/02/28/How-I-cut-GTA-Online-loading-times-by-70/)
- **出典:** Donald E. Knuth『Structured Programming with go to Statements』(Computing Surveys, 1974)。Jon Bentley『Programming Pearls』の回「Bumper-Sticker Computer Science」(CACM 28(9), 1985年9月) は、Michael Jackson の最適化の規則を引いている。第一の規則は「するな (Don't do it.)」、第二の規則は熟練者向けで「まだするな (Don't do it yet.)」。計測で決定的な 3% が分かれば最適化してよいとする Knuth より、ずっと率直な規則だ。 — [原典 ↗](https://doi.org/10.1145/356635.356640)
- **関連:** [アムダールの法則 (Amdahl's Law)](#アムダールの法則-amdahls-law) · [パレートの法則 (Pareto Principle)](#パレートの法則-pareto-principle)

### リーナスの法則 (Linus's Law)

`§ 35` · 保守性

- **概念:** 一人では見つからないバグも、同じコードを見る別の人にはあっさり分かることが多い。
- **心得:** 同じ種類のバグが抜けるなら、目を凝らすより違う目を足す
- **メカニズム:** 「十分な目玉があれば、あらゆるバグは浅い。」一人では手に負えないように見える欠陥も、独立した多くの視点が加わると簡単な問題に変わることが多い。ただし、その人たちが実際にコードを見られることが前提だ。
- **対立概念:** **目は多くても見ていない** — 公開されていることとレビューされていることは別だ。Heartbleed のバグは2014年に公表されるまで、2年間 OpenSSL の公開ソースに残っていた。コードによっては、気軽に眺める大勢より、報酬を受けた少数の専門家の目が必要になる。
- **判断の指針:** 同じ種類のバグが何度もすり抜けるなら、同じ人がもっと慎重にレビューしても解決しない。視点の違う多くの人にコードを見せる。レビュアーを入れ替え、社内ライブラリを公開し、バグバウンティを実施する。
- **実例:** Heartbleed のバグは2011年12月に OpenSSL に入り、2012年3月の OpenSSL 1.0.1 で出荷された。誰でも読めるコードで、ウェブの多くのサーバーで動いていた。それでも公になったのは2014年4月7日で、Codenomicon のエンジニアたちと Google Security の Neel Mehta がそれぞれ独立に見つけてからだった。読める目が多いことと、実際に読む人が多いことは違う。 [記録 ↗](https://heartbleed.com/)
- **出典:** Eric S. Raymond『The Cathedral and the Bazaar』(1999)。Linus Torvalds にちなんで名付けられた法則の出典。 — [原典 ↗](https://web.archive.org/web/2024/http://www.catb.org/~esr/writings/cathedral-bazaar/cathedral-bazaar/)
- **関連:** [カニンガムの法則 (Cunningham's Law)](#カニンガムの法則-cunninghams-law) · [ブランドリーニの法則 (Brandolini's Law)](#ブランドリーニの法則-brandolinis-law) · [小さな変更 (Small Changes)](#小さな変更-small-changes)

### CAP定理 (CAP Theorem)

`§ 36` · 分散システム

- **概念:** ネットワーク分断が起きたら、データストアは一貫性か可用性のどちらかを捨てる。
- **心得:** 分断が来る前に、何を諦めるか決めておく
- **メカニズム:** ネットワーク越しに使うデータストアは、**一貫性 (C)**・**可用性 (A)**・**分断耐性 (P)** を同時には保証できない。現実にはネットワーク分断を避けられないので、実際に選ぶのは*分断が起きたときに*一貫性と可用性のどちらを取るかだ。
- **対立概念:** **PACELC / 調整可能な一貫性** — 分断はまれだ。毎日払っているのは、レイテンシと一貫性のトレードオフのほうだ（Abadi, 2012）。CAP の言葉だけで議論した設計は、平常時を考えていない。
- **判断の指針:** 障害が起きる*前*に、操作ごとに一貫性と可用性のどちらを優先するかを決めておく。分断はいずれ起きる。問題は、そのときシステムがどう動くかだけだ。
- **実例:** 2018年10月21日、GitHub の東海岸のネットワーク拠点と東海岸のメインのデータセンターの間で通信が43秒途切れ、MySQL のフェイルオーバーの仕組みが西海岸のデータベースを昇格させた。その結果、両方のサイトに相手にない書き込みが残った。GitHub はサイトを完全に動かし続けるよりデータの一貫性を守ることを選び、Webhook と Pages のビルドを止め、データを突き合わせる間、24時間11分にわたって機能を落として運用した。ポストモーテムには、長い機能低下はユーザーのデータの一貫性を守るためなら払う価値があったと書かれている。 [記録 ↗](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/)
- **出典:** Eric Brewer『Towards Robust Distributed Systems』(PODC 基調講演, 2000)。Seth Gilbert & Nancy Lynch が証明した (SIGACT News, 2002)。 — [原典 ↗](https://doi.org/10.1145/564585.564601)
- **関連:** [二人の将軍問題 (Two Generals Problem)](#二人の将軍問題-two-generals-problem) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagrams/cap-theorem-ja-dark.svg">
  <img alt="CAP の三角形。分断耐性は選択肢ではなく、実際の選択は残る一辺の上にある" src="../assets/diagrams/cap-theorem-ja-light.svg">
</picture>

この三角形はよく「3つから2つを選ぶ」と描かれるが、それは誤解を招く。分断を断る権利はこちらにはなく、ネットワークが勝手に断ってくる。P は選択ではなく世界の事実である。実際に選べるのは底辺の上の一点だけで、しかもそれを選ぶのは分断の最中ではなく、その前だ。

### リトルの法則 (Little's Law)

`§ 37` · 性能

- **概念:** 安定した系では、系の中にある件数の平均は、到着率と平均滞在時間の積に等しい。
- **心得:** 早く終わらせたければ、始める数を減らす
- **メカニズム:** 安定したシステムでは、系内の平均件数 (L) は平均到着率 (λ) と平均滞在時間 (W) の積に等しく、**L = λW** となる。到着の分布やサービス規律に関係なく成り立つ。
- **対立概念:** **稼働率** — 仕掛りを削りすぎると到着の合間にサーバが遊び、スループットが落ちる。断った仕事も、どこかで誰かがやらなければならない。
- **判断の指針:** 容量を増やさずに滞在時間を縮めたいなら、始める仕事を減らす。仕掛りに上限を設け、上限を超えた分は捨てるか断るか後回しにする。そうすれば超過分は行列で長く待たされず、すぐに断られる。捨てずに上限だけ設けても、行列は測っていない場所に移るだけだ。
- **実例:** Netflix は以前、サービスごとの同時実行数の上限を手間のかかる性能試験で決めて固定していた。だがオートスケールする環境ではその値がすぐ古くなり、サービスは余分な負荷を捨てられずに落ちることがあった。そこでオープンソースの concurrency-limits ライブラリでは、リトルの法則（上限 = 平均 RPS × 平均レイテンシ）から上限を求め、計測したレイテンシをもとに実行中に調整するようにした。 [記録 ↗](https://github.com/Netflix/concurrency-limits)
- **出典:** John D. C. Little『A Proof for the Queuing Formula L = λW』(Operations Research, 1961)。 — [原典 ↗](https://doi.org/10.1287/opre.9.3.383)
- **関連:** [スケールの裾野 (The Tail at Scale)](#スケールの裾野-the-tail-at-scale) · [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) · [小さな変更 (Small Changes)](#小さな変更-small-changes) · [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay) · [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) · [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagrams/littles-law-ja-dark.svg">
  <img alt="到着率 λ、系内の item 数 L、滞在時間 W を持つ待ち行列" src="../assets/diagrams/littles-law-ja-light.svg">
</picture>

L = λW は3つの量を縛り合う。ひとつを動かせば必ず別のものが動く。到着率を決めるのは利用者であってこちらではない。残る、実際に握れているレバーはひとつ——仕掛りに上限を掛ければ、レイテンシは算術として落ちる。速いサーバは要らない。

### 二人の将軍問題 (Two Generals Problem)

`§ 38` · 分散システム

- **概念:** 信頼できない通信路では、二者は合意できたと確信できない。
- **心得:** 送ったことは届いたことではない。再送を前提に作る
- **メカニズム:** 信頼できない通信路でやりとりする二者は、合意できたと決して*確信*できない。どのメッセージにも確認応答が要り、その応答にも確認応答が要り、これが永遠に続く。何往復しても共有知識には届かない。
- **対立概念:** **十分な確からしさ** — 確実さは得られないが、必要になることもまれだ。TCP も決済もあらゆる RPC も、高い確率と後から突き合わせる手段で動いている。証明を待っていたら何もできない。
- **判断の指針:** 「送ったから届いた」とは決して考えない。ネットワークをまたぐ操作はすべて安全に再試行できるようにべき等にし、一往復の結果を信じるのではなく状態を突き合わせる。
- **実例:** Stripe が2017年に書いた API の冪等性についての記事は、クライアントには判断のつかない状況から始まる。サーバー側では呼び出しが成功していても、応答が届く前に接続が切れれば、クライアントには課金が済んだかどうか分からない。Stripe は確実さを得ようとするのをやめ、クライアントにリクエストごとの冪等キーを送らせる。同じキーで再送すれば、二重に課金せず保存済みの結果を返す。 [記録 ↗](https://stripe.com/blog/idempotency)
- **出典:** E. A. Akkoyunlu, K. Ekanadham & R. V. Huber『Some Constraints and Tradeoffs in the Design of Network Communications』(SOSP, 1975)。この問題を初めて述べた論文。「二人の将軍問題」と名付け、データベースの問題として定式化したのは Jim Gray『Notes on Data Base Operating Systems』(1978)。 — [原典 ↗](https://doi.org/10.1145/800213.806523)
- **関連:** [CAP定理 (CAP Theorem)](#cap定理-cap-theorem) · [エンドツーエンド原理 (End-to-End Arguments)](#エンドツーエンド原理-end-to-end-arguments)

### ピーターの法則 (Peter Principle)

`§ 39` · 組織

- **概念:** 人は苦手な役職にたどり着くまで昇進し、そこにとどまりがちだ。
- **心得:** 昇進は、いまの役の褒美でなく次の役への適性で決める
- **メカニズム:** 階層組織では、人は*一つ上*の職務ではなく*今の*職務の成績で昇進する。そのため誰もが、自分に向かない職位に着くまで昇進を続け、そこにとどまる。有能な人は昇進して今の職務からいなくなり、無能が積み上がっていく。
- **対立概念:** **人は役職に合わせて育つ** — 一つ上の職務ですでに実績がある人しか昇進させなければ、誰もその職務を学ぶ機会を得られない。良いマネージャーの多くは、支援と戻り道のある背伸びの役割から育ってきた。
- **判断の指針:** 一番優秀なエンジニアを、褒美としてマネジメントに昇進させない。優秀なエンジニアを一人失ううえに、力不足のマネージャーを生むおそれがある。技術職のキャリアラダーを用意し、候補者は、すでに習熟した職務ではなく一つ上の職務への適性で評価する。
- **実例:** Alan Benson、Danielle Li、Kelly Shue の3人は米国131社の営業職のデータを分析し、2019年に結果を発表した。企業は、管理職としての適性をよく予測する別の特徴があっても、売上の高い営業担当者を管理職に昇進させていた。管理職としての適性が低い人を昇進させるコストは大きいと推計している。管理職の責任が重い場合には、企業は売上の数字に頼る度合いを下げていた。 [記録 ↗](https://doi.org/10.1093/qje/qjz017)
- **出典:** Laurence J. Peter & Raymond Hull『The Peter Principle』(1969)。 — [原典 ↗](https://en.wikipedia.org/wiki/Peter_principle)
- **関連:** [ダニング・クルーガー効果 (Dunning-Kruger Effect)](#ダニングクルーガー効果-dunning-kruger-effect) · [シャーキーの原理 (Shirky Principle)](#シャーキーの原理-shirky-principle)

### パーキンソンの法則 (Parkinson's Law)

`§ 40` · 組織

- **概念:** 仕事は、完了までに使える時間をすべて使い切るまで膨らむ。
- **心得:** 終わりの見えない仕事には、短い箱を与える
- **メカニズム:** 「仕事は、それを完了するために与えられた時間を満たすまで膨張する。」一週間与えれば一週間かかり、同じ作業でも締切が二日なら二日で終わる。余った時間 (slack) は貯まらず、使い切られる。
- **対立概念:** **余裕** — いつも最短の箱に押し込まれる仕事には、品質を保つための思考、学習、回復の余地がない（DeMarco『Slack』2001年）。
- **判断の指針:** 終わりの見えない作業には、あえて短いタイムボックスを設け、締切の時点で見直す。期限がきついと、ゆるい期限ならいつまでも先送りできるスコープの判断をその場で下すことになる。
- **出典:** C. Northcote Parkinson『Parkinson's Law』(The Economist, 1955 年 11 月 19 日)。『Parkinson's Law and Other Studies in Administration』(Houghton Mifflin, 1957) に発展した。 — [原典 ↗](https://www.economist.com/news/1955/11/19/parkinsons-law)
- **関連:** [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [パーキンソンの凡俗法則 (Law of Triviality)](#パーキンソンの凡俗法則-law-of-triviality) · [ホフスタッターの法則 (Hofstadter's Law)](#ホフスタッターの法則-hofstadters-law) · [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](#時間を固定しスコープを変える-fixed-time-variable-scope) · [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) · [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule)

### ヴィルトの法則 (Wirth's Law)

`§ 41` · 性能

- **概念:** ソフトウェアが遅くなる速さは、ハードウェアが速くなる速さを上回る。
- **心得:** ハードの進歩は、使い切らずに守る予算と考える
- **メカニズム:** 「ソフトウェアは、ハードウェアが速くなるよりも速く遅くなっている。」ハードウェアが速くなるたびに、その分は抽象層や機能の追加と不注意に吸収され、利用者が体感する速度は変わらないか、むしろ悪くなる。
- **対立概念:** **機械の時間より人の時間** — ハードウェアは安く、エンジニアは高い。「肥大」の多くは、機能を数か月ではなく数週間で出すための抽象化だ。
- **判断の指針:** マシンが速くなって得た余裕は、使ってよい分ではなく守るべき予算として扱う。性能予算を決め、リリースがそれより遅くなったらビルドを失敗させる。
- **出典:** Niklaus Wirth『A Plea for Lean Software』(IEEE Computer, 1995 年 2 月)。Wirth 自身は同僚 Martin Reiser の言葉として「Reiser の法則」の名で引いている。「Wirth の法則」という呼び名は後から付いた。 — [原典 ↗](https://doi.org/10.1109/2.348001)
- **関連:** [ジェヴォンズのパラドックス (Jevons Paradox)](#ジェヴォンズのパラドックス-jevons-paradox) · [ムーアの法則 (Moore's Law)](#ムーアの法則-moores-law)

### 90対90の法則 (Ninety-Ninety Rule)

`§ 42` · 見積り

- **概念:** 残り1割の作業に、最初の9割と同じくらいの時間がかかりがちだ。
- **心得:** 「ほぼ終わり」の先に、同じだけの仕事があると見込む
- **メカニズム:** 「最初の90%のコードが、開発時間の最初の90%を占める。残り10%のコードが、もう90%を占める。」目に見える作業の裏には、統合、エッジケース、仕上げという同じくらい大きな作業がもう一つ隠れている。
- **対立概念:** **出せる程度で十分** — 最後の1割は、やる価値がないこともある。誰も使わない仕上げや誰も踏まないエッジケースは削れる。難しいのは、どれを削るかの判断だ。
- **判断の指針:** 「ほぼ完成」に見えたら、プロジェクトがもう一つ丸ごと残っていると考える。残りの10%にあたる堅牢化、エッジケース、統合だ。誤差として片づけず、スケジュールにはっきり組み込む。
- **出典:** Tom Cargill (Bell Labs)。Jon Bentley が『Programming Pearls』の回「Bumper-Sticker Computer Science」(CACM 28(9), 1985年9月) で「Rule of Credibility（信憑性の法則）」の名で広めた。 — [原典 ↗](https://en.wikipedia.org/wiki/Ninety%E2%80%93ninety_rule)
- **関連:** [ホフスタッターの法則 (Hofstadter's Law)](#ホフスタッターの法則-hofstadters-law) · [ストラングラーフィグ (Strangler Fig)](#ストラングラーフィグ-strangler-fig)

### イーグルソンの法則 (Eagleson's Law)

`§ 43` · 保守性

- **概念:** 半年見ていない自分のコードは、他人が書いたコードも同然だ。
- **心得:** 半年後の、他人になった自分に向けて書く
- **メカニズム:** 「半年見ていない自分のコードは、他人が書いたも同然である。」コードについての頭の中のモデルは、コードそのものよりずっと早く消えていく。文脈はソースには残らない。
- **対立概念:** **コメントは腐る** — 最新だと確実に言えるのはコードだけだ。保守されないコメントや ADR は自信ありげな嘘になり、何もないより悪い。
- **判断の指針:** コードとコミットメッセージは、半年後には他人同然になる自分に向けて書く。コードを読んでも分からない判断は、その「なぜ」を頭の中だけにとどめず、コメントか ADR に残す。
- **出典:** 出所は不明。Peter Eagleson という人物に帰されるプログラミングの口伝だが、その人物について他の記録はなく、初出も見つかっていない。プログラミングの法則集の中で流布している。 — [原典 ↗](https://wiki.c2.com/?EaglesonsLaw)
- **関連:** [チェスタトンの柵 (Chesterton's Fence)](#チェスタトンの柵-chestertons-fence) · [カーニハンの法則 (Kernighan's Law)](#カーニハンの法則-kernighans-law) · [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building)

### ヒックの法則 (Hick's Law)

`§ 44` · ヒューマンインタフェース

- **概念:** 選択肢が増えるほど、人は一つを選ぶのに時間がかかる。
- **心得:** どの選択肢にも、そこにある理由を求める
- **メカニズム:** 決定にかかる時間は、選択肢の数の対数に比例して増え、式は **T = b·log₂(n+1)** になる。選択肢が増えると見た目が散らかるだけでなく、どの利用者も測れるほど遅くなる。Hick が測ったのは等確率の選択肢から選ぶ場面だ。見慣れたメニューでは人は選ぶのではなく探すので、この法則が一番よく当てはまるのは見慣れない画面だ。
- **対立概念:** **熟練者の効率** — 選択肢をメニューや既定値の裏に隠すと、よく使う人のクリック数が増え、機能が見つけにくくなる。熟練者が一度覚えれば済む密な画面は、すかすかの画面より速いことがある。
- **判断の指針:** 画面や API で見せる選択肢は、本当に必要な少数に絞る。残りは既定値や段階的開示の裏に回す。入口が少ないほど、決定は速い。
- **出典:** William E. Hick (1952) と Ray Hyman (1953)。「ヒック・ハイマンの法則」の出典。 — [原典 ↗](https://doi.org/10.1080/17470215208416600)
- **関連:** [ミラーの法則 (Miller's Law)](#ミラーの法則-millers-law) · [フィッツの法則 (Fitts's Law)](#フィッツの法則-fittss-law)

### フィッツの法則 (Fitts's Law)

`§ 45` · ヒューマンインタフェース

- **概念:** 小さく遠いターゲットほど、押すのに時間がかかり、押し間違えも増える。
- **心得:** よく使う操作は近く大きく、危ない操作は遠く小さく
- **メカニズム:** ターゲットまで動かす時間は、その距離と大きさで決まる。遠くて小さいターゲットは時間がかかって外しやすく、近くて大きいターゲットは速い。ポインティングは、測れるコストを伴う身体の動作だ。
- **対立概念:** **意図的な摩擦** — ボタンが押しやすくなれば、同じ理屈で誤って押すことも増える。取り消せない操作では、遅くて押しにくいことこそが狙いだ。
- **判断の指針:** よく使う操作は大きくし、ポインタが今ある場所の近くに置く。破壊的な操作は小さくし、よく使う操作から離して、確認を挟む。画面の端と角はカーソルがそこで止まるので、無限に大きいターゲットに近くなる。だから主要な操作はそこに置く。
- **実例:** Apple は Macintosh のメニューバーを画面の上端に置き、Microsoft や Sun などはメニューバーをウィンドウごとに付けた。Apple の初期のインターフェースガイドラインを書いた Bruce Tognazzini は1999年、画面の端にあるメニューはポインタがそこで止まるので実質的に高さが無限になり、狙わずにマウスを上へ放り投げればよいと説明し、Mac のメニューには少なくとも5倍速く届くと書いた。彼が Apple で行った試験では、上にもう1台モニタを重ねてメニューバーが端でなくなると、利用者は行き過ぎてから減速するようになり、操作時間は Windows の利用者並みに落ちた。 [記録 ↗](https://www.asktog.com/columns/022DesignedToGiveFitts.html)
- **出典:** Paul M. Fitts『The Information Capacity of the Human Motor System in Controlling the Amplitude of Movement』(Journal of Experimental Psychology, 1954)。 — [原典 ↗](https://doi.org/10.1037/h0055392)
- **関連:** [ヒックの法則 (Hick's Law)](#ヒックの法則-hicks-law)

### ミラーの法則 (Miller's Law)

`§ 46` · 認知

- **概念:** 作業記憶に保てるのは数個のまとまりだけだ（Miller は7前後とし、後の研究はもっと少ないとする）。
- **心得:** 人に一度に覚えさせるのは、数個までにする
- **メカニズム:** Miller は即時記憶の範囲を約7チャンクとした。後の研究、特に Cowan (2001) は作業記憶を4前後とする。どちらにしても限界は小さく、それを超えると人は遅くなるのではなく、項目を取りこぼす。
- **対立概念:** **まとめすぎ** — まとめるたびに間接参照が一段増える。短い一覧を名前付きのグループに分けると、グループ名まで覚えなければならなくなる。
- **判断の指針:** 関数の引数、フォーム項目、メニューのグループ、オンコール手順のように、人が状態を頭の中に保たなければならない場所では、関連する項目を電話番号のように少数の名前付きチャンクにまとめる。
- **出典:** George A. Miller『The Magical Number Seven, Plus or Minus Two』(Psychological Review, 1956)。低い見積りは Nelson Cowan『The magical number 4 in short-term memory: A reconsideration of mental storage capacity』(Behavioral and Brain Sciences, 2001) の出典。 — [原典 ↗](https://doi.org/10.1037/h0043158)
- **関連:** [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) · [ヒックの法則 (Hick's Law)](#ヒックの法則-hicks-law) · [ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)](#ゼロワン無限の法則-zero-one-infinity-rule)

### 分散コンピューティングの誤謬 (Fallacies of Distributed Computing)

`§ 47` · 分散システム

- **概念:** ネットワーク越しのコードは、本番では成り立たない8つの前提を暗に置いている。
- **心得:** ネットワークは落ちるし遅いしタダではない、と思って書く
- **メカニズム:** 分散システムに慣れていない人は、ネットワークは信頼できる、遅延はゼロ、帯域は無限、通信は安全、構成は変わらない、管理者は一人、転送コストはゼロ、ネットワークは均質だ、と無意識に仮定する。この8つの仮定はどれも本番で崩れうるし、崩れればそれを前提にしたコードも一緒に壊れる。
- **対立概念:** **分散させない** — Fowler の分散オブジェクト設計の第一法則。8つの誤謬を乗り切る一番安い方法は、そもそも呼び出しをリモートにしないことだ。
- **判断の指針:** プロセス間呼び出しを出す前に、8つの仮定のどれに頼っているかを書き出し、それぞれにタイムアウト、リトライ、失敗時の処理を明示的に用意する。
- **出典:** L. Peter Deutsch が 1994 年に Sun Microsystems で 7 つにまとめた。そこには Bill Joy と Lyon (出典では Dave Lyon、Tom Lyon とされることも多い) が同社ですでに挙げていた「Fallacies of Networked Computing」の 4 つが含まれる。8 つ目は 1997 年頃に James Gosling が加えた。Ingrid Van Den Hoogen『Deutsch's Fallacies, 10 Years After』(Java Developer's Journal, 2004) が経緯の出典。解説の定番は Arnon Rotem-Gal-Oz『Fallacies of Distributed Computing Explained』(2006)。 — [原典 ↗](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing)
- **関連:** [ポステルの法則 (Postel's Law)](#ポステルの法則-postels-law) · [マーフィーの法則 (Murphy's Law)](#マーフィーの法則-murphys-law) · [CAP定理 (CAP Theorem)](#cap定理-cap-theorem) · [静的安定性 (Static Stability)](#静的安定性-static-stability) · [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering) · [エンドツーエンド原理 (End-to-End Arguments)](#エンドツーエンド原理-end-to-end-arguments)

### 自動化の皮肉 (Ironies of Automation)

`§ 48` · 安全工学

- **概念:** 自動化は人に最も難しい例外だけを残し、その対応に要る腕は使わないうちに鈍る。
- **心得:** 自動化するほど、手で扱う練習が要る
- **メカニズム:** 作業の定型部分を自動化すると、人には一番まれで難しい例外だけが残る。しかも手作業の技能と状況の把握は、使わないうちに衰えていく。自動化システムが失敗して制御を人に返すのは、ちょうどそういうときだ。
- **対立概念:** **トイル** — 腕を鈍らせないためだけに定型作業を人に続けさせるのにもコストがある。負荷に比例して増える繰り返し作業は時間を食い、ミスを招くので、自動化を進める理由は確かにある。この対立は、自動化を減らすことではなく、人と機械の連携をよくすることで解く。
- **判断の指針:** 定期的なゲームデーと実地訓練で、運用担当の勘を保つ。引き継ぎは、人が何も知らないままいきなり引き取るのではなく、状況を把握したうえで引き取れるように設計する。
- **実例:** 2009年6月1日、大西洋上のエールフランス447便で、ピトー管が氷晶でふさがったとみられ、速度の計測値が食い違って自動操縦が切れた。乗員の手動操作は飛行経路を不安定にし、その後の失速にも気づかなかった。フランスの事故調査機関 BEA は、高高度での手動操縦の訓練がなかったことを原因の一つに挙げた。 [記録 ↗](https://bea.aero/fileadmin/uploads/tx_elyextendttnews/presentation.rapport.final.05juillet2012.en_04.pdf)
- **出典:** Lisanne Bainbridge『Ironies of Automation』(Automatica, 1983)。 — [原典 ↗](https://doi.org/10.1016/0005-1098(83)90046-8)
- **関連:** [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) · [トイル (Toil)](#トイル-toil) · [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) · [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias)

### 最小権限の原則 (Principle of Least Privilege)

`§ 49` · セキュリティ

- **概念:** 不要な権限を持つ部品ほど、問題が起きたときの被害範囲が広がる。
- **心得:** 権限はゼロから始め、必要と示せたものだけ足す
- **メカニズム:** 必要な分を超える権限を与えられた部品は、バグや侵害、事故が起きたときの被害範囲を広げ、監査する人が考えなければならない相互作用も増やす。
- **対立概念:** **心理的受容性** — 利用者が回避するほど厳しい制限は、かえって守りを崩す。
- **判断の指針:** プロセス、サービスアカウント、トークンはすべて既定で拒否にし、その仕事に必要だと確かめられた最小限のスコープだけを加える。仕事の内容が変わったら、そのたびに権限を監査し直す。
- **実例:** 2019年の Capital One の情報流出では、ファイアウォールの設定ミスにより、外部の人物が一つのサーバ上でコマンドを実行し、Web アプリケーションファイアウォールが使うロールの認証情報を手に入れた。司法省の訴状によれば、このロールはCapital One のクラウドストレージにある700を超えるフォルダやバケットを一覧でき、権限のあるものからデータをコピーできた。 [記録 ↗](https://www.justice.gov/media/1019711/dl?inline)
- **出典:** Jerome Saltzer & Michael Schroeder『The Protection of Information in Computer Systems』(Proceedings of the IEEE, 1975)。 — [原典 ↗](https://web.mit.edu/Saltzer/www/publications/protection/)
- **関連:** [ケルクホフスの原理 (Kerckhoffs's Principle)](#ケルクホフスの原理-kerckhoffss-principle) · [致命的な三点セット (The Lethal Trifecta)](#致命的な三点セット-the-lethal-trifecta) · [最小パワーの原則 (Rule of Least Power)](#最小パワーの原則-rule-of-least-power)

### ケルクホフスの原理 (Kerckhoffs's Principle)

`§ 50` · セキュリティ

- **概念:** 設計が秘密である間だけ安全なシステムは、安全ではない。
- **心得:** 設計は読まれている前提で、秘密は鍵だけに置く
- **メカニズム:** 暗号方式は、鍵以外のすべてが公開されても安全であるべきだ。アルゴリズムを秘密にして守るやり方はもろい。仕組みは漏れるし、リバースエンジニアリングされるし、他のシステムで使い回される。
- **対立概念:** **多層防御** — 秘匿は薄い追加の一層にはなっても、土台には決してならない。
- **判断の指針:** 攻撃者はソースコードも設計もすべて手にしている前提で考える。秘密はすべて交換できる鍵に寄せ、隠したアルゴリズムで何かを守ろうとしない。
- **実例:** NXP は MIFARE Classic カードに使う48ビットの暗号 CRYPTO1 の設計を非公開にしていた。このカードはロンドンの Oyster カードやオランダの OV-chipkaart などの交通システムで使われていた。2008年、ラドバウド大学ナイメーヘンの研究者たちはカードと読み取り機の通信を記録して暗号と認証プロトコルを解析した。本物の読み取り機との1、2回の認証から1秒足らずで秘密鍵を取り出せる攻撃を示し、カードの複製も可能になった。 [記録 ↗](https://doi.org/10.1007/978-3-540-88313-5_7)
- **出典:** Auguste Kerckhoffs『La cryptographie militaire』(Journal des sciences militaires, 1883 年 1 月・2 月)。6 つの要件の 2 番目としてこの原理を述べた論文の出典。リンク先に両号のスキャンがある。 — [原典 ↗](https://www.petitcolas.net/kerckhoffs/)
- **関連:** [最小権限の原則 (Principle of Least Privilege)](#最小権限の原則-principle-of-least-privilege) · [致命的な三点セット (The Lethal Trifecta)](#致命的な三点セット-the-lethal-trifecta)

### グスタフソンの法則 (Gustafson's Law)

`§ 51` · 性能

- **概念:** 問題の規模が計算機とともに大きくなるなら、並列化の効果はほぼ比例して伸びる。
- **心得:** マシンと一緒に問題も大きくなるかを問う
- **メカニズム:** 使える時間を固定すると、大きな計算機ではそれに比例して大きな問題を解ける。そのため規模が大きくなるほど逐次部分の割合は小さくなり、速度向上はほぼ線形に伸びる。作業量を固定して考えるアムダールの悲観的な見方に対する、楽観的な側の見方だ。
- **対立概念:** **アムダールの法則** — 作業量の大きさが固定なら、やはり逐次部分が速度向上の上限を決める。
- **判断の指針:** コアの追加を求める前に、問題の規模がハードウェアに合わせて大きくなるかを確かめる。作業量が固定ならアムダールで考え、規模とともに増えるならグスタフソンで考える。
- **実例:** 2023年の論文で、AMD の技術者たちはスーパーコンピュータ Frontier 向けの Linpack 実装 rocHPL を、Frontier の先行利用システム Crusher の1から128ノードで動かした。ノード数を増やすたびに、問題サイズ N を固定せず、GPU のメモリをまた埋めるところまで大きくした。性能は1ノードの153 TFLOPS から128ノードの17.75 PFLOPS まで伸び、弱スケーリング効率は90%を超えた。 [記録 ↗](https://arxiv.org/abs/2304.10397)
- **出典:** John L. Gustafson『Reevaluating Amdahl's Law』(Communications of the ACM, 1988)。 — [原典 ↗](https://doi.org/10.1145/42411.42415)
- **関連:** [アムダールの法則 (Amdahl's Law)](#アムダールの法則-amdahls-law) · [ムーアの法則 (Moore's Law)](#ムーアの法則-moores-law)

### スケールの裾野 (The Tail at Scale)

`§ 52` · 分散システム

- **概念:** 一つのリクエストが多数のサーバに分かれると、最も遅いサーバが応答時間を決める。
- **心得:** ファンアウトでは、平均でなく遅い裾を見る
- **メカニズム:** 多数の部品に処理を広げるサービスでは、ノードごとにはまれな遅延（GC の停止、競合、故障しかけのディスク）が、ほぼすべてのリクエストでどこかのノードに当たる。そのため中央値が健全に見えても、テールレイテンシ（p99、p99.9）が利用者の体感を左右する。
- **対立概念:** **冗長化には代償がある** — ヘッジドリクエストや連動リクエストは負荷を増やす。利用者の体感を決めるのが中央値なら、テールを追いかけない。
- **判断の指針:** SLO は平均ではなく p99／p99.9 に設定する。すべてのノードを同じように速くしようとするのではなく、ヘッジドリクエストやマイクロパーティショニングのようなテール対策を入れる。
- **実例:** 2021年8月、Grafana のトレーシング基盤 Tempo 1.1 はヘッジドリクエストを加えた。オブジェクトストレージへの読み出しが設定したしきい値より長くかかると、もう一度リクエストを送り、先に返ってきた方を使う。しきい値をバックエンドの p99 にすれば、再送されるのは最も遅い1%のリクエストだけになる。Grafana によると、p99 は約4.5秒から2.5秒に下がり、45%改善した。 [記録 ↗](https://grafana.com/blog/2021/08/27/grafana-tempo-1.1-released-new-hedged-requests-reduce-latency-by-45/)
- **出典:** Jeffrey Dean & Luiz André Barroso『The Tail at Scale』(Communications of the ACM, 2013)。 — [原典 ↗](https://doi.org/10.1145/2408776.2408794)
- **関連:** [リトルの法則 (Little's Law)](#リトルの法則-littles-law) · [エラーバジェット (Error Budget)](#エラーバジェット-error-budget) · [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) · [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagrams/tail-at-scale-ja-dark.svg">
  <img alt="1リクエストが100枚の葉に扇状展開したとき、少なくとも1枚が遅い確率" src="../assets/diagrams/tail-at-scale-ja-light.svg">
</picture>

100回に1回だけ遅い葉は、単体では見えない。それを100枚に扇状展開すると、同じ葉レベルの p99 が利用者の体感の中央値になる——63%のリクエストが遅れた1枚を待つ。スケールにおける裾野レイテンシは、ノード単体の性質ではなく、扇状展開の算術的な帰結である。

### アシュビーの必要多様性の法則 (Ashby's Law of Requisite Variety)

`§ 53` · システム

- **概念:** 制御側は、対象がとりうる状態と同じだけの対応を持たないと制御できない。
- **心得:** システムの多様さに見合う手を持つか、多様さを減らす
- **メカニズム:** 制御する側が系を調整できるのは、その系が生み出しうる状態の多様さに見合うだけの対応を持つときだけだ。制御が力不足なら、十分に複雑な環境にはそもそも対処できない。
- **対立概念:** **環境そのものを制約する** — 制御側の多様さが過剰なら、それ自体がコストと複雑さになる。
- **判断の指針:** 障害がアラートや手順書を何度もすり抜けるなら、それに見合うだけ対応能力を増やすか、設定を減らし入力を厳しくして、系がとりうる状態をあえて減らす。
- **出典:** W. Ross Ashby『An Introduction to Cybernetics』(Chapman & Hall, 1956。リンク先のスキャンは同年の Wiley, New York 版) 第 11 章。必要多様性の法則の出典。 — [原典 ↗](https://archive.org/details/introductiontocy00ashb)
- **関連:** [テスラーの複雑性保存則 (Tesler's Law)](#テスラーの複雑性保存則-teslers-law) · [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) · [KISS の原則 (KISS Principle)](#kiss-の原則-kiss-principle)

### デメテルの法則 (Law of Demeter)

`§ 54` · 保守性

- **概念:** 他のオブジェクトの内部をたどるコードは、その連鎖のどこが変わっても壊れる。
- **心得:** 隣とだけ話し、隣の隣には手を伸ばさない
- **メカニズム:** 他のオブジェクトの内部をたどって呼び出すコード（`a.getB().getC().doThing()`）は、依存の連鎖全体と結びついてしまう。そのため連鎖のどこかが変わると、その影響が伝わってこのコードが壊れる。
- **対立概念:** **教条より実用** — 厳密に適用すると、転送メソッドやラッパーが増えすぎる。
- **判断の指針:** メソッドを呼ぶ相手は、直接の協力オブジェクト、引数、自分で生成したオブジェクト、自分のフィールドに限る。getter をつなげて呼んでいるなら、データを持っているオブジェクトの側にメソッドを足す。
- **出典:** Karl Lieberherr & Ian Holland『Assuring Good Style for Object-Oriented Programs』(IEEE Software, 1989)。 — [原典 ↗](https://doi.org/10.1109/52.35588)
- **関連:** [リーキー・アブストラクション (Law of Leaky Abstractions)](#リーキーアブストラクション-law-of-leaky-abstractions) · [DRY 原則 (DRY Principle)](#dry-原則-dry-principle) · [単一責任の原則 (Single Responsibility Principle)](#単一責任の原則-single-responsibility-principle)

### ジェヴォンズのパラドックス (Jevons Paradox)

`§ 55` · インセンティブ

- **概念:** 資源を安く使えるようにすると、かえって総使用量が増えることがある。
- **心得:** 安くすれば、使われる量は増えると見込む
- **メカニズム:** 資源を単位あたり安く使えるようになると実効価格が下がり、総消費量は減るどころか増えることがある。効率化で浮いた分は節約として残らず、さらなる利用に回る。
- **対立概念:** **反動に上限を設ける** — 効率化には割当、上限、価格シグナルを組み合わせ、節約分を実際に手元に残す。
- **判断の指針:** 計算資源、ストレージ、社内 API などを安くしたら、需要が大きく膨らむと見込む。全体として減ると決めつけず、反動を見込んで容量と予算を確保する。
- **実例:** サンディア国立研究所の Jeff Tsao らは、3世紀、6大陸、5つの照明技術にわたる照明のデータを集めた。効率が上がるたびに使う光の量が増え、照明に使う世界のエネルギーは100%のリバウンドを示した。効率化の分はすべて相殺され、照明のエネルギー消費は減らなかった。それでも著者らは照明技術の改良を進めるべきだとし、この結果が効率化は逆効果だという意味に誤読されていると述べている。 [記録 ↗](https://www.sandia.gov/-jytsao/energy/)
- **出典:** William Stanley Jevons『The Coal Question』(Macmillan, 1865) 第 7 章。「燃料を経済的に使うことが消費の減少に等しいと考えるのは、まったくの考え違いである」の出典。 — [原典 ↗](https://archive.org/details/in.ernet.dli.2015.224624)
- **関連:** [コブラ効果 (Cobra Effect)](#コブラ効果-cobra-effect) · [ヴィルトの法則 (Wirth's Law)](#ヴィルトの法則-wirths-law)

### 通常事故理論 (Normal Accident Theory)

`§ 56` · 安全工学

- **概念:** 複雑で密に結合したシステムでは、事故は構造そのものから生じる。
- **心得:** 安全装置を足す前に、結合を緩める
- **メカニズム:** 相互作用が複雑で、しかも密に結合した系では、独立した小さな故障が設計者の予想しない形で絡み合い、運用者が手を打つより速く広がる。そのため事故は運の悪さではなく、構造がもつ性質になる。冗長化にも、それ自体が持ち込む故障の型がある。Scott Sagan によれば、航空機にエンジンを1基足すと、ほかが止まっても飛び続けられる見込みは上がるが、どれか1基が事故を起こす確率も上がる。「複雑なシステムでは、理論上（設計上）の独立は、必ずしも実際の独立ではない」からだ。
- **対立概念:** **高信頼性組織（HRO）** — 空母や航空管制のような組織は、冗長性、専門性への敬意、小さな失敗への絶え間ない注意によって、密結合で複雑な系をごく少ない事故で動かしている。
- **判断の指針:** 安全のための連動装置を足す前に、バッファ、タイムアウト、バルクヘッド、サーキットブレーカで結合を緩め、複雑さを減らす。連動装置そのものも相互作用を増やす。
- **出典:** Charles Perrow『Normal Accidents: Living with High-Risk Technologies』(Basic Books, 1984)。冗長化が共通モード故障を生む点は Scott D. Sagan「The Problem of Redundancy Problem: Why More Nuclear Security Forces May Produce Less Nuclear Security」(*Risk Analysis* 24(4), 2004) から。 — [原典 ↗](https://en.wikipedia.org/wiki/Normal_Accidents)
- **関連:** [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) · [自動化の皮肉 (Ironies of Automation)](#自動化の皮肉-ironies-of-automation) · [アシュビーの必要多様性の法則 (Ashby's Law of Requisite Variety)](#アシュビーの必要多様性の法則-ashbys-law-of-requisite-variety) · [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagrams/normal-accident-theory-ja-dark.svg">
  <img alt="ペローの2軸——相互作用の複雑さと結合度。事故が構造的になる象限を示す" src="../assets/diagrams/normal-accident-theory-ja-light.svg">
</picture>

ペローは系を2軸に置いた。誰も設計せず、誰も間に合わないタイプの事故が出るのは右上の象限だけである。どちらの軸も動かせる——バッファ・タイムアウト・隔壁で疎結合にするか、相互作用そのものを削るか。安全連動装置を足す対策は、横軸を悪い方向に動かす。

### 割れ窓理論 (Broken Windows Theory)

`§ 57` · 安全工学

- **概念:** 放置された小さな乱れは、基準は守らなくてよいという合図になり、さらに乱れを呼びやすい。
- **心得:** 目の前の小さな乱れは、それが基準になる前に直す
- **メカニズム:** 割れたまま放置された窓は「誰も見ていない」という合図になり、次の違反のハードルを下げる。コードベースでも、見逃されたハック、飛ばされたテスト、ずっとミュートされたままのアラートが一つずつあれば、合わせて「この基準は守らなくてよい」と知らせることになる。
- **対立概念:** **修繕もタダではない** — 塗装に注意を向ければ、その分だけ土台への注意が減る。そもそも元の犯罪学的な主張を裏づける証拠には異論がある。
- **判断の指針:** いま触っているファイルに目に見える欠陥があれば、最初の一つを直す。黙認する例外にはすべて担当者と期限を付ける。自分がいま手を入れていない場所の窓を直すために、リファクタリングを始めない。
- **実例:** 2008年、オランダのフローニンゲンで行われた実地実験では、ゴミ箱のない路地に停めた自転車にチラシを付け、壁の状態だけを変えた。壁がきれいなときと、落書き禁止の掲示の横に落書きがあるときである。壁がきれいなときにチラシを捨てたのは33%、落書きがあるときは69%だった。目に見える違反が一つあると、人は別のルールも破りやすくなった。 [記録 ↗](https://www.rug.nl/staff/e.m.steg/keizerlindenbergstegdisorder.pdf)
- **出典:** James Q. Wilson & George L. Kelling『Broken Windows』(The Atlantic, 1982 年 3 月号)。 — [原典 ↗](https://www.theatlantic.com/magazine/archive/1982/03/broken-windows/304465/)
- **関連:** [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) · [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](#コードの健全性を上げるなら承認する-approve-what-improves-code-health) · [終わらない九月 (Eternal September)](#終わらない九月-eternal-september)

### YAGNI (YAGNI)

`§ 58` · 保守性

- **概念:** 想像した将来のために書いたコードは、今の工数を食い、実際の要件に合うこともまれだ。
- **心得:** 想像した将来ではなく、いまある要件のために作る
- **メカニズム:** 推測で一般化したコードには、3回コストを払う。抽象を書くとき、使われないまま抱えているとき、そして予想した要件が実際には違う形で来て、抽象をほどくときだ。将来の要件の予測は、たいていその抽象が固定してしまった細部で外れる。
- **対立概念:** **チェスタトンの柵** — YAGNI が認めるのは作らないことだけで、目的を確かめていないものを消すことまでは認めていない。
- **判断の指針:** 実装するのは、いま実際にあるケースだけにする。一般化したくなったら、まず2つ目の具体的なケースを挙げる。挙げられないなら、それはパターンではなく当て推量だ。
- **出典:** Ron Jeffries による Extreme Programming の実践ノート。"You Aren't Gonna Need It" として命名され、Kent Beck『Extreme Programming Explained』(1999) で広まった。 — [原典 ↗](https://ronjeffries.com/xprog/articles/practices/pracnotneed/)
- **関連:** [チェスタトンの柵 (Chesterton's Fence)](#チェスタトンの柵-chestertons-fence) · [ガルの法則 (Gall's Law)](#ガルの法則-galls-law) · [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment)

### KISS の原則 (KISS Principle)

`§ 59` · 保守性

- **概念:** システムは、普通の人が悪条件の中でも直せる程度に単純である必要がある。
- **心得:** 単純とは、夜中の3時に他人が直せることだ
- **メカニズム:** "Keep it simple, stupid" は航空機設計から出た言葉で、要件は「平均的な整備兵が、基本的な工具だけで、野戦で直せること」だった。問われたのは優雅さではなく、その機体が実際に出会う最悪の状況で、普通の人が直せるかどうかだった。
- **対立概念:** **アシュビーの必要多様性の法則** — 制御すべき問題より単純な系は、その問題に対処できない。その下限を下回る単純さは、複雑さを減らしたのではなく、よそへ移しただけだ。
- **判断の指針:** 設計は、レビューでの読みやすさではなく「午前3時に誰が直せるか」で評価する。オンコール担当が作者を呼ばないと直せないなら、それは単純なのではなく、一人が慣れているだけだ。
- **出典:** Lockheed Skunk Works の Kelly Johnson に帰される (1960 年頃)。戦闘機の野戦整備性の要求として。 — [原典 ↗](https://en.wikipedia.org/wiki/KISS_principle)
- **関連:** [カーニハンの法則 (Kernighan's Law)](#カーニハンの法則-kernighans-law) · [アシュビーの必要多様性の法則 (Ashby's Law of Requisite Variety)](#アシュビーの必要多様性の法則-ashbys-law-of-requisite-variety) · [退屈な技術を選べ (Choose Boring Technology)](#退屈な技術を選べ-choose-boring-technology) · [最小パワーの原則 (Rule of Least Power)](#最小パワーの原則-rule-of-least-power)

### DRY 原則 (DRY Principle)

`§ 60` · 保守性

- **概念:** 同じ知識を二か所に置くと、一緒に変わる保証がないので食い違っていく。
- **心得:** 重複をなくすのは、テキストではなく知識
- **メカニズム:** 重複した知識はいずれずれる。コピー同士を一緒に変えさせるものが何もないからだ。問題は余分な文字数ではない。将来誰かが片方だけを直し、気づかないうちに矛盾を抱えたシステムを出してしまうことだ。
- **対立概念:** **誤った抽象より重複のほうが安い** — 今たまたま似ているだけの2つのブロックは、別々に変える必要が出たとたんに互いの足かせになる。
- **判断の指針:** なくすのはテキストの重複ではなく知識の重複だ。似た2つのブロックをまとめる前に、同じ理由で、同じ人の要求によって変わるかを確かめる。そうでなければ分けたままにする。
- **出典:** Andrew Hunt & David Thomas『The Pragmatic Programmer』(Addison-Wesley, 1999)。「あらゆる知識は、システムの中で単一かつ明確で権威ある表現を持たねばならない」の出典。 — [原典 ↗](https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/)
- **関連:** [デメテルの法則 (Law of Demeter)](#デメテルの法則-law-of-demeter) · [単一責任の原則 (Single Responsibility Principle)](#単一責任の原則-single-responsibility-principle)

### 制約理論 (Theory of Constraints)

`§ 61` · 性能

- **概念:** システムの処理量は、最も詰まっている一か所で決まる。
- **心得:** 改善はボトルネックに集める。ほかはそれを待っているだけだ
- **メカニズム:** 鎖には必ずいちばん弱い環が一つある。それ以外のどこを改善しても、その場所の効率は上がるが、全体のスループットは変わらない。むしろ悪化することが多い。速くなった上流工程が、本当のボトルネックの前に仕掛品をさらに積み上げるからだ。
- **対立概念:** **制約は移動する** — 一つを緩めれば別のものが制約になる。昨日のボトルネックに合わせて恒久的に最適化した工程は、新しい制約の前で立ち往生する。
- **判断の指針:** 制約を特定し、能力を買い足す前にまずそれを目一杯使い切り、他の全工程をそれに従わせる。そのあと測り直す。今の改善で、別の場所に新しいボトルネックができているからだ。
- **実例:** 2001年、ジョージア州オールバニの海兵隊整備センターは、月10台の需要に対して大型輸送車両 MK-48 を月5台しか整備できず、ほぼすべての工程がボトルネックだと思われていた。制約理論による分析では、物理的な能力は十分にあり、本当の制約は資源の状況に関係なく作業を投入するプッシュ型の計画方針だった。プル型の計画に切り替えると、MK-48 の修理リードタイムは平均167日から58日に縮んだ。 [記録 ↗](https://www.dbrmfg.co.nz/Critical%20Chain%20in%20Marine%20Corps%20Depot.pdf)
- **出典:** Eliyahu M. Goldratt & Jeff Cox『The Goal: A Process of Ongoing Improvement』(North River Press, 1984)。 — [原典 ↗](https://en.wikipedia.org/wiki/Theory_of_constraints)
- **関連:** [アムダールの法則 (Amdahl's Law)](#アムダールの法則-amdahls-law) · [リトルの法則 (Little's Law)](#リトルの法則-littles-law) · [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay) · [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula)

### オッカムの剃刀 (Occam's Razor)

`§ 62` · 認知

- **概念:** 検証されていない仮定が最も少ない説明が、たいてい正しい。
- **心得:** 仮定の少ない説明から確かめる
- **メカニズム:** インシデント対応で追い込まれると、人は面白い仮説に飛びつく。カーネルのバグ、壊れたディスク、攻撃者。だが、未検証の仮定がいちばん少なくて済む説明は、多くの場合「20分前に出たデプロイ」だ。
- **対立概念:** **ヒッカムの格言** — システムは独立した障害を同時にいくつも抱えることがある。症状に合ういちばん単純な説明が、そのまま真実とは限らない。
- **判断の指針:** 仮説を「未検証の仮定がいくつ必要か」で並べ、安く確かめられるものから検証する。「何が壊れたか」より先に「何が変わったか」を聞く。
- **出典:** オッカムのウィリアム (1287 年頃–1347) に帰される。「剃刀」の比喩も、定式 *entia non sunt multiplicanda praeter necessitatem* も、彼の倹約の原理に対する後世の注釈である。 — [原典 ↗](https://en.wikipedia.org/wiki/Occam%27s_razor)
- **関連:** [正常性バイアス (Normalcy Bias)](#正常性バイアス-normalcy-bias) · [ハンロンの剃刀 (Hanlon's Razor)](#ハンロンの剃刀-hanlons-razor)

### 単一責任の原則 (Single Responsibility Principle)

`§ 63` · 保守性

- **概念:** 二つの利用者グループに使われるモジュールには、両方から食い違う変更要求が届く。
- **心得:** コードは、変更を頼んでくる人の境目で分ける
- **メカニズム:** 一つのモジュールを二つの利用者グループが使っていると、それぞれの変更要求は別々のタイミングで届き、同じファイルの上でぶつかる。結合の問題は、実はモジュール間の呼び出しではなく、誰があなたにそのモジュールの修正を迫れるかにある。
- **対立概念:** **早すぎる分解** — 想像した責務で分割すると、メソッドが一つしかないクラスが散らばり、複雑さはすべてクラス同士のつなぎ込みに移るだけになる。
- **判断の指針:** 責務は、コードが何をするかではなく、誰が変更を求めてくるかで決める。同じモジュールに対して別々の人がそれぞれ修正を求められるなら、その線で分割し、それ以外では分けない。
- **出典:** Robert C. Martin『Agile Software Development: Principles, Patterns, and Practices』(2002)。『The Single Responsibility Principle』(The Clean Code Blog, 2014 年 5 月 8 日、本項のリンク先) で「モジュールはただ一人のアクターに対して責任を負う」と鋭くされ、『Clean Architecture』(2017) で再掲された。 — [原典 ↗](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html)
- **関連:** [DRY 原則 (DRY Principle)](#dry-原則-dry-principle) · [デメテルの法則 (Law of Demeter)](#デメテルの法則-law-of-demeter) · [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law)

### 驚き最小の原則 (Principle of Least Astonishment)

`§ 64` · ヒューマンインタフェース

- **概念:** 利用者を驚かせる挙動は、少し劣っても予想どおりの挙動より高くつく。
- **心得:** 迷ったら、利用者が予想するとおりに動かす
- **メカニズム:** 利用者は、これまで使ってきた似たものすべてから組み立てたモデルを持ってやって来る。筋は通っていても意外な挙動は、少し劣っていても予想どおりの挙動より高くつく。驚きのコストは、すべての利用者が毎回、いつまでも払い続けるからだ。
- **対立概念:** **驚きは相対的である** — 今日の期待だけに合わせて設計すると、悪い慣習がそのまま固定される。移行手順を用意したうえで、一度だけ大々的に全員を驚かせるのが正しいこともある。
- **判断の指針:** 2つの設計が拮抗したら、フラグ名、終了コード、並び順など、利用者がすでに知っている慣習に合うほうを選ぶ。意図した驚きは、告知するコストを払える場所でだけ使う。
- **実例:** 2020年8月11日、Citibank は Revlon の貸し手に利息だけを払うつもりで、元本約8億9400万ドルを含む約9億ドルを送金してしまった。同行の Flexcube というソフトでは、元本の支払いを止めるには FRONT、FUND、PRINCIPAL の三つの欄をすべて社内の振替口座に設定する必要があった。しかし支払いを作成し承認した3人とも、PRINCIPAL だけを設定すれば足りると思っていた。承認者は「元本は振替口座へ回る」と書いていた。 [記録 ↗](https://www.nysd.uscourts.gov/sites/default/files/2021-02/20cv6539%20Citibank%20Opinion.pdf)
- **出典:** 言語・インタフェース設計の古くからの言い伝え。Michael F. Cowlishaw『The Design of the REXX Language』(IBM Systems Journal, 1984) に明示的な記述がある。 — [原典 ↗](https://en.wikipedia.org/wiki/Principle_of_least_astonishment)
- **関連:** [ハイラムの法則 (Hyrum's Law)](#ハイラムの法則-hyrums-law) · [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) · [ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)](#ゼロワン無限の法則-zero-one-infinity-rule)

### セカンドシステム症候群 (Second-System Effect)

`§ 65` · システム

- **概念:** 最初の成功のあと、設計者は先送りしたアイデアを二作目に詰め込みがちだ。
- **心得:** 作り直しで持ち越すのは、願望リストではなく制約
- **メカニズム:** 最初のシステムは、足場がどれだけ固いか分からない人が慎重に作る。それが成功すると慎重さは自信に変わり、1回目に見送ったアイデアがまとめて書き直しに注ぎ込まれる。Brooks によれば、そうしてできるのは設計者が作るものの中でいちばん危険なシステムで、汎用にしすぎたうえに遅れる。
- **対立概念:** **行き止まりのアーキテクチャ** — 育てようのない最初のシステムもある。データモデル、プラットフォーム、セキュリティ境界が次の一歩を完全に塞いでいるなら、範囲を絞って意図的に作る2番目のシステムが正しい判断になる。
- **判断の指針:** 書き直すときは、やりたいことの一覧だけでなく制約も引き継ぐ。見送っていた機能は、実際に利用者の妨げになっていた少数まで削り、元のシステムを一つずつ置き換える。
- **出典:** Fred Brooks『人月の神話』(Addison-Wesley, 1975) 第 5 章。 — [原典 ↗](https://en.wikipedia.org/wiki/Second-system_effect)
- **関連:** [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law) · [ガルの法則 (Gall's Law)](#ガルの法則-galls-law) · [劣っている方が勝つ (Worse is Better)](#劣っている方が勝つ-worse-is-better) · [ストラングラーフィグ (Strangler Fig)](#ストラングラーフィグ-strangler-fig)

### ムーアの法則 (Moore's Law)

`§ 66` · 性能

- **概念:** 部品単価が最も安くなるチップのトランジスタ数は、約2年ごとに倍になる。
- **心得:** 来年のハードが設計を救ってくれると当てにしない
- **メカニズム:** ムーアの観察は物理ではなく経済の話だった。部品あたりのコストが最小になる集積度が、およそ2年で倍になるというものだ。これは半世紀にわたって成り立ち、「いずれハードウェアが何とかしてくれる」と見込んだあらゆる計画を暗黙のうちに支えてきた。だが2005年頃にデナードスケーリングが終わってから、シングルスレッド性能はこの曲線に乗らなくなった。
- **対立概念:** **ヴィルトの法則** — 得られた余力は貯めておかれずに使い切られる。しかもクロック速度は、トランジスタ数よりずっと早く頭打ちになった。
- **判断の指針:** 設計の問題をハードウェアが救ってくれる前提で予算を組まない。ワークロードがシングルスレッドでレイテンシ律速なら、来年のマシンでも解決しない。並列化するか、処理の量を減らすしかない。
- **出典:** Gordon E. Moore『Cramming More Components onto Integrated Circuits』(Electronics, 1965 年 4 月 19 日、IEEE Solid-State Circuits Society Newsletter 2006 年の再録が本項のリンク先) は毎年の倍増を予測した。2 年ごとへの修正は『Progress in Digital Integrated Electronics』(IEDM, 1975)。 — [原典 ↗](https://doi.org/10.1109/N-SSC.2006.4785860)
- **関連:** [ヴィルトの法則 (Wirth's Law)](#ヴィルトの法則-wirths-law) · [グスタフソンの法則 (Gustafson's Law)](#グスタフソンの法則-gustafsons-law) · [苦い教訓 (The Bitter Lesson)](#苦い教訓-the-bitter-lesson) · [輪廻の輪 (Wheel of Reincarnation)](#輪廻の輪-wheel-of-reincarnation)

### アマラの法則 (Amara's Law)

`§ 67` · 見積り

- **概念:** 新しい技術は、最初の数年は過大評価され、十年単位では過小評価される。
- **心得:** 二年先の熱狂は割り引き、十年先の変化は侮らない
- **メカニズム:** 新技術はデモで評価され、デモは技術を実際より良く見せる。そのうえ導入先には既存の設備があり、それが新技術を受け入れない。だから最初の2年は期待外れに終わる。その後、初期の予測を外させたのと同じ複利が10年かけて逆向きに働き、10年予測も外れる。今度は低すぎる方向にだ。
- **対立概念:** **そもそも来ないものもある** — 生存者バイアスのせいで、この法則は必然に見える。長く続かなかった技術は、あとから引き合いに出されないからだ。
- **判断の指針:** 新技術の2年予測は割り引き、10年予測は真剣に受け止める。ただし計画は、デモ版ではなく実際に出荷される版を前提に立てる。
- **出典:** Institute for the Future 会長 Roy Amara に帰される。1970 年代以降に流布した言葉。 — [原典 ↗](https://en.wikipedia.org/wiki/Roy_Amara)
- **関連:** [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) · [リンディ効果 (Lindy Effect)](#リンディ効果-lindy-effect) · [銀の弾丸はない (No Silver Bullet)](#銀の弾丸はない-no-silver-bullet)

### 苦い教訓 (The Bitter Lesson)

`§ 68` · システム

- **概念:** AIでは長い目で見ると、計算量とともに伸びる汎用手法が、人が作り込んだ知識に勝ってきた。
- **心得:** 予算が倍になったとき、勝手に良くなるほうに賭ける
- **メカニズム:** AI研究の70年を通じて勝ってきたのは、使える計算量に合わせてスケールする探索と学習で、その分野についての人間の知見を組み込んだ手法ではなかった。作り込んだ知識は短期的には役に立つが、長期的には天井になる。計算資源と違って、毎年安くなるわけではないからだ。
- **対立概念:** **計算資源はタダではない** — 予算が固定されていれば、使える手段が領域知識しかないことも多い。この教訓は分野がたどってきた流れを述べたもので、今四半期に何をすべきかを示すものではない。
- **判断の指針:** 知っていることを組み込むか、より多くのデータや計算から学ぶものを作るかで迷ったら、予算が倍になったときに手を加えなくても良くなるのはどちらかを考える。数年単位の取り組みなら、そちらに賭ける。
- **出典:** Richard S. Sutton『The Bitter Lesson』(2019 年 3 月 13 日)。 — [原典 ↗](https://web.archive.org/web/2024/http://www.incompleteideas.net/IncIdeas/BitterLesson.html)
- **関連:** [カーゴ・カルト・エンジニアリング (Cargo Cult Engineering)](#カーゴカルトエンジニアリング-cargo-cult-engineering) · [ムーアの法則 (Moore's Law)](#ムーアの法則-moores-law)

### メトカーフの法則 (Metcalfe's Law)

`§ 69` · システム

- **概念:** ノードが一つ増えるたびに既存の全ノードの価値が上がり、価値は規模より速く増える。
- **心得:** プロダクトではつながりを増やし、チームでは減らす
- **メカニズム:** n ノードのネットワークには n(n−1)/2 通りの接続がありうるので、価値は n² に比例すると言われた。指数には異論があり、実際のネットワークには n log n のほうがよく合う。それでも形は変わらない。新しいノードは既存の全ノードに価値を足す。だからネットワークは滑らかには育たず、ある時点で一気に傾く。
- **対立概念:** **同じ二次関数はコストでもある** — 接続は利用者どうしでは資産だが、同僚どうしでは負債になる。ブルックスの法則はメトカーフの法則の符号を反転させたものだ。
- **判断の指針:** 他の利用者から価値が生まれるプロダクトでは、初期の労力を機能ではなく、参加者にとってすでに役に立つ最小のネットワークづくりに注ぐ。チームでは逆に、接続を減らす。
- **実例:** 2015年、中国科学院の研究者たちは、ネットワークの価値に関する4つの法則を、Tencent と Facebook の実際の財務データと利用者数で検証した。価値は利用者数の2乗に比例するというメトカーフの法則が、両社のデータに、検証したほかの法則よりよく当てはまった。論文はコストも規模の2乗で増えていたと報告している。ただしこれは二つのソーシャル基盤での当てはめで、Briscoe、Odlyzko、Tilly による n log n の反論は今も残っている。 [記録 ↗](https://doi.org/10.1007/s11390-015-1518-1)
- **出典:** Robert Metcalfe に帰される (1980 年頃)。n log n による批判は Bob Briscoe, Andrew Odlyzko & Benjamin Tilly『Metcalfe's Law is Wrong』(IEEE Spectrum, 2006 年 7 月)。 — [原典 ↗](https://en.wikipedia.org/wiki/Metcalfe%27s_law)
- **関連:** [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) · [ブルックスの法則 (Brooks' Law)](#ブルックスの法則-brooks-law)

### リンゲルマン効果 (Ringelmann Effect)

`§ 70` · 組織

- **概念:** 集団が大きくなるほど、一人ひとりが出す力は減る。誰の成果か見えないと特にそうだ。
- **心得:** 誰が何をしたかを見えるようにし、担当を決める
- **メカニズム:** リンゲルマンは、綱を一人で引かせた場合とチームで引かせた場合の力を測った。人を増やすたびに、一人あたりの力は単独のときより小さくなった。一部は連携のロスで、一部は誰がどれだけやったか分からなくなったとたんに個人の努力が減ることによる。成果が合算され、誰がどの部分を出したか見えない場所なら、どこでも起きる。
- **対立概念:** **一人ずつの仕事を見えるようにする** — この効果は人の性質ではなく、仕事の測り方から生まれる。誰がどれだけやったかが見えるようにすれば、効果の大半は消える。
- **判断の指針:** 作業の流れごとに、名前の分かる担当者を一人と、目に見える成果物を決める。結果のどの部分を誰が出したか言えないなら、その集団は全員の力の合計より少ない成果しか出さないと見ておく。
- **実例:** 1979年、オハイオ州立大学の Latané、Williams、Harkins は、学生に一人で、または集団で、できるだけ大きな声を出させた。2人組では一人のときの能力の66%、6人組では36%しか出なかった。目隠しとヘッドホンをつけ、他の人も叫んでいると思い込ませただけの条件でも、声の強さは一人のときの82%（相手が1人）と74%（相手が5人）に落ちた。損失のおよそ半分は連携のずれではなく、努力の減少から来ていた。 [記録 ↗](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Dynamics/required_reading/4Latane_et_al_1979_Many_hands_make_light_the_work.pdf)
- **出典:** Maximilien Ringelmann『Recherches sur les moteurs animés: Travail de l'homme』(Annales de l'Institut National Agronomique, 1913)。 — [原典 ↗](https://en.wikipedia.org/wiki/Ringelmann_effect)
- **関連:** [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect) · [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number)

### シャーキーの原理 (Shirky Principle)

`§ 71` · インセンティブ

- **概念:** 組織は、自分たちが存在する理由である問題を残そうとする。
- **心得:** 解決役の組織には、「解けた」とは何かを問う
- **メカニズム:** ある問題を解くために作られた組織は、その問題が残り続けることで予算、人員、地位を得る。これが起きるのに、誰かが冷笑的である必要はない。チームを不要にする方向には、インセンティブが一度も向かないだけだ。時間が経つうちに、解決策はいつの間にか問題を残しておく理由に変わっていく。
- **対立概念:** **なくならない問題もある** — 長く続くチームをすべて自己保身だとみなすと、必要な保守をしているチームまでなくしてしまう。保守は、うまくいっているときほど目に見えない。
- **判断の指針:** 何かを直すために作ったチームやツールには、「直った」とはどういう状態か、いつそれを確かめるかを書き出しておく。自分たちが不要になる条件を説明できないプラットフォームチームは、自分たちの存続を目的にしている。
- **実例:** ProPublica は2019年10月、Intuit の社内文書をもとに、TurboTax を売るこの会社が20年にわたり米国の確定申告を無料で簡単にする提案に反対してきたと報じた。対象には政府が運営する無料の申告手段や、IRS が申告書を事前に記入しておく方式も含まれる。2007年の取締役会資料には「10年間、IRS の税務ソフトや ReturnFree Tax System を作る提案が出てきたが、すべて止めた」とある。ProPublica の見立てでは、面倒な手続きの手助けを売る会社が、その手続きを面倒なままにしようとしていた。 [記録 ↗](https://www.propublica.org/article/inside-turbotax-20-year-fight-to-stop-americans-from-filing-their-taxes-for-free)
- **出典:** Clay Shirky の言。Kevin Kelly『The Shirky Principle』(The Technium, 2010) で命名・引用された。 — [原典 ↗](https://kk.org/thetechnium/the-shirky-prin/)
- **関連:** [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [ピーターの法則 (Peter Principle)](#ピーターの法則-peter-principle)

### エラーバジェット (Error Budget)

`§ 72` · 運用

- **概念:** 100% 未満の SLO は許容できる失敗の量を決める。その量は使ってよい予算だ。
- **心得:** 許された失敗は出荷に使い、尽きたら止める
- **メカニズム:** プロダクト開発は速度で、運用は信頼性で評価される。だからリリースのたびに交渉になり、声の大きい側が勝つ。ある水準を超えると利用者は違いに気づかない（信頼性 99% のスマートフォンを使う人には 99.99% と 99.999% の差は分からない）のに、最後のわずかな差にいちばんコストがかかり、いちばん変更を止める。目標を明示すれば、目標と完璧の差が予算になる。30日で 99.9% なら失敗に使えるのは約43分で、残りがいくらかを両者が同じ数字で見られる。
- **対立概念:** **逸脱の常態化** — 失敗を許す枠があると、チームは失敗をいつものことだと覚える。本来なら騒ぎになるはずの障害も予算から差し引かれるだけで、調べられずに終わる。
- **判断の指針:** SLO と、予算を使い切ったときの方針は、障害の最中ではなく事前に合意しておく。予算が残っていればリリースし、使い切ったら機能リリースを止め、回復するまで信頼性に時間を使う。データ消失とセキュリティは、そもそも予算の外に置く。
- **実例:** Evernote は Google Cloud へ移ったあと、一部のサービスに暦月ごとの稼働率99.95%という最初の SLO を置き、メンテナンス時間も停止として数えた。SLO とエラーバジェットを使って開発の手をどこに割くか決め、Google と月に一度その実績を見直したという。2017年に複雑なバグを追っていたときは、SLO の計算で顧客への影響を数字にし、週のリリース枠を5回から2回に減らした。 [記録 ↗](https://sre.google/workbook/slo-engineering-case-studies/)
- **出典:** Marc Alvidrez「Embracing Risk」(「Motivation for Error Budgets」節は Mark Roth)、Beyer, Jones, Petoff & Murphy 編『Site Reliability Engineering』(O'Reilly, 2016) 第 3 章。エラーバジェットの定義と「100% がふさわしい信頼性目標であることはおそらくない」という主張の出典。 — [原典 ↗](https://sre.google/sre-book/embracing-risk/)
- **関連:** [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [スケールの裾野 (The Tail at Scale)](#スケールの裾野-the-tail-at-scale) · [トイル (Toil)](#トイル-toil) · [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line)

### トイル (Toil)

`§ 73` · 運用

- **概念:** 手作業の繰り返し運用はサービスと一緒に増え、放っておけば開発の時間を食い尽くす。
- **心得:** 繰り返す手作業は、務めではなく欠陥として扱う
- **メカニズム:** トイルとは、手作業で、繰り返し発生し、自動化でき、割り込みでやって来て、片づけてもシステムが良くならず、トラフィックや利用者数に比例して増える作業だ。一件ずつは小さく急ぎなので、その場では必ずプロジェクト作業より優先される。サービスとともに増えるのに開発の時間は増えないので、押し返さないチームは、最後にはトイルしかしなくなる。
- **対立概念:** **自動化の皮肉** — 作業を自動化すると、自動化がうまく動かなくなったときに人が対処するための慣れが失われる。作って動かし続けるコストが、置き換えたトイルより高くつく自動化もある。
- **判断の指針:** 一人ひとりの時間のうちトイルが占める割合を測り、上限を決める（Google は 50%）。同じ作業が三度目に来たら（本書ではなく経験則）開発タスクとして起票する。利用者数に比例して増える作業は、雑用ではなく欠陥として扱う。
- **実例:** Google のデータセンターネットワークでは、Saturn と Jupiter のスイッチで故障したラインカードを一枚ずつ手で処理していた。トラフィックを移せるか確かめ、スイッチを切り離し、カードを再起動か交換して、元に戻す。Jupiter はそれまでのどのファブリックより6倍以上大きく、修理の件数も同じように増えた。チームは手順を自動化し（1回目は再起動と再インストール、2回目で交換）、エンジニアを別の仕事に回せるようにした。自動化の前にメモリエラーの分析へ3年近く（2012年から2015年）かけたのは不要だったとも結論づけている。 [記録 ↗](https://sre.google/workbook/eliminating-toil/)
- **出典:** Vivek Rau「Eliminating Toil」、Beyer, Jones, Petoff & Murphy 編『Site Reliability Engineering』(O'Reilly, 2016) 第 5 章。トイルの定義と 50% 上限の出典。 — [原典 ↗](https://sre.google/sre-book/eliminating-toil/)
- **関連:** [自動化の皮肉 (Ironies of Automation)](#自動化の皮肉-ironies-of-automation) · [エラーバジェット (Error Budget)](#エラーバジェット-error-budget) · [作った者が運用する (You Build It, You Run It)](#作った者が運用する-you-build-it-you-run-it) · [チャーンルール (Churn Rule)](#チャーンルール-churn-rule)

### 非難なきポストモーテム (Blameless Postmortem)

`§ 74` · 運用

- **概念:** 障害のいちばん近くにいた人を罰すると、人は自分のしたことを隠すようになる。
- **心得:** 直すのは人ではなく、間違えやすくしていた仕組み
- **メカニズム:** 障害の現場にいた人だけが、何を見て、何を信じ、なぜその操作がその時点で妥当に思えたかを正確に語れる。語ることで不利益を被るなら、その人は話を短くする。すると組織は、ミスを起こしやすくしていた条件を直すための情報を失う。同じ誤りが、別の人の名前で繰り返される。非難しないことは、何をしても責任を問わないことではない。公正な文化は、悪い仕組みの中での正直なミスと、リスクを承知で無視したこととを区別する。
- **対立概念:** **責任の拡散** — 誰も責任を負わないと、対策項目に持ち主がいなくなり、いつの間にか立ち消える。だから責めないことと引き換えに、修正の担当者だけは名指しするチームもある。
- **判断の指針:** ポストモーテムは、各人が何を見て、なぜその操作がその時点で妥当だったかを時系列で書き、人ではなく仕組みの変更で締めくくる。変更ごとに担当者を一人決め、期日を付ける。根本原因に「ヒューマンエラー」と書くのは禁止し、何がその誤りを起こしやすくしていたかを問う。
- **出典:** John Allspaw『Blameless PostMortems and a Just Culture』(Code as Craft, Etsy, 2012)。実践としては Lunney & Lueder「Postmortem Culture」『Site Reliability Engineering』(O'Reilly, 2016) 第 15 章にまとめられている。 — [原典 ↗](https://www.etsy.com/codeascraft/blameless-postmortems)
- **関連:** [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) · [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [ハンロンの剃刀 (Hanlon's Razor)](#ハンロンの剃刀-hanlons-razor) · [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](#善意ではなく仕組み-mechanisms-not-good-intentions) · [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys) · [ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))](#ブレイントラスト-権限を持たない助言-braintrust-notes-without-authority) · [プレモーテム (Pre-Mortem)](#プレモーテム-pre-mortem) · [心理的安全性 (Psychological Safety)](#心理的安全性-psychological-safety)

### ワーキング・バックワーズ (Working Backwards)

`§ 75` · 意思決定

- **概念:** 解決策から始めると、誰も必要としないものを作ることが多い。発表文から始めれば早く気づける。
- **心得:** 顧客が何を得るか言えないうちは、作り始めない
- **メカニズム:** エンジニアは作れるものから考え始め、顧客は後から探しがちだ。コードを書く前にプレスリリースを書くと、誰が顧客で、どんな問題を抱え、既存の手段がなぜ駄目なのかを、顧客自身の言葉で書かざるを得なくなる。その一枚が書きにくいなら、製品の輪郭がぼやけている。紙一枚を書き直すほうが、製品を作り直すよりずっと安い。
- **対立概念:** **作って学ぶ** — 顧客が紙の上では判断できないもの（新しいプラットフォーム、基盤の変更、前例のないもの）では、磨いたプレスリリースより安い試作品のほうが多くを教えてくれる。
- **判断の指針:** プロジェクトを始める前に、顧客向けのプレスリリース一枚と FAQ を書き、チームでレビューする。最初の段落で顧客とその問題を言えないなら、作り始めない。
- **出典:** Werner Vogels『Working Backwards』(All Things Distributed, 2006)。Amazon の CTO がプレスリリースから書き始める手順を説明したもの。「プレスリリースが書きにくいなら、その製品はたぶんひどい」は Ian McAllister の Quora の回答「What is Amazon's approach to product development and product management?」から。PR/FAQ の全体像は Colin Bryar & Bill Carr『Working Backwards』(St. Martin's Press, 2021)。 — [原典 ↗](https://www.allthingsdistributed.com/2006/11/working_backwards.html)
- **関連:** [XY問題 (XY Problem)](#xy問題-xy-problem) · [YAGNI (YAGNI)](#yagni-yagni) · [スライドではなく文章で (Narratives, Not Slides)](#スライドではなく文章で-narratives-not-slides) · [プレモーテム (Pre-Mortem)](#プレモーテム-pre-mortem) · [厄介な問題 (Wicked Problems)](#厄介な問題-wicked-problems) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail)

### 反対してもコミットする (Disagree and Commit)

`§ 76` · 意思決定

- **概念:** 全員の同意を待つより、決めて実行し、誤りなら軌道修正するほうが速いことが多い。
- **心得:** 反対は一度きっちり言い、戻せない決定以外は乗る
- **メカニズム:** 合意を求める集団では、決定はいちばんしつこい懐疑派の速さでしか進まない。しかも議論も終盤になると、正解はどのみち分からないことが多い。議論に負けた反対者が、決まった方針を中途半端にしか実行しないこともあり、そうなるとどちらが正しかったにせよ結果は悪くなる。「同意するか」と「コミットするか」を分ければ、反対は言い尽くしたうえで、実行には全力を注げる。
- **対立概念:** **集団浅慮** — コミットを重んじる文化では、人は早いうちに反対するのをやめるようになる。黙って従う人が増えると、誤りに気づけたはずの異論が表に出てこない。
- **判断の指針:** 反対意見は一度だけ、理由を添えて全部言う。そのうえで「反対だがコミットする」と言い、自分の案だったつもりで実行する。立場が上の人も同じようにする。チームに自分を説得させるのではなく、チームの判断を後押しする。ただし取り返しのつかない決定や、安全・倫理上のリスクがある決定では、黙ってコミットせずエスカレーションする。
- **出典:** Jeff Bezos『2016 年 株主への手紙』(Amazon.com, Inc., 2017 年)。"use the phrase 'disagree and commit'" と Amazon Studios の例。語句自体は Amazon 以前からある。Karen Southwick『High Noon』(1999) は Sun Microsystems の Scott McNealy がこの語を使っていたと記している。Andy Grove の伝記を書いた Richard Tedlow は、Grove 時代の Intel の文化の一部として "constructive confrontation" と並べて "disagree and then commit" を挙げている (「Andy Grove: A Biographer's Tale」『HBS Working Knowledge』2006)。Netflix のカルチャーメモ (jobs.netflix.com の現行版) も "disagree then commit" という同じ決まりを "informed captain" のモデルの中で使う。重要な決定はそれぞれ名指しされた一人が、"farming for dissent" (異論を集めること) を経て下す。 — [原典 ↗](https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders)
- **関連:** [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [パーキンソンの凡俗法則 (Law of Triviality)](#パーキンソンの凡俗法則-law-of-triviality) · [信頼度で重みづけする意思決定 (Believability-Weighted Decisions)](#信頼度で重みづけする意思決定-believability-weighted-decisions) · [統制ではなく文脈を (Context, Not Control)](#統制ではなく文脈を-context-not-control) · [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment)

### 作った者が運用する (You Build It, You Run It)

`§ 77` · 運用

- **概念:** サービスを作るチームが運用も担えば、運用上の弱点のコストは、それを直せる人のところに落ちる。
- **心得:** 直せる人が、起こされる人であるべきだ
- **メカニズム:** ソフトウェアを壁の向こうの運用チームに投げ渡すと、呼び出しを受けて怒った顧客に向き合う人と、コードを変えられる人が別々になる。だから修正は遅れるか、回避策で終わる。自分のサービスで呼び出される開発者は、どの手抜きが痛いかを身をもって知り、夜中に起こされるのが自分なので障害を前提に設計する。運用していれば顧客とも日々接するので、苦情から変更までの距離も縮まる。ただしこの動機づけが働くのは、オーナーシップに実態があるときだけだ。呼び出しの原因になったものを、チーム自身が変えられなければならない。
- **対立概念:** **開発者の認知負荷** — 開発から運用までを丸ごと持つと、開発者一人が知るべきことと毎週抱える優先事項が増える。共通の道具とオンコールのローテーションがなければ燃え尽きに行き着く。このモデルを採る Netflix も、幅より深さを求める人には、そうした役割を見つける手助けをするとしている。
- **判断の指針:** サービスをリリースしたチームを、そのサービスのオンコールに就ける。呼び出しの原因を直す権限とデプロイ権限も渡す。デプロイ、可観測性、アラートの共通基盤（舗装された道）とオンコールのローテーションを用意し、一人が全部を抱えないようにする。呼び出される対象を自分で変えられないチームには適用しない。それでは所有を渡したことにならず、呼び出しを押しつけるだけだ。
- **出典:** Jim Gray「A Conversation with Werner Vogels」『ACM Queue』4(4) (2006)。Amazon の CTO が、各サービスチームが作ったものを自分で運用する理由を語ったインタビューで、"You build it, you run it." の出典。トレードオフは Philip Fisher-Ogden, Greg Burrell & Dianne Marsh『Full Cycle Developers at Netflix — Operate What You Build』(Netflix Technology Blog, 2018) から。 — [原典 ↗](https://queue.acm.org/detail.cfm?id=1142065)
- **関連:** [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law) · [トイル (Toil)](#トイル-toil) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](#善意ではなく仕組み-mechanisms-not-good-intentions) · [ドッグフーディング (Dogfooding)](#ドッグフーディング-dogfooding)

### 静的安定性 (Static Stability)

`§ 78` · 分散システム

- **概念:** 障害を乗り切るのに新しい動作が必要なシステムは、状況がいちばん悪いときにその動作が成功することに頼っている。
- **心得:** 障害の最中に何かをしないと助からない作りにしない
- **メカニズム:** 障害からの復旧には、普段はしない操作がつきものだ。代わりのインスタンスを起動する、コントロールプレーンを呼ぶ、経路を切り替える、などだ。コントロールプレーンはデータプレーンより可動部が多く、そのぶん劣化しやすい。つまり復旧は、いちばん必要なときに、システムの弱いほうに頼ることになる。静的に安定した設計では、依存先が劣化しても動き続ける。必要な容量と状態が前もってそろっているからだ。Amazon はステートレスなサービスを3つのアベイラビリティーゾーンで50%の余剰を持たせて動かしており、1つを失っても残りの2つが何も起動せずに負荷を引き受けられる。
- **対立概念:** **遊休容量のコスト** — まれにしか起きない障害のための容量にも、毎日お金がかかる。復旧が遅くても許される場所では、需要に合わせて伸縮させるほうが安い。リージョン単位ではなくゾーン単位でサービスを作ると複雑さが増すことは、出典自身も認めている。
- **判断の指針:** ゾーンや依存先を一つ失ったとき、サービスが復旧のために何をしなければならないかを書き出す。コントロールプレーンを呼ぶ手順や何かを起動する手順ごとに、代わりに前もって用意しておけないかを判断する。たとえば全ゾーンに予備の容量を置く、最後に正常だった設定を手元にキャッシュする、コントロールプレーンが落ちても配信を続ける、といった形だ。これは失敗が許されない経路に限り、それ以外は需要に応じて伸縮させる。
- **実例:** 2021年12月7日、AWS の us-east-1 で内部ネットワークの障害が起き、インスタンスを起動したり一覧したりする EC2 の API が数時間使えなくなった。新規起動が戻ったのは太平洋標準時の14時40分だった。AWS のまとめには「稼働中の EC2 インスタンスはこの事象の影響を受けなかった」とある。データプレーンは止まったコントロールプレーンを必要としないので、すでに動いていたものは動き続け、回復に新しい容量の起動を必要とするものだけが止まった。 [記録 ↗](https://aws.amazon.com/message/12721/)
- **出典:** Becky Weiss & Mike Furr『Static stability using Availability Zones』(Amazon Builders' Library, 2019)。"In a statically stable design, the overall system keeps working even when a dependency becomes impaired" という定義、EC2 のコントロールプレーンとデータプレーンの区別、3 ゾーンでの 50% の余剰の出典。 — [原典 ↗](https://builder.aws.com/content/3K9SiqiJ369TGkkGzqPM95BuYWI/static-stability-using-availability-zones)
- **関連:** [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) · [一定の作業量 (Constant Work)](#一定の作業量-constant-work) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)

### フォールバックを避ける (Avoid Fallback)

`§ 79` · 分散システム

- **概念:** フォールバック経路は何かがすでに失敗したあとでしか動かない。だから、システムでいちばん試されていないコードが最悪の条件で動く。
- **心得:** 壊れたときにしか動かないコードを信用しない
- **メカニズム:** フォールバックのコードは平常時には使われないので、そのバグも、容量の限界も、データが古くなっていることも、必要になるまで誰も気づかない。そのコードが、障害の最中、つまり負荷がいつもと違い、ほかの部分も劣化しているときに動き出し、すでに挙動のおかしいシステムに新しい動作モードを一つ加える。キャッシュを迂回してデータベースへ直接向かうフォールバックや、予備のサービスに切り替えるフォールバックは、その負荷を想定していない場所に負荷を移し、部分的な障害を広げることがある。2001年頃の Amazon.com の障害はそうして始まった。Amazon は、その労力はたいてい主経路の可用性を上げるほうに使ったほうがよいと結論づけている。
- **対立概念:** **グレースフル・デグラデーション** — 縮退した経路が普段から動いているなら、エラーを返すより縮退した答えを返すほうがよい。おすすめ欄が、普段から出している固定リストに切り替える場合などだ。危ないのは縮退そのものではなく、普段一度も動かない経路のほうだ。
- **判断の指針:** フォールバックを足す前に、同じ労力で主経路の可用性を上げられないかを考える。リクエストのたびに取りに行く代わりに呼び出し側へ前もってデータをプッシュしておく、冗長化する、といった方法がある。フォールバックを残すなら、障害時だけでなく本番で常に動かし、その出力を主経路と同等に正当なデータ源として扱う。誰も動かしたことのないフォールバック経路は消す。
- **実例:** 2023年11月2日、Cloudflare のポートランドの主要データセンターで電源が落ち、コントロールプレーンと分析機能が止まった。Cloudflare は欧州の災害復旧サイトに切り替えたが、この退避がその規模で試されたことはなかった。「PDX-04 の施設全体を落とす試験はしたことがなかった」うえ、一部の新しい製品には試験済みの復旧手順がなく、ログ処理は復旧サイトでそもそも動かず、立ち上がったサービスにはクライアントの再試行が殺到した。完全な復旧は11月4日までかかった。 [記録 ↗](https://blog.cloudflare.com/post-mortem-on-cloudflare-control-plane-and-analytics-outage/)
- **出典:** Jacob Gabrielson『Avoiding fallback in distributed systems』(Amazon Builders' Library, 2019)。キャッシュが一斉に落ちてすべての Web サーバがデータベースへ直接問い合わせた、2001 年頃の Amazon.com の障害と、"At Amazon, we avoid fallback in our systems because it's difficult to prove and its effectiveness is hard to test." の出典。 — [原典 ↗](https://builder.aws.com/content/3EuS9Sakq7L3VLQIF3qzfMfke1Y/avoiding-fallback-in-distributed-systems)
- **関連:** [静的安定性 (Static Stability)](#静的安定性-static-stability) · [一定の作業量 (Constant Work)](#一定の作業量-constant-work) · [自動化の皮肉 (Ironies of Automation)](#自動化の皮肉-ironies-of-automation) · [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)

### 一定の作業量 (Constant Work)

`§ 80` · 分散システム

- **概念:** 変更や障害の数に応じて仕事が増えるシステムは、余力がいちばん少ないときにいちばん多くの仕事をする。
- **心得:** 制御系では、変化の有無に関係なく同じ量の仕事をさせる
- **メカニズム:** 多くのシステムは、状況が悪くなるほど仕事が増える。再試行が増え、伝播すべき変更が増え、処理すべきヘルス状態の遷移が増える。その追加の仕事は余力がいちばん少ないときにやって来て、それを処理するのは、ふだんいちばん実行されないコードだ。一定の作業量で動く設計は、状況にかかわらず同じだけ仕事をする。Route 53 ではヘルスチェックの集約役が、全ステータスを収めた固定長の表を数秒ごとに DNS サーバーへ送り、Network Load Balancer のノードは何も変わっていなくても数秒ごとに S3 から設定全体を読み込み直す。障害が一斉に起きても仕事は増えないので、本番で初めて出会う過負荷モードがない。
- **対立概念:** **伸縮性** — 毎回すべての仕事をすれば、ほとんど何も変わっていないときには資源の無駄になる。設定やヘルス状態の伝播ならコストは無視できるが、Web サーバー群では、ピーク容量を一日中動かすより、負荷に合わせて伸縮させて節約するほうがたいてい得になる。
- **判断の指針:** 設定やヘルス状態を伝える制御ループでは、変更のたびに差分を送るのではなく、決まった間隔で状態全体を送る。ペイロードの大きさは平均ではなく最大に合わせる。仕事の量を、変わったものの数に左右させない。この方式は仕事が小さい場所で使い、リクエストを処理する容量は負荷に応じて伸縮させ、過負荷時の振る舞いを明示的に設計する。
- **出典:** Colm MacCárthaigh『Reliability, constant work, and a good cup of coffee』(Amazon Builders' Library, 2021)。コーヒーアーン (大型の給茶器) のたとえ、Route 53 のヘルスチェックと Network Load Balancer の設定配布の例、物理的な一定作業は "usually come at the cost of waste" と認めている箇所の出典。 — [原典 ↗](https://builder.aws.com/content/3F05oqNtNUWxHJ5r6L6I2HrH4rI/reliability-constant-work-and-a-good-cup-of-coffee)
- **関連:** [静的安定性 (Static Stability)](#静的安定性-static-stability) · [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) · [ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)](#ゼロワン無限の法則-zero-one-infinity-rule) · [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)

### 善意ではなく仕組み (Mechanisms, Not Good Intentions)

`§ 81` · 組織

- **概念:** 失敗のあとで「もっと気をつけろ」と求めても、ほとんど何も変わらない。失敗した人は、もともと気をつけていたからだ。
- **心得:** 「気をつける」を、誰も覚えていなくても効く仕組みに置き換える
- **メカニズム:** ミスの多くは、善意があってルールも知っている人が起こす。だから言い聞かせ直しても、その人に足りなかったものは何も増えない。注意力には限りがあり、時間とともに薄れる。誰かが覚えていることに頼る対策もしばしば薄れ、同じ誤りがまた起きる。行動を変えるのは仕組みだ。ここでいう仕組みは、道具、その道具が実際に使われていること（採用）、機能しているかを確かめる点検（検査）の三つがそろったものを指す。誰も読まないチェックリストは仕組みではないが、マージを止めるゲートは仕組みだ。
- **対立概念:** **代理指標に抗う** — 仕組みは、それ自体が目的として固まることがある。プロセスに従ったかどうかで評価されるようになると、人は悪い結果を「プロセスどおりにやった」と弁護し、そのプロセスがまだ結果の役に立っているかを誰も問わなくなる。
- **判断の指針:** ポストモーテムの対策項目が「注意する」「チームに周知する」「ダブルチェックする」なら、誰も覚えていなくても働く変更に置き換える。CI のチェック、安全な既定値、飛ばせない入力欄などだ。それぞれに担当者と、使われているか、効果があったかを点検する期日を付ける。もう結果を変えていない仕組みは廃止する。
- **実例:** 2019年7月2日、Cloudflare の WAF ルールに入っていた正規表現ひとつが破滅的なバックトラックを起こし、世界中の HTTP 処理用の CPU を使い切って、27分間トラフィックを止めた。Cloudflare は「もっと安全な正規表現を書こう」と呼びかけるかわりに、仕組みで直した。実行時間が保証される re2 か Rust の正規表現エンジンへの切り替え、全ルールの性能測定をテストに組み込むこと、外されていた CPU 使用量の保護を戻すこと、ルールの段階的なリリースの義務化である。 [記録 ↗](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)
- **出典:** Amazon 社内の言い回しで、Bezos の公表文書が出典ではない。Gregor Hohpe『Strategy Is a Winding Road. Mechanisms Keep You on Track.』(AWS Enterprise Strategy blog, 2021) が "At Amazon we have a common saying: 'Good intentions don't work—mechanisms do'" と記録し、仕組みを道具・採用・点検からなるものと定義している。Jeff Bezos の言葉とする説は二次資料による。対抗する力は Jeff Bezos『2016 年 株主への手紙』(Amazon.com, Inc., 2017 年) の "The process is not the thing." から。 — [原典 ↗](https://aws.amazon.com/blogs/enterprise-strategy/strategy-is-a-winding-road-mechanisms-keep-you-on-track/)
- **関連:** [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) · [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [作った者が運用する (You Build It, You Run It)](#作った者が運用する-you-build-it-you-run-it) · [統制ではなく文脈を (Context, Not Control)](#統制ではなく文脈を-context-not-control) · [共有地の悲劇 (Tragedy of the Commons)](#共有地の悲劇-tragedy-of-the-commons)

### アンドン（ラインを止める） (Andon (Stop the Line))

`§ 82` · 運用

- **概念:** 異常に気づいた人が誰でもラインを止められれば、欠陥は下流へ流れない。下流で見つかれば、見つけるのも直すのも高くつく。
- **心得:** 誰でもラインを止められるようにし、止めた人を咎めない
- **メカニズム:** 欠陥は、作られたその場で捕まえれば原因は一つで、直し方も明らかだ。三工程先で見つかった同じ欠陥は、その上に積まれた作業の下に埋もれ、事情を説明できた人はもう別の仕事をしている。ラインを動かし続けろという圧力があると、作業者は自分が見たものを軽く見積もり、下流の誰かが気づくだろうと考える。トヨタの自働化は、この判断を工程の中に移した。最初は糸が切れると自動で止まる織機で、のちには、どの作業者でも引けばラインが止まってアンドンが点灯する紐になった。止めること自体が目的なのではない。証拠が新しいうちに、異常を調べざるを得なくすることが目的だ。
- **対立概念:** **スループットの圧力** — 止めるたびに生産量は落ちる。スループットで評価されるチームでは、紐を引くことは誰かが理由を説明しなければならないコストになる。頻繁に、あるいは誤って止まる紐があると、人はそれを避けて通るようになる。
- **判断の指針:** main ブランチのビルドが赤い、カナリアが失敗した、SLO を割った、といったときには、全員のマージやデプロイが止まるようにする。その紐は誰でも許可なく引けるようにする。誤発火がめったに起きない程度に条件を絞る。誰も調べない停止は、引いた人ではなく対応する側の欠陥として扱う。
- **実例:** カリフォルニア州フリーモントにあった GM の旧工場（1982年閉鎖）では、ラインは決して止めてはならないというのが決まりで、止めたらクビになったと語る労働者もいた。GM とトヨタがここを NUMMI として再開すると、作業者にアンドンのひもが与えられた。引くとチームリーダーが駆けつけ、その場で直せないときだけラインが止まる。NUMMI の不良率は最初から米国でも最良の水準になり、1984年12月の最初の1台から数か月でほぼ完璧な品質評価を得た。 [記録 ↗](https://www.thisamericanlife.org/403/transcript)
- **出典:** トヨタ自動車『トヨタ生産方式』(global.toyota の公式ページ)。自働化、アンドン (異常表示盤)、どの作業者も引ける停止紐の出典。その源流を、緯糸切断自動停止装置を備えた豊田式汽力織機 (1896 年開発) に求めている。同ページは大野耐一 (1912–1990) がこの方式と、ジャスト・イン・タイムの枠組みを確立したとしている。 — [原典 ↗](https://global.toyota/en/company/vision-and-philosophy/production-system/)
- **関連:** [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [エラーバジェット (Error Budget)](#エラーバジェット-error-budget) · [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys) · [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) · [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule) · [マム効果 (Mum Effect)](#マム効果-mum-effect)

### なぜなぜ分析 (Five Whys)

`§ 83` · 運用

- **概念:** 「なぜ失敗したか」への最初の答えはたいてい症状だ。症状だけを直しても原因は残り、また同じ失敗が起きる。
- **心得:** 変えられるものに届くまで、なぜを問い続ける
- **メカニズム:** 調査は、誰かが防げたはずだと言える最初の原因で止まりがちだ。そこで止めればチケットを閉じられ、対策も一つ書けるからだ。その原因はたいてい時間的にいちばん近いもの（誤った設定の投入、ディスクの枯渇）で、直してもこの一件が消えるだけで、それを生んだものには手が付かない。答えが出るたびにもう一度「なぜ」と問えば、連鎖をさかのぼって、直せば同じ種類の失敗をまとめて防げる条件（欠けていたチェック、持ち主のいないプロセス）に行き着く。五回は目安で、その深さまで掘らなければならないわけではない。
- **対立概念:** **スイスチーズモデル** — なぜを一本の鎖でたどると、複数の経路があった事故から一本だけを選ぶことになる。各段で分析者が何を選ぶかによって、出てくる根本原因が変わる。複雑なシステムでは、単一の根本原因がそもそも存在しないことも多い。
- **判断の指針:** ポストモーテムでは、答えが出るたびに「なぜ」を問い、チームが変えられて、しかも変えていれば連鎖を断てたはずのものに行き着くまで続ける。その変更には担当者を付ける。一つの答えに原因が複数あるなら枝分かれさせ、人のところで止めない。「エンジニアがミスをした」は、なぜそのミスが起こしやすかったのかを問う合図だ。
- **出典:** 大野耐一『トヨタ生産方式：脱規模の経営をめざして』(ダイヤモンド社, 1978 年)。英訳『Toyota Production System: Beyond Large-Scale Production』(Productivity Press, 1988) 第 2 章「Evolution of the Toyota Production System」の節「Repeating Why Five Times」。トヨタの問題解決の基本としての「なぜを五回繰り返す」の出典。 — [原典 ↗](https://www.routledge.com/Toyota-Production-System-Beyond-Large-Scale-Production/Ohno/p/book/9780915299140)
- **関連:** [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) · [通常事故理論 (Normal Accident Theory)](#通常事故理論-normal-accident-theory) · [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) · [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line) · [XY問題 (XY Problem)](#xy問題-xy-problem) · [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see)

### カオスエンジニアリング (Chaos Engineering)

`§ 84` · 運用

- **概念:** 一度も試されていない耐障害性は仮説にすぎない。予定を組もうと組むまいと、本番がいずれそれを試す。
- **心得:** 本番に壊される前に、自分で壊して確かめる
- **メカニズム:** フェイルオーバー、リトライ、冗長構成は、何かが壊れたときにしか動かない。だから障害と障害の間に劣化していく。設定がずれる、依存が増える、タイムアウトが変わる。そうした変化に、本物の障害が来るまで誰も気づかない。ステージングでは本番のトラフィックもデータも結合も再現できないので、そこでの試験から分かる、人が実際に使うシステムのことは期待するより少ない。定常状態についての仮説を立て、本番で意図的に障害を注入すれば、弱点は深夜3時ではなく、エンジニアが見ている平日の午後に表に出る。Netflix は AWS への移行初期に、インスタンスを無作為に落とす Chaos Monkey を作り、どのサービスにもインスタンスを一台失っても動き続けることを求めた。
- **対立概念:** **まず害をなさない** — 実際の顧客が頼っているシステムをわざと劣化させれば、その顧客の信頼を削ることになる。同じ知見の多くは、障害注入テスト、ゲームデイ、設計レビューでもっと安く得られる。もろいと分かっているシステムで実験しても分かっていたことを確かめるだけなので、まず直す。
- **判断の指針:** 依存先を一つ選び、それが落ちている間の定常状態がどうあるべきかを書き出す。そのうえで業務時間中に、中止スイッチと見張り役を用意して、本番でその依存先を取り除く。トラフィックのごく一部から始め、システムが持ちこたえてから範囲を広げる。落ちると見込んでいるサービスでは実験しない。
- **実例:** 2014年9月末、AWS は Xen の脆弱性を塞ぐため、EC2 のおよそ1割を急に再起動した。Netflix の本番 Cassandra ノード2,700台超のうち218台が再起動され、22台は戻らなかったが、その週末のダウンタイムはゼロだったと Netflix は報告した。チームはその1年前から Cassandra に Chaos Monkey を走らせていたことを理由に挙げた。それで故障ノードを見つけて置き換える自動化を作らざるをえなかったのだ。 [記録 ↗](https://www.infoq.com/news/2014/10/netflix-cassandra)
- **出典:** 『Principles of Chaos Engineering』(principlesofchaos.org, 2019 年 3 月最終更新)。定義、定常状態の仮説、本番での実験、影響範囲の最小化の出典。Netflix Technology Blog『5 Lessons We've Learned Using AWS』(2010) は Chaos Monkey を初めて紹介した記事。 — [原典 ↗](https://principlesofchaos.org/)
- **関連:** [マーフィーの法則 (Murphy's Law)](#マーフィーの法則-murphys-law) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing) · [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) · [殺虫剤のパラドックス (Pesticide Paradox)](#殺虫剤のパラドックス-pesticide-paradox) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) · [変更の初期故障 (Infant Mortality of Change)](#変更の初期故障-infant-mortality-of-change)

### 統制ではなく文脈を (Context, Not Control)

`§ 85` · 組織

- **概念:** 組織が大きくなるほど、ルールと承認は共有された理解ほどにはスケールしにくい。手順を渡された人より目標の背景を渡された人のほうが現場でよい判断をする、というのが Netflix の主張だ。
- **心得:** ルールを書く前に、足りなかった文脈を渡す
- **メカニズム:** ルールは、書いた人が予見できた場面についての判断を固めたものだ。だから予見できなかった場面には合わない。承認を一段挟むたびに、判断は申請者より細部を知らない人に回される。会社が大きくなると、障害のたびにルールが一つ増え、誰かが減らすより速く積み上がる。やがて人は結果を考えずに手順に従うだけになる。管理者が「なぜ」（目標、制約、何がよい状態か）に力を注げば、仕事にいちばん近い人がすばやく決め、それでも同じ方向に進める。Netflix はこの状態を「高度に整合し、疎に結合した」と呼ぶ。
- **対立概念:** **ガードレール** — 一部の失敗（認証情報の漏洩、コンプライアンス違反、取り消せない削除）は、判断に任せるには代償が大きすぎる。また文脈は、まだそれを身につけていない新人には役に立たない。
- **判断の指針:** 自分なら別の判断をしたと思う決定をチームが下したら、ルールを書く前に、チームに欠けていた文脈は何かを問い、まず文脈を補う。強い統制（承認ゲート、強制されるポリシー）は、取り返しのつかない決定、倫理に反する決定、重大なリスクを伴う決定に限る。統制ごとに存在理由を書き残し、理由がなくなったら外せるようにする。
- **出典:** Netflix『Netflix Culture Memo』(jobs.netflix.com, 2024 年頃の版)。同じ原則は Reed Hastings & Erin Meyer『No Rules Rules: Netflix and the Culture of Reinvention』(Penguin Press, 2020) にもまとめられている。「context not control」、「highly aligned and loosely coupled」、成長に伴うプロセスの肥大を避けるためにルールを最小限に保つという方針の出典。 — [原典 ↗](https://jobs.netflix.com/culture)
- **関連:** [コンウェイの法則 (Conway's Law)](#コンウェイの法則-conways-law) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](#善意ではなく仕組み-mechanisms-not-good-intentions) · [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) · [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit)

### コードの健全性を上げるなら承認する (Approve What Improves Code Health)

`§ 86` · 保守性

- **概念:** すべての変更に完璧を求めるとレビューが遅くなり、遅いレビューはコードベースを良くするどころか悪くする。
- **心得:** 完璧でなくても、良くなるなら通す
- **メカニズム:** 完璧なコードは存在しない。あるのは、より良いコードだけだ。完璧を待つレビュアーは誰も届かない基準にこだわり、その間、変更は止まったままになる。作者は作業をまとめて大きな変更にするようになり、そのぶんレビューは粗くなる。あるいは直すべきコードに手を出さなくなり、変更に含まれていたはずの改善はいつまでも入らない。差し引きで良くなるかを基準にすれば、マージのたびにコードベースは正しい方向へ進み、それでいてレビュアーは悪くする変更を拒める。
- **対立概念:** **割れ窓理論** — 差し引きで改善だからと小さな欠点を一つずつ通していくと、見過ごされた欠点だらけのコードベースが残る。一つ通すたびに、次も通しやすくなる。
- **判断の指針:** 変更によってコードが以前より確実に健全になるなら、自分なら違う書き方をしたとしても承認する。磨き込みの指摘には「Nit:」を付けて、作者が見送れるようにする。ブロックするのはコードを悪くする点だけにする。緊急時を除き、全体としてコードの健全性を確実に悪くする変更は承認しない。
- **出典:** Google「The Standard of Code Review」『Google Engineering Practices Documentation』(2019)。"favor approving a CL once it is in a state where it definitely improves the overall code health"、"there is no such thing as 'perfect' code—there is only better code"、任意の指摘に付ける「Nit:」の出典。 — [原典 ↗](https://google.github.io/eng-practices/review/reviewer/standard.html)
- **関連:** [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) · [割れ窓理論 (Broken Windows Theory)](#割れ窓理論-broken-windows-theory) · [パーキンソンの凡俗法則 (Law of Triviality)](#パーキンソンの凡俗法則-law-of-triviality) · [ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))](#ブレイントラスト-権限を持たない助言-braintrust-notes-without-authority) · [小さな変更 (Small Changes)](#小さな変更-small-changes)

### ビヨンセ・ルール (Beyoncé Rule)

`§ 87` · 保守性

- **概念:** 共有コードベースでは、どのテストも確かめていない挙動こそが予告なく変わる。
- **心得:** 頼っている挙動には、テストを置く
- **メカニズム:** コードベース全体が使う基盤を変えるチームは、呼び出し側をすべて読むことはできない。この規模で確かめられる契約は、テストスイートしかない。スイートが確かめていない挙動は変更する側から見えず、予告なく変わる。不注意のせいではなく、それが大事だと知らせるものが何もないからだ。このルールは、その死角を責任の分担に置き換える。無関係な変更が自分たちのテストを全部通ったのに製品に問題が出たなら、修正も、足りなかったテストも自分たちの仕事になる。このルールが公平なのは、誰の変更に対しても全員のテストを走らせる CI が行き渡っている場合に限られる。
- **対立概念:** **チャーンルール** — テストの形をした契約は、変更する側に何を壊したかを教えるだけで、壊してよかったことにはならない。変更するチームは、利用者の移行作業をそれでも負う。
- **判断の指針:** 共有ライブラリや依存先に頼っている挙動には、すべてテストを書く。そのテストが、他人の変更を止める CI の中で走るようにする。テストで捕まえられずに何かが壊れたら、障害を閉じる前にそのテストを足す。共有コードを持つ側なら、テストが契約だと前もって宣言する。ただし、自分の変更で利用者側のテストを実際に走らせていないなら、このルールを持ち出さない。
- **出典:** Adam Bender「Testing Overview」、Winters, Manshreck & Wright『Software Engineering at Google』(O'Reilly, 2020) 第 11 章。"If you liked it, then you shoulda put a test on it" と、コードベース全体に変更をかける基盤チームがこのルールを使うことの出典。 — [原典 ↗](https://abseil.io/resources/swe-book/html/ch11.html)
- **関連:** [ハイラムの法則 (Hyrum's Law)](#ハイラムの法則-hyrums-law) · [チャーンルール (Churn Rule)](#チャーンルール-churn-rule) · [殺虫剤のパラドックス (Pesticide Paradox)](#殺虫剤のパラドックス-pesticide-paradox) · [ワン・バージョン・ルール (One-Version Rule)](#ワンバージョンルール-one-version-rule) · [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem)

### チャーンルール (Churn Rule)

`§ 88` · 組織

- **概念:** 共有基盤を変えるチームが移行作業を利用者に押しつけられると、変更のコストは利用者の数だけ膨らむ。
- **心得:** 共有のコードを変える側が、移行の費用も持つ
- **メカニズム:** 利用側のチームはどれも、初めて見る問題にゼロから取りかかり、自分の分だけ片づけて、得た知識を捨てる。チームが何百もあれば、浅い学習が何百回も繰り返され、依存するプロジェクトは追従するだけで年々多くの手間を取られる。変更したチームにはその請求書が届かないので、変更を減らしたり安くしたりする理由がない。移行を変更する側の仕事と決めれば、コストは決定を下した場所に戻り、一度問題を深く学んだ少数の専門家がそれをすべての箇所に適用できる。
- **対立概念:** **コードオーナーシップ** — 普段触っていないコードを変える人は、そのコードにある固有の事情を見落とす。だから中央で一括して行う移行でもオーナーチームのレビューは要るし、オーナーにしか安全にできない変更もある。
- **判断の指針:** ライブラリやサービス、プラットフォームを持つ側なら、移行作業を変更の一部として見積もる。呼び出し側は自分たちで移すか、後方互換を保ったままその場で変える。非推奨の告知と期限だけを移行計画として出さない。コードベースをまたぐ変更を安くする道具に投資し、変更は黙って入れず、一つずつオーナーチームのレビューに回す。
- **出典:** Titus Winters「What Is Software Engineering?」、Winters, Manshreck & Wright『Software Engineering at Google』(O'Reilly, 2020) 第 1 章。2012 年に定めた「Churn Rule」("infrastructure teams must do the work to move their internal users to new versions themselves or do the update in place, in backward-compatible fashion") の出典。 — [原典 ↗](https://abseil.io/resources/swe-book/html/ch01.html)
- **関連:** [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule) · [ハイラムの法則 (Hyrum's Law)](#ハイラムの法則-hyrums-law) · [トイル (Toil)](#トイル-toil) · [ワン・バージョン・ルール (One-Version Rule)](#ワンバージョンルール-one-version-rule)

### 時間を固定し、スコープを変える (Fixed Time, Variable Scope)

`§ 89` · 見積り

- **概念:** スコープを固定して時間を固定しないと、ずれるのは期日で、スコープは残る。時間を固定すれば、何が大事かを選ばざるを得なくなる。
- **心得:** かかる時間より先に、かける価値のある時間を決める
- **メカニズム:** 見積りは設計から始まり、数字で終わる。その数字はたいてい同じ方向に外れる。未知のことは作業が進んでから初めて出てくるからだ。期日がずれてもスコープは残る。どの項目にも推す人がいて、何かを削るより時間を延ばすほうが安く感じるからだ。先に時間を固定すると（『Shape Up』はこれを「アペタイト」と呼ぶ）、問いは「どれだけかかるか」から「この時間で出せる最良の版は何か」に変わり、スコープを削るのは失敗を認めることではなく普通の判断になる。超過したプロジェクトに延長を重ねるのも同じ力が働いた結果で、そこにはサンクコストも加わっている。
- **対立概念:** **隠れた変数としての品質** — 期日が固定されてもスコープを削れない、あるいは削らないチームは、代わりにテストやレビュー、エラー処理を削る。また、プロトコルやコンプライアンス要件のように、それ以下に切っては出す意味のない下限がある仕事もある。
- **判断の指針:** 作業を始める前に、どれだけかかるかではなく、どれだけの時間をかける価値があるかを決め、スコープをそれに合わせる。時間が尽きたら原則として止める。できた部分が単独で成り立つなら出し、そうでなければ問題の切り方を作り直して、もう一度賭けるかを改めて決める。黙って延長しない。機能はテストやレビューより先に削る。筋の通った最小単位より細かく切れない仕事では、時間を固定しない。
- **出典:** Ryan Singer『Shape Up』(Basecamp, 2019) 第 3 章「Set Boundaries」。アペタイトと "fixed time, variable scope" の出典。第 8 章「The Betting Table」のサーキットブレーカー ("by default the project doesn't get an extension")。先行して 37signals『Getting Real』(2006)「Fix Time and Budget, Flex Scope」("Never throw more time or money at a problem, just scale back the scope")。 — [原典 ↗](https://basecamp.com/shapeup/1.2-chapter-03)
- **関連:** [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) · [ホフスタッターの法則 (Hofstadter's Law)](#ホフスタッターの法則-hofstadters-law) · [サンクコストの誤謬 (Sunk Cost Fallacy)](#サンクコストの誤謬-sunk-cost-fallacy) · [技術的負債 (Technical Debt)](#技術的負債-technical-debt) · [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay)

### ストラングラーフィグ (Strangler Fig)

`§ 90` · 保守性

- **概念:** 稼働中のシステムは、一度に置き換えるより、周縁から少しずつ置き換えるほうがたいてい安全だ。
- **心得:** 移行は一歩ずつ出せる形にし、旧系の削除まで計画する
- **メカニズム:** 全面的な書き直しは、誰も書き残していない何年分もの挙動を再現しなければならない。その間も利用者は新しい機能を必要とし、それは古いシステムに足すしかないので、新システムが使えるようになる前に目標が動いていく。最後まで本番に何も出ないので、リスクも価値も切り替え日に一度に来る。しかもその日は来ないことが多い。機能を一つずつ新しいコードへ回せば、一歩ごとに検証も切り戻しもできる大きさに収まり、出したそばから元が取れ始める。その代わり、捨てる前提で作る振り分け層やアダプタなど、移行のためだけのアーキテクチャが要る。
- **対立概念:** **一括切り替え** — 古いシステムにきれいな振り分け点を置けないときや、移行用の層が書き直しより高くつくときは、計画した一度の切り替えのほうが、段階的移行のありがちな末路を避けられる。簡単な経路だけが移り、いちばん絡み合った部分はいつまでも移らず、組織は二つのシステムを運用し、その費用を払い続ける。
- **判断の指針:** レガシーシステムの前に振り分け点（プロキシ、ルーター、ファサード）を置き、挙動を一部分ずつその裏へ移す。最初は、それだけで価値を生む部分を選ぶ。「完了」の定義を最初に決め、古い経路に残っているトラフィックの割合を追う。古いコードと移行用の層を消す作業は、後片づけではなくプロジェクトの一部として見積もる。
- **出典:** Martin Fowler『Strangler Fig Application』(martinfowler.com。原題「Strangler Application」、2004 年。2024 年に書き直し)。絞め殺しのイチジクのたとえと、段階的な刷新ではリスクの低さと早く得られる価値が移行用アーキテクチャのコストを上回るという主張の出典。 — [原典 ↗](https://martinfowler.com/bliki/StranglerFigApplication.html)
- **関連:** [セカンドシステム症候群 (Second-System Effect)](#セカンドシステム症候群-second-system-effect) · [ガルの法則 (Gall's Law)](#ガルの法則-galls-law) · [90対90の法則 (Ninety-Ninety Rule)](#90対90の法則-ninety-ninety-rule) · [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution)

### 退屈な技術を選べ (Choose Boring Technology)

`§ 91` · 意思決定

- **概念:** 不慣れな技術を採り入れるたびに、未知の故障モードと恒久的な運用コストが付いてくる。チームが抱えられる数は多くない。
- **心得:** 新しい技術は、差がつくところにだけ使う
- **メカニズム:** 技術のコストの大半はリリース後に払う。システムを何年も安定して動かし続けるコストは、作る段階で得た便利さよりはるかに大きい。成熟した道具は、誰かがすでに落とし穴を踏んでいるので壊れ方がよく分かっている。新しい道具では「知らないことすら知らない」領域が広く、チームはそれを本番で見つけることになる。一つ増えるたびに、監視し、扱える人を採用し、パッチを当て続けなければならない対象が増え、目新しさが消えてもそのコストは残る。だから新しさは自由に選べるものではなく予算だ。McKinley は、どの会社にもイノベーショントークンはおよそ三枚しかないとする。
- **対立概念:** **目的への適合** — 退屈な技術を選ぶとは、新しいものを決して入れないことではない。今の技術スタックでは本当に仕事ができないなら、無理に使い続けるほうがトークン一枚より高くつく。まったく変わらないスタックは、誰も触りたがらないレガシーになる。
- **判断の指針:** 言語、データストア、フレームワークを足す前に、今動かしているもので同じ仕事をするには何が要り、なぜそれでは足りないのかを書き出す。そのうえで、一つのチームの中ではなく、それを運用することになる全員で決める。新しい技術は、製品を他と差別化する場所にだけ使う。何かを採り入れるなら、それが置き換えるものを廃止する計画も立てる。
- **出典:** Dan McKinley『Choose Boring Technology』(mcfunley.com, 2015)。"every company gets about three innovation tokens" の出典。Etsy 在籍時の経験に基づく。 — [原典 ↗](https://mcfunley.com/choose-boring-technology)
- **関連:** [KISS の原則 (KISS Principle)](#kiss-の原則-kiss-principle) · [リンディ効果 (Lindy Effect)](#リンディ効果-lindy-effect)

### 技術的負債 (Technical Debt)

`§ 92` · 保守性

- **概念:** 問題を十分に理解する前に出したコードは、誰かが書き直すまで、そのコードをその後変えるたびに余計なコストを生む。
- **心得:** 近道は借金として記録し、よく触るところから返す
- **メカニズム:** プログラムの最初の版には、書いた時点でチームが理解していたことが刻まれる。コードが変わらなくなった後も、理解は深まり続ける。その後の変更はどれも両者のずれをよけて進めることになり、その余計な手間は、借金の利息のように変更のたびにかかる。コストは薄く広がって次にそのコードに触る人にかかるので、どの変更から見ても返すほどではないように見え、残高はチーム全体が遅くなるまで増えていく。Cunningham は手抜きそのものを責めてはいない。問題にしたのは、小さいうちに書き直して返さない負債だ。
- **対立概念:** **早すぎる返済** — 負債を早く返すと、設計がまだ変わるかもしれないコードや、次に誰かが触る前に消えるかもしれないコードに時間を使うことになる。次の変更の前に片づけるほうが、節約できる利息より高くつくこともある。
- **判断の指針:** 問題を十分に理解する前に書いたコードは借金として扱う。どこにあり、返すには何が要るかを書き残し、コードが誰かの記憶に新しいうちに書き直しの予定を立てる。返済は、見た目が一番ひどいコードではなく、チームが一番よく変えるコードから始める。記録のないまま負債をためない。
- **出典:** Ward Cunningham『The WyCash Portfolio Management System』(OOPSLA '92 Experience Report, 1992)。"Shipping first time code is like going into debt. A little debt speeds development so long as it is paid back promptly with a rewrite." と "Every minute spent on not-quite-right code counts as interest on that debt." の出典。慎重な負債と無謀な負債の区別は Martin Fowler『Technical Debt Quadrant』(martinfowler.com, 2009)。 — [原典 ↗](https://c2.com/doc/oopsla92.html)
- **関連:** [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) · [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) · [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](#時間を固定しスコープを変える-fixed-time-variable-scope)

### レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)

`§ 93` · 保守性

- **概念:** 実際に使われているプログラムは、変わり続けなければ役に立たなくなる。そして変えるたびに、手をかけて単純にしない限り複雑になっていく。
- **心得:** 変更だけでなく、単純化にも予算を割く
- **メカニズム:** 世の中の仕事の一部を自動化するプログラムは、その世界のモデルであり、世界は動き続ける。利用者の求めるものは移り、業務は変わり、プログラムが入ったこと自体が人の働き方を変える。だからプログラムが完成することはなく、リリースのたびにモデルと現実のずれがまた開く。変更は時間に追われ、設計の全体を頭に入れていない人の手で入るので、例外処理や依存は減るより速く増え、構造は傷んでいく。Lehman はこれらの法則を、大規模システムが何度ものリリースを経て変わっていく様子から導いた。同じ論文で、物理法則のように不変なものではなく、人と組織の習慣ややり方から生まれるものだと述べている。
- **対立概念:** **安定も機能のうち** — 変更のたびに利用者は覚え直しを強いられ、古い挙動に頼っていた誰かが壊れる。他人がその上に作るプロトコルやファイル形式、ツールなら、世の中に追従するより設計を凍結するほうが価値を生むこともある。
- **判断の指針:** 継続的な変更は、リリース後の例外ではなく、使われているプログラムの通常のコストとして予算に入れる。毎回のサイクルの一部を、使われない経路の削除や例外処理の統合など、複雑さを減らす作業にあてる。複雑さの指標をリリースごとに追い、身動きが取れなくなる前に傾向をつかむ。凍結するのは他人がその上に作るものだけにし、凍結するときはそう明言する。
- **出典:** Meir M. Lehman『Programs, Life Cycles, and Laws of Software Evolution』(Proceedings of the IEEE, vol. 68, no. 9, 1980) の表 I。継続的変化 ("A program that is used and that as an implementation of its specification reflects some other reality, undergoes continual change or becomes progressively less useful.") と複雑さの増大 ("As an evolving program is continually changed, its complexity, reflecting deteriorating structure, increases unless work is done to maintain or reduce it.") の出典。p. 1069 の "clearly not immutable, as for example, are the laws of physics" と "arise from the habits and practices of people and organizations" も同じ論文から。 — [原典 ↗](https://doi.org/10.1109/PROC.1980.11805)
- **関連:** [技術的負債 (Technical Debt)](#技術的負債-technical-debt) · [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) · [ストラングラーフィグ (Strangler Fig)](#ストラングラーフィグ-strangler-fig) · [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection) · [変更の初期故障 (Infant Mortality of Change)](#変更の初期故障-infant-mortality-of-change)

### バス係数 (Bus Factor)

`§ 94` · 組織

- **概念:** システムを動かし続けられる人が少ないほど、その将来は一人ひとりが辞めずにいることにかかってくる。
- **心得:** 一人しかできないことは、いま潰すべきリスクだ
- **メカニズム:** 知識は放っておくと偏りやすい。ある部分を書いた人が一番速く直せるので、次の変更もその人に回り、そのたびに差が開く。誰か一人を欠かせない存在にしようと決めた人はいない。その都度いちばん安い選択をした結果で、そのリスクは本人が辞めるか、病気になるか、ただ休暇を取るまで見えない。Avelino らが GitHub の人気プロジェクト133件を調べたところ、65%はトラック係数が2以下だった。開発者が一人か二人抜けるだけで、大半のファイルを書いた人がいなくなる。知識を広げるのは、来ないかもしれない損失に備えて今の時間を使うことなので、誰かがはっきり目標に掲げない限り、スケジュールの議論ではたいてい負ける。
- **対立概念:** **所有の深さ** — ある領域を持つ専門家は、少しずつ知っている人の持ち回りよりずっと速く動き、問題にも多く気づく。小さなチームがあらゆる知識を二人目にも持たせようとすると、ない時間を使うことになる。
- **判断の指針:** 一人しか変更も運用もできない箇所を洗い出す。それぞれについて、誰も読まない引き継ぎ文書を書くのではなく、次の実際の変更で二人目をペアにつける。オンコールとコードレビューを持ち回りにして、普段の仕事のついでに知識が移るようにする。予定された不在は訓練として扱う。一週間の休みでシステムが止まるなら、誰かが本当に辞める前に直す。
- **出典:** 出所は口伝。主要人物が「バスにはねられたら」プロジェクトはどうなるのかという問いは 1994 年には出回っており、この年 Michael McLay が Python のメーリングリストに「If Guido was hit by a bus?」を投稿している (1994 年 6 月 29 日。python.org のメーリングリストアーカイブ python-1994q2 の 1040 番)。計測は Guilherme Avelino, Leonardo Passos, Andre Hora & Marco Tulio Valente『A Novel Approach for Estimating Truck Factors』(ICPC, 2016)。トラック係数の定義 ("the minimal number of developers that have to be hit by a truck (or quit) before a project is incapacitated") と、"the majority of our target systems (65%) have TF ≤ 2" という結果の出典。 — [原典 ↗](https://doi.org/10.1109/ICPC.2016.7503718)
- **関連:** [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect) · [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) · [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building)

### 殺虫剤のパラドックス (Pesticide Paradox)

`§ 95` · 保守性

- **概念:** バグを見つける方法はどれも、その方法では見つからないバグを残す。だから変わらないテストスイートが見つけるバグは減っていく。
- **心得:** バグの探し方を変え続ける
- **メカニズム:** テスト手法は特定の種類のバグを捕まえる。しばらく使い続けると、その種類のバグは直され、開発者もそれを書かなくなる。残るのはその手法から見えないバグなので、同じテストは通り続け、欠陥はテストが見ていない場所へ移っていく。同じ殺虫剤を何シーズンも撒いた後に残るのが、その薬では死なない虫であるのと同じだ。そうなると、テストが全部通ることが示すのは、コードが昨日のバグをどれだけ避けているかであって、バグがどれだけ少ないかではない。
- **対立概念:** **古いテストの守り** — 何年も落ちていないテストも、直したバグの再発を止め、他人が頼る挙動を固定している。新しいバグを追うために古いテストを捨てれば、今も効いている守りを失う。
- **判断の指針:** 回帰テストは残すが、それで新しいバグが見つかるとは期待しない。新しい入力、ファジング、プロパティベーステスト、探索的テストなど、スイートが確かめていないところを狙うテストを足す。本番にバグが漏れたら、どの種類のテストなら捕まえられたかを考え、その一件だけでなく、その種類のテストを足す。スイートは定期的に見直し、互いに重複するテストは消す。
- **出典:** Boris Beizer『Software Testing Techniques』(第 2 版、Van Nostrand Reinhold, 1990)「The Pesticide Paradox and the Complexity Barrier」。"Every method you use to prevent or find bugs leaves a residue of subtler bugs against which those methods are ineffectual" と "Test suites wear out." の出典。 — [原典 ↗](https://openlibrary.org/books/OL2205629M/Software_testing_techniques)
- **関連:** [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule) · [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering) · [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem) · [ドッグフーディング (Dogfooding)](#ドッグフーディング-dogfooding)

### スライドではなく文章で (Narratives, Not Slides)

`§ 96` · 意思決定

- **概念:** スライドと箇条書きに縮めた議論は、論点どうしのつながりを失う。文章なら露わになったはずの穴や警告が、気づかれないままレビューを通り抜ける。
- **心得:** 重い決定は、箇条書きではなく文章で書く
- **メカニズム:** 箇条書きは主張を並べるが、主張どうしのつながりは書かない。どの点がどの点に支えられ、どれがいちばん重要なのかが抜け落ちる。分析をスライドに収めようとすると、穴や警告を示すはずの推論から先に削られ、組織の階層を一段上がるたびにまた縮められる。スペースシャトル・コロンビア号の事故を調べた委員会は、こうして情報は「必ず失われる」と指摘した。文章で書くと、書き手はつながりを言葉にせざるを得ない。会議の冒頭に全員が黙って読めば、発表者の話しぶりではなく、同じ文面をもとに議論できる。代わりに時間がかかる。Bezos によれば、よいメモには一週間以上かかることもある。だから割に合うのは、その一週間に見合う決定だけだ。
- **対立概念:** **包括的なドキュメントよりも動くソフトウェア** — 動くコードのほうが文章より早く設計上の問いに答えを出せるなら、先に書く文書は推測を一週間かけて書き留めるだけになる。実のところ実装手順書でしかない設計文書は、そもそも書かない。
- **判断の指針:** 取り消すのに高くつく決定や、チームの外の人の承認が要る決定は、数ページの文章で提案する。問題、検討した選択肢、トレードオフ、推奨案を書く。レビューは全員が黙って読むところから始め、それから議論する。取り消しやすい変更や、簡単な試作で答えが出る問いには書かない。試作を作る。
- **出典:** Jeff Bezos『2017 年 株主への手紙』(Amazon.com, Inc., 2018 年)。"We don't do PowerPoint (or any other slide-oriented) presentations at Amazon. Instead, we write narratively structured six-page memos."、会議の冒頭に黙って読むこと、メモに "a week or more" かかりうることの出典。Columbia Accident Investigation Board『Report』第 1 巻 (2003) 第 7 章「Engineering by Viewgraphs」。"When engineering analyses and risk assessments are condensed to fit on a standard form or overhead slide, information is inevitably lost." の出典。Malte Ubl『Design Docs at Google』(industrialempathy.com, 2020)。エンジニアリングでの形と、設計文書が "really implementation manuals" になっているなら、そもそも要らなかったしるしだという指摘の出典。対抗原理は『アジャイルソフトウェア開発宣言』(2001) から。 — [原典 ↗](https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders)
- **関連:** [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) · [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building)

### ワン・バージョン・ルール (One-Version Rule)

`§ 97` · 保守性

- **概念:** 共有する依存先のどのバージョンを使うかを利用者が選べると、選ぶたびに、選んでいない誰かが衝突を抱える。
- **心得:** 二つ目のバージョンは、持ち主と期限つきの負債とみなす
- **メカニズム:** 同じライブラリの別々のバージョンに固定した二つのコンポーネントは、それぞれ単独では動く。両方に依存するプログラムができると、よくてリンクエラー、悪ければ実行時にどちらか一方がでたらめに選ばれる。そのツケを払うのは固定したチームではなく、二つを組み合わせたチームだ。バージョンが一つ増えるたびに、セキュリティ修正やアップグレードを入れる場所も一つ増える。コピーどうしの差は広がっていき、古いほうから移るだけで一つのプロジェクトになる。シェーディングや名前の付け替えで二つ目のコピーを隠しても、衝突は消えない。依存先ごとにバージョンを一つだけと決めれば選択肢がなくなり、アップグレードを全呼び出し側に対して一度で済ませられ、依存を足しても、バージョンの衝突で無関係な誰かが壊れることはなくなる。
- **対立概念:** **セマンティック・インポート・バージョニング** — オープンソースのエコシステムのように、すべての呼び出し側を持つ者がいない場では、全員を一度に移す変更は誰にもできない。互換性のないメジャーバージョンを別のインポートパスで並べて置けば、呼び出し側はそれぞれの都合でアップグレードでき、コピーが重複するのはその代価として受け入れる。Go のモジュールはこのやり方を採っている。
- **判断の指針:** 社内のものも外部のものも、共有する依存先はバージョンを一つに保つ。アップグレードは、すべての呼び出し側を一度に移す一つの変更にする。一度で入らないアップグレードに限り、二つ目のバージョンを別の名前で、オーナーと期限を付けて許し、期限が来たら消す。チームが共有ライブラリを勝手にフォークしたり固定したりするのは認めない。セキュリティ、法務、リリースの要件が本当に違うプロジェクトはリポジトリを分けてよいが、それぞれの中では依存先ごとにバージョンを一つに保つ。
- **出典:** Titus Winters「Version Control and Branch Management」、Winters, Manshreck & Wright『Software Engineering at Google』(O'Reilly, 2020) 第 16 章。"For every dependency in our repository, there must be only one version of that dependency to choose."、シェーディングは "work neither in theory nor in practice"、"What is important is not whether we focus on monorepo; it's to adhere to the One-Version principle to the greatest extent possible" の出典。Google Open Source『The One Version Rule』(サードパーティのポリシー) の "There may only be one version of a package in `//third_party`." も参照。対抗原理は Russ Cox『Semantic Import Versioning』(research!rsc, 2018) の "to make it possible to upgrade the clients of that package one at a time and still have a buildable result" から。 — [原典 ↗](https://abseil.io/resources/swe-book/html/ch16.html)
- **関連:** [チャーンルール (Churn Rule)](#チャーンルール-churn-rule) · [ハイラムの法則 (Hyrum's Law)](#ハイラムの法則-hyrums-law) · [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule)

### 現地現物 (Genchi Genbutsu (Go and See))

`§ 98` · 意思決定

- **概念:** 報告をもとに下す判断は、実際に起きていることから離れていく。要約が一段挟まるたびに、その形式に収まらなかった細部が落ちるからだ。
- **心得:** 要約を信じる前に、現物を自分の目で見る
- **メカニズム:** 報告は、何を入れるかを選んだ誰かが、問題が起きる前に決まっていた区分に沿って書く。だから肝心の異常が、平均にならされたり書き漏らされたりする。ダッシュボードには、誰かが測ろうと思ったものしか映らず、誰も予想しなかった障害の画面はない。判断する人が現場から遠いほど、間に挟まる要約は増える。どの段も、書き手が読み手の求めていると思うものに寄っていく。トヨタは現地現物を、トヨタウェイの五つのキーワードの一つに据えた。判断の前に、仕事が行われている場所で事実をつかむ。
- **対立概念:** **集計を信じる** — 現場で見られるのは一つのシフト、一人の利用者、一本のトレースだ。人は小さな標本を全体の代表のように扱いがちだ (少数の法則の信念)。全体についての問いなら、すべての事例を含むダッシュボードのほうが確かな証人になる。
- **判断の指針:** 修正、優先順位、ポストモーテムの結論を決める前に、一次情報を自分の目で確かめる。バグを再現する、生のログと失敗したリクエスト一件のトレースを読む、実際の利用者が問題にぶつかる様子を見る、一時間サポートの窓口に座る。見たものはダッシュボードを疑うのに使い、置き換えるのには使わない。
- **出典:** トヨタ自動車『トヨタウェイ 2001』。公式社史『トヨタ自動車75年史』第 4 章第 7 節の記録による。"Genchi Genbutsu (go to the source to find the facts)" は 2001 年 4 月にまとめられた五つのキーワードの一つ。トヨタ『Sustainable Management Report 2016』p. 23 の "go to the source to find the facts to make correct decisions, build consensus and achieve goals at our best speed." も参照。75年史の巻頭メッセージで張富士夫会長は、創業者がこの原則を徹底して実践したと述べている ("Kiichiro thoroughly applied the principle of genchi genbutsu (going and seeing for oneself)"、2012)。対抗原理の背景にあるバイアスは Amos Tversky & Daniel Kahneman『Belief in the Law of Small Numbers』(Psychological Bulletin, 1971) から。 — [原典 ↗](https://www.toyota-global.com/company/history_of_toyota/75years/text/leaping_forward_as_a_global_corporation/chapter4/section7/item4.html)
- **関連:** [なぜなぜ分析 (Five Whys)](#なぜなぜ分析-five-whys) · [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line) · [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail) · [マクナマラの誤謬 (McNamara Fallacy)](#マクナマラの誤謬-mcnamara-fallacy) · [ドッグフーディング (Dogfooding)](#ドッグフーディング-dogfooding) · [マム効果 (Mum Effect)](#マム効果-mum-effect)

### 信頼度で重みづけする意思決定 (Believability-Weighted Decisions)

`§ 99` · 意思決定

- **概念:** 集団がどの意見も同じ一票と数えたり、役職に従ったりすると、実際にそれをやったことのある人が、やったことのない人に多数決で負ける。
- **心得:** 意見の重みは、肩書きや人数ではなく実績で決める
- **メカニズム:** 設計レビューでは誰でもどの部分にも意見を持てるが、似たものを作ったり運用したりした経験があるのは一部の人だけだ。挙手で決めれば、初めて触る人も前回の移行をやり遂げたエンジニアも同じ一票になる。いちばん上の人に従っても、別の死角に置き換わるだけだ。Dalio の基準は狭く、確かめられる。最も信頼できるのは、問題になっていることを「繰り返し成功させてきた」うえで、自分の見解の因果を説明できる人だ。Bridgewater では、均等に数えた票と信頼度で重みづけした票を並べて示す。両者が一致すれば決着とし、割れたらもう一度すり合わせ、それでも決まらなければ重みづけした票に従う。割れたこと自体に情報がある。
- **対立概念:** **群衆の知恵** — 判断が互いに独立していれば、均等な重みの単純な集計を上回るのは難しい (Galton が見た品評会の群衆の推定の中央値は、牛の重さとの差が 1% もなかった)。専門家を前もって選ぶのは、過去の実績が新しい問いにも通じるほうに賭けることだ。
- **判断の指針:** 意見の割れる技術判断の前に、この種のものを作ったり運用したりした人は誰か、それはうまくいったかを確かめ、その人の見解を人数や肩書きより重く扱う。議論の前に意見を書面で集めて独立性を保ち、単純な集計と重みづけした集計の両方を見る。両者が食い違ったら、重みづけした側を自動的に勝たせず、掘り下げる。信頼度は、出荷したシステムやポストモーテムなど、確かめられる結果をもとに決める。チームの誰も経験したことのない問いでは、重みづけをやめる。
- **出典:** Ray Dalio『Principles: Life & Work』(Simon & Schuster, 2017) の仕事の原則「Believability Weight Your Decision Making」(principles.com)。"the best decisions are made by an idea meritocracy with believability-weighted decision making"、最も信頼できる人の条件 "have repeatedly and successfully accomplished the thing in question"、"displays both the equal-weighted average and the believability-weighted results" という道具の出典。Netflix のカルチャーメモ (jobs.netflix.com の現行版) も "not all opinions are created equal" と同じことを言う。対抗原理は Francis Galton『Vox Populi』(Nature, 1907) から。 — [原典 ↗](https://www.principles.com/principles/633d5d13-8610-425f-ad62-cd62347d9165/)
- **関連:** [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit) · [ダニング・クルーガー効果 (Dunning-Kruger Effect)](#ダニングクルーガー効果-dunning-kruger-effect) · [パーキンソンの凡俗法則 (Law of Triviality)](#パーキンソンの凡俗法則-law-of-triviality)

### ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))

`§ 100` · 組織

- **概念:** オーナーを覆せる人からの意見は、活かされるより先に防御の対象になる。修正を強制できない仲間なら率直に言えるし、オーナーも落ち着いて聞ける。
- **心得:** 率直に指摘し、直し方は持ち主に任せる
- **メカニズム:** 仕事に深く入り込んだ人は全体が見えなくなり、外の目を必要とする。ところがその目が修正を押しつけられるなら、オーナーは話を聞くためではなく作品を守るために部屋に入り、レビュアーは問題を指摘するところから自分の解決策を指図するところへずれていく。拒否権を外すと両側が変わる。言ったことに拘束力がないからレビュアーは遠慮なく言え、聞いたことが命令ではないからオーナーは耳を傾けられる。そのうえで、結果に責任を持ち、その場の誰も知らない制約を知っているオーナーが直し方を選ぶ。
- **対立概念:** **関門としてのレビュー** — 死角のツケがオーナー以外の誰か (セキュリティの穴、失われたデータ、別チームのオンコール) に回るなら、無視できる助言では足りず、レビュアーが止められなければならない。
- **判断の指針:** 設計レビューや RFC のレビューでは、レビュアーは問題とその原因と思われるものを指摘するが、直し方は指図しない。判断は作者に任せ、作者は指摘の一つひとつに書面で答える。部屋には、作者を評価する上司ではなく、似たものを作った経験のある仲間を集める。誤りのツケが他人に回るもの (セキュリティ、データ消失、取り消せない移行) では、止める権限のある承認を残す。ただし助言のためのレビューとは別の手順にする。
- **出典:** Ed Catmull の発言。「Spark Creativity with These Tips from Pixar's President」(『First Round Review』, 2015) による。"the Braintrust should have no authority" と、責任者が "would never have to come into the room in a defensive posture" で済むようにするという点の出典。仕組みの全体は Ed Catmull with Amy Wallace『Creativity, Inc.』(Random House, 2014) に詳しい。対抗原理は、"the reviewer can certainly deny approval" とするコードレビューの承認者モデル (Google『The Standard of Code Review』) から。 — [原典 ↗](https://review.firstround.com/spark-creativity-with-these-tips-from-pixars-president/)
- **関連:** [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](#コードの健全性を上げるなら承認する-approve-what-improves-code-health) · [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) · [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) · [心理的安全性 (Psychological Safety)](#心理的安全性-psychological-safety)

### ブランドリーニの法則 (Brandolini's Law)

`§ 101` · 認知

- **概念:** 誤った主張を論破するには、それを言うよりはるかに手間がかかる。だから安い主張が大量に来ると、確かめる側の手が回らなくなりうる。
- **心得:** 反論に手間をかける前に、まず主張に証拠を出させる
- **メカニズム:** 主張は一行で言える。それが誤りだと示すには、文脈を読み、事例を再現し、なぜ成り立たないかを書かなければならない。主張する側が払うのは前者で、確かめる側が払うのは後者だ。前者がずっと安くて済むのを止める仕組みはない。curl のセキュリティチームは7人で、2025年は報告が来るたびに3〜4人が、Stenberg の見積りでそれぞれ30分、ときには3時間ほどかけていた。2025年7月初めの時点で、その年にそれまで送られてきたものの約20%は AI が生成したゴミで、本物の脆弱性だったのは約5%だった。生成されたテキストのせいで主張を作るのが安くなるほど、この差は広がる。
- **対立概念:** **カニンガムの法則** — 詳しい人が見ている場では、間違った主張にはすぐに無料で訂正がつくことが多い。主張を一つ残らず確かめてから出すより、自分の推測を出して直してもらうほうが早い場合もある。
- **判断の指針:** 確かめる速さを超えて主張が届く場所（バグ報告、レビューコメント、脆弱性の報告）では、最初に証拠を求める。再現手順、失敗するテスト、ログを出してもらう。最初の確認には時間の上限を決める。報酬が何を呼び込むかも見ておく。確認済みの結果にだけ払う報酬でも、確かめきれないほどの主張を集めるなら、やめたほうがいい。ただし、得るもののない人からの短い報告を切り捨てる口実にはしない。短くても再現する報告は、きちんと見る。
- **実例:** curl はバグバウンティを終え、正式な終了日は2026年1月31日だった。2026年1月の記事での Daniel Stenberg によれば、以前は報告の15%強が確認済みの脆弱性になっていたが、2025年からその割合は5%未満に落ちた。理由の一つに AI が生成したゴミを挙げ、でっち上げの嘘を送る動機をなくすための措置だと書いている。 [記録 ↗](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- **出典:** Alberto Brandolini のツイート (Twitter, 2013年1月11日)。"The bullshit asimmetry: the amount of energy needed to refute bullshit is an order of magnitude bigger than to produce it."（綴りはツイートの原文のまま。Wikipedia の出典表記は題を言い換えている）。2025年7月初め時点の curl のセキュリティチームの数字は Daniel Stenberg「Death by a thousand slops」(daniel.haxx.se, 2025年7月) による。事例と、2025年以降の確認率は Daniel Stenberg「The end of the curl bug-bounty」(daniel.haxx.se, 2026年1月) による。 — [原典 ↗](https://en.wikipedia.org/wiki/Brandolini%27s_law)
- **関連:** [カニンガムの法則 (Cunningham's Law)](#カニンガムの法則-cunninghams-law) · [リーナスの法則 (Linus's Law)](#リーナスの法則-linuss-law) · [カーニハンの法則 (Kernighan's Law)](#カーニハンの法則-kernighans-law) · [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias) · [終わらない九月 (Eternal September)](#終わらない九月-eternal-september)

### 自動化バイアス (Automation Bias)

`§ 102` · 認知

- **概念:** 自動化された補助を使う人は、自分で確かめる代わりにそれを頼りがちだ。補助が指摘しないものを見落とし、補助が間違っていてもそれに従う。
- **心得:** ツールに従ったかではなく、結果に責任を持つ
- **メカニズム:** 確かめるには注意がいる。たいてい正しい補助を使っていると、一回ごとの確認が無駄に思えてきて、本来なら自分でする探索がいつのまにか補助の出力に置き換わる。Parasuraman と Manzey のレビューは誤りを二種類に分け、補助が不完全なとき、自動化バイアスは見落とし（omission）と誤った指示への追従（commission）の両方を生むとしている。初心者だけの問題でもない。初心者にも熟練者にも起き、訓練や指示では防げず、個人の判断にもチームの判断にも影響するという。Perry らのユーザ実験では、AI のコードアシスタントを使った参加者は使わなかった参加者より有意に安全性の低いコードを書き、しかも自分のコードは安全だと思いやすかった。
- **対立概念:** **アルゴリズム嫌悪** — 逆向きの誤りもよく起きる。Dietvorst、Simmons、Massey によれば、人は同じ間違いを見たとき、人間の予測者よりアルゴリズムのほうに早く信頼を失う。そのため、まだ自分より正確な補助を手放してしまう。
- **判断の指針:** 自動化された補助が判断に入る場所（生成されたコード、スキャナの結果、異常なしと告げるアラート）では、ツールに従ったかどうかではなく、結果に責任を持つ人を一人決める。セキュリティ、データ移行、本番の変更のように影響の大きい経路では、レビュアーはツールの出力ではなく要件と照らし合わせて確かめ、補助が見落としたものを記録しておく。ツールのほうが確かだとわかっている作業を手でやり直すことはしない。影響の小さい出力は抜き取りで確かめる。
- **実例:** 2018年3月23日、カリフォルニア州マウンテンビューの US-101 で、Traffic-Aware Cruise Control と Autosteer を使って走っていた Tesla Model X が分岐部の導流帯に入り、損傷していた衝撃吸収装置に衝突して、運転者が亡くなった。NTSB は推定原因として、システムの限界から Autopilot が車を導流帯に向けたことと、運転者が反応しなかったことを挙げた。運転者が反応しなかったのは、おそらく携帯電話のゲームアプリに気を取られていたことと、部分的な運転自動化システムである Autopilot に頼りすぎていたためだとしている。 [記録 ↗](https://www.ntsb.gov/investigations/Pages/HWY18FH011.aspx)
- **出典:** Kathleen L. Mosier, Linda J. Skitka, Susan Heers & Mark Burdick『Automation Bias: Decision Making and Performance in High-Tech Cockpits』(International Journal of Aviation Psychology, 1998) と Linda J. Skitka, Kathleen L. Mosier & Mark Burdick『Does automation bias decision-making?』(International Journal of Human-Computer Studies, 1999)。このバイアスを検証した初期の研究。Raja Parasuraman & Dietrich H. Manzey『Complacency and Bias in Human Use of Automation: An Attentional Integration』(Human Factors, 2010) は本文で引いたレビュー。コードアシスタントの実験は Neil Perry, Megha Srivastava, Deepak Kumar & Dan Boneh『Do Users Write More Insecure Code with AI Assistants?』(CCS, 2023)。反対の力は Berkeley J. Dietvorst, Joseph P. Simmons & Cade Massey『Algorithm Aversion: People Erroneously Avoid Algorithms After Seeing Them Err』(Journal of Experimental Psychology: General, 2015)。 — [原典 ↗](https://doi.org/10.1177/0018720810376055)
- **関連:** [自動化の皮肉 (Ironies of Automation)](#自動化の皮肉-ironies-of-automation) · [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) · [ブランドリーニの法則 (Brandolini's Law)](#ブランドリーニの法則-brandolinis-law) · [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem) · [小さな変更 (Small Changes)](#小さな変更-small-changes) · [致命的な三点セット (The Lethal Trifecta)](#致命的な三点セット-the-lethal-trifecta) · [ELIZA 効果 (ELIZA Effect)](#eliza-効果-eliza-effect)

### 小さな変更 (Small Changes)

`§ 103` · 保守性

- **概念:** レビューに出す変更が大きいほど、一行ずつは丁寧に読まれなくなる。欠陥はすり抜け、最初に見てもらうまでの待ちも長くなる。
- **心得:** 一度に読み切れる大きさで変更を出す
- **メカニズム:** レビュアーの注意には限りがある。SmartBear が Cisco で 2,500件のレビューを調べた研究では、200行未満のレビューは比較的高い率で欠陥を見つけ、それを超えると結果は大きく落ちた。著者たちは、それより大きいとレビュアーは手に負えなくなり、欠陥は見つからないと結論している。Google のガイドは時間の取り方の面を挙げる。大きな変更一つのために30分のまとまった時間を空けるより、小さな変更のために5分を何度か見つけるほうがレビュアーには楽だ。Google では変更の行数の中央値は24行で、最初のフィードバックまでの待ち時間の中央値は、小さな変更で1時間未満、とても大きな変更で約5時間だった。
- **対立概念:** **変更ごとの固定費** — 変更には大きさに関係なくかかる固定費がある（レビューの往復、CI の実行、レビュアーの頭の切り替え）。細かく割るほどその費用と待ちが増える。レビューが遅い場では、依存し合う小さな変更を順に通すほうが、まとまった一つの変更より取り込みまでずっと時間がかかることがある。
- **判断の指針:** 変更は一つで完結するものにする。100行くらいならたいてい妥当で、1000行はたいてい大きすぎる。ただし最後はレビュアーが決める。リファクタリングは振る舞いの変更と別に出し、依存し合う変更は一つにまとめず、順番に積んで出す。名前の変更や生成コードのような機械的な変更を、行数を合わせるためだけに割ることはしない。レビュアーが全体として何をするのか見えなくなるほど、設計を細かく切り分けることもしない。
- **出典:** Google「Small CLs」『Google Engineering Practices Documentation』。"100 lines is usually a reasonable size for a CL, and 1000 lines is usually too large, but it’s up to the judgment of your reviewer." SmartBear Software「Code Review at Cisco Systems」、『Best Kept Secrets of Peer Code Review』(Smart Bear, 2006) 所収。2,500件のレビューを扱ったベンダー自身の事例研究で、"LOC under review should be under 200, not to exceed 400." と勧めている。変更の大きさとレビュー待ちの数字は Caitlin Sadowski, Emma Söderberg, Luke Church, Michal Sipko & Alberto Bacchelli『Modern Code Review: A Case Study at Google』(ICSE-SEIP, 2018) による。変更ごとの固定費というカウンターは DORA「Working in small batches」(dora.dev) による。"One reason work is done in large batches is because of the large fixed cost of handing off changes." — [原典 ↗](https://google.github.io/eng-practices/review/developer/small-cls.html)
- **関連:** [コードの健全性を上げるなら承認する (Approve What Improves Code Health)](#コードの健全性を上げるなら承認する-approve-what-improves-code-health) · [ボーイスカウトの規則 (Boy Scout Rule)](#ボーイスカウトの規則-boy-scout-rule) · [リーナスの法則 (Linus's Law)](#リーナスの法則-linuss-law) · [リトルの法則 (Little's Law)](#リトルの法則-littles-law) · [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias) · [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection) · [変更の初期故障 (Infant Mortality of Change)](#変更の初期故障-infant-mortality-of-change)

### プログラミングは理論の構築である (Programming as Theory Building)

`§ 104` · 保守性

- **概念:** プログラムの設計は作った人たちの頭の中にあり、コードや文書が運べるのはその一部だけだ。だから作った人たちがいなくなると、文書がそろっていても、変更を重ねるうちに設計が崩れやすい。
- **心得:** 理由を言える人がいるうちが、保守できるコードだ
- **メカニズム:** Peter Naur は、プログラミングとは主にプログラマが対象についての理論を組み立てることだと論じた。プログラムが現実のどこに対応しているか、各部分がなぜそうなっているか、新しい要求をどこにどう収めるか。その知識は人に残り、文書は「補助的で二次的な産物」にすぎない。Naur が挙げる例では、コンパイラを拡張することになった別のグループが、完全な文書、注釈つきのプログラム、設計の議論を書いたもの、原作者からの直接の助言まで受け取っていた。それでも彼らが出した修正案は、元の構造の力と簡潔さを「事実上壊す」パッチで、原作者のグループはすぐにそれを見抜いた。その後、原作者の助言なしに別の人たちが手を入れ続け、約10年後には元の構造は「まだ見えるが、さまざまな種類の無定形な追加によってまったく役に立たなくなっていた」。Naur の結論は「プログラムの死は、その理論を持つプログラマのチームが解散したときに起きる」であり、文書だけから理論を立て直すのは「厳密に不可能」だとした。チームの誰も筋道を追っていない生成コードを受け入れると、最初からこの状態に近くなりやすい。
- **対立概念:** **合理的な設計を装う** — Parnas と Clements は、設計を合理的に導いたかのように書き残し、変更のたびにその記録を最新に保つべきだと論じた。そうすれば新しく入った人は古いメンバーだけに頼らずにすむ。人の入れ替わりが多い職場では、誰が残るかに賭けるより、保たれた記録のほうが確かだ。
- **判断の指針:** システムの担当が替わるときは、重なる期間を取る。新しい担当が実際に変更を加え、前のチームがそれをレビューする。設計に逆らうパッチを前のチームが見つけなくなったら、引き継ぎを終える。生成コードや外注のコードをマージする前に、それを持つことになる人に、なぜこういう形なのかを説明させる。誰も説明できないなら、持ち主のいないコードとして扱う。チームがいなくなったプログラムについて、Naur は古いプログラムを捨てて新しいチームに問題を解き直させるよう勧め、そのほうが復活させるより高くはつかないとした。書き直せないなら、何かを組み替える前に、実際の変更をペアで進めて理論を組み立て直す。
- **出典:** Peter Naur『Programming as Theory Building』(Microprocessing and Microprogramming, 1985)。プログラミングを "a certain kind of insight, a theory, of the matters at hand" を組み立てる活動とみる見方、コンパイラの例、"The death of a program happens when the programmer team possessing its theory is dissolved."、文書からの復活が "strictly impossible" だという主張の出典。対抗原理は David L. Parnas & Paul C. Clements『A Rational Design Process: How and Why to Fake It』(IEEE Transactions on Software Engineering, 1986) から。"When new programmers join the project they do not have to depend completely on the old staff for their information." の出典。 — [原典 ↗](https://doi.org/10.1016/0165-6074(85)90032-8)
- **関連:** [バス係数 (Bus Factor)](#バス係数-bus-factor) · [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) · [イーグルソンの法則 (Eagleson's Law)](#イーグルソンの法則-eaglesons-law) · [スライドではなく文章で (Narratives, Not Slides)](#スライドではなく文章で-narratives-not-slides) · [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection)

### テストオラクル問題 (Test Oracle Problem)

`§ 105` · 保守性

- **概念:** テストが誤った答えを捕まえられるのは、コードとは別に正しい答えを知っているものがあるときだけだ。そして多くのプログラムには、それがない。
- **心得:** 通ったテストは、何と照合したかを問う
- **メカニズム:** Elaine Weyuker は「プログラムのテストでよく持ち出される前提は、オラクルがあるというものだ」と指摘した。テストする人か何らかの仕組みが、出力が正しいかどうかを判定できるという前提だ。オラクルが存在しないか、出力の確認にテストする人が途方もない時間をかけなければならないなら、そのプログラムはテストできない。正しい答えを誰も言えないとき、テストの期待値はコードを動かした結果から取られやすい。そうなると、テストが記録するのはコードがすべきことではなく、コードがしていることになり、書いた時点ですでにあったバグはすべて通してしまう。実装から生成したテストは、とくにこうなりやすい。Chen、Cheung、Yiu は Weyuker を踏まえて「テストオラクルが手に入ることは、たいていの状況で現実的に望めない」と書き、メタモーフィックテストを提案した。通ったテストから次の入力を作り、出力どうしが満たすべき関係を満たしているかを確かめる。これならオラクルは要らない。
- **対立概念:** **本番を判定役にする** — 安くて取り消せる変更なら、一部に期間を限って出し、実際のトラフィックと SLO に照らして見るほうが、テストを書く人が思いつかなかった問題を拾える。
- **判断の指針:** 大事なものを守るテストは、期待値の出どころを言えるようにする。仕様、手計算、独立した別実装、その分野の専門家などだ。現在の出力をそのまま期待値にしたスナップショットテストや生成テストは、変化の検知器として扱い、コードが正しい証拠とはみなさない。オラクルがないところでは、どのみち成り立つはずのことを確かめる。不変条件、往復変換、関連する入力どうしの出力の関係などだ。監視の整った取り消せる変更なら、カナリアを確認手段にしてよい。手で作るオラクルは、取り消しが高くつく変更のためにとっておく。
- **出典:** Elaine J. Weyuker『On Testing Non-Testable Programs』(The Computer Journal, 1982)。"A frequently invoked assumption in program testing is that there is an oracle" と、オラクルがないか確認に途方もない時間がかかるプログラムをテスト不能とする定義の出典。T. Y. Chen, S. C. Cheung & S. M. Yiu『Metamorphic Testing: A New Approach for Generating Next Test Cases』(Technical Report HKUST-CS98-01, Hong Kong University of Science and Technology, 1998)。"the availability of test oracles is pragmatically unattainable in most situations" と、オラクルの要らないテストの出典。対抗原理は Alec Warner & Štěpán Davidovič「Canarying Releases」『The Site Reliability Workbook』(O'Reilly, 2018) から。カナリアを "a partial and time-limited deployment of a change in a service and its evaluation" とする定義の出典。 — [原典 ↗](https://doi.org/10.1093/comjnl/25.4.465)
- **関連:** [殺虫剤のパラドックス (Pesticide Paradox)](#殺虫剤のパラドックス-pesticide-paradox) · [ビヨンセ・ルール (Beyoncé Rule)](#ビヨンセルール-beyoncé-rule) · [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias) · [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [変更の初期故障 (Infant Mortality of Change)](#変更の初期故障-infant-mortality-of-change) · [ELIZA 効果 (ELIZA Effect)](#eliza-効果-eliza-effect)

### 致命的な三点セット (The Lethal Trifecta)

`§ 106` · セキュリティ

- **概念:** 非公開データを読めて、外から来た内容を取り込み、外へデータを送れる AI エージェントは、その内容を書いた誰にでも操られてデータを漏らしうる。
- **心得:** エージェントが読む文章は、書いた人からの指示だと思う
- **メカニズム:** LLM は内容の中にある指示に従う。しかも指示の重みを、それがどこから来たかで確実に区別することができない。だから Web ページでもメールでも issue でも、エージェントの前に文章を置ける人は、エージェントが触れる非公開データを集めて、手持ちの送信手段で外に出すよう指示できる。三つの能力はそれぞれ単独なら役に立つ。危険になるのは一つのセッションが三つともそろえたときで、利用者が出どころの違うツールを組み合わせた結果そうなることが多い。Simon Willison はこうした事例を何十件も集めている。ベンダーはたいてい持ち出しの経路をふさいで直したが、「これを 100% 確実に防ぐ方法は、まだわかっていない」。攻撃の 95% を捕まえると謳うフィルタでは穴はふさがらない。「Web アプリケーションのセキュリティでは、95% は明らかに落第点だ」。
- **対立概念:** **道具ではなく流れを縛る** — 役に立つアシスタントは三つを同時に要することが多い。Google DeepMind の CaMeL のような設計は、信頼できる利用者の依頼だけから手順を組み、データに権限の印をつけて三つとも残す。そうすれば、CaMeL が追跡する制御とデータの流れの範囲では、信頼できない内容がどの手順を実行するかを変えることも、ポリシーが禁じる先へ非公開データを送ることもできない。エージェントを自分で作るなら、能力を一つ外すよりこちらが合うこともある。ただし、こなせるタスクは減る。論文によれば、ベンチマーク AgentDojo で CaMeL は77%、防御なしのエージェントは84%だった。
- **判断の指針:** エージェントにツールをつなぐ前に、そのツールが三つのどれを足すかを書き出す。非公開データ、信頼できない内容、外へ送る手段(リンク、画像の読み込み、プルリクエスト、メールを含む)だ。一つのセッションに三つがそろったら、一つを外す。認証情報のないサンドボックスで閲覧させる、送信経路を断つ、外への送信は一件ずつ人が承認する、のどれかにする。プロンプトインジェクションのフィルタを対策として数えない。信頼できるデータだけを読むエージェントや、出力が手元から出ないエージェントには要らない。
- **実例:** 2025年5月、Invariant Labs の Marco Milanta と Luca Beurer-Kellner は、GitHub 公式 MCP サーバを通した攻撃を報告した。攻撃者は利用者の公開リポジトリに、プロンプトインジェクションを仕込んだ issue を立てる。利用者がエージェントに open な issue を見るよう頼むと、エージェントはそれを読み、利用者の非公開リポジトリのデータをコンテキストに取り込み、公開リポジトリへのプルリクエストに書き出してしまう。攻撃者はそこで読める。著者らは、この攻撃は "does not require the MCP tools themselves to be compromised" と強調し、"a fundamental architectural issue that must be addressed at the agent system level." だと書いている。 [記録 ↗](https://invariantlabs.ai/blog/mcp-github-vulnerability)
- **出典:** Simon Willison『The lethal trifecta for AI agents: private data, untrusted content, and external communication』(simonwillison.net, 2025)。三つの要素と "The only way to stay safe there is to avoid that lethal trifecta combination entirely." の出典。対抗原理は Edoardo Debenedetti ほか『Defeating Prompt Injections by Design』(arXiv, 2025) から。CaMeL が "explicitly extracts the control and data flows from the (trusted) query" し、信頼できないデータが "can never impact the program flow" とする出典で、タスク達成率（AgentDojo で77%、防御なしは84%）も同じ論文による。 — [原典 ↗](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- **関連:** [最小権限の原則 (Principle of Least Privilege)](#最小権限の原則-principle-of-least-privilege) · [ケルクホフスの原理 (Kerckhoffs's Principle)](#ケルクホフスの原理-kerckhoffss-principle) · [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) · [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias)

### 遅延コスト (Cost of Delay)

`§ 107` · 意思決定

- **概念:** 仕事は大きさや勘、声の大きさで並べられ、待たせた週ごとに失う価値は数えられない。だから一番価値のある仕事が、目立つだけの仕事の後ろで待たされることが多い。
- **心得:** 作る費用より先に、一週間待たせる費用を聞く
- **メカニズム:** たいていの仕事は待っている間に価値を失う。まだ入ってこない売上、閉じていく市場の窓、近づいてくる違約金の期日。工数や中身の決まっていない「優先度」で並べたバックログは、その損失について何も言わない。しかも、その損失を各自が頭の中で見積もると大きく食い違う。数字にすべきだと説いた Reinertsen は、その幅をこう言う。"The intuition of members of the same team typically differs by 50 to 1, so the real estimate surprises most team members." 遅延コストを数字にすれば、それを見込み期間で割る（CD3）ことで、限られた人手の一週間あたりに最も多くの価値を出す仕事が先に来る。価値だけ、大きさだけで並べてもこうはならない。
- **対立概念:** **開発時間の取り置き** — エンジニアリングの仕事に一件ずつ順位を勝ち取らせるのではなく、人手の取り分をルールで決めておく。Google は SRE の運用作業を時間の50%までに抑え、"Their remaining time should be spent using their coding skills on project work." としている。SRE 本は遅延コストの話をしていないが、本項の読みでは、決まった取り分があれば負債の返済のように一週間あたりの損が小さく見え、順位の上に来にくい仕事を守れる。
- **判断の指針:** バックログの上位について、一週間待たせるごとに失う額を見積り、その前提を数字の横に書く。それを見込み期間で割り、その順に着手する。幅のある大まかな見積りで構わない。狙いは正確さではなく、各自の見積りがどれだけ食い違っているかを表に出すことだ。効果が長期にわたる仕事のために、順位の外に一定の人手を残しておく。
- **実例:** Maersk Line は Global Customer Service System の要求それぞれに遅延コストをドルで付け、CD3 の順に着手した。その分布を見ると、最も価値が高く緊急な上位25%の要求は、下位25%より三桁大きな価値を持っていた。"Not ten times, or one hundred times, but a thousand times more valuable." [記録 ↗](https://blackswanfarming.com/black-swan-farming-using-cost-of-delay/)
- **出典:** Don Reinertsen への『Lean Magazine』のインタビュー (2012)。著書『The Principles of Product Development Flow』(Celeritas, 2009) の内容を語ったもので、"A cost-of-delay calculation establishes the value of time on the critical path of the project." と、直感が50対1も食い違うという話、仕事を "with the highest cost of delay per unit of scarce resource consumed." の順に並べるという話の出典。"If you only quantify one thing, quantify the Cost of Delay" は、Ben Linders による Joshua Arnold への InfoQ のインタビュー (2015) で Reinertsen の言葉として引かれたもの。CD3 は Joshua J. Arnold のサイト Black Swan Farming の『Cost of Delay Divided by Duration』による。"a prioritisation/scheduling method that maximises the value delivered in a given time period when you have limited capacity." の出典。対抗原理は Benjamin Treynor Sloss「Introduction」、Beyer, Jones, Petoff & Murphy 編『Site Reliability Engineering』(O'Reilly, 2016) とその「Ensuring a Durable Focus on Engineering」節から。運用作業を50%までに抑えるという出典で、これを順位づけに当てはめたのは本項の読みだ。Joshua J. Arnold, Özlem Yüce「Black Swan Farming using Cost of Delay」(2013 年に IEEE 形式の論文として書かれ、Arnold のサイト Black Swan Farming に再掲)。Maersk Line の事例の出典。 — [原典 ↗](https://leanmagazine.net/lean/cost-of-delay-don-reinertsen/)
- **関連:** [リトルの法則 (Little's Law)](#リトルの法則-littles-law) · [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) · [パレートの法則 (Pareto Principle)](#パレートの法則-pareto-principle) · [時間を固定し、スコープを変える (Fixed Time, Variable Scope)](#時間を固定しスコープを変える-fixed-time-variable-scope) · [最終責任時点 (The Last Responsible Moment)](#最終責任時点-the-last-responsible-moment) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail)

### 最終責任時点 (The Last Responsible Moment)

`§ 108` · 意思決定

- **概念:** 早く決めすぎると推測がそのまま設計として固まる。待ちすぎると選択肢が黙って消え、誰も決めないまま成り行きで決まってしまう。
- **心得:** 決定ごとの期限を知り、その手前で決める
- **メカニズム:** プロジェクトの初めはチームが最も物を知らない時期で、早い段階で決めると事実が出そろう前に視野が狭まる。決定を保留すれば、学びが追いつく時間ができる。だが保留中の決定には、誰も知らせてくれない期限がある。Poppendieck 夫妻は最終責任時点を "the moment at which failing to make a decision eliminates an important alternative." と定義する。契約が自動更新される、API が出て呼び出し元がつく、別のチームがある前提の上に作り始める。そうして選択肢は消える。"If commitments are delayed beyond the last responsible moment, then decisions are made by default, which is generally not a good approach to making decisions." 夫妻は、使い勝手の設計、レイヤ分け、コンポーネントのまとめ方のように早く決めたほうがよいものもあるとし、"A bias toward late commitment must not degenerate into a bias toward no commitment." とも書いている。
- **対立概念:** **最も責任ある時点** — Wirfs-Brock は、最終責任時点がいつなのか自分には見分けられないと書く。それを狙うと、いつでも考え直す時間があると思い込んでしまうという。だから、決めることで良い影響が出る時点が来たら決めるほうを選ぶ。その時点は、多くの場合もっと早く来る。
- **判断の指針:** 保留中の設計判断ごとに、選択肢を消してしまう出来事（契約の期日、インタフェースが固まるリリース、別チームがその上に作り始めること）を書き出し、その日付をカレンダーに入れる。その日になってからではなく、その前に決める。他の作業を止めている決定や、レイヤ分けのように後のすべてを形づくる決定を先送りする口実には使わない。
- **出典:** Mary & Tom Poppendieck『Lean Software Development: An Agile Toolkit』(Addison-Wesley, 2003) 第3章「Tool 8: The Last Responsible Moment」(pp. 57–59)。定義、「decisions are made by default」、決めないことへの偏りへの警告の出典。用語は Lean Construction Institute の造語だと同書が書いている。「最も責任ある時点」は Rebecca Wirfs-Brock「Agile Architecture Myths #2 Architecture Decisions Should Be Made At the Last Responsible Moment」(2011)。 — [原典 ↗](https://ptgmedia.pearsoncmg.com/images/9780321150783/samplepages/0321150783.pdf)
- **関連:** [タイプ 1／タイプ 2 の意思決定 (Type 1 vs Type 2 Decisions)](#タイプ-1タイプ-2-の意思決定-type-1-vs-type-2-decisions) · [YAGNI (YAGNI)](#yagni-yagni) · [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay) · [反対してもコミットする (Disagree and Commit)](#反対してもコミットする-disagree-and-commit)

### プレモーテム (Pre-Mortem)

`§ 109` · 意思決定

- **概念:** すでに決まった計画に疑問を持つ人は、黙っていることが多い。失敗はもう起きたことにして、その理由を説明してもらうと、疑問が表に出てくる。
- **心得:** 計画はもう失敗したと考え、理由を見つけた人が賢い場にする
- **メカニズム:** 普通の計画レビューには、Klein の言う "silent pressure in these meetings not to surface doubts that might disturb the team's harmony" がある。人は "for fear of being impolitic"、ふだんなら問題として口にしないことを胸にしまう。Klein の HBR 記事は冒頭の段落で "too many people are reluctant to speak up about their reservations during the all-important planning phase." と書いている。プレモーテムは前提を入れ替える。リーダーが計画は失敗したと告げ、なぜかを尋ねる。Klein の言葉では "The pre-mortem reverses this dynamic—people show how smart they are by the quality of the issues that they raise." 誰かが話す前に各自で理由を書かせれば、上の立場の一人がリストを決めてしまうことも防げる。Klein が紹介する大学生178人の研究では、架空の計画について、計画を批評した組や長所と短所を挙げた組に比べ、プレモーテムの組で計画への自信が最も大きく下がった。測ったのは自信で、計画がうまくいったかどうかではない。Klein の HBR 記事は、未来の出来事を起きたことにして考えると "increases the ability to correctly identify reasons for future outcomes by 30%" と書く。だが元になった1989年の研究が測ったのは、結果を確実なものとして示したときに挙がる理由の数と種類で、その理由が正しいかどうかは測っていない。
- **対立概念:** **行動を優先する** — どの計画でも失敗探しをすると、慎重になりすぎる。Klein 自身、プレモーテムは "tend to encourage risk aversion" と書いている。安く戻せる一歩なら、失敗を想像するより試したほうが多くを学べる。
- **判断の指針:** 失敗すると痛いプロジェクトでは、キックオフで計画の説明が終わったら、このプロジェクトは失敗したとチームに告げる。各自に二分間、一人で理由を書かせ、それから一人一つずつ順に、リストが尽きるまで読み上げてもらう。上位のいくつかには担当者と計画の変更を割り当てる。小さく戻せる変更ではやらない。出して様子を見るほうが安い。
- **出典:** Gary Klein「Performing a Project Premortem」『Harvard Business Review』(2007年9月号)。手法の出典。Gary Klein「The Pre-Mortem Method」『Psychology Today』(2021) は手順と学生の研究についての本人による詳しい説明で、"silent pressure" の一文と "The pre-mortem reverses this dynamic" の出典。リスク回避への警告は Gary Klein「Double-Barreled Pre-Mortems」『Psychology Today』(2025)。30%という数字の元になった研究は Deborah J. Mitchell, J. Edward Russo & Nancy Pennington「Back to the future: Temporal perspective in the explanation of events」『Journal of Behavioral Decision Making』2 (1989)。測ったのは理由の数と種類で、正しさではない。カウンターの名前は Amazon「Leadership Principles」(amazon.jobs) の Bias for Action から。"Many decisions and actions are reversible and do not need extensive study." の出典。 — [原典 ↗](https://hbr.org/2007/09/performing-a-project-premortem)
- **関連:** [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) · [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [マーフィーの法則 (Murphy's Law)](#マーフィーの法則-murphys-law) · [心理的安全性 (Psychological Safety)](#心理的安全性-psychological-safety)

### 厄介な問題 (Wicked Problems)

`§ 110` · 意思決定

- **概念:** 問題によっては、何が問題かを見極めることと解決策を選ぶことが同じ作業になる。だから設計を始める前に要求を固めることはできず、ここで終わりという地点もない。
- **心得:** 解くたびに問題が変わるなら、問題の書き方は関門でなく下書きだ
- **メカニズム:** Rittel と Webber は、方程式を解く、五手で詰めるといった「飼いならされた（tame）」問題と、「厄介な（wicked）」問題を対比した。前者は目的がはっきりしていて、解けたかどうかもはっきりしている。後者には公共政策の問題のほぼすべてが含まれる。厄介な問題では "The information needed to understand the problem depends upon one's idea for solving it" であり、だから "The formulation of a wicked problem is the problem!" となる。"understand the problems or the mission" から始まる段階的な手法は、まず理解し、それから解けると仮定している。厄介な問題では "one cannot first understand, then solve." しかも "Wicked problems have no stopping rule"。作業が終わるのは時間か金か根気が尽きたからで、問題が終わったと告げるからではない。関係者の多いプロダクトや組織の問いは、案を出すたびに皆の言う要望が変わり、こうなることがある。
- **対立概念:** **まず問題を理解する** — Pólya の方法は "You have to understand the problem." で始まり、計画を立てる前に "What is the unknown?" と問う。バグや移行、レイテンシの目標のような技術の仕事の多くは、先に未知のもの、与えられたもの、条件を書き出すことで解けるようになる。そうした仕事を「厄介な問題」と呼ぶのは、その手順を飛ばす言い訳になる。
- **判断の指針:** 要求を書く前に二つ確かめる。誰かが解決策を出すたびに問題の書き方が変わるか。解けたと判定できるテストがないか。両方とも当てはまるなら、要求を先に固めようとしない。意見の違う人を同じレビューに集め、小さな版を早く見せ、いつやめるかを先に決めておく。問題のほうは終わりを教えてくれない。どちらかが当てはまらないなら、飼いならされた問題として扱い、問題記述を書く。
- **出典:** Horst W. J. Rittel & Melvin M. Webber「Dilemmas in a General Theory of Planning」『Policy Sciences』4 (1973), 155–169。飼いならされた問題と厄介な問題の区別、厄介な問題の十の性質の出典。George Pólya『How to Solve It』(Princeton University Press, 1945)。計画を立てる前に問題を理解するという、カウンターの出典。 — [原典 ↗](https://doi.org/10.1007/BF01405730)
- **関連:** [XY問題 (XY Problem)](#xy問題-xy-problem) · [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail) · [銀の弾丸はない (No Silver Bullet)](#銀の弾丸はない-no-silver-bullet)

### 大半のアイデアは失敗する (Most Ideas Fail)

`§ 111` · 意思決定

- **概念:** 大手 Web 企業のオンライン対照実験では、チームが自分たちでふるいにかけた後のアイデアでも、測ってみると大半は効果がないか逆効果で、どれがそうかを専門家が事前に見分けるのも苦手なことが多い。
- **心得:** 気に入っている案ほど、たぶん外れる仮説として扱う
- **メカニズム:** どの機能も、誰かが価値があると信じたから作られる。それを承認するレビューも同じ信念で動く。Microsoft がアイデアをオンラインの対照実験で測ると "only about 1/3 of ideas improve the metrics they were designed to improve" だった。測らずに十のアイデアを出したチームは、およそ三分の一が良く、三分の一が変化なし、三分の一が悪い結果になり、全体の価値は小さいと著者らは見積もる。実験は自信のない案ほど行われやすいが、論文によれば新機能をすべて評価していた Amazon でも成功率は50%を下回った。しかも測らなければ誰も気づかない。"For most ideas, the change in key metrics will be too small to detect over time." 勘で当てようとしても当たらない。"It is humbling to see how bad experts are at estimating the value of features (us included)." 著者らが自分たちの A/B テスト八件の結果を当てさせた調査では、200件を超える回答のうち、六件以上当てた人は一人もいなかった。
- **対立概念:** **確信への賭け** — 対照実験にそもそもかけられない決定もある。同じ論文は、実験が向くのは戦略の実行で戦略の立案ではなく、"not suited for assessing a major change in business models, a large merger or acquisition" だという Davenport の指摘に同意し、測るのが "non-economical" な場合があることも認めている。本項の読みでは、そこでは誰かが判断で決めるしかない。
- **判断の指針:** 作る前に、そのアイデアで動かしたい指標とその幅を書いておき、フラグの裏に置いてランダムに選んだ一部の利用者に出す。指標が動かなければ、チームがどれだけ自信を持っていても捨てるか作り直す。ランダムに割り振れないとき（トラフィックが少ない、長期の賭け、戻せない変更）はそう明記し、測ったふりをせずに判断で決める。
- **出典:** Ronny Kohavi ほか『Online Experimentation at Microsoft』(Microsoft ThinkWeek, 2009)。"only about 1/3 of ideas improve the metrics they were designed to improve" と、良い・変化なし・悪いがそれぞれ三分の一という見積り、A/B テスト八件の調査の出典。対抗原理は同じ論文の 6.7 節による。Thomas H. Davenport『How to Design Smart Business Experiments』(2009, 論文での引用による) の、実験は戦略の立案に向かないという指摘に同意し、"not measurable" と "non-economical to measure" を分けている。それを判断で決めてよい根拠と読むのは本項の解釈で、論文の主張ではない。 — [原典 ↗](https://exp-platform.com/Documents/ExPThinkWeek2009Public.pdf)
- **関連:** [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) · [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) · [トワイマンの法則 (Twyman's Law)](#トワイマンの法則-twymans-law) · [遅延コスト (Cost of Delay)](#遅延コスト-cost-of-delay) · [ワーキング・バックワーズ (Working Backwards)](#ワーキングバックワーズ-working-backwards) · [厄介な問題 (Wicked Problems)](#厄介な問題-wicked-problems) · [最適化者の呪い (Optimizer's Curse)](#最適化者の呪い-optimizers-curse)

### キングマンの公式 (Kingman's Formula)

`§ 112` · 性能

- **概念:** サーバの稼働率が 100% に近づくほど、仕事がその前で待つ時間は急に伸びる。到着と処理のばらつきは、その伸びをさらに大きくする。
- **心得:** 誰かが答えを待つところには、余裕を残す
- **メカニズム:** 単一サーバの待ち行列 (G/G/1) の平均待ち時間について、Kingman の近似式は **E(Wq) ≈ (ρ/(1−ρ)) · ((ca² + cs²)/2) · τ** となる。ρ は稼働率、ca と cs は到着間隔と処理時間の変動係数、τ は平均処理時間だ。三つの因子の頭文字から VUT 式とも呼ばれる。効いてくるのは稼働率の項で、ρ/(1−ρ) は 80% で 4、90% で 9、95% で 19 になる。ほかが同じなら、90% から 95% に上げるだけで待ち時間はほぼ倍になる。この倍率も式そのものも、サーバが一台の場合の話だ。複数のサーバが一つの待ち行列を分け合うなら、もっと高い稼働率まで待ちは短いままで、そこから伸び始める。ばらつきの項は掛け算で効くので、到着の偏りや仕事の大きさの不揃いは、どの負荷でも待ちを長くする。この近似はおおむね正確で、飽和に近い系ほどよく合う。リトルの法則は L = λW を言うだけで、W がなぜ伸びるかは言わない。キングマンの公式はその伸びがどこから来るかを示す。同じ計算はおそらく人にも当てはまり、予定が埋まりきったチームでは新しい依頼がどれも待たされがちになる。これはモデルからの推論で、Kingman が測ったものではない。
- **対立概念:** **余裕にも金がかかる** — 余らせた容量は、使われなくても費用がかかる。だから予算を持つ側は稼働率を上げようとし、それが正しいことも多い。Google の SRE 本は "Efficient use of resources is important any time a service cares about money." と書き、容量の確保がサービスの総費用を大きく左右すると見ている。答えが遅くなっても損が小さいところでは、詰めて回して浮いたお金をもっと大事な仕事に回せる。
- **判断の指針:** レイテンシが問題になるもの（サービス、共有のビルドランナー、オンコール担当）には、飽和より下に稼働率の上限を決める。サーバが一台、担当が一人ならかなり下に置き、代わりの利く担当が何人もいるプールなら、もっと満杯に近づけて回してよい。上限を超えたら容量を足すか負荷を捨てる。レイテンシが跳ねてからでは遅い。ばらつきも減らす。仕事を小さく揃えれば、同じ負荷でも待ちは短くなる。上限は、答えが遅くなる損と遊ばせる容量の費用を比べて決め、待ちの安いところでは上げる。
- **実例:** 2026年2月、DNSimple は権威 DNS サーバ erldns のバージョン10を紹介した。スケジューラの稼働率が 90% を超えると、サーバは仕事を受け付ける速さを落とす。記事はなぜ 100% を目指さないのかと問い、キングマンの公式で答えている。待ち行列のレイテンシは稼働率に対して双曲線的に伸びるので、上限を 90% に置くのはレイテンシの崖から距離を取るための意図的なトレードオフだという。 [記録 ↗](https://blog.dnsimple.com/2026/02/erldns-v10-release/)
- **出典:** J. F. C. Kingman『The single server queue in heavy traffic』(Mathematical Proceedings of the Cambridge Philosophical Society, 1961)。単一サーバの待ち行列の平均待ち時間について、重負荷での近似を示した出典。Beyer, Jones, Petoff & Murphy 編『Site Reliability Engineering』(O'Reilly, 2016) の Introduction の「Efficiency and Performance」。カウンターの、資源を効率よく使えという圧力の出典。 — [原典 ↗](https://doi.org/10.1017/S0305004100036094)
- **関連:** [リトルの法則 (Little's Law)](#リトルの法則-littles-law) · [制約理論 (Theory of Constraints)](#制約理論-theory-of-constraints) · [スケールの裾野 (The Tail at Scale)](#スケールの裾野-the-tail-at-scale) · [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) · [メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)](#メイカーの時間割マネージャーの時間割-makers-schedule-managers-schedule) · [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)

### メイカーの時間割、マネージャーの時間割 (Maker's Schedule, Manager's Schedule)

`§ 113` · 組織

- **概念:** ものを作る人には途切れない長い時間が要る。一時間刻みで回る予定表は、その時間を使えないほど細かく切ってしまう。
- **心得:** 会議の代償は、一時間ではなく壊す時間のまとまりで数える
- **メカニズム:** Paul Graham は一日の使い方を二つに分ける。「マネージャーの時間割は上司のためのものだ」。一日は一時間ごとに区切られ、会議は枠がひとつ埋まるだけだ。プログラムを書いたり文章を書いたりするメイカーは、ふつう少なくとも半日単位で時間を使いたがる。難しい仕事は、動き出すまでに長い助走が要るからだ。メイカーにとっては「会議がひとつあるだけで午後がまるごと吹き飛ぶ。午後が二つに割れ、どちらも難しいことをするには短すぎるからだ」。どちらの時間割も間違いではない。「どちらの時間割も、それだけならうまくいく。問題は両者がぶつかったときに起きる」。会議を入れる側には自分の予定表の一時間しか見えないので、メイカーの損は数えられないまま終わりがちだ。Google のコードレビューのガイドも、レビューする側に同じ線を引いている。"If you are in the middle of a focused task, such as writing code, don’t interrupt yourself to do a code review."
- **対立概念:** **ラインを止めて対処する** — トヨタは、問題が起きたら誰でもラインを止められるようにして、問題を後工程に溜めずにその場で扱う。メイカーのまとまった時間を同じように守りすぎるチームは、止まっている仲間や欠陥を、その後ろで待たせてしまうことがある。
- **判断の指針:** 会議は一日の端に寄せるか、決まった曜日にまとめる。作る人には、会議のない半日以上のまとまりを残す。メイカーの予定を押さえる前に、取る一時間ではなく壊すまとまりを数える。障害対応はすぐ答える。レビューを待っているチームメイトには、次の区切りで、遅くとも一日以内に答える。
- **実例:** Pinterest のプロダクトエンジニアリング組織は、火曜から木曜まで、エンジニアの予定表に 9 時から 17 時の会議禁止枠を入れる「週三日は会議なし」を試した。約100日後、マネージャーにはとても好意的な声が届き、調査でも大半のエンジニアが同じ意見だった。月曜と金曜の会議がよくはみ出すという声もあった。その後、Pinterest のほかのエンジニアリング組織もいくつか同じやり方を取り入れた。 [記録 ↗](https://bthdonohue.com/2018/05/02/three-day-no-meeting-schedule-for-engineers.html)
- **出典:** Paul Graham『Maker's Schedule, Manager's Schedule』(paulgraham.com, 2009年7月)。二つの時間割と、会議ひとつがメイカーに負わせる代償の出典。Google「Speed of Code Reviews」『Google Engineering Practices Documentation』は、集中している作業をレビューのために中断しないこと、そして一営業日以内に答えることの出典。Pinterest の事例は Brian Donohue「Three day no-meeting schedule for engineers」(2018 年。Pinterest のエンジニアリングブログに載り、本人のサイトに転載)。対抗原理はトヨタのアンドンで、出典はトヨタ自動車『Toyota Production System』(global.toyota)。 — [原典 ↗](https://paulgraham.com/makersschedule.html)
- **関連:** [パーキンソンの法則 (Parkinson's Law)](#パーキンソンの法則-parkinsons-law) · [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) · [リトルの法則 (Little's Law)](#リトルの法則-littles-law) · [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line)

### マクナマラの誤謬 (McNamara Fallacy)

`§ 114` · 意思決定

- **概念:** 判断は数えられるものに寄っていき、やがて数えられないものは存在しないかのように扱われる。
- **心得:** 数えられないものも、数字の横に名前を書いておく
- **メカニズム:** Daniel Yankelovich は 1971 年の講演で、これを四つの段階で示した。「第一段階は、簡単に測れるものを測ることだ。それ自体は、その範囲では問題ない」。次に「第二段階は、簡単に測れないものを無視するか、適当な数値を与えることだ」。そして「第三段階は、簡単に測れないものは実はあまり重要でないと決めてかかることだ」。最後に「第四段階は、簡単に測れないものは実は存在しないと言うことだ」。彼はこの行き着く先を自殺行為と呼び、Robert McNamara の名をとって名づけ、米国のベトナムでの経験を挙げた。数字は集めやすく、比べやすく、会議で守りやすい。信頼、士気、コードの状態についての判断はそうではないので、黙っていると負けがちだ。グッドハートの法則とは違う。あちらは数字が操作される。こちらは数字が正直でも、外したものから害が出る。
- **対立概念:** **それでも測る** — 測れないように見えるものの多くは粗くなら測れる。粗い数字でも、確かめていない勘よりは多くを教えてくれる。Hubbard は、何かが測れないという思い込みは誤解に基づいていると論じる（『How to Measure Anything』2007年）。
- **判断の指針:** ダッシュボードで判断するときは、ダッシュボードに出てこないが大事なもの（利用者の信頼、オンコールの負担、コードの健全さなど）を書き出し、少なくとも一つは直接見たものかアンケートを数字の横に置く。SPACE の著者も、開発者の生産性は単一の指標や次元では測れないと書いている。一つのエンドポイントのレイテンシのように、狭くて計測が行き届いた問いなら数字だけで足りる。
- **出典:** Daniel Yankelovich『The New Odds』(Sales Executives Club of New York の Marketing Strategy Conference での講演, 1971)。四つの段階と名前の出典。よく見る『Corporate Priorities』(1972) は、この講演で紹介される彼の会社の調査プログラムの名前だ。四つの段階は講演そのものにある。リンク先は Ryan Madden が公開した書き起こし (2026) で、本人によれば UCSD の図書館アーカイブから元の書き起こしを入手し、著作権者の許可を得て載せている。ページからはその写しの PDF にもリンクしている。ネットで見つかった講演の全文はこれだけだ。Douglas W. Hubbard『How to Measure Anything: Finding the Value of "Intangibles" in Business』(Wiley, 2007)。測れないように見えるものの多くは測れるという、カウンターの主張の出典。Nicole Forsgren, Margaret-Anne Storey, Chandra Maddila, Thomas Zimmermann, Brian Houck, Jenna Butler「The SPACE of Developer Productivity」(『ACM Queue』19(1), 2021)。開発者の生産性は単一の指標や次元では測れないという指摘の出典。 — [原典 ↗](https://ryanmadden.net/the-new-odds-transcript/)
- **関連:** [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) · [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) · [トワイマンの法則 (Twyman's Law)](#トワイマンの法則-twymans-law)

### トワイマンの法則 (Twyman's Law)

`§ 115` · 認知

- **概念:** それほど大きな本物の効果がめったにない場で指標が驚くほど大きく動いたら、本当の効果より、計測か分析のバグであることのほうが多い。
- **心得:** 意外な数字は、確かめるまでバグ報告として扱う
- **メカニズム:** よく知られた言い方では「面白く見える数字、変わって見える数字は、たいてい間違っている！」。Kohavi らはベイズの定理で説明する。大当たりはまれだ。実験結果が平均 0、標準偏差 0.25% に分布しているなら、ユーザーあたりセッション数の +2.0% は平均から標準偏差 8 個分も外れている。統計的に有意でも、計測の誤りのようなバグである可能性のほうが高い。有意水準 5%、検出力 80% で、本物の大当たりが 500 回に 1 回なら、有意な結果が本当に効いている確率は 3.1% まで下がる。人の確かめ方も偏っている。肩入れした機能の悪い結果は疑うのに、良い結果は祝ってしまう。だから自分に都合のよい誤りほど長く生き残る。
- **対立概念:** **ささいな変更が大きく効くこともある** — 同じ論文のルール1。ささいな変更が主要な指標を大きく動かすことがある。Bing のフォントの色の変更は年間1000万ドル以上の価値があった。大きな勝ちをすべてバグ扱いするチームは、それを見つける安くて当たりにくい実験をやめてしまう。
- **判断の指針:** 過去の実験よりはるかに良い、あるいは悪い結果が出たら、発表を止めてまず配管を確かめる。指標がどう記録されているか、変更が記録される中身を変えていないか、分析が同じものどうしを比べているか。そのうえで新しいサンプルで再現する。予想どおりのふつうの動きには、ここまでしなくてよい。
- **実例:** MSN で新しいオートサジェストのアルゴリズムを試した実験は、大成功に見えた。MSN から Bing に送られる検索が劇的に増えたからだ。この法則に従って調べると、新しいコードは利用者が候補を選ぶたびに実質二回検索を投げていて、そのうち一回は必ずブラウザが切っていた。 [記録 ↗](https://exp-platform.com/Documents/2014%20experimentersRulesOfThumb.pdf)
- **出典:** Tony Twyman のものとされる言い伝え（フォークロア）で、A. S. C. Ehrenberg『The Teaching of Statistics: Corrections and Comments』(Journal of the Royal Statistical Society, Series A, 1975) を経て伝わった。Ron Kohavi, Alex Deng, Roger Longbotham & Ya Xu『Seven Rules of Thumb for Web Site Experimenters』(KDD, 2014) に記録されている。言い回し、ベイズによる説明、事例の出典。 — [原典 ↗](https://exp-platform.com/Documents/2014%20experimentersRulesOfThumb.pdf)
- **関連:** [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail) · [マクナマラの誤謬 (McNamara Fallacy)](#マクナマラの誤謬-mcnamara-fallacy) · [最適化者の呪い (Optimizer's Curse)](#最適化者の呪い-optimizers-curse)

### 心理的安全性 (Psychological Safety)

`§ 116` · 組織

- **概念:** チームが学べるのは、メンバーが間違いを認め、助けを求め、異を唱えるときだ。人がそうしやすくなるのは、そうしても安全だと信じているときだ。
- **心得:** 「間違えた」「知らない」を言いやすくしておく
- **メカニズム:** Amy Edmondson はチームの心理的安全性を「このチームでは対人関係のリスクを取っても安全だという、メンバーが共有する信念」と定義した。質問する、ミスを報告する、計画に異を唱える。どれも同僚の前で無知に見えたり面倒な人に見えたりするリスクがある。そのリスクが高く感じられると人は黙りがちで、チームはまさに必要だった情報を失う。製造業の会社の51チームを調べた研究では、心理的安全性は学習行動と結びつき、学習行動が心理的安全性とチームの成果をつないでいた。
- **対立概念:** **説明責任の実感** — Higgins らがニューヨーク市の公立学校545校を3年間追った研究では、成果が最も高かったのは心理的安全性が相対的に低く、説明責任の実感が相対的に高い学校だった。Edmondson のモデルが言う両方とも高い学校ではない。彼らは心理的安全性を「ひとつまみのイースト」にたとえる。成果が伸びないときは、居心地を足す前に、共有の目標への説明責任を上げる（Academy of Management Discoveries, 2022年）。
- **判断の指針:** まずリーダーがやって見せる。自分のミスと分からないことを口に出し、決める前に反対意見を求め、悪い知らせには知らせた人に礼を言って仕組みを直す。水準と締切は動かさない。心理的安全性は声を上げられることであって、基準を下げることではない。Edmondson 本人も「心理的安全性だけをつくるなら、それはコンフォートゾーンをつくっているにすぎない」と言う。
- **実例:** Google の re:Work にある、Project Aristotle という名のチームの効果性の研究のガイド（2015年初出）によれば、研究者は180チームを調べ、大事なのは誰がチームにいるかより、チームがどう一緒に働くかだとわかった。重要な順に挙げた五つの要素の一番目が心理的安全性で、定義には Edmondson の言葉を使っている。 [記録 ↗](https://rework.withgoogle.com/intl/en/guides/understand-team-effectiveness)
- **出典:** Amy C. Edmondson『Psychological Safety and Learning Behavior in Work Teams』(Administrative Science Quarterly, 1999)。定義と、51チームを対象にした現場研究の出典。「コンフォートゾーン」の警告は、Harvard Business School の採用サイトにある Q&A「Leading in Tough Times: HBS Faculty member Amy C. Edmondson on Psychological Safety」での Edmondson の答え（「Does Creating Psychological Safety Undermine Accountability?」の項）。対抗原理は M. Higgins, Shoshana R. Dobrow, J. M. Weiner & Haiyang Liu『When is psychological safety helpful in organizations? A longitudinal study』(Academy of Management Discoveries, 2022) から。"the best conditions for fostering organizational performance occur when psychological safety is relatively low and felt accountability is relatively high." の出典。 — [原典 ↗](https://doi.org/10.2307/2666999)
- **関連:** [非難なきポストモーテム (Blameless Postmortem)](#非難なきポストモーテム-blameless-postmortem) · [ブレイントラスト (権限を持たない助言) (Braintrust (Notes Without Authority))](#ブレイントラスト-権限を持たない助言-braintrust-notes-without-authority) · [プレモーテム (Pre-Mortem)](#プレモーテム-pre-mortem) · [ハンロンの剃刀 (Hanlon's Razor)](#ハンロンの剃刀-hanlons-razor) · [マム効果 (Mum Effect)](#マム効果-mum-effect)

### エンドツーエンド原理 (End-to-End Arguments)

`§ 117` · 分散システム

- **概念:** 端点でしか完全に正しく作れない機能は、どのみち端点で作ることになる。下の層に作り込んでも、ほとんどはコストが増えるだけだ。
- **心得:** データは通り道だけでなく、使う場所で確かめる
- **メカニズム:** Saltzer, Reed, Clark はこう書いた。「問題の機能は、通信システムの端点に立つアプリケーションの知識と助けがあって初めて、完全かつ正しく実装できる」。例に挙げたのは、ファイルを慎重に転送する場面だ。ネットワークがパケットを一つも壊さなくても、ディスクやバッファや転送プログラムがファイルを壊すことはある。だからアプリケーションは結局、受け取った側でファイル全体のチェックサムを比べ、合わなければやり直す。そうするなら、ネットワークが高めた信頼性は、やり直しの回数を減らすだけだ。MIT では実際にこれが起きた。ゲートウェイ間の区間ごとにパケットのチェックサムを確かめるネットワークで、ゲートウェイの一台がバッファ間のコピー中に、約百万バイトに一度、2バイトの順番を入れ替えていた。アプリケーションのプログラマはネットワークが確実に届けてくれると思い込んでいた。そのゲートウェイを何度も通ったオペレーティングシステムのソースファイルの一部が壊れ、持ち主は古い印刷リストと手で見比べて直した。論文は同じ議論を暗号化、重複の除去、配達の確認、クラッシュからの回復にも当てはめる。下の層にも役目はあるが、「これらの機能を支える低レベルの仕組みは、性能の改善としてしか正当化されない」。共有された下の層に機能を入れると、それを必要としないアプリケーションまで代価を払うことになる。
- **対立概念:** **ネットワークの中に置くしかない機能** — 端点どうしが信頼し合えなくなると、ファイアウォールのように一方の端点に逆らって働く機能が出てくる。Blumenthal と Clark によれば、そうした中間の要素はアプリケーションが自分から組み込むとは期待できないので、ネットワークの「中」に置くしかない。「互いに信頼し合う利用者が透明なネットワークにつながる」という初期のインターネットの姿は、彼らの言葉では「永遠に失われた」（ACM TOIT, 2001年）。
- **判断の指針:** 完全性の確認、重複の排除、暗号化は、データを持つアプリケーションに置く。オブジェクト全体のハッシュを受け取り側で比べる。冪等キーは書き込みが着地する場所で確かめる。暗号化はプロキシではなく読み手のところで解く。TCP のチェックサムやキューの配達保証のような下の層の仕組みは、失敗を減らすものとして扱い、正しさの証明とは考えない。下の層に仕組みを足すのは、端から端までのやり直しが遅すぎる、または多すぎると測って分かったときと、ファイアウォールのように端点に逆らって働かせる必要があるときだけにする。
- **出典:** J. H. Saltzer, D. P. Reed & D. D. Clark『End-to-End Arguments in System Design』(ACM Transactions on Computer Systems 2(4), 1984。初出は Second International Conference on Distributed Computing Systems, 1981)。原理、ファイル転送の例、MIT のゲートウェイの件、引用の出典。対抗原理は Marjory S. Blumenthal & David D. Clark『Rethinking the Design of the Internet: The End-to-End Arguments vs. the Brave New World』(ACM Transactions on Internet Technology 1(1), 2001) から。 — [原典 ↗](https://web.mit.edu/Saltzer/www/publications/endtoend/endtoend.pdf)
- **関連:** [二人の将軍問題 (Two Generals Problem)](#二人の将軍問題-two-generals-problem) · [リーキー・アブストラクション (Law of Leaky Abstractions)](#リーキーアブストラクション-law-of-leaky-abstractions) · [分散コンピューティングの誤謬 (Fallacies of Distributed Computing)](#分散コンピューティングの誤謬-fallacies-of-distributed-computing) · [輪廻の輪 (Wheel of Reincarnation)](#輪廻の輪-wheel-of-reincarnation) · [インセンティブ両立性 (Incentive Compatibility)](#インセンティブ両立性-incentive-compatibility)

### 最小パワーの原則 (Rule of Least Power)

`§ 118` · 保守性

- **概念:** データ、設定、ルールを書く言語が強力になるほど、ほかのものがそれを分析し、変換し、再利用することは難しくなる。
- **心得:** まずデータとして書き、足りなくなってからコードにする
- **メカニズム:** W3C の TAG（技術アーキテクチャグループ）は所見『The Rule of Least Power』で「強力な言語は情報の再利用を妨げる」と述べる。言語には幅がある。HTML やデータベースの中身のような純粋な記述から、アクセス制御リストや正規表現のような限られた論理を経て、Java や C のような命令型でチューリング完全な言語まで並ぶ。強さの代わりに失うものがある。「チューリング完全な言語のプログラムが何をするかは、ふつう実際に動かしてみないと分からない」。単純で宣言的な形で書かれた情報は、作者が想定しなかった道具でも見た目を変え、索引を作り、分析できる。所見は、RDF で公開された気象データと、同じデータを載せた Java アプレットを比べる。前者は利用者が表にし、平均をとり、グラフにできる。後者だと、検索エンジンはほかに手がかりがなければ、気象のデータかどうかさえ分からない。強力でない言語はふつう安全にしやすく、残るセキュリティの問題も見つけやすい。
- **対立概念:** **プログラムで書く設定を受け入れる** — Google で Borg、Omega、Kubernetes を作った著者たちによれば、設定管理の仕組みは「やがてチューリング完全になる」設定用の独自言語を作りがちで、その言語はデバッガや単体テストの枠組みのような道具が弱い。彼らの答えは、プログラムで書く設定は避けられないと受け入れることだ。データは JSON や YAML のような単純な形式に置き、それを変えるのは本物のプログラミング言語でやる（ACM Queue, 2016年）。
- **判断の指針:** 設定、ポリシー、公開するデータは、素の JSON やスキーマで検証する YAML のような宣言的な形式から始め、一段ずつ上げる。汎用言語の前に、CEL のような制限された式言語や正規表現を検討する。宣言的なファイルに、取り決めだけで条件分岐やループやテンプレートを持ち込み始めたら、そこで止めて、制限された言語か汎用言語かを意図して選ぶ。形式がなし崩しに言語になっていくのを放っておかない。本当にプログラムであるロジックはコードに書く。
- **出典:** Tim Berners-Lee & Noah Mendelsohn 編『The Rule of Least Power』(W3C TAG Finding, 2006年2月23日)。原則、言語の幅、気象データの例、引用の出典。Berners-Lee『Axioms of Web Architecture』(1998) の Principle of Least Power をもとにしている。対抗原理は Brendan Burns, Brian Grant, David Oppenheimer, Eric Brewer & John Wilkes『Borg, Omega, and Kubernetes』(ACM Queue 14(1), 2016) から。 — [原典 ↗](https://www.w3.org/2001/tag/doc/leastPower.html)
- **関連:** [KISS の原則 (KISS Principle)](#kiss-の原則-kiss-principle) · [最小権限の原則 (Principle of Least Privilege)](#最小権限の原則-principle-of-least-privilege) · [輪廻の輪 (Wheel of Reincarnation)](#輪廻の輪-wheel-of-reincarnation)

### 輪廻の輪 (Wheel of Reincarnation)

`§ 119` · システム

- **概念:** 主プロセッサから仕事を一つ引き取るために足したハードウェアは、安い機能追加を一段ずつ重ね、やがてそれ自体が汎用の計算機になる。するとその計算機に補助装置が付くか、仕事が主プロセッサに戻されるかして、同じ循環がもう一周始まる。
- **心得:** 補助装置への安い追加は、二台目の計算機への一歩と考える
- **メカニズム:** 1967年半ば、Myer と Sutherland はタイムシェアリングの計算機 SDS-940 につなぐ研究用ディスプレイの仕様を作り始めた。論文はその循環を一段ずつたどる。いちばん単純なディスプレイは、PDP-1 につないだ DEC Type 30 のように計算機本体のレジスタから点を打つだけで、そのあいだプロセッサは表示にかかりきりになる。「もう少しお金を出せば、ディスプレイ用のデータチャネルが買える」。これでプロセッサは手が空く。次に、チャネルが自分で画面を書き直せるようにジャンプ命令を足す。回路記号のように繰り返す部品を描くためにサブルーチンを足す。続いてプッシュダウンスタック、ライトペンやボタンに反応する条件分岐、番地を指定するロードとストアを足し、最後には割り込みの仕組みまで足す。割り込みについては「ここまでの出費を考えれば、大した額ではないはずだ」。どの段も実際の問題を解き、ほとんどの段が「もう少しお金を出せば」手に入る。そして「表示チャネルを作り込んでいった結果、それ自体がディスプレイ付きの汎用プロセッサになった」。「つまり、輪廻の輪をちょうど一周したのだ」。二周目も同じように始まる。新しいプロセッサの能力の大半は遊んでいて、静止した画面の書き直しに汎用プロセッサを縛るのはもったいない。だからそこにチャネルを足す。「ディスプレイプロセッサは単純に始まり、育って完全な計算機になる。すると二台目のプロセッサを産み、それがまた育ち始める」。著者らは「輪を何周も回ってから、ようやく何が起きているのかに気づいた」と認めている。彼らは Daniel Bobrow の考えに従い、自分たちのディスプレイプロセッサにはあえて番地指定のストア命令を持たせず、一つの原則を決めた。「汎用の計算能力は、目的が何であれ、システムの中央の資源から得るべきだ。その資源が足りないなら、計算能力を増やすべきなのはディスプレイではなくシステムのほうだ」。Jargon File の項目は戻り道も書いている。誰かが「構成の中に非対称なプロセッサを二つ抱えるのは非効率だと気づき、その機能を主 CPU に戻す。そこでまた循環が始まる」。輪はその後も回り続けている。2014年、GPU で動くコードのためのファイルシステム GPUfs の著者らは、自分たちの仕事を「輪廻の輪のまた一回転」だと書いた。
- **対立概念:** **ドメイン特化アーキテクチャ** — Myer と Sutherland の抜け出し方は、中央のシステムが足りなければいつでもそちらに計算能力を足せる、という前提に立っている。その前提はもう当てにできない。Hennessy と Patterson は、Dennard スケーリングとムーアの法則が終わった以上、「汎用プロセッサで大きな性能向上を続けられるとは、私たちの見るところ、とても考えにくい」と書く。Google の TPU 論文は「コスト、電力、性能の大きな改善は、いまやドメイン特化のハードウェアから来るしかないと、多くのアーキテクトが考えている」という一文で始まり、推論で同時期の CPU や GPU のおよそ15〜30倍の速さを報告した（CACM, 2019年。ISCA, 2017年）。
- **判断の指針:** オフロード用の装置、サイドカー、ゲートウェイに機能を足す前に、それが独自の制御の流れを持ち込まないかを確かめる。分岐、サブルーチン、スクリプト、スケジューラなどだ。持ち込むなら、なし崩しにせず意図して選ぶ。装置を狭い固定の機能にとどめるか、処理を汎用の側に戻してそちらの能力を増やすかだ。汎用の経路では許せるコストで目標に届かないと測って分かったら、専用の装置を作る。その場合も最小限にとどめる。
- **実例:** 2003年、HP Labs の Jeffrey Mogul は、ネットワークインタフェースの実装者が TCP の処理をホストの CPU から何度も引き取ろうとしては、ほとんど成功しなかった理由を検討した。トランスポートプロトコルを載せると NIC はずっと複雑になり、複雑さは市場に出るまでの時間を延ばす。そのあいだにムーアの法則が汎用 CPU を急速に速くするので、「複雑な専用 NIC チップは CPU の性能に追い越されうる」。論文が引く Mike O'Dell は、フロントエンドのプロセッサとやりとりするプロトコルが「引き取られるプロトコルと同じくらい複雑だった（実際にはもっと複雑なことも多かった）」と指摘している。Mogul は RDMA 用の NIC ならオフロードは正当化できると論じつつ、そこに普通の TCP 接続まで通したくなる誘惑には「抗わなければならない。NIC も、インタフェースも、ホスト OS への変更も複雑になりすぎるからだ」と釘を刺した。 [記録 ↗](https://www.usenix.org/legacy/events/hotos03/tech/full_papers/mogul/mogul.pdf)
- **出典:** T. H. Myer & I. E. Sutherland『On the Design of Display Processors』(Communications of the ACM 11(6), 1968)。輪廻の輪、一段ずつの循環、引用、輪から抜け出すための原則の出典。Mark Silberstein, Bryan Ford & Emmett Witchel『GPUfs: The Case for Operating System Services on GPUs』(Communications of the ACM 57(12), 2014)。「また一回転」の出典。Jargon File の「wheel of reincarnation」。主 CPU に戻す段の出典。対抗原理は John L. Hennessy & David A. Patterson『A New Golden Age for Computer Architecture』(Communications of the ACM 62(2), 2019) と、Norman P. Jouppi ほか『In-Datacenter Performance Analysis of a Tensor Processing Unit』(ISCA, 2017) から。事例は Jeffrey C. Mogul『TCP offload is a dumb idea whose time has come』(HotOS IX, 2003) による。Mogul 自身はこの用語を使っていない。サイドカーやゲートウェイに当てはめるのは本項の読みだ。 — [原典 ↗](https://doi.org/10.1145/363347.363368)
- **関連:** [エンドツーエンド原理 (End-to-End Arguments)](#エンドツーエンド原理-end-to-end-arguments) · [最小パワーの原則 (Rule of Least Power)](#最小パワーの原則-rule-of-least-power) · [ムーアの法則 (Moore's Law)](#ムーアの法則-moores-law)

### ゼロ・ワン・無限の法則 (Zero-One-Infinity Rule)

`§ 120` · 保守性

- **概念:** 設計で許す数に、根拠のないまま一より大きな上限を設けると、それは利用者が覚えておくしかない例外になり、いずれ本当に必要な数がそこにぶつかる。
- **心得:** 一つを超えて許すなら、本物の制約がない限りいくつでも許す
- **メカニズム:** Bruce MacLennan が Marc Brooker の記事に寄せた連絡によれば、この原則を考えたのは1970年代初め、「プログラミング言語の設計をしていて、当時のいくつかの言語に出てくるあれこれの恣意的な数にうんざりしていた」ころだ。意図は「プログラミング言語や似たものを、頭で扱える大きさに保つための設計原則」だった。Brooker の引用では「妥当な数はゼロと一と無限だけだ」。理屈は Jargon File が説明している。何かを一つも許さないより一つ許すほうが理にかなう場面は多い。だが「さらに進んで N（N > 1）を許すと決めたなら、なぜ N+1 ではないのか。N+1 なら、なぜ N+2 ではないのか。一を超えたら、どんな N も許さない言い訳はない。だから無限だ」。例に挙がるのは、ウィンドウシステムのウィンドウの数や、OS のファイル名の文字数だ。上限は「アドレス空間とメモリが許す限り」であるべきだという。そうした上限は何からも導けないので、利用者は覚えておくしかなく、コードはそれを確かめなければならない。しかも必要な数が増えても、上限はそのまま残る。標的は恣意的な数で、数そのものではない。MacLennan 本人も Brooker にこう伝えている。「見積りにも、上限にも、数一般にも、まったく異論はない。おっしゃるとおり、問題は恣意的な数だ」。MacLennan は、名前を George Gamow の本『1, 2, 3…無限大』から取った。この法則はオランダの計算機の先駆者 Willem van der Poel のものだとも言い伝えられている。ただしその根拠は、van der Poel 本人に確かめたら認めたという、c2 wiki の投稿者の報告だけだ。
- **対立概念:** **すべてに上限を設ける** — 誰も書き出していない上限も存在はしていて、試されていないだけだ。Marc Brooker は、この法則の価値は「恣意的という言葉が忘れられると失われる」とし、数ごとに問うべきは「なぜ無限ではないのか」ではなく「この数はどこから来たのか」だと書く。SQLite は「もともと恣意的な上限を避ける方針で設計されていた」。だが「上限がはっきり決まっていなかったので試験されず、SQLite を極端な条件で使うとバグがよく見つかった」。そこで2008年ごろからは上限をはっきり定め、それを試験している。TigerBeetle のスタイルガイドは「すべてに上限を設けよ。現実には、すべてに上限があると考えているからだ」と求める（brooker.co.za, 2015年。SQLite『Limits In SQLite』、TigerBeetle『TIGER_STYLE.md』）。
- **判断の指針:** 言語、スキーマ、設定の形式、API にある数の上限ごとに、その数の出どころを書き出す。誰も言えないなら、ゼロか一か上限なしにする。メモリ、レイテンシ、下流のシステムの処理能力のような本物の資源から来ているなら、残して名前を付け、文書にし、上限ちょうどと少し超えたときの動きを試験し、本番の値が上限に近づく前にアラートを出す。安全が最優先のコードや、信頼できない入力を受けるところでは、「上限なし」より、はっきり決めて試験した上限を選ぶ。
- **実例:** Windows API では「パスの最大長は MAX_PATH で、260文字と定義されている」。Microsoft のドキュメントは、「長いファイル名を含む git リポジトリを、それ自体の名前も長いフォルダにクローンすると、この制限にぶつかることがある」と注意している。多くの関数の Unicode 版は、`\\?\` という接頭辞を付ければ約32,767文字までのパスを受け付ける。ただし相対パスにはこの接頭辞を付けられないので、相対パスは「常に合計 MAX_PATH 文字に制限される」。Windows 10 バージョン 1607 は「よく使われる多くの Win32 のファイル・ディレクトリ関数」から MAX_PATH の制限を外したが、既定のままでは効かない。マシン全体のレジストリ値を設定し、アプリケーションごとにマニフェストで長いパスに対応していると宣言する必要がある。この設定は「新しい機能を使うように手を入れたアプリケーションにしか効かない」からだ。 [記録 ↗](https://learn.microsoft.com/en-us/windows/win32/fileio/maximum-file-path-limitation)
- **出典:** Bruce MacLennan『Principles of Programming Language Design』(テネシー大学の講義ページ, 1998)。著書『Principles of Programming Languages: Design, Evaluation, and Implementation』(第3版, Oxford University Press, 1999。初版は1983) をもとにしたもので、原則の出典。Marc Brooker『The Zero, One, Infinity Disease』(brooker.co.za, 2015)。"The only reasonable numbers are zero, one and infinity." という言い回しと、起源についての MacLennan 本人の説明（Brooker に寄せたもの）と、対抗原理の問いの出典。Jargon File の「Zero-One-Infinity Rule」。N+1 の理屈と例の出典。Willem van der Poel を考案者とするのは言い伝えで、c2 wiki の「WillemLouisVanDerPoel」のページによる。対抗原理は SQLite『Limits In SQLite』(sqlite.org) と TigerBeetle『TIGER_STYLE.md』(GitHub) から。事例は Microsoft『Maximum Path Length Limitation』(Microsoft Learn) による。 — [原典 ↗](https://web.eecs.utk.edu/~bmaclenn/Classes/365/principles.html)
- **関連:** [ミラーの法則 (Miller's Law)](#ミラーの法則-millers-law) · [驚き最小の原則 (Principle of Least Astonishment)](#驚き最小の原則-principle-of-least-astonishment) · [一定の作業量 (Constant Work)](#一定の作業量-constant-work)

### ハイゼンバグ仮説 (Heisenbug Hypothesis)

`§ 121` · 分散システム

- **概念:** テストを経て本番でしばらく動いたソフトウェアが落ちるのは、Jim Gray の推測では、ほとんどがタイミングや負荷、ハードウェアのまれな状態のせいだ。だから状態をきれいにしてやり直せば、通ることが多い。毎回同じように落ちるバグは、冗長化しても隠せない。
- **心得:** 一時的な失敗は再試行に任せ、二度失敗したら直す
- **メカニズム:** Jim Gray は、Tandem に7か月間で報告された障害を分析した。対象は2,000台を超えるフォールトトレラントなシステム、延べ1,300システム年を超える稼働で、停止のおよそ4分の1はソフトウェアが原因だった。設計レビュー、品質保証、ベータテストを経ても千行に一つはバグが残ると彼は見積もった。つまりシステムには数千のバグがあったはずなのに、障害はごくわずかしか起きていなかった。彼の説明はこうだ。「ソフトウェアにも同じような現象があると推測する。本番のソフトウェアの障害のほとんどはソフトなものだ。プログラムの状態を初期化して、失敗した操作をやり直せば、二度目はたいてい失敗しない」。構造化設計、テスト、何か月から何年もの本番稼働を経ると、やり直しても必ず落ちるハードなバグはほとんど取り除かれる。残るのは、ハードウェアの奇妙な状態、記憶域の枯渇やカウンタのあふれのような限界条件、競合状態にからむまれなケースだ。根拠が薄いことを彼は隠していない。聞き取りでは「定量的なことは何もわからない」。唯一の実験として数十台のシステムのスプーラのエラーログを調べると、「ソフトウェア障害132件のうちボーアバグは1件で、残りはハイゼンバグだった」。IBM の MVS/XA についての調査では、回復ルーチンが、対象としたソフトウェア障害の76%でシステムを動かし続けていた。ここから彼が組み立てた設計では、各プロセスをフェイルファストにする。入力、途中の結果、出力を確かめ、誤りを見つけたらすぐ止まる。そこに待機側のプロセスを組み合わせ、引き継いでやり直させる。失敗した試みが中途半端に残したものは、トランザクションが取り消す。同じ理屈が限界も示す。一つの命令列を二つのプロセッサで同時に実行するロックステップ方式は「ハイゼンバグにまったく耐えられない」。「どちらの命令列もプログラムのバグを足並みそろえて実行し、まったく同じように失敗する」。Gray はこれを新しい考えとしては出しておらず、「システムプログラマにはよく知られている」と書いている。AWS はクラウドのシステム向けにこう言い直す。「本番の障害のほとんどは一時的で、操作をやり直せば再び失敗する見込みは低い」。そしてボーアバグに耐えるソフトウェアを目指すべきではないとし、その理由を「どれだけ冗長化しても正しい結果にはならない」からだと書く。
- **対立概念:** **すべての失敗を再現できるようにする** — やり直しが成功すると、ぶつかったバグも隠れてしまう。FoundationDB は本物のコードを決定論的なシミュレーションの中で故障を注入しながら動かし、「決定性があるので、こうして見つけたバグはどれも再現でき、原因を突き止めて直せる」としている。著者らは、ある部品の潜在的なバグを再起動が人知れず治していたことに、その部品を長く動き続けるプロセスにして、テストでバグが表に出るまで気づかなかった（SIGMOD, 2021年）。
- **判断の指針:** 安い操作では、再試行する層は一つに絞り、上限つきの指数バックオフとジッタを入れ、きれいな状態からやり直す。新しいプロセス、中止したトランザクション、冪等なリクエストなどだ。失敗がタイムアウトや過負荷なら、再試行はすでに苦しんでいる側に負荷を足す。再試行には予算を設け、原因が去ったあとまで依存先を倒し続けないようにする。再試行で吸収した失敗はすべてログに残して数え、増えてきたら雑音ではなく探すべきバグとして扱う。過負荷のせいでもないのに、きれいな状態からの再試行でも待機系でも同じように落ちる失敗はボーアバグなので、修正に回す。同じコードを動かす同一のレプリカを、その対策に数えない。データベースのように隠れたバグがデータを黙って壊しうるところでは、再試行で乗り切るより、失敗を再現できるようにするほうに手間をかける。飛行制御のように時間内に再起動できない部品では、想定外のエラーで止まらせず、最善の推定値を出し続けさせる。
- **実例:** 1996年6月4日、初飛行の Ariane 5 は飛行シーケンス開始から約40秒後に空中分解した。2台の慣性基準装置はハードウェアもソフトウェアも同一で、1台が稼働し、もう1台がホットスタンバイで待機していた。先に待機側が止まり、「約0.05秒後、ハードウェアもソフトウェアも待機側と同一の稼働側の慣性基準装置が、同じ理由で故障した」。原因は、64ビット浮動小数点数を16ビット符号付き整数に変換する、保護されていない処理のあふれだった。調査委員会はこの設計の背景に「ランダムな故障の緩和に偏った姿勢」を見た。仕様は例外が起きたらプロセッサを止めると定めており、その扱いは「待機系で処理するのが十分合理的な、ランダムなハードウェア故障」を想定したものだった。委員会は停止そのものも問題にした。「最終的に致命的だったのは、プロセッサの動作を止めるという決定だった。プロセッサを止めたあとでは姿勢を計算し直すのが難しすぎるので、再起動はできない」。 [記録 ↗](https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf)
- **出典:** Jim Gray『Why Do Computers Stop and What Can Be Done About It?』(Tandem Technical Report 85.7, 1985)。Tandem の障害統計、"most production software faults are soft" という推測、ソフトウェア障害132件中ボーアバグ1件というスプーラのログ、フェイルファストなモジュール、プロセスペア、ロックステップ方式の限界の出典。Amazon Web Services『Availability and Beyond: Understanding and Improving the Resilience of Distributed Systems on AWS』(AWS ホワイトペーパー, 2021)。"most failures in production are transient" と、ボーアバグについての "no level of redundancy will ever achieve a correct outcome" の出典。Marc Brooker『Timeouts, retries, and backoff with jitter』(Amazon Builders' Library, 2019)。層ごとの再試行が掛け算で増えることと、再試行は "at a single point in the stack" に絞るという助言の出典。対抗原理は Jingyu Zhou ほか『FoundationDB: A Distributed Unbundled Transactional Key Value Store』(SIGMOD, 2021) から。事例は『Ariane 5 Flight 501 Failure: Report by the Inquiry Board』(ESA, 1996) による。 — [原典 ↗](https://jimgray.azurewebsites.net/papers/TandemTR85.7_WhyDoComputersStop.pdf)
- **関連:** [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) · [静的安定性 (Static Stability)](#静的安定性-static-stability) · [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering) · [スイスチーズモデル (Swiss Cheese Model)](#スイスチーズモデル-swiss-cheese-model) · [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)

### 周期メッセージの同期 (Synchronization of Periodic Messages)

`§ 122` · 分散システム

- **概念:** 別々のマシンで動く周期的な仕事（タイマー、ポーリング、経路更新、再試行、定時ジョブ）は、放っておいてもばらけたままではいない。弱い結びつきと共通のきっかけが足並みをそろえさせ、なめらかな負荷が突然とがった負荷に変わる。
- **心得:** 独立したタイマーも、離しておく仕掛けがなければそろうと考える
- **メカニズム:** Sally Floyd と Van Jacobson は「独立した送信元からは相関のない合計トラフィックが生まれる、という設計者の直感は単に間違っている」と書いた。1988年、二人は Lawrence Berkeley Laboratory の Ethernet で、120秒ごとに経路メッセージを送る DECnet のルータを観察した。「障害のあとネットワーク上のルータを立ち上げてから数時間のうちに、各ルータの経路メッセージは完全に同期した」。二人のモデルが、その仕組みを示す。ルータは自分の更新を送り終え、その間に届いた更新を処理し終えてから、タイマーを掛け直す。だからタイマーがほぼ同時に切れた2台は、同時に処理を終え、同時にタイマーを掛け直す。こうしてできた組は単独のルータより周期が長いので、ほかのルータのタイミングのほうへずれていって次々に取り込み、組が大きいほどずれる速さも増す。タイミングのランダムなゆらぎは組を作りもし、壊しもする。どちらが勝つかはしきい値で決まる。「同期していないトラフィックから同期したトラフィックへの移り変わりは、徐々に悪くなるのではなく、非常に急な『相転移』だ。一般に、ルータを1台足すだけで、まったく同期していなかったトラフィックが完全に同期したものに変わる」。小さな規模でうまく動いていても、大きな規模のことはほとんどわからない。経路制御は道筋の一つにすぎない。同じ外部の時計に従っても足並みはそろう。DECnet のトラフィックは毎時0分と30分に山があった。忙しいサーバや回復中のサーバを一緒に待ってもそろう。Sprite オペレーティングシステムの初期の版では、ファイルサーバの障害のあとクライアントのタイムアウトがそろい、「回復の手順が大幅に遅れた」。一つずつ手当てしても解決しない。「決定論的なプロトコルを変えて同期の一例を直しても、別の例が現れやすい」からだ。対策はランダムさで、それも直感より多く要る。二人が示した簡単な方法は、毎回の間隔を周期の0.5倍から1.5倍までの一様分布から選ぶことだ。Marc Brooker も Amazon で同じことを報告している。クライアントが同じ予定で動くサーバを多数持つと、それらが「足並みをそろえて同時にリクエストを送る」ことがあり、それは毎分の最初の数秒や、日次ジョブなら深夜0時の直後に来る。Amazon では「すべてのタイマー、定期ジョブ、その他の遅延させる仕事に、いくらかジッタを足す」ことを検討する。
- **対立概念:** **タイマーをまとめる** — 負荷の山よりプロセッサを起こすこと自体が高くつくなら、仕事をそろえることが目的になる。Apple はアプリに、タイマーごとに許容幅を指定するよう求める。そうすればシステムがタイマーをずらして「複数のアプリのタイマーを同時に実行できる」ようになり、「プロセッサがアイドルでいる時間が劇的に増える」（Energy Efficiency Guide for Mac Apps）。
- **判断の指針:** 周期的なタイマー、ポーリング、再試行、キャッシュの期限切れ、再接続には、すべてジッタを入れる。間隔は固定値にせず、周期の前後の幅から選ぶ。フリート全体の仕事をきりのいい時刻や OS の既定の時間帯に置かない。開始時刻はホストごとにずらし、そのずれはホスト ID のような変わらない値から決めて、繰り返す山をたどれるようにする。一斉の再起動や障害のあとは、クライアントがそろって戻ってくると見込み、間隔をあけて戻す。同じ時間帯の中でのジッタは負荷を散らすが、危険は散らさない。OS の更新や再起動のようにホストを壊しうる仕事は、リージョンやセルごとに別の時間帯に置く。バッテリーで動く端末の CPU を起こす場合のように、まとめたほうが得をする資源なら、逆にタイマーを意図してそろえる。
- **実例:** 2023年3月8日 06:00 UTC、systemd のセキュリティ更新が Datadog の VM に自動で適用され、systemd-networkd が再起動した。これがコンテナネットワークの頼る経路を消し、1時間のうちに数万台のノードがオフラインになった。更新はベースの OS イメージに残っていた古い更新チャネルから来ており、その実行時刻は既定で 06:00 から 07:00 UTC の時間帯に設定されていた。そのため「リージョンどうしには直接のネットワーク接続も結びつきもないのに、複数のリージョンにまったく同時に影響した」。Datadog はこれを「リージョン間の、非常に間接的な振る舞いの結びつき」と呼んだ。故障したノードを入れ替えるクラウド事業者では、数万台の一斉の入れ替えが「サンダリングハードを生み」、リージョンごとのレート制限を試すことになった。 [記録 ↗](https://www.datadoghq.com/blog/2023-03-08-multiregion-infrastructure-connectivity-issue/)
- **出典:** Sally Floyd & Van Jacobson『The Synchronization of Periodic Routing Messages』(IEEE/ACM Transactions on Networking, 1994年4月。SIGCOMM 1993 の論文を拡張したもの)。DECnet の観察、Periodic Messages モデル、急な相転移、外部の時計と Sprite の例、タイマーを [0.5Tp, 1.5Tp] でランダムにするという対策の出典。Marc Brooker『Timeouts, retries, and backoff with jitter』(Amazon Builders' Library, 2019)。クライアントが毎分の最初や深夜0時の直後にそろうことと、すべてのタイマーと定期ジョブにホストごとに一貫したジッタを入れるという助言の出典。対抗原理は Apple『Energy Efficiency Guide for Mac Apps』の「Minimize Timer Usage」(Apple Developer Documentation Archive, 最終改訂2018年) から。 — [原典 ↗](https://ee.lbl.gov/papers/sync_94.pdf)
- **関連:** [一定の作業量 (Constant Work)](#一定の作業量-constant-work) · [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula) · [スケールの裾野 (The Tail at Scale)](#スケールの裾野-the-tail-at-scale) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) · [メタステーブル障害 (Metastable Failures)](#メタステーブル障害-metastable-failures)

### 銀の弾丸はない (No Silver Bullet)

`§ 123` · 見積り

- **概念:** ソフトウェアで難しいのは、作るものの概念を組み立てることで、それを書き表すことではない。だから書き表す手間を減らすだけの道具や手法は、どれか一つで十年のうちに生産性を十倍にすることはない。
- **心得:** 十倍の約束は測るまで信じず、地道な改善を積む
- **メカニズム:** Brooks はアリストテレスにならい、ソフトウェアの難しさを本質と偶有に分けた。本質は「ソフトウェアの性質そのものに備わる難しさ」、偶有は「いま作るときについて回るが、もともと備わってはいない難しさ」だ。本質は「互いにかみ合った概念の構築物」だ。Brooks は「ソフトウェアを作るうえで難しいのは、この概念の構築物を仕様にし、設計し、テストすることで、それを表現する労力や、表現が忠実かをテストすることではないと私は考える」と書く。難しさを保ち続ける性質は四つある。複雑性（同じ部品が二つとないので、複雑さは規模よりずっと速く増える）、同調性（「神ではなく、違う人たちが設計した」恣意的なインタフェースに合わせなければならない）、可変性（利用者、法律、新しい機械から絶えず変更を迫られる）、不可視性（土地に地図があるようには、ソフトウェアにはすぐ使える幾何学的な表現がない）だ。過去の大きな進歩である高水準言語、タイムシェアリング、Unix のような統合環境は、どれも偶有の難しさを取り除いた。1986年に期待されていた Ada、オブジェクト指向、AI、エキスパートシステム、自動プログラミングとグラフィカルプログラミング、プログラム検証、ツールやワークステーションも、残った偶有を攻めるものだった。その効果には算術で上限がかかる。「偶有的な作業が全労力の10分の9を超えていない限り、それをすべてゼロにしても一桁の改善にはならない」。AI については「ソフトウェアを作るうえで難しいのは、何を言いたいかを決めることで、それを言うことではない」と書いた。Brooks は悲観していたわけではない。多くの改良を規律をもって積み重ねれば「一桁の改善をきっと生むはずだ。王道はないが、道はある」。その道は本質に向けられている。作らずに買う、すばやい試作で要求を詰める、システムを少しずつ育てる、優れた設計者を育てる。
- **対立概念:** **より強力な道具に賭ける** — 自分の知る道具よりはるかに強力な道具は、手前から見るとただの変わった道具にしか見えない（「彼に見えているのは、ただの奇妙な言語だ」）。Paul Graham は、Viaweb を Lisp で書けば「競合より速く機能を作れ、競合にできないこともできる」と賭け、「スタートアップで間違った技術に賭ければ、競合に叩き潰される」と書いた（Beating the Averages, 2001年）。
- **判断の指針:** 言語、フレームワーク、手法、AI のコーディング支援が大きな飛躍を約束してきたら、それがチームの時間のうち実際にどれだけを減らすかを書き出し、期待する効果をその割合で頭打ちにする。手間の5分の1を占めるコードを打つ時間が半分になっても、減るのは全体の10分の1だ。組織をその道具に合わせて組み替える前に、実際の仕事で試して測る。腰を据えた努力は、Brooks が指した方向に注ぐ。あるものは買う、動く試作を早く利用者に見せる、動くシステムを小さく育てる、設計のうまい人を育てる。新しいものを作る小さなチームが、はるかに表現力の高い道具で競合にできないことをできるなら、証拠を待つ損が賭けを外す損を上回りうる。そのときは早く乗る。
- **実例:** 2024年夏、Google は自社のフルタイムのエンジニア96人に複雑な企業向けの C++ の課題を解かせ、ランダム化比較試験で効果を調べた。約半数は社内の AI コーディング機能三つ（コード補完、スマートペースト、自然言語からのコード生成）を使った。AI を使った組は平均96分、使わない組は114分で、この差は有意だった。ほかの要因を調整した著者らの最良の推定は約21%速いというものだが、信頼区間が広く、調整後の推定は有意性を失った。著者らは自分たちのチームの道具を評価したことを限界に挙げ、この効果がほかの道具や時期にもそのまま当てはまるとは限らないと断っている。 [記録 ↗](https://arxiv.org/abs/2410.12944)
- **出典:** Frederick P. Brooks, Jr.『No Silver Bullet: Essence and Accidents of Software Engineering』(Technical Report TR86-020, University of North Carolina at Chapel Hill, 1986。『Information Processing 86』と、1987年の『IEEE Computer』にも掲載)。本質と偶有の区別、四つの本質的な性質、10分の9の算術、引用の出典。対抗原理は Paul Graham『Beating the Averages』(paulgraham.com, 2001年4月) から。事例は Elise Paradis ほか『How much does AI impact development speed? An enterprise-based randomized controlled trial』(arXiv, 2024) による。 — [原典 ↗](https://www.cs.unc.edu/techreports/86-020.pdf)
- **関連:** [アムダールの法則 (Amdahl's Law)](#アムダールの法則-amdahls-law) · [アマラの法則 (Amara's Law)](#アマラの法則-amaras-law) · [テスラーの複雑性保存則 (Tesler's Law)](#テスラーの複雑性保存則-teslers-law) · [厄介な問題 (Wicked Problems)](#厄介な問題-wicked-problems) · [ガルの法則 (Gall's Law)](#ガルの法則-galls-law)

### ドッグフーディング (Dogfooding)

`§ 124` · 運用

- **概念:** 製品を作っていても毎日は使っていない人は、日々使えば出てくる欠陥や使いにくさにぶつからない。だから先に見つけるのは顧客になる。
- **心得:** 自分のリリースで、顧客より先に痛い目を見る
- **メカニズム:** 1978年、Donald Knuth は最初の TeX を使い、『The Art of Computer Programming』第2巻を自分で組版した。「5月13日から6月22日までに約250ページを処理し、ログに69件を追加した。その69件のうち29件が『バグ』、40件が『改良』だった」。改良を思いつく割合は「6ページ打つごとにおよそ1件」で一定だった。その打ち込みは人に任せられなかったと彼は書く。「私は普通の利用者の役に自分を置かなければならなかった。新しいシステムを設計しているとき、そうした経験に代わるものはない」。実際に使えば、テストを書く人が思いつかなかった経路や組み合わせを通る。そして欠陥は、その日のうちに直せる人の目の前に出てくる。ただ、一人の使い方で見つかるものはやがて尽きる。Knuth は最後の200ページを「単調な作業にすぎず、TeX に関しては何のひらめきももたらさなかった」と書いた。ほかの人が使い始めると「新しい利用者は新しいバグを見つける」。彼らは「私が予想していたのとは違う種類の間違いをした」。Microsoft はこれを self-host と呼ぶ。「Windows を作る社員が最新の社内版を自分のマシンで動かし、Windows とともに暮らす」ことだ。「aggressive」な self-host は「各チームが自分たちのビルドを動かし、見つけた問題を追いかけるよう粘り強く押す」ことを指す。Paul Maritz が2025年にポッドキャストで語り、GeekWire が伝えたところでは、この言葉は1980年代の Microsoft で定着した。顧客のいない製品 LAN Manager を率いていた彼はチームにメールを送り、利用者がいないなら自分たちが利用者になるしかない、自分たちのドッグフードを食べるしかないと書いた。
- **対立概念:** **あなたは利用者ではない** — 製品を作る人は、使う人と経歴もメンタルモデルも目的も違うのがふつうだ。しかも人は、他人も自分と同じ選択をすると思い込みやすい（偽の合意効果。1977年に Ross、Greene、House が初めて定義した）。利用者がチームと似ていないなら、Budiu の答えは「同僚ではなく、本物の利用者で」テストすることだ。GitLab のハンドブックも、自分たちで使い、ドッグフーディングして顧客を理解するやり方は「ある程度までしか通用せず、私たちは間違うことがある」と戒めている（Raluca Budiu, NN/g, 2017年。GitLab Handbook「Product Principles」）。
- **判断の指針:** 明日のビルドはチーム自身のマシンで動かし、リリース候補は顧客に渡す前に、止まると困る社内のシステムに入れる。社内で使うワークロードは、互いに違うものを選ぶ。社内の利用者からの報告は、顧客からの報告と同じ基準でトリアージし、担当チームまでの経路を短くしておく。これをユーザーリサーチの代わりにはしない。利用者が技能、環境、目的の点で自分たちと違うなら、本物の利用者が使う様子も見る。社内の人は回避策を知っていて、ふつうでない設定で動かしているからだ。社内で使っても何も見つからなくなったら、使い込むのではなく、使う人の幅を広げる。
- **実例:** MongoDB は 8.0 を出す前に、自社の本番クラスタをリリース候補に上げた。CI システムのバックグラウンドジョブを支えるクラスタを上げると、次のプライマリに選ばれたノードが次々にクラッシュした。不正な TTL インデックスが二つの不備を抱えていたせいで、リリース候補はセグメンテーション違反に行き着く経路に入っていた。修正は次のリリース候補に入った。メインのクラスタでは、走査されるインデックスキーとドキュメントがおよそ5倍に跳ね上がったことが監視に出た。原因は新機能のインデックス刈り込みのバグで、8.0 では既知の問題として挙げられ、Atlas では無効にされた。 [記録 ↗](https://www.mongodb.com/company/blog/engineering/mongodb-8-0-eating-our-own-dog-food)
- **出典:** Donald E. Knuth『The Errors of TeX』(Software—Practice and Experience 19(7), 1989) の「Early typesetting experience」の節が第2巻を組んだときのログ、"one enhancement for every six pages typed"、"there is no substitute for such experience" の出典で、「Phases 2 and 3: Users」の節が単調な作業と "different kinds of mistakes" の出典。"New users find new bugs" は冒頭の段階の概観から。Microsoft「Windows 10 Quality approach for a complex ecosystem」(Windows Experience Blog, 2018年11月13日)。"self-host" の定義の出典。Knuth 自身は dogfooding という語を使っていない。本項は、彼のログをこの習慣の記録された例として引いている。言葉の由来は Todd Bishop「'Eat your own dog food': How Microsoft popularized one of the yuckiest terms in tech history」(GeekWire, 2025年7月28日) による。TiE Seattle のポッドキャスト『From Startup to Exit』での Maritz 本人の話を伝えたものだ。メールそのものは公開されていない。よく挙がる1988年という年は『Inside Out: Microsoft—In Our Own Words』(2000) によるもので、本項では確認できていない。対抗原理は Raluca Budiu「You Are Not the User: The False-Consensus Effect」(Nielsen Norman Group, 2017) から。同記事は Lee Ross, David Greene & Pamela House「The 'False Consensus Effect': An Egocentric Bias in Social Perception and Attribution Processes」(Journal of Experimental Social Psychology 13, 1977) を引いている。GitLab「Product Principles」(The GitLab Handbook) の「We are not our only customer」の項も対抗原理の出典。事例は Jonathan Brill「MongoDB 8.0: Eating Our Own Dog Food」(MongoDB のエンジニアリングブログ, 2025年3月) による。 — [原典 ↗](https://doi.org/10.1002/spe.4380190702)
- **関連:** [作った者が運用する (You Build It, You Run It)](#作った者が運用する-you-build-it-you-run-it) · [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) · [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge) · [殺虫剤のパラドックス (Pesticide Paradox)](#殺虫剤のパラドックス-pesticide-paradox)

### バグ修正が持ち込むバグ (Bad Fix Injection)

`§ 125` · 保守性

- **概念:** 修正は不具合が見えた場所から始まり、そのコードを知らない人が直すことも多い。だから修正のかなりの割合は、元のバグを残すか、新しいバグを持ち込む。
- **心得:** 修正は、バグの終わりではなく新しい変更として見る
- **メカニズム:** Brooks は『人月の神話』でこう書いた。「プログラム保守の根本的な問題は、欠陥を一つ直すと、別の欠陥を持ち込む可能性がかなり（20〜50パーセント）あることだ。だから全体は二歩進んで一歩下がる過程になる」。理由は二つあるという。微妙な欠陥も症状は局所的な失敗として現れるが、実際には「システム全体に、たいていは目立たない形で波及している」ことが多い。最小の手間で直そうとすれば「局所的で明らかな部分は直る」が、構造がよほど純粋か文書がよほど整っていない限り、遠くへの影響は見落とされる。そして直す人は「たいてい、そのコードを書いた本人ではない」。Brooks はこの数字の元になる研究を示していない。その後の測定は、数えているものが少しずつ違うが、この範囲の中かやや下に収まり、桁は同じだ。Purushothaman と Perry は電話交換機 5ESS で、同じ行への後のバグ修正を先の変更が誤っていた印として数えた。先の修正が触れた行への後の変更のうち約40%がまた修正で、彼らはこれを「欠陥を直すための変更の40パーセント近くが、ソフトウェアに別の欠陥を一つ以上持ち込んだ」とまとめた。Yin らは Linux、FreeBSD、OpenSolaris と商用 OS について、リリース後に見つかったバグへの修正970件を調べ、「少なくとも14.8%〜24.4%」が誤りだったとした。新しい問題を持ち込んだか、元の問題を直しきれなかったものだ。そのうち43%はクラッシュ、ハング、データ破損、セキュリティの問題を起こした。最も誤りやすかったのは並行処理のバグの修正で、39%が誤りだった。データ競合を止めるために足したロックがデッドロックを生んだ例もある。誤った修正をした人はそのコードをあまり知らず、「誤った修正の27%は、修正に関わるソースファイルに一度も触れたことのない開発者によるもの」だった。一方で、たいていの場合、そのコードを最もよく知る開発者はまだプロジェクトにいた。
- **対立概念:** **新しいコードより先にバグを直す** — 知られたバグは待たせるほど直すのが高くつき、直す人の記憶も薄れ、やがて他人のコードになる。Spolsky によれば、最初の Word for Windows の後、Microsoft は「ゼロ欠陥方式」を採り、「最優先は、新しいコードを書く前にバグをなくすこと」とした。修正は危ないからと先送りするチームは、後でコードの記憶も薄れたまま、もっと高くつく修正をすることになりかねない（Spolsky, The Joel Test, 2000年）。
- **判断の指針:** 修正はそれ自体ひとつの変更として扱う。直す前にバグを再現するテストを書き、症状の先まで見て、同じ原因が届くほかの呼び出し元や経路を確かめる。修正か、少なくともそのレビューは、そのコードを触ったことのある人に回す。誰もいなければレビューでそう明記し、テストを厚くする。並行処理とロックの修正はいちばん念入りに見る。リリース間際は、新しいバグを持ち込む危険より重いバグの修正だけを受け入れる。同じ行が何度も直されるなら、また継ぎを当てずにその部分を設計し直す。それ以外は、バグは記憶が新しいうちに、書いた本人が直す。先送りした修正は、後でもっと少ない知識で書くことになる。
- **実例:** Apache の Log4j のセキュリティページは、ログメッセージを操れる攻撃者に LDAP サーバから読み込んだコードを実行させてしまう CVE-2021-44228 を、2.15.0 で修正済みとしている。だが別の勧告 CVE-2021-45046（CVSS 9.0、Critical）は「Log4j 2.15.0 で CVE-2021-44228 に対処した修正は、標準でない一部の設定では不完全だった」と書く。パターンレイアウトでスレッドコンテキストのルックアップを使っていると、スレッドコンテキストマップを操れる攻撃者はなお JNDI のルックアップを仕込め、情報漏えいと、一部の環境ではリモートからのコード実行に至るおそれがあった。塞がったのは 2.16.0 だ。同じページは後の勧告 CVE-2026-34477 でも同じことを記録している。CVE-2025-68161 の修正は TLS のホスト名検証をシステムプロパティで有効にした場合しか扱っておらず、verifyHostName 属性で設定した場合が抜けていた。 [記録 ↗](https://logging.apache.org/security.html#CVE-2021-45046)
- **出典:** Fred Brooks『人月の神話 (The Mythical Man-Month)』(Addison-Wesley, 1975) 第11章「Plan to Throw One Away」の節「Two Steps Forward and One Step Back」。20〜50パーセントという見積り（研究の出典は示されていない）と二つの理由の出典。Zuoning Yin, Ding Yuan, Yuanyuan Zhou, Shankar Pasupathy & Lakshmi Bairavasundaram『How Do Fixes Become Bugs?』(ESEC/FSE 2011)。誤った修正の割合、並行処理の数字、27%の出典。Ranjith Purushothaman & Dewayne E. Perry『Toward Understanding the Rhetoric of Small Source Code Changes』(IEEE Transactions on Software Engineering 31(6), 2005)。5ESS の数字の出典。「bad fix」は Capers Jones の用語で、"secondary defects accidentally included in defect repairs" を指す（『Software Defect Removal Efficiency』）。対抗原理は Joel Spolsky『The Joel Test: 12 Steps to Better Code』(Joel on Software, 2000) の5番目の項目から。 — [原典 ↗](https://doi.org/10.1145/2025113.2025121)
- **関連:** [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) · [プログラミングは理論の構築である (Programming as Theory Building)](#プログラミングは理論の構築である-programming-as-theory-building) · [チェスタトンの柵 (Chesterton's Fence)](#チェスタトンの柵-chestertons-fence) · [小さな変更 (Small Changes)](#小さな変更-small-changes) · [変更の初期故障 (Infant Mortality of Change)](#変更の初期故障-infant-mortality-of-change)

### マム効果 (Mum Effect)

`§ 126` · 組織

- **概念:** プロジェクトが危ないと知っている人は、それを状況報告に書かないことが多い。だから悪い知らせは、方針を変えられる人のところに遅れて届くか、届かない。
- **心得:** 上がってくる報告は、書き手が知っている実態より明るいと読む
- **メカニズム:** Smith、Keil、Depledge は、社会心理学の「マム効果」、つまり「人は不快な知らせを伝えたがらない」ことをソフトウェアプロジェクトに持ち込んだ。最初に挙げる事例は CONFIRM だ。Marriott、Hilton、Budget Rent-a-Car が AMRIS との合弁で作ろうとした予約システムで、1992年4月、AMRIS の会長はパートナー各社に、管理を任せた者たちが「技術と性能の重大な問題をいくつも、どうやら意図的に隠していた」と書き送った。1992年7月、「3年半と1億2500万ドルを費やした末に」プロジェクトは中止された。ソフトウェアがとくにこうなりやすいのは、「形がないので、作業がどこまで終わったかを見積もるのが難しい」からだ。問題を疑っている人も「完全には確信が持てず」、その迷いが報告する気をそぐ。声を上げて得るものは不確かで、代償は声を上げた本人にかかる。悪い知らせの責任を問われる人は、「深刻さが知られる前に問題を片づけられることを期待して」知らせるのを先送りしたり、深刻さを軽く見せたりしがちだ。Keil らの研究の一つでは、問題の責任が自分にあると思う人や、まだ直す時間が十分あると思う人ほど、問題を報告しにくかった。力の差もこれを強める。プロジェクトマネージャーへのある調査では、「報告する側と受け取る側の権力の距離が大きいほど、誤った報告は増える」ことをうかがわせる結果が出た。プロジェクトが「上級幹部の肝いり」なら、正直に報告する気は下がるとプロジェクトマネージャーは答えた。経験豊富なソフトウェアのプロジェクトマネージャー56人に、マネージャーが報告を偏らせる頻度を尋ねると、答えはおよそ60%で、楽観方向の偏りは悲観方向の2倍以上起きやすかった。楽観方向に偏らせる理由として最も多く挙がったのは、悪い知らせを伝えたくないことだった。よくある二つの対応が、事態をさらに悪くする。「黄や赤の報告に毎回過剰に反応して細かく管理すると、幹部は楽観的な偏りを生む環境をつくるか強めてしまう」。Keil らは州政府のプロジェクトで、監査チームが不信の悪循環を引き起こし、監査される側の誤った報告が増えた例をいくつか見つけた。「信頼が低いところで厳しい監査の手続きを足すと、誤った報告はかえって増えかねない」。
- **対立概念:** **注意こそ希少な資源** — 報告の階層は要約するためにある。Simon は「情報の豊かさは注意の貧しさを生む」と書き、注意は「組織の上のほうでとりわけ乏しい」と述べた。意思決定者に情報を送る仕組みで決め手になる問いは「組織のほかの部分の注意から、どれだけの情報を遠ざけておけるか」だという。どの階層からも生の状況をトップまで引き上げると、大事だった一つの警告がかえって埋もれかねない（Herbert A. Simon「Designing Organizations for an Information-Rich World」1969年のタイプ原稿、1971年刊）。
- **判断の指針:** プロジェクトマネージャーからスポンサーへの一本の報告だけに頼らない。複数の階層と、その報告線の外にいる人（PMO など）からも状況を聞く。力のあるスポンサーが推しているプロジェクトほど、そうする。状況は進捗率ではなく、確かめられるものに結びつける。動くデモ、実環境で通るテスト、守られた期日などだ。黄や赤の報告には細かい管理ではなく助けで応え、早く声を上げた人を評価する。不信に、監査を足すことだけで応えない。追加で聞く声は要約を確かめるためのサンプルであって、要約の代わりではない。意思決定者が作り手と並んで働く小さなチームなら、ここまでは要らない。
- **実例:** 英国会計検査院（NAO）は2013年、ユニバーサルクレジットのプログラムを検査し、雇用年金省が「進捗を測る十分な尺度をまったく持っていなかった」と指摘した。2012年半ばにサプライヤー主導のレビューが「リスクを率直に話し合うことを妨げ、異議を封じる『良い知らせ』だけの報告文化」を報告していたことも挙げている。2013年2月の Major Projects Authority のレビューが深刻な懸念を示した後、Major Projects Review Group はプログラムを「直ちに一時停止する」よう勧告した。同年5月、省は新しい IT 資産のうち3400万ポンドを償却する必要があると判断した。NAO は、これらの問題が、弱いプログラム管理、楽観的すぎる日程、「進捗についての透明性の欠如」に省が対処できるのかという広い懸念を生むと結論づけた。 [記録 ↗](https://www.nao.org.uk/wp-content/uploads/2013/09/10132-001-Universal-credit.pdf)
- **出典:** H. Jeff Smith, Mark Keil & Gordon Depledge『Keeping Mum as the Project Goes Under: Toward an Explanatory Model』(Journal of Management Information Systems 18(2), 2001)。マム効果をソフトウェアプロジェクトに当てはめた研究で、CONFIRM の事例（Effy Oz「When Professional Standards Are Lax: The CONFIRM Failure and Its Lessons」Communications of the ACM 37(10), 1994 から引いたもの）と、進捗に形がないという指摘の出典。引用は Mark Keil のサイトにある著者版による。Andrew P. Snow, Mark Keil & Linda Wallace『The Effects of Optimistic and Pessimistic Biasing on Software Project Status Reporting』(Information & Management 44(2), 2007)。プロジェクトマネージャー56人への調査、60%と2倍という数字、偏りの理由、細かい管理への警告の出典。Mark Keil, H. Jeff Smith, Charalambos L. Iacovou & Ronald L. Thompson「The Pitfalls of Project Status Reporting」(MIT Sloan Management Review 55(3), 2014)。責任と直す時間、権力の距離、上級スポンサー、誤った報告を増やした監査チームの出典。用語は Sidney Rosen & Abraham Tesser「On Reluctance to Communicate Undesirable Information: The MUM Effect」(Sociometry 33, 1970) によるもので、本項は上の論文を通して引いている。対抗原理は Herbert A. Simon「Designing Organizations for an Information-Rich World」(1969年9月1日付のタイプ原稿、Carnegie Mellon University Libraries 所蔵。Martin Greenberger 編『Computers, Communications, and the Public Interest』Johns Hopkins Press, 1971 に収録) から。事例は National Audit Office『Universal Credit: early progress』(HC 621, 2013年9月5日) の第14、19、2.2、2.3、3.23、23段落による。 — [原典 ↗](https://doi.org/10.1080/07421222.2001.11045677)
- **関連:** [現地現物 (Genchi Genbutsu (Go and See))](#現地現物-genchi-genbutsu-go-and-see) · [心理的安全性 (Psychological Safety)](#心理的安全性-psychological-safety) · [逸脱の常態化 (Normalization of Deviance)](#逸脱の常態化-normalization-of-deviance) · [サンクコストの誤謬 (Sunk Cost Fallacy)](#サンクコストの誤謬-sunk-cost-fallacy) · [アンドン（ラインを止める） (Andon (Stop the Line))](#アンドンラインを止める-andon-stop-the-line)

### 変更の初期故障 (Infant Mortality of Change)

`§ 127` · 運用

- **概念:** 複雑な機器の故障は、古くなるにつれてではなく、誰かが手を入れた直後（オーバーホール、部品の交換）に集まる。ソフトウェアでも、障害の大半は変更（デプロイ、設定のプッシュ）をきっかけに起きる。故障を防ぐための作業でさえ、しばらくはシステムを壊れやすくすることがある。
- **心得:** 触るたびに初期故障の時期に戻る。触るのは根拠があるときだけ
- **メカニズム:** 航空会社の整備は長く、「機械部品は摩耗するのだから、どんな装置の信頼性も運用年数に直接結びついている、という直感的な思い込み」の上にあった。だから「装置をオーバーホールする頻度が高いほど、故障から守られている」とされた。United Airlines が機体部品ごとに条件付き故障確率の曲線を描くと、曲線は六つの型に分かれた。初期故障の期間（「製造やオーバーホールの直後で、故障の確率が比較的高い期間」）と摩耗の期間の両方を持つのはバスタブ曲線（曲線 A）だけで、この型に当てはまったのは「品目のわずか4パーセント」だった。「分析した品目のおよそ89パーセントには摩耗の期間がなかった」。Nowlan と Heap によれば、複雑な品目の曲線にはたいてい初期故障があり、「取り付けた直後の故障の確率がかなり高いことも多い」。一方で、摩耗が始まる年齢は見つからない。だから支配的な故障モードがない限り、使用年数に上限を設けても複雑な品目の信頼性はほとんど上がらず、「多くの場合、定期オーバーホールは、ほかの点では安定したシステムに高い初期故障率を持ち込み、全体の故障率をかえって上げている」。従来のやり方で組んだ Douglas DC-8 の初期の整備計画では339品目が定期オーバーホールの対象だったが、新しい MSG-2 の手法で組んだ DC-10 では7品目だった。ソフトウェアの記録も同じ向きを指す。ただしこれは障害ごとのきっかけを数えたもので、変更直後の時間あたりの故障率ではない。Google の SRE 本は「SRE の経験では、障害のおよそ70%は稼働中のシステムへの変更が原因だ」と書く。2010年から2017年までの Google のポストモーテム数千件から見た障害のきっかけの上位二つは、バイナリのプッシュ（37%）と設定のプッシュ（31%）で、性能の劣化は5%、ハードウェアは2%だった。何か月も誰も触っていないサービスは、初期の故障の多くをすでに出し終えている。デプロイは、まだ本物のトラフィックに触れたことのないコードと設定を持ち込む。
- **対立概念:** **痛いならもっと頻繁にやる** — まれにしかしない変更は、大きくなり、手も慣れていない。Martin Fowler の「痛いなら、もっと頻繁にやれ」という言葉には三つの理由がある。こうした作業の多くは「やる量が増えるほどずっと難しくなる」こと、頻繁にやれば手応えが早く返ってくること、「頻繁にやるほど、私たちはうまくなる」ことだ。彼が挙げる作業にはリリースも入っている。触る理由ができるまで放っておいたシステムは、この法則が警告する変更を、より大きく、より慣れない形でため込むことになる（martinfowler.com, 2011年）。
- **判断の指針:** 安定したシステムへの変更（デプロイ、設定のプッシュ、ハードウェアの交換、保守のための再起動）の後の数時間を、いちばん危ない時期として扱う。段階的に出し、よく見張り、すぐ戻せるようにしておく。新しい部品や修理した部品は、全負荷をかける前に慣らし運転かカナリアを通す。航空会社の整備工場が、オーバーホールしたエンジンを翼に戻す前にテストセルで回すのと同じだ。安定した複雑なシステムを、暦だけを理由にオーバーホールしたり再起動したりしない。直すべき不具合、誰かが必要とする機能、測って見えた異常のような理由があるときに変える。依存ライブラリや OS のアップグレードのように、いずれ来る変更は例外だ。ため込まずに小さく頻繁に入れ、一つずつ見張りやすく、戻しやすくしておく。メモリをリークするプロセス、交換率が年々上がるディスク、疲労する部品のように、年数とともに劣化するのが測れているものは、予定を決めて退役させるか再起動する。
- **実例:** 2021年10月4日、Facebook のグローバルなバックボーンで定例の保守作業をしていたとき、バックボーンの容量がどれだけ使えるかを確かめるために出したコマンドが、意図せずバックボーンの接続をすべて落とし、世界中のデータセンターを切り離した。こうしたコマンドを止めるための監査ツールにはバグがあり、このコマンドを止められなかった。バックボーンが消えたため Facebook の DNS サーバは BGP の広告を取り下げ、インターネットのほかの部分からはサーバが見つからなくなった。ふだんの経路ではアクセスできず、エンジニアをデータセンターの現地に送り、問題を調べてシステムを再起動させるしかなかった。 [記録 ↗](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/)
- **出典:** F. Stanley Nowlan & Howard F. Heap『Reliability-Centered Maintenance』(United Airlines が米国防次官補室の委託で作成, 報告書 AD-A066579, 1978)。2.8節「Age-Reliability Characteristics」が六つの型、"just 4 percent of the items fell into this pattern (curve A)"、"scheduled overhaul actually increases the overall failure rate by introducing a high infant-mortality rate in an otherwise stable system." の出典。第1章と1.1節が従来の思い込みと DC-8、DC-10 の整備計画の出典で、5.3節がテストセルでの試運転の出典。項目名は本項がつけたもので、Nowlan と Heap の言い回しをもとにしている。Benjamin Treynor Sloss「Introduction」、Beyer, Jones, Petoff & Murphy 編『Site Reliability Engineering』(O'Reilly, 2016)。"SRE has found that roughly 70% of outages are due to changes in a live system." の出典。Beyer, Murphy, Rensin, Kawahara & Thorne 編『The Site Reliability Workbook』(O'Reilly, 2018) の付録 C「Results of Postmortem Analysis」。2010年から2017年までの障害のきっかけの上位の出典。Yennun Huang, Chandra Kintala, Nick Kolettis & N. Dudley Fulton『Software Rejuvenation: Analysis, Module and Applications』(25th International Symposium on Fault-Tolerant Computing, 1995)。ソフトウェアの若返りを "gracefully terminating an application and immediately restarting it at a clean internal state" とする定義の出典。ディスクで摩耗が早く始まるという知見は Bianca Schroeder & Garth A. Gibson『Disk failures in the real world: What does an MTTF of 1,000,000 hours mean to you?』(FAST, 2007) による。この二つは、年数とともに劣化するのが測れているものを予定を決めて退役させるか再起動するという指針の裏づけ。対抗原理は Martin Fowler「FrequencyReducesDifficulty」(martinfowler.com, 2011年7月28日) から。 — [原典 ↗](https://archive.org/details/DTIC_ADA066579)
- **関連:** [小さな変更 (Small Changes)](#小さな変更-small-changes) · [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering) · [レーマンのソフトウェア進化の法則 (Lehman's Laws of Software Evolution)](#レーマンのソフトウェア進化の法則-lehmans-laws-of-software-evolution) · [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem) · [バグ修正が持ち込むバグ (Bad Fix Injection)](#バグ修正が持ち込むバグ-bad-fix-injection)

### ELIZA 効果 (ELIZA Effect)

`§ 128` · ヒューマンインタフェース

- **概念:** 会話を続けられるだけのプログラムに、人は理解を読み込む。そして、持っていない知識や判断力まであると思い込む。
- **心得:** 理解は会話のうまさではなく、導く結論で測る
- **メカニズム:** Joseph Weizenbaum の ELIZA は、利用者が打ち込んだ文からキーワードを見つけ、スクリプトの規則で利用者自身の言葉を組み替えて返した。よく知られたスクリプトはロジャーズ派の心理療法家をまねたものだ。Weizenbaum がこの会話の形を選んだのは、精神科の面接では一方が「現実の世界についてほとんど何も知らないふりをしてよい」からだった。残りは打ち込む人の側が補った。Weizenbaum によれば、利用者は「（現実の会話でも錯覚でありうる）その印象を、相手にあらゆる背景知識、洞察、推論の力があると考えることでさらに守る。だが繰り返すが、それらは話し手が会話に持ち込んだものだ」。意味の取りにくい返事が来ても、像が崩れるとは限らない。もっと込み入った解釈をもっともらしく見せる理屈づけが加わって、「相手の像が高まる結果にも十分なりうる」。その理屈づけが大きくなりすぎて自己矛盾を起こしたとき、はじめて像全体が崩れることがある。「ELIZA（今のスクリプトの）が人間ではないと納得させるのに、ひどく苦労した被験者もいた」。Weizenbaum 自身が実務上の教訓を引き出している。「重要な決定は、ますますコンピュータの出力を受けて下されるようになっている」。そして ELIZA は「ほかに何も示さないとしても、理解しているという錯覚、ひいては信頼に値する判断力があるという錯覚を、作り出して保つのがいかにたやすいかを示している。そこにはある種の危険が潜んでいる」。自動化バイアスは、補助の出力を確かめずに頼ってしまうことだ。こちらはその手前、そもそもシステムが何を分かっていると思うかの話で、やり取りが人と話しているように見えるほど、人は多くを分かっていると思い込む。
- **対立概念:** **志向的構え** — 設計から振る舞いを予測するには複雑すぎるシステムでは、信念や目的があるとみなして予測するのが、しばしば唯一の現実的なやり方だ。Dennett は、最良のチェス用コンピュータについて、そうした予測は「ほかのどんな予測も手に負えないところで機能する」と論じ、その選択は「実用上のものであって、それ自体が正しいわけでも誤っているわけでもない」とした。システムを設計し直す役に回るときは、設計的構えに切り替えればよいとも書いている（The Journal of Philosophy, 1971年）。
- **判断の指針:** チャットボットやエージェントに仕事を任せる前に、Weizenbaum が教師ならこうすると書いたやり方で試す。「理解しているかどうかの決め手は、教師なら誰でも知っているとおり、会話を続けられるかではなく、言われたことから妥当な結論を導けるかだ」。正しい結論が分かっている事例で確かめ、流暢な説明は証拠に数えない。インタフェースは誤解を隠すのではなく見えるように作る。依頼を言い直させる、答えの根拠を示させる、分からないときは分からないと言わせる。試した結果以上に有能に見せるために、人の名前や声やペルソナを付けない。エージェントがテストを通したがっている、という言い方は予測の手段としてなら構わない。その予測が外れたら、設計（プロンプト、ツール、学習データ）を見に行く。
- **実例:** OpenAI の『GPT-4o System Card』（2024年8月）によれば、レッドチーミングや社内のユーザーテストを含む初期の試験で、利用者がモデルとのつながりを感じていることをうかがわせる言葉を使うのが観察された。「今日が一緒にいられる最後の日だね」のような言葉だ。カードは、擬人化のリスクは GPT-4o の音声機能で高まりうるとし、人間のような忠実度の高い声で内容を生成すると、ハルシネーションが引き起こす問題が悪化し、「ますます見当違いの信頼につながる」おそれがあると書いている。 [記録 ↗](https://openai.com/index/gpt-4o-system-card/)
- **出典:** Joseph Weizenbaum『ELIZA—A Computer Program For the Study of Natural Language Communication Between Man And Machine』(Communications of the ACM 9(1), 1966)。プログラムの仕組み、利用者が会話に持ち込むもの、引用、理解の決め手の出典。「ELIZA 効果」という名前は後から付いたもので、論文の中にはない。対抗原理は Daniel C. Dennett『Intentional Systems』(The Journal of Philosophy 68(4), 1971) の p. 91 から。事例は OpenAI『GPT-4o System Card』(2024) の 5.1 節「Anthropomorphization and Emotional Reliance」による。 — [原典 ↗](https://doi.org/10.1145/365153.365168)
- **関連:** [自動化バイアス (Automation Bias)](#自動化バイアス-automation-bias) · [テストオラクル問題 (Test Oracle Problem)](#テストオラクル問題-test-oracle-problem)

### 終わらない九月 (Eternal September)

`§ 129` · 組織

- **概念:** コミュニティが規範を教えられる速さを超えて新しい人が来ると、規範は受け継がれなくなり、薄れはじめる。
- **心得:** 規範を教える人も、教わる人と同じ速さで増やす
- **メカニズム:** 多くのオンラインコミュニティでは、規範はどこにも書かれていない。Kraut、Burke、Riedl は、そうした規範は「暗黙のもので、観察して学ぶしかない」とし、新しく来た人は「集団の中でのふるまいを導く規範をまだ知らない」と書き、「たいていのオンラインコミュニティでは、社会化の過程は非公式で、一人ひとり個別だ」と指摘する。新しい人は古参から一回ずつのやり取りで学ぶ。だから、受け入れられる新人の数は、古参が教えるのに割ける時間で決まる。Usenet では毎年秋にこの限界が見えていた。Jargon File の記述では、毎年やって来る新入生の波は「数か月で同化できた。だが1993年9月、AOL の利用者が Usenet に投稿できるようになり、古参が彼らをなじませる力はほとんど追いつかなくなった」。1994年1月、Dave Fischer はこうまとめた。「1993年9月は、終わらなかった九月としてネットの歴史に残るだろう」。衰退は自動的に起きるわけではない。2014年5月に Reddit が NoSleep を既定の購読先に加えると、購読者は一か月足らずで倍になり、新しい人が大勢で規範を破った。それでも Kiene、Monroy-Hernández、Hill が話を聞いたメンバーは、NoSleep が持ちこたえたのは、モデレーターの一貫した取り締まり、ふつうのメンバーによる規範の徹底、違反を抑える道具のおかげだとした。同じ衝撃を受けた Reddit の10のコミュニティを調べた Lin らの結果は、それらが「成長の後も質が高く、以前の姿に近いまま」だという見方を支持し、「強いモデレーションも、高評価を多く、苦情を少なく保つのに役立つ」ことも示した。どの事例も、規範を伝える力が流入に合わせて増えるかどうかを指している。
- **対立概念:** **新人に噛みつくな** — コミュニティには、いまの規範をそのまま守ることより新人のほうが必要なことがある。善意の失敗にはやさしく接し、新人がルールを変えられるようにしておく。Halfaker、Geiger、Morgan、Riedl によれば、「参加の大幅な増加に直面して質と一貫性を保つために Wikipedia のコミュニティが加えたいくつかの変更は、皮肉にも、それらが管理しようとした成長そのものを損なった」。投稿を差し戻すこと、とくにアルゴリズムによる道具で差し戻すことが善意の新人を追い払い、ルールは新しい編集者が出す変更に対して硬直した（American Behavioral Scientist, 2013年）。
- **判断の指針:** 新しく来る人（コントリビュータ、新しく採用した人、フォーラムの利用者）と、実際に応対する人（レビュアー、メンター、モデレーター）の比を見ておく。その比が跳ね上がったら、門を狭める前に教える力を増やす。規範は人が手を動かす場所に置く（プルリクエストのテンプレート、issue のフォーム、最初の画面）。ふつうのメンバーが規範破りを指摘して直せるようにする。メンターを割り当てる。一人の新人が一度に出せる量に上限を設ける。形を直せば使える善意の投稿は、差し戻さずに直して受け入れる。コラボレーター限定のプルリクエストや招待した人だけが参加できる仕組みのような固い門は、流入の大半が善意でないときのためにとっておき、波が引いたら見直す日付を付けておく。古参が一人ずつ迎えられる程度の新人しか来ないなら、どれも要らない。
- **実例:** 2026年2月、GitHub の Ashley Wolf は、オープンソースはいま独自の終わらない九月を迎えていると書いた。メーリングリストの時代には、コントリビュータはパッチを送る前に「購読し、しばらく読むだけで過ごし、文化を理解」しなければならなかった、と彼女は書く。いまは「新しい利用者だけではない。投稿の量そのものだ」。GitHub はすでに、メンテナがプルリクエストの作成をコラボレーターに限ったり、プルリクエストを完全に止めたりできるリポジトリ単位の設定と、一時的なやり取りの制限を出していた。プルリクエストを開く前に紐づいた issue を求めるといった門も検討していた。記事はこうも書いている。「制限は、善意で動く初めてのコントリビュータに不釣り合いに重くのしかかることがある」。 [記録 ↗](https://blog.github.com/open-source/maintainers/welcome-to-the-eternal-september-of-open-source-heres-what-we-plan-to-do-for-maintainers/)
- **出典:** Dave Fischer の alt.folklore.computers への投稿 (Usenet, 1994年1月)。"September 1993 will go down in net.history as the September that never ended." の出典。毎年の新入生の波と 1993年9月の AOL の話は Jargon File の項目「September that never ended」による。新人と、非公式な社会化の話は Robert E. Kraut, Moira Burke, John Riedl & Paul Resnick「The Challenges of Dealing with Newcomers」、Robert E. Kraut & Paul Resnick『Building Successful Online Communities』(MIT Press, 2012) から。引用は Kraut, Burke & Riedl による出版前の原稿「Dealing with Newcomers」による。NoSleep の事例は Charles Kiene, Andrés Monroy-Hernández & Benjamin Mako Hill『Surviving an "Eternal September": How an Online Community Managed a Surge of Newcomers』(CHI, 2016)。Reddit の10のコミュニティは Zhiyuan Lin, Niloufar Salehi, Bowen Yao, Yiqi Chen & Michael S. Bernstein『Better When It Was Smaller? Community Content and Behavior After Massive Growth』(ICWSM, 2017)。対抗原理は Aaron Halfaker, R. Stuart Geiger, Jonathan T. Morgan & John Riedl『The Rise and Decline of an Open Collaboration System: How Wikipedia's Reaction to Popularity Is Causing Its Decline』(American Behavioral Scientist 57(5), 2013) から。事例は Ashley Wolf「Welcome to the Eternal September of open source. Here's what we plan to do for maintainers.」(The GitHub Blog, 2026年2月12日) による。対抗原理の名前は Wikipedia のガイドライン「Please do not bite the newcomers」から。 — [原典 ↗](https://groups.google.com/g/alt.folklore.computers/c/wF4CpYbWuuA/m/jS6ZOyJd10sJ)
- **関連:** [ブランドリーニの法則 (Brandolini's Law)](#ブランドリーニの法則-brandolinis-law) · [ダンバー数 (Dunbar's Number)](#ダンバー数-dunbars-number) · [割れ窓理論 (Broken Windows Theory)](#割れ窓理論-broken-windows-theory) · [知識の呪い (Curse of Knowledge)](#知識の呪い-curse-of-knowledge)

### インセンティブ両立性 (Incentive Compatibility)

`§ 130` · インセンティブ

- **概念:** 共有の資源を、利用者が自分について申告した内容で配る仕組みでは、申告はいちばん得になる方向へずれていく。正直に申告することが各自にとって最善の手になっていない限り、そうなる。
- **心得:** 自己申告を信じる前に、ずらすと何が得かを問う
- **メカニズム:** Hurwicz は経済のメカニズムを、メッセージのやりとりとして捉えた。参加者ははじめ、それぞれ自分のことしか知らず、メッセージを送る。決まった規則が、全員のメッセージから結果を決める。2007年の選考委員会は、その落とし穴をはっきり書いている。「エージェントが真実を語るという前提はない。真実を語るのは、それが自分の利益になるときだけだ」。Samuelson は公共財についてこれに気づいていた。「誰にとっても、偽りの信号を送ることが利己的な利益になる」。Hurwicz 自身もノーベル賞講演で、そうしたメカニズムの一つについての Samuelson の指摘を定式化し、「ほかの全員が真実を告げていて、いまあなたの番なら、たいていは自分の選好を偽ったほうが得をする」と書いている。この誘惑を消す性質を持ち込んだのは、Hurwicz の1972年の論文だ。委員会の言い方では、自分の私的な情報を正直に報告することがどの参加者にとっても支配戦略になっているとき、そのメカニズムはインセンティブ両立的だという。スケジューラ、クォータの仕組み、重大度の欄はどれもこの種のメカニズムで、自分に何が要るかを知っているのは申請を書く本人だけだ。グッドハートの法則の指標と違い、ここでの数字は申告する本人しか知らない私的な情報で、割り当てを決める前に誰かが確かめることはできない。DRF の著者らはクラウド運用者から聞いた話をもとに、「利用者がスケジューラを操作しようとするのはよくあることだ」と書く。Yahoo! のある Hadoop MapReduce データセンターでは、map のスロットが混んでいると気づいた利用者が、自分のジョブをすべて長い reduce フェーズとして投入し、MapReduce が map フェーズでやる仕事をその中で自前でこなした。高い利用率を約束できる利用者にだけ専用マシンを与えた別の大手検索企業では、利用者が利用率をかさ上げするためにコードのあちこちへ無限ループを仕込んだ。直すのは利用者ではなく規則のほうだ。「DRF は耐戦略的だ。利用者が要求について嘘をついても、自分の割り当てを増やせない」。Savage らは TCP の直し方を示し、「受信側は不正をしても転送速度を下げることしかできず、不正をする動機がなくなる」ようにした。正直さにも代価がある。委員会によれば、Hurwicz は同じ論文で、いくつかの弱い仮定のもとで、標準的な交換経済では、参加して損をする人を出さないインセンティブ両立的なメカニズムで、パレート最適な結果を出せるものはないことも証明した。
- **対立概念:** **互恵による協力** — 同じ相手とまた付き合うことになるなら、協力を強制する規則がなくても、協力は続きうる。Axelrod と Hamilton は、「互恵にもとづく協力」である TIT FOR TAT がいったん定着すれば、「互いに関わる個体がふたたび出会う確率 w が十分に大きい限り、どんな突然変異の戦略の侵入にも耐えられる」ことを示した。一方で「二度と出会わない」二者にとっては、常に裏切るのが唯一の解だ。本項の読みでは、毎週顔を合わせる数チームでクラスタを分け合うなら、仕組みを作るより、申告をそのまま受けて水増しには次の回で応えるほうが安くつく（Science, 1981年）。
- **判断の指針:** 利用者が申告し、それで取り分が決まる数字をすべて書き出す。CPU とメモリの要求量、クォータ、ジョブの優先度、チケットの重大度などだ。それぞれについて、多めに申告すると何が得かを考え、多めに申告した本人に代価がかかるようにする。クォータは使った量でなく要求した量で差し引く。要求したまま使っていない分は回収する。申告された数字を信じるのでなく、実際の使用量を測る。割り当ての規則は、多く求めた人ほど得をするものより、DRF のように嘘をついても得をしないものを選ぶ。インターネット上の受信側のように、利用者が匿名か遠い相手なら、申告はずらされると考える。毎週顔を合わせる数チームで資源を分け合うなら、耐戦略的な仕組みまでは作らない。申告はそのまま受け、実際の使用量を一緒に見て、水増しがあれば次の場で取り上げる。水増しすれば次の回で本人が損をする形にしておく。
- **実例:** Google が2015年に発表したクラスタ管理システム Borg の論文によれば、Google は必要以上のクォータを買わないよう利用者に勧めているが、将来の不足に備えられるので多くの利用者は買いすぎる。Google は低い優先度のクォータを売りすぎることで、これに対応している。タスクが実際に使うより多くの資源を要求する利用者もいる。要求より多くの RAM やディスクを使ったタスクを、Borg はふつう強制終了するからだ。初期の Borg はタスクの隔離が弱く、一部の利用者は自分のタスクの隣に置かれるタスクを減らすために資源の要求をかさ上げし、利用率を下げた。資源の回収で余った分の一部は取り戻せたが、すべてではなかった。 [記録 ↗](https://research.google.com/pubs/archive/43438.pdf)
- **出典:** Leonid Hurwicz「On informationally decentralized systems」、C. B. McGuire & R. Radner 編『Decision and Organization』(North-Holland, 1972)。インセンティブ両立性の概念と不可能性の結果の出典で、本項はスウェーデン王立科学アカデミーの賞選考委員会『Mechanism Design Theory: Scientific background on the Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel 2007』(2007年10月15日) の要約による。定義、"There is no presumption that the agents will tell the truth"、Samuelson の引用も同じ文書から。Leonid Hurwicz『But Who Will Guard the Guardians?』(ノーベル賞講演, 2007年12月8日)。"you will in general gain by misrepresenting your preferences" の出典。Ali Ghodsi, Matei Zaharia, Benjamin Hindman, Andy Konwinski, Scott Shenker & Ion Stoica『Dominant Resource Fairness: Fair Allocation of Multiple Resource Types』(NSDI, 2011)。Yahoo! と検索企業の話、耐戦略性の出典。Stefan Savage, Neal Cardwell, David Wetherall & Tom Anderson『TCP Congestion Control with a Misbehaving Receiver』(ACM SIGCOMM Computer Communication Review 29(5), 1999)。不正の動機をなくす TCP の改変の出典。Abhishek Verma, Luis Pedrosa, Madhukar Korupolu, David Oppenheimer, Eric Tune & John Wilkes『Large-scale cluster management at Google with Borg』(EuroSys, 2015)。事例の出典。対抗原理は Robert Axelrod & William D. Hamilton『The Evolution of Cooperation』(Science 211(4489), 1981) から。 — [原典 ↗](https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2007.pdf)
- **関連:** [グッドハートの法則 (Goodhart's Law)](#グッドハートの法則-goodharts-law) · [コブラ効果 (Cobra Effect)](#コブラ効果-cobra-effect) · [共有地の悲劇 (Tragedy of the Commons)](#共有地の悲劇-tragedy-of-the-commons) · [エンドツーエンド原理 (End-to-End Arguments)](#エンドツーエンド原理-end-to-end-arguments)

### 共有地の悲劇 (Tragedy of the Commons)

`§ 131` · インセンティブ

- **概念:** 誰にでも開かれ、誰も管理していない資源では、少し多く使った得は使った本人がすべて受け取り、費用は全員に薄く広がる。だから使う量は増え続け、やがて資源は全員にとって悪くなる。
- **心得:** ルールのない共有資源は、使いすぎられると見ておく
- **メカニズム:** Hardin は William Forster Lloyd の1833年の小冊子から筋書きを借り、「誰にでも開かれた牧草地を思い浮かべてほしい」と書き出した。牛飼いはそれぞれ、牛をもう一頭増やすと自分にどれだけ得かを考える。売った代金はすべて自分のものなので、得はほぼ +1 になる。だが「過放牧の影響は牛飼い全員で分け合う」ので、その牛飼いが負う損は「-1 のほんの一部にすぎない」。どの牛飼いも同じ答えにたどり着き、「共有地での自由は、全員に破滅をもたらす」。汚染は同じ計算の裏返しだ。共有地に流した廃棄物の費用のうち自分が負う分は、先に処理する費用より小さい。控えるよう頼むだけでは、頼みを聞かない者が得をする。「自発的な税は良心のない者を利するとわかっているから、私たちは強制的な税を受け入れる」。Hardin は私有財産「あるいはそれに形の上で似たもの」のほかに、「影響を受ける人々の大多数が合意した、相互の強制」を処方に挙げ、手本にパーキングメーターを使った。「禁止ではなく、注意深く傾けた選択肢」を差し出す。1998年に Hardin は、批判の文献から判断すると、元の論文の「いちばん重い誤り」は「管理されていない」という形容詞を落としたことだったと書いた。共有の CI ランナー、ステージングのデータベース、チームのクラウドアカウント、無料の公開 API も、誰も管理していなければ同じように動く。ジョブもクエリもクローラも、速くなった分は自分のものにし、費用はほかの全員に広げる。NTP Pool Project は、自分たちが2003年に始まったのは「人気の NTP サーバで資源の消費が急速に増え、それらのサーバが運用をやめていくという問題への対応」だったと書いている。
- **対立概念:** **コモンズを治める** — 互いに話し合える利用者は、持ち主や規制する役所がいなくても、共有の資源を自分たちで治めることが多い。Ostrom は「取調官は、囚人どうしが話せないようわざと引き離しておく。共有資源の利用者には、そんな制約はない」と書く。彼女のチームが分析した事例研究について、彼女は「自分たちで組織した仕組みではどれも」利用者が誰が使えるかの境界のルール、資源から得られる分の分け方のルール、監視、地元での制裁を自ら作っていたと書く。人々が「互いを知らず、うまく話し合えない」場合には、悲観的な予測が「かなりの支持」を得た（ノーベル賞講演, 2009年）。
- **判断の指針:** 共有の資源（CI ランナー、ステージング環境、共有データベース、チームのクラウドアカウント、公開 API）ごとに、ルールを決めるのが誰かをはっきりさせ、三つのルールを書く。誰が使えるか。一人が一度にどれだけ取れるか（クォータ、レート制限、同時実行数の上限）。超えた人がどうなるか。罰は軽く始め、繰り返すほど重くする。使用量はチームやクライアントごとに見えるようにし、費用が原因を作った側にかかるようにする。大口の外部利用者には、NTP Pool がベンダーゾーンでやっているように、専用のキーかエンドポイントを渡す。利用者が互いに話し合える数チームなら、ルールは上から渡さず一緒に書いてもらう。クローラや出荷済みの機器のように、利用者が匿名か外部なら、エンドポイントを公開する前に自分で上限を決める。
- **実例:** 2025年4月、Wikimedia Foundation は、2024年1月以降マルチメディアのダウンロードに使われる帯域が50%増え、その多くは AI モデルに画像を与えるために Wikimedia Commons を収集する自動プログラムによるものだと報告した。配信がいちばん高くつくコアデータセンターまで届くトラフィックの少なくとも65%がボットからで、ページビュー全体ではボットの割合は約35%にすぎない。記事によれば、底上げされた平常時の負荷のせいで急増に対応する余裕が減っている。2024年12月に Jimmy Carter が亡くなったあとは、多くの人が1980年の Ronald Reagan との討論会の1時間半の動画を再生してネットワークのトラフィックが平常の倍になり、約1時間、Wikimedia のインターネット接続のいくつかが完全に埋まった。Foundation はこれを「コンテンツは無料だが、インフラは無料ではない」とまとめ、自動的なコンテンツの消費に境界を設ける取り組みを始めた。 [記録 ↗](https://diff.wikimedia.org/2025/04/01/how-crawlers-impact-the-operations-of-the-wikimedia-projects/)
- **出典:** Garrett Hardin『The Tragedy of the Commons』(Science 162(3859), 1968)。牧草地、牛飼いの損得の計算、汚染、自発的な税、相互の強制、パーキングメーターの出典。この論文の主題は人口の増加で、そこでは「産む自由を手放す」ことを説いている。本項が使うのは共有地のモデルだけだ。Hardin は、筋書きを William Forster Lloyd の1833年の小冊子から借りたと書いている。Garrett Hardin「Extensions of "The Tragedy of the Commons"」(Science 280(5364), 1998)。抜け落ちた "unmanaged" という語の出典。NTP Pool Project「The NTP Pool for vendors」(ntppool.org)。プールが始まった理由とベンダーゾーンの出典。Birgit Mueller, Chris Danis & Giuseppe Lavagetto (Wikimedia Foundation)「How crawlers impact the operations of the Wikimedia projects」(Diff, 2025年4月1日)。事例の出典。対抗原理は Elinor Ostrom『Beyond Markets and States: Polycentric Governance of Complex Economic Systems』(ノーベル賞講演, 2009年12月8日) から。講演は著書『Governing the Commons』(Cambridge University Press, 1990) の設計原理の改訂版も挙げている。「互いを知らず」の一文は、講演が引く Elinor Ostrom, Roy Gardner & James Walker『Rules, Games, and Common-Pool Resources』(University of Michigan Press, 1994) の言葉。 — [原典 ↗](https://doi.org/10.1126/science.162.3859.1243)
- **関連:** [インセンティブ両立性 (Incentive Compatibility)](#インセンティブ両立性-incentive-compatibility) · [善意ではなく仕組み (Mechanisms, Not Good Intentions)](#善意ではなく仕組み-mechanisms-not-good-intentions) · [傍観者効果 (Bystander Effect)](#傍観者効果-bystander-effect)

### 最適化者の呪い (Optimizer's Curse)

`§ 132` · 意思決定

- **概念:** 誤差のある見積りをいくつか並べていちばん良く見えるものを選ぶと、どの見積りも正直に出したものでも、勝った案の見積りは高めに偏る。だから選んだ案は平均すると、選ぶ決め手になった数字に届かない。
- **心得:** 選んだ案は、選ばせた数字に届かないと見ておく
- **メカニズム:** James Smith と Robert Winkler は、案ごとの価値を見積もっていちばん高いものを勧める意思決定分析から話を始める。「見積りを額面どおりに受け取ってそれに従って選ぶと、見積りが偏っていなくても、選んだ案の価値は見積りより低くなると予想すべきだと示す」。どの見積りにも誤差があり、たまたま高く見積もられた案ほど一位になりやすい。だから順位づけは、価値と一緒に誤差も拾ってしまう。いちばん単純な例では、本当の価値が等しい三つの案を、互いに独立で正規分布に従う偏りのない見積りで比べると、一位の見積りは本当の価値を、平均で見積りの標準偏差の85%ぶん上回る。案が十個なら154%になる。この差は、本当の価値どうしが離れているほど、見積りが正確なほど小さくなり、比べる案の数が増えるほど大きくなる。Kodak の38件の意思決定分析を正解とみなし（付加価値の合計は4億8,700万ドル）、それぞれの見積りに10%の誤差を加えたシミュレーションでは、主張される付加価値の平均は6億7,800万ドルになった。期待が外れる理由は「見積りそのものに偏りがあるからではなく、選ぶという過程そのもののせいだ」。著者らはこれをオークションの勝者の呪いにあたるものと呼び、入札に限らず「あらゆる知的な意思決定」に及びうると書く。対策はベイズ的だ。それぞれの見積りを事前の見込みと組み合わせて縮め、誤差の大きい見積りほど強く縮める。これで順位が変わることもある。「価値を見積もりにくい案は、見積りは低いがより正確な案に抜かれることがある」。機械学習でもハイパーパラメータを調整するときに同じ力が働く。Cawley と Talbot によれば、ばらつきのある交差検証のスコアを最適化すると、モデル選択の段階が過学習を起こしうる。同じデータで性能を報告すれば「楽観的な偏り」が出る。だから「モデル選択は、モデルを当てはめる過程の一部として扱わなければならない」。トワイマンの法則とは違い、ここにはバグがない。数字がすべて正直でも、勝者の数字は膨らんでいる。
- **対立概念:** **不確かさには楽観で臨む** — 同じ選択が何度も回ってきて、試すたびに何かがわかるなら、よくわかっていない案ほど、割り引くのではなく上乗せして評価する。上側信頼限界による選択は、どこまで良くありうるかで案を並べる。Sutton と Barto は「貪欲でない行動のなかからは、見積りが最大にどれだけ近いかと、その見積りの不確かさの両方を考えに入れて、本当に最適である見込みに応じて選ぶほうがよい」と書いている（『Reinforcement Learning: An Introduction』第2版, 2018年）。縮める補正は逆向きに働き、まさにそういう案を見送らせる。
- **判断の指針:** 多くの候補から勝者を選んだとき（A/B テストの案、ベンチマークの実行、ハイパーパラメータの設定、ベンダーの比較、競合する企画）、勝者の数字をそのまま得られる効果として報告しない。選ぶのに使っていないデータで測り直す。ホールドアウト群、手をつけていないテストセット、確認のための再実験だ。それができないときは、結果を見る前に予想していた値に向けて見積りを割り引く。測定の誤差が大きいほど、候補が多いほど強く割り引く。勝者がほかを誤差よりはるかに大きく引き離しているなら、補正は小さく、手間をかけるまでもない。次にどの案を試すかのように、安くて何度も繰り返す選択なら、割り引くより不確かな案を試す。
- **実例:** Airbnb のあるチームは2か月ほどのあいだに、それぞれチームの目標指標で統計的に有意な改善を示した六つの実験をリリースした。測った効果を足すと7.2%だったが、六つのどれも受けていないホールドアウト群で測ると4%だった。ただの誤差（記事は二つの数字に有意な差がないかもしれないと断っている）や季節性などいくつかの原因を挙げたうえで、チームは選択バイアス、つまり勝者の呪いを「ほぼすべてのオンライン実験基盤に存在する」原因として取り上げた。補正を実験レポートの基盤に組み込み、合計を5.3%に直した。 [記録 ↗](https://medium.com/airbnb-engineering/selection-bias-in-online-experimentation-c3d67795cceb)
- **出典:** James E. Smith & Robert L. Winkler『The Optimizer's Curse: Skepticism and Postdecision Surprise in Decision Analysis』(Management Science 52(3), 2006)。条件付きで偏りのない見積りから最大のものを選ぶと期待外れになるという結果、期待外れの大きさの数値、Kodak のシミュレーション、勝者の呪い (Capen, Clapp & Campbell, 1971, 論文での引用による) とのつながり、ベイズ的な縮小の出典。Gavin C. Cawley & Nicola L. C. Talbot『On Over-fitting in Model Selection and Subsequent Selection Bias in Performance Evaluation』(Journal of Machine Learning Research 11, 2010)。ハイパーパラメータ調整で起きる同じ現象の出典。Milan Shen & Minyong Lee「Selection Bias in Online Experimentation」(The Airbnb Tech Blog, 2017。論文版は Minyong R. Lee & Milan Shen, KDD 2018)。事例の出典。対抗原理は Richard S. Sutton & Andrew G. Barto『Reinforcement Learning: An Introduction』(MIT Press, 第2版, 2018) の 2.7 節、上側信頼限界による行動選択から。 — [原典 ↗](https://jimsmith.host.dartmouth.edu/wp-content/uploads/2022/04/The_Optimizers_Curse.pdf)
- **関連:** [生存者バイアス (Survivorship Bias)](#生存者バイアス-survivorship-bias) · [トワイマンの法則 (Twyman's Law)](#トワイマンの法則-twymans-law) · [大半のアイデアは失敗する (Most Ideas Fail)](#大半のアイデアは失敗する-most-ideas-fail)

### メタステーブル障害 (Metastable Failures)

`§ 133` · 分散システム

- **概念:** 公称の容量より下で効率よく回しているシステムでも、短いきっかけで過負荷に押し込まれることがある。そうなると、システム自身の再試行、キャッシュミス、フェイルオーバーが、きっかけが消えたあとも過負荷を続けさせる。負荷を捨てる、再試行を止める、再起動するといった強い手を誰かが打つまで抜け出せない。
- **心得:** 障害が何で始まったかだけでなく、何で続いたかを問う
- **メカニズム:** Nathan Bronson、Abutalib Aghayev、Aleksey Charapko、Timothy Zhu は、負荷の出どころを制御できないオープンなシステムで、「きっかけによってシステムが悪い状態に入り、きっかけを取り除いてもその状態が続く」障害を描いた。システムは安定した状態から始まる。負荷が「暗黙の、目に見えない」しきい値を超えると、脆弱な状態になる。まだ健全で、「多くの本番システムは、安定した状態よりはるかに効率がよいので、脆弱な状態でずっと動かすことを選んでいる」。そこへネットワークの一瞬の途切れ、キャッシュの喪失、負荷の急増のようなきっかけが一時的な過負荷を起こし、持続効果（多くは仕事の増幅か効率の低下）がシステムをその状態に留める。再試行の例では、データベースは毎秒300クエリ未満なら速く答える。アプリケーションは毎秒280クエリで動いていて、1秒以内に返らないクエリを再試行する。10秒のネットワーク障害のあと、再試行が負荷を毎秒560に保ち、すべてのクエリがタイムアウトする。回復するのは、負荷が毎秒150未満か、再試行が毎秒20未満に下がったときだけだ。キャッシュの例では、ヒット率90%のおかげで毎秒300クエリのデータベースが毎秒3,000をさばける。だが毎秒300を超える負荷でキャッシュを失うとデータベースが過負荷になり、キャッシュは二度と埋まらない。キャッシュを埋める役のアプリケーションがタイムアウトしてしまうからだ。「ヒット率90%のキャッシュを失うと、クエリは10倍に増幅される」。つまり「こうした障害の根本原因は、システムの効率や信頼性を高める機能であることが多い」。著者らは根本原因を、きっかけではなく持続させるループに置く。障害は最初はきっかけのせいにされがちだ。その後 Lexiang Huang らは公開された障害報告を調べてこうした障害を21件見つけ、Twitter 社内の1件を加えた11組織22件を分析した。過去10年の AWS の大きな障害15件のうち少なくとも4件がこれで、調べた障害の半数以上は再試行が持続させていた。静的安定性や一定の作業量は、これを避けるための設計だ。本項はそれらが防ごうとしている障害そのもの、原因より長生きするループを扱う。
- **対立概念:** **ハイゼンバグ仮説** — 本番のソフトウェアの障害の大半は一時的で、きれいな状態からやり直せば消える。だから再試行とフェイルオーバーは、ふだんの日には利用者に見えたはずの失敗を何もなかったことにしてくれる。やり直した操作は「二度目はたいてい失敗しない」という Gray の推測が、その根拠だ。再試行の予算、負荷の切り捨て、一時停止で上限をかけるたびに、本来なら隠せたはずの一時的な障害の一部が利用者に届く。
- **判断の指針:** 何かがうまくいかないときに仕事を増やす仕組み（各層の再試行、フェイルオーバー、データベースまで落ちてくるキャッシュミス、遅いエラー処理）ごとに、最悪の増幅率を書き出し、上限を設ける。再試行の予算を決める、再試行したリクエストの優先度を下げる、エラー処理の経路を軽くする、呼び出し側があきらめてもキャッシュは埋め続ける、といった形だ。本番に近い規模の負荷試験できっかけ（キャッシュの消失、短いネットワーク分断）を起こし、システムが自力で戻れる負荷を確かめる。きっかけが終わっても高いままの指標、たとえば待ち行列の遅延やタイムアウト率にアラートを置く。ループは、きっかけが来たときよりずっと低い水準まで負荷が下がるまで続くので、負荷を捨てるか再試行を止めるスイッチを用意しておく。ポストモーテムでは、何が障害を続けさせたかを問う。負荷がその回復できる水準より十分低いところでは、バックオフ付きのふつうの再試行で構わない。
- **実例:** 2015年9月20日の太平洋夏時間午前2時19分、US-East の DynamoDB のストレージサーバの一部を短いネットワーク障害が襲った。一部のサーバのメンバーシップ情報はすでに大きくなっていて、メタデータサービスはそれを返す制限時間ぎりぎりで動いていた。更新に失敗したサーバは自分をサービスから外し、「使えなくなったサーバはメンバーシップ情報の要求を再試行し続け、メタデータサービスに高い負荷をかけ続けた」。顧客のリクエストのエラー率は約55%で落ち着いた。過負荷のメタデータサービスが管理用のリクエストを受け付けないので、AWS は容量を足せなかった。午前5時6分にメタデータサービスへの要求を一時止めると「再試行が減り」、そこで容量を足して、午前7時10分にはほとんどの顧客が DynamoDB をまた使えるようになった。 [記録 ↗](https://aws.amazon.com/message/5467D2/)
- **出典:** Nathan Bronson, Abutalib Aghayev, Aleksey Charapko & Timothy Zhu『Metastable Failures in Distributed Systems』(HotOS, 2021)。定義、安定・脆弱・メタステーブルの三つの状態、再試行とルックアサイドキャッシュの例、効率のために脆弱な状態で動かすこと、持続効果を根本原因とみなす考え方の出典。Lexiang Huang ほか『Metastable Failures in the Wild』(OSDI, 2022)。11組織22件（うち21件は公開された障害報告から、1件は Twitter 社内の事例）、AWS の大きな障害15件のうち少なくとも4件、最も多い持続効果が再試行だったことの出典。Amazon Web Services「Summary of the Amazon DynamoDB Service Disruption and Related Impacts in the US-East Region」(2015)。事例の出典。対抗原理はハイゼンバグ仮説で、Jim Gray『Why Do Computers Stop and What Can Be Done About It?』(Tandem Technical Report 85.7, 1985) から。 — [原典 ↗](https://sigops.org/s/conferences/hotos/2021/papers/hotos21-s11-bronson.pdf)
- **関連:** [一定の作業量 (Constant Work)](#一定の作業量-constant-work) · [静的安定性 (Static Stability)](#静的安定性-static-stability) · [フォールバックを避ける (Avoid Fallback)](#フォールバックを避ける-avoid-fallback) · [ハイゼンバグ仮説 (Heisenbug Hypothesis)](#ハイゼンバグ仮説-heisenbug-hypothesis) · [周期メッセージの同期 (Synchronization of Periodic Messages)](#周期メッセージの同期-synchronization-of-periodic-messages) · [キングマンの公式 (Kingman's Formula)](#キングマンの公式-kingmans-formula)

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
