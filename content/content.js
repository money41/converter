// 작품 데이터 (샘플). 항목을 복사해서 추가하면 됩니다.
// 현재는 넷플릭스 작품만 다룹니다.
// poster: 포스터 이미지 주소 또는 파일 경로(예: "posters/squid-game.jpg"). 없으면 자체 제작 표지가 나옵니다.
// links: 작품 페이지로 바로 연결할 ID. 있는 것만 채우면 되고, 비워두면 검색 링크로 연결됩니다.
//   imdb:"tt로 시작하는 번호"  nf:"넷플릭스 주소 끝 숫자"  rt:"tv/squid_game 또는 m/roma"  lb:"영화 슬러그"  watcha:"왓챠피디아 콘텐츠 ID"
//   예) links:{imdb:"tt0000000",nf:"00000000"}
// awards: 수상 정보. 공식 페이지에서 직접 확인한 뒤 checked에 확인 날짜(예: "2026-12-13")와 url(공식 페이지)을 채우면 그때부터 화면에 표시됩니다.
//         checked가 비어 있으면 화면에 나오지 않습니다. (수상만 입력, 후보 지명은 입력하지 않기)
// type: movie | drama | animation / providers: netflix, disney, tving, wavve, coupang
// checked: 제공처를 직접 확인한 날짜 (예: "2026-12-12"), note: 직접 쓴 한 줄 소개(선택)
window.CONTENT=[
{id:"squid-game",title:"오징어 게임",orig:"Squid Game",type:"drama",year:2021,genres:["스릴러","서바이벌"],country:"KR",providers:["netflix"],awards:[{name:"에미 어워드",year:2022,cat:"남우주연상(드라마)·감독상(드라마)",url:"",checked:""},{name:"골든글로브",year:2022,cat:"TV 부문 남우조연상",url:"",checked:""}]},
{id:"stranger-things",title:"기묘한 이야기",orig:"Stranger Things",type:"drama",year:2016,genres:["SF","호러","미스터리"],country:"US",providers:["netflix"]},
{id:"wednesday",title:"웬즈데이",orig:"Wednesday",type:"drama",year:2022,genres:["미스터리","코미디","판타지"],country:"US",providers:["netflix"]},
{id:"the-glory",title:"더 글로리",orig:"The Glory",type:"drama",year:2022,genres:["스릴러","드라마"],country:"KR",providers:["netflix"]},
{id:"bridgerton",title:"브리저튼",orig:"Bridgerton",type:"drama",year:2020,genres:["로맨스","시대극"],country:"US",providers:["netflix"]},
{id:"the-crown",title:"더 크라운",orig:"The Crown",type:"drama",year:2016,genres:["시대극","드라마"],country:"GB",providers:["netflix"],awards:[{name:"골든글로브",year:2021,cat:"TV 드라마 부문 작품상",url:"",checked:""},{name:"에미 어워드",year:2021,cat:"드라마 시리즈 작품상",url:"",checked:""}]},
{id:"dark",title:"다크",orig:"Dark",type:"drama",year:2017,genres:["SF","미스터리"],country:"DE",providers:["netflix"]},
{id:"arcane",title:"아케인",orig:"Arcane",type:"animation",year:2021,genres:["판타지","액션"],providers:["netflix"]},
{id:"black-mirror",title:"블랙 미러",orig:"Black Mirror",type:"drama",year:2011,genres:["SF","스릴러"],country:"GB",providers:["netflix"]},
{id:"ozark",title:"오자크",orig:"Ozark",type:"drama",year:2017,genres:["범죄","스릴러"],country:"US",providers:["netflix"]},
{id:"narcos",title:"나르코스",orig:"Narcos",type:"drama",year:2015,genres:["범죄","드라마"],country:"US",providers:["netflix"]},
{id:"sweet-home",title:"스위트홈",orig:"Sweet Home",type:"drama",year:2020,genres:["호러","SF"],country:"KR",providers:["netflix"]},
{id:"all-of-us-are-dead",title:"지금 우리 학교는",orig:"All of Us Are Dead",type:"drama",year:2022,genres:["호러","스릴러"],country:"KR",providers:["netflix"]},
{id:"when-life-gives-you-tangerines",title:"폭싹 속았수다",orig:"When Life Gives You Tangerines",type:"drama",year:2025,genres:["드라마","로맨스"],country:"KR",providers:["netflix"]},
{id:"emily-in-paris",title:"에밀리, 파리에 가다",orig:"Emily in Paris",type:"drama",year:2020,genres:["로맨스","코미디"],country:"US",providers:["netflix"]},
{id:"kpop-demon-hunters",title:"케이팝 데몬 헌터스",orig:"KPop Demon Hunters",type:"animation",year:2025,genres:["판타지","뮤지컬","액션"],providers:["netflix"]},
{id:"roma",title:"로마",orig:"Roma",type:"movie",year:2018,genres:["드라마"],country:"MX",providers:["netflix"],awards:[{name:"아카데미 시상식",year:2019,cat:"감독상·촬영상·국제영화상",url:"",checked:""}]},
{id:"the-irishman",title:"아이리시맨",orig:"The Irishman",type:"movie",year:2019,genres:["범죄","드라마"],country:"US",providers:["netflix"]},
{id:"marriage-story",title:"결혼 이야기",orig:"Marriage Story",type:"movie",year:2019,genres:["드라마"],country:"US",providers:["netflix"],awards:[{name:"아카데미 시상식",year:2020,cat:"여우조연상",url:"",checked:""}]},
{id:"red-notice",title:"레드 노티스",orig:"Red Notice",type:"movie",year:2021,genres:["액션","코미디"],country:"US",providers:["netflix"]},
{id:"dont-look-up",title:"돈 룩 업",orig:"Don't Look Up",type:"movie",year:2021,genres:["코미디","SF"],country:"US",providers:["netflix"]},
{id:"extraction",title:"익스트랙션",orig:"Extraction",type:"movie",year:2020,genres:["액션"],country:"US",providers:["netflix"]},
{id:"mitchells-vs-the-machines",title:"미첼 가족과 기계 전쟁",orig:"The Mitchells vs. the Machines",type:"animation",year:2021,genres:["코미디","SF","가족"],country:"US",providers:["netflix"]},
{id:"jung-e",title:"정이",orig:"JUNG_E",type:"movie",year:2023,genres:["SF","액션"],country:"KR",providers:["netflix"]},
{id:"kill-boksoon",title:"길복순",orig:"Kill Boksoon",type:"movie",year:2023,genres:["액션","스릴러"],country:"KR",providers:["netflix"]},
{id:"space-sweepers",title:"승리호",orig:"Space Sweepers",type:"movie",year:2021,genres:["SF","액션"],country:"KR",providers:["netflix"]},
{id:"extracurricular",title:"인간수업",orig:"Extracurricular",type:"drama",year:2020,genres:["범죄","드라마"],country:"KR",providers:["netflix"]},
{id:"kingdom",title:"킹덤",orig:"Kingdom",type:"drama",year:2019,genres:["호러","사극","스릴러"],country:"KR",providers:["netflix"]},
{id:"dp",title:"D.P.",orig:"D.P.",type:"drama",year:2021,genres:["드라마"],country:"KR",providers:["netflix"]},
{id:"hellbound",title:"지옥",orig:"Hellbound",type:"drama",year:2021,genres:["미스터리","호러"],country:"KR",providers:["netflix"]},
{id:"juvenile-justice",title:"소년심판",orig:"Juvenile Justice",type:"drama",year:2022,genres:["법정","드라마"],country:"KR",providers:["netflix"]},
{id:"my-name",title:"마이 네임",orig:"My Name",type:"drama",year:2021,genres:["액션","스릴러"],country:"KR",providers:["netflix"]},
{id:"the-witcher",title:"위쳐",orig:"The Witcher",type:"drama",year:2019,genres:["판타지","액션"],providers:["netflix"]},
{id:"baby-reindeer",title:"베이비 레인디어",orig:"Baby Reindeer",type:"drama",year:2024,genres:["드라마","스릴러"],country:"GB",providers:["netflix"],awards:[{name:"에미 어워드",year:2024,cat:"리미티드 시리즈 작품상",url:"",checked:""}]},
{id:"3-body-problem",title:"삼체",orig:"3 Body Problem",type:"drama",year:2024,genres:["SF","미스터리"],providers:["netflix"]},
{id:"one-piece",title:"원피스",orig:"One Piece",type:"drama",year:2023,genres:["모험","액션","판타지"],providers:["netflix"]},
{id:"love-death-robots",title:"러브, 데스 + 로봇",orig:"Love, Death & Robots",type:"animation",year:2019,genres:["SF","판타지"],providers:["netflix"]},
{id:"queens-gambit",title:"퀸스 갬빗",orig:"The Queen's Gambit",type:"drama",year:2020,genres:["드라마"],providers:["netflix"],awards:[{name:"에미 어워드",year:2021,cat:"리미티드 시리즈 작품상",url:"",checked:""}]},
{id:"bird-box",title:"버드 박스",orig:"Bird Box",type:"movie",year:2018,genres:["스릴러","호러"],country:"US",providers:["netflix"]},
{id:"enola-holmes",title:"에놀라 홈즈",orig:"Enola Holmes",type:"movie",year:2020,genres:["미스터리","모험"],providers:["netflix"]},
{id:"glass-onion",title:"글래스 어니언",orig:"Glass Onion: A Knives Out Mystery",type:"movie",year:2022,genres:["미스터리","코미디"],country:"US",providers:["netflix"]},
{id:"okja",title:"옥자",orig:"Okja",type:"movie",year:2017,genres:["모험","드라마"],providers:["netflix"]},
{id:"time-to-hunt",title:"사냥의 시간",orig:"Time to Hunt",type:"movie",year:2020,genres:["스릴러","액션"],country:"KR",providers:["netflix"]}
];
