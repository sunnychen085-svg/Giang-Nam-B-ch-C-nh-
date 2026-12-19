import type {
  BuildingKind,
  Character,
  CharacterAnecdote,
  CharacterGrades,
  CharacterStats,
  CityId,
  CityInfo,
  RarityTier,
  Relationship,
  RelationType,
  SpecialtyKey,
  WikiBuilding,
  WikiItem,
  WikiTreasure,
} from '../types';
import { VI_CHAR_MAP } from './viNamesMap';
import rawWikiRoster from './wikiRoster.json';
import rawWikiTreasures from './wikiTreasures.json';
import rawWikiItems from './wikiItems.json';
import rawWikiCharImages from './wikiCharImages.json';
import rawWikiBuildings from './wikiBuildings.json';
import rawViFullTranslations from './viFullTranslations.json';
import rawViStoriesTranslations from './viStoriesTranslations.json';
import rawViBuildingStories from './viBuildingStories.json';
import {
  getCategoryVi,
  getItemNameVi,
  hasRemainingCjk,
  translateGameTextVi,
} from '../utils/viTranslator';
import {
  buildTreasureRecommendations,
  getBuildingNameVi,
  getTreasureNameVi,
  resolveProductMetadata,
  toProxiedWikiImage,
  translateBuildingUsageVi,
} from '../utils/wikiEnricher';

interface ViFullTranslations {
  relationQuotes: Record<string, string>;
  charInfo: Record<
    string,
    {
      talentNameVi?: string;
      bioVi?: string;
      entrancePoemVi?: string;
      appearanceVi?: string;
      booksVi?: string;
      quotesVi?: string[];
    }
  >;
  treasures: Record<
    string,
    {
      nameVi?: string;
      talentNameVi?: string;
      descVi?: string;
    }
  >;
  items: Record<
    string,
    {
      nameVi?: string;
      descVi?: string;
    }
  >;
  buildings: Record<
    string,
    {
      nameVi?: string;
      usageVi?: string;
      descVi?: string;
    }
  >;
}

const VI_FULL = rawViFullTranslations as ViFullTranslations;

interface ViStoryTranslationEntry {
  storyVi?: string;
  anecdotesVi?: Array<{ titleVi: string; contentVi: string }>;
}

const VI_STORIES = rawViStoriesTranslations as Record<string, ViStoryTranslationEntry>;

interface RawWikiEntry {
  title: string;
  nameZh: string;
  rarity: RarityTier;
  stats: CharacterStats;
  initialStats?: Partial<CharacterStats>;
  grades?: CharacterGrades;
  talentName: string;
  talentDesc: string;
  talentTiers?: Record<string, string>;
  books?: string;
  entrancePoem?: string;
  appearance?: string;
  treasure: string;
  bio: string;
  story?: string;
  anecdotes?: CharacterAnecdote[];
  quotes?: string[];
  quote: string;
  relations: Array<{ targetZh: string; quoteZh: string }>;
}

interface RawWikiTreasure {
  nameZh: string;
  rarity: RarityTier;
  ownerZh: string;
  stats50: Partial<CharacterStats>;
  talentNameZh: string;
  talent40Zh: string;
  exclusiveTalent40Zh: string;
  descZh: string;
  imageUrl?: string;
}

interface RawWikiItem {
  nameZh: string;
  kind: 'product' | 'exploration';
  categoryZh: string;
  rarity: RarityTier;
  obtainZh: string;
  descZh: string;
  imageUrl?: string;
}

interface RawWikiCharImageEntry {
  portrait?: string;
  chibi?: string;
  avatar?: string;
}

interface RawWikiBuilding {
  nameZh: string;
  kind: BuildingKind;
  rarity: RarityTier;
  size: string;
  prosperity?: number;
  environment?: number;
  productZh: string;
  usageZh: string;
  descZh: string;
  cities: CityId[];
  imageUrl?: string;
  unlockLevel?: number;
  prefectureLevel?: number;
}

