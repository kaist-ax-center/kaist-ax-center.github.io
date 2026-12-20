// 소식 글 모음. 새 글은 아래 배열에 항목 하나를 추가하면 됩니다 (순서는 상관없음: 날짜순으로 자동 정렬, 홈에는 최근 3건 표시).
// id     주소에 쓰이는 이름 (영문·숫자·하이픈, 한 번 공개한 뒤에는 바꾸지 않기): ?page=news&post=<id>
// date   'YYYY-MM-DD'
// tag    분류 (행사, 공지, 모집 등)
// title  제목
// body   문단 목록 (<a href="...">, <b> 사용 가능)
// images [파일 경로, 사진 설명, 가로, 세로] 목록. 없으면 []. 사진은 WebP로 줄여 assets/news/에 넣기
// links  [링크 제목, https 주소] 목록. 본문 아래 '관련 링크'로 표시. 없으면 생략
const newsData = [
  {
    id: '20260902-plaque-ceremony',
    date: '2026-09-02',
    tag: '행사',
    title: 'AI·디지털기반 창업인재양성 신규센터 현판수여식 참석',
    body: [
      'KAIST AX선도 창업가형 인재양성센터가 2026년 9월 2일 정보통신기획평가원(IITP) 서울평가장 대회의실에서 열린 「AI·&NoBreak;디지털기반 창업인재양성 신규센터 현판수여식」에서 센터 현판을 받았습니다.',
      '이날 행사에서는 POSTECH, KAIST, UNIST, 조선대학교 4개 센터가 과학기술정보통신부 지정 AX Deep Tech Bridge Center 현판을 받았습니다. 네 센터가 함께 운영하는 AX Deep Tech Bridge Course는 <a href="?page=center">센터 소개</a>에서 확인할 수 있습니다.'
    ],
    images: [
      ['assets/news/20260902-plaque-group.webp','현판수여식에 참석한 4개 센터 관계자 단체 사진',1600,831],
      ['assets/news/20260902-plaque-kaist.webp','KAIST 센터 현판 수여 기념 사진',1600,1280]
    ],
    links: [
      ['[KAIST 전기및전자공학부] 과기정통부 「AX선도 창업가형 인재양성센터」 최종 선정 및 AX DeepTech Bridge Center 개소','https://ee.kaist.ac.kr/research-achieve/%ea%b3%bc%ea%b8%b0%ec%a0%95%ed%86%b5%eb%b6%80-%e3%80%8cax%ec%84%a0%eb%8f%84-%ec%b0%bd%ec%97%85%ea%b0%80%ed%98%95-%ec%9d%b8%ec%9e%ac%ec%96%91%ec%84%b1%ec%84%bc%ed%84%b0%e3%80%8d-%ec%b5%9c%ec%a2%85/']
    ]
  },
  {
    id: '20261119-synergylab-workshop',
    date: '2026-11-19',
    tag: '행사',
    title: 'KAIST–POSTECH 시너지랩 워크샵 개최',
    body: [
      '2026년 11월 19일 SK텔레콤 인재개발원(경기 이천)에서 KAIST–POSTECH 시너지랩 워크샵이 열렸습니다. 최종현학술원 「시너지 랩 네트워크」의 「물리 기반 AI 전력계통 운영 탐색팀」 행사로, KAIST U-AIM 연구실(지도교수 유창동)과 센터 참여연구실인 POSTECH Energy Systems Lab(지도교수 김영진)이 함께했습니다.',
      '두 연구실은 각자의 연구 분야를 소개하고, AI와 전력 시스템을 잇는 공동 연구의 진행 현황과 성과를 공유했습니다. 이어 신규 공동 연구 주제와 협력 방안을 논의하고 교류하는 시간을 가졌습니다.'
    ],
    images: [
      ['assets/news/20261119-synergylab-opening.webp','KAIST–POSTECH 시너지랩 워크샵 표지 화면 앞에서 발표하는 모습',1600,1200],
      ['assets/news/20261119-synergylab-postech.webp','전력 시스템의 미래와 연구자의 역할을 주제로 발표하는 모습',1600,1200],
      ['assets/news/20261119-synergylab-uaim.webp','KAIST U-AIM 연구실의 공동 연구 진행 현황 및 성과 발표 모습',1600,1200]
    ]
  },
  {
    id: '20260810-synergylab-workshop',
    date: '2026-08-10',
    tag: '행사',
    title: 'KAIST U-AIM–CCS Lab 시너지랩 네트워크 워크샵 개최',
    body: [
      '2026년 8월 10일부터 11일까지 SK SUPEX Center에서 최종현학술원 「시너지랩 네트워크」 워크샵이 열렸습니다. KAIST 전기및전자공학부의 U-AIM 연구실(지도교수 유창동)과 센터 참여연구실인 CCS Lab(지도교수 조성환)이 함께했습니다.',
      '두 연구실은 서로의 연구 분야를 소개하고 시너지랩 진행 과정을 공유했습니다. 이어진 AI–반도체 교류 세션과 자유 토의에서는 인공지능과 회로 설계 분야의 연구자들이 의견을 나누었습니다.'
    ],
    images: [
      ['assets/news/20260810-synergylab-opening.webp','시너지랩 네트워크 워크샵 표지 화면 앞에서 발표하는 모습',1600,869],
      ['assets/news/20260810-synergylab-ccslab.webp','CCS Lab의 연구 분야를 소개하는 모습',1600,1200],
      ['assets/news/20260810-synergylab-talk.webp','AI 기반 회로 설계 관련 연구를 소개하는 모습',1600,1200]
    ]
  }
];
