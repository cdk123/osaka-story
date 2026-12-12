import type {
  BusanComparison,
  CityDistrict,
  HomePortalCard,
  SpecialtyItem,
  StoryTeaser,
  TraditionalMarket,
} from './types';

export const busanComparison: BusanComparison = {
  title: '오사카는 부산보다 얼마나 크고 작을까?',
  summary: '오사카시 전체 면적은 부산의 약 1/3 크기입니다. 평지에 촘촘히 압축되어 있어 지하철 10~20분이면 핵심 권역 어디든 닿습니다.',
  heroImage: '/images/city/hero-osaka.jpg',
  stats: [
    {
      label: '면적 비교',
      osakaCity: '오사카시 약 225㎢',
      osakaPrefecture: '오사카부 약 1,905㎢ (제주도 크기)',
      busanCompare: '부산광역시(770㎢)의 약 1/3 크기, 서울(605㎢)의 약 37%',
      note: '산지가 많은 부산과 달리 오사카 중심부는 완전한 평지라 도보 이동 피로도가 훨씬 낮습니다.'
    },
    {
      label: '인구 비교',
      osakaCity: '약 278만 명 (주간 활동인구 370만 이상)',
      osakaPrefecture: '약 880만 명 (게이한신 대도시권 약 1,900만 명)',
      busanCompare: '부산(약 330만 명)과 거주 인구는 비슷하나, 낮에는 인근 교토·고베에서 수백만 명이 유입',
      note: '도쿄 다음으로 거대한 일본 경제의 핵심 심장부입니다.'
    },
    {
      label: '이동 시간 체감',
      osakaCity: '지하철 미도스지선 기준 우메다↔난바 단 9분',
      osakaPrefecture: '공항↔시내 특급 라피트로 38분',
      busanCompare: '해운대에서 남포동까지 40~50분 걸리는 부산에 비해, 오사카의 핵심 핫플은 10~15분 반경에 밀집',
      note: '가족 여행이나 3박 4일 일정에 최적화된 높은 동선 효율을 자랑합니다.'
    }
  ]
};