export const CITIES: CityInfo[] = [
  {
    id: 'yingtian',
    nameVi: 'Ứng Thiên Phủ',
    nameZh: '应天府',
    regionGroup: 'prefecture',
    needsResidents: true,
    unlockConditionVi: 'Thành khởi đầu (Cấp 1)',
    taglineVi: 'Kinh đô khởi đầu · Tổng hợp sản xuất & Thám hiểm',
    specialtyVi: 'Nông mục cơ bản, công trình tổng hợp, Phủ Đệ và Đào Hoa Thôn.',
    keyIndustries: ['Ruộng lúa & Nông mục', 'Thư cục & Điêu khắc', 'Thám hiểm dịch trạm', 'Phủ đệ & Gia viên'],
    recommendedStats: ['farming', 'adventure', 'construction'],
    strategyVi:
      'Thành khởi đầu có nhịp độ công việc dày đặc nhất. Nên giữ nhóm thám hiểm mạnh (Từ Hà Khách, Lý Bạch), nông mục chủ lực (Lý Thời Trân), nhóm Minh sơ khai quốc (Chu Nguyên Chương, Mã Tú Anh, Lưu Bá Ôn, Từ Đạt) và Dương Gia Tướng.',
    imageUrl: '/src/assets/images/jiangnan_ink_scroll_banner_1797562307646.jpg',
    anchorX: 0.18,
    anchorY: 0.28,
  },
  {
    id: 'suzhou',
    nameVi: 'Tô Châu Phủ',
    nameZh: '苏州府',
    regionGroup: 'prefecture',
    needsResidents: true,
    unlockConditionVi: 'Hoàn thành thám hiểm Ứng Thiên · Ứng Thiên Thành Giao',
    taglineVi: 'Đệ nhất tơ lụa · Tụ hội Tứ Đại Tài Tử Giang Nam',
    specialtyVi: 'Dệt lụa, thêu gấm, sản xuất tơ tằm và xây dựng viên lâm.',
    keyIndustries: ['Tơ tằm & Dệt lụa', 'Thêu gấm Tô Châu', 'Xây dựng viên lâm', 'Chế tác tinh xảo'],
    recommendedStats: ['construction', 'crafting', 'finance'],
    strategyVi:
      'Quê hương của Ngô Môn Tứ Gia và Tứ Đại Tài Tử. Đặt Văn Trưng Minh cùng Ngô Lê, Văn Hán Nho, Văn Thục kết hợp Đường Bá Hổ, Chúc Chi Sơn, Từ Trinh Khanh, Lâm Nô Nhi, Kế Thành và cặp Can Tương – Mạc Tà.',
    imageUrl: '/src/assets/images/jiangnan_suzhou_canal_1797562306985.jpg',
    anchorX: 0.42,
    anchorY: 0.22,
  },
  {
    id: 'hangzhou',
    nameVi: 'Hàng Châu Phủ',
    nameZh: '杭州府',
    regionGroup: 'prefecture',
    needsResidents: true,
    unlockConditionVi: 'Đạt mốc cấp độ & hoàn thành thám hiểm Tô Châu',
    taglineVi: 'Thủ phủ Thương Trạm · Lý tài & Tây Hồ yên vũ',
    specialtyVi: 'Hệ thống Thương Trạm (商栈) sinh đồng tiền lớn nhất, trà Long Tỉnh và quạt giấy.',
    keyIndustries: ['Thương Trạm', 'Trà lá & Quạt giấy', 'Y quán Tây Hồ', 'Dược liệu & Thủ công'],
    recommendedStats: ['finance', 'crafting'],
    strategyVi:
      'Nguồn thu đồng tiền cốt lõi của toàn bản đồ. Ưu tiên cao thủ Lý tài như Lý Thanh Chiếu, Triệu Minh Thành, Thẩm Chu, Cừu Anh, Trương Trạch Đoan, bộ ba Bạch Xà Truyện, nhà họ Tô (Tô Thức – Tô Triệt – Tô Tiểu Muội) và cặp Triệu Mạnh Phủ – Quản Đạo Thăng.',
    imageUrl: '/src/assets/images/jiangnan_hangzhou_lake_1797562307750.jpg',
    anchorX: 0.67,
    anchorY: 0.24,
  },
  {
    id: 'songjiang',
    nameVi: 'Tùng Giang Phủ',
    nameZh: '松江府',
    regionGroup: 'prefecture',
    needsResidents: true,
    unlockConditionVi: 'Đạt cấp Tri Phủ 37 & hoàn thành thám hiểm Hàng Châu',
    taglineVi: 'Hải cảng Diêm Dẫn · Bông Hắc Hạch & Kháng Oa',
    specialtyVi: 'Khai thác muối biển (Diêm Dẫn), bông Hắc Hạch, dệt vải và phòng tuyến chống Oa khấu.',
    keyIndustries: ['Ruộng muối & Thương muối', 'Bông Hắc Hạch', 'Đóng tàu & Hàng hải', 'Phòng tuyến kháng Oa'],
    recommendedStats: ['farming', 'crafting', 'adventure'],
    strategyVi:
      'Thành ven biển có cơ chế muối và kháng Oa đặc thù. Nhất định bố trí Hoàng Đạo Bà, Thích Kế Quang & Vương Như Nhất, Đổng Kỳ Xương & Đổng Phu Nhân, Từ Quang Khải & Lợi Mã Đậu, Lục Thâm và đội hàng hải Chu Đệ – Trịnh Hòa.',
    anchorX: 0.85,
    anchorY: 0.44,
  },
  {
    id: 'huizhou',
    nameVi: 'Huy Châu Phủ',
    nameZh: '徽州府',
    regionGroup: 'prefecture',
    needsResidents: true,
    unlockConditionVi: 'Đạt cấp Tri Phủ 47 & hoàn thành nhiệm vụ Tùng Giang',
    taglineVi: 'Huy Thương độc quyền · Văn Phòng Tứ Bảo',
    specialtyVi: 'Gia tộc Huy Thương, bút mực giấy nghiên, tre trúc, sơn ta và trà núi.',
    keyIndustries: ['Gia tộc Huy Thương', 'Mực Huy & Giấy Tuyên', 'Rừng tre & Sơn ta', 'Nghiên đá & Khắc gỗ'],
    recommendedStats: ['finance', 'crafting', 'farming'],
    strategyVi:
      'Đòi hỏi lực lượng đồng đều cả Lý tài – Chế tác – Nông mục để vận hành gia tộc Huy Thương. Trình Đại Vị là hạt nhân Huy Thương, kết hợp Tống Ứng Tinh – Tống Ứng Thăng, Vương Trinh, Đào Uyên Minh và Tiểu Man.',
    anchorX: 0.18,
    anchorY: 0.72,
  },
  {
    id: 'yangzhou',
    nameVi: 'Dương Châu Phủ',
    nameZh: '扬州府',
    regionGroup: 'prefecture',
    needsResidents: true,
    unlockConditionVi: 'Hoàn thành mốc phát triển Huy Châu & mở bến Tào Vận',
    taglineVi: 'Tào vận Đại Vận Hà · Muối mậu dịch & Ngọc điêu',
    specialtyVi: 'Vận chuyển Tào Vận, chế tác ngọc điêu, sơn mài và giao thương Bắc Nam.',
    keyIndustries: ['Tào vận đường thủy', 'Chế tác ngọc & Sơn mài', 'Hội họa & Thi ca', 'Mậu dịch muối'],
    recommendedStats: ['finance', 'adventure', 'crafting'],
    strategyVi:
      'Cửa ngõ giao thương lớn dọc Đại Vận Hà. Phù hợp với cụm Khai Phong Phủ (Bao Chửng, Triển Chiêu, Công Tôn Sách, Bạch Ngọc Đường), Đỗ Mục – Lý Thương Ẩn, Lưu Vũ Tích và Địch Nhân Kiệt.',
    anchorX: 0.42,
    anchorY: 0.56,
  },
  {
    id: 'shaoxing',
    nameVi: 'Thiệu Hưng Phủ',
    nameZh: '绍兴府',
    regionGroup: 'prefecture',
    needsResidents: true,
    unlockConditionVi: 'Hoàn thành tuyến Tào Vận Dương Châu mở sang Việt Châu',
    taglineVi: 'Thủy hương Hoàng Tửu · Lan Đình Thư Pháp & Lương Chúc',
    specialtyVi: 'Ủ rượu Hoàng Tửu, trân châu, giấy lụa và nghệ thuật thư họa – hí khúc.',
    keyIndustries: ['Xưởng rượu Hoàng Tửu', 'Nuôi trai lấy ngọc', 'Thư pháp Lan Đình', 'Nông sản thủy hương'],
    recommendedStats: ['crafting', 'farming', 'finance'],
    strategyVi:
      'Thánh địa thư pháp và giai thoại tình yêu Giang Nam: đặt Vương Hy Chi – Vệ Thước – Tạ Đạo Uẩn, đôi Lương Sơn Bá – Chúc Anh Đài, Kê Khang – Nguyễn Tịch, Nguyên Chẩn và Lục Du – Đường Uyển.',
    anchorX: 0.56,
    anchorY: 0.78,
  },
  {
    id: 'ningbo',
    nameVi: 'Ninh Ba Phủ',
    nameZh: '宁波府',
    regionGroup: 'prefecture',
    needsResidents: true,
    unlockConditionVi: 'Hoàn thành phát triển Thiệu Hưng & mở cảng Đông Hải',
    taglineVi: 'Hải cảng Đông Hải · Thiên Nhất Các & Long Tộc',
    specialtyVi: 'Cảng biển giao thương, đóng tàu viễn dương, tàng thư Thiên Nhất Các và thủy sản.',
    keyIndustries: ['Thiên Nhất Các tàng thư', 'Cảng biển & Đóng tàu', 'Ngư nghiệp Đông Hải', 'Thương thuyền hải ngoại'],
    recommendedStats: ['adventure', 'construction', 'finance'],
    strategyVi:
      'Đô thị cảng biển phương Đông gắn với Phạm Khâm (Thiên Nhất Các) cùng hệ thống nhân vật Long Tộc – Đông Hải (Long Mẫu, Long Tịch, Long Ly, Long Nữ, Na Tra, Trương Chu Sư).',
    anchorX: 0.82,
    anchorY: 0.76,
  },
  // === QUAN TINH SƠN (观星山) ===
  {
    id: 'jimingshan',
    nameVi: 'Kê Minh Sơn',
    nameZh: '鸡鸣山',
    regionGroup: 'observatory',
    needsResidents: true,
    unlockConditionVi: 'Tri Phủ cấp 19 + hoàn thành Thám hiểm Tô Châu chương 3 “Hổ Khâu”',
    taglineVi: 'Quan Tinh Sơn · Tư Thiên Giám & Chế độ Thí luyện Tinh Tú',
    specialtyVi: 'Phân bổ dân cư riêng cho Nhà Ăn (Căng-tin), xây dựng 9 khí cụ thiên văn và thực hiện nhiệm vụ Tinh Tú (Nhị Thập Bát Tú).',
    keyIndustries: ['Cổ Quan Tinh Đài & Tinh Tú', 'Tư Thiên Giám & 9 khí cụ thiên văn', 'Nhà Ăn (Căng-tin) & Tiếp vận', 'Xây dựng & Khai thác tinh tượng'],
    recommendedStats: ['construction', 'adventure', 'crafting'],
    strategyVi:
      'Kê Minh Sơn KHÔNG sản xuất nguyên liệu cơ bản mà nhận tiếp vận bằng thuyền từ các phủ khác, nhưng RẤT CẦN phân bổ dân cư chuyên Xây dựng nhanh (Văn Trưng Minh, Kế Thành, Công Du Ban, Bao Chửng), Chế tác (Đổng Kỳ Xương, Tống Ứng Tinh) và Thám hiểm cao (Từ Hà Khách, Thẩm Quát, Từ Quang Khải, Lợi Mã Đậu) để cày nhiệm vụ Tinh Tú siêu tốc.',
    anchorX: 0.28,
    anchorY: 0.14,
  },
  // === 15 TIỂU TRẤN & HUYỆN ĐẢO (小镇) ===
  {
    id: 'baixuezhen',
    nameVi: 'Bạch Tuyết Trấn',
    nameZh: '白雪镇',
    regionGroup: 'town',
    needsResidents: true,
    unlockConditionVi: 'Tri Phủ đạt cấp 10 trở lên',
    taglineVi: 'Tiểu trấn tuyết trắng · Suối nước nóng Thang Tuyền & Sạp hàng mùa đông',
    specialtyVi: 'Có Dân Trạch riêng, cụm suối nước nóng (Băng Tinh, Tuyết Cốc, Vạn Linh, Chúng Hầu Thang Tuyền), sạp hàng ẩm thực – tạp hóa và dây chuyền sản xuất tổng hợp.',
    keyIndustries: ['Suối nước nóng Thang Tuyền', 'Sạp Ẩm Thực · Tạp Hóa · Nhật Dụng', 'Lê đông & Dược tắm', 'Sản xuất tổng hợp & Sơn mài'],
    recommendedStats: ['finance', 'construction', 'crafting'],
    strategyVi:
      'Tiểu trấn độc lập có Dân Trạch riêng nên cần điều động nhân sự Xây dựng và Lý tài để sớm nâng cấp các khu Thang Tuyền và sạp hàng đặc sản, kết hợp vận chuyển hàng hóa qua bến tàu.',
    anchorX: 0.08,
    anchorY: 0.16,
  },
  {
    id: 'taohuayuan',
    nameVi: 'Đào Hoa Nguyên',
    nameZh: '桃花源',
    regionGroup: 'town',
    needsResidents: true,
    unlockConditionVi: 'Tri Phủ cấp 15 + mở Tô Châu Phủ + nhận Bản đồ Đào Hoa Nguyên từ Triều Bản',
    taglineVi: 'Thế ngoại đào viên · Thung lũng hoa đào & Làng nghề Tô Châu',
    specialtyVi: 'Có Dân Trạch riêng, thừa hưởng chuỗi sản xuất tơ lụa – củ ấu – luyện sắt – khai đồng của vùng Tô Châu cùng cảnh quan Thung lũng Đào Nguyên.',
    keyIndustries: ['Thung lũng Đào Nguyên', 'Tơ tằm & Củ ấu Tô Châu', 'Khai thác quặng sắt & đồng', 'Cư trú & Viên lâm thanh tĩnh'],
    recommendedStats: ['farming', 'crafting', 'construction'],
    strategyVi:
      'Cần bố trí nhóm Nông mục – Chế tác ổn định để vận hành ao củ ấu, xưởng tơ lụa và mỏ khoáng độc lập. Rất hợp phong vị Đào Uyên Minh và Đào Đóa Nhi.',
    anchorX: 0.50,
    anchorY: 0.14,
  },
  {
    id: 'cunqiuzhen',
    nameVi: 'Tồn Thu Trấn',
    nameZh: '存秋镇',
    regionGroup: 'town',
    needsResidents: true,
    unlockConditionVi: 'Tri Phủ cấp 15 + mở Tô Châu Phủ + nhận Bản đồ Tồn Thu Trấn từ Triều Bản',
    taglineVi: 'Tiểu trấn sắc thu · Dệt lụa, ô dù & Sơn mài hương thu',
    specialtyVi: 'Có Dân Trạch riêng, kế thừa hệ công trình sản xuất & thương mại phong cách Tô Châu (củ ấu, tơ lụa, ô dù, sơn ta, đồ sơn mài).',
    keyIndustries: ['Lụa tơ tằm & Thêu', 'Sơn ta & Đồ sơn mài', 'Ô giấy dầu & Tiệm đèn lồng', 'Cảnh quan Lâm Gian Dã Thu'],
    recommendedStats: ['crafting', 'finance', 'construction'],
    strategyVi:
      'Ưu tiên cư dân có thiên phú Chế tác (lụa, ô dù, sơn mài) và Xây dựng để tối ưu hóa sản lượng phụ trợ cho Tô Châu Phủ.',
    anchorX: 0.35,
    anchorY: 0.34,
  },
  {
    id: 'jiangning',
    nameVi: 'Giang Ninh Huyện',
    nameZh: '江宁县',
    regionGroup: 'town',
    needsResidents: true,
    parentCityId: 'yingtian',
    unlockConditionVi: 'Tri Phủ cấp 45 + giao nộp 1.000 Vân Cẩm tại Ứng Thiên Phủ',
    taglineVi: 'Phụ huyện Ứng Thiên · Dệt Vân Cẩm & Thủ công sơn mài khảm xà cừ',
    specialtyVi: 'Mở rộng đất xây dựng cho khu vực Ứng Thiên Phủ với đầy đủ ruộng lúa, xưởng Vân Cẩm, xưởng sơn mài khảm xà cừ và hệ tiệm thương nghiệp.',
    keyIndustries: ['Xưởng dệt Vân Cẩm', 'Sơn mài & Khảm xà cừ', 'Nông nghiệp & Vải bông', 'Mở rộng không gian Ứng Thiên'],
    recommendedStats: ['crafting', 'farming', 'construction'],
    strategyVi:
      'Dùng làm vùng hậu cần giảm tải cho Ứng Thiên Phủ. Điều động nhân sự Chế tác và Nông mục dư từ Ứng Thiên sang giữ dây chuyền Vân Cẩm – sơn mài – lương thực.',
    anchorX: 0.12,
    anchorY: 0.42,
  },
  {
    id: 'wuxian',
    nameVi: 'Ngô Huyện',
    nameZh: '吴县',
    regionGroup: 'town',
    needsResidents: true,
    parentCityId: 'suzhou',
    unlockConditionVi: 'Mở Tô Châu Phủ + nhận Bản đồ Ngô Huyện từ Triều Bản',
    taglineVi: 'Phụ huyện Tô Châu · Củ ấu, nuôi vịt, tơ lụa & Sơn ta',
    specialtyVi: 'Mở rộng hệ thống sản xuất của Tô Châu Phủ gồm ao củ ấu, trại vịt, trại tằm, xưởng thêu, xưởng ô dù và rừng sơn ta.',
    keyIndustries: ['Tơ lụa & Thêu Tô Châu', 'Ao củ ấu & Trại vịt', 'Rừng sơn ta & Tiệm sơn', 'Viên lâm & Giải trí'],
    recommendedStats: ['crafting', 'finance', 'construction'],
    strategyVi:
      'Bố trí các cư dân Chế tác và Lý tài dôi dư của cụm Tô Châu để nhân đôi tốc độ gom tơ lụa – đồ thêu – ô dù phục vụ các sự kiện và thương nhân.',
    anchorX: 0.48,
    anchorY: 0.32,
  },
  {
    id: 'yuhang',
    nameVi: 'Dư Hàng Huyện',
    nameZh: '余杭县',
    regionGroup: 'town',
    needsResidents: true,
    parentCityId: 'hangzhou',
    unlockConditionVi: 'Mở Hàng Châu Phủ + nhận Bản đồ Dư Hàng từ sự kiện / Triều Bản',
    taglineVi: 'Phụ huyện Hàng Châu · Rừng tre, trà xanh, quạt xếp & Tháp An Lạc',
    specialtyVi: 'Hậu phương cung ứng hàng hóa đắc lực cho Thương Trạm Hàng Châu: tre trúc, giấy tre, trà lá, quạt xếp, quạt tròn và dầu trẩu.',
    keyIndustries: ['Vườn trà & Rừng tre', 'Xưởng quạt xếp & Quạt tròn', 'Tơ lụa & Giấy dầu', 'Cảnh quan Tháp An Lạc'],
    recommendedStats: ['crafting', 'farming', 'finance'],
    strategyVi:
      'Bố trí nhân sự Nông mục – Chế tác chuyên trồng tre, hái trà, làm quạt xếp/quạt tròn để cấp vật tư liên tục cho Thương Trạm tại Hàng Châu Phủ.',
    anchorX: 0.62,
    anchorY: 0.36,
  },
  {
    id: 'chongming',
    nameVi: 'Sùng Minh Huyện',
    nameZh: '崇明县',
    regionGroup: 'town',
    needsResidents: true,
    parentCityId: 'songjiang',
    unlockConditionVi: 'Tri Phủ cấp 38 + nhận Bản đồ Sùng Minh từ Triều Bản',
    taglineVi: 'Đảo huyện cửa sông Tùng Giang · Ruộng cải tiến, cua biển & Muối',
    specialtyVi: 'Kế thừa dây chuyền đặc sản Tùng Giang gồm ruộng cải tiến, ao cua, xưởng nấu muối, xưởng vải Tiêu Bố và xưởng đóng giày.',
    keyIndustries: ['Xưởng nấu muối & Ao cua', 'Vải Tiêu Bố & Đóng giày', 'Ruộng lúa cải tiến', 'Học cung Sùng Minh'],
    recommendedStats: ['farming', 'crafting', 'construction'],
    strategyVi:
      'Rất hữu ích để tăng sản lượng muối, vải Tiêu Bố và lương thực hỗ trợ Tùng Giang Phủ. Nên cử nhóm Nông mục và Chế tác mạnh sang trực xưởng.',
    anchorX: 0.90,
    anchorY: 0.32,
  },
  {
    id: 'wuyuan',
    nameVi: 'Vụ Nguyên Huyện',
    nameZh: '婺源县',
    regionGroup: 'town',
    needsResidents: true,
    parentCityId: 'huizhou',
    unlockConditionVi: 'Mở Huy Châu Phủ + nhận Bản đồ Vụ Nguyên từ Triều Bản',
    taglineVi: 'Mùa hoa cải vàng Huy Châu · Văn Phòng Tứ Bảo & Trà sơn',
    specialtyVi: 'Nổi tiếng với ruộng hoa cải dầu, tre trúc, trà, bút Uông, mực Huy, giấy Trừng và đồ sơn mài khảm xà cừ.',
    keyIndustries: ['Ruộng hoa cải dầu & Trại lợn', 'Bút Uông · Mực Huy · Giấy Trừng', 'Tre trúc & Rừng sơn ta', 'Kiến trúc Bạch Tường Đại Ngõa'],
    recommendedStats: ['crafting', 'farming', 'finance'],
    strategyVi:
      'Khu vực vệ tinh lý tưởng cho Huy Châu Phủ: đặt nhân sự Chế tác Văn Phòng Tứ Bảo để giảm áp lực nguyên liệu cho gia tộc Huy Thương.',
    anchorX: 0.14,
    anchorY: 0.84,
  },
  {
    id: 'jiangdu',
    nameVi: 'Giang Đô Huyện',
    nameZh: '江都县',
    regionGroup: 'town',
    needsResidents: true,
    parentCityId: 'yangzhou',
    unlockConditionVi: 'Mở Dương Châu Phủ + hoàn thành sự kiện nhận Bản đồ Giang Đô',
    taglineVi: 'Phụ huyện Dương Châu · Luyện kim, ngọc khí & Trâm hoa',
    specialtyVi: 'Kế thừa hệ công nghiệp Dương Châu gồm xưởng nấu muối, sơn mài khảm xà cừ, mỏ sắt – đồng, xưởng binh khí và xưởng trâm hoa.',
    keyIndustries: ['Mỏ sắt · Quặng đồng · Binh khí', 'Sơn mài & Khảm xà cừ', 'Trâm hoa & Ngọc khí', 'Ao cua & Củ ấu'],
    recommendedStats: ['crafting', 'finance', 'adventure'],
    strategyVi:
      'Điều động cư dân Chế tác và Lý tài từ cụm Dương Châu để sản xuất đồ đồng, trâm hoa, sơn mài và đồ thủ công phục vụ Tào Vận.',
    anchorX: 0.36,
    anchorY: 0.66,
  },
  {
    id: 'yezidao',
    nameVi: 'Đảo Dừa (Da Tử Đảo)',
    nameZh: '椰子岛',
    regionGroup: 'town',
    needsResidents: true,
    unlockConditionVi: 'Tri Phủ cấp 37 + sự kiện kỷ niệm 3 năm nhận Bản đồ Đảo Dừa',
    taglineVi: 'Hải đảo nhiệt đới · Gáo dừa, dây thừng dừa & Xưởng cát biển',
    specialtyVi: 'Có Dân Trạch riêng, công trình độc quyền Dừa Đầy Trái (gáo dừa), Xưởng Dây Dừa, Xưởng Cát Biển và dây chuyền muối – cua – Tiêu Bố.',
    keyIndustries: ['Dừa Đầy Trái & Xưởng Dây Dừa', 'Xưởng Cát Biển', 'Thuyền câu cá & Hải sản', 'Muối biển & Vải Tiêu Bố'],
    recommendedStats: ['farming', 'adventure', 'crafting'],
    strategyVi:
      'Hải đảo có dân cư riêng và dây chuyền sản vật đảo đặc thù. Nên điều nhóm Nông mục – Thám hiểm mạnh (như Trịnh Hòa, Chu Đệ, Thích Kế Quang) sang khai thác dừa và cát biển.',
    anchorX: 0.90,
    anchorY: 0.58,
  },
  {
    id: 'zongyingdao',
    nameVi: 'Tông Ảnh Đảo',
    nameZh: '棕影岛',
    regionGroup: 'town',
    needsResidents: true,
    unlockConditionVi: 'Tri Phủ cấp 37 + sự kiện kỷ niệm 4 năm nhận Bản đồ Tông Ảnh Đảo',
    taglineVi: 'Đảo cọ kỷ niệm 4 năm · Xơ cọ, vỏ trai & Cửa ngõ vào Long Cung',
    specialtyVi: 'Có Dân Trạch và bến tàu riêng, sở hữu Xưởng Cọ (xơ cọ), Tiệm Đồ Cọ (vỏ trai), Tiệm Đồ Uống Lạnh và điểm đổi 15 Long Đăng mở Long Cung.',
    keyIndustries: ['Xưởng Cọ & Tiệm Đồ Cọ', 'Thu hoạch vỏ trai đổi Long Đăng', 'Đống Lửa Trại & Biệt Viện Hải Đảo', 'Muối biển & Vải Tiêu Bố'],
    recommendedStats: ['farming', 'crafting', 'adventure'],
    strategyVi:
      'Ưu tiên bố trí cư dân Nông mục – Chế tác tại Xưởng Cọ và Tiệm Đồ Cọ để gom vỏ trai nhanh nhất, sớm đổi đủ 15 Long Đăng mở khóa bản đồ Long Cung.',
    anchorX: 0.92,
    anchorY: 0.68,
  },
  {
    id: 'longgong',
    nameVi: 'Long Cung',
    nameZh: '龙宫',
    regionGroup: 'town',
    needsResidents: true,
    unlockConditionVi: 'Tri Phủ cấp 37 + đổi đủ 15 Long Đăng bằng vỏ trai tại Tông Ảnh Đảo',
    taglineVi: 'Thủy cung Đông Hải · Xưởng San Hô, Tiệm Thủy Tinh & Long Tộc',
    specialtyVi: 'Có Dân Trạch riêng dưới đáy biển, công trình độc quyền Xưởng San Hô, Tiệm Thủy Tinh, Trấn Hải Thần Trân cùng dây chuyền luyện kim – muối biển.',
    keyIndustries: ['Xưởng San Hô & Tiệm Thủy Tinh', 'Trấn Hải Thần Trân', 'Luyện sắt · Binh khí & Muối', 'Cư trú Long Tộc Đông Hải'],
    recommendedStats: ['crafting', 'adventure', 'construction'],
    strategyVi:
      'Thánh địa của hệ nhân vật Long Tộc (Long Mẫu, Long Nữ, Long Tịch, Long Ly, Na Tra, Tuyền Tiên). Xếp đội hình Chế tác – Xây dựng mạnh để kiến thiết thủy cung và sản xuất san hô – thủy tinh.',
    anchorX: 0.90,
    anchorY: 0.86,
  },
  {
    id: 'yundingwushan',
    nameVi: 'Vân Đỉnh Vụ Sơn',
    nameZh: '云顶雾山',
    regionGroup: 'town',
    needsResidents: true,
    unlockConditionVi: 'Nhận Bản đồ Vụ Sơn từ Triều Bản Vân Vụ Thượng Thư Quý',
    taglineVi: 'Sơn trang trên mây · Ngói Minh Ngõa, hải nguyệt & Vân Cẩm',
    specialtyVi: 'Có Dân Trạch và bến tàu riêng, kết hợp chuỗi sản xuất Ứng Thiên (Vân Cẩm, sơn mài) cùng Ao Hải Nguyệt và Xưởng Minh Ngõa.',
    keyIndustries: ['Ao Hải Nguyệt & Xưởng Minh Ngõa', 'Sơn mài & Khảm xà cừ', 'Vân Cẩm & Dược liệu', 'Cảnh quan sơn cước mờ sương'],
    recommendedStats: ['crafting', 'construction', 'farming'],
    strategyVi:
      'Khu vực đa năng vừa sản xuất Vân Cẩm – sơn mài vừa có Minh Ngõa, thích hợp điều động cư dân Chế tác và Xây dựng để mở rộng kho hàng dự trữ.',
    anchorX: 0.72,
    anchorY: 0.14,
  },
  {
    id: 'tongxin',
    nameVi: 'Đồng Tâm Tiểu Trấn',
    nameZh: '童心小镇',
    regionGroup: 'town',
    needsResidents: true,
    unlockConditionVi: 'Nhận Bản đồ Đồng Tâm Tiểu Trấn từ Triều Bản Huyễn Mộng',
    taglineVi: 'Tiểu trấn tuổi thơ · Núi Lựu Đỏ, công viên & Thủ công tổng hợp',
    specialtyVi: 'Có Dân Trạch và bến tàu riêng, sở hữu kỳ quan Núi Lựu Đỏ (Thạch Lựu Sơn) do Công Du Ban kiến tạo cùng chuỗi sản xuất nông nghiệp – dệt – sơn mài.',
    keyIndustries: ['Kỳ quan Núi Lựu Đỏ', 'Vân Cẩm & Tiệm Hỷ Phục', 'Sơn mài & Khảm xà cừ', 'Kiến trúc giải trí & Viên lâm'],
    recommendedStats: ['construction', 'crafting', 'finance'],
    strategyVi:
      'Phù hợp để bố trí cư dân Xây dựng (như Công Du Ban) và Chế tác giúp nhanh chóng hoàn thiện cảnh quan tiểu trấn và sản xuất trang phục – đồ sơn mài.',
    anchorX: 0.28,
    anchorY: 0.86,
  },
  {
    id: 'guigu',
    nameVi: 'Quỷ Cốc Địa Huyệt',
    nameZh: '鬼谷地穴',
    regionGroup: 'town',
    needsResidents: true,
    unlockConditionVi: 'Nhận Bản đồ Quỷ Cốc từ sự kiện đặc biệt',
    taglineVi: 'Địa huyệt kỳ bí · Mê cung Quỷ Cốc & Căn cứ sản xuất ẩn mật',
    specialtyVi: 'Có Dân Trạch riêng cùng kỳ quan Quỷ Cốc Mê Cung và trọn bộ chuỗi sản xuất Ứng Thiên (lương thực, Vân Cẩm, gốm sứ, sơn mài khảm xà cừ).',
    keyIndustries: ['Kỳ quan Quỷ Cốc Mê Cung', 'Dệt Vân Cẩm & Gốm sứ', 'Sơn mài & Luyện đan', 'Khu cư trú bí cảnh'],
    recommendedStats: ['adventure', 'crafting', 'construction'],
    strategyVi:
      'Có đầy đủ hạ tầng sản xuất lớn để chạy song song với các phủ chính; ưu tiên cư dân Thám hiểm – Chế tác (như Thiên Cơ Tử, Địch Nhân Kiệt, Quỷ Cốc hệ) quản lý.',
    anchorX: 0.08,
    anchorY: 0.62,
  },
];

