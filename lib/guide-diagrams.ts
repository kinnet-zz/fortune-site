export type DiagramLocale = { caption: string; headers: [string, string]; rows: [string, string][] };
export const guideDiagramData: Record<string, Record<'ko' | 'en' | 'ja', DiagramLocale>> = {
  'zodiac-compatibility': {
    ko: { caption: '12별자리 원소별 구성', headers: ['원소', '별자리'], rows: [['불', '양자리 · 사자자리 · 사수자리'], ['땅', '황소자리 · 처녀자리 · 염소자리'], ['공기', '쌍둥이자리 · 천칭자리 · 물병자리'], ['물', '게자리 · 전갈자리 · 물고기자리']] },
    en: { caption: 'The four elements and zodiac signs', headers: ['Element', 'Signs'], rows: [['Fire', 'Aries · Leo · Sagittarius'], ['Earth', 'Taurus · Virgo · Capricorn'], ['Air', 'Gemini · Libra · Aquarius'], ['Water', 'Cancer · Scorpio · Pisces']] },
    ja: { caption: '4元素と12星座', headers: ['元素', '星座'], rows: [['火', '牡羊座・獅子座・射手座'], ['地', '牡牛座・乙女座・山羊座'], ['風', '双子座・天秤座・水瓶座'], ['水', '蟹座・蠍座・魚座']] },
  },
  'horoscope-history': {
    ko: { caption: '점성술과 운세의 주요 역사', headers: ['시기', '주요 내용'], rows: [['기원전 2000년경', '바빌론 천체 관측 기록'], ['기원전 500년경', '황도 12궁 확립'], ['기원전 4~2세기', '개인 호로스코프 발전'], ['현대', '심리학 및 AI 활용']] },
    en: { caption: 'Milestones in astrology and fortune telling', headers: ['Period', 'Milestone'], rows: [['c. 2000 BCE', 'Babylonian celestial records'], ['c. 500 BCE', 'The 12-sign zodiac established'], ['4th–2nd century BCE', 'Personal horoscopes develop'], ['Modern era', 'Psychology and AI applications']] },
    ja: { caption: '占星術と運勢の主な歴史', headers: ['時期', '主な出来事'], rows: [['紀元前2000年頃', 'バビロンで天体観測の記録'], ['紀元前500年頃', '黄道12宮の確立'], ['紀元前4〜2世紀', '個人ホロスコープの発展'], ['現代', '心理学とAIの活用']] },
  },
  'tarot-guide': {
    ko: { caption: '타로 카드의 구성', headers: ['구분', '카드 수와 의미'], rows: [['메이저 아르카나', '22장 · 삶의 큰 주제'], ['마이너 아르카나', '56장 · 일상의 구체적 상황']] },
    en: { caption: 'Structure of a tarot deck', headers: ['Group', 'Cards and meaning'], rows: [['Major Arcana', '22 cards · major life themes'], ['Minor Arcana', '56 cards · everyday situations']] },
    ja: { caption: 'タロットカードの構成', headers: ['区分', '枚数と意味'], rows: [['大アルカナ', '22枚・人生の大きなテーマ'], ['小アルカナ', '56枚・日常の具体的な状況']] },
  },
  numerology: {
    ko: { caption: '생명수 계산 예시', headers: ['단계', '계산'], rows: [['생년월일 숫자 합', '1990-03-25 → 29'], ['채택한 규칙', '2+9 → 11 (마스터 넘버 유지)'], ['예외', '11·22·33은 마스터 넘버로 유지']] },
    en: { caption: 'Life Path calculation example', headers: ['Step', 'Calculation'], rows: [['Sum birth-date digits', '1990-03-25 → 29'], ['Chosen convention', '2+9 → 11 (retain Master Number)'], ['Exception', 'Keep 11, 22, and 33 as Master Numbers']] },
    ja: { caption: 'ライフパスナンバーの計算例', headers: ['段階', '計算'], rows: [['生年月日の数字を合計', '1990-03-25 → 29'], ['採用する規則', '2+9 → 11（マスターナンバーを保持）'], ['例外', '11・22・33はマスターナンバーとして保持']] },
  },
  'past-life-culture': {
    ko: { caption: '문화권별 윤회 관점', headers: ['전통', '관점'], rows: [['불교', '업에 따른 윤회와 열반을 통한 해탈'], ['힌두교', '아트만의 생과 브라흐만과의 합일'], ['고대 그리스', '영혼의 불멸과 새로운 몸의 선택'], ['카발라', '미완성 사명을 위한 길굴']] },
    en: { caption: 'Views of rebirth across traditions', headers: ['Tradition', 'View'], rows: [['Buddhism', 'Karma, rebirth, and liberation through Nirvana'], ['Hinduism', 'Atman across lives and union with Brahman'], ['Ancient Greece', 'Immortal soul choosing a new body'], ['Kabbalah', 'Gilgul to complete an unfinished mission']] },
    ja: { caption: '伝統ごとの輪廻観', headers: ['伝統', '考え方'], rows: [['仏教', '業による輪廻と涅槃による解脱'], ['ヒンドゥー教', 'アートマンの転生とブラフマンとの合一'], ['古代ギリシャ', '魂の不滅と新しい身体の選択'], ['カバラ', '未完の使命を果たすギルグル']] },
  },
  'fortune-tips': {
    ko: { caption: '하루 5분 운세 활용 루틴', headers: ['시간', '활동'], rows: [['아침 1분', '마음에 남는 문장 하나 기록'], ['낮 1분', '작은 행동 하나로 옮기기'], ['저녁 3분', '하루를 세 줄로 돌아보기']] },
    en: { caption: 'A five-minute daily fortune routine', headers: ['Time', 'Activity'], rows: [['1 minute in the morning', 'Note one memorable line'], ['1 minute midday', 'Turn it into one small action'], ['3 minutes in the evening', 'Reflect on the day in three lines']] },
    ja: { caption: '1日5分の運勢活用ルーティン', headers: ['時間', '活動'], rows: [['朝1分', '心に残った一文を記録'], ['昼1分', '小さな行動を一つ実行'], ['夜3分', '一日を三行で振り返る']] },
  },
};