export const districts: CityDistrict[] = [
  {
    id: 'kita',
    nameKo: '키타 (北 · 북부 도심)',
    nameJa: 'キタ (梅田・中崎町・中之島)',
    characterKo: '초현대 빌딩숲, 거대 백화점 미식관, 그리고 100년 목조 카페 골목의 공존',
    highlights: ['JR 오사카역 & 우메다 던전', '한큐·한신 백화점 데파치카', '나카자키초 목조 고택 골목', '기타하마 수변 카페 & 나카노시마'],
    subwayStations: ['우메다역', '오사카역', '나카자키초역', '기타하마역'],
    description: '오사카의 북쪽 관문이자 비즈니스·패션의 최첨단 구역입니다. 거대한 백화점 식당가와 지하 미로 상가 옆으로 1920년대 목조 주택이 살아있는 나카자키초, 강변 테라스 카페와 스파이스 카레 명가가 모인 기타하마, 그리고 유럽풍 근대 건축의 나카노시마가 펼쳐집니다.',
    image: '/images/city/district-kita.jpg',
    googleQuery: '梅田 大阪駅 グランフロント大阪',
    jumpTab: 'explore',
    jumpFilter: 'umeda',
    jumpLabel: '우메다(키타) 맛집 보기 →'
  },
  {
    id: 'minami',
    nameKo: '미나미 (南 · 남부 심장부)',
    nameJa: 'ミナミ (難波・道頓堀・心斎橋)',
    characterKo: '‘천하의 부엌’과 ‘쿠이다오레’의 본향, 24시간 잠들지 않는 네온사인과 서민의 온기',
    highlights: ['글리코상 & 도톤보리 운하', '호젠지 요코초 & 우라난바 술골목', '신사이바시스지 & 호리에 편집숍 거리', '센니치마에 도구야스지 주방거리'],
    subwayStations: ['난바역', '신사이바시역', '닛폰바시역', '요츠바시역'],
    description: '오사카 여행의 상징이자 미식의 심장부입니다. 화려한 도톤보리 건너편의 ‘우라난바(裏なんば)’ 뒷골목에는 현지인들이 퇴근 후 찾는 타치노미와 선술집이 밀집해 있고, 서쪽 ‘호리에(堀江)’는 오사카 로컬 가방·편집숍·감성 카페가 늘어선 산책 천국입니다.',
    image: '/images/city/district-minami.jpg',
    googleQuery: '道頓堀 難波 心斎橋',
    jumpTab: 'explore',
    jumpFilter: 'namba',
    jumpLabel: '이 구역 맛집 보기 →'
  },
  {
    id: 'chuo-tanimachi',
    nameKo: '주오 · 다니마치 (오사카성 & 가라호리)',
    nameJa: '中央・谷町 (大阪城・空堀・本町)',
    characterKo: '도요토미 히데요시의 성곽 역사와 100년 나가야 고택을 재생한 복합 갤러리',
    highlights: ['오사카성 천수각 & 해자', '가라호리 상점가 언덕길', '복합문화공간 렌(練) & 에쿠추아', '300년 장어 명가 본가 시바토'],
    subwayStations: ['오사카조코엔역', '다니마치4초메역', '마츠야마치역'],
    description: '오사카의 역사가 깃든 행정·문화의 축입니다. 오사카성을 중심으로 남쪽 가라호리 지역은 전쟁의 피해를 면해 오사카 원래의 경사 지형과 100년 전 목조 연립주택이 감각적인 공방거리로 숨 쉬고 있습니다.',
    image: '/images/city/district-chuo.jpg',
    googleQuery: '大阪城公園 空堀商店街',
    jumpTab: 'explore',
    jumpFilter: 'other',
    jumpLabel: '이 구역 맛집 보기 →'
  },
  {
    id: 'tennoji-shinsekai',
    nameKo: '텐노지 · 신세카이 (츠텐카쿠)',
    nameJa: '天王寺・新世界',
    characterKo: '쇼와 레트로의 원초적 에너지와 300m 초고층 아베노 하루카스의 대비',
    highlights: ['츠텐카쿠 전망대 & 빌리켄 신상', '원조 쿠시카츠 거리', '아베노 하루카스 300 전망대', '시텐노지 1,400년 사찰'],
    subwayStations: ['텐노지역', '에비스초역', '도부츠엔마에역'],
    description: '1912년 파리의 에펠탑을 모티브로 세워진 츠텐카쿠 탑과 서민들의 꼬치튀김(쿠시카츠)이 탄생한 레트로의 성지 신세카이, 그리고 건너편에 서일본 최고층(높이 300m · 일본 2위) 초현대 빌딩 아베노 하루카스가 극적인 시간 여행을 선사합니다.',
    image: '/images/city/district-tennoji.jpg',
    googleQuery: '新世界 通天閣 天王寺',
    jumpTab: 'spots',
    jumpFilter: 'local-nature',
    jumpLabel: '이 구역 명소 보기 →'
  },
  {
    id: 'bay-area',
    nameKo: '베이 에어리어 (항만 & 온천)',
    nameJa: 'ベイエリア (大阪港・弁天町・USJ)',
    characterKo: '시원한 바닷바람, 환상적인 일몰, 그리고 유카타를 입는 아즈치모모야마 온천 테마파크',
    highlights: ['소라니와 온천 루프탑 족욕', '가이유칸 (세계 최대급 수족관)', '유니버설 스튜디오 재팬(USJ)', '덴포잔 대관람차 바다 조망'],
    subwayStations: ['벤텐초역', '오사카코역', '유니버설시티역'],
    description: '오사카만이 시원하게 펼쳐지는 수변 휴식처입니다. 유카타를 입고 16세기 아즈치모모야마 시대 거리를 거닐 수 있는 소라니와 온천과 고래상어가 헤엄치는 가이유칸 수족관이 있어 가족 단위 힐링 코스로 완벽합니다.',
    image: '/images/places/soraniwa-onsen.jpg',
    googleQuery: '空庭温泉 OSAKA BAY TOWER 大阪港',
    jumpTab: 'spots',
    jumpFilter: 'local-nature',
    jumpLabel: '이 구역 명소 보기 →'
  },
  {
    id: 'hokusetsu-senshu',
    nameKo: '호쿠세츠 & 센슈 (북부 자연 · 남부 장인)',
    nameJa: '北摂・箕面 / 泉州・堺',
    characterKo: '1,300년 단풍잎 튀김 계곡과 600년 역사의 프로 셰프 주방칼 산지',
    highlights: ['미노오 폭포 피톤치드 산책길', '모미지 덴푸라 (단풍잎 튀김)', '사카이 수제 주방칼(타워 나이프)', '140년 센슈 타월 & 센슈 물가지'],
    subwayStations: ['한큐 미노오역', '난카이 사카이역', '간사이공항역'],
    description: '오사카의 북쪽 끝과 남쪽 끝에 위치한 숨은 보물입니다. 북부 호쿠세츠는 맑은 물과 계곡 폭포의 힐링을, 남부 센슈와 사카이는 일본 최고의 장인 식도와 물기를 즉시 흡수하는 수건의 산지로서 여행의 깊이를 더해줍니다.',
    image: '/images/places/minoh-waterfall.jpg',
    googleQuery: '箕面大滝 箕面公園',
    jumpTab: 'spots',
    jumpFilter: 'all',
    jumpLabel: '이 구역 명소·명품 보기 →'
  },
  {
    id: 'tenma-fukushima',
    nameKo: '텐마 · 우라텐마 & 후쿠시마 (로컬 미식·술골목)',
    nameJa: '天満・裏天満・福島',
    characterKo: '관광객보다 오사카 토박이가 밤마다 모여드는 최강 가성비 이자카야·라멘·오뎅 격전지',
    highlights: ['우라텐마(裏天満) 초롱불 선술집 골목', '덴진바시 하루코마 카운터 스시', '후쿠시마 모에요 멘스케 오리 라멘', '후쿠시마 하나쿠지라 관서풍 오뎅'],
    subwayStations: ['JR 텐마역', '오기마치역', 'JR 후쿠시마역'],
    description: '우메다에서 JR 오사카 환상선으로 동서 딱 1정거장씩만 이동하면 오사카 현지인들의 진짜 미식 성지가 펼쳐집니다. 동쪽 텐마·우라텐마는 수백 곳의 타치노미와 카운터 스시 집이 촘촘히 붙어 있고, 서쪽 후쿠시마는 줄 서는 라멘과 관서풍 오뎅, 세련된 갓포가 몰려 있는 미식 격전지입니다.',
    image: '/images/city/market-tenjinbashi.jpg',
    googleQuery: '裏天満 福島 グルメ 大阪',
    jumpTab: 'explore',
    jumpFilter: 'other',
    jumpLabel: '로컬 미식 도감 보기 →'
  },
  {
    id: 'tsuruhashi-horie',
    nameKo: '츠루하시 · 기타하마 & 호리에 (호르몬·스파이스·로컬 라이프)',
    nameJa: '鶴橋・北浜・堀江',
    characterKo: '연기 자욱한 호르몬 야키니쿠의 성지부터 강변 스파이스 카레·로컬 편집숍까지',
    highlights: ['츠루하시 호르몬 야키니쿠 골목(소라)', '츠루하시 코리아타운 시장', '기타하마 스파이스 카레(콜롬비아 8)', '호리에 로컬 공방·마스터피스·카페'],
    subwayStations: ['츠루하시역', '기타하마역', '요츠바시역'],
    description: '전철 문이 열리는 순간부터 고기 굽는 향이 퍼지는 츠루하시 역 앞은 오사카 호르몬 야키니쿠와 코리아타운의 본산입니다. 낮에는 기타하마의 근대 건축과 스파이스 카레, 호리에의 감각적인 오사카 로컬 브랜드 숍을 둘러보고 저녁엔 츠루하시나 우라난바에서 현지 에너지를 만끽해 보세요.',
    image: '/images/places/yakiniku-sora.jpg',
    googleQuery: '鶴橋 焼肉商店街 大阪',
    jumpTab: 'explore',
    jumpFilter: 'all',
    jumpLabel: '전체 맛집 도감 보기 →'
  }
];

