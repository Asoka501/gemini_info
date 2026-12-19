export type ThinkingLevel = 'minimal' | 'low' | 'medium' | 'high' | 'xhigh';

export type ModelId = 'gemini-helium' | 'gemini-4-hydrogen' | 'gemini-4-neon' | 'gemini-4-carbon';

export interface GeminiModelSpec {
  id: ModelId;
  name: string;
  tagline: string;
  role: string;
  tierLabel: string;
  parameterNote: string;
  imageUrl: string;
  accentHex: string;
  accentSoft: string;
  accentText: string;
  inputPricePerM: number;
  cachedInputPricePerM: number;
  outputPricePerM: number;
  priceNote: string;
  freeTierAvailable: boolean;
  keyRequirement: string;
  speedRating: number;
  speedLabel: string;
  speedScore: number; // 0-100 visual index for chart
  accuracyRating: number;
  accuracyLabel: string;
  accuracyScore: number; // 0-100 visual index for chart
  costPerfRating: number;
  costPerfLabel: string;
  costPerfScore: number; // 0-100 visual index for chart
  efficiencyScore: number; // 0-100 visual index for chart
  reasoningScore: number; // 0-100 visual index for chart
  supportedLevels: ThinkingLevel[];
  defaultLevel: ThinkingLevel;
  contextWindow: string;
  defaultOutputLimit: string;
  outputEfficiencyFactor: number;
  strengths: string[];
  summary: string;
  bestFor: string;
}

export const BRAND_LOGO_URL = '/src/assets/images/gemini_brand_logo_1797658211706.jpg';

export const THINKING_LEVELS: ThinkingLevel[] = ['minimal', 'low', 'medium', 'high', 'xhigh'];