function getPrimaryStat(stats: CharacterStats): SpecialtyKey {
  const entries: Array<[SpecialtyKey, number]> = [
    ['construction', stats.construction],
    ['farming', stats.farming],
    ['crafting', stats.crafting],
    ['finance', stats.finance],
    ['adventure', stats.adventure],
  ];
  entries.sort((a, b) => b[1] - a[1]);
  return entries[0][0];
}

function inferDefaultCity(primaryStat: SpecialtyKey, talentDesc: string, bio: string): CityId {
  const text = `${talentDesc} ${bio}`;
  if (/商栈|理财|铜钱|店铺|集市/.test(text)) return 'hangzhou';
  if (/徽商|竹|茶|纸|墨|砚/.test(text)) return 'huizhou';
  if (/盐|棉|布|倭|海|船/.test(text)) return 'songjiang';
  if (/丝|绣|织|园林|苏州/.test(text)) return 'suzhou';
  if (/漕运|玉|扬州/.test(text)) return 'yangzhou';
  if (/酒|珍珠|越|绍兴/.test(text)) return 'shaoxing';
  if (/宁波|天一阁|东海|龙/.test(text)) return 'ningbo';

  switch (primaryStat) {
    case 'finance':
      return 'hangzhou';
    case 'crafting':
      return 'suzhou';
    case 'farming':
      return 'huizhou';
    case 'adventure':
      return 'yingtian';
    case 'construction':
    default:
      return 'yingtian';
  }
}