export const markets: TraditionalMarket[] = [
  {
    nameKo: '구로몬 시장 (검은 문 시장)',
    nameJa: '黒門市場',
    historyKo: '1820년대 인근 엔묘지(圓明寺) 절의 검은 산문(山門)에서 이름이 붙은 200년 역사의 전통 어시장',
    featuresKo: '예로부터 오사카 요리사들의 식자재 시장으로 알려졌으며 현재는 길거리 해산물 구이 체험 명소(※ 최근 관광지화로 고가 품목이 많아 주문 전 가격표·중량 확인 필수)',
    signatureFoods: ['통가리비 버터간장구이', '킹크랩 다리 구이', '생성게알(우니)', '생딸기 다이후쿠 모찌', '복어회'],
    access: '오사카메트로 사카이스지선·센니치마에선 닛폰바시역 10번 출구 도보 2분',
    image: '/images/places/kuromon-market.jpg',
    googleQuery: '黒門市場 大阪',
    placeId: 'kuromon-market',
    placeLabel: '구로몬 시장 미식 가이드 카드 보기 →'
  },
  {
    nameKo: '키즈 도매시장 (키즈 이치바)',
    nameJa: '木津卸売市場',
    historyKo: '1710년대 자연 발생해 1810년 에도 막부의 공인을 받아 이어져 온 300년 역사의 민간 수산·청과 도매시장',
    featuresKo: '현지 전문 요리사들이 새벽마다 찾는 로컬 도매시장입니다. 인기 카이센동 집은 오전 6시 전후부터 줄이 서므로 오픈런 아침 코스로 추천',
    signatureFoods: ['새벽 갓 뜬 카이센동', '두툼한 장어구이 덮밥', '계란말이 노포의 다시마키 타마고'],
    access: '오사카메트로 미도스지선·요츠바시선 다이코쿠초역 1번 출구 도보 3분',
    image: '/images/city/market-kizu.jpg',
    googleQuery: '大阪木津卸売市場',
    placeId: 'kizu-market',
    placeLabel: '키즈 도매시장 새벽 미식 가이드 보기 →'
  },
  {
    nameKo: '덴진바시스지 상점가',
    nameJa: '天神橋筋商店街',
    historyKo: '오사카텐만구 신사 참배객들을 위해 에도 시대부터 자연스럽게 형성된 상점가',
    featuresKo: '1초메부터 7초메까지 총 길이 약 2.6km에 달하는 일본 최장(最長)의 아케이드 상점가입니다. 끝까지 완주하면 상점가 연합회에서 ‘완보 증명서’ 발급',
    signatureFoods: ['하루코마 카운터 스시', '우마이야 타코야키', '나카무라야 고로케', '옛날식 킷사텐 토스트'],
    access: '오사카메트로 사카이스지선 오기마치역 / 미나미모리마치역 직결',
    image: '/images/city/market-tenjinbashi.jpg',
    googleQuery: '天神橋筋商店街 大阪',
    placeId: 'tenjinbashisuji-street',
    placeLabel: '덴진바시스지 상점가 가이드 보기 →'
  }
];

