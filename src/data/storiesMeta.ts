export interface StoryChapterMeta {
  shortTab: string;
  heroImg: string;
  subheadings: string[];
  paraPhotos: { img: string; caption: string }[];
}

export const chapterMeta: Record<string, StoryChapterMeta> = {
  'prologue': {
    shortTab: '프롤로그 · 천하의 부엌',
    heroImg: '/images/city/hero-osaka.jpg',
    subheadings: [
      '“먹다가 집안이 거덜 난다” — 쿠이다오레(食い倒れ)의 탄생',
      '400년 전 전국의 산해진미가 모인 물길, 천하의 부엌',
      '체면의 도쿄 무사(사무라이) vs 실속의 오사카 상인(초닌)',
      '내 혀가 납득하는 진짜 맛에만 지갑을 여는 실리주의'
    ],
    paraPhotos: [
      { img: '/images/city/district-minami.jpg', caption: '400년 전 운하 개척으로 시작되어 오늘날까지 불야성을 이루는 미식의 심장 도톤보리' },
      { img: '/images/city/district-chuo.jpg', caption: '도요토미 히데요시가 세운 오사카성과 사통팔달의 수로가 만든 ‘천하의 부엌’' },
      { img: '/images/places/kuromon-market.jpg', caption: '체면보다 재료 본연의 신선함과 실속을 최우선으로 여기는 오사카 상인들의 시장 문화' },
      { img: '/images/places/harijyu.jpg', caption: '큰 거래를 성사시키고 하루의 노고를 위로하던 오사카 상인들의 최고급 전골 요리' }
    ]
  },
  'chapter-1': {
    shortTab: '1장 · 에도 시대 상인',
    heroImg: '/images/places/matsubaya.jpg',
    subheadings: [
      '도쿄의 진간장 국물 vs 오사카의 맑은 홋카이도 다시마 국물',
      '1893년 키츠네 우동의 탄생과 180년 씨육수 관서풍 오뎅',
      '바쁜 상인의 지혜: 네모난 판초밥(하코즈시·바테라)과 숯불 마무시 장어',
      '다도 성인 센노 리큐의 차(茶)와 340년 양갱·부부 단팥죽·명주'
    ],
    paraPhotos: [
      { img: '/images/places/oguraya-yamamoto.jpg', caption: '북방 무역선(키타마에부네)이 오사카 항구로 실어 나른 최상급 홋카이도 천연 다시마와 시오콘부' },
      { img: '/images/places/dotonbori-imai.jpg', caption: '달콤한 유부를 우동 위에 얹어 먹기 시작한 오사카 명물 키츠네 우동과 황금빛 다시 국물' },
      { img: '/images/places/sushiman.jpg', caption: '나무틀에 도미·새우·붕장어·고등어를 눌러 담아 모자이크 보석처럼 썰어낸 오사카 판초밥(하코즈시)' },
      { img: '/images/places/tsuruya-hachiman.jpg', caption: '오사카 상인들의 다도 문화를 꽃피운 340년 전통의 오사카 양갱과 화과자' }
    ]
  },
  'chapter-2': {
    shortTab: '2장 · 1920년대 경양식',
    heroImg: '/images/places/hokkyokusei.jpg',
    subheadings: [
      '도쿄를 제치고 일본 인구·경제 1위에 오른 ‘대오사카 시대’',
      '서양 요리에 오사카의 정을 입힌 ‘요쇼쿠(일본식 경양식)’',
      '1925년 위장 약한 단골을 위한 배려, 세계 최초 오므라이스의 탄생',
      '날계란 비빔 카레·암소 와규 스키야키·호일 함박·클래식 킷사텐'
    ],
    paraPhotos: [
      { img: '/images/places/nakanoshima-culture.jpg', caption: '1920년대 도쿄를 추월해 세계 6대 대도시로 도약했던 ‘대오사카(大大阪) 시대’의 나카노시마 중앙공회당' },
      { img: '/images/places/touyou-tei.jpg', caption: '서양의 스테이크와 스튜를 일본인의 입맛에 맞게 재해석한 은박지 호일 함박스테이크' },
      { img: '/images/places/hokkyokusei-omurice.jpg', caption: '위장이 약해 오믈렛과 밥만 먹던 단골손님을 위해 1925년 탄생한 세계 최초의 오므라이스' },
      { img: '/images/places/jiyuken.jpg', caption: '식지 않도록 밥에 카레를 미리 비벼 내고 날계란을 얹어준 1910년 창업 원조 명물 카레' }
    ]
  },
  'chapter-3': {
    shortTab: '3장 · 전후 서민 소울푸드',
    heroImg: '/images/places/botejyu-honten.jpg',
    subheadings: [
      '잿더미 속에서 다시 피어난 만자이(만담) 극장가의 웃음과 연기',
      '“아지매, 우동 면 빼고 고기 국물만 주이소!” — 해장국 니쿠스이',
      '모던야키와 마요네즈 혁명, 소 곱창 튀김 카스 우동, 쿠시카츠와 551 만두',
      '참복 요리의 대중화와 도톤보리 움직이는 대게 간판의 쇼맨십'
    ],
    paraPhotos: [
      { img: '/images/city/district-tennoji.jpg', caption: '전후 폐허 속에서 서민들의 유머와 활력으로 다시 일어난 난바·신세카이 골목' },
      { img: '/images/places/chitose.jpg', caption: '숙취에 시달리던 만담 개그맨의 한마디로 해장국 ‘니쿠스이’를 탄생시킨 난바 〈치토세 본점〉의 노렌' },
      { img: '/images/places/botejyu-honten.jpg', caption: '배고픈 종업원 식사에서 탄생한 ‘모던야키(야키소바 넣은 오코노미야키)’와 화이트 마요네즈의 혁명' },
      { img: '/images/places/kani-doraku.jpg', caption: '오사카 특유의 유쾌한 쇼맨십과 미식 문화를 상징하는 도톤보리의 움직이는 대게 간판' }
    ]
  },
  'chapter-4': {
    shortTab: '4장 · 현대 미식 & 야식학',
    heroImg: '/images/places/gyukatsu-motomura.jpg',
    subheadings: [
      '1958년 맥주 공장 컨베이어 벨트에서 발명된 ‘세계 최초 회전초밥’',
      '미니 화로 규카츠, 프렌치 셰프의 배추 라멘, 2m 거대 주걱 화로구이',
      '편의점 컵라면 ‘닛신 돈베이’ 옆면의 비밀: 서일본(W) vs 동일본(E)',
      '12월 겨울 한정 맥도날드 ‘그라코로’와 천공 정원 온천 후 병우유 한 잔'
    ],
    paraPhotos: [
      { img: '/images/places/kaitenzushi-belt.jpg', caption: '1958년 아사히 맥주 공장의 컨베이어 벨트에서 영감을 얻어 오사카에서 세계 최초로 발명된 회전초밥 레일' },
      { img: '/images/places/kamukura-ramen.jpg', caption: '프렌치 콘소메 기법으로 배추의 달큰한 감칠맛을 뽑아낸 오사카 소울 라멘과 1인 미니화로 규카츠' },
      { img: '/images/places/rikuro-ojisan.jpg', caption: '종소리와 함께 갓 구워져 나와 하단에 건포도가 박힌 리쿠로 오지상 구름 치즈케이크' },
      { img: '/images/places/soraniwa-onsen.jpg', caption: '16세기 오사카 거리를 재현한 천공 정원 온천과 목욕 후 마시는 차가운 유리병 우유의 로망' }
    ]
  },
  'chapter-5': {
    shortTab: '5장 · 숨은 골목 & 축제',
    heroImg: '/images/places/minoh-waterfall.jpg',
    subheadings: [
      '화려한 네온사인 뒤편에 숨은 오사카의 고즈넉한 시간과 자연',
      '1,300년 전 수련승의 간식 ‘단풍잎 튀김’을 파는 미노오 폭포 산책길',
      '전쟁의 화마를 기적처럼 피한 1920년대 목조 골목, 나카자키초',
      '고려청자 미술관 나카노시마와 1,800년 역사의 스미요시 신년 축제'
    ],
    paraPhotos: [
      { img: '/images/places/karahori-len.jpg', caption: '오사카 원래의 언덕 지형과 100년 전 목조 가옥이 그대로 살아 숨 쉬는 가라호리 골목 풍경' },
      { img: '/images/places/momiji-tempura.jpg', caption: '미노오 폭포 계곡길에서 1년간 소금에 절인 진짜 단풍잎을 달콤한 반죽에 튀겨 파는 세계 유일의 모미지 덴푸라' },
      { img: '/images/places/nakazakicho.jpg', caption: '제2차 세계대전 공습에서 기적적으로 살아남아 공방과 레트로 카페가 된 1920년대 목조 마을 나카자키초' },
      { img: '/images/places/sumiyoshi-taisha-hatsumode.jpg', caption: '연말연시 230만 명이 찾아 붉은 무지개다리(타이코바시)를 건너며 새해 소원을 비는 1,800년 고찰 스미요시 타이샤' }
    ]
  },
  'chapter-6': {
    shortTab: '6장 · 장인 명품 & 로컬 브랜드',
    heroImg: '/images/places/tenma-kiriko.jpg',
    subheadings: [
      '전국시대 조총과 일본도를 벼리던 대장장이 도시, 사카이(堺)의 주방칼',
      '술과 차의 맛을 돋우는 나니와 주석기(스즈키)·덴마 키리코·센슈 타올',
      'Made in Osaka 로컬 가방(마스터피스)·수제 가죽지갑(무네카와)·140년 문구',
      '“집안을 일으킨다(興す)” 220년 전통과자 오코시·G20 와요·백화점 명과'
    ],
    paraPhotos: [
      { img: '/images/places/sakai-knives.jpg', caption: '일본 프로 셰프의 90%가 사용하며 장인이 수작업으로 벼려낸 600년 전통 사카이 단조 화식도(和包丁)' },
      { img: '/images/places/naniwa-suzuki.jpg', caption: '물이 정화되고 술과 차의 잡미를 없애주는 오사카 국가 지정 전통공예 나니와 주석기(大阪浪華錫器)' },
      { img: '/images/places/masterpiece-osaka.jpg', caption: '오사카 자체 공방 장인들이 만드는 로컬 가방 브랜드 마스터피스 플래그십 스토어' },
      { img: '/images/places/amidaike-daikoku.jpg', caption: '출세와 번창을 기원하며 1805년부터 선물하던 오사카 전통 쌀강정 오코시와 G20 공식 선물 와요' }
    ]
  },
  'chapter-7': {
    shortTab: '7장 · 거리 미스터리 & 세계 최초 발명품',
    heroImg: '/images/places/cupnoodles-museum-ikeda.jpg',
    subheadings: [
      '굴 삶은 국물에서 탄생한 ‘글리코 러닝맨’과 상인이 사재로 판 인공 운하 도톤보리',
      '1945년 공습 불바다에서 홀로 살아남은 호젠지 사찰 ‘초록 이끼 부동명왕’',
      '미국 화가의 꿈에서 태어나 발바닥이 닳도록 사랑받는 신세카이 복신 ‘빌리켄’',
      '인스턴트 라면·자동개찰구·캡슐호텔·회전초밥 — 인류의 일상을 바꾼 오사카 발명품'
    ],
    paraPhotos: [
      { img: '/images/city/hero-osaka.jpg', caption: '1612년 야스이 도톤이 사재로 개척한 인공 운하 도톤보리와 300m 트랙을 질주하는 글리코 러닝맨' },
      { img: '/images/places/hozenji-bunraku.jpg', caption: '전쟁의 잿더미 속에서 홀로 살아남아 80년간 참배객들이 끼얹은 물줄기에 초록 이끼 갑옷을 입은 미즈카케 후도손' },
      { img: '/images/places/tsutenkaku-billiken.jpg', caption: '1912년 파리 에펠탑을 모티브로 세운 츠텐카쿠와 발바닥을 간지럽히면 소원을 들어주는 빌리켄' },
      { img: '/images/places/cupnoodles-museum-ikeda.jpg', caption: '1958년 오사카 이케다시의 작은 뒷마당 오두막에서 인류 최초의 인스턴트 라면을 발명한 컵누들 뮤지엄 오사카 이케다' }
    ]
  },
  'chapter-8': {
    shortTab: '8장 · 다도 혁명 · 건축 · 분라쿠 예술혼',
    heroImg: '/images/places/nakanoshima-culture.jpg',
    subheadings: [
      '도요토미 히데요시의 황금 다실에 맞선 사카이 상인 센노 리큐의 ‘약 한 평(다다미 2장) 흙벽 다실’',
      '전 재산을 기부해 세운 나카노시마 중앙공회당과 복서 출신 건축가 안도 다다오의 ‘푸른 사과’',
      '인형 하나에 세 명의 장인이 영혼을 불어넣는 유네스코 무형유산 ‘분라쿠(文楽)’',
      '오사카 목욕탕(센토) 욕조의 비밀과 목욕 후 허리에 손을 얹고 마시는 병우유'
    ],
    paraPhotos: [
      { img: '/images/places/wad-cafe.jpg', caption: '“다실 안에서는 장군도 상인도 평등하다” — 오사카 사카이 상인 센노 리큐가 완성한 와비사비 다도의 정신' },
      { img: '/images/places/nakanoshima-culture.jpg', caption: '주식 중개인 이와모토 에이노스케가 전 재산을 오사카 시민에게 기부해 세운 1918년 나카노시마 중앙공회당과 안도 다다오 건축' },
      { img: '/images/places/hozenji-bunraku.jpg', caption: '1684년 도톤보리에서 시작되어 유네스코 인류무형문화유산으로 등재된 3인 조종 인형극 분라쿠와 호젠지 골목' },
      { img: '/images/places/soraniwa-onsen.jpg', caption: '이웃과 걸터앉아 담소를 나누던 오사카 목욕탕 문화와 목욕 후 마시는 얼음장 같은 유리병 우유' }
    ]
  }
};