function inferSecondaryCities(primary: CityId, primaryStat: SpecialtyKey): CityId[] {
  const map: Record<SpecialtyKey, CityId[]> = {
    finance: ['hangzhou', 'huizhou', 'yangzhou'],
    crafting: ['suzhou', 'songjiang', 'shaoxing'],
    farming: ['yingtian', 'huizhou', 'songjiang'],
    construction: ['suzhou', 'yingtian', 'ningbo'],
    adventure: ['yingtian', 'ningbo', 'yangzhou'],
  };
  return map[primaryStat].filter((c) => c !== primary).slice(0, 2);
}

function buildCityReason(
  cityId: CityId,
  primaryStat: SpecialtyKey,
  talentName: string,
  stats: CharacterStats
): string {
  const statVi: Record<SpecialtyKey, string> = {
    construction: 'Xây dựng',
    farming: 'Nông mục',
    crafting: 'Chế tác',
    finance: 'Lý tài',
    adventure: 'Thám hiểm',
  };
  const cityName = CITIES.find((c) => c.id === cityId)?.nameVi ?? cityId;
  const peak = stats[primaryStat];
  const talentPart = talentName ? ` cùng thiên phú "${talentName}"` : '';
  return `Sở trường ${statVi[primaryStat]} (đạt ${peak} ở cấp 50)${talentPart}, phù hợp tối ưu dây chuyền sản xuất và cộng hưởng quan hệ tại ${cityName}.`;
}