export const specialties: SpecialtyItem[] = [
  {
    nameKo: '센슈 물가지 (미즈나스)',
    nameJa: '泉州 水茄子',
    category: '농산물·채소',
    originArea: '오사카 남부 센슈(泉州) 지방',
    descriptionKo: '사과나 배처럼 수분이 가득 차 있어 손으로 쥐어짜면 맑은 즙이 뚝뚝 떨어지는 기적의 가지입니다. 떫은맛이 전혀 없어 칼을 대지 않고 손으로 찢어 생으로 먹거나 쌀겨에 절여 먹습니다.',
    tip: '오사카 로컬 이자카야나 일식집에서 메뉴판에 ‘水茄子’가 보이면 무조건 주문해 보세요. 아삭하고 달콤한 채즙에 깜짝 놀라게 됩니다.',
    image: '/images/city/spec-mizunasu.jpg',
    placeId: 'takoume-honten',
    placeLabel: '180년 노포 타코우메 본점 보기 →'
  },
  {
    nameKo: '오사카만 3대 명품 해산물',
    nameJa: '大阪湾の三大名物魚介 (真蛸・鱧・虎河豚)',
    category: '수산물',
    originArea: '오사카만 및 세토내해 연안',
    descriptionKo: '오사카만은 플랑크톤이 풍부해 육질이 차지고 단단한 ‘참문어(마다코)’, 뼈를 잘게 발라내는 섬세한 칼질로 여름을 나는 ‘갯장어(하모)’, 그리고 겨울 미식의 제왕 ‘참복(토라후구)’의 천국입니다.',
    tip: '오사카 타코야키가 특별히 쫄깃한 비결이 바로 이 오사카만의 참문어 전통 덕분입니다.',
    image: '/images/city/spec-seafood.jpg',
    placeId: 'genpin-fugu',
    placeLabel: '참복 요리 명가 겐핀 복어 보기 →'
  },
  {
    nameKo: '시오콘부 (염장 숙성 다시마)',
    nameJa: '塩昆布 (えびすめ)',
    category: '가공식품·조미료',
    originArea: '오사카 주오구 / 신사이바시 (오구라야 야마모토 등)',
    descriptionKo: '홋카이도에서 들여온 최상급 다시마를 오사카 특제 양념 간장과 미림에 조려 겉에 하얀 소금 결정이 피어나도록 건조한 천연 밥도둑입니다.',
    tip: '갓 지은 흰 쌀밥에 두세 가닥만 얹어도 다른 반찬이 필요 없으며, 뜨거운 물을 부어 먹는 오차즈케용으로 최고입니다.',
    image: '/images/places/oguraya-yamamoto.jpg',
    placeId: 'oguraya-yamamoto',
    placeLabel: '1848년 창업 오구라야 야마모토 보기 →'
  },
  {
    nameKo: '노세 왕밤 (노세 쿠리)',
    nameJa: '能勢の銀寄栗',
    category: '임산물·과일',
    originArea: '오사카 북부 노세(能勢) 청정 산간 지역',
    descriptionKo: '알이 크고 당도가 높아 에도 시대 쇼군에게 진상되던 유서 깊은 밤 품종 ‘긴요세(銀寄)’의 원산지입니다. 몽블랑과 밤 양갱, 가을 화과자의 핵심 재료로 쓰입니다.',
    tip: '가을·겨울철 백화점 화과자 코너에서 노세산 밤을 사용한 밤 다이후쿠나 밤 양갱을 만나면 놓치지 마세요.',
    image: '/images/city/spec-chestnut.jpg',
    placeId: 'tsuruya-hachiman',
    placeLabel: '340년 양갱 총본산 츠루야 하치만 보기 →'
  },
  {
    nameKo: '사카이 식도 & 센슈 타월 & 나니와 주석기',
    nameJa: '堺打刃物・泉州タオル・大阪浪華錫器',
    category: '국가 지정 전통 공예품',
    originArea: '사카이시, 센슈, 오사카시',
    descriptionKo: '칼날에 이름이 새겨지는 600년 전통의 프로 셰프 수제 화식도, 빨지 않고 바로 써도 물기를 즉시 흡수하는 이즈미 산맥 지하수 세척(아토자라시) 타월, 술의 잡미를 없애주는 주석 술잔은 오사카 장인 정신의 3대 정점입니다.',
    tip: '식도는 기내 반입이 절대 불가하므로 반드시 위탁 수하물 캐리어에 넣어야 하며, 주석 잔은 면세점에서 찾기 어려우므로 백화점 7층 공예 코너에서 구매하세요.',
    image: '/images/places/sakai-knives.jpg',
    placeId: 'sakai-knives',
    placeLabel: '600년 전통 사카이 수제 주방칼 보기 →'
  }
];

