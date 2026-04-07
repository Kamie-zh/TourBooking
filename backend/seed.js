// backend/seed.js
const mongoose = require('mongoose');
const Tour = require('./models/Tour');

// 1. Kết nối MongoDB giống như db.js
const MONGO_URI = 'mongodb://127.0.0.1:27017/tourdb';

const toursData = [
  {
    name: 'Đà Lạt Chill 3N2Đ - Cà phê & Sương mù',
    image: 'https://www.homepaylater.vn/static/23fb4c28fc2d63e1d98b98c6c09ed702/2917b/3_tham_quan_mien_phi_mo_cua_suot_ngay_dem_a748069559.jpg?utm_source=chatgpt.com',
    price: 3200000,
    location:
      'Quảng trường Lâm Viên – Hồ Xuân Hương – Đồi chè Cầu Đất – Chợ Đà Lạt – Cà phê Túi Mơ To',
    days: 3,
    startDate: new Date('2026-01-15'),
    maxGuests: 25,
    description:
      'Tour Đà Lạt 3N2Đ đưa bạn khám phá các điểm check-in hot nhất: Quảng trường Lâm Viên, Hồ Xuân Hương, đồi chè Cầu Đất, chợ Đà Lạt về đêm và chill cà phê ở Túi Mơ To.'
  },
  {
    name: 'Đà Nẵng - Hội An 4N3Đ - Cầu Rồng & Phố cổ đèn lồng',
    image: 'https://atravel.vn/storage/upload/ctv/c%E1%BA%A7u%20r%E1%BB%93ng%20%C4%91%C3%A0%20n%E1%BA%B5ng/cau-rong-da-nang-1.jpg?utm_source=chatgpt.com',
    price: 4500000,
    location:
      'Cầu Rồng – Bãi biển Mỹ Khê – Bà Nà Hills – Cầu Vàng – Phố cổ Hội An (Chùa Cầu, sông Hoài, dãy quán cafe check-in ven sông)',
    days: 4,
    startDate: new Date('2026-02-05'),
    maxGuests: 30,
    description:
      'Kết hợp Đà Nẵng hiện đại và Hội An cổ kính: tắm biển Mỹ Khê, check-in Cầu Rồng, Bà Nà Hills - Cầu Vàng và dạo Phố cổ Hội An lung linh đèn lồng.'
  },
  {
    name: 'Phú Quốc 4N3Đ - Hoàng hôn Sunset Sanato & Hòn Thơm',
    image: 'https://cdn3.ivivu.com/2022/08/honthom.jpg?utm_source=chatgpt.com',
    price: 6500000,
    location:
      'Sunset Sanato – Bãi Sao – GrandWorld Phú Quốc – Cáp treo Hòn Thơm – Chợ đêm Phú Quốc',
    days: 4,
    startDate: new Date('2026-03-10'),
    maxGuests: 28,
    description:
      'Phú Quốc 4N3Đ dành cho tín đồ biển đảo: check-in hoàng hôn ở Sunset Sanato, tắm biển Bãi Sao, vui chơi GrandWorld về đêm và trải nghiệm cáp treo Hòn Thơm.'
  },
  {
    name: 'Cần Thơ 2N1Đ – Chợ Nổi Cái Răng & Bến Ninh Kiều',
    image: 'https://cuongdulich.com/assets/posts/1572320406-sapa_2.jpg?utm_source=chatgpt.com',
    price: 2100000,
    location:
      'Chợ nổi Cái Răng - Bến Ninh Kiều - Nhà cổ Bình Thủy - Thiền viện Trúc Lâm Phương Nam - Cầu đi bộ Cần Thơ - Phố đi bộ Hai Bà Trưng - Cồn Sơn',
    days: 2,
    startDate: new Date('2026-03-18'),
    maxGuests: 40,
    description:
      'Hành trình khám phá Cần Thơ - trái tim miền Tây: dậy sớm đi chợ nổi Cái Răng, thưởng thức bún riêu - hủ tiếu trên ghe. Tham quan Nhà cổ Bình Thủy, check-in Bến Ninh Kiều, Thiền viện Trúc Lâm Phương Nam và dạo phố đi bộ Hai Bà Trưng buổi tối. Trải nghiệm cuộc sống sông nước chân thật.'
  },
  {
    name: 'An Giang 3N2Đ - Rừng Tràm Trà Sư & Miếu Bà Chúa Xứ',
    image: 'https://vcdn1-dulich.vnecdn.net/2023/10/18/TS11-8180-1697622340.jpg?dpr=1&fit=crop&h=0&q=100&s=Yd4OyPJ2_Ff9dlD5Znylzw&w=0&utm_source=chatgpt.com',
    price: 1900000,
    location:
      'Miếu Bà Chúa Xứ Núi Sam - Rừng Tràm Trà Sư - Hồ Soài So - Hồ Soài Chek - Làng Chăm Châu Phong - Chợ Châu Đốc - Quán cà phê Mekong View ven sông Hậu',
    days: 3,
    startDate: new Date('2026-04-12'),
    maxGuests: 35,
    description:
      'An Giang nổi tiếng với cảnh sắc miền Tây sông nước hòa cùng văn hóa tâm linh. Hành trình đưa bạn trải nghiệm Miếu Bà Chúa Xứ Núi Sam linh thiêng, rừng tràm Trà Sư xanh mướt với đường nước ven rừng tuyệt đẹp, tham quan làng Chăm Châu Phong, ngắm cảnh Hồ Soài So và thưởng thức ẩm thực đậm chất miền Tây tại chợ Châu Đốc. Lịch trình nhẹ nhàng, phù hợp gia đình, nhóm bạn thích cảnh sông nước và không gian yên bình.'
  },
  {
    name: 'Nha Trang 3N2Đ - Biển xanh & VinWonders',
    image: 'https://www.homepaylater.vn/static/ea0068f36e22e004c92c85af9c002f26/2_hon_chong_nam_cach_trung_tam_thanh_pho_chi_khoang_3_km_1220890f75.jpg?utm_source=chatgpt.com',
    price: 3600000,
    location:
      'Tháp Bà Ponagar – Hòn Chồng – VinWonders Nha Trang – Chợ Đầm – Quán cà phê view biển đường Trần Phú',
    days: 3,
    startDate: new Date('2026-01-25'),
    maxGuests: 30,
    description:
      'Khám phá Nha Trang với combo tắm biển, Tháp Bà Ponagar, Hòn Chồng, VinWonders và chợ Đầm. Buổi tối café view biển dọc đường Trần Phú.'
  },
  {
    name: 'Sapa 3N2Đ - Săn mây Fansipan & Bản Cát Cát',
    image: 'https://fansipanlegend.sunworld.vn/wp-content/uploads/2024/04/1-ban-cat-cat.png?utm_source=chatgpt.com',
    price: 3900000,
    location:
      'Nhà thờ đá Sapa – Fansipan Legend – Bản Cát Cát – Đèo Ô Quy Hồ – Quán cafe view thung lũng Mường Hoa',
    days: 3,
    startDate: new Date('2026-02-20'),
    maxGuests: 22,
    description:
      'Check-in Sapa mờ sương: nhà thờ đá, cáp treo Fansipan, bản Cát Cát, đèo Ô Quy Hồ và café view thung lũng Mường Hoa.'
  },
  {
    name: 'Mộc Châu 3N2Đ - Đồi chè & Cầu kính Bạch Long',
    image: 'https://mocchauisland.com/upload/staticpage/thumb_870x0/staticpage-1671523726.jpg?utm_source=chatgpt.com',
    price: 4000000,
    location:
      'Đồi chè trái tim - Cầu kính Bạch Long - Đồi mận Nà Ka - Thác Dải Yếm - Quán homestay, cafe view đồi ở trung tâm Mộc Châu',
    days: 3,
    startDate: new Date('2026-02-02'),
    maxGuests: 30,
    description:
      'Mộc Châu với khí hậu mát mẻ quanh năm: check-in đồi chè trái tim, thử cảm giác mạnh trên cầu kính Bạch Long, tham quan đồi mận Nà Ka (mùa hoa/mùa quả) và thác Dải Yếm. Nghỉ tại homestay/cafe view đồi, phù hợp nhóm bạn cần chuyến đi chill, tránh xa ồn ào thành phố.'
  },
  {
    name: 'Ninh Bình 2N1Đ - Tràng An & Hang Múa',
    image: 'https://thungnham.com/wp-content/uploads/2024/03/khu-du-lich-trang-an-2.webp?utm_source=chatgpt.com',
    price: 2600000,
    location:
      'Tràng An – Hang Múa – Chùa Bái Đính – Tuyệt Tình Cốc Ninh Bình – Quán cafe view núi ở Tam Cốc',
    days: 2,
    startDate: new Date('2026-01-28'),
    maxGuests: 28,
    description:
      'Đi thuyền Tràng An, leo Hang Múa, tham quan Bái Đính, ghé Tuyệt Tình Cốc và café view núi ở Tam Cốc.'
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Đã kết nối MongoDB');

    // XÓA TOÀN BỘ TOUR CŨ
    await Tour.deleteMany({});
    console.log('🧹 Đã xoá toàn bộ tour cũ');

    // THÊM TOUR MỚI
    await Tour.insertMany(toursData);
    console.log(`🌱 Đã thêm ${toursData.length} tour mẫu vào database`);

    process.exit(0);
  } catch (err) {
    console.error('Lỗi seed data:', err);
    process.exit(1);
  }
}

seed();
