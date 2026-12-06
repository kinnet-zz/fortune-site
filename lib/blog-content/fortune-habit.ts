import type { BlogArticleContent } from './types';

export const howToReadDailyFortune: BlogArticleContent = {
  related: ['what-is-astrology', 'planets-and-zodiac-signs'],
  ko: {
    intro:
      '운세는 맹목적으로 믿거나 완전히 무시하는 것이 아니라 현명하게 활용하는 것이 핵심입니다. 하루를 더 의미 있게 만드는 운세 활용법을 알아보세요.',
    cta: '오늘 나의 운세 확인하기',
    sections: [
      {
        heading: '운세란 무엇인가 — 예언인가, 가이드인가?',
        blocks: [
          { t: 'p', text: '운세(運勢)는 문자 그대로 "운(運)의 흐름과 기세(勢)"를 의미합니다. 동서양을 막론하고 수천 년 동안 사람들은 천체의 움직임, 자연의 변화, 수의 패턴 등을 통해 시간의 흐름 속에서 유리하거나 불리한 국면을 파악하려 했습니다.' },
          { t: 'p', text: '중요한 것은 운세를 어떤 시각으로 바라보느냐입니다. "운세가 좋다"고 해서 노력 없이 좋은 일이 생기고, "운세가 나쁘다"고 해서 반드시 안 좋은 일이 일어나는 것은 아닙니다. 오히려 운세는 오늘 어떤 흐름이 강하고 약한지를 보여주는 나침반에 가깝습니다.' },
          { t: 'p', text: '운이 좋은 날에는 더 과감하게 도전하고, 운이 어려운 날에는 더 신중하게 준비하는 — 이런 방식으로 운세를 활용할 때 가장 실질적인 가치를 얻을 수 있습니다.' },
        ],
      },
      {
        heading: '오늘의 운세는 어떻게 구성되나?',
        blocks: [
          { t: 'p', text: '오늘의 운세는 생년월일을 기반으로 별자리와 띠를 계산하고, 오늘 날짜의 천문학적 데이터(천체의 위치, 달의 위상 등)와 전통 점성술 해석 체계를 결합하여 구성됩니다.' },
          { t: 'p', text: 'StarFate에서 운세를 생성할 때는 다음 요소들이 고려됩니다:' },
          {
            t: 'ul',
            items: [
              '**태양 별자리:** 생일을 기반으로 계산된 서양 12별자리. 성격과 기본 에너지를 나타냅니다.',
              '**동양 띠:** 태어난 해를 기반으로 계산된 12지지. 기질과 운명의 큰 틀을 나타냅니다.',
              '**오늘 날짜:** 현재의 시간적 에너지와 계절의 흐름을 반영합니다.',
              '**성별:** 음양의 원리에 따라 에너지의 방향성이 미묘하게 달라집니다.',
            ],
          },
          { t: 'p', text: 'StarFate는 이 데이터를 수천 년간 축적된 점성술 해석 체계와 함께 분석하여 개인별 운세 문장을 구성합니다. 같은 별자리라도 날짜와 입력 정보에 따라 다른 내용이 제공됩니다.' },
        ],
      },
      {
        heading: '운세 점수 이해하기 — 숫자가 의미하는 것',
        blocks: [
          { t: 'p', text: 'StarFate의 운세에는 1~100점 사이의 점수가 포함됩니다. 이 점수는 현재의 에너지 흐름이 얼마나 순조로운지를 나타내는 지표입니다.' },
          {
            t: 'cards',
            items: [
              { title: '70~100 · 좋은 날 — 흐름을 타세요', tone: 'positive', text: '행성 에너지가 순행하고 전반적인 흐름이 좋은 날입니다. 중요한 결정, 새로운 시작, 사람들과의 만남에 유리합니다. 다만 지나친 자신감으로 판단력이 흐려지지 않도록 주의하세요.' },
              { title: '40~69 · 보통 날 — 꾸준히 나아가세요', tone: 'warm', text: '큰 기복 없이 평범한 에너지가 흐르는 날입니다. 특별한 행운도 없지만 큰 장애도 없습니다. 일상적인 업무를 착실히 진행하기에 적합한 날입니다.' },
              { title: '1~39 · 어려운 날 — 신중하게 대처하세요', tone: 'caution', text: '에너지가 역행하거나 긴장된 기운이 흐르는 날입니다. 중요한 결정이나 새로운 시작은 미루는 것이 좋습니다. 운세에 포함된 구체적인 대처법을 참고하여 어려움을 최소화하세요.' },
            ],
          },
        ],
      },
      {
        heading: '운세의 4가지 항목 깊이 읽기',
        blocks: [
          { t: 'p', text: 'StarFate의 운세는 종합운, 연애운, 금전운, 직업운 4가지로 구성됩니다. 각 항목을 어떻게 읽어야 할지 알아보겠습니다.' },
          {
            t: 'cards',
            items: [
              { title: '🌟 종합운 — 오늘의 전체적인 에너지 흐름', text: '오늘 하루 전반적인 에너지의 방향을 나타냅니다. 어떤 태도로 하루를 시작해야 할지, 어디에 집중해야 할지의 방향성을 제시합니다. 구체적인 사건이 아닌 에너지의 질(質)을 파악하세요.' },
              { title: '💕 연애운 — 관계와 감정의 흐름', text: '연인이 있는 분은 파트너와의 관계에서 오늘 어떤 에너지가 흐르는지를 나타냅니다. 싱글인 분은 새로운 만남이나 감정적 흐름을 참고하세요. 연애운이 좋지 않은 날에는 중요한 감정 표현이나 갈등 해결보다 서로에게 공간을 주는 것이 도움이 됩니다.' },
              { title: '💰 금전운 — 재정과 물질적 에너지', text: '재정적 결정, 투자, 소비 패턴에 관한 에너지를 나타냅니다. 금전운이 좋은 날에도 충동적인 투자는 피하고, 나쁜 날에는 특히 큰 재정 결정을 신중하게 검토하세요.' },
              { title: '💼 직업운 — 일과 성취의 에너지', text: '업무 효율, 동료 관계, 커리어 기회에 관한 에너지를 나타냅니다. 직업운이 좋은 날에는 중요한 프레젠테이션이나 협상을 하기 좋으며, 어려운 날에는 뒷받침 작업이나 준비에 집중하세요.' },
            ],
          },
        ],
      },
      {
        heading: '운세를 건강하게 활용하는 7가지 방법',
        blocks: [
          {
            t: 'ol',
            items: [
              '**아침에 읽고, 저녁에 돌아보기:** 아침에 운세를 읽어 하루의 방향성을 설정하고, 저녁에 실제 하루와 비교해보세요. 시간이 지나면 패턴이 보이기 시작합니다.',
              '**구체적 행동 지침으로 변환하기:** "금전운이 나쁘다"는 메시지를 받으면 "오늘은 충동구매를 자제하고 예산을 확인해야겠다"는 구체적 행동으로 변환하세요.',
              '**흐름에 맞춰 계획 조정하기:** 운세가 좋은 날에 중요한 미팅, 발표, 대화를 배치하고, 어려운 날에는 준비와 정비에 집중하는 방식으로 활용해보세요.',
              '**맹목적 믿음 경계하기:** 운세가 좋은 날에 무조건 성공하고 나쁜 날에 반드시 실패한다고 믿지 마세요. 운세는 확률과 에너지의 흐름을 나타낼 뿐, 결과를 결정하지 않습니다.',
              '**불안 증폭 도구로 사용하지 않기:** 운세를 보고 지나치게 불안해하거나 걱정이 늘어난다면 잠시 운세 보기를 쉬어가는 것도 좋습니다. 운세는 불안의 원인이 되어서는 안 됩니다.',
              '**중요한 결정은 운세만으로 하지 않기:** 취업, 이사, 결혼 등 중요한 결정은 충분한 정보와 논리적 판단을 기반으로 해야 합니다. 운세는 참고 자료일 뿐입니다.',
              '**자기 이해의 거울로 활용하기:** 운세의 내용이 자신의 현재 상황과 어떻게 공명하는지 생각해보세요. 점성술은 자기 성찰의 언어로 사용할 때 가장 깊은 가치를 발휘합니다.',
            ],
          },
        ],
      },
      {
        heading: '운세 점수가 낮을 때 — 어떻게 대처할까?',
        blocks: [
          { t: 'p', text: '운세 점수가 낮은 날이라도 잘 대처하면 실제 영향을 최소화할 수 있습니다. StarFate의 오늘의 운세는 점수가 50 미만일 때 각 항목별 구체적인 대처법을 포함합니다. 이 내용을 꼼꼼히 읽고 적용해보세요.' },
          {
            t: 'box',
            title: '낮은 운세 점수 날의 실전 대처법',
            tone: 'accent',
            text: '• 중요한 결정과 계약은 다음 날로 미루기\n• 평소보다 더 신중하게 언어를 선택하여 불필요한 갈등 예방\n• 충분한 수면과 영양 섭취로 신체적 방어력 높이기\n• 감사 일기 쓰기 등 긍정적 마음 상태 유지하기\n• 새로운 시작보다 기존 일의 마무리와 정리에 집중하기\n• 에너지를 절약하고 불필요한 소모를 줄이기',
          },
        ],
      },
    ],
  },
  en: {
    intro:
      'A fortune is neither something to believe blindly nor to dismiss outright; what counts is using it well. Here is how to make a fortune part of a more deliberate day.',
    cta: 'Check my fortune for today',
    sections: [
      {
        heading: 'What a fortune is — prophecy or guide?',
        blocks: [
          { t: 'p', text: 'The word for fortune in Korean, "unse", means literally the flow and force of fortune. East and west, for thousands of years people have tried to read favourable and unfavourable phases of time through the movement of the sky, the change of seasons and the patterns of numbers.' },
          { t: 'p', text: 'What matters is the angle you take. A good fortune does not mean good things arrive without effort, and a bad one does not mean bad things must happen. A fortune is closer to a compass that shows which current is strong today and which is weak.' },
          { t: 'p', text: 'On a strong day, risk a little more; on a difficult day, prepare more carefully. Used that way, a fortune gives its most practical value.' },
        ],
      },
      {
        heading: 'How a daily fortune is put together',
        blocks: [
          { t: 'p', text: 'A daily fortune starts from your birth date to calculate a zodiac sign and a Chinese zodiac animal, then combines that with the astronomical data for today — planetary positions, the phase of the Moon — and with traditional astrological reading.' },
          { t: 'p', text: 'StarFate weighs the following:' },
          {
            t: 'ul',
            items: [
              '**Sun sign:** the Western sign calculated from your birthday, showing character and basic energy.',
              '**Chinese animal:** the branch calculated from your birth year, showing temperament and the broad shape of fate.',
              '**Today’s date:** the current energy of time and the movement of the season.',
              '**Gender:** yin and yang principles nudge the direction of the energy slightly.',
            ],
          },
          { t: 'p', text: 'StarFate reads all of this through a system of interpretation built up over thousands of years and writes the result as a personal reading. The same sign gets different content depending on the date and what was entered.' },
        ],
      },
      {
        heading: 'Understanding the score',
        blocks: [
          { t: 'p', text: 'A StarFate reading includes a score between 1 and 100. It indicates how smoothly the energy is flowing right now.' },
          {
            t: 'cards',
            items: [
              { title: '70–100 · A good day — go with the flow', tone: 'positive', text: 'Planetary energy runs forward and the overall current is good. Favourable for important decisions, new starts and meeting people. Just be careful that confidence does not cloud your judgement.' },
              { title: '40–69 · An ordinary day — keep going steadily', tone: 'warm', text: 'Ordinary energy without big swings. No special luck, but no great obstacle either. A good day for working through routine tasks.' },
              { title: '1–39 · A difficult day — act with care', tone: 'caution', text: 'Energy runs backward or tense. Better to postpone big decisions and new starts. Use the concrete countermeasures in the reading to keep trouble small.' },
            ],
          },
        ],
      },
      {
        heading: 'Reading the four sections in depth',
        blocks: [
          { t: 'p', text: 'A StarFate reading has four parts: overall, love, money and work. Here is how to read each.' },
          {
            t: 'cards',
            items: [
              { title: '🌟 Overall — the shape of the day', text: 'Shows the direction of the day’s energy: what attitude to start with and where to put your attention. Read the quality of the energy rather than looking for specific events.' },
              { title: '💕 Love — relationships and feeling', text: 'With a partner, it shows what energy moves between you today. If you are single, use it as a hint about new meetings and emotional flow. On a weaker day, giving each other room helps more than a heavy emotional conversation or resolving a conflict.' },
              { title: '💰 Money — finances and material energy', text: 'Shows the energy around financial decisions, investing and spending. Avoid impulse investing even on a good day; on a weak day, look especially carefully at any large financial decision.' },
              { title: '💼 Work — effort and achievement', text: 'Shows energy around efficiency, colleagues and career chances. A good day suits an important presentation or negotiation; on a difficult day, focus on supporting work and preparation.' },
            ],
          },
        ],
      },
      {
        heading: 'Seven healthy ways to use a fortune',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Read it in the morning, review it at night:** set the day’s direction in the morning, then compare it with what actually happened in the evening. Patterns start to appear over time.',
              '**Turn it into a concrete action:** if the message is that money energy is poor, turn it into "I will skip impulse purchases and check my budget today".',
              '**Adjust the plan to the flow:** put an important meeting, presentation or conversation on a strong day; use a difficult day for preparation and tidying.',
              '**Watch blind belief:** do not assume a good day guarantees success or a bad day guarantees failure. A fortune shows probabilities and the flow of energy; it does not decide the outcome.',
              '**Do not use it to feed anxiety:** if reading a fortune leaves you more worried than before, it is fine to skip it for a while. A fortune should not be a source of anxiety.',
              '**Never decide something important on a fortune alone:** a job, a move, a marriage — those need enough information and reasoned judgement. A fortune is reference material.',
              '**Use it as a mirror:** think about how the reading resonates with where you actually are. Astrology gives most when it is a language for self-reflection.',
            ],
          },
        ],
      },
      {
        heading: 'What to do on a low-scoring day',
        blocks: [
          { t: 'p', text: 'Even on a low-scoring day, handling it well can keep the real impact small. When the score is under 50, a StarFate reading includes concrete countermeasures for each section. Read them carefully and put them to use.' },
          {
            t: 'box',
            title: 'Practical measures for a low-scoring day',
            tone: 'accent',
            text: '• Move important decisions and contracts to the next day\n• Choose your words more carefully than usual to avoid needless friction\n• Raise your physical defences with enough sleep and food\n• Keep a positive state of mind, for example with a gratitude note\n• Focus on finishing and tidying existing work rather than starting something new\n• Save energy and cut unnecessary expenditure of it',
          },
        ],
      },
    ],
  },
  ja: {
    intro:
      '運勢は盲信するものでも、完全に無視するものでもありません。賢く使うことが大切です。一日をより意味のあるものにする運勢の使い方を紹介します。',
    cta: '今日の自分の運勢を見る',
    sections: [
      {
        heading: '運勢とは何か — 予言か、道しるべか',
        blocks: [
          { t: 'p', text: '「運勢」は文字どおり、運の流れと勢いを意味します。洋の東西を問わず、人々は数千年にわたって天体の動き、自然の変化、数のパターンなどから、時の流れの中で有利な局面と不利な局面を読み取ろうとしてきました。' },
          { t: 'p', text: '大切なのは、どんな視点で運勢を見るかです。「運勢が良い」から努力なしに良いことが起きるわけでも、「運勢が悪い」から必ず悪いことが起きるわけでもありません。運勢はむしろ、今日どの流れが強く、どこが弱いかを示す羅針盤に近いものです。' },
          { t: 'p', text: '運が良い日はより大胆に挑み、難しい日はより慎重に備える。そう使うとき、運勢はいちばん実用的な価値を持ちます。' },
        ],
      },
      {
        heading: '今日の運勢はどう組み立てられるか',
        blocks: [
          { t: 'p', text: '今日の運勢は、生年月日から星座と干支を計算し、今日の日付の天文データ（天体の位置や月の満ち欠けなど）と伝統的な占星術の解釈体系を組み合わせて作られます。' },
          { t: 'p', text: 'StarFateが運勢を生成するときに考慮する要素は次のとおりです。' },
          {
            t: 'ul',
            items: [
              '**太陽星座:** 誕生日から計算する西洋の12星座。性格と基本的なエネルギーを表します。',
              '**東洋の干支:** 生まれた年から計算する十二支。気質と運命の大きな枠組みを表します。',
              '**今日の日付:** いまの時間のエネルギーと季節の流れを反映します。',
              '**性別:** 陰陽の原理により、エネルギーの向きが微妙に変わります。',
            ],
          },
          { t: 'p', text: 'StarFateはこれらのデータを、数千年かけて積み上げられた占星術の解釈体系とあわせて読み、個人ごとの運勢の文章にします。同じ星座でも、日付と入力内容によって内容が変わります。' },
        ],
      },
      {
        heading: 'スコアの意味を知る',
        blocks: [
          { t: 'p', text: 'StarFateの運勢には1〜100のスコアが含まれます。これは、いまのエネルギーの流れがどれだけ順調かを示す指標です。' },
          {
            t: 'cards',
            items: [
              { title: '70〜100・良い日 — 流れに乗る', tone: 'positive', text: '惑星のエネルギーが順行し、全体の流れが良い日です。重要な決断、新しい始まり、人との出会いに有利です。ただし自信過剰で判断が曇らないよう注意してください。' },
              { title: '40〜69・ふつうの日 — 着実に進む', tone: 'warm', text: '大きな起伏のない、平凡なエネルギーが流れる日です。特別な幸運も大きな障害もありません。日々の仕事を着実に進めるのに向いています。' },
              { title: '1〜39・難しい日 — 慎重に対処する', tone: 'caution', text: 'エネルギーが逆行したり、張り詰めた気配が流れる日です。重要な決断や新しい始まりは先に延ばすのが良いでしょう。運勢に含まれる具体的な対処法を参考に、困難を小さくしてください。' },
            ],
          },
        ],
      },
      {
        heading: '4つの項目を深く読む',
        blocks: [
          { t: 'p', text: 'StarFateの運勢は総合運・恋愛運・金運・仕事運の4つで構成されます。それぞれの読み方を見ていきましょう。' },
          {
            t: 'cards',
            items: [
              { title: '🌟 総合運 — 今日全体のエネルギーの流れ', text: '一日のエネルギーの向きを表します。どんな姿勢で一日を始め、どこに集中すべきかの方向性を示します。具体的な出来事ではなく、エネルギーの質をつかんでください。' },
              { title: '💕 恋愛運 — 関係と感情の流れ', text: 'パートナーがいる人は、今日ふたりの間にどんなエネルギーが流れるかを示します。ひとりの人は新しい出会いや感情の流れの参考に。恋愛運が良くない日は、重い感情表現や対立の解決よりも、互いに余白を残すほうが助けになります。' },
              { title: '💰 金運 — 家計と物質のエネルギー', text: 'お金の判断、投資、消費の傾向についてのエネルギーを表します。金運が良い日でも衝動的な投資は避け、悪い日はとくに大きなお金の判断を慎重に検討してください。' },
              { title: '💼 仕事運 — 仕事と達成のエネルギー', text: '業務の効率、同僚との関係、キャリアの機会についてのエネルギーを表します。仕事運が良い日は重要なプレゼンや交渉に、難しい日は下支えの作業や準備に集中しましょう。' },
            ],
          },
        ],
      },
      {
        heading: '運勢を健全に使う7つの方法',
        blocks: [
          {
            t: 'ol',
            items: [
              '**朝に読み、夜に振り返る:** 朝に運勢を読んで一日の方向を定め、夜に実際の一日と比べてみましょう。時間が経つとパターンが見えてきます。',
              '**具体的な行動に変える:** 「金運が悪い」というメッセージは、「今日は衝動買いを控えて予算を確認しよう」という具体的な行動に置き換えます。',
              '**流れに合わせて予定を調整する:** 運勢が良い日に大切な打ち合わせや発表、会話を置き、難しい日は準備と整備に集中する。そんな使い方をしてみてください。',
              '**盲信を避ける:** 運勢が良い日は必ず成功し、悪い日は必ず失敗する、と考えないこと。運勢は確率とエネルギーの流れを示すだけで、結果を決めるものではありません。',
              '**不安を増やす道具にしない:** 運勢を見て強く不安になったり心配が増えたりするなら、しばらく運勢を見るのを休んでもかまいません。運勢が不安の原因になってはいけません。',
              '**大事な決断を運勢だけで決めない:** 就職、引っ越し、結婚などの重要な決断は、十分な情報と論理的な判断をもとにするものです。運勢は参考資料にすぎません。',
              '**自分を知る鏡として使う:** 運勢の内容が自分の今の状況とどう響き合うかを考えてみてください。占星術は自己省察の言葉として使うとき、もっとも深い価値を発揮します。',
            ],
          },
        ],
      },
      {
        heading: 'スコアが低い日はどうするか',
        blocks: [
          { t: 'p', text: 'スコアが低い日でも、うまく対処すれば実際の影響は小さくできます。StarFateの今日の運勢は、スコアが50未満のとき、各項目ごとの具体的な対処法を含みます。よく読んで実践してみてください。' },
          {
            t: 'box',
            title: 'スコアが低い日の実践的な対処法',
            tone: 'accent',
            text: '• 大事な決断や契約は翌日に延ばす\n• いつもより慎重に言葉を選び、不要な行き違いを避ける\n• 十分な睡眠と栄養で体の防御力を高める\n• 感謝を書き留めるなど、前向きな心の状態を保つ\n• 新しく始めるより、進行中の仕事の仕上げと整理に集中する\n• エネルギーを節約し、無駄な消耗を減らす',
          },
        ],
      },
    ],
  },
};