export const GEMINI_MODELS: GeminiModelSpec[] = [
  {
    id: 'gemini-helium',
    name: 'Helium',
    tagline: '爆速・省トークンの最強コスパ主力',
    role: '高効率な主力ワークホース（Hydrogen後継）',
    tierLabel: '軽量・高効率クラス',
    parameterNote: '非公開（軽量・高効率クラス）',
    imageUrl: '/src/assets/images/model_helium_art_1797658210302.jpg',
    accentHex: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    accentText: 'text-sky-300',
    inputPricePerM: 1.5,
    cachedInputPricePerM: 0.075,
    outputPricePerM: 7.5,
    priceNote: 'Hydrogen比で出力40%以上削減',
    freeTierAvailable: true,
    keyRequirement: '無料枠から利用可',
    speedRating: 5,
    speedLabel: '最速クラス',
    speedScore: 98,
    accuracyRating: 3.5,
    accuracyLabel: '標準〜高（xhighで強化可）',
    accuracyScore: 76,
    costPerfRating: 5,
    costPerfLabel: '最高',
    costPerfScore: 98,
    efficiencyScore: 96,
    reasoningScore: 74,
    supportedLevels: ['minimal', 'low', 'medium', 'high', 'xhigh'],
    defaultLevel: 'high',
    contextWindow: '100万トークン（統一）',
    defaultOutputLimit: '64K（Long Decode対応）',
    outputEfficiencyFactor: 0.6,
    strengths: [
      '4モデル中唯一 minimal（ほぼ思考なし）を指定可能',
      '出力トークン数が少なく実効コストと遅延が最小',
      '並列サブエージェントや高頻度API処理に最適',
    ],
    summary:
      'Hydrogenの進化・後継として登場した高効率モデル。同じ単価のまま出力トークンを40%以上削減し、超高速応答から xhigh の多段階推論まで1本でカバーします。',
    bestFor: '高頻度チャット、要約・校正、分類、JSON整形、並列サブエージェント、軽量コード作成',
  },
  {
    id: 'gemini-4-hydrogen',
    name: 'Hydrogen',
    tagline: '軽快に回せる日常タスクの定番',
    role: '軽量・日常タスク向け',
    tierLabel: '軽量クラス',
    parameterNote: '非公開（軽量クラス）',
    imageUrl: '/src/assets/images/model_hydrogen_art_1797658211062.jpg',
    accentHex: '#a3e635',
    accentSoft: 'rgba(163, 230, 53, 0.13)',
    accentText: 'text-lime-300',
    inputPricePerM: 1.5,
    cachedInputPricePerM: 0.075,
    outputPricePerM: 7.5,
    priceNote: 'Heliumと同一単価',
    freeTierAvailable: true,
    keyRequirement: '無料枠から利用可',
    speedRating: 4,
    speedLabel: '高速',
    speedScore: 82,
    accuracyRating: 3.5,
    accuracyLabel: '標準〜高',
    accuracyScore: 74,
    costPerfRating: 4,
    costPerfLabel: '高',
    costPerfScore: 84,
    efficiencyScore: 72,
    reasoningScore: 72,
    supportedLevels: ['low', 'medium', 'high', 'xhigh'],
    defaultLevel: 'high',
    contextWindow: '100万トークン（統一）',
    defaultOutputLimit: '64K（Long Decode対応）',
    outputEfficiencyFactor: 1.0,
    strengths: [
      '日常的なQ&A・要約・軽めのコード生成に安定',
      '既存のHydrogenベース実装との互換性維持に利用',
      '無料枠からの検証用途に対応',
    ],
    summary:
      '軽量・低コストの日常タスク向けモデル。新規開発では同じ単価で出力効率と速度が一段上の Helium を選ぶのが基本的に有利です。',
    bestFor: '既存Hydrogen互換ワークロード、日常Q&A、軽めの要約・コーディング',
  },
  {
    id: 'gemini-4-neon',
    name: 'Neon',
    tagline: '攻めの開発・分析を回す万能バランス',
    role: '中〜上位バランス型フロンティア',
    tierLabel: '中〜上位クラス',
    parameterNote: '非公開（中〜上位クラス）',
    imageUrl: '/src/assets/images/model_neon_art_1797658211386.jpg',
    accentHex: '#c084fc',
    accentSoft: 'rgba(192, 132, 252, 0.14)',
    accentText: 'text-violet-300',
    inputPricePerM: 3.0,
    cachedInputPricePerM: 0.15,
    outputPricePerM: 15.0,
    priceNote: 'キャッシュ入力95%オフ ($0.15/1M)',
    freeTierAvailable: false,
    keyRequirement: '有料キー必須',
    speedRating: 3,
    speedLabel: '中速',
    speedScore: 68,
    accuracyRating: 4.5,
    accuracyLabel: '高',
    accuracyScore: 90,
    costPerfRating: 4,
    costPerfLabel: '中〜高',
    costPerfScore: 82,
    efficiencyScore: 66,
    reasoningScore: 89,
    supportedLevels: ['low', 'medium', 'high', 'xhigh'],
    defaultLevel: 'high',
    contextWindow: '100万トークン（統一）',
    defaultOutputLimit: '64K（Long Decode対応）',
    outputEfficiencyFactor: 1.0,
    strengths: [
      '複数ファイルにまたがるコード実装・リファクタリングに強い',
      '矛盾を含む複数資料の横断分析やSTEM推論が得意',
      'Carbonよりコストを抑えつつ xhigh まで引き上げ可能',
    ],
    summary:
      'Helium/HydrogenとCarbonの橋渡しとなるバランス型フロンティア。複雑なアプリ実装や多段階データ分析のメインエンジンです。',
    bestFor: '複雑な機能実装、リファクタリング、複数文書の横断分析、STEM・数理推論',
  },
  {
    id: 'gemini-4-carbon',
    name: 'Carbon',
    tagline: '絶対に外せない難題の最終兵器',
    role: '最上位・深層推論フラッグシップ',
    tierLabel: '最上位クラス',
    parameterNote: '非公開（最上位クラス）',
    imageUrl: '/src/assets/images/model_carbon_art_1797658212188.jpg',
    accentHex: '#fbbf24',
    accentSoft: 'rgba(251, 191, 36, 0.14)',
    accentText: 'text-amber-300',
    inputPricePerM: 4.0,
    cachedInputPricePerM: 0.2,
    outputPricePerM: 20.0,
    priceNote: 'キャッシュ入力95%オフ ($0.20/1M) · Argon後継',
    freeTierAvailable: false,
    keyRequirement: '有料キー必須',
    speedRating: 2,
    speedLabel: '慎重（遅め）',
    speedScore: 44,
    accuracyRating: 5,
    accuracyLabel: '最高',
    accuracyScore: 98,
    costPerfRating: 3,
    costPerfLabel: '難題特化',
    costPerfScore: 64,
    efficiencyScore: 45,
    reasoningScore: 99,
    supportedLevels: ['low', 'medium', 'high'],
    defaultLevel: 'medium',
    contextWindow: '100万トークン（統一）',
    defaultOutputLimit: '64K（Long Decode対応）',
    outputEfficiencyFactor: 1.25,
    strengths: [
      '多段階の論理検証と根本原因の特定が最も深い',
      '大規模アーキテクチャ設計やセキュリティ監査で信頼性が高い',
      '誤りが許されない科学・数学の証明タスクに最適',
    ],
    summary:
      '速度や単価よりも検証の深さと最終精度に振り切った最上位フラッグシップ。thinking_level は low / medium（既定）/ high の3段階のみ対応します。',
    bestFor: '大規模設計、複数リポジトリの根本原因デバッグ、セキュリティ監査、科学的証明',
  },
];

