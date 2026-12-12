import { z } from 'zod';

const nonEmpty = z.string().trim().min(1);
const imagePath = z.string().regex(/^\/images\/.+\.(jpg|jpeg|png|webp)$/i, '이미지 경로는 /images/... 형식이어야 합니다.');

export const CompanionTypeSchema = z.enum(['family', 'youth', 'adult', 'solo']);
export const AreaTypeSchema = z.enum(['namba', 'shinsaibashi', 'umeda', 'other']);
export const CategoryTypeSchema = z.enum([
  'beef',
  'curry',
  'noodle',
  'bento',
  'cafe',
  'spot',
  'craft',
]);

export const SurvivalBadgeSchema = z
  .object({
    label: nonEmpty,
    type: z.enum(['seat', 'wait', 'cash', 'time', 'age', 'notice', 'hack']),
    tooltip: z.string().optional(),
  })
  .strict();

export const FingerOrderItemSchema = z
  .object({
    nameJa: nonEmpty,
    nameKo: nonEmpty,
    price: z.string().optional(),
  })
  .strict();

export const PlaceSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/, '장소 ID는 영소문자·숫자·하이픈만 허용합니다.'),
    nameKo: nonEmpty,
    nameJa: nonEmpty,
    nameKana: nonEmpty,
    branchKo: z.string(),
    branchJa: z.string(),
    category: CategoryTypeSchema,
    categoryLabel: nonEmpty,
    area: AreaTypeSchema,
    areaLabel: nonEmpty,
    companions: z.array(CompanionTypeSchema).min(1),
    badges: z.array(nonEmpty),
    survivalBadges: z.array(SurvivalBadgeSchema),
    station: nonEmpty,
    rating: z.number().min(1).max(5),
    priceRange: nonEmpty,
    signatureMenu: nonEmpty,
    story: nonEmpty,
    tip: nonEmpty,
    addressJa: nonEmpty,
    addressKo: nonEmpty,
    phone: z.string(),
    openHours: nonEmpty,
    googleQuery: nonEmpty,
    officialUrl: z.url({ protocol: /^https?$/ }).optional(),
    image: imagePath,
    taxiNote: z.string().optional(),
    fingerOrderItems: z.array(FingerOrderItemSchema).optional(),
  })
  .strict();

export const StoryChapterSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    number: nonEmpty,
    title: nonEmpty,
    subtitle: nonEmpty,
    period: nonEmpty,
    lead: nonEmpty,
    content: z.array(nonEmpty).min(1),
    quote: z
      .object({
        text: nonEmpty,
        author: nonEmpty,
      })
      .strict()
      .optional(),
    featuredPlaceIds: z.array(nonEmpty),
  })
  .strict();

export const StoryChapterMetaSchema = z
  .object({
    shortTab: nonEmpty,
    heroImg: imagePath,
    subheadings: z.array(nonEmpty).min(1),
    paraPhotos: z.array(
      z
        .object({
          img: imagePath,
          caption: nonEmpty,
        })
        .strict()
    ),
  })
  .strict();

export const DialectItemSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    phraseJa: nonEmpty,
    phraseKana: nonEmpty,
    pronounceKo: nonEmpty,
    meaningKo: nonEmpty,
    originKo: nonEmpty,
    exampleJa: nonEmpty,
    exampleKo: nonEmpty,
    tag: z.enum(['인사', '감탄', '식당', '쇼핑', '대화']),
  })
  .strict();

export const MediaWorkSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    category: z.enum(['영화', '애니메이션', '소설', '할리우드 영화']),
    titleKo: nonEmpty,
    titleJa: nonEmpty,
    authorOrDirector: nonEmpty,
    releaseYear: nonEmpty,
    locationKo: nonEmpty,
    description: nonEmpty,
    quoteOrScene: nonEmpty,
    image: imagePath,
    placeId: nonEmpty.optional(),
    placeLabel: nonEmpty.optional(),
  })
  .strict();

export const PhotoSpotSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    titleKo: nonEmpty,
    locationKo: nonEmpty,
    bestTime: nonEmpty,
    tip: nonEmpty,
    sceneDesc: nonEmpty,
    image: imagePath,
    placeId: nonEmpty.optional(),
    placeLabel: nonEmpty.optional(),
  })
  .strict();