export const storyTeasers: StoryTeaser[] = [
  {
    badge: '거리 미스터리 & 예술',
    title: '왜 호젠지 절의 불상은 온몸이 초록 이끼로 덮여 있고, 신세카이 ‘빌리켄’은 발바닥이 닳았을까?',
    summary: '전전(에도~메이지)부터 이어진 물뿌리기 신앙과 1945년 공습 불바다 속 기적의 생존이 초록 이끼 갑옷을 빚어냈고, 1912년 미국에서 건너온 빌리켄은 발바닥을 간지럽히면 복을 준다는 이야기로 오사카의 수호신이 되었습니다.',
    image: '/images/places/hozenji-bunraku.jpg',
    imageAlt: '호젠지 초록 이끼 부동명왕',
    storyHref: '/stories/chapter-7/',
    storyLabel: '제7장 거리 전설 읽기',
    placeId: 'hozenji-bunraku',
    placeLabel: '호젠지·분라쿠 보기 →',
  },
  {
    badge: '인류를 바꾼 오사카 발명',
    title: '인류 최초의 ‘인스턴트 라면·컵누들’과 ‘자동개찰구·캡슐호텔’은 왜 오사카에서 발명됐을까?',
    summary: '1958년 오사카 이케다시의 뒷마당 오두막에서 안도 모모후쿠가 아내가 튀기던 채소 덴푸라를 보고 발명한 ‘치킨라멘’, 1967년 세계 최초 철도 자동개찰구, 1979년 세계 최초 캡슐호텔까지 실용 발명품의 수도 오사카를 만나보세요.',
    image: '/images/places/cupnoodles-museum-ikeda.jpg',
    imageAlt: '컵누들 뮤지엄 오사카 이케다',
    storyHref: '/stories/chapter-7/',
    storyLabel: '제7장 발명 이야기 읽기',
    placeId: 'cupnoodles-museum-ikeda',
    placeLabel: '컵누들 발명관 보기 →',
  },
  {
    badge: '다도 혁명 & 명건축',
    title: '도요토미 히데요시의 황금 다실에 맞선 오사카 상인 ‘센노 리큐’와 복서 출신 건축가 ‘안도 다다오’',
    summary: '무사도 칼을 풀고 기어들어오게 만든 사카이 상인 센노 리큐의 약 한 평(다다미 2장)짜리 다실 혁명, 전 재산 100만 엔을 시민에게 기부해 세운 나카노시마 중앙공회당, 그리고 복서에서 세계 건축 거장이 된 안도 다다오의 발자취입니다.',
    image: '/images/places/nakanoshima-culture.jpg',
    imageAlt: '나카노시마 중앙공회당과 다도 문화',
    storyHref: '/stories/chapter-8/',
    storyLabel: '제8장 문화·건축 읽기',
    placeId: 'nakanoshima-culture',
    placeLabel: '나카노시마 상세 보기 →',
  },
  {
    badge: '연말연시 술통의 유래',
    title: '신사와 가게 앞에 쌓인 ‘짚 감은 술통(코모다루)’과 막내부터 마시는 새해 술',
    summary: '에도 시대 오사카 이케다·효고(옛 셋쓰국) 이타미·나다의 명주를 배에 실어 에도로 보낼 때 삼나무 통을 짚(코모)으로 감싼 데서 유래했습니다. 신년 공식 축하 술통 열기와 가정의 1/11 거울떡 열기, 새해 약주 ‘오토소’와 관서식 백된장 오조니를 만나보세요.',
    image: '/images/dec/dec-komodaru.jpg',
    imageAlt: '짚을 감은 연말연시 술통 코모다루',
    storyHref: '/december/',
    storyLabel: '12월 스토리 읽기',
    placeId: 'osaka-sake-jizake',
    placeLabel: '오사카 명주 보기 →',
  },
  {
    badge: '370년 오사카 초밥의 비밀',
    title: '도쿄가 주먹초밥(니기리)이라면, 오사카는 왜 네모난 ‘판초밥(하코즈시)’일까?',
    summary: '냉장고가 없던 에도 시대, 상인들이 연극을 보거나 귀한 손님에게 선물하기 위해 나무틀(하코)에 초밥과 찐 도미·새우·붕장어를 겹겹이 눌러 담아 보석처럼 썰어낸 예술 초밥입니다.',
    image: '/images/places/sushiman.jpg',
    imageAlt: '오사카 전통 판초밥 하코즈시',
    storyHref: '/stories/chapter-1/',
    storyLabel: '제1장 스토리 읽기',
    placeId: 'sushiman',
    placeLabel: '370년 스시만 보기 →',
  },
  {
    badge: '1925년 대오사카의 정(情)',
    title: '전 세계 오므라이스는 왜 1925년 오사카의 작은 양식당에서 탄생했을까?',
    summary: '소화불량으로 매일 오믈렛과 흰 밥만 시키던 단골손님을 안타깝게 여긴 주방장이 케첩 볶음밥을 얇은 달걀지단으로 감싸 내어준 배려가 오늘날 전 세계가 아는 ‘오므라이스(Omu + Rice)’ 완성형이 되었습니다.',
    image: '/images/places/hokkyokusei-omurice.jpg',
    imageAlt: '1925년 오므라이스 완성형',
    storyHref: '/stories/chapter-2/',
    storyLabel: '제2장 스토리 읽기',
    placeId: 'hokkyokusei',
    placeLabel: '원조 호쿄쿠세이 보기 →',
  },
];