function classifyRelation(
  quoteA: string,
  quoteB: string,
  nameA: string,
  nameB: string
): { type: RelationType; labelVi: string } {
  const combined = `${quoteA} ${quoteB}`;
  const pair = new Set([nameA, nameB]);

  const knownCouples: Array<[string, string]> = [
    ['文徵明', '吴黎'],
    ['董其昌', '董夫人'],
    ['李清照', '赵明诚'],
    ['白素贞', '许宣'],
    ['唐伯虎', '林奴儿'],
    ['戚继光', '王如一'],
    ['朱元璋', '马秀英'],
    ['朱棣', '徐妙云'],
    ['赵孟頫', '管道昇'],
    ['梁山伯', '祝英台'],
    ['干将', '莫邪'],
    ['穆桂英', '杨宗保'],
  ];
  for (const [x, y] of knownCouples) {
    if (pair.has(x) && pair.has(y)) {
      return { type: 'couple', labelVi: 'Phu thê · Tình duyên' };
    }
  }

  if (/鸳鸯|挚爱|夫人|娘子|夫君|妻子|嫁|娶|爱人|相思|白首|百年好合|爱妻|情深/.test(combined)) {
    return { type: 'couple', labelVi: 'Phu thê · Tình duyên' };
  }
  if (/父|母|兄|弟|姐|妹|堂弟|堂兄|表|侄|女儿|儿子|外孙|孙|太君|娘亲|爹|一家|亲人|孩儿|婆婆/.test(combined)) {
    return { type: 'family', labelVi: 'Thân tộc · Gia đình' };
  }
  if (/师|徒|老师|先生|学生|弟子|教|前辈|后辈|指点|拜师/.test(combined)) {
    return { type: 'mentor', labelVi: 'Sư đồ · Truyền thừa' };
  }
  if (/讨厌|烦|仇|敌|对手|坏|奸|哼|别来|不合|骗|克星|争/.test(combined)) {
    return { type: 'rival', labelVi: 'Đối đầu · Ân oán' };
  }
  if (/陛下|大人|将军|皇|同僚|护卫|共事|朝|军|主公|官|府|合作|生意/.test(combined)) {
    return { type: 'colleague', labelVi: 'Đồng liêu · Cộng sự' };
  }
  return { type: 'friend', labelVi: 'Tri kỷ · Tương giao' };
}

function slugId(nameZh: string, pinyin: string): string {
  const clean = pinyin
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return clean || `char-${encodeURIComponent(nameZh)}`;
}

// 0. Hydrate all 355 official Biligame Wiki buildings (Kiến trúc) & build product -> building lookup
function cleanWikiField(text?: string): string {
  return (text ?? '')
    .replace(/\s*\|\s*$/g, '')
    .replace(/^\s*\|\s*/g, '')
    .replace(/&nbsp;/g, ' ')
    .trim();
}

const rawBuildingsList = rawWikiBuildings as RawWikiBuilding[];
const buildingByProduct = new Map<
  string,
  { nameVi: string; nameZh: string; cities: CityId[] }
>();

function resolveItemViName(nameZh: string): string {
  const curated = getItemNameVi(nameZh);
  if (curated && !hasRemainingCjk(curated)) return curated;
  const full = VI_FULL.items[nameZh]?.nameVi;
  if (full && !hasRemainingCjk(full)) return full;
  return curated || nameZh;
}

export const WIKI_BUILDINGS: WikiBuilding[] = rawBuildingsList.map((b, idx) => {
  const bTrans = VI_FULL.buildings[b.nameZh];
  const curatedName = getBuildingNameVi(b.nameZh);
  const nameVi =
    curatedName && !hasRemainingCjk(curatedName)
      ? curatedName
      : bTrans?.nameVi && !hasRemainingCjk(bTrans.nameVi)
      ? bTrans.nameVi
      : curatedName;

  const cleanProductZh = cleanWikiField(b.productZh);
  const productParts = cleanProductZh
    ? Array.from(
        new Set(
          cleanProductZh
            .split(/[、,&，/]/)
            .map((p) => p.trim())
            .filter(Boolean)
        )
      )
    : [];
  const productVi = productParts.map((p) => resolveItemViName(p)).join(' · ');
  const cleanUsageZh = cleanWikiField(b.usageZh);
  const heuristicUsage = translateBuildingUsageVi(cleanUsageZh, productVi, b.kind);
  const usageVi =
    bTrans?.usageVi && !hasRemainingCjk(bTrans.usageVi)
      ? bTrans.usageVi
      : !hasRemainingCjk(heuristicUsage)
      ? heuristicUsage
      : translateBuildingUsageVi('', productVi, b.kind);

  const cleanDescZh = cleanWikiField(b.descZh);
  const fullBuildingStoryVi = (rawViBuildingStories as Record<string, string>)[b.nameZh]?.trim();
  const translatedDesc = cleanDescZh ? translateGameTextVi(cleanDescZh) : '';
  const descVi =
    fullBuildingStoryVi && !hasRemainingCjk(fullBuildingStoryVi)
      ? fullBuildingStoryVi
      : bTrans?.descVi && !hasRemainingCjk(bTrans.descVi)
      ? bTrans.descVi
      : translatedDesc && !hasRemainingCjk(translatedDesc)
      ? translatedDesc
      : usageVi;

  for (const prodZh of productParts) {
    if (!buildingByProduct.has(prodZh)) {
      buildingByProduct.set(prodZh, {
        nameVi,
        nameZh: b.nameZh,
        cities: b.cities ?? [],
      });
    }
  }

  return {
    id: `bld-${idx}-${encodeURIComponent(b.nameZh)}`,
    nameZh: b.nameZh,
    nameVi,
    kind: b.kind,
    rarity: b.rarity,
    size: b.size || '',
    prosperity: b.prosperity,
    environment: b.environment,
    productZh: cleanProductZh,
    productVi,
    usageVi,
    descZh: cleanDescZh,
    descVi,
    cities: b.cities ?? [],
    imageUrl: toProxiedWikiImage(b.imageUrl),
    unlockLevel: b.unlockLevel,
    prefectureLevel: b.prefectureLevel,
  };
});

// 1. Hydrate all 140 official Exclusive Treasures first so we can auto-link them to characters
const rawTreasuresList = rawWikiTreasures as RawWikiTreasure[];
const treasureByOwnerZh = new Map<string, WikiTreasure>();

export const WIKI_TREASURES: WikiTreasure[] = rawTreasuresList.map((tr, idx) => {
  const trTrans = VI_FULL.treasures[tr.nameZh];
  const curatedTrName = getTreasureNameVi(tr.nameZh);
  const nameVi =
    curatedTrName && !hasRemainingCjk(curatedTrName)
      ? curatedTrName
      : trTrans?.nameVi && !hasRemainingCjk(trTrans.nameVi)
      ? trTrans.nameVi
      : curatedTrName;
  const talentNameVi =
    trTrans?.talentNameVi && !hasRemainingCjk(trTrans.talentNameVi)
      ? trTrans.talentNameVi
      : undefined;
  const talent40Vi = translateGameTextVi(tr.talent40Zh);
  const exclusiveTalent40Vi = translateGameTextVi(tr.exclusiveTalent40Zh);
  const translatedDesc = translateGameTextVi(tr.descZh);
  const descVi =
    trTrans?.descVi && !hasRemainingCjk(trTrans.descVi)
      ? trTrans.descVi
      : !hasRemainingCjk(translatedDesc) && translatedDesc
      ? translatedDesc
      : `Trân bảo chuyên thuộc ${nameVi}.`;
  const treasure: WikiTreasure = {
    id: `tr-${idx}-${encodeURIComponent(tr.nameZh)}`,
    nameZh: tr.nameZh,
    nameVi,
    rarity: tr.rarity,
    ownerZh: tr.ownerZh,
    stats50: tr.stats50,
    talentNameZh: tr.talentNameZh,
    talentNameVi,
    talent40Zh: tr.talent40Zh,
    talent40Vi,
    exclusiveTalent40Zh: tr.exclusiveTalent40Zh,
    exclusiveTalent40Vi,
    descZh: tr.descZh,
    descVi,
    imageUrl: toProxiedWikiImage(tr.imageUrl),
  };
  if (tr.ownerZh && !treasureByOwnerZh.has(tr.ownerZh)) {
    treasureByOwnerZh.set(tr.ownerZh, treasure);
  }
  return treasure;
});

const charImagesMap = rawWikiCharImages as Record<string, RawWikiCharImageEntry>;

// 2. Hydrate all 258 official Biligame Wiki characters with 100% Vietnamese talents + full Wiki lore
const wikiEntries = rawWikiRoster as RawWikiEntry[];
const wikiCharacters: Character[] = [];
const idByZh = new Map<string, string>();
const usedIds = new Set<string>();

const EXTRA_REGION_AFFINITY: Record<string, CityId[]> = {
  // Kê Minh Sơn (Tư Thiên Giám, Tinh Tú, Xây dựng & Thám hiểm siêu tốc)
  '沈括': ['jimingshan'],
  '徐光启': ['jimingshan'],
  '利玛窦': ['jimingshan'],
  '万户': ['jimingshan'],
  '天机子': ['jimingshan', 'guigu'],
  '文徵明': ['jimingshan'],
  '徐霞客': ['jimingshan'],
  '公输般': ['jimingshan', 'tongxin'],
  '计成': ['jimingshan'],
  '张择端': ['jimingshan'],
  '包拯': ['jimingshan'],
  '刘伯温': ['jimingshan'],
  // Đào Hoa Nguyên
  '陶渊明': ['taohuayuan'],
  '桃朵儿': ['taohuayuan'],
  // Long Cung
  '龙母': ['longgong'],
  '龙女': ['longgong'],
  '龙汐': ['longgong'],
  '龙璃': ['longgong'],
  '哪吒': ['longgong'],
  '泉先': ['longgong'],
  '张舟师': ['longgong', 'zongyingdao'],
  // Đảo Dừa & Tông Ảnh Đảo
  '郑和': ['yezidao', 'zongyingdao'],
  '朱棣': ['zongyingdao'],
  '戚继光': ['yezidao', 'chongming'],
  // Bạch Tuyết Trấn
  '李时珍': ['baixuezhen'],
  '谈允贤': ['baixuezhen'],
  '白居易': ['baixuezhen', 'yuhang'],
};