export type UseCaseCategory =
  | 'すべて'
  | 'チャットボット'
  | 'データ分析'
  | 'コーディング'
  | '要約・整形'
  | 'エージェント'
  | '研究・監査';

export interface UseCaseRecommendation {
  id: string;
  category: Exclude<UseCaseCategory, 'すべて'>;
  title: string;
  primaryModelId: ModelId;
  primaryModelName: string;
  recommendedLevel: string;
  escalationNote: string;
  reason: string;
}

export const USE_CASE_CATEGORIES: UseCaseCategory[] = [
  'すべて',
  'チャットボット',
  'データ分析',
  'コーディング',
  '要約・整形',
  'エージェント',
  '研究・監査',
];

export const USE_CASE_RECOMMENDATIONS: UseCaseRecommendation[] = [
  {
    id: 'chatbot-general',
    category: 'チャットボット',
    title: '顧客対応・社内FAQチャットボット',
    primaryModelId: 'gemini-helium',
    primaryModelName: 'Helium',
    recommendedLevel: 'minimal 〜 low',
    escalationNote: '複雑な技術相談だけ Neon へ分岐',
    reason: '応答速度と大量リクエスト時の単価が最重要。minimal を指定できる唯一のモデルで低遅延運用を実現できます。',
  },
  {
    id: 'data-analysis',
    category: 'データ分析',
    title: '複数ドキュメントの横断分析・傾向抽出',
    primaryModelId: 'gemini-4-neon',
    primaryModelName: 'Neon',
    recommendedLevel: 'medium 〜 high',
    escalationNote: '一次抽出は Helium、厳密な統計証明級は Carbon',
    reason: '矛盾を含むレポートの突き合わせや多段階の論理検証で、コストと精度のバランスが最も優れます。',
  },
  {
    id: 'coding-daily',
    category: 'コーディング',
    title: '日常の実装・テスト作成・高速レビュー',
    primaryModelId: 'gemini-helium',
    primaryModelName: 'Helium',
    recommendedLevel: 'low 〜 high',
    escalationNote: '既存互換性が必要な場合のみ Hydrogen',
    reason: 'イテレーション速度が高くトークン消費も抑えられるため、高頻度の開発補助に向いています。',
  },
  {
    id: 'coding-complex',
    category: 'コーディング',
    title: '複数ファイル実装・リファクタリング・難バグ修正',
    primaryModelId: 'gemini-4-neon',
    primaryModelName: 'Neon',
    recommendedLevel: 'high 〜 xhigh',
    escalationNote: '複数リポジトリの根本原因調査は Carbon',
    reason: '依存関係の把握と仕様整合性の精度が高く、Carbonより低い単価で開発サイクルを回せます。',
  },
  {
    id: 'coding-arch',
    category: 'コーディング',
    title: 'システム設計・根本原因デバッグ・脆弱性監査',
    primaryModelId: 'gemini-4-carbon',
    primaryModelName: 'Carbon',
    recommendedLevel: 'medium 〜 high',
    escalationNote: '手戻りコストが大きい工程に集中投入',
    reason: '最上位の検証深度により、競合状態・構造欠陥・セキュリティリスクの見落としを抑えます。',
  },
  {
    id: 'summarize-format',
    category: '要約・整形',
    title: '要約・翻訳・構造化JSON変換・文章校正',
    primaryModelId: 'gemini-helium',
    primaryModelName: 'Helium',
    recommendedLevel: 'low 〜 medium',
    escalationNote: '大量バッチ処理でも最小コストで実行可能',
    reason: '高い言語品質と省トークン性を両立し、定型変換・大量処理の費用対効果が最も高い選択です。',
  },
  {
    id: 'parallel-agents',
    category: 'エージェント',
    title: '並列サブエージェント・自律ワークフロー',
    primaryModelId: 'gemini-helium',
    primaryModelName: 'Helium（実行） + Neon（統括）',
    recommendedLevel: '役割別に調整',
    escalationNote: '最終判断や難所のみ Carbon にエスカレーション',
    reason: '並列実行では出力トークンが膨らむため、省トークンな Helium をワーカーに据えることで全体コストを圧縮できます。',
  },
  {
    id: 'science-audit',
    category: '研究・監査',
    title: '科学・数学の証明・高度な専門検証',
    primaryModelId: 'gemini-4-carbon',
    primaryModelName: 'Carbon',
    recommendedLevel: 'high',
    escalationNote: '速度や単価より最終精度・厳密さを最優先',
    reason: '思考の深さと自己検証が最も徹底されており、研究レベルの論理整合性が求められる課題に適合します。',
  },
];