export const SpecialThemeSchema = z
  .object({
    titleKo: nonEmpty,
    subtitle: nonEmpty,
    content: nonEmpty,
    image: imagePath,
    placeId: nonEmpty.optional(),
    placeLabel: nonEmpty.optional(),
  })
  .strict();

export const CityStatsSchema = z
  .object({
    label: nonEmpty,
    osakaCity: nonEmpty,
    osakaPrefecture: nonEmpty,
    busanCompare: nonEmpty,
    note: nonEmpty,
  })
  .strict();

export const BusanComparisonSchema = z
  .object({
    title: nonEmpty,
    summary: nonEmpty,
    heroImage: imagePath,
    stats: z.array(CityStatsSchema).min(1),
  })
  .strict();

export const CityDistrictSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    nameKo: nonEmpty,
    nameJa: nonEmpty,
    characterKo: nonEmpty,
    highlights: z.array(nonEmpty).min(1),
    subwayStations: z.array(nonEmpty).min(1),
    description: nonEmpty,
    image: imagePath,
    googleQuery: nonEmpty,
    jumpTab: z.enum(['explore', 'spots']),
    jumpFilter: nonEmpty,
    jumpLabel: nonEmpty,
  })
  .strict();

export const StoryTeaserSchema = z
  .object({
    badge: nonEmpty,
    title: nonEmpty,
    summary: nonEmpty,
    image: imagePath,
    imageAlt: nonEmpty,
    storyHref: z.string().regex(/^\/[a-z0-9/-]*\/$/),
    storyLabel: nonEmpty,
    placeId: nonEmpty,
    placeLabel: nonEmpty,
  })
  .strict();

export const TraditionalMarketSchema = z
  .object({
    nameKo: nonEmpty,
    nameJa: nonEmpty,
    historyKo: nonEmpty,
    featuresKo: nonEmpty,
    signatureFoods: z.array(nonEmpty).min(1),
    access: nonEmpty,
    image: imagePath,
    googleQuery: nonEmpty,
    placeId: nonEmpty.optional(),
    placeLabel: nonEmpty.optional(),
  })
  .strict();

export const SpecialtyItemSchema = z
  .object({
    nameKo: nonEmpty,
    nameJa: nonEmpty,
    category: nonEmpty,
    descriptionKo: nonEmpty,
    originArea: nonEmpty,
    tip: nonEmpty,
    image: imagePath,
    placeId: nonEmpty.optional(),
    placeLabel: nonEmpty.optional(),
  })
  .strict();

export const AirportRouteSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    nameKo: nonEmpty,
    targetDestination: nonEmpty,
    duration: nonEmpty,
    price: nonEmpty,
    features: z.array(nonEmpty).min(1),
    recommendFor: nonEmpty,
  })
  .strict();

export const TransitTipSchema = z
  .object({
    category: z.enum(['subway', 'bus', 'taxi']),
    titleKo: nonEmpty,
    tips: z
      .array(
        z
          .object({
            title: nonEmpty,
            desc: nonEmpty,
            warning: z.boolean().optional(),
          })
          .strict()
      )
      .min(1),
  })
  .strict();

export const SignboardItemSchema = z
  .object({
    kanji: nonEmpty,
    kana: nonEmpty,
    pronounceKo: nonEmpty,
    meaningKo: nonEmpty,
    usageContext: nonEmpty,
    colorType: z.enum(['green', 'red', 'yellow', 'blue']),
  })
  .strict();

export const EtiquetteRuleSchema = z
  .object({
    num: z.number().int().positive(),
    titleKo: nonEmpty,
    ruleJa: nonEmpty.optional(),
    summary: nonEmpty,
    detailedGuide: nonEmpty,
  })
  .strict();

export const McdMenuItemSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    badge: nonEmpty,
    nameKo: nonEmpty,
    nameJa: nonEmpty,
    pronounce: nonEmpty,
    price: nonEmpty,
    period: nonEmpty,
    image: imagePath,
    story: nonEmpty,
    orderKo: nonEmpty,
    orderPronounce: nonEmpty,
    orderJa: nonEmpty,
  })
  .strict();

export const DecemberStorySchema = z
  .object({
    num: nonEmpty,
    kicker: nonEmpty,
    title: nonEmpty,
    subtitle: nonEmpty,
    image: imagePath,
    imageCaption: nonEmpty,
    paragraphs: z.array(nonEmpty).min(1),
    actionTip: nonEmpty,
    relatedPlaceIds: z.array(nonEmpty).min(1),
  })
  .strict();

