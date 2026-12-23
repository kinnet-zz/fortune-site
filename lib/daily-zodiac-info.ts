import type { DailyZodiacSlug, Localized } from './dailyHoroscope';
import type { SupportedLang } from './i18n';

// Static editorial copy for /blog/daily/[zodiac]. The daily reading itself is
// generated per language in lib/dailyHoroscope; this is the evergreen text
// around it (sign introduction, usage tips, section labels).

export interface ZodiacStaticInfo {
  trait: string;
  desc: string;
  tip: string;
}

type SignInfo = Record<SupportedLang, ZodiacStaticInfo>;

export const ZODIAC_STATIC_INFO: Record<DailyZodiacSlug, SignInfo> = {
  aries: {
    ko: {
      trait: '용감하고 도전적인 개척자',
      desc: '양자리는 황도대의 첫 번째 별자리로, 불의 원소를 지닌 행동파입니다. 화성의 지배를 받아 에너지와 열정이 넘치며, 새로운 시작을 이끄는 타고난 리더입니다. 오늘 하루 화성의 에너지가 당신에게 용기와 추진력을 더해줍니다.',
      tip: '양자리 일일운세는 당신의 충동적 에너지를 건설적으로 활용하는 방향을 제시합니다. 종합운이 높은 날에는 새 프로젝트나 인간관계 시도에 적극 나서고, 낮은 날에는 잠시 속도를 늦추는 것이 좋습니다.',
    },
    en: {
      trait: 'The brave, pioneering starter',
      desc: 'Aries is the first sign of the zodiac: a fire-sign doer ruled by Mars, full of energy and enthusiasm and a natural leader of new beginnings. Today Mars adds courage and momentum to your day.',
      tip: 'The Aries daily reading points at how to use your impulsive energy constructively. On a high-scoring day, take a new project or a new relationship forward; on a low day, ease off the pace for a while.',
    },
    ja: {
      trait: '勇敢で挑戦的な開拓者',
      desc: '牡羊座は黄道十二宮の最初の星座で、火の元素を持つ行動派です。火星の支配のもと、エネルギーと情熱にあふれ、新しい始まりを導く生まれながらのリーダーです。今日は火星の力が勇気と推進力を後押しします。',
      tip: '牡羊座の今日の運勢は、衝動的なエネルギーを建設的に使う方向を示します。スコアが高い日は新しい仕事や人間関係に踏み出し、低い日は少しペースを落とすのが良いでしょう。',
    },
  },
  taurus: {
    ko: {
      trait: '안정적이고 신뢰감 있는 수호자',
      desc: '황소자리는 땅의 원소를 지닌 금성 지배 별자리로, 안정·아름다움·물질적 풍요를 상징합니다. 인내심이 강하고 신뢰할 수 있는 성격이며, 한 번 결심하면 끝까지 밀어붙이는 지구력이 있습니다. 오늘 금성이 보내는 풍요의 에너지에 집중해보세요.',
      tip: '황소자리 일일운세는 재물과 감각적 즐거움에 관한 메시지를 담고 있습니다. 금전운이 높은 날에는 재테크 계획을 검토하고, 연애운이 좋은 날에는 감성적인 표현을 아끼지 마세요.',
    },
    en: {
      trait: 'The steady, dependable keeper',
      desc: 'Taurus is an earth sign ruled by Venus, standing for stability, beauty and material comfort. It is patient and trustworthy, with the endurance to carry a decision through. Today, notice what Venus offers in the way of comfort and plenty.',
      tip: 'The Taurus daily reading carries messages about money and the pleasures of the senses. On a strong money day, review a savings plan; on a good love day, do not hold back a warm expression.',
    },
    ja: {
      trait: '安定して信頼できる守り手',
      desc: '牡牛座は地の元素を持つ金星支配の星座で、安定・美・物質的な豊かさを象徴します。忍耐強く信頼できる性格で、一度決めたことは最後までやり通す持久力があります。今日は金星が届ける豊かさのエネルギーに目を向けてみてください。',
      tip: '牡牛座の今日の運勢には、お金と感覚的な喜びについてのメッセージが含まれます。金運が高い日は資産計画を見直し、恋愛運が良い日は気持ちのこもった表現を惜しまないでください。',
    },
  },
  gemini: {
    ko: {
      trait: '호기심 많고 재치 있는 소통가',
      desc: '쌍둥이자리는 공기 원소의 수성 지배 별자리로, 지적 호기심과 뛰어난 소통 능력이 특징입니다. 다재다능하고 적응력이 강하며, 새로운 정보와 아이디어에 빠르게 반응합니다. 오늘 수성의 영리한 에너지가 당신의 언어와 사고를 날카롭게 합니다.',
      tip: '쌍둥이자리 일일운세에서 소통 관련 운세가 핵심입니다. 오늘 대화나 협상이 예정되어 있다면 종합운과 직업운을 함께 확인하고, 중요한 결정은 에너지 점수가 높은 날로 미루는 것이 유리합니다.',
    },
    en: {
      trait: 'The curious, quick-witted communicator',
      desc: 'Gemini is an air sign ruled by Mercury, marked by intellectual curiosity and a gift for communication. It is versatile and adaptable, responding fast to new information and ideas. Today Mercury sharpens your language and your thinking.',
      tip: 'Communication is the core of the Gemini daily reading. If you have a conversation or negotiation today, check the overall and work scores together, and postpone a major decision to a day with a higher score.',
    },
    ja: {
      trait: '好奇心旺盛で機知に富む伝え手',
      desc: 'ふたご座は風の元素を持つ水星支配の星座で、知的な好奇心と優れたコミュニケーション力が特徴です。多才で適応力が高く、新しい情報やアイデアに素早く反応します。今日は水星の賢いエネルギーが言葉と思考を鋭くします。',
      tip: 'ふたご座の今日の運勢では、コミュニケーションに関する運が核心です。会話や交渉の予定がある日は総合運と仕事運をあわせて確認し、重要な決断はスコアが高い日へ延ばすのが有利です。',
    },
  },
  cancer: {
    ko: {
      trait: '감성적이고 가정적인 보호자',
      desc: '게자리는 물의 원소를 지닌 달 지배 별자리입니다. 강한 직관력과 공감 능력을 가지고 있으며, 가족과 가까운 사람들을 보호하려는 본능이 뛰어납니다. 달의 주기에 따라 감정이 유동적으로 변하며, 오늘 달이 보내는 직관의 메시지에 귀 기울여 보세요.',
      tip: '게자리 일일운세는 감정의 흐름을 읽는 데 특히 유용합니다. 사랑·인간관계 운이 좋은 날에는 가까운 사람에게 마음을 표현하고, 점수가 낮은 날에는 혼자만의 회복 시간을 갖는 것이 현명합니다.',
    },
    en: {
      trait: 'The sensitive, home-loving protector',
      desc: 'Cancer is a water sign ruled by the Moon. It works from strong intuition and empathy, with a deep instinct to protect family and those close to it. Mood moves with the lunar cycle, so listen today to what the Moon is quietly pointing at.',
      tip: 'The Cancer daily reading is especially useful for reading the flow of feeling. On a good love day, say what you feel to someone close; on a low day, give yourself time alone to recover.',
    },
    ja: {
      trait: '情感豊かで家庭的な守り手',
      desc: 'かに座は水の元素を持つ月支配の星座です。強い直感力と共感力を持ち、家族や近しい人を守ろうとする本能に優れています。月の周期によって感情は流動的に移ろうので、今日は月が送る直感のメッセージに耳を傾けてみてください。',
      tip: 'かに座の今日の運勢は、感情の流れを読むのに特に役立ちます。恋愛・人間関係の運が良い日は近しい人に気持ちを伝え、スコアが低い日はひとりの回復時間をとるのが賢明です。',
    },
  },
  leo: {
    ko: {
      trait: '당당하고 카리스마 넘치는 왕자',
      desc: '사자자리는 불의 원소를 지닌 태양 지배 별자리로, 황도대에서 가장 강렬한 존재감을 자랑합니다. 창의성과 리더십이 뛰어나며, 자신이 중심이 되는 무대에서 빛을 발합니다. 오늘 태양의 에너지가 당신의 자신감과 창의력을 극대화합니다.',
      tip: '사자자리 일일운세에서 직업·커리어 운이 중요한 지표가 됩니다. 점수가 높은 날에는 발표나 제안 등 주목받는 자리에 나서세요. 낮은 날에는 무대 뒤에서 준비하는 시간으로 삼는 것이 좋습니다.',
    },
    en: {
      trait: 'The confident, charismatic lead',
      desc: 'Leo is a fire sign ruled by the Sun, with the strongest presence in the zodiac. It is creative and naturally leading, and shines brightest on a stage it holds. Today the Sun is behind your confidence and your ideas.',
      tip: 'Work and career scores matter most in the Leo daily reading. On a high day, step onto a stage — a presentation or a proposal. On a low day, use the time to prepare from behind it.',
    },
    ja: {
      trait: '堂々としてカリスマのある主役',
      desc: 'しし座は火の元素を持つ太陽支配の星座で、黄道十二宮でもっとも強い存在感を放ちます。創造性とリーダーシップに優れ、自分が中心となる舞台で輝きます。今日は太陽のエネルギーが自信と創造力を最大限に引き上げます。',
      tip: 'しし座の今日の運勢では、仕事・キャリアの運が重要な指標になります。スコアが高い日は発表や提案など注目される場に出てください。低い日は舞台裏で準備する時間にすると良いでしょう。',
    },
  },
  virgo: {
    ko: {
      trait: '꼼꼼하고 분석적인 완벽주의자',
      desc: '처녀자리는 땅의 원소를 지닌 수성 지배 별자리입니다. 세심한 분석력과 실용적인 사고방식이 강점이며, 어떤 상황에서도 최선의 해결책을 찾아냅니다. 건강과 루틴에 대한 높은 의식이 있으며, 오늘 수성이 당신의 논리적 사고를 더욱 예리하게 만들어줍니다.',
      tip: '처녀자리 일일운세는 건강·루틴·업무 효율성과 밀접합니다. 건강 운과 직업 운이 높은 날에는 중요한 계획이나 분석 작업을 진행하고, 낮은 날에는 완벽주의를 잠시 내려놓고 충분히 쉬세요.',
    },
    en: {
      trait: 'The careful, analytical perfectionist',
      desc: 'Virgo is an earth sign ruled by Mercury. Its strength is close analysis and practical thinking, and it finds the best workable fix in almost any situation. It is attentive to health and routine, and today Mercury makes your reasoning sharper still.',
      tip: 'The Virgo daily reading is closely tied to health, routine and efficiency. On a day with strong health and work scores, take on a plan or an analytical task; on a low day, set perfectionism down and rest properly.',
    },
    ja: {
      trait: '丁寧で分析的な完璧主義者',
      desc: 'おとめ座は地の元素を持つ水星支配の星座です。細やかな分析力と実用的な考え方が強みで、どんな状況でも最善の解決策を見つけ出します。健康と習慣への意識が高く、今日は水星が論理的思考をさらに鋭くします。',
      tip: 'おとめ座の今日の運勢は、健康・習慣・仕事の効率と深く結びついています。健康運と仕事運が高い日は重要な計画や分析作業を進め、低い日は完璧主義をいったん手放してしっかり休んでください。',
    },
  },
  libra: {
    ko: {
      trait: '균형 잡히고 공정한 외교관',
      desc: '천칭자리는 공기 원소를 지닌 금성 지배 별자리로, 균형·조화·아름다움을 추구합니다. 뛰어난 심미안과 외교적 능력을 가지고 있으며, 갈등보다는 협력과 평화를 선호합니다. 오늘 금성이 당신의 인간관계와 심미적 감각을 더욱 풍요롭게 합니다.',
      tip: '천칭자리 일일운세에서 사랑·인간관계 운이 핵심 지표입니다. 균형 점수가 높은 날에는 중요한 협상이나 화해를 시도하고, 낮은 날에는 혼자 결정을 내리기보다 신뢰할 수 있는 사람과 상의하세요.',
    },
    en: {
      trait: 'The balanced, fair diplomat',
      desc: 'Libra is an air sign ruled by Venus and seeks balance, harmony and beauty. It has a fine eye and a diplomat\u2019s touch, preferring cooperation and peace to conflict. Today Venus enriches your relationships and your sense of what looks and feels right.',
      tip: 'Love and relationship scores are the key indicator in the Libra daily reading. On a well-balanced day, attempt an important negotiation or a reconciliation; on a low day, talk a decision through with someone you trust rather than deciding alone.',
    },
    ja: {
      trait: 'バランス感覚のある公正な外交官',
      desc: 'てんびん座は風の元素を持つ金星支配の星座で、均衡・調和・美を求めます。優れた審美眼と外交的な力を持ち、対立よりも協力と平和を好みます。今日は金星が人間関係と美意識をより豊かにします。',
      tip: 'てんびん座の今日の運勢では、恋愛・人間関係の運が主要な指標です。バランスのスコアが高い日は重要な交渉や仲直りに踏み出し、低い日はひとりで決めず信頼できる人と相談してください。',
    },
  },
  scorpio: {
    ko: {
      trait: '직관적이고 집중력 강한 탐구자',
      desc: '전갈자리는 물의 원소를 지닌 명왕성(화성) 지배 별자리로, 황도대에서 가장 강렬하고 신비로운 에너지를 가집니다. 깊은 통찰력과 변화에 대한 두려움 없는 태도가 특징이며, 진실을 파고드는 집착적인 탐구심이 있습니다. 오늘 명왕성이 당신의 직관과 내면의 힘을 끌어올립니다.',
      tip: '전갈자리 일일운세는 숨겨진 진실과 변화의 기운을 반영합니다. 종합 점수가 높은 날에는 중요한 계약이나 투자 결정이 유리하며, 낮은 날에는 의심과 집착을 내려놓고 자신을 신뢰하는 연습을 해보세요.',
    },
    en: {
      trait: 'The intuitive, intensely focused seeker',
      desc: 'Scorpio is a water sign ruled by Pluto (and Mars), carrying the most intense and private energy in the zodiac. It has deep insight, no fear of change, and a relentless curiosity that digs for what is true. Today Pluto lifts your intuition and your inner force.',
      tip: 'The Scorpio daily reading reflects hidden truths and the pull of change. On a high-scoring day, a contract or an investment decision is favoured; on a low day, set suspicion and fixation down and practise trusting yourself.',
    },
    ja: {
      trait: '直感的で集中力の強い探究者',
      desc: 'さそり座は水の元素を持つ冥王星（火星）支配の星座で、黄道十二宮でもっとも強烈で神秘的なエネルギーを持ちます。深い洞察力と変化を恐れない姿勢が特徴で、真実を掘り下げる執着的な探究心があります。今日は冥王星が直感と内なる力を引き上げます。',
      tip: 'さそり座の今日の運勢は、隠された真実と変化の気配を映します。総合スコアが高い日は重要な契約や投資の判断が有利で、低い日は疑いと執着を手放し、自分を信頼する練習をしてみてください。',
    },
  },
  sagittarius: {
    ko: {
      trait: '낙관적이고 모험을 즐기는 철학자',
      desc: '사수자리는 불의 원소를 지닌 목성 지배 별자리로, 자유와 모험·철학적 탐구를 사랑합니다. 낙관적이고 개방적인 성격으로 새로운 경험에 두려움이 없으며, 지식과 지혜를 쌓는 것에서 큰 기쁨을 느낍니다. 오늘 목성의 확장 에너지가 당신의 가능성을 넓혀줍니다.',
      tip: '사수자리 일일운세는 여행·학습·신념과 관련한 메시지를 담습니다. 점수가 높은 날에는 새로운 도전이나 학습을 시작하기에 최적이며, 낮은 날에는 경솔한 약속이나 충동적 지출을 삼가세요.',
    },
    en: {
      trait: 'The optimistic, adventure-loving philosopher',
      desc: 'Sagittarius is a fire sign ruled by Jupiter and loves freedom, adventure and philosophical enquiry. Optimistic and open, it meets new experience without fear and takes real pleasure in gathering knowledge. Today Jupiter\u2019s expanding energy widens what feels possible.',
      tip: 'The Sagittarius daily reading carries messages about travel, learning and belief. On a high day it is an excellent moment to start a challenge or a course; on a low day, hold back from rash promises and impulse spending.',
    },
    ja: {
      trait: '楽観的で冒険を楽しむ哲学者',
      desc: 'いて座は火の元素を持つ木星支配の星座で、自由と冒険、哲学的な探究を愛します。楽観的で開かれた性格で新しい経験を恐れず、知識と知恵を積み重ねることに大きな喜びを感じます。今日は木星の拡大のエネルギーが可能性を広げます。',
      tip: 'いて座の今日の運勢は、旅・学び・信念に関するメッセージを含みます。スコアが高い日は新しい挑戦や学習を始めるのに最適で、低い日は軽はずみな約束や衝動的な支出を控えてください。',
    },
  },
  capricorn: {
    ko: {
      trait: '성실하고 목표 지향적인 전략가',
      desc: '염소자리는 땅의 원소를 지닌 토성 지배 별자리로, 황도대에서 가장 야망 있고 자기 훈련이 철저한 별자리입니다. 장기적인 목표를 향해 꾸준히 나아가는 인내심과 현실적인 판단력이 강점입니다. 오늘 토성이 당신의 책임감과 집중력을 더욱 강화시켜줍니다.',
      tip: '염소자리 일일운세는 커리어·재물·장기 계획과 깊이 연결됩니다. 직업운·금전운이 높은 날에는 중요한 비즈니스 결정이나 투자를 검토하기 좋습니다. 낮은 날에는 목표 재점검과 휴식을 통해 에너지를 충전하세요.',
    },
    en: {
      trait: 'The diligent, goal-driven strategist',
      desc: 'Capricorn is an earth sign ruled by Saturn, the most ambitious and self-disciplined sign of the zodiac. Its strength is patience toward a long-term goal together with a realistic eye. Today Saturn reinforces your sense of responsibility and your focus.',
      tip: 'The Capricorn daily reading is closely tied to career, money and long plans. On a day with strong work and money scores, review an important business decision or investment. On a low day, recharge by re-checking your goals and resting.',
    },
    ja: {
      trait: '誠実で目標志向の戦略家',
      desc: 'やぎ座は地の元素を持つ土星支配の星座で、黄道十二宮でもっとも野心的で自己鍛錬の徹底した星座です。長期的な目標へ着実に進む忍耐力と現実的な判断力が強みです。今日は土星が責任感と集中力をさらに強めます。',
      tip: 'やぎ座の今日の運勢は、キャリア・お金・長期計画と深く結びついています。仕事運・金運が高い日は重要なビジネスの判断や投資を検討すると良いでしょう。低い日は目標の見直しと休息でエネルギーを充電してください。',
    },
  },
  aquarius: {
    ko: {
      trait: '독창적이고 인도주의적인 혁신가',
      desc: '물병자리는 공기 원소를 지닌 천왕성(토성) 지배 별자리로, 황도대에서 가장 독립적이고 혁신적인 별자리입니다. 인류애와 사회 변화에 대한 강한 관심을 가지고 있으며, 독특한 시각으로 세상을 바라봅니다. 오늘 천왕성이 당신의 창의성과 혁신 정신에 불꽃을 지핍니다.',
      tip: '물병자리 일일운세는 사회적 연결과 창의적 아이디어에 초점을 맞춥니다. 인간관계 운이 높은 날에는 새로운 사람을 만나거나 커뮤니티 활동에 참여하세요. 낮은 날에는 혼자 아이디어를 구상하는 고독한 시간이 오히려 생산적입니다.',
    },
    en: {
      trait: 'The original, humanitarian innovator',
      desc: 'Aquarius is an air sign ruled by Uranus (and Saturn), the most independent and inventive sign in the zodiac. It cares about people at large and about social change, and looks at the world from its own angle. Today Uranus sparks your creativity and your wish to try something new.',
      tip: 'The Aquarius daily reading focuses on social connection and creative ideas. On a day with a strong relationship score, meet someone new or join a community activity. On a low day, time alone working out an idea is the more productive choice.',
    },
    ja: {
      trait: '独創的で人道主義的な革新者',
      desc: 'みずがめ座は風の元素を持つ天王星（土星）支配の星座で、黄道十二宮でもっとも独立心が強く革新的な星座です。人類愛と社会の変化への関心が強く、独自の視点で世界を見ます。今日は天王星が創造性と革新の精神に火を灯します。',
      tip: 'みずがめ座の今日の運勢は、社会的なつながりと創造的なアイデアに焦点を当てます。人間関係の運が高い日は新しい人に会うかコミュニティの活動に参加しましょう。低い日はひとりでアイデアを練る孤独な時間のほうが生産的です。',
    },
  },
  pisces: {
    ko: {
      trait: '예민하고 상상력 풍부한 몽상가',
      desc: '물고기자리는 물의 원소를 지닌 해왕성(목성) 지배 별자리로, 황도대의 마지막 별자리입니다. 풍부한 상상력과 깊은 공감 능력을 가지고 있으며, 영적·예술적 감수성이 뛰어납니다. 12별자리의 지혜를 모두 담은 별자리로, 오늘 해왕성이 당신의 직관과 창의성을 높여줍니다.',
      tip: '물고기자리 일일운세는 감정·직관·영성의 흐름을 반영합니다. 점수가 높은 날에는 예술 작업이나 명상, 상담 등 감수성이 필요한 활동에 에너지를 쏟으세요. 낮은 날에는 현실적인 경계를 설정하고 감정 소진을 방지하는 데 집중하세요.',
    },
    en: {
      trait: 'The sensitive, imaginative dreamer',
      desc: 'Pisces is a water sign ruled by Neptune (and Jupiter) and closes the zodiac. It has a rich imagination and deep empathy, with a strong spiritual and artistic sensibility. Carrying the wisdom of all twelve signs, it draws on intuition today as Neptune heightens it.',
      tip: 'The Pisces daily reading reflects the flow of feeling, intuition and spirit. On a high day, put energy into work that needs sensibility — art, meditation, listening to someone. On a low day, set a practical boundary and guard against emotional exhaustion.',
    },
    ja: {
      trait: '繊細で想像力豊かな夢想家',
      desc: 'うお座は水の元素を持つ海王星（木星）支配の星座で、黄道十二宮の最後の星座です。豊かな想像力と深い共感力を持ち、霊的・芸術的な感受性に優れています。12星座の知恵をすべて宿す星座で、今日は海王星が直感と創造性を高めます。',
      tip: 'うお座の今日の運勢は、感情・直感・霊性の流れを映します。スコアが高い日は創作や瞑想、相談など感受性を必要とする活動に力を使ってください。低い日は現実的な境界を引き、感情の消耗を防ぐことに集中しましょう。',
    },
  },
};