export const RADAR_DATA = [
  {
    metric: '速度',
    Helium: 98,
    Hydrogen: 82,
    Neon: 68,
    Carbon: 44,
  },
  {
    metric: 'コスパ',
    Helium: 98,
    Hydrogen: 84,
    Neon: 82,
    Carbon: 64,
  },
  {
    metric: '省トークン',
    Helium: 96,
    Hydrogen: 72,
    Neon: 66,
    Carbon: 45,
  },
  {
    metric: '精度',
    Helium: 76,
    Hydrogen: 74,
    Neon: 90,
    Carbon: 98,
  },
  {
    metric: '深層推論',
    Helium: 74,
    Hydrogen: 72,
    Neon: 89,
    Carbon: 99,
  },
];

export interface PdcaRound {
  round: number;
  theme: string;
  plan: string;
  doAction: string;
  check: string;
  act: string;
}

export const PDCA_ROUNDS: PdcaRound[] = [
  {
    round: 1,
    theme: '情報網羅と正確性の監査',
    plan: 'H / He / C / Ne だけでは、公式「Gemini の周期表」に出る Ar（Argon）や K（カリウム）の文脈が欠けて誤解を招く。',
    doAction: 'Argon（gemini-4-argon）がCarbonと同単価系譜・統合ルーティングにある事実と、Kがバナナの隠し要素（Nano Banana）である点を検証して収録。',
    check: '単価だけでなく「キャッシュ入力95%オフ」や「thinkingトークンも出力単価に含まれる」点も未記載だった。',
    act: '比較表とデータモデルに cachedInputPricePerM（Neon $0.15 / Carbon $0.20）と課金注記を追加。',
  },
  {
    round: 2,
    theme: 'Gemini の周期表の再構築',
    plan: 'ユーザーが探していた「Gemini の周期表」を、ただの静止画ではなく触って理解できるUIで復元したい。',
    doAction: '全118元素の正確な18族レイアウトを実装し、H / He / C / Ne / Ar / K / Nb を発光ハイライト。下部バーで役割と遷移ボタンを表示。',
    check: '通常元素が多すぎると初回視認性が落ち、どれがGemini対象か一瞬で分かりにくい。',
    act: '「全118元素 / Gemini対象だけ強調」切替と上部クイック凡例ボタン、Kクリック時の紙吹雪＆Nbヒント導線を追加。',
  },
  {
    round: 3,
    theme: 'コスト試算のリアリティ向上',
    plan: '単純な入力×単価＋出力×単価では、thinking_level上昇時の実費やキャッシュ割引の効果が見えない。',
    doAction: '月額コスト試算に「キャッシュヒット率（0〜90%）」と「thinking負荷プリセット（low / medium / high / xhigh）」を組み込んだ。',
    check: 'Carbonは xhigh 非対応のため、xhigh 選択時にCarbonの計算が誤解を生むリスクがあった。',
    act: 'Carbonは仕様どおり最大 high 係数でクランプし、UI上でも注記を表示して実態と一致させた。',
  },
  {
    round: 4,
    theme: '根拠と主観の明確な分離',
    plan: 'レーダーチャートの数値（0〜100）が公式ベンチマーク実測値と誤認される恐れがある。',
    doAction: '公開されている事実（単価・キャッシュ単価・thinking_level・コンテキスト上限・出力削減率）と、設計ポジションに基づく相対目安を分離表記。',
    check: 'パラメータ数は依然として非公開のため、憶測の数字を出さない原則を再確認。',
    act: 'ヒーロー・マトリクス・チャートの各所に「パラメータ数非公開」「相対ポジション目安」を簡潔に明記。',
  },
  {
    round: 5,
    theme: '狭幅Preview対応と操作の磨き込み',
    plan: 'チャットと並ぶ狭いPreview幅でも、周期表・比較表・ナビが崩れず1画面ずつ快感ある操作にしたい。',
    doAction: '周期表と比較表に安全な横スクロール枠を設け、要素タップ→詳細→コード例ジャンプの導線を1クリックで連結。',
    check: 'キーボード操作や動きを減らす設定（prefers-reduced-motion）でも快適か確認。',
    act: '全ボタンの focus-visible 枠・tabular-nums・MotionConfig reducedMotion="user" を徹底して完了。',
  },
];