for (const entry of wikiEntries) {
  const viMeta = VI_CHAR_MAP[entry.nameZh];
  const nameVi = viMeta?.vi ?? entry.nameZh;
  const pinyin = viMeta?.pinyin ?? entry.nameZh;
  let id = slugId(entry.nameZh, pinyin);
  if (usedIds.has(id)) {
    id = `${id}-${wikiCharacters.length}`;
  }
  usedIds.add(id);
  idByZh.set(entry.nameZh, id);

  const primaryStat = getPrimaryStat(entry.stats);
  const primaryCity =
    viMeta?.city ?? inferDefaultCity(primaryStat, entry.talentDesc, entry.bio);
  const baseSecondary =
    viMeta?.secondary ?? inferSecondaryCities(primaryCity, primaryStat);
  const extraAffinity = EXTRA_REGION_AFFINITY[entry.nameZh] ?? [];
  const secondaryCities = Array.from(
    new Set([...baseSecondary, ...extraAffinity].filter((c) => c !== primaryCity))
  );

  const cTrans = VI_FULL.charInfo[entry.nameZh];
  const talentNameVi =
    cTrans?.talentNameVi && !hasRemainingCjk(cTrans.talentNameVi)
      ? cTrans.talentNameVi
      : entry.talentName || 'Thiên phú riêng';
  const talentDescVi = entry.talentDesc
    ? translateGameTextVi(entry.talentDesc)
    : 'Chưa có mô tả thiên phú trên Biligame Wiki.';

  const talentTiersVi: Record<string, string> = {};
  if (entry.talentTiers) {
    for (const [tierKey, tierVal] of Object.entries(entry.talentTiers)) {
      if (tierVal) {
        talentTiersVi[tierKey] = translateGameTextVi(tierVal);
      }
    }
  }

  const linkedTreasure = treasureByOwnerZh.get(entry.nameZh);
  if (linkedTreasure) {
    linkedTreasure.ownerId = id;
    linkedTreasure.ownerNameVi = nameVi;
  }

  const cityReasonVi =
    viMeta?.cityReason ??
    buildCityReason(primaryCity, primaryStat, talentNameVi, entry.stats);

  const imgEntry = charImagesMap[entry.nameZh];
  const recommendedTreasures = buildTreasureRecommendations({
    nameVi,
    primaryStat,
    stats: entry.stats,
    exclusiveTreasure: linkedTreasure,
  });

  const entryTreasureTrans = entry.treasure ? VI_FULL.treasures[entry.treasure]?.nameVi : undefined;
  const entryTreasureHeuristic = entry.treasure ? getTreasureNameVi(entry.treasure) : '';
  const resolvedTreasureVi =
    linkedTreasure?.nameVi ||
    (entryTreasureTrans && !hasRemainingCjk(entryTreasureTrans) ? entryTreasureTrans : '') ||
    (entryTreasureHeuristic && !hasRemainingCjk(entryTreasureHeuristic) ? entryTreasureHeuristic : '') ||
    'Trân bảo tương ứng thuộc tính chính';

  const bioVi =
    cTrans?.bioVi && !hasRemainingCjk(cTrans.bioVi)
      ? cTrans.bioVi
      : `Cư dân ${nameVi} trong Giang Nam Bách Cảnh Đồ.`;

  const sTrans = VI_STORIES[entry.nameZh];
  const hydratedAnecdotes: CharacterAnecdote[] | undefined =
    entry.anecdotes && entry.anecdotes.length > 0
      ? entry.anecdotes.map((anec, idx) => ({
          titleZh: anec.titleZh,
          contentZh: anec.contentZh,
          titleVi: sTrans?.anecdotesVi?.[idx]?.titleVi || undefined,
          contentVi: sTrans?.anecdotesVi?.[idx]?.contentVi || undefined,
        }))
      : undefined;

  wikiCharacters.push({
    id,
    nameVi,
    nameZh: entry.nameZh,
    pinyin,
    rarity: entry.rarity,
    dynastyVi: viMeta?.dynasty ?? 'Giang Nam',
    roleTitleVi:
      viMeta?.role ??
      (talentNameVi ? `Thiên phú: ${talentNameVi}` : 'Cư dân Giang Nam'),
    primaryCity,
    secondaryCities,
    cityReasonVi,
    talentNameVi,
    talentDescVi,
    talentDescZh: entry.talentDesc || undefined,
    talentTiersVi: Object.keys(talentTiersVi).length > 0 ? talentTiersVi : undefined,
    treasureVi: resolvedTreasureVi,
    exclusiveTreasure: linkedTreasure,
    recommendedTreasures,
    portraitUrl: toProxiedWikiImage(imgEntry?.portrait),
    chibiUrl: toProxiedWikiImage(imgEntry?.chibi),
    avatarUrl: toProxiedWikiImage(imgEntry?.avatar),
    primaryStat,
    stats: entry.stats,
    initialStats: entry.initialStats,
    grades: entry.grades,
    bioVi,
    appearanceZh: entry.appearance || undefined,
    appearanceVi: cTrans?.appearanceVi || undefined,
    entrancePoemZh: entry.entrancePoem || undefined,
    entrancePoemVi: cTrans?.entrancePoemVi || undefined,
    booksZh: entry.books || undefined,
    booksVi: cTrans?.booksVi || undefined,
    storyZh: entry.story || undefined,
    storyVi: sTrans?.storyVi || undefined,
    anecdotes: hydratedAnecdotes,
    quotesZh: entry.quotes && entry.quotes.length > 0 ? entry.quotes : undefined,
    quotesVi: cTrans?.quotesVi && cTrans.quotesVi.length > 0 ? cTrans.quotesVi : undefined,
    quoteZh: entry.quote || undefined,
    source: 'wiki',
  });
}