export interface DailyDetailCopy {
  backToDaily: string;
  badge: string;
  scoreUnit: string;
  luckyColorLabel: string;
  luckyNumberLabel: string;
  luckyItemLabel: string;
  overallTitle: string;
  loveTitle: string;
  moneyTitle: string;
  workTitle: string;
  healthTitle: string;
  adviceNote: string;
  otherSigns: string;
  introTitle: (name: string) => string;
  introMeta: (dates: string, element: string, planet: string) => string;
  guideLink: (name: string) => string;
  tipTitle: (name: string) => string;
  scoreGuideTitle: string;
  luckyGuideTitle: string;
  noticeTitle: string;
  ctaLead: string;
  ctaButton: string;
  relatedTitle: (name: string) => string;
  relatedTarot: string;
  relatedCompatibility: string;
  relatedHowToRead: string;
  updated: (date: string) => string;
  headline: (name: string) => string;
  structuredAuthor: string;
  aboutKeywords: (name: string) => string[];
  byline: string;
  bylineLink: string;
}

export const DAILY_DETAIL_COPY: Record<SupportedLang, DailyDetailCopy> = {
  ko: {
    backToDaily: '← 오늘의 전체 운세',
    badge: '일일 운세',
    scoreUnit: '점',
    luckyColorLabel: '행운 색',
    luckyNumberLabel: '행운 숫자',
    luckyItemLabel: '행운 아이템',
    overallTitle: '🌟 종합 운세',
    loveTitle: '사랑 · 인간관계',
    moneyTitle: '금전 · 재물',
    workTitle: '직업 · 커리어',
    healthTitle: '건강',
    adviceNote: '오늘 하루를 위한 한 마디',
    otherSigns: '다른 별자리 운세 보기',
    introTitle: (name) => `${name} 별자리 소개`,
    introMeta: (dates, element, planet) => `${dates} · ${element}의 원소 · 지배 행성: ${planet}`,
    guideLink: (name) => `${name} 상세 가이드 보기 →`,
    tipTitle: (name) => `💡 ${name} 일일운세 활용 팁`,
    scoreGuideTitle: '운세 점수 해석:',
    luckyGuideTitle: '행운 아이템 활용:',
    noticeTitle: '운세 안내:',
    ctaLead: '생년월일로 별자리·띠 종합 운세 보기',
    ctaButton: '🔮 나의 오늘 운세 무료로 보기 →',
    relatedTitle: (name) => `${name} 운세와 함께 보기`,
    relatedTarot: '🃏 오늘의 타로 한 장',
    relatedCompatibility: '💞 별자리 궁합 알아보기',
    relatedHowToRead: '📖 운세를 건강하게 읽는 법',
    updated: (date) => `업데이트: ${date} · 작성 및 검토: StarFate 편집팀`,
    headline: (name) => `${name} 오늘의 운세`,
    structuredAuthor: 'StarFate 편집팀',
    aboutKeywords: (name) => [name, '오늘의 운세', '별자리 운세'],
    byline: '작성·검토 StarFate 운영자',
    bylineLink: '편집 기준과 광고 고지',
  },
  en: {
    backToDaily: '← All of today\'s readings',
    badge: 'Daily horoscope',
    scoreUnit: 'pts',
    luckyColorLabel: 'Lucky colour',
    luckyNumberLabel: 'Lucky number',
    luckyItemLabel: 'Lucky item',
    overallTitle: '🌟 Overall',
    loveTitle: 'Love & relationships',
    moneyTitle: 'Money',
    workTitle: 'Work & career',
    healthTitle: 'Health',
    adviceNote: 'One line for today',
    otherSigns: 'Read another sign',
    introTitle: (name) => `About ${name}`,
    introMeta: (dates, element, planet) => `${dates} · ${element} element · Ruling planet: ${planet}`,
    guideLink: (name) => `Open the full ${name} guide →`,
    tipTitle: (name) => `💡 Getting more from the ${name} daily reading`,
    scoreGuideTitle: 'Reading the score:',
    luckyGuideTitle: 'Using the lucky item:',
    noticeTitle: 'About this reading:',
    ctaLead: 'See your full sign-and-animal fortune from your birth date',
    ctaButton: '🔮 See my fortune for today, free →',
    relatedTitle: (name) => `Read alongside the ${name} reading`,
    relatedTarot: '🃏 Draw one tarot card for today',
    relatedCompatibility: '💞 Check zodiac compatibility',
    relatedHowToRead: '📖 How to read a fortune well',
    updated: (date) => `Updated ${date} · Written and reviewed by the StarFate editorial team`,
    headline: (name) => `${name} — today's horoscope`,
    structuredAuthor: 'StarFate editorial team',
    aboutKeywords: (name) => [name, 'daily horoscope', 'zodiac reading'],
    byline: 'Written and reviewed by the StarFate editor',
    bylineLink: 'Editorial standards and ad disclosure',
  },
  ja: {
    backToDaily: '← 今日の運勢一覧へ',
    badge: '毎日の運勢',
    scoreUnit: '点',
    luckyColorLabel: 'ラッキーカラー',
    luckyNumberLabel: 'ラッキーナンバー',
    luckyItemLabel: 'ラッキーアイテム',
    overallTitle: '🌟 総合運',
    loveTitle: '恋愛・人間関係',
    moneyTitle: 'お金・金運',
    workTitle: '仕事・キャリア',
    healthTitle: '健康',
    adviceNote: '今日のためのひとこと',
    otherSigns: 'ほかの星座の運勢を見る',
    introTitle: (name) => `${name}の紹介`,
    introMeta: (dates, element, planet) => `${dates}・${element}の元素・守護惑星：${planet}`,
    guideLink: (name) => `${name}の詳しいガイドを見る →`,
    tipTitle: (name) => `💡 ${name}の今日の運勢を活かすヒント`,
    scoreGuideTitle: 'スコアの見方：',
    luckyGuideTitle: 'ラッキーアイテムの使い方：',
    noticeTitle: '運勢について：',
    ctaLead: '生年月日から星座と干支の総合運を見る',
    ctaButton: '🔮 自分の今日の運勢を無料で見る →',
    relatedTitle: (name) => `${name}の運勢とあわせて読む`,
    relatedTarot: '🃏 今日のタロットを一枚',
    relatedCompatibility: '💞 星座の相性を見る',
    relatedHowToRead: '📖 運勢を健全に読む方法',
    updated: (date) => `更新：${date}・執筆・校閲：StarFate編集チーム`,
    headline: (name) => `${name}の今日の運勢`,
    structuredAuthor: 'StarFate編集チーム',
    aboutKeywords: (name) => [name, '今日の運勢', '星座占い'],
    byline: '執筆・校閲 StarFate運営者',
    bylineLink: '編集基準と広告の開示',
  },
};

