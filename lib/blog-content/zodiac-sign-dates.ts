import type { BlogArticleContent } from './types';

export const zodiacSignDates: BlogArticleContent = {
  related: ['what-is-astrology', 'moon-sign-guide'],
  ko: {
    intro:
      '생일이 3월 21일이나 2월 19일 같은 경계일에 걸쳐 있으면 내 별자리가 무엇인지 헷갈립니다. 12별자리 날짜를 정리하고, 경계일 출생자를 어떻게 처리하는지, 왜 날짜가 매년 조금씩 달라지는지까지 짚었습니다.',
    cta: '내 별자리로 오늘의 운세 보기',
    sections: [
      {
        heading: '12별자리 날짜 표',
        blocks: [
          {
            t: 'p',
            text: '보통 쓰는 날짜는 서양 점성술의 열대 황도 기준입니다. 춘분점부터 30도씩 나눈 것이라 양력 날짜와 거의 고정되어 있습니다. 아래 표가 가장 널리 쓰이는 구분입니다.',
          },
          {
            t: 'table',
            head: ['별자리', '기간', '원소', '지배 행성'],
            rows: [
              ['♈ 양자리', '3월 21일 ~ 4월 19일', '불', '화성'],
              ['♉ 황소자리', '4월 20일 ~ 5월 20일', '땅', '금성'],
              ['♊ 쌍둥이자리', '5월 21일 ~ 6월 21일', '공기', '수성'],
              ['♋ 게자리', '6월 22일 ~ 7월 22일', '물', '달'],
              ['♌ 사자자리', '7월 23일 ~ 8월 22일', '불', '태양'],
              ['♍ 처녀자리', '8월 23일 ~ 9월 22일', '땅', '수성'],
              ['♎ 천칭자리', '9월 23일 ~ 10월 23일', '공기', '금성'],
              ['♏ 전갈자리', '10월 24일 ~ 11월 22일', '물', '화성(명왕성)'],
              ['♐ 사수자리', '11월 23일 ~ 12월 21일', '불', '목성'],
              ['♑ 염소자리', '12월 22일 ~ 1월 19일', '땅', '토성'],
              ['♒ 물병자리', '1월 20일 ~ 2월 18일', '공기', '토성(천왕성)'],
              ['♓ 물고기자리', '2월 19일 ~ 3월 20일', '물', '목성(해왕성)'],
            ],
          },
          {
            t: 'note',
            text: '괄호 안 행성은 현대 점성술에서 함께 쓰는 외행성입니다. 사이트에 따라 전갈과 물병의 지배 행성이 다르게 표기될 수 있습니다.',
          },
        ],
      },
      {
        heading: '경계일에 태어났다면',
        blocks: [
          {
            t: 'p',
            text: '3월 20일과 21일, 4월 19일과 20일처럼 날짜가 바뀌는 지점을 커스프(cusp)라고 부릅니다. 이 날에 태어난 사람은 태어난 해와 시간에 따라 별자리가 달라질 수 있습니다. 태양이 별자리 경계를 넘는 시각이 해마다 1년에 몇 시간씩 움직이기 때문입니다.',
          },
          {
            t: 'p',
            text: '정확히 알고 싶다면 출생 연도와 태어난 시각, 출생지가 필요합니다. 같은 3월 21일이라도 새벽에 태어났는지 밤에 태어났는지에 따라 앞 별자리로 계산되는 경우가 있습니다. 대부분의 무료 운세는 날짜만으로 계산하기 때문에 경계일에는 두 별자리의 설명이 모두 맞게 느껴지는 일이 생깁니다.',
          },
          {
            t: 'p',
            text: '실용적인 방법은 두 별자리를 모두 읽어 보는 것입니다. 두 설명 중 어느 쪽이 더 자신과 맞는지 비교하는 과정 자체가 자기 이해에 도움이 되고, 실제로 경계일 출생자 상당수가 두 성향을 함께 보인다고 이야기합니다.',
          },
        ],
      },
      {
        heading: '날짜가 매년 같지는 않다',
        blocks: [
          {
            t: 'p',
            text: '윤년이 끼면 태양이 황도 위 특정 지점을 지나는 시각이 하루 안에서 몇 시간씩 밀립니다. 그래서 해에 따라 4월 19일 밤 출생자가 황소자리로 넘어가는 경우처럼, 하루 경계가 달라지기도 합니다. 대부분의 표는 가장 흔한 날짜로 맞춰 두고, 경계일만 정밀 계산하는 방식을 씁니다.',
          },
          {
            t: 'p',
            text: '인도·중국 등에서 쓰는 항성 황도(사이더리얼) 기준으로 보면 태양 별자리가 서양 점성술보다 약 24도 뒤로 밀려 있어, 같은 생일에도 별자리가 한 칸 정도 다르게 나옵니다. 두 체계가 다른 이유는 별자리의 시작점을 춘분점에 두느냐, 실제 별자리 위치에 두느냐의 차이입니다.',
          },
        ],
      },
      {
        heading: '특별한 날짜의 별자리',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: '2월 29일 출생', text: '대부분의 해에 물고기자리로 계산됩니다. 경계일은 아니지만 4년에 한 번만 생일을 맞는 특성상 사수자리나 물병자리로 잘못 아는 경우가 있습니다.', tone: 'neutral' },
              { title: '1월 1일 출생', text: '염소자리입니다. 새해 첫날이라 물병자리로 기억하는 사람이 많지만, 물병자리는 1월 20일부터입니다.', tone: 'neutral' },
              { title: '12월 25일 출생', text: '염소자리입니다. 크리스마스라 사수자리로 오해받기 쉽지만 사수자리는 12월 21일에 끝납니다.', tone: 'neutral' },
              { title: '3월 20일 · 9월 22일', text: '해에 따라 물고기자리와 양자리, 처녀자리와 천칭자리 사이에서 갈리는 대표적인 경계일입니다.', tone: 'caution' },
            ],
          },
        ],
      },
      {
        heading: '날짜와 관련해 자주 생기는 오해',
        blocks: [
          {
            t: 'p',
            text: '별자리 날짜는 달력의 절기와 비슷하게 생겨서 절기 날짜와 혼동되기 쉽습니다. 실제로는 절기와 다른 기준으로 나뉘고, 12개의 시작일이 모두 21~23일 사이에 몰려 있는 것도 우연이 아니라서 날짜만 외우면 헷갈리기 쉽습니다.',
          },
          {
            t: 'ul',
            items: [
              '**절기와 별자리는 같은 것이 아닙니다.** 절기는 태양의 황경을 15도씩 나눈 24개 지점이고, 별자리는 30도씩 나눈 12개 구간입니다. 시작점만 같을 뿐 구간 수가 다릅니다.',
              '**별자리가 바뀌는 날은 매년 21~23일에 몰려 있습니다.** 황도를 30도씩 나누면 한 구간이 약 30.4일이라, 경계일이 매달 하순으로 밀립니다.',
              '**음력 생일로 별자리를 찾으면 안 됩니다.** 별자리는 양력 날짜 기준입니다. 음력 8월 15일생처럼 음력으로만 기억한다면 양력 날짜를 먼저 확인해야 합니다.',
              '**출생 시간을 모르면 경계일 해석은 참고용입니다.** 시간 없이 날짜만으로 계산한 결과는 하루 정도 오차가 날 수 있습니다.',
            ],
          },
          {
            t: 'p',
            text: '이 오해들은 상담이나 운세 앱에서 별자리를 잘못 입력하는 원인이 되기도 합니다. 태어난 날이 경계일이라면 두 별자리의 설명을 모두 읽어 보고, 자신에게 더 가깝게 느껴지는 쪽을 골라 쓰는 방식이 가장 현실적입니다. 정확한 계산이 필요할 때는 출생 연도·시각·출생지를 함께 넣어 확인하는 것이 안전합니다.',
          },
        ],
      },
      {
        heading: '내 별자리를 확인하는 순서',
        blocks: [
          {
            t: 'ol',
            items: [
              '생일을 양력으로 확인합니다. 음력 생일만 알고 있다면 양력으로 변환합니다.',
              '위 표에서 생일이 들어가는 기간을 찾습니다.',
              '경계일(표의 시작일과 끝일)에 걸쳐 있다면 태어난 시각을 확인합니다.',
              '달 별자리와 상승 별자리도 궁금하다면 출생 시간과 출생지를 준비합니다.',
              '태양 별자리 하나보다 세 가지를 함께 보는 편이 훨씬 구체적인 해석을 줍니다.',
            ],
          },
        ],
      },
    ],
  },
  en: {
    intro:
      'If your birthday falls on a cusp such as March 21 or February 19, the answer depends on the year and the hour you were born. Here are the twelve sign dates, how cusp births are handled, and why the boundary shifts.',
    cta: "Read today's horoscope for your sign",
    sections: [
      {
        heading: 'Dates for the twelve signs',
        blocks: [
          {
            t: 'p',
            text: 'The dates below follow the tropical zodiac used in western astrology, which divides the ecliptic in thirty-degree sections from the spring equinox. They are therefore nearly fixed against the calendar.',
          },
          {
            t: 'table',
            head: ['Sign', 'Dates', 'Element', 'Ruler'],
            rows: [
              ['Aries', 'March 21 – April 19', 'Fire', 'Mars'],
              ['Taurus', 'April 20 – May 20', 'Earth', 'Venus'],
              ['Gemini', 'May 21 – June 21', 'Air', 'Mercury'],
              ['Cancer', 'June 22 – July 22', 'Water', 'Moon'],
              ['Leo', 'July 23 – August 22', 'Fire', 'Sun'],
              ['Virgo', 'August 23 – September 22', 'Earth', 'Mercury'],
              ['Libra', 'September 23 – October 23', 'Air', 'Venus'],
              ['Scorpio', 'October 24 – November 22', 'Water', 'Mars (Pluto)'],
              ['Sagittarius', 'November 23 – December 21', 'Fire', 'Jupiter'],
              ['Capricorn', 'December 22 – January 19', 'Earth', 'Saturn'],
              ['Aquarius', 'January 20 – February 18', 'Air', 'Saturn (Uranus)'],
              ['Pisces', 'February 19 – March 20', 'Water', 'Jupiter (Neptune)'],
            ],
          },
        ],
      },
      {
        heading: 'Born on a cusp',
        blocks: [
          {
            t: 'p',
            text: 'The day the sun crosses from one sign to the next is called a cusp. Because that crossing moves by a few hours each year with leap years, someone born on a cusp date may belong to either sign depending on the year, the hour and the place of birth.',
          },
          {
            t: 'p',
            text: 'Most free horoscopes use the date alone, which is why people born on cusps often find both descriptions convincing. Reading both signs and comparing them is the practical approach.',
          },
        ],
      },
      {
        heading: 'Why the dates move',
        blocks: [
          {
            t: 'p',
            text: 'Leap years shift the moment the sun reaches a given degree by several hours, so the calendar date of a boundary can change. Sidereal systems used in India and China place the start of the signs against the actual constellations, roughly 24 degrees back, which is why the same birthday can produce a different sign there.',
          },
        ],
      },
      {
        heading: 'Special cases',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: 'Born February 29', text: 'Pisces in most years. It is not a cusp, but the rare birthday leads many people to misremember their sign.', tone: 'neutral' },
              { title: 'Born January 1', text: 'Capricorn. Aquarius does not begin until January 20.', tone: 'neutral' },
              { title: 'Born December 25', text: 'Capricorn, not Sagittarius, which ends on December 21.', tone: 'neutral' },
              { title: 'March 20 and September 22', text: 'The most common cusp days, where the year decides between Pisces and Aries or Virgo and Libra.', tone: 'caution' },
            ],
          },
        ],
      },
    ],
  },
  ja: {
    intro:
      '3月21日や2月19日のような境目の日に生まれると、自分の星座がどちらか迷います。12星座の日付、境目の日の扱い、日付が年によって動く理由をまとめました。',
    cta: '自分の星座で今日の運勢を見る',
    sections: [
      {
        heading: '12星座の日付',
        blocks: [
          {
            t: 'p',
            text: '一般的な日付は西洋占星術のトロピカル方式で、春分点から黄道を30度ずつ区切ったものです。そのため暦の日付とはほぼ固定されています。',
          },
          {
            t: 'table',
            head: ['星座', '期間', '元素', '守護星'],
            rows: [
              ['牡羊座', '3月21日〜4月19日', '火', '火星'],
              ['牡牛座', '4月20日〜5月20日', '地', '金星'],
              ['双子座', '5月21日〜6月21日', '風', '水星'],
              ['蟹座', '6月22日〜7月22日', '水', '月'],
              ['獅子座', '7月23日〜8月22日', '火', '太陽'],
              ['乙女座', '8月23日〜9月22日', '地', '水星'],
              ['天秤座', '9月23日〜10月23日', '風', '金星'],
              ['蠍座', '10月24日〜11月22日', '水', '火星（冥王星）'],
              ['射手座', '11月23日〜12月21日', '火', '木星'],
              ['山羊座', '12月22日〜1月19日', '地', '土星'],
              ['水瓶座', '1月20日〜2月18日', '風', '土星（天王星）'],
              ['魚座', '2月19日〜3月20日', '水', '木星（海王星）'],
            ],
          },
        ],
      },
      {
        heading: '境目の日に生まれたら',
        blocks: [
          {
            t: 'p',
            text: '太陽がある星座から次の星座へ移る日をカスプと呼びます。境界を越える時刻は年によって数時間動くため、生まれた年・時刻・場所によって星座が変わることがあります。',
          },
          {
            t: 'p',
            text: '無料の運勢は日付だけで計算することが多いため、境目の日生まれの人は両方の説明が当てはまるように感じます。二つを読んで比べるのが実用的です。',
          },
        ],
      },
      {
        heading: '日付が動く理由',
        blocks: [
          {
            t: 'p',
            text: '閏年が入ると太陽が特定の度数に届く時刻が数時間ずれ、境界の暦日が変わることがあります。インドや中国で使われる恒星黄道では実際の星座の位置を基準にするため、同じ誕生日でも星座が一つずれる場合があります。',
          },
        ],
      },
      {
        heading: '紛らわしい日付',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: '2月29日生まれ', text: '多くの年で魚座です。境目ではありませんが、四年に一度の誕生日のため勘違いされやすい日です。', tone: 'neutral' },
              { title: '1月1日生まれ', text: '山羊座です。水瓶座は1月20日からです。', tone: 'neutral' },
              { title: '12月25日生まれ', text: '山羊座です。射手座は12月21日に終わります。', tone: 'neutral' },
              { title: '3月20日・9月22日', text: '年によって星座が分かれる代表的なカスプです。', tone: 'caution' },
            ],
          },
        ],
      },
    ],
  },
};
