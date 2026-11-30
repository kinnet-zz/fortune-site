import type { BlogArticleContent } from './types';

export const myChineseZodiacSign: BlogArticleContent = {
  related: ['chinese-zodiac-2026', 'lunar-calendar-rule'],
  ko: {
    intro:
      '1월이나 2월에 태어난 사람이 가족과 다른 띠를 말하는 일은 생각보다 흔합니다. 띠가 바뀌는 기준이 양력 1월 1일이 아니기 때문입니다. 설날과 입춘, 두 기준의 차이와 12띠 연도 표를 정리했습니다.',
    cta: '내 띠와 오늘의 운세 함께 보기',
    sections: [
      {
        heading: '띠는 무엇으로 정해지나',
        blocks: [
          {
            t: 'p',
            text: '띠는 태어난 해를 열두 개의 지지(地支)에 하나씩 배당한 것입니다. 자(子)는 쥐, 축(丑)은 소, 인(寅)은 호랑이, 묘(卯)는 토끼, 진(辰)은 용, 사(巳)는 뱀, 오(午)는 말, 미(未)는 양, 신(申)은 원숭이, 유(酉)는 닭, 술(戌)은 개, 해(亥)는 돼지입니다. 12년마다 같은 띠가 돌아오고, 여기에 열 개의 천간(갑·을·병·정·무·기·경·신·임·계)이 붙어 60년을 한 바퀴로 도는 60갑자가 만들어집니다. 그래서 같은 쥐띠라도 1984년은 갑자년, 1996년은 병자년, 2008년은 무자년처럼 천간이 다릅니다.',
          },
          {
            t: 'p',
            text: '흔히 "내 띠"라고 할 때는 지지 하나만 보지만, 사주에서는 천간까지 함께 봅니다. 예를 들어 2020년은 경자년으로 천간 경(庚)이 금(金)에 해당해 흰쥐의 해라고 부릅니다. 띠를 이야기할 때 사람마다 조금씩 다르게 말하는 이유 중 하나입니다.',
          },
        ],
      },
      {
        heading: '설날 기준과 입춘 기준, 왜 다를까',
        blocks: [
          {
            t: 'p',
            text: '가장 널리 쓰이는 기준은 음력 설날입니다. 음력 정월 초하루에 해가 바뀌므로, 양력으로 1월이나 2월에 태어난 사람은 양력 연도와 띠가 어긋날 수 있습니다. 2020년을 예로 들면 설날은 1월 25일이었습니다. 따라서 2020년 1월 20일에 태어난 아이는 양력으로는 2020년생이지만 띠는 2019년 돼지띠입니다.',
          },
          {
            t: 'p',
            text: '사주와 명리에서는 설날이 아니라 절기인 입춘(양력 2월 4일경)을 해의 경계로 봅니다. 명리에서 한 해의 기운은 봄이 시작되는 입춘에 바뀐다고 보기 때문입니다. 그래서 2019년 2월 5일 이후, 그러나 입춘 전에 태어났다면 통상 띠는 돼지띠인데 사주에서는 무술년 개띠로 계산되는 식입니다.',
          },
          {
            t: 'p',
            text: '두 기준 중 하나가 틀린 것은 아닙니다. 일상과 행정에서는 설날 기준이, 사주 상담에서는 입춘 기준이 관행입니다. 띠를 이야기할 때 서로 다른 답이 나온다면 먼저 어느 기준을 쓰는지 확인하는 것이 빠릅니다.',
          },
          {
            t: 'note',
            text: '이 글의 연도 표는 설날 기준입니다. 1월 1일부터 설날 전날까지는 이전 해의 띠로 계산합니다.',
          },
        ],
      },
      {
        heading: '12띠 연도 표',
        blocks: [
          {
            t: 'table',
            head: ['띠', '태어난 해', '다음 해'],
            rows: [
              ['🐭 쥐띠', '1924 · 1936 · 1948 · 1960 · 1972 · 1984 · 1996 · 2008 · 2020', '2032'],
              ['🐮 소띠', '1925 · 1937 · 1949 · 1961 · 1973 · 1985 · 1997 · 2009 · 2021', '2033'],
              ['🐯 호랑이띠', '1926 · 1938 · 1950 · 1962 · 1974 · 1986 · 1998 · 2010 · 2022', '2034'],
              ['🐰 토끼띠', '1927 · 1939 · 1951 · 1963 · 1975 · 1987 · 1999 · 2011 · 2023', '2035'],
              ['🐲 용띠', '1928 · 1940 · 1952 · 1964 · 1976 · 1988 · 2000 · 2012 · 2024', '2036'],
              ['🐍 뱀띠', '1929 · 1941 · 1953 · 1965 · 1977 · 1989 · 2001 · 2013 · 2025', '2037'],
              ['🐴 말띠', '1930 · 1942 · 1954 · 1966 · 1978 · 1990 · 2002 · 2014 · 2026', '2038'],
              ['🐑 양띠', '1931 · 1943 · 1955 · 1967 · 1979 · 1991 · 2003 · 2015 · 2027', '2039'],
              ['🐒 원숭이띠', '1932 · 1944 · 1956 · 1968 · 1980 · 1992 · 2004 · 2016 · 2028', '2040'],
              ['🐓 닭띠', '1933 · 1945 · 1957 · 1969 · 1981 · 1993 · 2005 · 2017 · 2029', '2041'],
              ['🐶 개띠', '1934 · 1946 · 1958 · 1970 · 1982 · 1994 · 2006 · 2018 · 2030', '2042'],
              ['🐷 돼지띠', '1935 · 1947 · 1959 · 1971 · 1983 · 1995 · 2007 · 2019 · 2031', '2043'],
            ],
          },
        ],
      },
      {
        heading: '헷갈리는 대표 사례 넷',
        blocks: [
          {
            t: 'cards',
            items: [
              {
                title: '2000년 1월생 — 밀레니엄 용띠?',
                text: '2000년 설날은 2월 5일이었습니다. 그래서 2000년 1월에 태어났다면 띠는 1999년 토끼띠입니다. "2000년생 = 용띠"라는 말이 널리 퍼져 있지만 1월 출생자에게는 맞지 않습니다.',
                tone: 'caution',
              },
              {
                title: '1996년 1월~2월 초생',
                text: '1996년 설날은 2월 19일이었습니다. 2월 초에 태어났다면 1995년 돼지띠이고, 2월 19일 이후에 태어나야 쥐띠가 됩니다. 입춘 기준으로는 2월 4일 이후가 쥐띠입니다.',
                tone: 'neutral',
              },
              {
                title: '2026년 1월에 태어나는 아이',
                text: '2026년 설날은 2월 17일입니다. 1월 출생아는 여전히 뱀띠로 기록되고, 2월 17일 이후 출생아부터 말띠가 됩니다.',
                tone: 'neutral',
              },
              {
                title: '음력 생일로만 기억하는 경우',
                text: '부모님이 음력 생일로 기억하고 있다면 양력 날짜를 먼저 확인해야 합니다. 음력 12월생이 양력으로는 다음 해 1월이 되는 경우가 있어, 띠가 한 해 차이 나는 흔한 원인이 됩니다.',
                tone: 'warm',
              },
            ],
          },
        ],
      },
      {
        heading: '띠로 보는 성격은 어디까지 믿을 수 있나',
        blocks: [
          {
            t: 'p',
            text: '띠별 성격 설명은 오랜 세월 다듬어진 상징 체계입니다. 다만 열두 개의 틀로 전 세계 인구를 나누는 것이므로, 개인차를 설명하는 데는 한계가 있습니다. 심리학에서 말하는 바넘 효과처럼, 누구에게나 해당할 법한 문장이 자신에게 맞는 것처럼 느껴지는 현상도 여기에 영향을 줍니다.',
          },
          {
            t: 'p',
            text: '그럼에도 띠는 쓸모가 있습니다. 자기 행동을 돌아보는 질문을 던져 주고, 가족이나 동료의 차이를 조금 더 너그럽게 받아들이게 해 주기 때문입니다. "나는 원래 이래"라는 핑계로 쓰지 않고, "이런 경향이 있으니 이렇게 조정해 보자"는 도구로 쓰면 훨씬 실용적입니다.',
          },
          {
            t: 'p',
            text: '서양의 별자리와 함께 보면 서로 다른 각도가 나옵니다. 띠는 태어난 해의 기질을, 별자리는 태어난 시기의 계절적 성향을 다룹니다. 두 설명이 겹치는 부분은 자신의 강점일 가능성이 높고, 서로 어긋나는 부분은 상황에 따라 다르게 나타나는 성향으로 읽을 수 있습니다.',
          },
        ],
      },
      {
        heading: '정리',
        blocks: [
          {
            t: 'ul',
            items: [
              '띠는 태어난 해의 지지로 정해지고, 12년마다 돌아옵니다.',
              '공식적인 띠의 경계는 양력 1월 1일이 아니라 설날입니다.',
              '사주·명리에서는 입춘(2월 4일경)을 기준으로 해가 바뀝니다.',
              '1~2월 출생자라면 두 기준을 모두 확인해 보는 것이 정확합니다.',
              '띠 성격론은 자기 점검의 도구로 쓰는 편이 가장 유용합니다.',
            ],
          },
        ],
      },
    ],
  },
  en: {
    intro:
      'People born in January or February often name a different animal sign from the one their family remembers. The zodiac year does not start on January 1. Here is how the two boundaries work, with a full year table.',
    cta: 'See your sign and today\'s reading',
    sections: [
      {
        heading: 'How the animal sign is decided',
        blocks: [
          {
            t: 'p',
            text: 'The animal sign assigns each birth year one of twelve earthly branches. Rat is the first, then ox, tiger, rabbit, dragon, snake, horse, goat, monkey, rooster, dog and pig. The cycle repeats every twelve years, and pairing it with ten heavenly stems produces the sixty-year cycle. That is why 1984, 1996 and 2008 are all rat years but carry different stems.',
          },
          {
            t: 'p',
            text: 'In Korean and Chinese astrology a reading uses the stem as well as the branch, so a year is named by both characters — 2020, for example, is a metal rat year.',
          },
        ],
      },
      {
        heading: 'Two boundaries: lunar new year and the start of spring',
        blocks: [
          {
            t: 'p',
            text: 'The everyday boundary is the lunar new year, the first day of the first lunar month. Anyone born in January or early February may therefore belong to the previous animal. In 2020 the lunar new year fell on January 25, so a child born on January 20, 2020 is a pig, not a rat.',
          },
          {
            t: 'p',
            text: 'Traditional fate reading instead uses the solar term that marks the start of spring, around February 4. A year\'s energy is held to change when spring begins, so readings can differ from the popular answer by a couple of weeks.',
          },
          {
            t: 'note',
            text: 'The table below follows the lunar new year. From January 1 to the day before the new year, the previous animal applies.',
          },
        ],
      },
      {
        heading: 'Year table for the twelve animals',
        blocks: [
          {
            t: 'table',
            head: ['Animal', 'Birth years', 'Next'],
            rows: [
              ['Rat', '1924 · 1936 · 1948 · 1960 · 1972 · 1984 · 1996 · 2008 · 2020', '2032'],
              ['Ox', '1925 · 1937 · 1949 · 1961 · 1973 · 1985 · 1997 · 2009 · 2021', '2033'],
              ['Tiger', '1926 · 1938 · 1950 · 1962 · 1974 · 1986 · 1998 · 2010 · 2022', '2034'],
              ['Rabbit', '1927 · 1939 · 1951 · 1963 · 1975 · 1987 · 1999 · 2011 · 2023', '2035'],
              ['Dragon', '1928 · 1940 · 1952 · 1964 · 1976 · 1988 · 2000 · 2012 · 2024', '2036'],
              ['Snake', '1929 · 1941 · 1953 · 1965 · 1977 · 1989 · 2001 · 2013 · 2025', '2037'],
              ['Horse', '1930 · 1942 · 1954 · 1966 · 1978 · 1990 · 2002 · 2014 · 2026', '2038'],
              ['Goat', '1931 · 1943 · 1955 · 1967 · 1979 · 1991 · 2003 · 2015 · 2027', '2039'],
              ['Monkey', '1932 · 1944 · 1956 · 1968 · 1980 · 1992 · 2004 · 2016 · 2028', '2040'],
              ['Rooster', '1933 · 1945 · 1957 · 1969 · 1981 · 1993 · 2005 · 2017 · 2029', '2041'],
              ['Dog', '1934 · 1946 · 1958 · 1970 · 1982 · 1994 · 2006 · 2018 · 2030', '2042'],
              ['Pig', '1935 · 1947 · 1959 · 1971 · 1983 · 1995 · 2007 · 2019 · 2031', '2043'],
            ],
          },
        ],
      },
      {
        heading: 'Four cases people get wrong',
        blocks: [
          {
            t: 'cards',
            items: [
              {
                title: 'Born January 2000 — the millennium dragon?',
                text: 'The 2000 lunar new year was February 5, so anyone born that January is a rabbit.',
                tone: 'caution',
              },
              {
                title: 'Born early 1996',
                text: 'The 1996 lunar new year was February 19. Before that date the animal is the pig.',
                tone: 'neutral',
              },
              {
                title: 'A child born in January 2026',
                text: 'The 2026 lunar new year is February 17, so January births remain snake years.',
                tone: 'neutral',
              },
              {
                title: 'Remembered only as a lunar birthday',
                text: 'A late lunar-month birthday can fall in the next solar January, which is a common reason for a one-year mismatch.',
                tone: 'warm',
              },
            ],
          },
        ],
      },
      {
        heading: 'How far to trust animal-sign personality writing',
        blocks: [
          {
            t: 'p',
            text: 'Dividing everyone on earth into twelve types explains little about an individual. Statements that feel personal often describe almost anyone, which psychology calls the Barnum effect. Used as a prompt for reflection rather than a fixed label, the signs are still worth reading.',
          },
          {
            t: 'p',
            text: 'Set against a western sun sign, the two systems ask different questions: the animal year speaks about temperament, the sun sign about the season of birth. Where they agree, treat it as a strength; where they conflict, treat it as behaviour that shifts with circumstance.',
          },
        ],
      },
    ],
  },
  ja: {
    intro:
      '1月や2月生まれの人が家族と違う干支を言うのは珍しくありません。干支の年は1月1日に変わるわけではないからです。旧正月と立春という二つの区切りと、十二支の年表をまとめました。',
    cta: '自分の干支と今日の運勢を見る',
    sections: [
      {
        heading: '干支はどう決まるのか',
        blocks: [
          {
            t: 'p',
            text: '干支は生まれた年に十二の地支を一つずつ当てはめたものです。子がねずみ、丑が牛、寅が虎、卯が兎、辰が龍、巳が蛇、午が馬、未が羊、申が猿、酉が鶏、戌が犬、亥が猪です。十二年で一巡し、十の天干と組み合わせると六十年の周期になります。1984年も1996年も2008年もねずみ年ですが、天干はそれぞれ異なります。',
          },
          {
            t: 'p',
            text: '四柱推命では地支だけでなく天干も見るため、年は二文字で呼ばれます。2020年は庚子で金のねずみの年、という言い方になります。',
          },
        ],
      },
      {
        heading: '旧正月と立春、二つの区切り',
        blocks: [
          {
            t: 'p',
            text: '日常で使われる区切りは旧暦の正月一日です。そのため1月や2月初めに生まれた人は前の年の干支になることがあります。2020年の旧正月は1月25日だったので、1月20日生まれの子は猪年です。',
          },
          {
            t: 'p',
            text: '四柱推命では春の始まりである立春（2月4日ごろ）を年の境目にします。そのため一般的な干支と鑑定での干支が数週間ずれる場合があります。',
          },
          {
            t: 'note',
            text: '以下の表は旧正月を基準にしています。1月1日から旧正月の前日までは前の年の干支です。',
          },
        ],
      },
      {
        heading: '十二支の年表',
        blocks: [
          {
            t: 'table',
            head: ['干支', '生まれ年', '次回'],
            rows: [
              ['子（ねずみ）', '1924 · 1936 · 1948 · 1960 · 1972 · 1984 · 1996 · 2008 · 2020', '2032'],
              ['丑（牛）', '1925 · 1937 · 1949 · 1961 · 1973 · 1985 · 1997 · 2009 · 2021', '2033'],
              ['寅（虎）', '1926 · 1938 · 1950 · 1962 · 1974 · 1986 · 1998 · 2010 · 2022', '2034'],
              ['卯（兎）', '1927 · 1939 · 1951 · 1963 · 1975 · 1987 · 1999 · 2011 · 2023', '2035'],
              ['辰（龍）', '1928 · 1940 · 1952 · 1964 · 1976 · 1988 · 2000 · 2012 · 2024', '2036'],
              ['巳（蛇）', '1929 · 1941 · 1953 · 1965 · 1977 · 1989 · 2001 · 2013 · 2025', '2037'],
              ['午（馬）', '1930 · 1942 · 1954 · 1966 · 1978 · 1990 · 2002 · 2014 · 2026', '2038'],
              ['未（羊）', '1931 · 1943 · 1955 · 1967 · 1979 · 1991 · 2003 · 2015 · 2027', '2039'],
              ['申（猿）', '1932 · 1944 · 1956 · 1968 · 1980 · 1992 · 2004 · 2016 · 2028', '2040'],
              ['酉（鶏）', '1933 · 1945 · 1957 · 1969 · 1981 · 1993 · 2005 · 2017 · 2029', '2041'],
              ['戌（犬）', '1934 · 1946 · 1958 · 1970 · 1982 · 1994 · 2006 · 2018 · 2030', '2042'],
              ['亥（猪）', '1935 · 1947 · 1959 · 1971 · 1983 · 1995 · 2007 · 2019 · 2031', '2043'],
            ],
          },
        ],
      },
      {
        heading: '間違えやすい四つの例',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: '2000年1月生まれ', text: '2000年の旧正月は2月5日でした。1月生まれは兎年です。', tone: 'caution' },
              { title: '1996年の初め', text: '1996年の旧正月は2月19日。それ以前は猪年になります。', tone: 'neutral' },
              { title: '2026年1月生まれの子', text: '2026年の旧正月は2月17日なので、1月生まれは蛇年のままです。', tone: 'neutral' },
              { title: '旧暦の誕生日だけで覚えている場合', text: '旧暦の年末の誕生日は次の年の1月になることがあり、干支が一年ずれる原因になります。', tone: 'warm' },
            ],
          },
        ],
      },
      {
        heading: '干支の性格診断はどこまで信じるか',
        blocks: [
          {
            t: 'p',
            text: '世界の人を十二種類に分けても個人差は説明しきれません。誰にでも当てはまる文が自分向けに感じられる現象はバーナム効果と呼ばれます。決めつけではなく振り返りの材料として読むのが現実的です。',
          },
          {
            t: 'p',
            text: '西洋の星座と並べると問いが異なります。干支は生まれ年の気質、星座は生まれた季節の傾向です。重なる部分は強み、食い違う部分は状況で変わる面として読むと役に立ちます。',
          },
        ],
      },
    ],
  },
};