// Kept for callers that only need the localized sign name record.
export type ZodiacNameRecord = Localized;

// ---------------------------------------------------------------------------
// Per-sign guidance copy for /blog/daily/[zodiac] (P0-3 de-duplication).
// Previously the score guide, lucky-item guide, notice and closing note were
// four identical blocks on all twelve daily pages. Each sign now carries its
// own wording with a concrete condition and example, in Korean, English and
// Japanese. The shared labels (scoreGuideTitle etc.) stay in DAILY_DETAIL_COPY.
// ---------------------------------------------------------------------------

export interface DailySignGuidance {
  /** How to read today's score for this sign (condition + example). */
  scoreGuide: string;
  /** How to use today's lucky colour/item for this sign (example). */
  luckyGuide: string;
  /** Entertainment/self-reflection notice in this sign's wording. */
  notice: string;
  /** Closing note with the health/money/legal disclaimer for this sign. */
  footerNote: string;
}

export const DAILY_SIGN_GUIDANCE: Record<SupportedLang, Record<DailyZodiacSlug, DailySignGuidance>> = {
  ko: {
    aries: {
      scoreGuide: '80점 이상이면 미뤄 둔 연락이나 제안을 먼저 꺼내는 날, 65~79점이면 하던 일을 마무리하는 날, 64점 이하이면 결정을 하루 미루는 날로 읽어 보세요.',
      luckyGuide: '오늘의 행운 색을 소품으로 하나 더해 보거나, 양자리에게 어울리는 운동화처럼 몸을 움직일 때 쓰는 물건으로 골라 보세요.',
      notice: '양자리 오늘의 운세는 날짜와 불 원소의 상징을 바탕으로 쓰는 오락·자기성찰용 참고 문장이며, 실제 일을 예측하지 않습니다.',
      footerNote: '양자리 운세는 오락과 자기성찰을 위한 참고 콘텐츠입니다. 건강·금전·법률처럼 중요한 결정은 실제 정보와 전문가의 조언을 기준으로 판단하세요.',
    },
    taurus: {
      scoreGuide: '80점 이상일 때는 사고 싶은 것을 천천히 골라도 좋고, 65~79점이면 계획대로 쓰는 데 집중하고, 64점 이하이면 지출을 한 번 더 확인하는 날로 보면 됩니다.',
      luckyGuide: '행운 색을 차 잔이나 노트 표지처럼 오래 쓰는 물건에 붙이면 황소자리의 감각이 더 편안하게 느껴집니다.',
      notice: '황소자리 오늘의 운세는 흙 원소와 금성의 상징을 놓고 쓴 오락용 참고 문장입니다. 미래의 일을 단정하지 않습니다.',
      footerNote: '황소자리 운세는 하루를 돌아보는 참고용 오락 콘텐츠입니다. 돈이나 건강처럼 중요한 일은 실제 자료와 전문가의 조언을 확인해 결정하세요.',
    },
    gemini: {
      scoreGuide: '80점 이상이면 대화나 제안을 꺼내 보기 좋고, 65~79점이면 하던 일을 정리하고, 64점 이하이면 새 약속을 잡기 전에 일정을 한 번 확인하세요.',
      luckyGuide: '행운 색을 책갈피나 메모 앱 색으로 골라 두면, 쌍둥이자리가 오늘 옮겨 적을 내용을 정리하는 데 도움이 됩니다.',
      notice: '쌍둥이자리 오늘의 운세는 날짜와 공기 원소의 상징으로 매일 새로 쓰는 오락·자기성찰용 문장이며, 미래를 예측하지 않습니다.',
      footerNote: '쌍둥이자리 운세는 자기성찰을 돕는 오락 콘텐츠입니다. 건강·금전·법률 문제는 실제 정보와 전문가의 조언을 바탕으로 판단하세요.',
    },
    cancer: {
      scoreGuide: '80점 이상이면 가까운 사람에게 마음을 전하기 좋고, 65~79점이면 평소 루틴을 지키며, 64점 이하이면 큰 결정을 미루고 회복 시간을 먼저 챙기세요.',
      luckyGuide: '행운 색을 꽃 한 송이나 손수건처럼 가까이 두는 물건에 맞춰 보면, 게자리의 마음이 한결 따뜻해집니다.',
      notice: '게자리 오늘의 운세는 달과 물 원소의 상징을 참고해 쓴 오락용 문장입니다. 실제 사건을 예측하거나 단정하지 않습니다.',
      footerNote: '게자리 운세는 기분을 돌아보는 참고용 오락 콘텐츠입니다. 건강이나 금전, 법률처럼 중요한 결정은 전문가의 조언을 우선하세요.',
    },
    leo: {
      scoreGuide: '80점 이상이면 발표나 제안처럼 사람 앞에 서는 일에 나서고, 65~79점이면 준비를 다듬고, 64점 이하이면 주목받는 자리를 내일로 미루는 편이 좋습니다.',
      luckyGuide: '행운 색을 오늘 입는 옷이나 손거울 같은 소품에 하나 넣어 보세요. 사자자리에게는 눈에 보이는 작은 포인트가 잘 맞습니다.',
      notice: '사자자리 오늘의 운세는 날짜와 불 원소·태양의 상징을 바탕으로 쓴 오락·자기성찰용 문장이며, 미래를 단정하지 않습니다.',
      footerNote: '사자자리 운세는 오락과 자기성찰을 위한 참고 문장입니다. 중요한 선택은 실제 정보와 전문가의 조언을 기준으로 판단하세요.',
    },
    virgo: {
      scoreGuide: '80점 이상이면 중요한 분석이나 정리를 시작하고, 65~79점이면 하던 일의 마무리에 집중하고, 64점 이하이면 완벽을 미루고 쉬는 것을 우선하세요.',
      luckyGuide: '행운 색을 노트나 펜처럼 매일 쓰는 물건에 맞추면, 처녀자리가 책상에서 리듬을 잡기 좋습니다.',
      notice: '처녀자리 오늘의 운세는 날짜와 흙 원소의 상징을 놓고 쓴 오락용 참고 문장입니다. 실제 일의 결과를 예측하지 않습니다.',
      footerNote: '처녀자리 운세는 하루의 리듬을 점검하는 오락 콘텐츠입니다. 건강·금전·법률에 관한 결정은 실제 자료와 전문가의 설명을 확인하세요.',
    },
    libra: {
      scoreGuide: '80점 이상이면 협상이나 화해를 시도하기 좋고, 65~79점이면 기준을 적어 두며, 64점 이하이면 혼자 결정하지 말고 신뢰하는 사람과 상의하세요.',
      luckyGuide: '행운 색을 꽃이나 손수건처럼 분위기를 만드는 물건에 골라 보세요. 천칭자리는 아름다운 작은 변화에 민감하게 반응합니다.',
      notice: '천칭자리 오늘의 운세는 공기 원소와 금성의 상징을 참고해 매일 새로 쓰는 오락·자기성찰용 문장이며, 미래를 예측하지 않습니다.',
      footerNote: '천칭자리 운세는 관계와 균형을 돌아보는 참고용 오락 콘텐츠입니다. 중요한 결정은 실제 정보와 전문가의 조언을 따르세요.',
    },
    scorpio: {
      scoreGuide: '80점 이상이면 집중이 필요한 일에 시간을 주고, 65~79점이면 확인하며 진행하고, 64점 이하이면 의심이 앞설 때 결론을 미루는 편이 낫습니다.',
      luckyGuide: '행운 색을 일기장이나 이어폰 케이스처럼 혼자 쓰는 물건에 넣어 두면, 전갈자리가 집중을 이어 가기 편합니다.',
      notice: '전갈자리 오늘의 운세는 날짜와 물 원소의 상징을 바탕으로 쓴 오락용 문장입니다. 일어날 일을 단정하지 않습니다.',
      footerNote: '전갈자리 운세는 내면을 살피는 오락·자기성찰용 콘텐츠입니다. 건강이나 금전, 법률 문제는 실제 정보와 전문가의 조언을 기준으로 판단하세요.',
    },
    sagittarius: {
      scoreGuide: '80점 이상이면 새로운 배움이나 시도를 시작하기 좋고, 65~79점이면 약속을 하나로 줄이고, 64점 이하이면 충동적인 지출과 약속을 미루세요.',
      luckyGuide: '행운 색을 책이나 운동화 같은 이동의 물건에 붙여 보세요. 사수자리에게는 밖으로 나갈 때 챙기는 것이 잘 어울립니다.',
      notice: '사수자리 오늘의 운세는 불 원소와 목성의 상징을 참고해 쓴 오락·자기성찰용 문장이며, 실제 미래를 예측하지 않습니다.',
      footerNote: '사수자리 운세는 배움과 선택을 돌아보는 참고용 오락 콘텐츠입니다. 중요한 일은 실제 자료와 전문가의 조언을 확인해 결정하세요.',
    },
    capricorn: {
      scoreGuide: '80점 이상이면 중요한 결정이나 계획을 검토하기 좋고, 65~79점이면 할 일을 작게 나누며, 64점 이하이면 책임을 나누고 휴식을 먼저 챙기세요.',
      luckyGuide: '행운 색을 노트나 텀블러처럼 업무 자리에 두는 물건에 맞추면, 염소자리가 목표에 집중하기 좋습니다.',
      notice: '염소자리 오늘의 운세는 날짜와 흙 원소의 상징을 놓고 매일 새로 쓰는 오락용 참고 문장입니다. 미래의 일을 예측하지 않습니다.',
      footerNote: '염소자리 운세는 계획을 점검하는 오락 콘텐츠입니다. 건강·금전·법률처럼 중요한 결정은 실제 정보와 전문가의 조언을 기준으로 하세요.',
    },
    aquarius: {
      scoreGuide: '80점 이상이면 아이디어를 꺼내 사람들과 나누기 좋고, 65~79점이면 설명을 다듬고, 64점 이하이면 혼자 결정하기보다 한 번 더 확인하세요.',
      luckyGuide: '행운 색을 이어폰이나 책처럼 생각을 정리할 때 쓰는 물건에 더해 보세요. 물병자리에게는 새로운 시각에 색을 입히는 셈입니다.',
      notice: '물병자리 오늘의 운세는 공기 원소와 천왕성의 상징을 바탕으로 쓴 오락·자기성찰용 문장이며, 미래를 단정하지 않습니다.',
      footerNote: '물병자리 운세는 생각을 정리하는 참고용 오락 콘텐츠입니다. 중요한 결정은 실제 정보와 전문가의 조언을 확인해 내리세요.',
    },
    pisces: {
      scoreGuide: '80점 이상이면 창작이나 감상처럼 감수성을 쓰는 일에 좋고, 65~79점이면 하던 일 하나에 집중하고, 64점 이하이면 남의 감정과 내 일을 나누는 경계를 먼저 세우세요.',
      luckyGuide: '행운 색을 꽃이나 일기장처럼 감정을 담아 두는 물건에 골라 보세요. 물고기자리의 상상력이 편안하게 머물 자리가 됩니다.',
      notice: '물고기자리 오늘의 운세는 물 원소와 해왕성의 상징을 참고해 쓴 오락용 문장입니다. 실제 일을 예측하지 않습니다.',
      footerNote: '물고기자리 운세는 감정을 돌아보는 오락·자기성찰용 콘텐츠입니다. 건강·금전·법률 문제는 실제 정보와 전문가의 조언을 우선하세요.',
    },
  },
  en: {
    aries: {
      scoreGuide: 'Read 80+ as a day to send the message or proposal you have been holding back, 65–79 as a day to finish what is open, and 64 or below as a day to leave the decision until tomorrow.',
      luckyGuide: 'Add today’s lucky colour as a small item, or choose something you use when moving, like sneakers.',
      notice: 'Today’s Aries reading is entertainment and self-reflection drawn from the date and the fire element; it does not predict real events.',
      footerNote: 'The Aries reading is reference content for entertainment and self-reflection. For health, money or legal decisions, rely on real information and professional advice.',
    },
    taurus: {
      scoreGuide: 'At 80+ you can choose slowly what to buy, at 65–79 focus on spending to plan, and at 64 or below check a purchase one more time.',
      luckyGuide: 'Put today’s lucky colour on something you keep, like a tea cup or a notebook cover.',
      notice: 'Today’s Taurus reading is an entertainment reference built from the earth element and Venus; it does not settle what will happen.',
      footerNote: 'The Taurus reading is light entertainment for looking back on your day. For money or health, check real facts and advice from a professional.',
    },
    gemini: {
      scoreGuide: 'At 80+ it is a good day to start a conversation or pitch; at 65–79 tidy the work in progress; at 64 or below check your calendar before adding a new promise.',
      luckyGuide: 'Use the lucky colour for a bookmark or a note colour to help sort what you jot down today.',
      notice: 'Today’s Gemini reading is a daily self-reflection note written from the date and the air element; it does not predict the future.',
      footerNote: 'The Gemini reading is entertainment that supports self-reflection. For health, money or legal matters, judge by real information and professional advice.',
    },
    cancer: {
      scoreGuide: 'At 80+ share feelings with someone close; at 65–79 keep your usual routine; at 64 or below postpone a big decision and make recovery time first.',
      luckyGuide: 'Match the lucky colour with something close to you, such as a single flower or a handkerchief.',
      notice: 'Today’s Cancer reading is entertainment drawn from the Moon and the water element; it does not predict or settle real events.',
      footerNote: 'The Cancer reading is entertainment for checking in with your mood. For health, money or legal decisions, put professional advice first.',
    },
    leo: {
      scoreGuide: 'At 80+ step forward to present or propose; at 65–79 polish the preparation; at 64 or below move the spotlight to tomorrow.',
      luckyGuide: 'Wear the lucky colour as one small accent, or add it to an item like a pocket mirror.',
      notice: 'Today’s Leo reading is entertainment and self-reflection written from the date, the fire element and the Sun; it does not predict what will happen.',
      footerNote: 'The Leo reading is reference text for entertainment and self-reflection. For important choices, rely on actual information and professional advice.',
    },
    virgo: {
      scoreGuide: 'At 80+ start the important analysis or clean-up; at 65–79 focus on finishing; at 64 or below set perfection aside and rest first.',
      luckyGuide: 'Choose the lucky colour for something you use daily, like a pen or a notebook.',
      notice: 'Today’s Virgo reading is an entertainment reference based on the date and the earth element; it does not forecast real outcomes.',
      footerNote: 'The Virgo reading is entertainment for reviewing the rhythm of your day. For health, money or legal questions, verify real sources and talk to a professional.',
    },
    libra: {
      scoreGuide: 'At 80+ try the negotiation or reconciliation; at 65–79 write your criteria down; at 64 or below talk a decision through with someone you trust instead of deciding alone.',
      luckyGuide: 'Pick the lucky colour for something that sets the mood, such as a flower or a handkerchief.',
      notice: 'Today’s Libra reading is a daily self-reflection note drawn from the air element and Venus; it does not predict the future.',
      footerNote: 'The Libra reading is entertainment for reflecting on relationships and balance. For important decisions, follow real information and professional advice.',
    },
    scorpio: {
      scoreGuide: 'At 80+ give time to work that needs focus; at 65–79 move ahead while checking; at 64 or below wait on conclusions when suspicion gets loud.',
      luckyGuide: 'Put the lucky colour on something you use alone, like a diary or an earphone case.',
      notice: 'Today’s Scorpio reading is entertainment written from the date and the water element; it does not settle events to come.',
      footerNote: 'The Scorpio reading is entertainment for looking inward. For health, money or legal issues, rely on real information and professional advice.',
    },
    sagittarius: {
      scoreGuide: 'At 80+ start a new lesson or trial; at 65–79 cut your promises to one; at 64 or below hold off on impulse spending and new commitments.',
      luckyGuide: 'Attach the lucky colour to something you carry out, like a book or sneakers.',
      notice: 'Today’s Sagittarius reading is entertainment and self-reflection drawn from the fire element and Jupiter; it does not predict real events.',
      footerNote: 'The Sagittarius reading is entertainment for reflecting on learning and choices. For big decisions, check real facts and advice from a professional.',
    },
    capricorn: {
      scoreGuide: 'At 80+ review an important decision or plan; at 65–79 break the task into smaller steps; at 64 or below share responsibility and rest first.',
      luckyGuide: 'Set the lucky colour on a work item, such as a notebook or a tumbler.',
      notice: 'Today’s Capricorn reading is a daily entertainment reference built from the date and the earth element; it does not predict what will happen.',
      footerNote: 'The Capricorn reading is entertainment for reviewing your plans. For health, money or legal decisions, rely on real information and professional advice.',
    },
    aquarius: {
      scoreGuide: 'At 80+ bring out the idea and share it; at 65–79 refine your explanation; at 64 or below check once more before deciding alone.',
      luckyGuide: 'Add the lucky colour to something used for thinking, like earphones or a book.',
      notice: 'Today’s Aquarius reading is entertainment and self-reflection written from the air element and Uranus; it does not settle the future.',
      footerNote: 'The Aquarius reading is entertainment for sorting your thoughts. Check real information and professional advice before important decisions.',
    },
    pisces: {
      scoreGuide: 'At 80+ spend time on creative or sensory work; at 65–79 focus on one task; at 64 or below set the boundary between others’ feelings and your work first.',
      luckyGuide: 'Choose the lucky colour for something that holds feeling, like a flower or a diary.',
      notice: 'Today’s Pisces reading is entertainment drawn from the water element and Neptune; it does not predict real events.',
      footerNote: 'The Pisces reading is entertainment for reflecting on feelings. For health, money or legal issues, put professional advice and real information first.',
    },
  },
  ja: {
    aries: {
      scoreGuide: '80以上なら保留していた連絡や提案を先に出す日、65〜79なら進んでいる仕事を仕上げる日、64以下なら決断を明日に延ばす日として読んでみてください。',
      luckyGuide: '今日のラッキーカラーを小物に一つ足すか、スニーカーのように体を動かすときに使う物から選んでみましょう。',
      notice: '牡羊座の今日の運勢は、日付と火の元素の象徴から書いた娯楽・自己省察用の文章で、実際の出来事を予測するものではありません。',
      footerNote: '牡羊座の運勢は娯楽と自己省察のための参考コンテンツです。健康・お金・法律のように大事な判断は、実際の情報と専門家の助言を基準にしてください。',
    },
    taurus: {
      scoreGuide: '80以上なら買いたいものをゆっくり選んでよく、65〜79なら計画どおりに使うことに集中し、64以下なら支出をもう一度確かめる日です。',
      luckyGuide: 'ラッキーカラーを茶碗やノートの表紙など、長く使う物に合わせると心地よく感じられます。',
      notice: '牡牛座の今日の運勢は、地の元素と金星の象徴をもとにした娯楽用の参考文です。未来の出来事を断定しません。',
      footerNote: '牡牛座の運勢は一日を振り返るための娯楽コンテンツです。お金や健康のように大事なことは、実際の資料と専門家の助言を確かめて決めてください。',
    },
    gemini: {
      scoreGuide: '80以上なら会話や提案を出しやすい日、65〜79なら進行中の仕事を整理する日、64以下なら新しい約束の前に予定を一度確認しましょう。',
      luckyGuide: 'ラッキーカラーをしおりやメモの色にすると、今日書き留める内容を整理しやすくなります。',
      notice: '双子座の今日の運勢は、日付と風の元素の象徴から毎日新しく書く娯楽・自己省察用の文章で、未来を予測しません。',
      footerNote: '双子座の運勢は自己省察を助ける娯楽コンテンツです。健康・お金・法律のことは、実際の情報と専門家の助言をもとに判断してください。',
    },
    cancer: {
      scoreGuide: '80以上なら近しい人に気持ちを伝えやすい日、65〜79ならいつもの習慣を守る日、64以下なら大きな決断を延ばして回復の時間を先に取りましょう。',
      luckyGuide: 'ラッキーカラーを花ひと枝やハンカチのように身近に置く物に合わせてみましょう。',
      notice: '蟹座の今日の運勢は、月と水の元素の象徴を参考に書いた娯楽用の文章です。実際の出来事を予測したり断定したりしません。',
      footerNote: '蟹座の運勢は気分を振り返るための参考娯楽コンテンツです。健康やお金、法律のように大事な決断は専門家の助言を優先してください。',
    },
    leo: {
      scoreGuide: '80以上なら発表や提案など人前に出る場に踏み出し、65〜79なら準備を整え、64以下なら注目される場は明日に回すとよいでしょう。',
      luckyGuide: 'ラッキーカラーを服のワンポイントや手鏡のような小物に一つ入れてみてください。',
      notice: '獅子座の今日の運勢は、日付と火の元素・太陽の象徴から書いた娯楽・自己省察用の文章で、未来を断定しません。',
      footerNote: '獅子座の運勢は娯楽と自己省察のための参考文です。大事な選択は実際の情報と専門家の助言を基準に判断してください。',
    },
    virgo: {
      scoreGuide: '80以上なら大事な分析や整理を始める日、65〜79なら仕上げに集中する日、64以下なら完璧をいったん置いて休むことを優先しましょう。',
      luckyGuide: 'ラッキーカラーをペンやノートなど毎日使う物に合わせると、机の上のリズムが整います。',
      notice: '乙女座の今日の運勢は、日付と地の元素の象徴をもとにした娯楽用の参考文です。実際の結果を予測しません。',
      footerNote: '乙女座の運勢は一日のリズムを点検する娯楽コンテンツです。健康・お金・法律の判断は、実際の資料と専門家の説明を確かめてください。',
    },
    libra: {
      scoreGuide: '80以上なら交渉や仲直りを試しやすい日、65〜79なら基準を書き留める日、64以下なら一人で決めず信頼できる人と相談しましょう。',
      luckyGuide: 'ラッキーカラーを花やハンカチのように雰囲気をつくる物に選んでみましょう。',
      notice: '天秤座の今日の運勢は、風の元素と金星の象徴を参考に毎日新しく書く娯楽・自己省察用の文章で、未来を予測しません。',
      footerNote: '天秤座の運勢は関係とバランスを振り返るための参考娯楽コンテンツです。大事な決断は実際の情報と専門家の助言に従ってください。',
    },
    scorpio: {
      scoreGuide: '80以上なら集中が必要な仕事に時間を割く日、65〜79なら確かめながら進める日、64以下なら疑いが先立つときは結論を急がないでください。',
      luckyGuide: 'ラッキーカラーを日記帳やイヤホンケースのように一人で使う物に取り入れてみてください。',
      notice: '蠍座の今日の運勢は、日付と水の元素の象徴から書いた娯楽用の文章です。起こることを断定しません。',
      footerNote: '蠍座の運勢は内面を見つめる娯楽・自己省察用コンテンツです。健康やお金、法律の問題は実際の情報と専門家の助言を基準に判断してください。',
    },
    sagittarius: {
      scoreGuide: '80以上なら新しい学びや試みを始めやすい日、65〜79なら約束を一つに絞る日、64以下なら衝動的な支出と新しい約束は控えましょう。',
      luckyGuide: 'ラッキーカラーを本やスニーカーなど持ち歩く物に合わせてみましょう。',
      notice: '射手座の今日の運勢は、火の元素と木星の象徴を参考に書いた娯楽・自己省察用の文章で、実際の未来を予測しません。',
      footerNote: '射手座の運勢は学びと選択を振り返るための参考娯楽コンテンツです。大事なことは実際の資料と専門家の助言を確かめて決めてください。',
    },
    capricorn: {
      scoreGuide: '80以上なら大事な決断や計画を見直しやすい日、65〜79ならやることを小さく分ける日、64以下なら責任を分けて休憩を先に取りましょう。',
      luckyGuide: 'ラッキーカラーをノートやタンブラーなど仕事の机に置く物に合わせてみてください。',
      notice: '山羊座の今日の運勢は、日付と地の元素の象徴をもとに毎日新しく書く娯楽用の参考文です。未来の出来事を予測しません。',
      footerNote: '山羊座の運勢は計画を点検する娯楽コンテンツです。健康・お金・法律のように大事な決断は、実際の情報と専門家の助言を基準にしましょう。',
    },
    aquarius: {
      scoreGuide: '80以上ならアイデアを人に話しやすい日、65〜79なら説明を整える日、64以下なら一人で決めずもう一度確かめましょう。',
      luckyGuide: 'ラッキーカラーをイヤホンや本など考えるときに使う物に足してみましょう。',
      notice: '水瓶座の今日の運勢は、風の元素と天王星の象徴から書いた娯楽・自己省察用の文章で、未来を断定しません。',
      footerNote: '水瓶座の運勢は考えを整理するための参考娯楽コンテンツです。大事な決断は実際の情報と専門家の助言を確かめて下してください。',
    },
    pisces: {
      scoreGuide: '80以上なら創作や鑑賞のように感受性を使う作業に向く日、65〜79なら一つの仕事に集中する日、64以下なら人の感情と自分の仕事の境界を先に引きましょう。',
      luckyGuide: 'ラッキーカラーを花や日記帳のように気持ちを預ける物に選んでみてください。',
      notice: '魚座の今日の運勢は、水の元素と海王星の象徴を参考に書いた娯楽用の文章です。実際の出来事を予測しません。',
      footerNote: '魚座の運勢は感情を振り返る娯楽・自己省察用コンテンツです。健康・お金・法律の問題は実際の情報と専門家の助言を優先してください。',
    },
  },
};