// 3. Add 7 classic/legacy residents -> total 265!
const EXTRA_CHARACTERS: Character[] = [
  {
    id: 'qin-nangui',
    nameVi: 'Tần Nam Quy (Tần Cối)',
    nameZh: '秦南归',
    pinyin: 'Qin Nangui',
    rarity: 'khanh',
    dynastyVi: 'Tống · Thu hồi',
    roleTitleVi: 'Cư dân phiên bản đầu (Thu hồi)',
    primaryCity: 'yingtian',
    secondaryCities: ['yangzhou'],
    cityReasonVi: 'Nhân vật phiên bản cũ đã chuyển đổi; chỉ số Lý tài và Xây dựng ở mức trung bình.',
    talentNameVi: 'Quyền Mưu',
    talentDescVi: 'Tăng nhẹ sản lượng đồng tiền khi thực hiện công việc thương mại.',
    treasureVi: 'Ấn Tín Cổ',
    primaryStat: 'finance',
    stats: { construction: 410, farming: 290, crafting: 340, finance: 615, adventure: 260 },
    bioVi: 'Nhân vật thời kỳ đầu của game thuộc nhóm nhân vật thu hồi trên Biligame Wiki.',
    storyVi:
      'Trong những ngày đầu khai mở bức họa Giang Nam, Tần Nam Quy từng xuất hiện giữa chốn quan trường Ứng Thiên Phủ với phong thái kín kẽ, luôn nắm chặt sổ sách thu chi trong tay.\nVề sau, nhân vật này được xếp vào nhóm cư dân phiên bản đầu đã thu hồi, chỉ còn lưu lại dấu tích trong biên niên sử cũ của Ứng Thiên.',
    source: 'curated',
  },
  {
    id: 'wang-wufeng',
    nameVi: 'Uông Ngũ Phong (Uông Trực)',
    nameZh: '汪五峰',
    pinyin: 'Wang Wufeng',
    rarity: 'hau',
    dynastyVi: 'Minh · Thu hồi',
    roleTitleVi: 'Hải Thương Minh Triều (Thu hồi)',
    primaryCity: 'songjiang',
    secondaryCities: ['ningbo'],
    cityReasonVi: 'Gắn với giao thương đường biển vùng Tùng Giang và Ninh Ba.',
    talentNameVi: 'Hải Mậu',
    talentDescVi: 'Giảm thời gian giao thương đường thủy và tăng nhẹ thu nhập.',
    treasureVi: 'Hải Đồ Cổ',
    primaryStat: 'adventure',
    stats: { construction: 440, farming: 310, crafting: 420, finance: 590, adventure: 685 },
    bioVi: 'Nhân vật phiên bản đầu thuộc nhóm nhân vật thu hồi trên Biligame Wiki.',
    storyVi:
      'Xuất thân từ đất Huy Châu nhưng cả đời gắn với sóng gió Đông Hải, Uông Ngũ Phong thông thuộc từng luồng lạch từ Tùng Giang ra tới cảng Ninh Ba.\nDù thuộc nhóm nhân vật phiên bản đầu đã được điều chỉnh, giai thoại về những đội thương thuyền giương buồm ra khơi của ông vẫn được giới thương nhân ven biển truyền tai nhau.',
    source: 'curated',
  },
  {
    id: 'wei-jiutian',
    nameVi: 'Ngụy Cửu Thiên (Ngụy Trung Hiền)',
    nameZh: '魏九天',
    pinyin: 'Wei Jiutian',
    rarity: 'hau',
    dynastyVi: 'Minh · Thu hồi',
    roleTitleVi: 'Quyền Thần Xây Dựng Sinh Tiền (Thu hồi)',
    primaryCity: 'yingtian',
    secondaryCities: ['yangzhou'],
    cityReasonVi: 'Nổi tiếng với lối chơi xây dựng kiếm đồng tiền cực nhanh ở Ứng Thiên Phủ.',
    talentNameVi: 'Tham Tài Kiến Tạo',
    talentDescVi: 'Khi xây dựng công trình mới, nhận ngay lượng đồng tiền thay vì tiêu tốn.',
    treasureVi: 'Thẻ Bài Cũ',
    primaryStat: 'finance',
    stats: { construction: 620, farming: 250, crafting: 380, finance: 725, adventure: 310 },
    bioVi: 'Nhân vật đặc biệt thuộc nhóm nhân vật thu hồi trên Biligame Wiki, đối lập quan trường với Đổng Kỳ Xương.',
    storyVi:
      'Nơi nào Ngụy Cửu Thiên dựng một mái nhà mới, nơi ấy đồng tiền lại chảy ngược về ngân khố — một thiên phú kỳ dị khiến bao Tri Phủ thời kỳ đầu vừa ngạc nhiên vừa không khỏi bàn tán.\nDẫu thuộc nhóm cư dân phiên bản đầu đã chuyển đổi, danh tiếng “xây nhà sinh bạc” của ông vẫn là giai thoại khó quên của những người chơi gạo cội.',
    source: 'curated',
  },
  {
    id: 'xi-shi',
    nameVi: 'Tây Thi',
    nameZh: '西施',
    pinyin: 'Xi Shi',
    rarity: 'thien',
    dynastyVi: 'Xuân Thu',
    roleTitleVi: 'Trầm Ngư Mỹ Nhân',
    primaryCity: 'shaoxing',
    secondaryCities: ['suzhou'],
    cityReasonVi: 'Quê gốc Chư Kỵ (Thiệu Hưng), hợp chuỗi tơ lụa – trân châu tại Thiệu Hưng Phủ cùng Phạm Lãi.',
    talentNameVi: 'Hoán Sa Khê Ca',
    talentDescVi: 'Tăng đồng tiền và sản lượng khi chế tác lụa và kinh doanh cửa tiệm.',
    treasureVi: 'Lụa Hoán Sa',
    primaryStat: 'finance',
    stats: { construction: 455, farming: 515, crafting: 725, finance: 792, adventure: 550 },
    bioVi: 'Đệ nhất mỹ nhân nước Việt bên dòng suối Hoán Sa, gắn với giai thoại Ngũ Hồ cùng Phạm Lãi.',
    anecdotes: [
      {
        titleZh: '浣纱',
        contentZh: '西施于浣纱溪畔洗衣，鱼见其倒影而忘游沉底。',
        titleVi: 'Hoán Sa',
        contentVi:
          'Mỗi sớm mai bên dòng suối Hoán Sa đất Việt, Tây Thi ngồi giặt lụa trắng. Nước suối trong veo soi bóng giai nhân đến nỗi đàn cá dưới đáy cũng ngẩn ngơ quên bơi, từ đó lưu danh điển tích “Trầm Ngư”.',
      },
    ],
    storyVi:
      'Gió xuân thổi qua bờ suối Hoán Sa ở đất Thiệu Hưng, dải lụa trắng trong tay Tây Thi khẽ lay động theo làn nước trong.\nTrải qua bao biến cố hưng vong của hai nước Ngô – Việt, điều nàng mong mỏi nhất rốt cuộc chẳng phải lầu son gác tía, mà chỉ là một con thuyền nhỏ xuôi dòng Ngũ Hồ, rời xa khói lửa triều chính để cùng tri kỷ ngắm mây nước thanh bình.',
    source: 'curated',
  },
  {
    id: 'fan-li',
    nameVi: 'Phạm Lãi',
    nameZh: '范蠡',
    pinyin: 'Fan Li',
    rarity: 'thien',
    dynastyVi: 'Xuân Thu',
    roleTitleVi: 'Đào Chu Công · Thương Thánh',
    primaryCity: 'shaoxing',
    secondaryCities: ['hangzhou', 'yangzhou'],
    cityReasonVi: 'Bậc thầy thương đạo có Lý tài cao; đặt cùng Tây Thi ở Thiệu Hưng hoặc sang Thương Trạm Hàng Châu.',
    talentNameVi: 'Tam Tụ Tam Tán',
    talentDescVi: 'Tăng doanh thu thương mại và rút ngắn thời gian hoàn tất giao dịch lớn.',
    treasureVi: 'Thuyền Ngũ Hồ',
    primaryStat: 'finance',
    stats: { construction: 610, farming: 550, crafting: 605, finance: 832, adventure: 680 },
    bioVi: 'Mưu thần nước Việt và ông tổ thương nhân Trung Hoa, cùng Tây Thi dạo thuyền Ngũ Hồ.',
    anecdotes: [
      {
        titleZh: '泛舟五湖',
        contentZh: '功成身退，范蠡携西施泛舟五湖，自号陶朱公。',
        titleVi: 'Dạo thuyền Ngũ Hồ',
        contentVi:
          'Công thành thân thoái giữa lúc vinh hoa tột đỉnh, Phạm Lãi rũ áo từ quan, đổi danh hiệu Đào Chu Công, ba lần tích tụ gia tài ngàn vàng rồi ba lần đem phân phát cứu tế dân nghèo.',
      },
    ],
    storyVi:
      'Khi kinh thành Cối Kê mở tiệc mừng đại thắng, người ta tìm khắp điện mà chẳng thấy bóng dáng Phạm đại phu đâu. Trên bàn chỉ để lại một bức thư ngắn khuyên đồng liêu biết điểm dừng.\nNgoài bến sông mờ sương, một chiếc thuyền nhẹ đã nhổ neo. Phạm Lãi đứng đầu mũi thuyền, mỉm cười nhìn về phía những thương cảng sầm uất của Giang Nam: không làm tướng quốc, ông vẫn có thể dùng thương đạo mà khiến trăm họ ấm no.',
    source: 'curated',
  },
  {
    id: 'lu-you',
    nameVi: 'Lục Du',
    nameZh: '陆游',
    pinyin: 'Lu You',
    rarity: 'thien',
    dynastyVi: 'Tống',
    roleTitleVi: 'Phóng Ông · Ái Quốc Thi Nhân',
    primaryCity: 'shaoxing',
    secondaryCities: ['hangzhou'],
    cityReasonVi: 'Người Sơn Âm (Thiệu Hưng), mạnh chế tác rượu Hoàng Tửu và văn thư; nên ở cùng Đường Uyển.',
    talentNameVi: 'Thẩm Viên Đề Bích',
    talentDescVi: 'Tăng sản lượng khi chế tác rượu Hoàng Tửu hoặc làm việc tại nhà in.',
    treasureVi: 'Chén Rượu Hoàng Đằng',
    primaryStat: 'crafting',
    stats: { construction: 545, farming: 615, crafting: 792, finance: 560, adventure: 695 },
    bioVi: 'Nhà thơ yêu nước vĩ đại đời Nam Tống quê Thiệu Hưng, gắn với khúc Thoa Đầu Phượng và Đường Uyển.',
    anecdotes: [
      {
        titleZh: '沈园题壁',
        contentZh: '春游沈园偶遇旧人，陆游于粉壁题下《钗头凤》。',
        titleVi: 'Đề thơ vách Thẩm Viên',
        contentVi:
          'Một ngày xuân dạo bước Thẩm Viên ở Thiệu Hưng, Lục Du tình cờ gặp lại Đường Uyển. Nâng chén rượu Hoàng Đằng lòng ngổn ngang trăm mối, ông vung bút đề khúc “Thoa Đầu Phượng” lên bức tường vôi, lưu lại áng từ bi thương bậc nhất đời Tống.',
      },
    ],
    storyVi:
      'Giữa tiết xuân muộn ở Sơn Âm, gió nhẹ thổi qua giàn liễu bên ao Thẩm Viên, mùi rượu Hoàng Tửu thoang thoảng trong không khí.\nLục Du đứng lặng rất lâu trước bức tường cũ. Suốt đời ông viết gần vạn bài thơ, lúc hào sảng nhớ ngựa sắt sông băng, lúc trầm lắng vì một bóng hình xưa. Nhưng ở bức họa Giang Nam này, ông chỉ mong vườn xuân mãi nở hoa, để những người hữu tình chẳng còn phải chia lìa.',
    source: 'curated',
  },
  {
    id: 'tang-wan',
    nameVi: 'Đường Uyển',
    nameZh: '唐婉',
    pinyin: 'Tang Wan',
    rarity: 'khanh',
    dynastyVi: 'Tống',
    roleTitleVi: 'Tài Nữ Sơn Âm',
    primaryCity: 'shaoxing',
    secondaryCities: ['hangzhou'],
    cityReasonVi: 'Đặt cùng Lục Du tại Thiệu Hưng Phủ để đôi uyên ương Thẩm Viên đoàn tụ.',
    talentNameVi: 'Thoa Đầu Phượng Họa',
    talentDescVi: 'Rút ngắn thời gian hoàn thành công việc tại xưởng giấy và tiệm tranh.',
    treasureVi: 'Trâm Phượng Ngọc',
    primaryStat: 'crafting',
    stats: { construction: 435, farming: 470, crafting: 682, finance: 550, adventure: 425 },
    bioVi: 'Nữ thi nhân tài hoa đất Thiệu Hưng, tri kỷ và mối tình khắc cốt ghi tâm của Lục Du.',
    anecdotes: [
      {
        titleZh: '和钗头凤',
        contentZh: '唐婉见沈园壁上词，含泪和作《钗头凤·世情薄》。',
        titleVi: 'Họa khúc Thoa Đầu Phượng',
        contentVi:
          'Đọc những dòng chữ quen thuộc trên vách tường Thẩm Viên, Đường Uyển không kìm được lệ, liền cầm bút họa lại khúc “Thoa Đầu Phượng · Thế tình bạc” — từng câu từng chữ đều thấm đẫm tài hoa và nỗi sầu ly biệt.',
      },
    ],
    storyVi:
      'Đường Uyển thích nhất những buổi sớm mùa xuân ở Thiệu Hưng, khi sương còn đọng trên nhánh mai và trang giấy Tuyên mới trải phẳng phiu trên án thư.\nDẫu câu chuyện xưa ở Thẩm Viên để lại biết bao tiếc nuối trong sử sách, khi đặt chân vào bức họa Giang Nam, nàng lại tìm thấy sự bình yên nơi xưởng giấy, tiệm tranh và những vần thơ xướng họa không còn dang dở.',
    source: 'curated',
  },
];