export const dailyHoroscopeHabit: BlogArticleContent = {
  related: ['how-to-read-daily-fortune'],
  ko: {
    intro:
      '틀린 예측도 기록해 돌아보는 가상 사례를 통해, 운세 습관의 심리와 예측의 한계를 살펴봅니다.',
    cta: '오늘의 운세를 직접 확인해보고 싶다면',
    sections: [
      {
        heading: '시작은 우연이었다',
        blocks: [
          { t: 'p', text: '가상 사례의 배경은 2021년 초로 설정한다. 이직을 앞둔 인물은 현재 직장의 평가가 나쁘지 않은데도, 3년 넘게 같은 일을 반복한 데 지쳐 새 직장에 잘 적응할 수 있을지 걱정한다.' },
          { t: 'p', text: '친구가 “너 물병자리잖아. 올해 물병자리 운이 엄청 좋대”라며 운세 앱을 권한다. 통계학을 전공한 인물은 별자리 운세를 진지하게 믿지는 않지만, 호기심에 한 번 살펴보기로 한다.' },
          { t: 'p', text: '가상의 사례 속 인물은 4년째 매일 아침 커피를 내리며 그날의 운세를 확인한다고 상상해 보자.' },
          { t: 'image', src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80', alt: '아침 커피와 노트', caption: '매일 아침의 루틴 — 커피 한 잔과 함께 시작하는 하루' },
        ],
      },
      {
        heading: '처음 6개월 — 확증 편향의 함정',
        blocks: [
          { t: 'p', text: '초반에는 “맞는 것만 기억하는” 패턴에 빠질 수 있다. “오늘 예상치 못한 좋은 소식이 있을 것”이라는 운세를 읽은 날 점심에 팀장이 커피를 사면, 이를 적중 사례로 기록하는 식이다. “재물운이 좋지 않으니 지출을 줄이라”는 문구와 지하철에서 지갑을 잃어버린 일을 연결할 수도 있다.' },
          { t: 'p', text: '반대로 “대인관계에서 오해가 생길 수 있다”는 예측에도 별일 없이 하루가 지나면 이를 넘기기 쉽다. 빗나간 내용은 잊고 맞은 듯한 사례만 쌓는 현상은 확증 편향의 한 예다. 선택적으로 기억하는 습관을 알아차리면 기록 방식을 바꿀 수 있다.' },
          { t: 'p', text: '예를 들어 6개월쯤 지난 시점부터 작은 노트에 운세 내용과 실제로 일어난 일을 함께 기록할 수 있다. 적중과 빗나간 사례를 모두 남기면 한쪽만 떠올리는 편향을 줄이고, 예측을 더 객관적으로 돌아보는 데 도움이 된다.' },
        ],
      },
      {
        heading: '1년 치 데이터를 분석해보니',
        blocks: [
          { t: 'p', text: '1년간 기록을 모아 분석하는 가상 사례를 생각해 보자. 운세가 “맞은” 비율은 기대보다 낮게 나올 수 있으며, 이는 예측의 한계를 확인하는 계기가 된다.' },
          { t: 'p', text: '가상 기록지는 명확하게 확인되는 내용, 판단하기 어려운 모호한 내용, 실제와 다른 내용을 나누어 적는 양식이다. 이 사례에는 실제 관측 자료나 적중률 수치가 없다. “에너지가 높은 날”, “내면의 변화가 있을 것” 같은 표현은 거의 어느 날에도 적용될 수 있다.' },
          { t: 'p', text: '흥미로운 점은 예측의 정확성과 별개로 나타날 수 있다. 운세를 읽은 사람이 “오늘은 발언보다 경청이 중요하다”는 문구를 보고 회의에서 더 주의 깊게 들으려 한다면, 하루의 행동이 더 의도적으로 바뀔 수 있다.' },
          { t: 'p', text: '이런 경우 운세가 결과를 맞힌 것이 아니라, 하루를 바라보는 하나의 틀을 제공한 셈이다.' },
        ],
      },
      {
        heading: '틀렸을 때가 더 유용했다',
        blocks: [
          { t: 'p', text: '가상의 사례에서 2022년 9월, 중요한 발표를 앞둔 인물이 “오늘 커뮤니케이션 운이 좋지 않으니 중요한 발표나 계약은 미루는 것이 좋다”는 운세를 읽는다. 일정은 이미 확정되어 있고 참석자들은 해외에서 온 상황이다.' },
          { t: 'p', text: '발표는 무사히 끝난다. 운세가 좋지 않다는 문구를 본 인물은 전날 밤 준비를 더 꼼꼼히 한다. 이는 나쁜 운세가 좋은 결과를 보장했다는 뜻이 아니다. 경고처럼 보이는 문구가 준비를 점검하는 계기로 쓰일 수 있다는 뜻이다.' },
          { t: 'p', text: '이 사례에서 “오늘 조심하라”는 말은 “오늘 더 철저히 준비하라”는 알림으로 해석된다. 운세를 예언이 아니라 행동을 돌아보게 하는 신호로 활용하는 방식이다.' },
          { t: 'image', src: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&auto=format&fit=crop&q=80', alt: '손으로 쓴 일기와 노트', caption: '운세와 하루를 비교해 기록하는 가상 사례의 노트 — 기록을 돌아보며 질문을 찾는다' },
        ],
      },
      {
        heading: '4년을 가정한 사례에서 생각해 볼 점',
        blocks: [
          { t: 'p', text: '이 가상 사례는 운세를 과학적으로 검증된 예측 도구로 취급하지 않는다. 별자리와 천체의 위치가 개인의 금전운을 직접 결정한다는 인과관계가 입증된 것은 아니다.' },
          { t: 'p', text: '사례 속 인물이 4년째 이어간다고 가정하는 이유는, 운세가 하루를 시작하는 “마음의 준비” 역할을 할 수 있기 때문이다. 출근 전 날씨를 확인하는 일과 비슷하다. 비 예보가 하루의 결과를 결정하지는 않지만, 우산을 챙길지 생각하게 한다.' },
          { t: 'p', text: '“그걸 진짜 믿어?”라는 질문에는 “믿는다기보다 활용한다”는 답이 가능하다. 차이는 중요하다. 운세에 의존하면 좋은 운세에 안주하거나 나쁜 운세를 두려워할 수 있지만, 참고 자료로 삼으면 하루의 방향을 생각하는 계기로 쓸 수 있다.' },
          { t: 'p', text: '가장 유용한 운세는 하루를 어떤 태도로 보내고 싶은지 생각하게 하는 계기일 수 있다.' },
        ],
      },
      {
        heading: '가상 사례를 통해 살펴보는 실용적인 운세 활용 팁',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: '01. 아침에 확인하기', text: '아침에 읽으면 하루를 시작하기 전에 생각할 거리를 얻을 수 있다. 정해진 시간에 봐야 한다는 뜻은 아니며, 저녁에 돌아보는 용도로 활용해도 된다.' },
              { title: '02. 나쁜 운세를 두려워하지 않기', text: '운세의 경고 문구를 사실로 단정하지 말고, 필요하다면 준비 사항을 점검하는 계기로 삼는다.' },
              { title: '03. 운세로 결정을 대신하지 않기', text: '“오늘 운이 나빠서 못했다”처럼 운세를 결과의 원인이나 핑계로 단정하지 않는다. 중요한 선택은 실제 정보와 판단을 바탕으로 한다.' },
              { title: '04. 기록하며 편향을 살피기', text: '운세의 문구와 실제 일을 함께 기록하면, 맞은 사례뿐 아니라 빗나간 사례와 모호한 표현도 돌아볼 수 있다. 기록은 예측의 정확성을 증명하지 않으며, 선택적 기억을 점검하는 자료다.' },
            ],
          },
        ],
      },
    ],
  },
  en: {
    intro:
      'A hypothetical case uses recorded misses to explore the psychology of a horoscope habit and the limits of prediction.',
    cta: 'Want to check today’s fortune for yourself?',
    sections: [
      {
        heading: 'It started by accident',
        blocks: [
          { t: 'p', text: 'Set the hypothetical case in early 2021. A person preparing to change jobs is tired of repeating the same work for more than three years. Although their current performance reviews are fine, they worry about fitting in at a new workplace.' },
          { t: 'p', text: 'A friend recommends a horoscope app: “You’re an Aquarius, right? Apparently Aquarius has a great year.” The statistics graduate in this example is skeptical of zodiac predictions, but decides to look once out of curiosity.' },
          { t: 'p', text: 'Imagine a fictional reader who checks the day’s horoscope while coffee brews each morning, continuing this routine for four years.' },
          { t: 'image', src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80', alt: 'Morning coffee and a notebook', caption: 'The morning routine — a day that begins with one cup of coffee' },
        ],
      },
      {
        heading: 'The first six months — the confirmation trap',
        blocks: [
          { t: 'p', text: 'At first, the reader may fall into the “remembering only what fits” pattern. If a reading predicts unexpected good news and a manager buys coffee at lunch, that coincidence can be recorded as a hit. A warning about money followed by a lost wallet may feel like another match.' },
          { t: 'p', text: 'But when a prediction of misunderstanding is followed by an uneventful day, it is easy to move on without noting the miss. Forgetting misses while accumulating apparent hits is an example of confirmation bias. Recognizing selective memory makes it possible to change how the readings are tracked.' },
          { t: 'p', text: 'For example, after about six months the reader could record both the horoscope and the day’s actual events in a small notebook. Keeping misses as well as hits makes it easier to review predictions without recalling only one side.' },
        ],
      },
      {
        heading: 'What a year of records showed',
        blocks: [
          { t: 'p', text: 'Consider a hypothetical review of a year of records. The share of readings that clearly “came true” may be lower than expected, offering a chance to see the limits of prediction.' },
          { t: 'p', text: 'The hypothetical worksheet separates clear matches, statements too vague to judge, and clear misses. This example contains no observed dataset or measured accuracy rate. Phrases such as “a high-energy day” or “a change inside you” could fit almost any day.' },
          { t: 'p', text: 'Something else may be worth noticing, separate from predictive accuracy. A reader who sees “listening matters more than speaking today” might choose to listen more attentively in a meeting, making the day more deliberate.' },
          { t: 'p', text: 'In that case, the reading did not predict the outcome; it supplied a frame through which to approach the day.' },
        ],
      },
      {
        heading: 'Being wrong was more useful',
        blocks: [
          { t: 'p', text: 'In the hypothetical case, it is September 2022 and a reader has an important presentation. The horoscope says communication energy is poor and that a major presentation or contract should be postponed. The date is already set, and the audience is visiting from abroad.' },
          { t: 'p', text: 'The presentation goes well. Seeing the negative reading prompts the person to prepare more carefully the night before. This does not mean a bad horoscope caused a good result; a cautionary phrase can simply prompt a preparation check.' },
          { t: 'p', text: 'Here, “be careful today” is interpreted as “prepare more thoroughly today.” The reading functions as a reminder to consider one’s actions, not as a prophecy.' },
          { t: 'image', src: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&auto=format&fit=crop&q=80', alt: 'A handwritten diary and notes', caption: 'A fictional notebook comparing readings with daily life — a prompt to reflect on patterns' },
        ],
      },
      {
        heading: 'What a hypothetical four-year habit can illustrate',
        blocks: [
          { t: 'p', text: 'This hypothetical case does not treat a horoscope as a scientifically verified prediction. No established causal link shows that zodiac signs or planetary positions directly determine a person’s finances.' },
          { t: 'p', text: 'The assumed daily habit may serve as mental preparation for starting the day, much like checking the weather before leaving. A rain forecast does not determine how the day will go, but it may prompt someone to take an umbrella.' },
          { t: 'p', text: 'When asked “Do you really believe it?”, a fictional reader might answer, “It is less a belief than a prompt for reflection.” The distinction matters: relying on a reading can lead someone to settle into a good forecast or fear a bad one, while treating it as a reference can make it a prompt for considering the day’s direction.' },
          { t: 'p', text: 'Perhaps the most useful reading is one that prompts a person to consider how they want to approach the day.' },
        ],
      },
      {
        heading: 'Practical tips illustrated by a hypothetical habit',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: '01. Check it in the morning', text: 'Reading in the morning can offer a prompt before the day begins. A fixed time is not necessary; the reading can also be used for reflection in the evening.' },
              { title: '02. Do not fear a bad reading', text: 'Do not treat a cautionary phrase as fact. If useful, take it as a prompt to check preparation.' },
              { title: '03. Do not let it decide', text: 'Avoid treating a horoscope as the cause of an outcome or an excuse. Important choices should rely on real information and judgment.' },
              { title: '04. Keep notes to examine bias', text: 'Recording the reading alongside actual events makes it possible to review misses and vague wording as well as apparent hits. Such notes do not prove predictive accuracy; they help check selective memory.' },
            ],
          },
        ],
      },
    ],
  },
  ja: {
    intro:
      '外れた予測の記録も含む仮想事例から、運勢習慣の心理と予測の限界を考えます。',
    cta: '今日の運勢を自分でも見てみたいなら',
    sections: [
      {
        heading: '始まりは偶然だった',
        blocks: [
          { t: 'p', text: '仮想事例の舞台は2021年初め。転職を考える人物は、現在の職場での評価は悪くないものの、三年以上同じ仕事を続けたことに疲れ、新しい職場になじめるか不安を感じています。' },
          { t: 'p', text: '友人が「水瓶座なら今年は運がいいらしい」と運勢アプリを勧めます。統計学を専攻したこの人物は星座占いを真剣には信じていませんが、好奇心から一度見てみることにします。' },
          { t: 'p', text: '仮想の人物が、毎朝コーヒーを淹れながら運勢を確認する習慣を四年間続けたと想像してみましょう。' },
          { t: 'image', src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80', alt: '朝のコーヒーとノート', caption: '毎朝の習慣 — コーヒー一杯とともに始まる一日' },
        ],
      },
      {
        heading: '最初の半年 — 確証バイアスの罠',
        blocks: [
          { t: 'p', text: '初めは「当たったことだけを覚える」パターンに陥りがちです。「思いがけない良い知らせがある」と読んだ日に上司がコーヒーをごちそうしてくれれば、その偶然を的中例として記録するかもしれません。金運への注意と、地下鉄で財布を落とした出来事を結びつけることもあります。' },
          { t: 'p', text: '一方、「人間関係で誤解が生じるかもしれない」と言われても何事もなく一日が終われば、外れを記録せずに済ませがちです。外れを忘れて当たったように見える例だけを積み上げるのは、確証バイアスの一例です。選択的な記憶に気づけば、記録方法を見直せます。' },
          { t: 'p', text: '例えば半年ほどたった時点から、小さなノートに運勢の内容と実際に起きたことの両方を記録できます。的中と外れの両方を残せば、一方だけを思い出す偏りを抑え、予測を振り返りやすくなります。' },
        ],
      },
      {
        heading: '一年分のデータを分析すると',
        blocks: [
          { t: 'p', text: '一年分の記録を見直す仮想例を考えてみましょう。運勢が「当たった」割合は期待より低いかもしれません。それは予測の限界を考えるきっかけになります。' },
          { t: 'p', text: 'この仮想記録用紙では、確認できる内容、曖昧で判断できない内容、実際とは異なる内容を分けて書きます。この事例に実際の観測データや測定された的中率はありません。「エネルギーが高い日」「内面の変化があるでしょう」といった表現は、ほとんどどの日にも当てはまり得ます。' },
          { t: 'p', text: '予測の正確さとは別に注目できる点もあります。「今日は発言より傾聴が大切」という文を読んだ人が、会議で意識してよく聞こうとするなら、一日の行動がより意図的になる可能性があります。' },
          { t: 'p', text: 'この場合、運勢が結果を言い当てたのではなく、一日の捉え方に枠組みを与えたことになります。' },
        ],
      },
      {
        heading: '外れたときのほうが役に立った',
        blocks: [
          { t: 'p', text: '仮想事例では、2022年9月に大事なプレゼンを控えた人物がいます。運勢には「今日はコミュニケーション運が良くないので、重要な発表や契約は延ばすのが良い」とあります。日程はすでに決まり、相手は海外から来る予定です。' },
          { t: 'p', text: '発表は無事に終わります。運勢の注意書きを見た人物は、前夜に念入りに準備します。悪い運勢が良い結果を生んだという意味ではありません。注意を促す表現が、準備を確認するきっかけになったという例です。' },
          { t: 'p', text: 'この例では「今日は気をつけて」を「今日はもっと徹底して備えよう」と読み替えています。運勢を予言ではなく、行動を振り返る合図として使う方法です。' },
          { t: 'image', src: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&auto=format&fit=crop&q=80', alt: '手書きの日記とノート', caption: '運勢と日々を比べる仮想事例のノート — 記録を振り返り、問いを見つける' },
        ],
      },
      {
        heading: '四年間の仮想事例から考えること',
        blocks: [
          { t: 'p', text: 'この仮想事例では、運勢を科学的に検証された予測の道具として扱いません。星座や天体の位置が個人の金運を直接決めるという因果関係は確立されていません。' },
          { t: 'p', text: '人物が運勢を毎日確認すると仮定するのは、一日を始める「心の準備」に役立つ可能性があるからです。出勤前に天気を確かめるのと似ています。雨予報が一日の結果を決めるわけではありませんが、傘を持つか考えるきっかけになります。' },
          { t: 'p', text: '「本当に信じているの？」と聞かれたら、仮想事例の人物は「信じるというより、使っている」と答えるかもしれません。この違いは大切です。運勢に頼ると、良い結果に安住したり悪い結果を恐れたりすることがあります。参考資料として使えば、一日の方向を考えるきっかけにできます。' },
          { t: 'p', text: 'もっとも役立つ運勢とは、その日をどのように過ごしたいか考えるきっかけになるものかもしれません。' },
        ],
      },
      {
        heading: '仮想事例から考える — 運勢の実用的な使い方',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: '01. 朝に確認する', text: '朝に読めば、一日を始める前に考えるきっかけになります。決まった時間に見る必要はなく、夜に振り返るために使う方法もあります。' },
              { title: '02. 悪い運勢を恐れない', text: '警告のような表現を事実と決めつけず、必要に応じて準備を確認するきっかけにします。' },
              { title: '03. 運勢を決断の理由にしない', text: '「今日は運が悪いからできなかった」のように、運勢を結果の原因や言い訳と決めつけないこと。重要な選択は実際の情報と判断に基づいて行います。' },
              { title: '04. 記録して偏りを振り返る', text: '運勢の文言と実際の出来事を一緒に記録すると、当たった例だけでなく、外れた例や曖昧な表現も振り返れます。記録は予測の正確さを証明するものではなく、選択的な記憶を点検するための資料です。' },
            ],
          },
        ],
      },
    ],
  },
};
