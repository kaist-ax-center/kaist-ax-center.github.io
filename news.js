// 소식 글 모음. 새 글은 아래 배열에 항목 하나를 추가하면 됩니다 (순서는 상관없음: 날짜순으로 자동 정렬, 홈에는 최근 3건 표시).
// id     주소에 쓰이는 이름 (영문·숫자·하이픈, 한 번 공개한 뒤에는 바꾸지 않기): ?page=news&post=<id>
// date   'YYYY-MM-DD'
// tag    분류 (행사, 공지, 모집 등)
// title  제목
// body   문단 목록 (<a href="...">, <b> 사용 가능)
// images [파일 경로, 사진 설명, 가로, 세로] 목록. 없으면 []. 사진은 WebP로 줄여 assets/news/에 넣기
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
    ]
  }
];
