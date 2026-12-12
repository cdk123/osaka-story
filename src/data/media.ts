import type { MediaWork, PhotoSpot, SpecialTheme } from './types';

export const mediaWorks: MediaWork[] = [
  {
    id: 'meoto-zenzai-novel',
    category: '소설',
    titleKo: '부부 단팥죽 (메오토 젠자이)',
    titleJa: '夫婦善哉',
    authorOrDirector: '오다 사쿠노스케 (織田作之助)',
    releaseYear: '1940년 원작 / 1955년 영화화',
    locationKo: '난바 호젠지 요코초 단팥죽집 〈메오토 젠자이〉',
    description: '1930년대 오사카 상인 거리의 게이샤 초코(蝶子)와 부잣집 탕아 류키치의 미운 정 고운 정을 생생한 오사카 사투리로 그려낸 무뢰파 문학의 금자탑입니다.',
    quoteOrScene: '“혼자서 큰 그릇 하나를 먹는 것보다, 둘이서 두 그릇에 나누어 먹는 쪽이 훨씬 양도 많아 보이고 맛있는 법이제.”',
    image: '/images/places/meoto-zenzai.jpg',
    placeId: 'meoto-zenzai',
    placeLabel: '1883년 창업 메오토 젠자이 단팥죽 보기 →'
  },
  {
    id: 'josee-tiger-fish',
    category: '애니메이션',
    titleKo: '조제, 호랑이 그리고 물고기들',
    titleJa: 'ジョゼと虎と魚たち',
    authorOrDirector: '다나베 세이코 원작 / 타무라 코타로 감독(2020 애니)',
    releaseYear: '1984년 원작 / 2020년 극장판 애니메이션',
    locationKo: '도톤보리·아메리카무라·가이유칸·가라호리 일대 (※ 2003년 실사판 주 무대는 도쿄·사이타마)',
    description: '오사카 출신 소설가 다나베 세이코의 원작 단편과 이를 오사카 실사 로케이션으로 옮긴 2020년 극장판 애니메이션이 오사카를 대표하는 청춘 성지입니다. (츠마부키 사토시 주연 2003년 실사 영화는 배경을 도쿄·사이타마로 각색했습니다.)',
    quoteOrScene: '세상에서 가장 무서운 호랑이와, 깊고 어두운 바닷속 물고기를 보러 가던 두 청춘의 눈부신 오사카 계절.',
    image: '/images/places/karahori-len.jpg',
    placeId: 'karahori-len',
    placeLabel: '가라호리 상점가 & 복합문화공간 렌 보기 →'
  },
  {
    id: 'conan-osaka',
    category: '애니메이션',
    titleKo: '명탐정 코난 (핫토리 헤이지의 오사카)',
    titleJa: '名探偵コナン (服部平次の浪花事件簿)',
    authorOrDirector: '아오야마 고쇼 원작',
    releaseYear: 'TV 118화 〈나니와 연속 살인사건〉 & 극장판 〈진홍의 연가〉',
    locationKo: '도톤보리 에비스바시, 츠텐카쿠, 오사카성, 나카노시마 일대',
    description: '오사카의 열혈 고등학생 명탐정 핫토리 헤이지(하인성)가 코난을 데리고 도톤보리와 츠텐카쿠, 오사카성 주변을 누비는 TV 118화 〈나니와 연속 살인사건〉이 대표 에피소드입니다. 극장판 〈진홍의 연가〉에서는 오사카 니치우리 TV(요미우리 TV 모델)와 교토를 오가는 백인일수 가루타 승부가 펼쳐집니다.',
    quoteOrScene: '“오사카에 왔으면 배 터지게 먹고 가는 기라! 이 국물 맛은 도쿄 촌놈들은 절대 흉내 못 낸데이!”',
    image: '/images/places/tsutenkaku-billiken.jpg',
    placeId: 'tsutenkaku-billiken',
    placeLabel: '신세카이 츠텐카쿠 & 빌리켄 보기 →'
  },
  {
    id: 'black-rain',
    category: '할리우드 영화',
    titleKo: '블랙 레인 (Black Rain)',
    titleJa: 'ブラック・レイン',
    authorOrDirector: '리들리 스콧 감독 / 마이클 더글라스, 마츠다 유사쿠 주연',
    releaseYear: '1989년',
    locationKo: '비에 젖은 도톤보리 강변 네온사인, 한큐 우메다역 광장',
    description: '사이버펑크의 거장 리들리 스콧이 뉴욕 오프닝 이후 무대를 오사카로 옮겨 연출한 스타일리시한 네오 누아르 영화입니다. 비에 젖은 도톤보리 네온 간판과 한큐 우메다역, 오사카 밤거리 추격전이 1980년대 말 오사카의 질감을 강렬하게 포착했습니다.',
    quoteOrScene: '뉴욕 오프닝을 지나 오사카에 당도한 형사들이 비 내리는 도톤보리 네온과 야경 속에서 펼치는 전설적인 누아르 추격 시퀀스.',
    image: '/images/places/kani-doraku.jpg',
    placeId: 'kani-doraku',
    placeLabel: '도톤보리 카니도라쿠 본점 보기 →'
  }
];