export const homePortalCards: HomePortalCard[] = [
  {
    num: '01',
    href: '/stories/',
    tag: 'STEP 1 · 프롤로그~8장 + 별책',
    highlightClass: 'highlight-story',
    title: '오사카 역사·문화·발명·미식 스토리북',
    description: '천하의 부엌 400년 미식사부터 글리코상·빌리켄·초록 이끼 불상의 비밀, 인류 최초 인스턴트 라면·자동개찰구 발명, 센노 리큐 다도와 안도 다다오 건축까지',
    cta: '이야기 첫 장 펼치기 →',
  },
  {
    num: '02',
    href: '/december/',
    tag: 'STEP 2 · 12월·연말연시 스토리',
    highlightClass: 'highlight-dec',
    title: '12월 & 연말연시 풍습 · 마쿠도',
    description: '짚 감은 술통 ‘코모다루’와 새해 약주 ‘오토소’, 12/31 해넘이 메밀국수 3대 유래, 스미요시 하츠모데, 맥도날드 ‘그라코로’ 한글 발음·음성 주문판',
    cta: '12월 연말연시 스토리 읽기 →',
  },
  {
    num: '03',
    href: '/places/',
    tag: '엄선 미식',
    countKind: 'food',
    title: '오사카 맛집 · 다실 · 디저트 도감',
    description: '스토리 속 원조 노포와 현역 맛집을 모았습니다. 마츠사카규·스키야키, 오므라이스·카레, 판초밥·키츠네·카스 우동, 180년 오뎅·모던야키, 340년 양갱·차',
    cta: '5대 미식 도감 열기 →',
  },
  {
    num: '04',
    href: '/places/?cat=spot',
    tag: '엄선 명소',
    countKind: 'spot',
    title: '명소 · 문화/발명 · 캐릭터/명품 도감',
    description: '미노오 폭포·초록 이끼 불상·분라쿠 인형극·츠텐카쿠 빌리켄·컵누들 발명 박물관, 지브리·우메다 가챠 성지·140년 문구, 오사카 가방·수제 지갑·사카이 식도',
    cta: '4대 명소·명품 도감 열기 →',
  },
  {
    num: '05',
    href: '/survival/',
    tag: '초보 필수',
    title: '공항·교통 생존팁 & 오사카 사투리',
    description: '간사이공항→시내 이동, 지하철 컨택리스·택시 요령, 2026.11 면세 리펀드·숙박세·현금·라커·비상연락처, 원어민 음성 사투리 & 대표 사진 명소',
    cta: '생존 가이드 보기 →',
  },
  {
    num: '06',
    href: '/picks/',
    tag: '동선 자동정리',
    title: '내 찜 바구니 & 링크 공유',
    description: '마음에 드는 가게의 하트(♥)를 누르면 난바·신사이바시·우메다 권역별로 동선이 자동 정리되며 링크 하나로 바로 공유할 수 있습니다.',
    cta: '내 찜 바구니 열기 →',
  },
];