for (const extra of EXTRA_CHARACTERS) {
  extra.recommendedTreasures = buildTreasureRecommendations(extra);
  if (!idByZh.has(extra.nameZh)) {
    idByZh.set(extra.nameZh, extra.id);
  }
}

export const CHARACTERS: Character[] = [...wikiCharacters, ...EXTRA_CHARACTERS];

// 4. Hydrate all 380 official Production Goods & Exploration Items (including 莲藕 Ngó Sen!)
const rawItemsList = rawWikiItems as RawWikiItem[];
export const WIKI_ITEMS: WikiItem[] = rawItemsList.map((item, idx) => {
  const itemTrans = VI_FULL.items[item.nameZh];
  const nameVi = resolveItemViName(item.nameZh);
  const categoryVi = getCategoryVi(item.categoryZh || (item.kind === 'product' ? '产品' : '探险'));
  const obtainVi = item.obtainZh
    ? getCategoryVi(item.obtainZh)
    : item.kind === 'product'
    ? 'Sản xuất tại công trình'
    : 'Thu thập / Thám hiểm';
  const translatedDesc = item.descZh ? translateGameTextVi(item.descZh) : '';
  const descVi =
    translatedDesc && !hasRemainingCjk(translatedDesc)
      ? translatedDesc
      : itemTrans?.descVi && !hasRemainingCjk(itemTrans.descVi)
      ? itemTrans.descVi
      : 'Vật phẩm chính thức trong Giang Nam Bách Cảnh Đồ.';

  const originMeta = resolveProductMetadata(
    item.nameZh,
    nameVi,
    item.kind,
    obtainVi,
    buildingByProduct
  );

  return {
    id: `item-${idx}-${encodeURIComponent(item.nameZh)}`,
    nameZh: item.nameZh,
    nameVi,
    kind: item.kind,
    categoryZh: item.categoryZh,
    categoryVi,
    rarity: item.rarity,
    obtainZh: item.obtainZh,
    obtainVi,
    whatIsItVi: originMeta.whatIsItVi,
    producedAtVi: originMeta.producedAtVi,
    producedCities: originMeta.producedCities,
    descZh: item.descZh,
    descVi,
    imageUrl: toProxiedWikiImage(item.imageUrl),
  };
});

const charByIdMap = new Map(CHARACTERS.map((c) => [c.id, c]));

// 5. Build deduplicated undirected relationships from ALL 432 official BWIKI 人物关系 entries
interface EdgeAccumulator {
  sourceZh: string;
  targetZh: string;
  sourceId: string;
  targetId: string;
  quoteFromSource?: string;
  quoteFromTarget?: string;
}

const edgeAccMap = new Map<string, EdgeAccumulator>();

for (const entry of wikiEntries) {
  const srcId = idByZh.get(entry.nameZh);
  if (!srcId) continue;

  for (const rel of entry.relations) {
    const tgtId = idByZh.get(rel.targetZh);
    if (!tgtId || tgtId === srcId) continue;

    const sorted: string[] = [srcId, tgtId].sort();
    const key: string = `${sorted[0]}::${sorted[1]}`;

    const existing = edgeAccMap.get(key);
    if (!existing) {
      edgeAccMap.set(key, {
        sourceZh: entry.nameZh,
        targetZh: rel.targetZh,
        sourceId: srcId,
        targetId: tgtId,
        quoteFromSource: rel.quoteZh || undefined,
      });
    } else {
      if (existing.sourceId === srcId) {
        if (!existing.quoteFromSource && rel.quoteZh) {
          existing.quoteFromSource = rel.quoteZh;
        }
      } else {
        if (!existing.quoteFromTarget && rel.quoteZh) {
          existing.quoteFromTarget = rel.quoteZh;
        }
      }
    }
  }
}

const wikiRelationships: Relationship[] = [];
for (const [key, acc] of edgeAccMap.entries()) {
  const charA = charByIdMap.get(acc.sourceId);
  const charB = charByIdMap.get(acc.targetId);
  if (!charA || !charB) continue;

  const { type, labelVi } = classifyRelation(
    acc.quoteFromSource ?? '',
    acc.quoteFromTarget ?? '',
    acc.sourceZh,
    acc.targetZh
  );

  const sameCityBonus =
    charA.primaryCity === charB.primaryCity ||
    type === 'couple' ||
    type === 'family';

  const noteVi =
    charA.primaryCity === charB.primaryCity
      ? `Liên kết chính thức từ Biligame Wiki; cả hai cùng phù hợp bố trí tại thành phố đề xuất chung.`
      : `Liên kết nhân vật chính thức từ Biligame Wiki (${charA.nameVi} ↔ ${charB.nameVi}).`;

  const cleanedSrcQuote = cleanWikiField(acc.quoteFromSource);
  const cleanedTgtQuote = cleanWikiField(acc.quoteFromTarget);
  const quoteVi = cleanedSrcQuote
    ? VI_FULL.relationQuotes[cleanedSrcQuote]
    : undefined;
  const quoteReverseVi = cleanedTgtQuote
    ? VI_FULL.relationQuotes[cleanedTgtQuote]
    : undefined;

  wikiRelationships.push({
    id: `wrel-${key}`,
    source: acc.sourceId,
    target: acc.targetId,
    type,
    labelVi,
    sameCityBonus,
    noteVi,
    quoteZh: acc.quoteFromSource,
    quoteVi,
    quoteReverseZh: acc.quoteFromTarget,
    quoteReverseVi,
  });
}

// 6. Links for the 7 extra characters
const extraLinksSpec: Array<{
  aZh: string;
  bZh: string;
  type: RelationType;
  labelVi: string;
  sameCityBonus: boolean;
  noteVi: string;
  quoteZh?: string;
  quoteVi?: string;
}> = [
  {
    aZh: '西施',
    bZh: '范蠡',
    type: 'couple',
    labelVi: 'Tình duyên Ngũ Hồ',
    sameCityBonus: true,
    noteVi: 'Cặp đôi Lý tài tuyệt đẹp tại Thiệu Hưng Phủ.',
    quoteZh: '功成身退，泛舟五湖。',
    quoteVi: 'Công thành thân thoái, dạo thuyền Ngũ Hồ.',
  },
  {
    aZh: '西施',
    bZh: '王昭君',
    type: 'friend',
    labelVi: 'Tứ Đại Mỹ Nhân · Tri âm',
    sameCityBonus: false,
    noteVi: 'Hai bậc tuyệt sắc giai nhân đều mang nghĩa lớn vì non sông.',
  },
  {
    aZh: '西施',
    bZh: '貂蝉',
    type: 'friend',
    labelVi: 'Tứ Đại Mỹ Nhân',
    sameCityBonus: false,
    noteVi: 'Cùng nằm trong Tứ Đại Mỹ Nhân lịch sử Trung Hoa.',
  },
  {
    aZh: '范蠡',
    bZh: '程大位',
    type: 'colleague',
    labelVi: 'Thương Thánh & Huy Thương',
    sameCityBonus: false,
    noteVi: 'Hai biểu tượng thương đạo lớn trong thế giới Giang Nam.',
  },
  {
    aZh: '陆游',
    bZh: '唐婉',
    type: 'couple',
    labelVi: 'Tình duyên Thẩm Viên',
    sameCityBonus: true,
    noteVi: 'Đôi uyên ương Thẩm Viên nên xếp chung tại Thiệu Hưng Phủ.',
    quoteZh: '红酥手，黄縢酒，满城春色宫墙柳。',
    quoteVi: 'Tay hồng phấn, rượu Hoàng Đằng, khắp thành xuân sắc liễu cung tường.',
  },
  {
    aZh: '陆游',
    bZh: '李清照',
    type: 'mentor',
    labelVi: 'Cùng thời Nam Tống',
    sameCityBonus: false,
    noteVi: 'Lục Du kính trọng khí tiết và tài hoa từ chương của Lý Thanh Chiếu.',
  },
  {
    aZh: '魏九天',
    bZh: '董其昌',
    type: 'rival',
    labelVi: 'Đối lập quan trường',
    sameCityBonus: false,
    noteVi: 'Văn nhân Tùng Giang đối lập hoàn toàn với quyền hoạn cuối Minh.',
  },
  {
    aZh: '魏九天',
    bZh: '包拯',
    type: 'rival',
    labelVi: 'Chính tà đối lập',
    sameCityBonus: false,
    noteVi: 'Bao Thanh Thiên là khắc tinh của gian thần.',
  },
  {
    aZh: '汪五峰',
    bZh: '戚继光',
    type: 'rival',
    labelVi: 'Kháng Oa đối đầu',
    sameCityBonus: false,
    noteVi: 'Xung đột trên vùng biển Đông Nam thời Minh.',
  },
  {
    aZh: '秦南归',
    bZh: '包拯',
    type: 'rival',
    labelVi: 'Trung gian phân minh',
    sameCityBonus: false,
    noteVi: 'Sự đối lập giữa trung thần thanh liêm và quyền thần.',
  },
];

const extraRelationships: Relationship[] = [];
for (const spec of extraLinksSpec) {
  const sId = idByZh.get(spec.aZh);
  const tId = idByZh.get(spec.bZh);
  if (!sId || !tId) continue;
  const sorted = [sId, tId].sort();
  const key = `${sorted[0]}::${sorted[1]}`;
  if (edgeAccMap.has(key)) continue;
  extraRelationships.push({
    id: `erel-${key}`,
    source: sId,
    target: tId,
    type: spec.type,
    labelVi: spec.labelVi,
    sameCityBonus: spec.sameCityBonus,
    noteVi: spec.noteVi,
    quoteZh: spec.quoteZh,
    quoteVi: spec.quoteVi,
  });
}

export const RELATIONSHIPS: Relationship[] = [
  ...wikiRelationships,
  ...extraRelationships,
];