export const photoSpots: PhotoSpot[] = [
  {
    id: 'spot-hozenji',
    titleKo: '호젠지 요코초 젖은 돌바닥 & 초록 이끼 부동명왕',
    locationKo: '난바 호젠지 사찰 미즈카케 후도손 및 메오토 젠자이 앞',
    bestTime: '해 질 녘 17:30 ~ 19:00 (사찰에 촛불과 초롱불이 켜질 때)',
    tip: '호젠지 절의 초록 이끼 불상(미즈카케 후도손)에 국자로 물을 끼얹은 뒤, 촛불과 붉은 휘장 앞에서 소원을 비는 뒷모습을 담으세요.',
    sceneDesc: '시끌벅적한 도톤보리에서 한 발짝만 들어서면 마법처럼 조용해지는 1637년 고찰과 100년 돌바닥 골목입니다.',
    image: '/images/places/hozenji-bunraku.jpg',
    placeId: 'hozenji-bunraku',
    placeLabel: '호젠지 이끼 불상 상세 보기 →'
  },
  {
    id: 'spot-nakazakicho',
    titleKo: '나카자키초 100년 목조 주택 & 옛 우체통 앞',
    locationKo: '오사카시 기타구 나카자키니시 골목길',
    bestTime: '오후 13:00 ~ 15:00 (자연 채광이 목조 결에 부드럽게 닿을 때)',
    tip: '나무 미닫이문 옆 초록 화분과 붉은 옛 우체통 사이에 인물을 세우고, 골목 소음 예절을 지키며 필름 감성으로 담아 보세요.',
    sceneDesc: '빌딩 숲 우메다 옆에서 전쟁을 피해 살아남은 기적의 1920년대 목조건축 골목입니다.',
    image: '/images/places/nakazakicho.jpg',
    placeId: 'nakazakicho',
    placeLabel: '나카자키초 레트로 골목 상세 보기 →'
  },
  {
    id: 'spot-minoh',
    titleKo: '미노오 폭포 타키미바시(滝見橋) & 단풍잎 튀김 봉투',
    locationKo: '한큐 미노오공원 미노오 대폭포 앞 타키미바시',
    bestTime: '오전 10:00 ~ 12:00 (폭포에 무지개가 뜨는 시간)',
    tip: '노란 단풍잎 튀김 봉투를 한 손에 들고, 주홍빛 타키미바시(滝見橋) 난간에서 시원하게 쏟아지는 폭포를 배경으로 전신사진을 찍어보세요.',
    sceneDesc: '약 1,300년 전 수련승이 폭포에 비친 단풍을 보고 튀겼다는 전설이 전해지는 모미지 덴푸라와 웅장한 계곡 폭포가 어우러진 비경입니다.',
    image: '/images/places/minoh-waterfall.jpg',
    placeId: 'minoh-waterfall',
    placeLabel: '미노오 폭포 산책길 상세 보기 →'
  },
  {
    id: 'spot-nakanoshima',
    titleKo: '나카노시마 중앙공회당 붉은 벽돌 수변 반영',
    locationKo: '나니와바시 다리 또는 나카노시마 수변 산책로 건너편',
    bestTime: '일몰 직후 매직아워 18:30 ~ 20:00',
    tip: '강 건너편 산책로 난간에 스마트폰을 올려놓고, 강물 위에 반사되는 중앙공회당의 붉은 벽돌 네오르네상스 조명을 담으면 유럽 부럽지 않은 야경이 완성됩니다.',
    sceneDesc: '1918년 오사카 시민을 위해 한 상인의 기부로 세워진 장엄한 근대 건축물입니다.',
    image: '/images/places/nakanoshima-culture.jpg',
    placeId: 'nakanoshima-culture',
    placeLabel: '나카노시마 중앙공회당 상세 보기 →'
  },
  {
    id: 'spot-table',
    titleKo: '식탁 위의 인생샷: 호쿄쿠세이 다다미 정원 & 리키마루 거대 주걱',
    locationKo: '신사이바시 호쿄쿠세이 본점 안뜰 & 난바 리키마루 로바타야키',
    bestTime: '식사 중 요리가 서빙되는 결정적 순간',
    tip: '호쿄쿠세이에서는 식사 후 중정(안뜰) 마루에 걸터앉아 기념사진을 남기고, 리키마루에서는 요리사가 2m 나무 주걱으로 가리비를 건네줄 때 순간 포착 동영상을 찍어 보세요.',
    sceneDesc: '단순한 풍경을 넘어 살아 숨 쉬는 식문화 체험의 결정적 순간을 포착합니다.',
    image: '/images/places/hokkyokusei.jpg',
    placeId: 'hokkyokusei',
    placeLabel: '호쿄쿠세이 신사이바시 본점 보기 →'
  }
];