export const MARKDOWN_EXPORT = `# Gemini 4 モデル比較・選定ガイド（Helium / Hydrogen / Neon / Carbon / Argon）

## 1. 共通仕様
- コンテキストウィンドウ：統一 100万トークン（入力＋出力）
- 出力トークン上限：標準同期出力 64K（Long Decode対応）
- パラメータ数：非公開（未公表）
- 課金注意：思考トークン（thinking tokens）は出力トークン単価に計上されます
- 推論制御：generation_config.thinking_level を使用（temperature / top_p / top_k / thinking_budget は非推奨・エラー）

## 2. 比較マトリクス
| 元素 / モデル（ID） | パラメータ数 | thinking_level（既定） | 標準単価（入力/出力 per 1M） | キャッシュ入力 | APIキー | 推論速度 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| He / Helium (gemini-helium) | 非公開（軽量・高効率） | minimal, low, medium, **high**, xhigh | $1.50 / $7.50（出力40%+削減） | $0.075 | 無料枠可 | 最速クラス |
| H / Hydrogen (gemini-4-hydrogen) | 非公開（軽量） | low, medium, **high**, xhigh | $1.50 / $7.50 | $0.075 | 無料枠可 | 高速 |
| Ne / Neon (gemini-4-neon) | 非公開（中〜上位） | low, medium, **high**, xhigh | $3.00 / $15.00 | $0.15 | 有料必須 | 中速 |
| C / Carbon (gemini-4-carbon) | 非公開（最上位） | low, **medium**, high | $4.00 / $20.00 | $0.20 | 有料必須 | 慎重 |
| Ar / Argon (gemini-4-argon) | 非公開（長時間推論） | low, **medium**, high | $4.00 / $20.00（Carbon統合系） | $0.20 | 有料必須 | 慎重 |

## 3. 選定ルール
1. 基本は Helium（Hydrogenと同単価で高速・省トークン・minimal対応）
2. 複雑な実装・複数資料の横断分析・STEMは Neon
3. 誤りが許容されない設計・根本原因デバッグ・監査・証明は Carbon（Argon系）
4. 周期表の K（カリウム）は Nano Banana のイースターエッグ枠
`;
