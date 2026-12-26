// Ngân hàng bài tập Chương 4 Toán 12 nguồn SGK Kết nối tri thức & VietJack
export const CH4_EXERCISES = {
  "14-1": [
    {
      "question": "Cho ∫f(x)dx = F(x), ∫g(x)dx = G(x). Khi đó I = ∫[2g(x) - f(x)] bằng",
      "answers": [
        "2G(x) - F(x)",
        "2F(x) + G(x)",
        "2F(x) - G(x)",
        "F(x) - 2G(x)"
      ],
      "explain": "I = ∫2g(x)dx-∫f(x)dx I = 2∫g(x)dx-∫f(x)dx I = 2G(x)-F(x)",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Công thức tích phân của hàm số",
        "params": {
          "tag": "Công thức tích phân của hàm số",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"180\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"24\" fill=\"#0f172a\" text-anchor=\"middle\">I = ∫[2g(x) - f(x)]</text></svg>"
        }
      }
    },
    {
      "question": "∫x⁵dx bằng",
      "answers": [
        "x⁶/6 + C",
        "5x⁴ + C",
        "x⁴ + C",
        "-x⁶/6 + C"
      ],
      "explain": "Ta có: ∫x⁵dx = x⁶/6 + C"
    },
    {
      "question": "Nguyên hàm của hàm số f(x) = cosx bằng",
      "answers": [
        "∫cosxdx = sinx + C",
        "∫cosxdx = (sinx)/(2) + C",
        "∫cosxdx = -sinx + C",
        "∫cosxdx = (cos²x)/(2) + C"
      ],
      "explain": "Ta có: ∫cosxdx = sinx + C."
    },
    {
      "question": "Cho hai hàm số f(x),g(x) là hàm số liên tục, có F(x),G(x) lần lượt là nguyên hàm của f(x),g(x). Xét các mệnh đề sau: (I). F(x) + G(x) là một nguyên hàm của f(x) + g(x). (II).kF(x) là một nguyên hàm của kf(x) với k ≠ 0. (III). F(x).G(x) là một nguyên hàm của f(x).g(x). Các mệnh đề đúng là",
      "answers": [
        "(I) và (II)",
        "(II) và (III)",
        "(I) và (III)",
        "Cả ba mệnh đề"
      ],
      "explain": "II. Thông hiểu"
    },
    {
      "question": "Nguyên hàm của hàm số f(x) = cos3x bằng",
      "answers": [
        "∫cos3xdx = (sin3x)/(3) + C",
        "∫cos3xdx = 3sin3x + C",
        "∫cos3xdx = -3sin3x + C",
        "∫cos3xdx = -(sin3x)/(3) + C"
      ],
      "explain": "Ta có công thức ∫cos(ax + b)dx = 1/asin(ax + b) + C. Do đó ∫cos3xdx = (sin3x)/(3) + C."
    }
  ],
  "14-2": [
    {
      "question": "Nguyên hàm của hàm số f(x) = x²-3x + 1/x là",
      "answers": [
        "x³/3-3/2x² + ln(x) + C",
        "2x-3-1/x² + C",
        "x³/3 + 3/2x² + lnx + C",
        "x³/3-3/2x² + lnx + C"
      ],
      "explain": "Ta có: ∫f(x)dx = ∫(x²-3x + 1/x)dx = ∫x²dx-∫3xdx + ∫1/xdx = x³/3-3/2x² + ln(x) + C."
    },
    {
      "question": "Hàm số F(x) = 2sinx-3cosx + 1 là một nguyên hàm của hàm số nào sau đây?",
      "answers": [
        "f(x) = 2cosx + 3sinx",
        "f(x) = 2sinx-3cosx",
        "f(x) = -2cosx + 3sinx",
        "f(x) = -2cosx-3sinx"
      ],
      "explain": "Ta có: f(x) = F^'(x) = (2sinx-3cosx + 1)^' = 2cosx + 3sinx. Vậy F(x) = 2sinx-3cosx + 1 là một nguyên hàm của hàm số f(x) = 2cosx + 3sinx."
    },
    {
      "question": "Tìm nguyên hàm của hàm số f(x) = e^(3x)(1-3e^(-5x))",
      "answers": [
        "1/3e^(3x) + 3/2e^(-2x) + C",
        "1/3e^(3x)-3/2e^(-2x) + C",
        "e^(3x)-3e^(-2x) + C",
        "e^(3x) + 6e^(-2x) + C"
      ],
      "explain": "Ta có: ∫f(x)dx = ∫e^(3x)(1-3e^(-5x))dx = ∫(e^(3x)-3e^(-2x))dx = ∫e^(3x)dx-3∫e^(-2x)dx = (e^(3x))/(3) + 3/2e^(-2x) + C. III. Vận dụng"
    },
    {
      "question": "Một vật chuyển động với gia tốc a(t) = 3t² + t(m/s²). Biết rằng vận tốc ban đầu của vật là 2(m/s). Vận tốc của vật đó sau hai giây là.",
      "answers": [
        "12(m/s)",
        "8(m/s)",
        "10(m/s)",
        "16(m/s)"
      ],
      "explain": "Phương trình vận tốc của vật là v(t) = ∫a(t)dt = ∫(3t² + t)dt = t³+t²/2+C. Mà vận tốc ban đầu của vật là 2(m/s) hay v(0) = 2(m/s). Do đó, ta có C = 2. Suy ra v(t) = t³ + t²/2 + 2. Vậy vận tốc của vật đó sau 2 giây là: v(2) = 2³ + 2²/2 + 2 = 12(m/s)"
    },
    {
      "question": "Cho hàm số y = f(x) có đạo hàm là f^'(x) = 12x² + 2,∀x ∈ ℝ và f(1) = 3. Biết F(x) là nguyên hàm của f(x) thỏa mãn F(0) = 2. Tính F(1).",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm tổng hợp Toán 12 Chương 3 Trắc nghiệm Toán 12 Bài 12: Tích phân Trắc nghiệm Toán 12 Bài 13: Ứng dụng hình học của tích phân Trắc nghiệm tổng hợp Toán 12 Chương 4 Trắc nghiệm Toán 12 Bài 14: Phương trình mặt phẳng Trắc nghiệm Toán 12 Bài 15: Phương trình đường thẳng trong không gian Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "15-1": [
    {
      "question": "Cho hàm số y = f(x) liên tục trên đoạn (a;b). Gọi F(x) là một nguyên hàm của hàm số f(x) trên đoạn (a;b). Chọn mệnh đề đúng.",
      "answers": [
        "∫_a^bf(x)dx = F(b)-F(a)",
        "∫_a^bf(x)dx = F(b) + F(a)",
        "∫_a^bf(x)dx = F(a)-F(b)",
        "∫_a^bf(x)dx = F²(b)-F²(a)"
      ],
      "explain": "Ta có:"
    },
    {
      "question": "Cho hàm số y = f(x) liên tục trên đoạn (a;b). Gọi F(x) là một nguyên hàm của hàm số f(x) trên đoạn (a;b). Chọn mệnh đề sai.",
      "answers": [
        "∫_a^af(x)dx = 1",
        "∫_a^bf(x)dx = F(b)-F(a)",
        "∫_a^af(x)dx = 0",
        "∫_a^bf(x)dx = -∫_b^af(x)dx"
      ],
      "explain": "Đáp án đúng là: ∫_a^af(x)dx = 1."
    },
    {
      "question": "Cho hàm số y = f(x) có đạo hàm f^'(x) và f^'(x) liên tục trên đoạn (a;b). Gọi F(x) là một nguyên hàm của hàm số f(x) trên đoạn (a;b). Chọn mệnh đề đúng.",
      "answers": [
        "∫_a^bf^'(x)dx = f(b)-f(a)",
        "∫_a^bf^'(x)dx = F(b)-F(a)",
        "∫_a^bF(x)dx = f(b)-f(a)",
        "∫_a^bf^'(x)dx = f^'(b)-f^'(a)"
      ],
      "explain": "Đáp án đúng là: ∫_a^bf^'(x)dx = f(b)-f(a)."
    },
    {
      "question": "Cho hàm số y = f(x),y = g(x) liên tục trên đoạn [{ a; ; b }], k là hằng số . Xét các mệnh đề sau: a) ∫_a^b(f(x) + g(x))dx = ∫_a^bf(x)dx + ∫_a^bg(x)dx. b) ∫_a^bf(x).g(x)dx = ∫_a^bf(x)dx.∫_a^bg(x)dx. c) ∫_a^bkf(x)dx = k∫_a^bf(x)dx. d) ∫_a^b(f(x))/(g(x))dx = (∫_a^bf(x)dx)/(∫_a^bg(x)dx). Số mệnh đề đúng là",
      "answers": [
        "2",
        "1",
        "3",
        "4"
      ],
      "explain": "Ta có mệnh đề a và c là mệnh đề đúng."
    },
    {
      "question": "Cho hàm số y = f(x) liên tục trên ℝ và a,b,c ∈ ℝ thỏa mãn a",
      "answers": [
        "∫_a^cf(x)dx = ∫_a^bf(x)dx + ∫_b^cf(x)dx",
        "∫_a^cf(x)dx = ∫_a^bf(x)dx.∫_b^cf(x)dx",
        "∫_a^cf(x)dx = ∫_a^bf(x)dx-∫_b^cf(x)dx",
        "∫_a^cf(x)dx = ∫_a^bf(x)dx + ∫_c^bf(x)dx"
      ],
      "explain": "Với hàm số y = f(x) liên tục trên ℝ và a,b,c ∈ ℝ thỏa mãn a ∫_a^cf(x)dx = ∫_a^bf(x)dx + ∫_b^cf(x)dx. II. Thông hiểu"
    }
  ],
  "15-2": [
    {
      "question": "Tính I = ∫_-1^0(2x + 3)²dx",
      "answers": [
        "I = 13/3",
        "I = 14/3",
        "I = -13/3",
        "I = 26/3"
      ],
      "explain": "Đáp án đúng là: I = 13/3."
    },
    {
      "question": "Cho ∫_0^1f(x)dx = -1;∫_0^3f(x)dx = 5. Tính ∫_1^3f(x)dx",
      "answers": [
        "6",
        "3",
        "5",
        "4"
      ],
      "explain": "Ta có: ∫_0^3f(x)dx = ∫_0^1f(x)dx + ∫_1^3f(x)dx Suy ra ∫_1^3f(x)dx = ∫_0^3f(x)dx-∫_0^1f(x)dx = 5-(-1) = 6."
    },
    {
      "question": "Tính tích phân ∫_0^1e^(3x + 1)dx bằng",
      "answers": [
        "1/3(e⁴-e)",
        "1/3(e⁴ + e)",
        "e⁴-e",
        "e³-e"
      ],
      "explain": "Đáp án đúng là: 1/3(e⁴-e)."
    },
    {
      "question": "Giá trị ∫_0^π/2sinxdx bằng",
      "answers": [
        "1",
        "0",
        "−1",
        "π/2"
      ],
      "explain": "III. Vận dụng"
    },
    {
      "question": "Một vật chuyển động với vận tốc 10 m/s thì tăng tốc với gia tốc được tính theo thời gian là a(t) = t² + 3t. Tính quãng đường vật đi được trong khoảng thời gian 6 giây kể từ khi vật bắt đầu tăng tốc.",
      "answers": [
        "276 m",
        "136 m",
        "126 m",
        "216 m"
      ],
      "explain": "Ta có: v(t) = ∫a(t)dt = ∫(t² + 3t)dt = t³/3 + 3/2t² + C. Mà có v(0) = 10 m/s nên ta có C = 10. Suy ra v(t) = t³/3 + 3/2t² + 10. Quãng đường vật đi được trong khoảng thời gian 6 giây kể từ khi vật bắt đầu tăng tốc là s(t) = ∫_0^6v(t)dt = ∫_0^6(t³/3 + 3/2t² + 10)dt = 276 m."
    },
    {
      "question": "Cho A = \\int_0^1 (x^2 - x + 2024m) dx = 5. Tính B = \\int_1^2 (x^2 - 3x + 49/6) dx.",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 11: Nguyên hàm Trắc nghiệm Toán 12 Bài 13: Ứng dụng hình học của tích phân Trắc nghiệm tổng hợp Toán 12 Chương 4 Trắc nghiệm Toán 12 Bài 14: Phương trình mặt phẳng Trắc nghiệm Toán 12 Bài 15: Phương trình đường thẳng trong không gian Trắc nghiệm Toán 12 Bài 16: Công thức tính góc trong không gian Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "16-1": [
    {
      "question": "Thể tích V của khối tròn xoay giới hạn bởi đồ thị hàm số y = f(x), trục Ox và hai đường thẳng x = a , x = b a Ox là:",
      "answers": [
        "V = π∫_a^bf²(x)dx",
        "V = π∫_a^bf(x)dx",
        "V = π²∫_a^bf²(x)dx",
        "V = ∫_a^bf²(x)dx"
      ],
      "explain": "Đáp án đúng là: V = π∫_a^bf²(x)dx."
    },
    {
      "question": "Gọi S là diện tích hình phẳng giới hạn bởi các đường y = f(x), trục hoành và hai đường thẳng x = -3, x = 2. Đặt a = ∫_{-3}^{1} f(x)dx, b = ∫_{1}^{2} f(x)dx. Mệnh đề nào dưới đây là đúng?",
      "answers": [
        "S = b - a",
        "S = a + b",
        "S = a - b",
        "S = -a - b"
      ],
      "explain": "= -∫_-3^1f(x)dx + ∫_1^2f(x)dx = b-a.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số và diện tích hình phẳng",
        "params": {
          "tag": "Đồ thị hàm số và diện tích hình phẳng",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><defs><pattern id=\"hatch\" width=\"8\" height=\"8\" patternTransform=\"rotate(45 0 0)\" patternUnits=\"userSpaceOnUse\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"8\" stroke=\"#475569\" stroke-width=\"1\"/></pattern></defs><path d=\"M 40 170 C 90 200, 150 140, 200 110 C 230 90, 260 40, 290 10 L 300 0\" fill=\"none\" stroke=\"none\" id=\"curvePath\"/><path d=\"M 45 167 C 100 160, 140 162, 190 125 C 220 100, 255 50, 280 15\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\"/><path d=\"M 45 120 L 45 167 L 190 125 L 190 120 Z\" fill=\"url(#hatch)\"/><path d=\"M 190 120 L 190 125 L 265 15 L 265 50 Z\" fill=\"url(#hatch)\"/><path d=\"M 45 120 L 45 167\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><path d=\"M 265 15 L 265 50\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"120\" x2=\"330\" y2=\"120\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"330,120 320,116 320,124\" fill=\"#1e293b\"/><line x1=\"190\" y1=\"200\" x2=\"190\" y2=\"20\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"190,20 186,30 194,30\" fill=\"#1e293b\"/><circle cx=\"190\" cy=\"120\" r=\"2.5\" fill=\"#2563eb\"/><text x=\"175\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">O</text><text x=\"340\" y=\"125\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\" font-style=\"italic\">x</text><text x=\"175\" y=\"15\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\" font-style=\"italic\">y</text><text x=\"35\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">-3</text><text x=\"110\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">1</text><text x=\"260\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">2</text><line x1=\"45\" y1=\"117\" x2=\"45\" y2=\"123\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"117\" x2=\"115\" y2=\"123\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"265\" y1=\"117\" x2=\"265\" y2=\"123\" stroke=\"#1e293b\" stroke-width=\"1.5\"/></svg>"
        }
      }
    },
    {
      "question": "Gọi S là diện tích hình phẳng giới hạn bởi các đường y = 3^x,y = 0,x = 0,x = 2.Mệnh đề nào dưới đây là đúng?",
      "answers": [
        "S = ∫_0^23^xdx",
        "S = π∫_0^23^(2x)dx",
        "S = π∫_0^23^xdx",
        "S = ∫_0^23^(2x)dx"
      ],
      "explain": "Đáp án đúng là: S = ∫_0^23^xdx."
    },
    {
      "question": "Cho hàm số y = f(x) liên tục trên ℝ. Gọi S là diện tích hình phẳng giới hạn bởi các đường y = f(x), y = 0, x = -2, x = 3 (như hình vẽ). Mệnh đề nào dưới đây là đúng?",
      "answers": [
        "S = ∫_{-2}^{1} f(x)dx - ∫_{1}^{3} f(x)dx",
        "S = -∫_{-2}^{1} f(x)dx - ∫_{1}^{3} f(x)dx",
        "S = -∫_{-2}^{1} f(x)dx + ∫_{1}^{3} f(x)dx",
        "S = ∫_{-2}^{1} f(x)dx + ∫_{1}^{3} f(x)dx"
      ],
      "explain": "= ∫_-2^1f(x)dx-∫_1^3f(x)dx. II. Thông hiểu",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số và diện tích hình phẳng",
        "params": {
          "tag": "Đồ thị hàm số và diện tích hình phẳng",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><path d=\"M 70 145 Q 120 15 170 145 T 270 145\" fill=\"#e2e8f0\" opacity=\"0.7\"/><path d=\"M 270 145 Q 310 215 320 215\" fill=\"#e2e8f0\" opacity=\"0.7\"/><line x1=\"40\" y1=\"145\" x2=\"320\" y2=\"145\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><line x1=\"170\" y1=\"200\" x2=\"170\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 0 L 10 5 L 0 10 z\" fill=\"#1e293b\"/></marker></defs><text x=\"330\" y=\"140\" fill=\"#0f172a\" font-family=\"Arial\" font-size=\"14\">x</text><text x=\"180\" y=\"25\" fill=\"#0f172a\" font-family=\"Arial\" font-size=\"14\">y</text><text x=\"150\" y=\"162\" fill=\"#0f172a\" font-family=\"Arial\" font-size=\"14\">O</text><text x=\"105\" y=\"145\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">-2</text><circle cx=\"110\" cy=\"145\" r=\"3\" fill=\"#0f172a\"/><text x=\"210\" y=\"145\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">1</text><circle cx=\"215\" cy=\"145\" r=\"3\" fill=\"#0f172a\"/><text x=\"295\" y=\"145\" font-family=\"Arial\" font-size=\"14\" fill=\"#0f172a\">3</text><circle cx=\"300\" cy=\"145\" r=\"3\" fill=\"#0f172a\"/><path d=\"M 80 180 Q 120 15 170 145 T 215 145 Q 260 210 300 145\" fill=\"none\" stroke=\"#000000\" stroke-width=\"2.5\"/><text x=\"240\" y=\"50\" font-family=\"Arial\" font-size=\"16\" font-weight=\"bold\" fill=\"#000000\">y = f(x)</text></svg>"
        }
      }
    },
    {
      "question": "Diện tích hình phẳng giới hạn bởi đồ thị hàm số y = (x-2)²-1, trục hoành và hai đường thẳng x = 1,x = 2 bằng",
      "answers": [
        "2/3",
        "1/3",
        "3/2",
        "7/3"
      ],
      "explain": "Đáp án đúng là: 2/3."
    }
  ],
  "16-2": [
    {
      "question": "Tính diện tích hình phẳng giới hạn bởi các đường y = x² + 1,x = -1,x = 2 và trục hoành.",
      "answers": [
        "S = 6",
        "S = 16",
        "S = 13/6",
        "S = 13"
      ],
      "explain": "Đáp án đúng là: S = 6."
    },
    {
      "question": "Cho hình phẳng D giới hạn bởi đường cong y = x² + 1, trục hoành và các đường thẳng x = 0,x = 3. Khối tròn xoay tạo thành khi quay D quanh trục hoành có thể tích V bằng",
      "answers": [
        "V = (348π)/(5)",
        "V = 12π",
        "V = 32π",
        "V = 9π"
      ],
      "explain": "Đáp án đúng là: V = (348π)/(5)."
    },
    {
      "question": "Diện tích hình phẳng giới hạn bởi đồ thị các hàm số y = x³-6x, y = x² (phần tô đậm trong hình sau) bằng:",
      "answers": [
        "S = ∫_(-2)^(0) (x³-6x-x²)dx - ∫_(0)^(3) (x³-6x-x²)dx",
        "S = ∫_(-2)^(0) (x³-6x-x²)dx",
        "S = ∫_(-2)^(3) (x³-6x-x²)dx",
        "S = ∫_(-2)^(9) (x²-x³+6x)dx"
      ],
      "explain": "Ta có: S = ∫_-2^3(x³-6x-x²)dx = ∫_-2^0(x³-6x-x²)dx + ∫_0^3(x³-6x-x²)dx = ∫_-2^0(x³-6x-x²)dx-∫_0^3(x³-6x-x²)dx. III. Vận dụng",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Diện tích hình phẳng giới hạn bởi hai đồ thị hàm số",
        "params": {
          "tag": "Diện tích hình phẳng giới hạn bởi hai đồ thị hàm số",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 300\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(150, 220)\"><path d=\"M-120,-180 L-120,40 M-120,40 L160,40\" stroke=\"#000\" stroke-width=\"1.5\"/><path d=\"M160,40 L152,36 M160,40 L152,44\" stroke=\"#000\" stroke-width=\"1.5\"/><path d=\"M-120,40 L-120,-200 M-120,-200 L-124,-192 M-120,-200 L-116,-192\" stroke=\"#000\" stroke-width=\"1.5\"/><text x=\"170\" y=\"45\" font-family=\"Arial\" font-size=\"16\" font-style=\"italic\" fill=\"#000\">x</text><text x=\"-110\" y=\"-190\" font-family=\"Arial\" font-size=\"16\" font-style=\"italic\" fill=\"#000\">y</text><text x=\"-135\" y=\"55\" font-family=\"Arial\" font-size=\"14\" font-style=\"italic\" fill=\"#000\">O</text><path d=\"M-120,40 C-110,35 -90,15 -60,0 C-30,-15 0,40 30,10 C60,-20 90,-140 110,-180\" stroke=\"#dc2626\" stroke-width=\"2\" fill=\"none\"/><path d=\"M-110,-150 C-90,-80 -60,-20 -40,-10 C-10,0 20,-10 60,-50 C90,-80 110,-150 115,-160\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\"/><path d=\"M-60,0 C-30,-15 0,40 30,10 C60,-20 90,-140 110,-180 L115,-160 C110,-150 90,-80 60,-50 C20,-10 -10,0 -40,-10 C-60,-20 -90,-80 -110,-150 Z\" fill=\"#fed7aa\" opacity=\"0.7\"/><path d=\"M-60,0 C-30,-15 0,40 30,10 C60,-20 90,-140 110,-180 L110,40 L-60,40 Z\" fill=\"#fed7aa\" opacity=\"0.5\"/><line x1=\"-95\" y1=\"40\" x2=\"-95\" y2=\"-70\" stroke=\"#000\" stroke-dasharray=\"4,4\"/><line x1=\"-120\" y1=\"-70\" x2=\"-95\" y2=\"-70\" stroke=\"#000\" stroke-dasharray=\"4,4\"/><line x1=\"110\" y1=\"40\" x2=\"110\" y2=\"-180\" stroke=\"#000\" stroke-dasharray=\"4,4\"/><line x1=\"-120\" y1=\"-180\" x2=\"110\" y2=\"-180\" stroke=\"#000\" stroke-dasharray=\"4,4\"/><text x=\"-105\" y=\"58\" font-family=\"Arial\" font-size=\"14\" fill=\"#000\">-2</text><text x=\"105\" y=\"58\" font-family=\"Arial\" font-size=\"14\" fill=\"#000\">3</text><text x=\"-140\" y=\"-65\" font-family=\"Arial\" font-size=\"14\" fill=\"#000\">4</text><text x=\"-140\" y=\"-175\" font-family=\"Arial\" font-size=\"14\" fill=\"#000\">9</text></g></svg>"
        }
      }
    },
    {
      "question": "Một người chạy trong thời gian 1 giờ, vận tốc v (km/h) phụ thuộc vào thời gian t (h) có đồ thị là một phần parabol với đỉnh I(1/2;8) và trục đối xứng song song với trục tung như hình bên. Tính quãng đường s người đó chạy được trong khoảng thời gian 45 phút, kể từ khi chạy?",
      "answers": [
        "4,5 km",
        "4 km",
        "5 km",
        "5,5 km"
      ],
      "explain": "Gọi parabol là (P):y = ax² + bx + c. Từ hình vẽ ta có (P) đi qua điểm có tọa độ (0; 0); (1; 0) và I(1/2;8). Ta có: {{ a + b + c = 0 | c = 0 | a/4 + b/2 + c = 8 } ⇔ {{ a = -32 | b = 32 | c = 0. } Suy ra (P):y = -32x² + 32x. Đổi 45 phút = 3/4 giờ. Vậy quãng đường người đó đi được là",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị vận tốc theo thời gian t",
        "params": {
          "tag": "Đồ thị vận tốc theo thời gian t",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(60, 20)\"><line x1=\"0\" y1=\"160\" x2=\"260\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"40\" y1=\"180\" x2=\"40\" y2=\"10\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><text x=\"270\" y=\"164\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-style=\"italic\">t</text><text x=\"26\" y=\"15\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-style=\"italic\">v</text><text x=\"25\" y=\"165\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"12\">0</text><line x1=\"130\" y1=\"160\" x2=\"130\" y2=\"30\" stroke=\"#1e293b\" stroke-dasharray=\"3,3\" stroke-width=\"1.2\"/><line x1=\"40\" y1=\"30\" x2=\"130\" y2=\"30\" stroke=\"#1e293b\" stroke-dasharray=\"3,3\" stroke-width=\"1.2\"/><text x=\"20\" y=\"33\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"12\">8</text><text x=\"127\" y=\"180\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"12\">1</text><text x=\"125\" y=\"189\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"12\">2</text><line x1=\"127\" y1=\"174\" x2=\"133\" y2=\"174\" stroke=\"#1e293b\" stroke-width=\"1\"/><text x=\"210\" y=\"165\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"12\">1</text><path d=\"M 40 160 Q 130 -40 220 160\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/></g><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 0 L 10 5 L 0 10 z\" fill=\"#1e293b\"/></marker></defs></svg>"
        }
      }
    },
    {
      "question": "Cho (H) là hình phẳng giới hạn bởi đồ thị hàm số y = √(x + 4), trục hoành và trục tung. Biết đường thẳng d: ax + by - 16 = 0 đi qua A(0; 2) và chia (H) thành hai phần có diện tích bằng nhau. Tính a + b.",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 12: Tích phân Trắc nghiệm tổng hợp Toán 12 Chương 4 Trắc nghiệm Toán 12 Bài 14: Phương trình mặt phẳng Trắc nghiệm Toán 12 Bài 15: Phương trình đường thẳng trong không gian Trắc nghiệm Toán 12 Bài 16: Công thức tính góc trong không gian Trắc nghiệm Toán 12 Bài 17: Phương trình mặt cầu Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số và đường thẳng chia hình phẳng",
        "params": {
          "tag": "Đồ thị hàm số và đường thẳng chia hình phẳng",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(210, 180)\"><path d=\"M-210,0 L110,0 M0,-170 L0,30\" stroke=\"#334155\" stroke-width=\"1.5\"/><polygon points=\"110,0 102,-4 102,4\" fill=\"#334155\"/><polygon points=\"0,-170 -4,-162 4,-162\" fill=\"#334155\"/><text x=\"98\" y=\"18\" font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#334155\">x</text><text x=\"10\" y=\"-160\" font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#334155\">y</text><text x=\"-10\" y=\"15\" font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#334155\">O</text><path d=\"M-180,-140 Q-80,-40 0,-40\" stroke=\"#334155\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M-185,15 L60,-155\" stroke=\"#ff4d4d\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"5\" y=\"-40\" font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#0f172a\">A</text><circle cx=\"0\" cy=\"-40\" r=\"3\" fill=\"#0f172a\"/><text x=\"-105\" y=\"12\" font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#0f172a\">B</text><circle cx=\"-115\" cy=\"0\" r=\"3\" fill=\"#0f172a\"/><text x=\"-185\" y=\"15\" font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#0f172a\">-4</text><text x=\"-5\" y=\"-38\" font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#0f172a\">2</text><text x=\"-60\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">S<tspan font-size=\"10\" dy=\"4\">1</tspan></text></g></svg>"
        }
      }
    }
  ],
  "17-1": [
    {
      "question": "Cho hai tích phân ∫_-2^5f(x)dx = 8và ∫_-2^5g(x)dx = 3. Tính I = ∫_-2^5(f(x)-g(x))dx.",
      "answers": [
        "I = 5",
        "I = 77",
        "I = -11",
        "I = 11"
      ],
      "explain": "I = ∫_-2^5(f(x)-g(x))dx= ∫_-2^5f(x)dx-∫_-2^5g(x)dx = 8-3 = 5."
    },
    {
      "question": "Cho hàm số f(x) có một nguyên hàm trên ℝ là F(x) . Biết F(0) = 1 và F(2) = 7 , giá trị của ∫_0^2f(x)dx bằng",
      "answers": [
        "6",
        "4",
        "2",
        "−4"
      ],
      "explain": "∫_0^2f(x)dx= F(x)|_0^2 = F(2)-F(0)= 7-1 = 6."
    },
    {
      "question": "∫3x²dx bằng",
      "answers": [
        "x³ + C",
        "1/3x³ + C",
        "2x + C",
        "3x³ + C"
      ],
      "explain": "∫3x²dx= x³ + C."
    },
    {
      "question": "Hàm số F(x) = x² + x là một nguyên hàm của hàm số nào sau đây?",
      "answers": [
        "f(x) = 2x + 1",
        "f(x) = 1/3x³",
        "f(x) = 1/3x³ + C",
        "f(x) = 2x"
      ],
      "explain": "Có F^'(x) = 2x + 1. Do đó F(x) = x² + x là một nguyên hàm của hàm f(x) = 2x + 1."
    },
    {
      "question": "Diện tích hình phẳng giới hạn bởi hai đường thẳng x = 0;x = π, đồ thị hàm số y = cosx và trục Ox là",
      "answers": [
        "S = ∫_0^π|cosx|dx",
        "S = -∫_0^πcosxdx",
        "S = ∫_0^πcosxdx",
        "S = π∫_0^πcos²xdx"
      ],
      "explain": "Diện tích hình phẳng cần tìm là S = ∫_0^π|cosx|dx."
    }
  ],
  "17-2": [
    {
      "question": "Tích phân ∫_1^e1/xdx bằng",
      "answers": [
        "1",
        "2",
        "0",
        "e"
      ],
      "explain": "∫_1^e1/xdx= ln|x||_1^e = 1."
    },
    {
      "question": "Tích phân I = ∫_1^3(2x-1)/(x + 1)dx = a-bln2. Khi đó tổng của a + b là",
      "answers": [
        "7",
        "10",
        "2",
        "1"
      ],
      "explain": "Suy ra a = 4;b = 3. Do đó a + b = 7."
    },
    {
      "question": "Biết tích phân ∫_π/4^2π/3(3)/(sin²x)dx = a + b√3(a,b ∈ ℤ). Tính a² + b².",
      "answers": [
        "10",
        "4",
        "9/2",
        "2"
      ],
      "explain": "∫_π/4^2π/3(3)/(sin²x)dx = -3cotx|_π/4^2π/3 = √3 + 3. Suy ra a = 3;b = 1. Do đó a² + b² = 10."
    },
    {
      "question": "Công thức nào sau đây mô tả diện tích của phần gạch chéo trong hình vẽ bên dưới?",
      "answers": [
        "S = \\int_{-1}^{2} (-2x^2 + 2x + 4) \\mathrm{d}x",
        "S = \\int_{-1}^{2} (2x^2 - 2x - 4) \\mathrm{d}x",
        "S = \\int_{-1}^{2} (-2x + 2) \\mathrm{d}x",
        "S = π \\int_{-1}^{2} (2x^2 + 2x - 4) \\mathrm{d}x"
      ],
      "explain": "Ta có S = ∫_-1^2|(-x² + 3)-(x²-2x-1)|dx= ∫_-1^2(-2x² + 2x + 4)dx.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Diện tích hình phẳng giới hạn bởi hai parabol",
        "params": {
          "tag": "Diện tích hình phẳng giới hạn bởi hai parabol",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(180, 110)\"><path d=\"M-120,-30 C-60,-120 60,-120 120,-30 C120,60 60,130 -120,80 Z\" fill=\"#e2e8f0\"/><path d=\"M-120,-30 C-60,-120 60,-120 120,-30\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"2\"/><path d=\"M-80,-70 C-30,40 30,120 120,20\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"-150\" y1=\"0\" x2=\"150\" y2=\"0\" stroke=\"#334155\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"0\" y1=\"-100\" x2=\"0\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><text x=\"138\" y=\"-10\" font-family=\"Arial\" font-size=\"14\" font-style=\"italic\" fill=\"#0f172a\">x</text><text x=\"-15\" y=\"-85\" font-family=\"Arial\" font-size=\"14\" font-style=\"italic\" fill=\"#0f172a\">y</text><text x=\"-10\" y=\"15\" font-family=\"Arial\" font-size=\"13\" fill=\"#0f172a\">O</text><text x=\"-90\" y=\"15\" font-family=\"Arial\" font-size=\"12\" fill=\"#0f172a\">-1</text><text x=\"75\" y=\"15\" font-family=\"Arial\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"40\" y=\"-65\" font-family=\"Arial\" font-size=\"13\" fill=\"#15803d\">y = -x² + 3</text><text x=\"-150\" y=\"75\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">y = x² - 2x - 1</text><line x1=\"-85\" y1=\"0\" x2=\"-85\" y2=\"-50\" stroke=\"#334155\" stroke-dasharray=\"3,3\"/><line x1=\"85\" y1=\"0\" x2=\"85\" y2=\"30\" stroke=\"#334155\" stroke-dasharray=\"3,3\"/></g><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 0 L 10 5 L 0 10 z\" fill=\"#334155\"/></marker></defs></svg>"
        }
      }
    },
    {
      "question": "Tìm một nguyên hàm F(x) của hàm số f(x) = 2x-e^x, biết F(0) = -2.",
      "answers": [
        "F(x) = x²-e^x-1",
        "F(x) = x-e^x + 1",
        "F(x) = x²-e^x-2",
        "F(x) = x²-e^x + 1"
      ],
      "explain": "∫f(x)dx = ∫(2x-e^x)dx = x²-e^x + C. Mà F(0) = -2 ⇒ C = -1. Do đó F(x) = x²-e^x-1."
    },
    {
      "question": "Cho hàm số f(x) = a/x² + b/x + 2 với a, b là các số hữu tỉ thỏa điều kiện ∫_1/2^1f(x)dx = 2-3ln2. Tính T = a + b.",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 13: Ứng dụng hình học của tích phân Trắc nghiệm Toán 12 Bài 14: Phương trình mặt phẳng Trắc nghiệm Toán 12 Bài 15: Phương trình đường thẳng trong không gian Trắc nghiệm Toán 12 Bài 16: Công thức tính góc trong không gian Trắc nghiệm Toán 12 Bài 17: Phương trình mặt cầu Trắc nghiệm tổng hợp Toán 12 Chương 5 Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ]
};