export const specialThemes: SpecialTheme[] = [
  {
    titleKo: '전 세계 ‘회전초밥’의 발상지 오사카',
    subtitle: '1958년 맥주 공장 컨베이어 벨트에서 탄생한 미식 혁명',
    content: '1958년 오사카 히가시오사카에서 시라이시 요시아키가 아사히 맥주 스이타 공장의 병맥주 컨베이어 벨트를 보고 “초밥을 벨트에 얹어 돌리면 서민들도 싼값에 마음껏 먹을 수 있겠구나!”라며 발명했습니다. 오늘날 하코다테 칸타로(그랑프론트)는 그 역사적 자부심을 이어가는 프리미엄 회전초밥 명점입니다.',
    image: '/images/places/kaitenzushi-belt.jpg',
    placeId: 'hakodate-kantaro',
    placeLabel: '하코다테 칸타로 회전초밥 보기 →'
  },
  {
    titleKo: '일본 제빵(베이커리)의 수도 간사이',
    subtitle: '파리와 도쿄를 압도하는 겉바속촉 빵집 문화',
    content: '고베와 오사카를 아우르는 간사이는 일본에서 빵 소비량이 가장 높은 지역입니다. 신사이바시 루 크루아상의 100엔대 갓 구운 미니 크루아상부터, 백화점 지하의 명란 바게트, 반숙란 카레빵, 소금빵에 이르기까지 편의점과 로컬 빵집 어디를 가도 실패가 없는 빵의 천국입니다.',
    image: '/images/places/le-croissant.jpg',
    placeId: 'le-croissant',
    placeLabel: '신사이바시 루 크루아상 보기 →'
  },
  {
    titleKo: '16세기 거리를 재현한 소라니와 온천 & 병우유 로망',
    subtitle: '유카타 입고 1,000평 천공 정원 족욕과 시원한 유리병 우유 한 잔',
    content: '아즈치모모야마 시대 오사카 거리를 거대한 실내에 통째로 복원한 온천 테마파크입니다. 화려한 유카타를 골라 입고 옥상 천공 정원에서 족욕을 즐긴 뒤, 목욕 후 자판기에서 차가운 유리병 커피우유를 뽑아 허리에 손을 얹고 단숨에 들이켜는 일본 온천의 낭만을 즐길 수 있습니다.',
    image: '/images/places/soraniwa-onsen.jpg',
    placeId: 'soraniwa-onsen',
    placeLabel: '소라니와 온천 테마파크 보기 →'
  },
  {
    titleKo: '동서 국물 대결, 편의점 & 로컬 마트 야식학',
    subtitle: '서일본 한정 돈베이 (W) vs 동일본 (E) & 오하요 브륄레',
    content: '일본 1위 컵라면 닛신 돈베이 유부우동은 도쿄판(E)과 오사카판(W)의 육수가 완전히 다릅니다. 편의점 컵라면 옆면에서 작은 (W) 표시를 확인해 보세요. 홋카이도 다시마와 연간장으로 맑게 우려낸 천하의 부엌 국물이 담겨 있습니다. 여기에 윗면 설탕을 톡 깨먹는 오하요 브륄레 아이스크림과 쫀득한 로손 모찌롤이 더해지면 밤이 달콤해집니다.',
    image: '/images/places/matsubaya.jpg',
    placeId: 'matsubaya',
    placeLabel: '1893년 원조 키츠네 우동 마츠바야 보기 →'
  },
  {
    titleKo: '1985년 도톤보리 강에 빠진 KFC ‘커널 샌더스의 저주’ 실화',
    subtitle: '한신 타이거즈 팬들이 던져 넣은 동상이 24년 만에 인양된 후 벌어진 기적',
    content: '1985년 오사카·간사이의 야구팀 한신 타이거즈가 21년 만에 우승하자, 흥분한 팬들이 도톤보리 KFC 매장 앞의 커널 샌더스 할아버지 동상을 외국인 홈런 타자 랜디 바스라고 외치며 도톤보리 강에 헹가래 쳐서 던져버렸습니다. 신기하게도 그날 이후 한신은 18년간 암흑기에 빠졌고, 오사카 사람들은 이를 “커널 샌더스의 저주”라 불렀습니다. 그러다 2009년 강바닥 준설 공사 중 진흙 속에서 24년 만에 동상이 극적으로 인양되어 신사에 정중히 사과 제사를 지냈고, 마침내 2023년 38년 만에 일본시리즈 우승을 차지하며 저주가 풀렸습니다.',
    image: '/images/city/district-minami.jpg',
    placeId: 'kani-doraku',
    placeLabel: '도톤보리 에비스바시 카니도라쿠 본점 보기 →'
  },
  {
    titleKo: '오사카 상인들의 인사법 — 왜 “잘 버십니까(모카리막카)?”라고 물을까?',
    subtitle: '“그럭저럭 굴러갑니다(보치보치 덴나)” 속에 담긴 400년 상인의 해학',
    content: '도쿄 사람들은 만나면 날씨 안부를 묻지만, 오사카의 오랜 상인들은 만나자마자 “모카리막카?(儲かりまっか — 요즘 돈 좀 잘 버십니까?)”라고 인사합니다. 그러면 상대방은 장사가 아무리 대박이 나도 절대 자랑하지 않고 “보치보치 덴나~(ぼちぼちでんな — 그럭저럭 잘 굴러갑니다)”라며 능청스럽게 받아칩니다. 상대를 시기하게 만들지 않으면서도 서로의 번창을 유쾌하게 응원하는 천하의 부엌만의 대화법입니다.',
    image: '/images/places/amidaike-daikoku.jpg',
    placeId: 'amidaike-daikoku',
    placeLabel: '아미다이케 다이코쿠 오코시 보기 →'
  }
];
