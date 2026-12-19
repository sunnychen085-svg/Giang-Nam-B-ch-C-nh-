import type { CityGeographyLore, CityId } from '../types';

/**
 * Rich Vietnamese Geography, History & Official Expedition Stories (驿站探险)
 * for all 8 Prefectures in Giang Nam Bách Cảnh Đồ (江南百景圖).
 */
export const CITY_GEOGRAPHY_LORE: Record<CityId, CityGeographyLore> = {
  yingtian: {
    cityId: 'yingtian',
    eraTitleVi: 'Cố Đô Lục Triều · Kinh Sư Khai Quốc Đại Minh',
    geographyVi:
      'Tọa lạc bên hạ lưu sông Trường Giang (nay là Nam Kinh), lưng tựa núi Chung Sơn (Tử Kim Sơn), mặt hướng sông Tần Hoài uốn lượn. Địa thế “hổ cứ long bàn” giúp Ứng Thiên trở thành trung tâm lương thảo, mộc liệu và hành chính vững chắc nhất vùng Giang Nam.',
    historyVi:
      'Năm 1368, Minh Thái Tổ Chu Nguyên Chương định đô tại Ứng Thiên Phủ, xây dựng thành quách đồ sộ, lập chùa Đại Báo Ân và mở mang phố thị dọc bờ Tần Hoài. Trong game, sau một trận đại hỏa hoạn thiêu rụi bức họa Giang Nam Bách Cảnh Đồ, Văn Trưng Minh nhận lệnh làm Tri Phủ đầu tiên tái thiết Ứng Thiên từ đống tro tàn.',
    unlockRequirementVi: 'Thành phố khởi đầu mặc định khi bước vào trò chơi.',
    signatureMechanicVi:
      'Hội tụ đầy đủ công trình nền tảng (Ruộng lúa, Xưởng cưa, Xưởng giấy, Tiệm may), khu Phủ Đệ tự trang trí và bến thuyền vận chuyển tài nguyên nuôi các thành sau.',
    landmarksVi: [
      'Lưu Ly Bảo Tháp (Chùa Đại Báo Ân)',
      'Sông Tần Hoài & Phu Tử Miếu',
      'Minh Cố Cung & Thư Viện Ứng Thiên',
      'Kê Minh Sơn (Liên thông đài Quan Tinh)',
    ],
    expeditions: [
      {
        titleVi: 'Chương 1: Tần Hoài Hà Bạn',
        titleZh: '秦淮河畔',
        protagonistsVi: 'Văn Trưng Minh · Ngô Lê · Lý Bạch',
        summaryVi:
          'Văn Trưng Minh lần đầu rời thành ra bờ sông Tần Hoài thu thập vật liệu tái thiết, chứng kiến cảnh nhân sinh bận rộn và giúp người dân tìm lại ký ức phố cổ sau biến cố.',
        keyItemsVi: ['Gỗ cổ thụ', 'Hoa mẫu đơn', 'Cỏ dại', 'Hương liệu'],
      },
      {
        titleVi: 'Chương 2: Ứng Thiên Thành Giao',
        titleZh: '应天城郊',
        protagonistsVi: 'Đường Bá Hổ · Thu Hương · Nghiêm Đại Nhân',
        summaryVi:
          'Hành trình khám phá vùng ngoại ô núi rừng thanh u, giải mã câu chuyện tình duyên kỳ ngộ của Đường Bá Hổ và thu thập dược liệu, khoáng thạch quý hiếm.',
        keyItemsVi: ['Thảo dược', 'Cánh hoa đào', 'Quả thông', 'Ngó sen (莲藕)'],
      },
      {
        titleVi: 'Chương 3: Lệ Nương Phủ',
        titleZh: '丽娘府宅',
        protagonistsVi: 'Đỗ Lệ Nương · Liễu Mộng Mai · Thang Hiển Tổ',
        summaryVi:
          'Lấy cảm hứng từ vở hí kịch “Mẫu Đơn Đình”, người chơi bước vào khu vườn phủ đệ u tịch, lần theo giấc mộng hoa mẫu đơn để nối lại nhân duyên sinh tử giữa Lệ Nương và Liễu Mộng Mai.',
        keyItemsVi: ['Hoa mẫu đơn', 'Tơ lụa cổ', 'Chìa khóa đồng', 'Ngọc bội'],
      },
    ],
  },
  suzhou: {
    cityId: 'suzhou',
    eraTitleVi: 'Cô Tô Thủy Hương · Đệ Nhất Tơ Lụa & Viên Lâm',
    geographyVi:
      'Nằm giữa đồng bằng Thái Hồ trù phú với mạng lưới kênh rạch chằng chịt, cầu đá cong soi bóng nước và những khu vườn cổ điển tinh xảo. Đất đai màu mỡ quanh Thái Hồ cực kỳ thích hợp trồng dâu nuôi tằm và xây dựng viên lâm.',
    historyVi:
      'Tô Châu thời Minh là trung tâm nghệ thuật và thủ công mỹ nghệ số một thiên hạ, nơi sản sinh Ngô Môn Họa Phái (Thẩm Chu, Văn Trưng Minh, Đường Bá Hổ, Cừu Anh) và Giang Nam Tứ Đại Tài Tử. Lụa thêu Tô Châu (Tô Tú) nổi tiếng khắp bốn bể.',
    unlockRequirementVi:
      'Hoàn thành chương thám hiểm Dịch Trạm tại Ứng Thiên Phủ và sửa chữa bến thuyền đi Tô Châu.',
    signatureMechanicVi:
      'Chuỗi công nghiệp Tơ Tằm → Lụa → Tranh Thêu (nguồn cung vàng cho Đặc Sản Thương Trạm Hàng Châu), cùng hệ thống Tượng Điêu Khắc Cổ (Thần Tượng buff sản lượng diện rộng).',
    landmarksVi: [
      'Đông Viên & Viên Lâm Cô Tô',
      'Hổ Khâu Kiếm Trì',
      'Thất Lý Sơn Đường',
      'Đào Hoa Ổ (Cố cư Đường Bá Hổ)',
    ],
    expeditions: [
      {
        titleVi: 'Chương 1: Dịch Trạm Quán Oa',
        titleZh: '阊门',
        protagonistsVi: 'Văn Trưng Minh · Đường Bá Hổ · Chúc Chi Sơn',
        summaryVi:
          'Đặt chân tới Xương Môn sầm uất nhất Cô Tô, dọn dẹp đường thủy bị tắc nghẽn và kết nối lại xưởng tơ lụa với giới thương nhân bản địa.',
        keyItemsVi: ['Lá dâu', 'Kén tằm', 'Ngó sen (莲藕)', 'Hoa sen'],
      },
      {
        titleVi: 'Chương 2: Thất Lý Sơn Đường',
        titleZh: '七狸山塘',
        protagonistsVi: 'Ngô Lê · Văn Hán Nho · Thẩm Chu',
        summaryVi:
          'Truy tìm truyền thuyết 7 bức tượng Ly Miêu hộ vệ phố cổ Sơn Đường, khám phá câu chuyện cảm động của người thợ thủ công và mở khóa kho báu ven kênh.',
        keyItemsVi: ['Đá vụn', 'Đèn hoa đăng', 'Cẩm tú cầu trắng', 'Vỏ sò'],
      },
      {
        titleVi: 'Chương 3: Hổ Khâu & Đào Hoa Ổ',
        titleZh: '虎丘 · 桃花坞',
        protagonistsVi: 'Đường Bá Hổ · Lâm Nô Nhi · Thang Hiển Tổ',
        summaryVi:
          'Lên núi Hổ Khâu thưởng trà ngắm tháp nghiêng, rồi ghé Đào Hoa Ổ lắng nghe câu chuyện “Đào Hoa Am Ca” phóng khoáng của Đường Dần giữa rừng đào rực nở.',
        keyItemsVi: ['Hoa đào', 'Rượu đào hoa', 'Giấy Tuyên', 'Măng tre'],
      },
    ],
  },
  hangzhou: {
    cityId: 'hangzhou',
    eraTitleVi: 'Thiên Đường Hạ Giới · Thủ Phủ Thương Trạm Tây Hồ',
    geographyVi:
      'Ôm trọn hồ Tây Hồ thơ mộng với Tô Đê, Bạch Đê, Đoạn Kiều và núi Cô Sơn xanh ngát, thông ra vịnh Tiền Đường. Khí hậu ôn hòa giúp trà Long Tỉnh và nghề làm quạt, làm ô giấy dầu phát triển rực rỡ.',
    historyVi:
      'Từng là kinh đô Lâm An phồn hoa bậc nhất đời Nam Tống, sang thời Minh vẫn giữ danh xưng “Thượng hữu thiên đường, hạ hữu Tô Hàng”. Nơi đây lưu dấu công tích trị thủy của Tô Đông Pha, Bạch Cư Dị và truyền thuyết bất hủ Bạch Xà Truyện bên cầu Đoạn Kiều.',
    unlockRequirementVi:
      'Đạt cấp Tri Phủ 27 và hoàn thành nhiệm vụ sửa cầu/bến thuyền từ Tô Châu sang Hàng Châu.',
    signatureMechanicVi:
      'Hệ thống 5 loại Thương Trạm (Kiến Tài, Tiện Dân, Đặc Sản, Văn Hóa, Phổ Thông) dọc bờ kênh Tây Hồ — cỗ máy in đồng tiền mạnh nhất toàn game, cùng công trình Kỳ Quan Tây Hồ (Lôi Phong Tháp, Tam Đàm Ấn Nguyệt…).',
    landmarksVi: [
      'Đoạn Kiều Tàn Tuyết & Bạch Đê',
      'Tháp Lôi Phong',
      'Khu Phố Thương Trạm Tây Hồ',
      'Vườn Trà Long Tỉnh & Xưởng Quạt Hàng Châu',
    ],
    expeditions: [
      {
        titleVi: 'Chương 1: Tiền Đường Môn',
        titleZh: '钱塘门',
        protagonistsVi: 'Bạch Tố Trinh · Tiểu Thanh · Hứa Tuyên',
        summaryVi:
          'Mở màn câu chuyện giữa màn mưa bụi Tây Hồ: chiếc ô giấy dầu trao tay bên cầu Đoạn Kiều khởi đầu mối duyên Bạch Xà và hành trình mở y quán cứu người.',
        keyItemsVi: ['Ô giấy dầu', 'Hoa sen', 'Ngó sen (莲藕)', 'Thảo dược'],
      },
      {
        titleVi: 'Chương 2: Lôi Phong Tháp · Cựu Sự Tây Hồ',
        titleZh: '旧事白蛇 · 雷峰塔',
        protagonistsVi: 'Tô Thức · Bạch Cư Dị · Bạch Tố Trinh',
        summaryVi:
          'Lần theo dấu tích tu sửa Bạch Đê – Tô Đê và giải nút thắt câu chuyện Bạch Tố Trinh – Hứa Tuyên dưới chân tháp Lôi Phong lúc hoàng hôn.',
        keyItemsVi: ['Trà Long Tỉnh', 'Đài sen', 'Hạt sen', 'Ngọc trai'],
      },
    ],
  },
  songjiang: {
    cityId: 'songjiang',
    eraTitleVi: 'Hải Cảng Hoa Đình · Đế Chế Bông Vải & Phòng Tuyến Kháng Oa',
    geographyVi:
      'Vùng cửa biển phù sa màu mỡ (tiền thân của Thượng Hải ngày nay), tiếp giáp Đông Hải với bãi bồi rộng lớn để làm ruộng muối biển và trồng giống bông Hắc Hạch quý hiếm.',
    historyVi:
      'Thời Minh, Tùng Giang nổi tiếng câu “Y bị thiên hạ” nhờ kỹ thuật dệt bông vượt trội của Hoàng Đạo Bà, đồng thời là nơi hội tụ danh sĩ Đổng Kỳ Xương, nhà khoa học Từ Quang Khải và tiền tuyến chống giặc Oa khấu oanh liệt của danh tướng Thích Kế Quang.',
    unlockRequirementVi:
      'Đạt cấp Tri Phủ 37 và hoàn thành chuỗi nhiệm vụ tại Hàng Châu Phủ.',
    signatureMechanicVi:
      'Cơ chế Diêm Dẫn (Ruộng Muối + Thương Nhân Muối đổi năng suất lấy tốc độ), Bông Hắc Hạch → Vải Tiêu Bố, Khai hoang Cua đồng và sự kiện bảo vệ Xuyên Sa Bảo đánh đuổi Oa khấu.',
    landmarksVi: [
      'Dự Viên & Thành Hoàng Miếu Tùng Giang',
      'Xuyên Sa Bảo (Pháo đài kháng Oa)',
      'Bãi Ruộng Muối Đông Hải',
      'Xưởng Dệt Tiêu Bố Hoàng Đạo Bà',
    ],
    expeditions: [
      {
        titleVi: 'Chương 1: Hoa Đình Huyện',
        titleZh: '华亭重重',
        protagonistsVi: 'Hoàng Đạo Bà · Đổng Kỳ Xương · Từ Quang Khải',
        summaryVi:
          'Cùng Hoàng Đạo Bà khôi phục khung cửi dệt vải Tiêu Bố trứ danh, khảo sát đồng bông Hắc Hạch và gặp gỡ các bậc danh sĩ vùng Hoa Đình.',
        keyItemsVi: ['Bông Hắc Hạch', 'Muối biển', 'Vỏ sò', 'Cua đỏ'],
      },
      {
        titleVi: 'Chương 2: Phòng Tuyến Xuyên Sa',
        titleZh: '川沙御倭',
        protagonistsVi: 'Thích Kế Quang · Vương Như Nhất · Kiều Khê Ngọ',
        summaryVi:
          'Xây đắp thành lũy Xuyên Sa Bảo ven biển, vận chuyển lương thảo binh khí và hiệp lực cùng dân binh đánh tan các đợt tập kích của Oa khấu.',
        keyItemsVi: ['Binh khí', 'Đá khối', 'Quặng sắt', 'Hải đồ Vọng Hải Triều'],
      },
    ],
  },
  huizhou: {
    cityId: 'huizhou',
    eraTitleVi: 'Sơn Thủy Huy Châu · Gia Tộc Huy Thương & Văn Phòng Tứ Bảo',
    geographyVi:
      'Bao bọc bởi trùng điệp dãy Hoàng Sơn, Bạch Nhạc Sơn và dòng sông Tân An trong vắt. Rừng tre, rừng sơn ta, mỏ đá Thiệp Thạch và nguồn thông già tạo nên thánh địa sản xuất Văn Phòng Tứ Bảo.',
    historyVi:
      'Nổi danh với bốn đại gia tộc Huy Thương giàu có khuynh đảo thương trường triều Minh – Thanh, cùng bốn báu vật thư phòng: Mực Huy, Giấy Trừng, Nghiên Thiệp và Bút Uông. Kiến trúc tường đầu ngựa trắng ngói đen trở thành biểu tượng bất hủ.',
    unlockRequirementVi:
      'Đạt cấp Tri Phủ 47 và mở thông thương từ Tùng Giang Phủ.',
    signatureMechanicVi:
      'Hệ thống Gia Tộc Huy Thương (thu thập 100 điểm độc quyền tài nguyên để mở khóa cửa hàng đặc thù & Nghị Sự Đường), sản xuất Mực Huy – Giấy Trừng – Đồ Điêu Khắc (Thạch điêu, Mộc điêu, Trúc điêu, Chuyên điêu).',
    landmarksVi: [
      'Nghị Sự Đường & Từ Đường Gia Tộc',
      'Bát Cước Bài Lâu Huy Châu',
      'Xưởng Mực Huy & Xưởng Giấy Trừng',
      'Cổ Đạo Huy Thương vượt núi',
    ],
    expeditions: [
      {
        titleVi: 'Chương 1: Huy Sơn Cổ Đạo',
        titleZh: '徽商故道',
        protagonistsVi: 'Trình Đại Vị · Tống Ứng Tinh · Vương Trinh',
        summaryVi:
          'Vượt dốc núi đá xanh tìm lại sổ sách thương đoàn bị thất lạc, chứng kiến tinh thần trọng chữ tín “Huy Lạc Đà” của các thế hệ thương nhân Huy Châu.',
        keyItemsVi: ['Mực Huy', 'Sơn ta', 'Đá Thiệp', 'Lá trà núi'],
      },
    ],
  },
  yangzhou: {
    cityId: 'yangzhou',
    eraTitleVi: 'Kinh Hàng Đại Vận Hà · Đô Hội Tào Vận & Ngọc Điêu',
    geographyVi:
      'Nằm ngay giao điểm chiến lược giữa sông Trường Giang và Kinh Hàng Đại Vận Hà, sở hữu hồ Sấu Tây Hồ thanh nhã cùng hệ thống bến cảng tào vận tấp nập thuyền buôn Bắc – Nam.',
    historyVi:
      'Từ câu thơ “Yên hoa tam nguyệt hạ Dương Châu” của Lý Bạch, Dương Châu trải qua Đường – Tống – Minh luôn là trung tâm muối mậu dịch, nghệ thuật điêu khắc ngọc và văn chương phóng khoáng bậc nhất Giang Hoài.',
    unlockRequirementVi:
      'Hoàn thành mốc phát triển tại Huy Châu Phủ và mở bến Tào Vận trên Đại Vận Hà.',
    signatureMechanicVi:
      'Hệ thống Tào Vận Đại Vận Hà (điều thuyền dọc kênh đào giao thương lấy Liên Phiếu, mở khóa sự kiện dọc đường sông), nghề điêu khắc Ngọc Thạch và Quán Phấn Hương.',
    landmarksVi: [
      'Bến Tào Vận Thương Hội',
      'Cầu Ngũ Đình & Sấu Tây Hồ',
      'Xưởng Ngọc Khí Dương Châu',
      'Đại Minh Tự',
    ],
    expeditions: [
      {
        titleVi: 'Chương 1: Tào Vận Kỳ Án',
        titleZh: '漕运奇案',
        protagonistsVi: 'Bao Chửng · Triển Chiêu · Công Tôn Sách · Địch Nhân Kiệt',
        summaryVi:
          'Điều tra những chuyến thuyền lương bí ẩn trên Đại Vận Hà, vạch trần âm mưu đầu cơ muối và khôi phục tuyến giao thông huyết mạch nối liền Nam Bắc.',
        keyItemsVi: ['Liên Phiếu', 'Ngọc thạch', 'Muối tinh', 'Hương liệu'],
      },
    ],
  },
  shaoxing: {
    cityId: 'shaoxing',
    eraTitleVi: 'Cố Đô Việt Quốc · Lan Đình Thư Pháp & Hương Rượu Hoàng Tửu',
    geographyVi:
      'Vùng sông nước Giám Hồ – Cối Kê với những con thuyền ô bồng (thuyền mui đen) lướt qua cầu đá cổ. Nguồn nước Giám Hồ trong ngọt tạo nên bí quyết ủ rượu Hoàng Tửu ngàn năm không đâu sánh kịp.',
    historyVi:
      'Cái nôi của văn hóa Ngô Việt: nơi Vương Hy Chi viết thiên hạ đệ nhất hành thư “Lan Đình Tập Tự”, nơi lưu truyền chuyện tình bất diệt Lương Sơn Bá – Chúc Anh Đài, Lục Du – Đường Uyển, và gốm thanh từ Việt Diêu nổi tiếng.',
    unlockRequirementVi:
      'Đạt tiến độ quy định tại Dương Châu Phủ và mở tuyến đường thủy xuống Việt Châu.',
    signatureMechanicVi:
      'Hệ thống Thương Hành Thiệu Hưng (bổ sung hàng hóa theo đơn lớn), Tửu Phường Hổ Phách ủ nhiều dòng Hoàng Tửu (Bạch Giao, Nguyên Hồng, Gia Phạn, Thiện Nhưỡng), gốm Việt Từ và nuôi trai lấy Ngọc Trai.',
    landmarksVi: [
      'Lan Đình & Khúc Thủy Lưu Thương',
      'Tửu Phường Hổ Phách Giám Hồ',
      'Thiệu Hưng Thương Hành',
      'Thẩm Viên & Cầu Bát Tự',
    ],
    expeditions: [
      {
        titleVi: 'Chương 1: Lan Đình Nhã Tập & Giai Thoại Việt Châu',
        titleZh: '兰亭雅集 · 越州旧梦',
        protagonistsVi: 'Vương Hy Chi · Vệ Thước · Lương Sơn Bá · Chúc Anh Đài',
        summaryVi:
          'Dạo thuyền ô bồng qua cầu Bát Tự, tìm lại mảnh giấy Lan Đình thất lạc và lắng nghe những khúc ca giao duyên vang vọng giữa hương rượu Hoàng Tửu chín ngấu.',
        keyItemsVi: ['Rượu Gia Phạn', 'Gốm Việt Từ', 'Ngọc trai trắng', 'Men rượu'],
      },
    ],
  },
  ningbo: {
    cityId: 'ningbo',
    eraTitleVi: 'Minh Châu Hải Cảng · Thiên Nhất Các & Truyền Thuyết Đông Hải',
    geographyVi:
      'Đô thị cảng biển cửa ngõ ra biển Đông, nối liền dòng Tam Giang với hải trình thương thuyền viễn dương. Giàu tài nguyên thủy sản biển, vỏ Hải Nguyệt khảm xà cừ và rừng gỗ đóng tàu.',
    historyVi:
      'Ninh Ba (xưa gọi Minh Châu) là thương cảng quốc tế trọng yếu của Con đường Tơ lụa trên biển, nổi tiếng với Thiên Nhất Các — thư viện tư nhân cổ nhất còn tồn tại ở Trung Hoa do Phạm Khâm xây dựng đời Minh.',
    unlockRequirementVi:
      'Mở khóa sau khi phát triển Thiệu Hưng Phủ và hoàn thành nhiệm vụ đóng thương thuyền ra Đông Hải.',
    signatureMechanicVi:
      'Hệ thống Thương Thuyền Hải Ngoại (nhận đơn hàng giao thương biển lấy đạo cụ hiếm), Ao Hải Nguyệt thu vỏ xà cừ khảm trân phẩm, cùng chuỗi sự kiện Long Tộc Đông Hải.',
    landmarksVi: [
      'Thiên Nhất Các Tàng Thư Lâu',
      'Bến Thương Thuyền Đông Hải',
      'Ao Nuôi Hải Nguyệt Xà Cừ',
      'Tháp Thiên Phong Minh Châu',
    ],
    expeditions: [
      {
        titleVi: 'Chương 1: Hải Triều Đông Hải & Thiên Nhất Các',
        titleZh: '东海望潮 · 天一藏书',
        protagonistsVi: 'Phạm Khâm · Long Mẫu · Long Tịch · Trịnh Hòa',
        summaryVi:
          'Hộ tống cổ thư quý hiếm về tàng trữ tại Thiên Nhất Các, đồng thời vẽ nên bức hải đồ “Vọng Hải Triều” kết nối thương thuyền với vùng biển phương Đông.',
        keyItemsVi: ['Vỏ Hải Nguyệt', 'Hải đồ Vọng Hải Triều', 'Nguyên liệu khảm xà cừ', 'Sách cổ'],
      },
    ],
  },
  jimingshan: {
    cityId: 'jimingshan',
    eraTitleVi: 'Quan Tinh Sơn · Tư Thiên Giám & Nhị Thập Bát Tú',
    geographyVi:
      'Ngọn núi thiêng nằm về phía Bắc Ứng Thiên, nổi tiếng với Cổ Quan Tinh Đài sừng sững nhìn ra mây trời và hệ thống thiên văn đài cổ đại. Khác với 8 phủ thường, Kê Minh Sơn không có ruộng đất khai thác tài nguyên mà nhận vật tư tiếp tế bằng thuyền từ các phủ khác.',
    historyVi:
      'Thời Minh sơ, Minh Thái Tổ cho dựng Khâm Thiên Giám (Tư Thiên Giám) ngay trên đỉnh Kê Minh Sơn để quan sát thiên tượng, lập lịch pháp và chế tạo các khí cụ thiên văn kinh điển như Hỗn Nghi, Giản Nghi, Khuê Biểu và Thủy Vận Nghi Tượng Đài.',
    unlockRequirementVi:
      'Tri Phủ đạt cấp 19 và hoàn thành Thám hiểm Tô Châu Phủ chương 3 “Hổ Khâu”.',
    signatureMechanicVi:
      'Hệ thống Quan Tinh & Nhị Thập Bát Tú (vượt ải Tinh Tú bằng cách bố trí xây dựng, giao vật tư và điều động cư dân có chỉ số Xây dựng · Thám hiểm · Chế tác cao). Có Dân Trạch và Nhà Ăn (Căng-tin) riêng — rất cần phân bổ cư dân tinh nhuệ.',
    landmarksVi: [
      'Cổ Quan Tinh Đài',
      'Tư Thiên Giám & Tàng Thư Các',
      'Thủy Vận Nghi Tượng Đài',
      'Hỗn Nghi · Giản Nghi · Liên Hoa Lậu · Địa Cầu Nghi',
    ],
    expeditions: [
      {
        titleVi: 'Thí Luyện Nhị Thập Bát Tú (Quan Tinh)',
        titleZh: '鸡鸣山星宿关卡',
        protagonistsVi: 'Thẩm Quát · Từ Quang Khải · Lợi Mã Đậu · Văn Trưng Minh',
        summaryVi:
          'Lần lượt thắp sáng 28 chòm sao Đông – Bắc – Tây – Nam (Giác, Cang, Đê, Phòng, Tâm...) bằng cách dựng cảnh quan theo đề bài thiên văn, tiếp vận lương thảo và giải đố tinh tượng.',
        keyItemsVi: ['Tinh Tú Điểm', 'Tài nguyên tiếp vận từ 8 phủ', 'Cơm Nhà Ăn (Căng-tin)'],
      },
    ],
  },
  baixuezhen: {
    cityId: 'baixuezhen',
    eraTitleVi: 'Tuyết Hương Thang Tuyền · Tiểu Trấn Mùa Đông Giang Nam',
    geographyVi:
      'Thị trấn nhỏ phủ tuyết trắng quanh năm bên sườn núi có mạch suối khoáng nóng tự nhiên, nối liền bến tàu tiếp vận và các sạp hàng ẩm thực ấm áp.',
    historyVi:
      'Nổi danh với các hồ Thang Tuyền trị liệu và hội chợ mùa đông, nơi Xuân Hoa cùng cư dân Giang Nam mở rộng sạp hàng ăn vặt (khoai lang kẹo kéo, lê đông) thu hút du khách bốn phương.',
    unlockRequirementVi: 'Tri Phủ đạt cấp 10 trở lên.',
    signatureMechanicVi:
      'Có Dân Trạch riêng để phân bổ cư dân. Xây dựng chuỗi suối nước nóng đặc biệt (Băng Tinh, Tuyết Cốc, Vạn Linh, Chúng Hầu Thang Tuyền), 3 sạp hàng nhỏ và hệ thống sản xuất tổng hợp.',
    landmarksVi: [
      'Bạch Tuyết Trang Viên',
      'Cụm Suối Nước Nóng Thang Tuyền',
      'Hang Băng Hàn Tuyết & Quầy Lê Đông',
      'Sạp Ẩm Thực · Tạp Hóa · Nhật Dụng',
    ],
    expeditions: [
      {
        titleVi: 'Giai Thoại Bạch Tuyết Trấn & Suối Khoáng Nóng',
        titleZh: '白雪镇汤泉奇遇',
        protagonistsVi: 'Xuân Hoa · Lý Thời Trân · Đàm Doãn Hiền · Bạch Cư Dị',
        summaryVi:
          'Tu sửa Bạch Tuyết Trang Viên cổ kính, điều chế dược liệu tắm suối nóng và phát triển khu chợ mùa đông nhộn nhịp.',
        keyItemsVi: ['Lê đông', 'Dược liệu Thang Tuyền', 'Mồi câu băng'],
      },
    ],
  },
  taohuayuan: {
    cityId: 'taohuayuan',
    eraTitleVi: 'Thế Ngoại Đào Viên · Thung Lũng Hoa Đào Sâu Thẳm',
    geographyVi:
      'Thung lũng biệt lập rợp bóng hoa đào ven suối, thừa hưởng thổ nhưỡng trù phú và nguồn khoáng sản sắt – đồng ẩn sâu trong núi.',
    historyVi:
      'Lấy cảm hứng từ danh tác “Đào Hoa Nguyên Ký” của Đào Uyên Minh, là nơi cư dân tìm về chốn bình yên tránh bụi trần, vừa cày cấy tơ lụa vừa tu sửa thung lũng Đào Nguyên.',
    unlockRequirementVi:
      'Tri Phủ cấp 15, đã mở Tô Châu Phủ và nhận Bản đồ Đào Hoa Nguyên từ Triều Bản “Hoa Nguyệt Thượng Thư Quý”.',
    signatureMechanicVi:
      'Có Dân Trạch riêng. Vận hành song song chuỗi nông sản Tô Châu (củ ấu, tơ tằm, thêu, vịt) cùng khai thác mỏ sắt, luyện sắt và mỏ đồng.',
    landmarksVi: [
      'Thung Lũng Đào Nguyên',
      'Huyện Nha Đào Hoa Nguyên',
      'Ao Củ Ấu & Xưởng Dệt Lụa',
      'Mỏ Sắt & Mỏ Đồng Sơn Cước',
    ],
    expeditions: [
      {
        titleVi: 'Lạc Bước Đào Hoa Nguyên',
        titleZh: '桃花源记',
        protagonistsVi: 'Đào Uyên Minh · Đào Đóa Nhi',
        summaryVi:
          'Men theo dòng suối rợp cánh hoa đào, khôi phục Thung Lũng Đào Nguyên và xây dựng thôn làng thanh bình tách biệt ồn ã phố thị.',
        keyItemsVi: ['Tơ tằm', 'Củ ấu', 'Quặng sắt', 'Quặng đồng'],
      },
    ],
  },
  cunqiuzhen: {
    cityId: 'cunqiuzhen',
    eraTitleVi: 'Thu Sắc Giang Nam · Tiểu Trấn Lưu Giữ Mùa Thu',
    geographyVi:
      'Tiểu trấn lá phong đỏ rực nằm cạnh vùng sông nước Tô Châu, nổi bật với khí hậu mát dịu và những con phố nghề thủ công tinh tế.',
    historyVi:
      'Nơi tụ hội nghệ nhân sơn mài, làm ô giấy dầu và dệt lụa mùa thu, giữ gìn nét thanh tao cổ điển của miền sông nước Ngô Việt.',
    unlockRequirementVi:
      'Tri Phủ cấp 15, đã mở Tô Châu Phủ và nhận Bản đồ Tồn Thu Trấn từ Triều Bản “Phùng Thu Thượng Thư Quý”.',
    signatureMechanicVi:
      'Có Dân Trạch riêng, sản xuất đầy đủ chuỗi tơ lụa, ô dù, sơn ta, đồ sơn mài cùng loạt công trình giải trí mùa thu.',
    landmarksVi: [
      'Huyện Nha Tồn Thu',
      'Lâm Gian Dã Thu',
      'Phố Xưởng Lụa & Sơn Mài',
    ],
    expeditions: [
      {
        titleVi: 'Dạo Bước Tồn Thu Trấn',
        titleZh: '存秋镇秋游',
        protagonistsVi: 'Văn Trưng Minh · Đường Bá Hổ · Thu Hòa',
        summaryVi:
          'Trang hoàng tiểu trấn sắc thu và tổ chức hội thưởng trăng – nghề thủ công dọc bờ kênh.',
        keyItemsVi: ['Sơn ta', 'Đồ sơn mài', 'Ô giấy dầu', 'Lụa tơ tằm'],
      },
    ],
  },
  jiangning: {
    cityId: 'jiangning',
    eraTitleVi: 'Phụ Huyện Kim Lăng · Hậu Phương Dệt Vân Cẩm Ứng Thiên',
    geographyVi:
      'Vùng ngoại ô trù phú ngay sát kinh thành Ứng Thiên Phủ, đất rộng người thưa, thuận lợi mở thêm đại công xưởng sản xuất.',
    historyVi:
      'Giang Ninh từ thời Minh là thủ phủ dệt Vân Cẩm tiến cống triều đình — loại gấm vóc tinh xảo mệnh danh “tấc gấm tấc vàng”.',
    unlockRequirementVi:
      'Tri Phủ đạt cấp 45 và giao nộp 1.000 tấm Vân Cẩm tại nhiệm vụ ở Ứng Thiên Phủ.',
    signatureMechanicVi:
      'Có Dân Trạch riêng, kế thừa toàn bộ dây chuyền sản xuất của Ứng Thiên Phủ (ruộng lúa, Vân Cẩm, sơn mài khảm xà cừ, đồ sứ) giúp mở rộng không gian quy hoạch.',
    landmarksVi: [
      'Huyện Nha Giang Ninh',
      'Khu Xưởng Dệt Vân Cẩm',
      'Xưởng Sơn Mài Khảm Xà Cừ',
    ],
    expeditions: [
      {
        titleVi: 'Khai Mở Giang Ninh Huyện',
        titleZh: '江宁织造',
        protagonistsVi: 'Chu Nguyên Chương · Lưu Bá Ôn · Tiểu Chinh',
        summaryVi:
          'Mở rộng khu dệt Vân Cẩm ngoài thành Kim Lăng để đáp ứng nhu cầu gấm vóc và vật tư ngày càng lớn của Ứng Thiên Phủ.',
        keyItemsVi: ['Vân Cẩm', 'Sơn mài khảm xà cừ', 'Lương thực'],
      },
    ],
  },
  wuxian: {
    cityId: 'wuxian',
    eraTitleVi: 'Cổ Huyện Ngô Trung · Đất Tơ Lụa & Thủy Sản Tô Châu',
    geographyVi:
      'Huyện cổ nằm kề bên Tô Châu Phủ với mạng lưới đầm hồ dày đặc thích hợp thả củ ấu, nuôi vịt và trồng dâu nuôi tằm.',
    historyVi:
      'Ngô Huyện là đất gốc của nền văn hóa Ngô Môn thư họa, nơi sinh dưỡng biết bao bậc danh sĩ và nghệ nhân dệt thêu kiệt xuất.',
    unlockRequirementVi:
      'Đã mở Tô Châu Phủ và nhận Bản đồ Ngô Huyện từ Triều Bản Khánh Điển Thượng Thư Quý.',
    signatureMechanicVi:
      'Có Dân Trạch riêng, vận hành trọn vẹn chuỗi sản xuất và tiệm thương mại phong cách Tô Châu để tăng sản lượng lụa – đồ thêu – sơn ta.',
    landmarksVi: [
      'Huyện Nha Ngô Huyện',
      'Ao Củ Ấu & Trại Nuôi Vịt',
      'Khu Viên Lâm & Xưởng Thêu',
    ],
    expeditions: [
      {
        titleVi: 'Phồn Hoa Ngô Huyện',
        titleZh: '吴县风物',
        protagonistsVi: 'Thẩm Chu · Văn Trưng Minh · Phùng Mộng Long',
        summaryVi:
          'Mở rộng khu thủ công tơ lụa và phố thương mại phụ cận để san sẻ mật độ công trình tại nội thành Tô Châu.',
        keyItemsVi: ['Tơ tằm', 'Đồ thêu', 'Củ ấu', 'Sơn ta'],
      },
    ],
  },
  yuhang: {
    cityId: 'yuhang',
    eraTitleVi: 'Cổ Huyện Dư Hàng · Rừng Tre, Đồi Trà & Tháp An Lạc',
    geographyVi:
      'Vùng đồi núi thanh tú phía Tây Bắc Hàng Châu Phủ, nổi tiếng với rừng tre bát ngát, đồi trà sương sớm và Tháp An Lạc cổ kính.',
    historyVi:
      'Dư Hàng là quê hương của nghệ thuật làm ô giấy dầu và quạt tre truyền thống cung cấp cho thương khách Tây Hồ suốt nhiều thế kỷ.',
    unlockRequirementVi: 'Đã mở Hàng Châu Phủ và nhận Bản đồ Dư Hàng Huyện.',
    signatureMechanicVi:
      'Có Dân Trạch riêng, cung ứng mạnh tre trúc, lá trà, quạt xếp, quạt tròn, giấy dầu và tơ lụa — hỗ trợ đắc lực cho Thương Trạm Hàng Châu.',
    landmarksVi: [
      'Huyện Nha Dư Hàng',
      'Tháp An Lạc',
      'Đồi Trà & Rừng Tre Dư Hàng',
    ],
    expeditions: [
      {
        titleVi: 'Hương Trà Dư Hàng',
        titleZh: '余杭茶竹',
        protagonistsVi: 'Bạch Cư Dị · Tô Thức · Lý Thanh Chiếu',
        summaryVi:
          'Phát triển vùng nguyên liệu tre – trà – quạt giấy làm hậu phương vững chắc cho kinh tế Thương Trạm tại Hàng Châu.',
        keyItemsVi: ['Lá trà', 'Tre trúc', 'Quạt xếp', 'Quạt tròn'],
      },
    ],
  },
  chongming: {
    cityId: 'chongming',
    eraTitleVi: 'Đảo Huyện Cửa Biển · Muối Trắng & Học Cung Sùng Minh',
    geographyVi:
      'Cù lao phù sa trù phú nơi cửa sông Trường Giang đổ ra biển, giàu muối biển, cua béo và đất trồng bông Tiêu Bố.',
    historyVi:
      'Đảo Sùng Minh gắn liền với lịch sử trị thủy, khai hoang ven biển và truyền thống hiếu học tại Sùng Minh Học Cung thời Minh.',
    unlockRequirementVi:
      'Tri Phủ đạt cấp 38 và nhận Bản đồ Sùng Minh từ Triều Bản Ngộ Đảo Thượng Thư Quý.',
    signatureMechanicVi:
      'Có Dân Trạch riêng, kế thừa dây chuyền sản xuất Tùng Giang gồm ruộng cải tiến, ao cua, xưởng nấu muối, vải Tiêu Bố và đóng giày.',
    landmarksVi: [
      'Huyện Nha Sùng Minh',
      'Sùng Minh Học Cung',
      'Xưởng Nấu Muối & Ao Cua',
    ],
    expeditions: [
      {
        titleVi: 'Khai Hoang Đảo Sùng Minh',
        titleZh: '崇明垦荒',
        protagonistsVi: 'Hoàng Đạo Bà · Từ Quang Khải · Thích Kế Quang',
        summaryVi:
          'Xây dựng hậu cứ lương thực – muối – vải Tiêu Bố trên đảo phù sa bảo vệ vùng duyên hải Tùng Giang.',
        keyItemsVi: ['Muối', 'Vải Tiêu Bố', 'Giày vải', 'Cua biển'],
      },
    ],
  },
  wuyuan: {
    cityId: 'wuyuan',
    eraTitleVi: 'Sắc Vàng Hoa Cải · Cổ Thôn Huy Phái & Văn Phòng Tứ Bảo',
    geographyVi:
      'Thung lũng núi non trùng điệp của vùng Huy Châu, mỗi độ xuân về rực rỡ biển hoa cải dầu bên những mái ngói đen tường trắng.',
    historyVi:
      'Vụ Nguyên là cái nôi của nhiều danh gia Huy Thương và nghệ nhân chế tác bút lông, mực tùng yên, giấy Trừng nổi danh thiên hạ.',
    unlockRequirementVi: 'Nhận Bản đồ Vụ Nguyên Huyện qua Triều Bản.',
    signatureMechanicVi:
      'Có Dân Trạch riêng, sản xuất ruộng hoa cải dầu, trà núi, tre trúc, sơn ta và trọn bộ Văn Phòng Tứ Bảo (Bút Uông, Mực Huy, Giấy Trừng).',
    landmarksVi: [
      'Huyện Nha Vụ Nguyên',
      'Biển Hoa Cải Dầu Vụ Nguyên',
      'Cụm Xưởng Bút Uông · Mực Huy · Giấy Trừng',
    ],
    expeditions: [
      {
        titleVi: 'Mùa Xuân Vụ Nguyên',
        titleZh: '婺源春色',
        protagonistsVi: 'Trình Đại Vị · Tống Ứng Tinh · Vương Trinh',
        summaryVi:
          'Mở rộng sản xuất Văn Phòng Tứ Bảo giữa thung lũng hoa cải để tiếp sức cho thương đoàn Huy Thương.',
        keyItemsVi: ['Mực Huy', 'Giấy Trừng', 'Bút Uông', 'Sơn ta'],
      },
    ],
  },
  jiangdu: {
    cityId: 'jiangdu',
    eraTitleVi: 'Huyện Cổ Giang Đô · Luyện Kim, Trâm Hoa & Ngọc Khí',
    geographyVi:
      'Nằm bên bờ Đại Vận Hà tiếp giáp Dương Châu Phủ, thuận lợi cả vận chuyển đường sông lẫn khai khoáng luyện kim.',
    historyVi:
      'Giang Đô từ cổ đại đã là đầu mối giao thương sầm uất của vùng Giang Hoài, nổi tiếng với nghề đúc đồng, làm gương đồng, chế tác ngọc và trang sức.',
    unlockRequirementVi:
      'Mở khóa Dương Châu Phủ và hoàn thành sự kiện “Giang Đô Chính Phong Quang” để nhận Bản đồ Giang Đô.',
    signatureMechanicVi:
      'Có Dân Trạch riêng, vận hành mỏ sắt, mỏ đồng, xưởng binh khí, xưởng trâm hoa, sơn mài khảm xà cừ và hệ tiệm ngọc – gương đồng.',
    landmarksVi: [
      'Huyện Nha Giang Đô',
      'Xưởng Trâm Hoa & Tiệm Ngọc Khí',
      'Khu Luyện Kim & Đúc Đồng',
    ],
    expeditions: [
      {
        titleVi: 'Giang Đô Chính Phong Quang',
        titleZh: '江都正风光',
        protagonistsVi: 'Bao Chửng · Đỗ Mục · Lý Thương Ẩn',
        summaryVi:
          'Chấn hưng phố nghề luyện kim và trang sức thủ công dọc kênh đào Giang Đô.',
        keyItemsVi: ['Quặng đồng', 'Quặng sắt', 'Trâm hoa', 'Đồ sơn mài'],
      },
    ],
  },
  yezidao: {
    cityId: 'yezidao',
    eraTitleVi: 'Hải Đảo Nhiệt Đới · Gáo Dừa, Cát Biển & Gió Nam',
    geographyVi:
      'Hòn đảo nắng ấm rợp bóng dừa xanh giữa biển biếc, bãi cát trắng mịn và những chiếc thuyền câu nhấp nhô ven bờ.',
    historyVi:
      'Đảo kỷ niệm 3 năm Giang Nam Bách Cảnh Đồ, nơi thương thuyền phương Nam dừng chân khai thác đặc sản dừa và cát biển.',
    unlockRequirementVi:
      'Tri Phủ đạt cấp 37 và tham gia sự kiện kỷ niệm 3 năm để nhận Bản đồ Đảo Dừa.',
    signatureMechanicVi:
      'Có Dân Trạch riêng và các công trình độc quyền trên đảo: Dừa Đầy Trái (thu hoạch gáo dừa), Xưởng Dây Dừa, Xưởng Cát Biển và Thuyền Câu Cá.',
    landmarksVi: [
      'Dừa Đầy Trái (Da Tử Đa Đa)',
      'Xưởng Dây Dừa & Xưởng Cát Biển',
      'Thuyền Câu Cá Ven Bờ',
    ],
    expeditions: [
      {
        titleVi: 'Dừa Bóng Giang Nam (Kỷ niệm 3 năm)',
        titleZh: '椰影江南悠悠居',
        protagonistsVi: 'Trịnh Hòa · Thích Kế Quang · A Minh',
        summaryVi:
          'Xây dựng cộng đồng hải đảo tự cung tự cấp từ cây dừa, cát biển và nghề đánh cá.',
        keyItemsVi: ['Gáo dừa', 'Dây thừng dừa', 'Cát biển', 'Muối biển'],
      },
    ],
  },
  zongyingdao: {
    cityId: 'zongyingdao',
    eraTitleVi: 'Đảo Cọ Bốn Mùa · Xơ Cọ, Vỏ Trai & Cửa Ngõ Long Cung',
    geographyVi:
      'Hòn đảo nhiệt đới thanh bình với rừng cọ rì rào, bãi biển lấp lánh vỏ trai và ánh lửa trại rực sáng về đêm.',
    historyVi:
      'Đảo kỷ niệm 4 năm Giang Nam Bách Cảnh Đồ, nổi tiếng với câu chuyện nghệ nhân A Dương lập nghiệp từ Xưởng Cọ và vợ chồng Trần Đại Lang mở Tiệm Đồ Cọ.',
    unlockRequirementVi:
      'Tri Phủ đạt cấp 37 và nhận Bản đồ Tông Ảnh Đảo từ sự kiện kỷ niệm 4 năm.',
    signatureMechanicVi:
      'Có Dân Trạch và bến tàu riêng. Sản xuất Xơ Cọ (Xưởng Cọ) và Vỏ Trai (Tiệm Đồ Cọ), dùng Vỏ Trai tìm đội múa rồng đổi đủ 15 Long Đăng để mở khóa bản đồ Long Cung!',
    landmarksVi: [
      'Xưởng Cọ & Tiệm Đồ Cọ',
      'Đống Lửa Trại Đêm Đảo',
      'Quán Đồ Uống Lạnh & Biệt Viện Hải Đảo',
    ],
    expeditions: [
      {
        titleVi: 'Tông Ảnh Lạc Sa Than · Đổi 15 Long Đăng Mở Long Cung',
        titleZh: '棕影落沙滩',
        protagonistsVi: 'Trương Chu Sư · Nghiêm Đại Nhân · Trần Đại Lang',
        summaryVi:
          'Thu hoạch vỏ trai trên bãi biển Tông Ảnh Đảo, đổi đủ 15 chiếc Long Đăng với đội múa rồng để khai mở lối xuống Long Cung Đông Hải.',
        keyItemsVi: ['Xơ cọ', 'Vỏ trai', 'Long Đăng (cần 15 chiếc)'],
      },
    ],
  },
  longgong: {
    cityId: 'longgong',
    eraTitleVi: 'Thủy Cung Đông Hải · San Hô, Thủy Tinh & Trấn Hải Thần Trân',
    geographyVi:
      'Kỳ cảnh thủy cung huyền ảo dưới lòng biển Đông, nơi san hô rực rỡ, ánh sáng thủy tinh lấp lánh và cột Trấn Hải Thần Trân uy nghi.',
    historyVi:
      'Vương quốc của Long Tộc Đông Hải gắn liền với truyền thuyết Đại Vũ trị thủy để lại thần thiết định hải, kết nối mật thiết với Ninh Ba Phủ và Tông Ảnh Đảo.',
    unlockRequirementVi:
      'Tri Phủ đạt cấp 37 và đổi đủ 15 Long Đăng tại Tông Ảnh Đảo để nhận Bản đồ Long Cung.',
    signatureMechanicVi:
      'Có Dân Trạch và bến tàu riêng. Sở hữu công trình độc quyền Xưởng San Hô, Tiệm Thủy Tinh cùng hệ công xưởng luyện kim – muối biển – dược liệu.',
    landmarksVi: [
      'Trấn Hải Thần Trân',
      'Xưởng San Hô & Tiệm Thủy Tinh',
      'Thủy Cung Dân Trạch',
    ],
    expeditions: [
      {
        titleVi: 'Khám Phá Thủy Cung Đông Hải',
        titleZh: '东海龙宫秘境',
        protagonistsVi: 'Long Mẫu · Long Nữ · Long Tịch · Long Ly · Na Tra',
        summaryVi:
          'Bước vào Long Cung dưới đáy biển, bảo vệ Trấn Hải Thần Trân và kiến tạo phố thị thủy cung rực rỡ san hô.',
        keyItemsVi: ['San hô', 'Thủy tinh', 'Muối tinh', 'Binh khí'],
      },
    ],
  },
  yundingwushan: {
    cityId: 'yundingwushan',
    eraTitleVi: 'Sơn Đỉnh Mây Mờ · Minh Ngõa, Hải Nguyệt & Sơn Cước',
    geographyVi:
      'Thị trấn ẩn hiện giữa biển mây trên đỉnh núi cao, không khí trong lành, kết hợp kiến trúc sơn cước với nghề thủ công tinh xảo.',
    historyVi:
      'Tiểu trấn chủ đề Vân Vụ Thượng Thư Quý, nổi bật với những mái ngói Minh Ngõa trong suốt bắt ánh nắng xuyên qua làn sương núi.',
    unlockRequirementVi:
      'Nhận Bản đồ Vụ Sơn từ Triều Bản “Vân Vụ Thượng Thư Quý”.',
    signatureMechanicVi:
      'Có Dân Trạch và bến tàu riêng, kết hợp dây chuyền Vân Cẩm – sơn mài của Ứng Thiên với Ao Hải Nguyệt và Xưởng Minh Ngõa.',
    landmarksVi: [
      'Huyện Nha Vân Đỉnh',
      'Ao Hải Nguyệt & Xưởng Minh Ngõa',
      'Phố Xưởng Sơn Mài Trên Mây',
    ],
    expeditions: [
      {
        titleVi: 'Dạo Chơi Vân Đỉnh Vụ Sơn',
        titleZh: '云顶雾山行',
        protagonistsVi: 'Lý Bạch · Từ Hà Khách · Thẩm Quát',
        summaryVi:
          'Khai phá vùng sơn trang trên mây và chế tác ngói Minh Ngõa tinh xảo từ vỏ Hải Nguyệt.',
        keyItemsVi: ['Vỏ Hải Nguyệt', 'Ngói Minh Ngõa', 'Vân Cẩm'],
      },
    ],
  },
  tongxin: {
    cityId: 'tongxin',
    eraTitleVi: 'Tiểu Trấn Tuổi Thơ · Kỳ Quan Núi Lựu Đỏ & Hội Chợ',
    geographyVi:
      'Tiểu trấn rực rỡ sắc màu với địa danh trung tâm là Núi Lựu Đỏ (Thạch Lựu Sơn) lấp lánh như hồng ngọc giữa vườn cây.',
    historyVi:
      'Tương truyền Công Du Ban khi kiến tạo Đồng Tâm Tiểu Trấn đã lấy cảm hứng từ trái lựu chín mọng rơi trước sân để điêu khắc nên kỳ quan Núi Lựu Đỏ.',
    unlockRequirementVi:
      'Nhận Bản đồ Đồng Tâm Tiểu Trấn từ Triều Bản “Huyễn Mộng Thượng Thư Quý”.',
    signatureMechanicVi:
      'Có Dân Trạch và bến tàu riêng, sở hữu đầy đủ công trình sản xuất nông – công – thương cùng kho kiến trúc giải trí phong phú.',
    landmarksVi: [
      'Kỳ Quan Núi Lựu Đỏ (Thạch Lựu Sơn)',
      'Huyện Nha Đồng Tâm',
      'Phố Tiệm Hỷ Phục & Đồ Thủ Công',
    ],
    expeditions: [
      {
        titleVi: 'Ký Ức Đồng Tâm Tiểu Trấn',
        titleZh: '童心小镇奇遇',
        protagonistsVi: 'Công Du Ban · Cẩu Thặng · Xuân Hoa',
        summaryVi:
          'Hoàn thiện kỳ quan Núi Lựu Đỏ và tạo nên khu hội chợ vui chơi rộn ràng tiếng cười trẻ nhỏ.',
        keyItemsVi: ['Vân Cẩm', 'Đồ sơn mài', 'Gốm sứ'],
      },
    ],
  },
  guigu: {
    cityId: 'guigu',
    eraTitleVi: 'Bí Cảnh Quỷ Cốc · Mê Cung Cổ Xưa & Căn Cứ Ẩn Mật',
    geographyVi:
      'Địa huyệt u tĩnh phủ đầy rêu xanh và dây leo cổ thụ, ẩn chứa công trình kỳ bí Quỷ Cốc Mê Cung với lối đi biến hóa khôn lường.',
    historyVi:
      'Nơi lưu giữ dấu tích của bậc kỳ nhân tung hoành gia thời cổ đại, được các nhà thám hiểm Giang Nam phát hiện và tu sửa thành căn cứ cư trú mới.',
    unlockRequirementVi: 'Nhận Bản đồ Quỷ Cốc Địa Huyệt từ sự kiện đặc biệt.',
    signatureMechanicVi:
      'Có Dân Trạch riêng, cho phép xây dựng đầy đủ dây chuyền sản xuất Ứng Thiên (lương thực, Vân Cẩm, gốm sứ, sơn mài, luyện đan) quanh kỳ quan Quỷ Cốc Mê Cung.',
    landmarksVi: [
      'Quỷ Cốc Mê Cung',
      'Huyện Nha Quỷ Cốc',
      'Khu Luyện Đan & Thủ Công Bí Cảnh',
    ],
    expeditions: [
      {
        titleVi: 'Thám Hiểm Quỷ Cốc Mê Cung',
        titleZh: '鬼谷迷宫探秘',
        protagonistsVi: 'Thiên Cơ Tử · Từ Hà Khách · Địch Nhân Kiệt',
        summaryVi:
          'Giải mã trận đồ Quỷ Cốc Mê Cung cổ xưa và khôi phục đời sống cư dân trong thung lũng địa huyệt.',
        keyItemsVi: ['Đan hoàn', 'Vân Cẩm', 'Sơn mài khảm xà cừ'],
      },
    ],
  },
};