export const ShowCardEntrancePhraseSchema = z
  .object({
    badge: nonEmpty,
    highlight: z.boolean().optional(),
    phraseJa: nonEmpty,
    pronounceKo: nonEmpty,
    meaningKo: nonEmpty,
    note: nonEmpty.optional(),
  })
  .strict();

export const ShowCardOrderOptionSchema = z
  .object({
    textJa: nonEmpty,
    textKo: nonEmpty,
  })
  .strict();

export const IlluminationHighlightSchema = z
  .object({
    badge: nonEmpty,
    title: nonEmpty,
    description: nonEmpty,
    placeId: nonEmpty.optional(),
    placeLabel: nonEmpty.optional(),
  })
  .strict();

export const HomePortalCardSchema = z
  .object({
    num: nonEmpty,
    href: z.string().regex(/^\/[a-z0-9/?=&-]*$/),
    tag: nonEmpty,
    countKind: z.enum(['food', 'spot']).optional(),
    highlightClass: z.enum(['highlight-story', 'highlight-dec']).optional(),
    title: nonEmpty,
    description: nonEmpty,
    cta: nonEmpty,
  })
  .strict();

export const CatalogSectionDefSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    group: z.enum(['food', 'spot']),
    num: nonEmpty,
    shortChip: nonEmpty,
    storyChapterId: nonEmpty,
    storyImage: imagePath,
    storyCaption: nonEmpty,
    titleKo: nonEmpty,
    titleJa: nonEmpty,
    subtitle: nonEmpty,
    description: nonEmpty,
    tip: nonEmpty,
    categoryFilter: CategoryTypeSchema.optional(),
    placeIds: z.array(nonEmpty).min(1).optional(),
  })
  .strict()
  .refine((v) => Boolean(v.categoryFilter) !== Boolean(v.placeIds), {
    message: 'categoryFilter 또는 placeIds 중 정확히 하나만 지정해야 합니다.',
  });

// Zod 스키마 단일 정본(SSOT)에서 파생한 도메인 타입
export type CompanionType = z.infer<typeof CompanionTypeSchema>;
export type AreaType = z.infer<typeof AreaTypeSchema>;
export type CategoryType = z.infer<typeof CategoryTypeSchema>;
export type SurvivalBadge = z.infer<typeof SurvivalBadgeSchema>;
export type FingerOrderItem = z.infer<typeof FingerOrderItemSchema>;
export type Place = z.infer<typeof PlaceSchema>;
export type StoryChapter = z.infer<typeof StoryChapterSchema>;
export type StoryChapterMeta = z.infer<typeof StoryChapterMetaSchema>;
export type DialectItem = z.infer<typeof DialectItemSchema>;
export type MediaWork = z.infer<typeof MediaWorkSchema>;
export type PhotoSpot = z.infer<typeof PhotoSpotSchema>;
export type SpecialTheme = z.infer<typeof SpecialThemeSchema>;
export type CityStats = z.infer<typeof CityStatsSchema>;
export type BusanComparison = z.infer<typeof BusanComparisonSchema>;
export type CityDistrict = z.infer<typeof CityDistrictSchema>;
export type StoryTeaser = z.infer<typeof StoryTeaserSchema>;
export type TraditionalMarket = z.infer<typeof TraditionalMarketSchema>;
export type SpecialtyItem = z.infer<typeof SpecialtyItemSchema>;
export type AirportRoute = z.infer<typeof AirportRouteSchema>;
export type TransitTip = z.infer<typeof TransitTipSchema>;
export type SignboardItem = z.infer<typeof SignboardItemSchema>;
export type EtiquetteRule = z.infer<typeof EtiquetteRuleSchema>;
export type McdMenuItem = z.infer<typeof McdMenuItemSchema>;
export type DecemberStory = z.infer<typeof DecemberStorySchema>;
export type CatalogSectionDef = z.infer<typeof CatalogSectionDefSchema>;
export type ShowCardEntrancePhrase = z.infer<typeof ShowCardEntrancePhraseSchema>;
export type ShowCardOrderOption = z.infer<typeof ShowCardOrderOptionSchema>;
export type IlluminationHighlight = z.infer<typeof IlluminationHighlightSchema>;
export type HomePortalCard = z.infer<typeof HomePortalCardSchema>;
