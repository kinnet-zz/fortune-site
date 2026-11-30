import type { BlogArticleContent } from './types';

export const sajuTermsGuide: BlogArticleContent = {
  related: ['chinese-vs-western-zodiac', 'chinese-zodiac-compatibility'],
  ko: {
    intro:
      '사주 상담을 받고 나면 "식신이 좋다", "올해 대운이 들어온다" 같은 말이 남습니다. 무슨 뜻인지 몰라도 분위기로 넘기게 되는 용어들을 한 번에 정리했습니다. 상담 전에 읽어 두면 질문이 달라집니다.',
    cta: '내 띠와 오늘의 흐름 보기',
    sections: [
      {
        heading: '사주팔자는 여덟 글자다',
        blocks: [
          {
            t: 'p',
            text: '사주(四柱)는 태어난 연·월·일·시를 각각 한 기둥으로 본다는 뜻이고, 팔자(八字)는 기둥마다 두 글자씩 붙어 모두 여덟 글자가 된다는 뜻입니다. 그래서 "사주팔자"는 같은 말을 두 번 이어 붙인 표현입니다. 네 기둥은 각각 년주, 월주, 일주, 시주라고 부릅니다.',
          },
          {
            t: 'p',
            text: '여기서 가장 중요한 글자는 일주(日柱)의 위쪽 글자인 일간(日干)입니다. 사주 해석의 대부분은 이 일간을 기준으로 다른 글자와의 관계를 따지는 방식으로 이루어집니다. 상담에서 "당신은 무슨 일간입니까"라고 묻는 이유가 여기에 있습니다.',
          },
          {
            t: 'note',
            text: '사주에서 한 해의 경계는 양력 1월 1일이 아니라 입춘(2월 4일경)입니다. 그래서 1~2월 출생자는 달력상 띠와 사주상 띠가 다를 수 있습니다.',
          },
        ],
      },
      {
        heading: '천간 열 개, 지지 열두 개',
        blocks: [
          {
            t: 'p',
            text: '천간(天干)은 갑·을·병·정·무·기·경·신·임·계 열 개이고, 지지(地支)는 자·축·인·묘·진·사·오·미·신·유·술·해 열두 개입니다. 천간은 오행으로 나뉘어 갑·을은 나무, 병·정은 불, 무·기는 흙, 경·신은 쇠, 임·계는 물이 됩니다. 지지는 열두 띠와 대응하고 각각 계절과 시간대를 담당합니다.',
          },
          {
            t: 'p',
            text: '천간과 지지를 하나씩 짝지으면 60가지가 나오고 이것이 60갑자입니다. 우리가 아는 "병오년", "계묘년" 같은 이름이 바로 이 조합입니다. 같은 띠가 12년마다 돌아오지만, 천간까지 같아지는 것은 60년 후입니다.',
          },
        ],
      },
      {
        heading: '십신 — 관계를 열 가지 이름으로 부르는 법',
        blocks: [
          {
            t: 'p',
            text: '십신(十神)은 일간과 다른 글자의 오행·음양 관계를 열 가지로 나눈 이름입니다. 어려운 한자어지만 구조는 단순합니다. 나와 같은 오행인지, 내가 생하는 오행인지, 내가 극하는 오행인지, 나를 생하는 오행인지, 나를 극하는 오행인지 — 다섯 가지 관계에 음양이 같은지 다른지를 곱한 것이 열 가지입니다.',
          },
          {
            t: 'table',
            head: ['십신', '관계', '흔히 하는 해석'],
            rows: [
              ['비견', '나와 같은 오행 · 같은 음양', '자아, 동료, 경쟁'],
              ['겁재', '나와 같은 오행 · 다른 음양', '경쟁, 재물의 분산'],
              ['식신', '내가 생하는 오행 · 같은 음양', '표현, 재능, 먹을 복'],
              ['상관', '내가 생하는 오행 · 다른 음양', '비판, 창의, 규칙과의 충돌'],
              ['편재', '내가 극하는 오행 · 같은 음양', '큰 재물, 활동적 수입'],
              ['정재', '내가 극하는 오행 · 다른 음양', '안정적 재물, 관리'],
              ['편관', '나를 극하는 오행 · 같은 음양', '압박, 결단, 조직'],
              ['정관', '나를 극하는 오행 · 다른 음양', '책임, 직위, 규범'],
              ['편인', '나를 생하는 오행 · 같은 음양', '직관, 특수한 배움'],
              ['정인', '나를 생하는 오행 · 다른 음양', '학문, 보호, 인정'],
            ],
          },
          {
            t: 'p',
            text: '상담에서 "식신이 좋다"는 말은 재능과 표현이 잘 살아나는 구조라는 뜻이고, "정관이 약하다"는 것은 조직이나 규범 안에서 힘을 쓰기 어려운 구조라는 정도로 이해하면 됩니다. 십신이 많고 적음보다, 어느 자리에 있고 서로 어떻게 관계 맺는지가 해석의 핵심입니다.',
          },
        ],
      },
      {
        heading: '용신, 희신, 기신 — 사주가 필요로 하는 것',
        blocks: [
          {
            t: 'p',
            text: '사주에서 오행이 한쪽으로 치우쳐 있으면 균형을 잡아 주는 오행이 필요해집니다. 이때 가장 필요한 오행을 용신(用神), 용신을 도와주는 오행을 희신(喜神), 반대로 해를 끼치는 오행을 기신(忌神)이라고 부릅니다. 상담에서 "당신은 물이 용신"이라거나 "불이 기신"이라는 말을 듣는다면, 좋아하는 색과 방향, 직업군을 이야기하는 근거로 쓰인 것입니다.',
          },
          {
            t: 'p',
            text: '이 개념은 해석하는 사람에 따라 결과가 크게 갈립니다. 같은 사주로 용신을 다르게 잡는 경우가 실제로 흔하기 때문에, 상담자마다 조언이 다르다면 이 지점에서 차이가 났을 가능성이 큽니다.',
          },
        ],
      },
      {
        heading: '대운과 세운 — 시간의 흐름',
        blocks: [
          {
            t: 'p',
            text: '대운(大運)은 약 10년 단위로 바뀌는 큰 흐름이고, 세운(歲運)은 해마다 바뀌는 흐름입니다. 일진(日辰)은 하루 단위로 보는 기운입니다. "올해 대운이 들어온다"는 말은 10년짜리 흐름이 새로 시작된다는 뜻이며, 이 시기에는 이사·이직·결혼처럼 삶의 구조가 바뀌는 일이 겹친다고 해석합니다.',
          },
          {
            t: 'p',
            text: '대운이 시작되는 나이는 태어난 날부터 다음 절기까지의 날짜를 계산해 정합니다. 그래서 사람마다 대운이 바뀌는 나이가 다르고, 같은 해에 태어났어도 흐름의 시점이 어긋납니다.',
          },
        ],
      },
      {
        heading: '그 밖에 자주 듣는 말들',
        blocks: [
          {
            t: 'ul',
            items: [
              '**격국** — 사주의 전체 구조를 한 단어로 부르는 이름입니다. 정관격, 편재격처럼 십신의 배치로 정합니다.',
              '**12운성** — 장생·목욕·관대·임관·제왕·쇠·병·사·묘·절·태·양 열둘로, 특정 글자의 힘의 세기를 단계로 표현합니다.',
              '**신살** — 도화살(인연과 매력), 역마살(이동과 변화), 화개살(고독과 예술성), 백호살, 천을귀인처럼 특정 글자 조합에 붙는 이름입니다.',
              '**공망** — 글자의 힘이 비어 있는 자리로, 그 자리의 기운이 잘 드러나지 않는다고 봅니다.',
              '**택일** — 결혼·이사·개업 날짜를 사주에 맞춰 고르는 일입니다.',
            ],
          },
        ],
      },
      {
        heading: '상담 전에 알아 두면 좋은 태도',
        blocks: [
          {
            t: 'p',
            text: '명리학은 오랜 관찰과 상징 체계이지만, 미래를 확정하는 과학은 아닙니다. 같은 사주라도 자라난 환경과 선택에 따라 삶이 달라지고, 실제로 같은 날 같은 시에 태어난 사람들이 전혀 다른 삶을 사는 예는 얼마든지 찾을 수 있습니다.',
          },
          {
            t: 'p',
            text: '그래서 사주는 결정을 대신해 주는 도구보다, 결정을 검토하는 질문지로 쓰는 편이 좋습니다. "언제 이직하면 좋을까"보다 "지금 내가 준비가 되었는지 무엇을 확인해야 할까"를 묻는 쪽이 훨씬 쓸모 있는 답을 얻습니다. 큰 불안을 키우는 상담이나 추가 결제를 유도하는 흐름은 근거를 확인하고 멈추는 것이 안전합니다.',
          },
        ],
      },
    ],
  },
  en: {
    intro:
      'After a saju consultation you are left with phrases like "your sipsin is strong" or "a new daeun begins this year". Here is what the vocabulary means, so you can ask better questions next time.',
    cta: "See your animal sign and today's reading",
    sections: [
      {
        heading: 'Four pillars, eight characters',
        blocks: [
          {
            t: 'p',
            text: 'Saju means four pillars — the year, month, day and hour of birth. Each pillar carries two characters, so the full chart has eight. The most important character is the day stem, and most interpretation compares the other characters against it.',
          },
          {
            t: 'note',
            text: 'The saju year begins at the solar term around February 4, not on January 1.',
          },
        ],
      },
      {
        heading: 'Ten stems and twelve branches',
        blocks: [
          {
            t: 'p',
            text: 'The ten heavenly stems map onto the five elements in pairs, and the twelve earthly branches map onto the twelve animals, seasons and hours. Pairing one stem with one branch gives sixty combinations, which is why a year name like "byeong-o" repeats only every sixty years.',
          },
        ],
      },
      {
        heading: 'Sipsin: ten names for relationships',
        blocks: [
          {
            t: 'p',
            text: 'Sipsin classifies the relation between the day stem and every other character: the same element, the element it produces, the element it controls, the element that produces it, and the element that controls it — each in a matching or opposing polarity.',
          },
          {
            t: 'table',
            head: ['Term', 'Relation', 'Common reading'],
            rows: [
              ['Bigyeon', 'Same element, same polarity', 'Self, peers, rivalry'],
              ['Geopjae', 'Same element, opposite polarity', 'Competition, split resources'],
              ['Siksin', 'Produced element, same polarity', 'Expression, talent, appetite'],
              ['Sangwan', 'Produced element, opposite polarity', 'Critique, creativity, friction with rules'],
              ['Pyeonjae', 'Controlled element, same polarity', 'Large or active income'],
              ['Jeongjae', 'Controlled element, opposite polarity', 'Steady income, management'],
              ['Pyeongwan', 'Controlling element, same polarity', 'Pressure, decisiveness'],
              ['Jeonggwan', 'Controlling element, opposite polarity', 'Duty, position, norms'],
              ['Pyeonin', 'Producing element, same polarity', 'Intuition, unusual study'],
              ['Jeongin', 'Producing element, opposite polarity', 'Learning, protection, recognition'],
            ],
          },
        ],
      },
      {
        heading: 'Yongsin and gisin: what the chart needs',
        blocks: [
          {
            t: 'p',
            text: 'When one element dominates, a balancing element is needed. The most needed one is the yongsin, its helper is the huisin, and the harmful one is the gisin. Advice about colours, directions and work types usually comes from this analysis — and different readers often choose different yongsin for the same chart.',
          },
        ],
      },
      {
        heading: 'Daeun and seun: the flow of time',
        blocks: [
          {
            t: 'p',
            text: 'Daeun is a ten-year cycle, seun is a single year, and iljin is a day. The age at which a daeun starts depends on the distance from the birth date to the next solar term, so two people born in the same year can still change cycles at different ages.',
          },
        ],
      },
      {
        heading: 'Other words you will hear',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Gyeokguk** — a name for the overall structure of the chart.',
              '**Twelve stages** — a scale from birth to decline describing the strength of a character.',
              '**Sinsal** — named markers such as dohwasal for attraction, yeokmasal for movement, hwagyesal for solitude and art.',
              '**Gongmang** — an empty position where a character\'s energy does not show.',
              '**Taegil** — choosing dates for weddings, moves or openings.',
            ],
          },
        ],
      },
      {
        heading: 'How to use a reading well',
        blocks: [
          {
            t: 'p',
            text: 'The system is old and internally consistent, but it does not settle the future. People born at the same moment lead very different lives. Treat a reading as a checklist for a decision rather than the decision itself, and walk away from any consultation that grows fear in order to sell another session.',
          },
        ],
      },
    ],
  },
  ja: {
    intro:
      '四柱推命の鑑定のあとには「食神が良い」「今年は大運が入る」といった言葉が残ります。意味が分からないまま流してしまいがちな用語をまとめました。',
    cta: '自分の干支と今日の運勢を見る',
    sections: [
      {
        heading: '四柱八文字',
        blocks: [
          {
            t: 'p',
            text: '四柱は生まれた年・月・日・時を四本の柱として見るという意味で、八字は柱ごとに二文字ずつで合計八文字になることを指します。最も重要なのは日の柱の上の文字である日干で、他の文字との関係から解釈が組み立てられます。',
          },
          {
            t: 'note',
            text: '四柱推命の一年は1月1日ではなく、2月4日ごろの立春から始まります。',
          },
        ],
      },
      {
        heading: '十干と十二支',
        blocks: [
          {
            t: 'p',
            text: '十干は五行に二つずつ対応し、十二支は十二の動物と季節・時間に対応します。干と支を一対ずつ組み合わせると六十通りになり、同じ干支の年は六十年後に再び巡ります。',
          },
        ],
      },
      {
        heading: '十神 — 関係を十の名前に分ける',
        blocks: [
          {
            t: 'p',
            text: '十神は日干と他の文字の五行・陰陽の関係を十に分類した名前です。同じ五行か、自分が生む五行か、自分が克する五行か、自分を生む五行か、自分を克する五行か。五行の関係に陰陽の一致・不一致を掛けると十になります。',
          },
          {
            t: 'table',
            head: ['十神', '関係', 'よく言われる解釈'],
            rows: [
              ['比肩', '同じ五行・同じ陰陽', '自我、仲間、競争'],
              ['劫財', '同じ五行・違う陰陽', '競争、財の分散'],
              ['食神', '自分が生む五行・同じ陰陽', '表現、才能、食の縁'],
              ['傷官', '自分が生む五行・違う陰陽', '批判、創造、規則との衝突'],
              ['偏財', '自分が克する五行・同じ陰陽', '大きな財、活動的な収入'],
              ['正財', '自分が克する五行・違う陰陽', '安定した財、管理'],
              ['偏官', '自分を克する五行・同じ陰陽', '圧力、決断、組織'],
              ['正官', '自分を克する五行・違う陰陽', '責任、地位、規範'],
              ['偏印', '自分を生む五行・同じ陰陽', '直感、特殊な学び'],
              ['正印', '自分を生む五行・違う陰陽', '学問、保護、人望'],
            ],
          },
        ],
      },
      {
        heading: '用神と忌神',
        blocks: [
          {
            t: 'p',
            text: '五行の偏りを整えるために必要な五行を用神、それを助けるものを喜神、害するものを忌神と呼びます。色や方角、職業の助言はここから出てきますが、同じ命式でも鑑定者によって用神の取り方が変わることがあります。',
          },
        ],
      },
      {
        heading: '大運と歳運',
        blocks: [
          {
            t: 'p',
            text: '大運は約十年単位の大きな流れ、歳運は一年ごとの流れ、日辰は一日の気です。大運が始まる年齢は生まれた日から次の節気までの日数で決まるため、同じ年に生まれても切り替わりの時期は異なります。',
          },
        ],
      },
      {
        heading: 'ほかによく聞く言葉',
        blocks: [
          {
            t: 'ul',
            items: [
              '**格局** — 命式全体の構造を一語で表した名前。',
              '**十二運星** — 長生から養までの十二段階で、ある文字の力の強さを表します。',
              '**神煞** — 桃花殺（縁と魅力）、驛馬殺（移動）、華蓋殺（孤独と芸術）などの名称。',
              '**空亡** — 文字の力が空いている位置。',
              '**擇日** — 結婚や引っ越しの日を命式に合わせて選ぶこと。',
            ],
          },
        ],
      },
      {
        heading: '鑑定を上手に使うために',
        blocks: [
          {
            t: 'p',
            text: '命理学は長い観察の体系ですが、未来を確定する科学ではありません。同じ時刻に生まれた人がまったく違う人生を送る例はいくらでもあります。決断そのものではなく決断を点検する質問集として使い、不安をあおって追加の鑑定を勧める流れには乗らないほうが安全です。',
          },
        ],
      },
    ],
  },
};