/** Korean-only practical-guide headings/intro for /blog/daily/[zodiac]. */
export const DAILY_PRACTICE_GUIDANCE_KO: Record<DailyZodiacSlug, { title: string; intro: string; faqTitle: string }> = {
  aries: {
    title: '양자리 오늘의 실전 가이드',
    intro: '양자리가 오늘 오전과 오후의 속도를 어떻게 나눌지, 어떤 말을 삼킬지 정리한 실전 가이드입니다. 점수는 방향을 가늠하는 참고 눈금으로만 보세요.',
    faqTitle: '양자리, 오늘 자주 묻는 질문',
  },
  taurus: {
    title: '황소자리 오늘의 실전 가이드',
    intro: '황소자리가 오늘 확인하고 결정하는 순서, 참는 타이밍을 놓치지 않는 법을 담았습니다. 숫자는 하루를 돌아보는 가벼운 지표로 쓰면 됩니다.',
    faqTitle: '황소자리, 오늘 자주 묻는 질문',
  },
  gemini: {
    title: '쌍둥이자리 오늘의 실전 가이드',
    intro: '쌍둥이자리가 오늘 정보를 고르고 말의 양을 조절하는 법을 시간대별로 정리했습니다. 점수는 읽는 순서를 정하는 실마리 정도로 여기세요.',
    faqTitle: '쌍둥이자리, 오늘 자주 묻는 질문',
  },
  cancer: {
    title: '게자리 오늘의 실전 가이드',
    intro: '게자리가 오늘 감정의 파도를 어떻게 쉬어 갈지, 가까운 사람과 어떻게 말할지 정리했습니다. 점수보다는 각 항목의 문장을 천천히 읽어 보세요.',
    faqTitle: '게자리, 오늘 자주 묻는 질문',
  },
  leo: {
    title: '사자자리 오늘의 실전 가이드',
    intro: '사자자리가 오늘 무대와 뒷정리를 어떻게 나눌지, 자존심이 앞서기 쉬운 순간을 정리했습니다. 점수는 하루의 분위기를 재는 참고 눈금입니다.',
    faqTitle: '사자자리, 오늘 자주 묻는 질문',
  },
  virgo: {
    title: '처녀자리 오늘의 실전 가이드',
    intro: '처녀자리가 오늘 정리하고 사람을 만나는 순서, 완벽주의를 내려놓는 법을 담았습니다. 점수는 계획을 세울 때 참고하는 가벼운 기준입니다.',
    faqTitle: '처녀자리, 오늘 자주 묻는 질문',
  },
  libra: {
    title: '천칭자리 오늘의 실전 가이드',
    intro: '천칭자리가 오늘 결정하고 조율하는 순서, 모두에게 맞추지 않는 법을 정리했습니다. 점수는 선택의 무게를 재는 참고값으로 읽어 보세요.',
    faqTitle: '천칭자리, 오늘 자주 묻는 질문',
  },
  scorpio: {
    title: '전갈자리 오늘의 실전 가이드',
    intro: '전갈자리가 오늘 관찰하고 한마디를 건네는 타이밍, 집착을 내려놓는 법을 담았습니다. 숫자는 하루의 흐름을 돌아보는 지표로만 쓰세요.',
    faqTitle: '전갈자리, 오늘 자주 묻는 질문',
  },
  sagittarius: {
    title: '사수자리 오늘의 실전 가이드',
    intro: '사수자리가 오늘 몸을 움직이고 실행하고 기록하는 순서, 말이 앞서지 않는 법을 정리했습니다. 점수는 배움과 실행의 균형을 보는 참고 눈금입니다.',
    faqTitle: '사수자리, 오늘 자주 묻는 질문',
  },
  capricorn: {
    title: '염소자리 오늘의 실전 가이드',
    intro: '염소자리가 오늘 중요한 일과 사람을 만나는 순서, 책임을 나누는 법을 담았습니다. 점수는 목표까지의 속도를 가늠하는 참고 지표입니다.',
    faqTitle: '염소자리, 오늘 자주 묻는 질문',
  },
  aquarius: {
    title: '물병자리 오늘의 실전 가이드',
    intro: '물병자리가 오늘 아이디어를 꺼내고 설명하는 순서, 혼자 결정하지 않는 법을 정리했습니다. 점수는 생각을 정리하는 참고 눈금으로 보세요.',
    faqTitle: '물병자리, 오늘 자주 묻는 질문',
  },
  pisces: {
    title: '물고기자리 오늘의 실전 가이드',
    intro: '물고기자리가 오늘 천천히 시작하고 하나만 고르는 법, 감정을 지키는 경계를 담았습니다. 점수는 마음의 흐름을 재는 가벼운 지표로 쓰세요.',
    faqTitle: '물고기자리, 오늘 자주 묻는 질문',
  },
};
