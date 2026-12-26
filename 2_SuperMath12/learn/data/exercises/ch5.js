// Ngân hàng bài tập Chương 5 Toán 12 nguồn SGK Kết nối tri thức & VietJack
export const CH5_EXERCISES = {
  "18-1": [
    {
      "question": "Cho hình lập phương ABCD.A^'B^'C^'D^'. Vectơ nào là vectơ pháp tuyến của mặt phẳng (ABCD)?",
      "answers": [
        "vectơ(AA^')",
        "AC⃗",
        "vectơ(AC^')",
        "vectơ(AD^')"
      ],
      "explain": "Ta có: ABCD.A^'B^'C^'D^' là hình lập phương nên vectơ(AA^')⊥(ABCD) Do đó, vectơ(AA^') là vectơ pháp tuyến của mặt phẳng (ABCD)."
    },
    {
      "question": "Phương trình nào dưới đây là phương trình tổng quát của mặt phẳng?",
      "answers": [
        "x + 2y + z-4 = 0",
        "x² + 2y + z-3 = 0",
        "x² + y² + z²-2 = 0",
        "x² + 2y² + z-5 = 0"
      ],
      "explain": "Phương trình tổng quát của mặt phẳng có dạng: ax + by + cz + d = 0 trong đó a, b, c, d không đồng thời bằng 0. Do đó,"
    },
    {
      "question": "Trong không gian Oxyz, mặt phẳng (P):x + y + z-3 = 0 đi qua điểm nào dưới đây?",
      "answers": [
        "B(1;1;1)",
        "A(-1;-1;-1)",
        "C(1;1;-1)",
        "D(-3;0;0)"
      ],
      "explain": "Thay tọa độ vào phương trình mặt phẳng, ta có: Với điểm A(-1;-1;-1), ta được: -1 + (-1) + (-1)-3 = -6 ≠ 0. Do đó, mặt phẳng (P) không đi qua điểm A(-1;-1;-1), Với điểm B(1;1;1), ta được: 1 + 1 + 1-3 = 0. Do đó, mặt phẳng (P) đi qua điểm B(1;1;1) Với điểm C(1;1;-1), ta được: 1 + 1 + (-1)-3 = -2 ≠ 0. Do đó, mặt phẳng (P) không đi qua điểm C(1;1;-1), Với điểm D(-3;0;0), ta được: -3 + 0 + 0-3 = -6 ≠ 0. Do đó, mặt phẳng (P) không đi qua điểm D(-3;0;0)"
    },
    {
      "question": "Trong không gian Oxyz, cho mặt phẳng (α):2x + y + z + 1 = 0. Vectơ pháp tuyến của mặt phẳng là",
      "answers": [
        "n⃗ = (2;1;1)",
        "n⃗ = (-2;1;-1)",
        "n⃗ = (2;-1;-1)",
        "n⃗ = (1;1;1)"
      ],
      "explain": "Vectơ pháp tuyến của mặt phẳng (α):2x + y + z + 1 = 0 là n⃗ = (2;1;1)."
    },
    {
      "question": "Trong không gian Oxyz, cho mặt phẳng (P):x/1 + y/2 + z/3 = 1. Điểm nào sau đây không thuộc mặt phẳng (P)?",
      "answers": [
        "M(1;2;3)",
        "P(0;2;0)",
        "Q(0;0;3)",
        "N(1;0;0)"
      ],
      "explain": "Xét các đáp án, ta thấy điểm M(1;2;3) không thuộc mặt phẳng (P) do 1/1 + 2/2 + 3/3 = 3 ≠ 1. II. Thông hiểu"
    }
  ],
  "18-2": [
    {
      "question": "Trong không gian Oxyz, phương trình mặt phẳng (P) đi qua điểm A(2;1;3) và có vectơ pháp tuyến n⃗ = (2;3;-1) là",
      "answers": [
        "2x + 3y-z-2 = 0",
        "2x + 3y-z + 2 = 0",
        "2x-y + 3z-2 = 0",
        "2x-y + 3z + 2 = 0"
      ],
      "explain": "Ta có: 2(x-1) + 3(y-1) + (-1)(z-3) = 0 hay 2x + 3y-z-2 = 0."
    },
    {
      "question": "Trong không gian Oxyz, vectơ nào sau đây là một vectơ pháp tuyến của mặt phẳng (P), biết a⃗ = (-1;-2;-2), b⃗ = (-1;0;-1) là cặp vectơ chỉ phương của (P)?",
      "answers": [
        "n⃗ = (2;1;-2)",
        "n⃗ = (2;1;2)",
        "n⃗ = (2;-1;-2)",
        "n⃗ = (-2;1;-2)"
      ],
      "explain": "Ta có vectơ pháp tuyến n⃗ của mặt phẳng (P) bằng n⃗ = [a⃗,b⃗] = (|{ -2; -2 | 0; -1 }|;|{ -2; -1 | -1; -1 }|;|{ -1; -2 | -1; 0 }|) = (2;1;-2). Vậy vectơ pháp tuyến của mặt phẳng là n⃗ = (2;1;-2)."
    },
    {
      "question": "Trong không gian Oxyz, cho điểm A(3;-2;-2),B(3;2;0), C(0;2;1). Phương trình mặt phẳng (ABC) là",
      "answers": [
        "2x-3y + 6z = 0",
        "2x-3y + 6z + 12 = 0",
        "2x-3y-6z-12 = 0",
        "2x + 3y + 6z + 12 = 0"
      ],
      "explain": "Ta có: AB⃗ = (0;4;2), AC⃗ = (-3;4;3) Vectơ pháp tuyến của mặt phẳng (ABC) là n⃗ = [AB⃗,AC⃗] = (|{ 4; 2 | 4; 3 }|;|{ 2; 0 | 3; -3 }|;|{ 0; 4 | -3; 4 }|) = (4;-6;12) = 2(2;-3;6). Suy ra n⃗ = (2;-3;6) là một vectơ pháp tuyến của mặt phẳng (ABC). Vậy phương trình mặt phẳng (ABC) là: 2(x-3) + (-3)(y-2) + 6(z-0) = 0 hay 2x-3y + 6z = 0."
    },
    {
      "question": "Trong không gian OXyz, cho điểm M(1; 2; 3). Gọi A, B, C lần lượt là hình chiếu vuông góc của điểm M lên các trục Ox,Oy,Oz. Phương trình mặt phẳng (ABC) là",
      "answers": [
        "x/1 + y/2 + z/3 = 1",
        "-x/1 + y/2 + z/3 = 1",
        "x/1 + y/2 + z/3 = 0",
        "x/1-y/2 + z/3 = 1"
      ],
      "explain": "Theo đề, ta có: A, B, C lần lượt là hình chiếu vuông góc của điểm M lên các trục Ox,Oy,Oz nên A(1;0;0),B(0;2;0),C(0;0;3) Lúc này có phương trình mặt phẳng (ABC) là: x/1 + y/2 + z/3 = 1. III. Vận dụng"
    },
    {
      "question": "Trong không gian với hệ tọa độ Oxyz, cho hai mặt phẳng (P):2x + my + 3z-5 = 0 và (Q):nx-8y-6z + 2 = 0 với m,n ∈ ℝ. Xác định m, n để (P) song song với (Q).",
      "answers": [
        "m = 4;n = -4",
        "m = n = -4",
        "m = -4;n = 4",
        "m = n = 4"
      ],
      "explain": "Mặt phẳng (P) có vectơ pháp tuyến vectơ(n_P) = (2;m;3). Mặt phẳng (Q) có vectơ phép tuyến vectơ(n_Q) = (n;-8;-6). Để (P) song song với (Q) thì vectơ(n_P) = kvectơ(n_Q)(k ∈ ℝ) ⇔ {{ 2 = kn | m = -8k | 3 = -6k } ⇔ {{ k = -1/2 | m = 4 | n = -4. }"
    },
    {
      "question": "Trong không gian với hệ tọa độ Oxyz, cho hai mặt phẳng (P): (m – 1)x + y – 2z + m = 0 và (Q): 2x – z + 3 = 0. Tìm m để (P) vuông góc với (Q).",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 13: Ứng dụng hình học của tích phân Trắc nghiệm tổng hợp Toán 12 Chương 4 Trắc nghiệm Toán 12 Bài 15: Phương trình đường thẳng trong không gian Trắc nghiệm Toán 12 Bài 16: Công thức tính góc trong không gian Trắc nghiệm Toán 12 Bài 17: Phương trình mặt cầu Trắc nghiệm tổng hợp Toán 12 Chương 5 Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "19-1": [
    {
      "question": "Trong hệ tọa độ Oxyz, cho đường thẳng d:(x-2)/(-1) = (y-1)/(2) = z/1. Đường thẳng d có một vectơ chỉ phương là",
      "answers": [
        "u⃗ = (-1;2;1)",
        "u⃗ = (2;1;0)",
        "u⃗ = (2;1;1)",
        "u⃗ = (-1;2;0)"
      ],
      "explain": "Trong hệ tọa độ Oxyz, đường thẳng d đi qua điểm A(x₀;y₀;z₀) và có vectơ chỉ phương u⃗ = (a;b;c) với a, b, c đều là các số khác 0, ta có phương trình chính tắc của đường thẳng d:(x-x₀)/(a) = (y-y₀)/(b) = (z-z₀)/(c). Do đó, đường thẳng d có một vectơ chỉ phương là u⃗ = (-1;2;1)."
    },
    {
      "question": "Trong hệ tọa độ Oxyz, cho hai điểm A(5;-3;6);B(5;-1;-5). Tìm một vectơ chỉ phương của đường thẳng AB.",
      "answers": [
        "u⃗ = (0;2;-11)",
        "u⃗ = (5;-2;-1)",
        "u⃗ = (10;-4;1)",
        "u⃗ = (0;2;11)"
      ],
      "explain": "Vectơ chỉ phương của đường thẳng AB là u⃗ = AB⃗ = (0;2;-11)."
    },
    {
      "question": "Cho đường thẳng d:{{ x = 1 + 2t | y = -3 + t | z = 4 + 5t }. Điểm nào sau đây thuộc đường thẳng d?",
      "answers": [
        "Q(1;-3;4)",
        "M(4;1;3)",
        "N(2;1;5)",
        "P(3;-2;-1)"
      ],
      "explain": "Ta có phương trình tham số của đường thẳng d:{{ x = x₀ + at | y = y₀ + bt | z = z₀ + ct }, trong đó điểm A(x₀;y₀;z₀) là điểm thuộc đường thẳng và u⃗ = (a;b;c) là vectơ chỉ phương của đường thẳng. Vậy điểm Q(1;-3;4) thuộc đường thẳng d:{{ x = 1 + 2t | y = -3 + t | z = 4 + 5t }"
    },
    {
      "question": "Trong hệ tọa độ Oxyz, đường thẳng nào dưới đây đi qua điểm A(3;-3;2)?",
      "answers": [
        "(x-3)/(-1) = (y + 3)/(-3) = (z-2)/(2)",
        "(x-3)/(1) = (y + 3)/(2) = (z + 2)/(2)",
        "(x + 3)/(3) = (y-3)/(1) = (z + 2)/(-2)",
        "(x + 1)/(3) = (y-3)/(-3) = (z + 5)/(2)"
      ],
      "explain": "Thay tọa độ điểm A vào các đáp án, ta được đường thẳng (x-3)/(-1) = (y + 3)/(-3) = (z-2)/(2) đi qua điểm A(3;-3;2)."
    },
    {
      "question": "Trong hệ tọa độ Oxyz, phương trình đường thẳng đi qua hai điểm A(1;2;3) và B(5;4;-1) là",
      "answers": [
        "(x-3)/(-2) = (y-3)/(-1) = (z-1)/(2)",
        "(x-5)/(2) = (y-4)/(1) = (z + 1)/(2)",
        "(x + 1)/(4) = (y + 2)/(2) = (z + 3)/(4)",
        "(x-1)/(4) = (y-2)/(2) = (z-3)/(4)"
      ],
      "explain": "Ta có vectơ chỉ phương của đường thẳng AB là u⃗ = AB⃗ = (4;2;-4) = -2(-2;-1;2) Suy ra u⃗ = (-2;-1;2) là một vectơ chỉ phương của đường thẳng. Do đó, phương trình đường thẳng thỏa mãn là: (x-3)/(-2) = (y-3)/(-1) = (z-1)/(2). II. Thông hiểu"
    }
  ],
  "19-2": [
    {
      "question": "Trong hệ tọa độ Oxyz, phương trình tham số của đường thẳng đi qua điểm A(2;0;-1) và vuông góc với mặt phẳng (P):2x-y + z + 3 = 0 là",
      "answers": [
        "{{ x = 2 + 2t | y = -t | z = -1 + t }(t ∈ ℝ)",
        "{{ x = 2 + 2t | y = -t | z = -1-t }(t ∈ ℝ)",
        "{{ x = 2 + 2t | y = -1 | z = -1 + t }(t ∈ ℝ)",
        "{{ x = 2 + 2t | y = -t | z = 1-t }(t ∈ ℝ)"
      ],
      "explain": "Do đường thẳng vuông góc với mặt phẳng (P):2x-y + z + 3 = 0 nên vectơ chỉ phương của đường thẳng là u⃗ = vectơ(n_P) = (2;-1;1) Phương trình tham số của đường thẳng là: {{ x = 2 + 2t | y = -t | z = -1 + t }(t ∈ ℝ)."
    },
    {
      "question": "Cho điểm A(1;0;1) và mặt phẳng (P):2x-y + z-1 = 0. Gọi d là đường thẳng đi qua A và vuông góc với (P). Điểm nào sau đây không thuộc đường thẳng d?",
      "answers": [
        "P(-3;2;1)",
        "Q(5;-2;3)",
        "N(-1;1;0)",
        "M(3;-1;2)"
      ],
      "explain": "Do đường thẳng vuông góc với mặt phẳng (P):2x-y + z-1 = 0 nên vectơ chỉ phương của đường thẳng là u⃗ = vectơ(n_P) = (2;-1;1) Phương trình chính tắc của đường thẳng d là: (x-1)/(2) = (y)/(-1) = (z-1)/(1) Thay tọa độ các điểm vào phương trình đường thẳng d, nhận thấy điểm P(-3;2;1) không thuộc đường thẳng d do (-3-1)/(2) = (2)/(-1) ≠ (1-1)/(1)."
    },
    {
      "question": "Trong hệ tọa độ Oxyz, cho hai đường thẳng d₁:(x-1)/(1) = y/1 = (z + 2)/(-2) và d₂:(x + 2)/(-2) = (y-1)/(-1) = z/2 . Xét vị trí tương đối của hai đường thẳng đã cho",
      "answers": [
        "Chéo nhau",
        "Trùng nhau",
        "Song song",
        "Cắt nhau"
      ],
      "explain": "Ta có: đường thẳng d₁ có vectơ chỉ phương là u₁⃗ = (1;1;-2) và điểm A(1;0;-2). đường thẳng d₂ có vectơ chỉ phương là u₂⃗ = (-2;-1;2) và điểm B(-2;-1;2). Xét: {{ [u₁⃗,u₁⃗] = (|{ 1; -2 | -1; 2 }|;|{ -2; 1 | 2; -2 }|;|{ 1; 1 | -2; -1 }|) = (0;2;3) | AB⃗.[u₁⃗,u₁⃗] = -3.0 + (-1).2 + 4.3 = 10 } Do đó, hai đường thẳng chéo nhau."
    },
    {
      "question": "Trong hệ tọa độ Oxyz, cho tam giác ABC có A(-1;3;2),B(2;0;5) C(0;-2;1). Phương trình đường trung tuyến AM của tam giác ABC là",
      "answers": [
        "(x + 1)/(2) = (y-3)/(-4) = (z-2)/(1)",
        "(x-1)/(2) = (y + 3)/(-4) = (z + 2)/(1)",
        "(x-1)/(-2) = (y + 3)/(4) = (z + 2)/(-1)",
        "(x-2)/(1) = (y + 4)/(-1) = (z + 1)/(3)"
      ],
      "explain": "Có M là trung điểm của đoạn BC nên M(1;-1;3) Ta có: AM⃗ = (2;-4;1) Phương trình đường trung tuyến AM là: (x + 1)/(2) = (y-3)/(-4) = (z-2)/(1). III. Vận dụng"
    },
    {
      "question": "Trong không gian Oxyz, cho hai điểm A(1;4;2) và B(-1;2;4). Viết phương trình đường thẳng d đi qua trọng tâm tam giác OAB vuông góc với mặt phẳng (OAB)",
      "answers": [
        "d:x/2 = (y-2)/(-1) = (z-2)/(1)",
        "d:x/2 = (y + 2)/(-1) = (z + 2)/(1)",
        "d:x/2 = (y-2)/(-1) = (z-2)/(-1)",
        "d:x/2 = (y + 2)/(1) = (z + 2)/(1)"
      ],
      "explain": "Tọa độ trọng tâm tam giác OAB là G(0;2;2). Ta có: OA⃗ = (1;4;2),OB⃗ = (-1;2;4) n⃗_P = [OA⃗,OB⃗] = (|{ 4; 2 | 2; 4 }|;|{ 2; 1 | 4; -1 }|;|{ 1; 2 | -1; 4 }|) = (12;-6;6) = 6(2;-1;1). Do d vuông góc với (OAB) nên u⃗_d = n⃗_P = (2;-1;1) Phương trình đường thẳng d là: d:x/2 = (y-2)/(-1) = (z-2)/(1)."
    },
    {
      "question": "Trong không gian với hệ tọa độ Oxyz, cho hai đường thẳng d1 và d2: x/2 = (y-1)/1 = (z+2)/(-5). Phương trình chính tắc của đường thẳng d3 đi qua M(1; -1; 2) và vuông góc với cả d1, d2 có dạng (x-1)/14 = (y-1)/b = (z-a)/c. Tính a + b + c.",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 14: Phương trình mặt phẳng Trắc nghiệm Toán 12 Bài 16: Công thức tính góc trong không gian Trắc nghiệm Toán 12 Bài 17: Phương trình mặt cầu Trắc nghiệm tổng hợp Toán 12 Chương 5 Trắc nghiệm Toán 12 Bài 18: Xác suất có điều kiện Trắc nghiệm Toán 12 Bài 19: Công thức xác suất toàn phần và công thức Bayes Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Phương trình tham số của đường thẳng d1",
        "params": {
          "tag": "Phương trình tham số của đường thẳng d1",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"20\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"24\" fill=\"#0f172a\">d</text><text x=\"34\" y=\"116\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#0f172a\">1</text><text x=\"45\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"24\" fill=\"#0f172a\">:</text><path d=\"M 65 30 Q 60 30 60 40 L 60 90 Q 60 100 55 105 Q 60 110 60 120 L 60 170 Q 60 180 65 180\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"80\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"24\" fill=\"#0f172a\">x = t</text><text x=\"80\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"24\" fill=\"#0f172a\">y = -1 - 4t</text><text x=\"80\" y=\"175\" font-family=\"Arial, sans-serif\" font-size=\"24\" fill=\"#0f172a\">z = 6 + 6t</text></svg>"
        }
      }
    }
  ],
  "20-1": [
    {
      "question": "Trong hệ tọa độ Oxyz, góc giữa đường thẳng Ox và đường thẳng Oy là",
      "answers": [
        "90°",
        "0°",
        "45°",
        "30°"
      ],
      "explain": "Do trong hệ trục Oxyz, các trục Ox, Oy, Oz đôi một vuông góc với nhau nên góc giữa đường thẳng Ox và đường thẳng Oy là 90°."
    },
    {
      "question": "Trong hệ tọa độ Oxyz, góc giữa đường thẳng Ox và mặt phẳng (Oxyz) là",
      "answers": [
        "0°",
        "90°",
        "45°",
        "30°"
      ],
      "explain": "Ta có: u⃗_Ox = (1;0;0);n⃗_(Oxy) = (0;0;1) Suy ra sin(Ox,(Oxy)) = cos|u⃗_Ox,n⃗_(Oxy)| = (|1.0 + 0.0 + 0.1|)/(√(1² + 0² + 0²).√(0² + 0² + 1²)) = 0. Do đó, góc giữa đường thẳng Ox và mặt phẳng (Oxy) là 0°."
    },
    {
      "question": "Trong hệ tọa độ Oxyz, cho hai đường thẳng Δ₁ và Δ₂ có vectơ chỉ phương lần lượt là u₁⃗ = (a₁;b₁;c₁), u₂⃗ = (a₂;b₂;c₂). Khi đó, khẳng định nào sau đây là sai?",
      "answers": [
        "(Δ₁,Δ₂) = (u₁⃗,u₂⃗) hoặc (Δ₁,Δ₂) = 180°-(u₁⃗,u₂⃗)",
        "cos(Δ₁,Δ₂) = cos|(u₁⃗,u₂⃗)|",
        "cos(Δ₁,Δ₂) = (|a₁a₂ + b₁b₂ + c₁c₂|)/(√(a_1^2 + b_1^2 + c_1^2).√(a_2^2 + b_2^2 + c_2^2))",
        "cos(Δ₁,Δ₂) = (|u₁⃗.u₂⃗|)/(|u₁⃗|.|u₂⃗|)"
      ],
      "explain": "Đáp án đúng là: (Δ₁,Δ₂) = (u₁⃗,u₂⃗) hoặc (Δ₁,Δ₂) = 180°-(u₁⃗,u₂⃗)."
    },
    {
      "question": "Trong hệ tọa độ Oxyz, cho đường thẳng Δ:x/2 = (y)/(-1) = z/2.Tính cosin của góc giữa đường thẳng Δ và trục Ox.",
      "answers": [
        "2/3",
        "-2/3",
        "1/3",
        "0"
      ],
      "explain": "Ta có: u⃗_Δ = (2;-1;2) và u⃗_Ox = (1;0;0). Suy ra cos(Δ,Ox) = cos|(vectơ(u_Δ),vectơ(u_Ox))| = (|2.1 + (-1).0 + 2.0|)/(√(2² + (-1)² + 2²).√(1² + 0² + 0²)) = 2/3."
    },
    {
      "question": "Trong không gian Oxyz, cho hai đường thẳng Δ₁ và Δ₂ có vectơ chỉ phương lần lượt là u₁⃗ = (a₁;b₁;c₁),u₂⃗ = (a₂;b₂;c₂). Gọi φ là góc giữa hai đường thẳng Δ₁ và Δ₂ .Xét các khẳng định sau: a) cosφ = (|a₁a₂ + b₁b₂ + c₁c₂|)/(√(a_1^2 + b_1^2 + c_1^2).√(a_2^2 + b_2^2 + c_2^2)). b) cosφ = (a₁a₂ + b₁b₂ + c₁c₂)/(√(a_1^2 + b_1^2 + c_1^2).√(a_2^2 + b_2^2 + c_2^2)). c) Δ₁⊥Δ₂ ⇔ a₁a₂ + b₁b₂ + c₁c₂ = 0. d) sinφ = (a₁a₂ + b₁b₂ + c₁c₂)/(√(a_1^2 + b_1^2 + c_1^2).√(a_2^2 + b_2^2 + c_2^2)). Số khẳng định đúng trong các khẳng định trên là",
      "answers": [
        "2",
        "1",
        "0",
        "3"
      ],
      "explain": "Ta có khẳng định a và c đúng. II. Thông hiểu"
    }
  ],
  "20-2": [
    {
      "question": "Cho hai đường thẳng . Góc giữa Δ₁ và Δ₂ là",
      "answers": [
        "90°",
        "0°",
        "45°",
        "30°"
      ],
      "explain": "Ta có: u⃗_Δ₁ = (3;2;1), u⃗_Δ₂ = (-1;2;-1) Góc hai đường thẳng là: cos(Δ₁,Δ₂) = |cos(u⃗_Δ₁,u⃗_Δ₂)| = (|3.(-1) + 2.2 + 1.(-1)|)/(√(3² + 2² + 1²).√((-1)² + 2² + (-1)²)) = 0. Vậy góc giữa Δ₁ và Δ₂ là 90°."
    },
    {
      "question": "Tính góc tạo bởi đường thẳng d:(x-2)/(1) = (y-5)/(2) = (z + 1)/(-1) và mặt phẳng (α):2x + y + z-1 = 0.",
      "answers": [
        "30°",
        "0°",
        "90°",
        "45°"
      ],
      "explain": "Ta có: u⃗_d = (1;2;-1),n⃗_(α) = (2;1;1) Suy ra sin(d,(α)) = cos|u⃗_d,n⃗_(α)| = (|1.2 + 2.1 + (-1).1|)/(√(1² + 2² + (-1)²).√(2² + 1² + 1²)) = 3/6 = 1/2. Góc tạo bởi đường thẳng và mặt phẳng đó là 30°."
    },
    {
      "question": "Trong hệ tọa độ Oxyz, cho mặt phẳng (P):2x-y-z-3 = 0 và (Q):x-z-2 = 0. Góc giữa hai mặt phẳng (P) và (Q) bằng",
      "answers": [
        "30°",
        "0°",
        "90°",
        "45°"
      ],
      "explain": "Ta có: n⃗_(P) = (2;-1;-1),n⃗_(Q) = (1;0;-1) Góc giữa hai mặt phẳng (P) và (Q) bằng cos((P),(Q)) = cos|u⃗_(P),n⃗_(Q)| = (|1.2 + 0.(-1) + (-1).(-1)|)/(√(2² + (-1)² + (-1)²).√(1² + 0² + (-1)²)) = (3)/(2√3) = (√3)/(2). Góc giữa hai mặt phẳng (P) và (Q) bằng 30°."
    },
    {
      "question": "Trong hệ tọa độ Oxyz, cho ba điểm M(1;0;0),N(0;1;0) và P(0;0;1). Cosin của góc giữa hai mặt phẳng (MNP) và (Oxy) bằng",
      "answers": [
        "(1)/(√3)",
        "(1)/(√5)",
        "(2)/(√5)",
        "1/3"
      ],
      "explain": "Ta có: MN⃗ = (-1;1;0),MP⃗ = (-1;0;1), n⃗_(Oxy) = (0;0;1) Suy ra n⃗_(MNP) = [MN⃗,MP⃗] = (|{ 1; 0 | 0; 1 }|;|{ 0; -1 | 1; -1 }|;|{ -1; 1 | -1; 0 }|) = (1;1;1). Suy ra cos((MNP),(Oxy)) = |cos(n⃗_(Oxy),n⃗_(MNP))| = (1)/(√3). III. Vận dụng"
    },
    {
      "question": "Trong không gian Oxyz, cho mặt phẳng (P):3x + 4y + 5z + 2 = 0 và đường thẳng d là giao tuyến của hai mặt phẳng (α):x-2y + 1 = 0 và (β):x-2y-3z = 0. Hãy tính số đo góc α giữa d và (P)",
      "answers": [
        "90°",
        "60°",
        "45°",
        "30°"
      ],
      "explain": "Vì d là giao tuyến của hai mặt phẳng (α) và (β) nên u⃗_d = [n⃗_(α),n⃗_(β)] Ta có: n⃗_(α) = (1;-2;0),n⃗_(β) = (1;-2;-3) Suy ra u⃗_d = [n⃗_(α),n⃗_(β)] = (|{ -2; 0 | -2; -3 }|;|{ 0; 1 | -3; -2 }|;|{ 1; -2 | -2; -2 }|) =(6;3;-6) = 3(2;1;-2). Lấy u⃗_d = (2;1;-2), n⃗_(P) = (3;4;5) Ta có: sin(d,(P)) = cos|u⃗_d,n⃗_(P)| = (|2.3 + 1.4 + (-2).5|)/(√(2² + 1² + (-2)²).√(3² + 4² + 5²)) = 0. Vậy số đo góc α giữa d và (P) là 90°."
    },
    {
      "question": "Trong không gian Oxyz, cho đường thẳng \\(Δ: \\begin{cases} x = 1 + 2t \\\\ y = 2 + t \\\\ z = -2 + t \\end{cases}\\) và mặt phẳng \\((P): -x + 2y + 2z + 5 = 0\\). Gọi d là đường thẳng đi qua điểm \\(A(-1; 0; -1)\\), cắt đường thẳng \\(Δ\\) và tạo với mặt phẳng \\((P)\\) một góc nhỏ nhất. Vectơ chỉ phương \\(\\vec{u} = (a; b; c)\\). Tính tổng \\(a + 2b - 3c\\).",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 15: Phương trình đường thẳng trong không gian Trắc nghiệm Toán 12 Bài 17: Phương trình mặt cầu Trắc nghiệm tổng hợp Toán 12 Chương 5 Trắc nghiệm Toán 12 Bài 18: Xác suất có điều kiện Trắc nghiệm Toán 12 Bài 19: Công thức xác suất toàn phần và công thức Bayes Trắc nghiệm tổng hợp Toán 12 Chương 6 Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Phương trình tham số của đường thẳng Delta",
        "params": {
          "tag": "Phương trình tham số của đường thẳng Delta",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"20\" y=\"115\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"24\" font-style=\"italic\">\\(\\Delta\\)</text><text x=\"50\" y=\"115\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"28\">:</text><path d=\"M 70 30 Q 60 30 60 50 L 60 90 Q 60 110 55 115 Q 60 120 60 140 L 60 180 Q 60 200 70 200\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><text x=\"90\" y=\"50\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"22\">x = 1 + 2t</text><text x=\"90\" y=\"115\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"22\">y = 2 + t</text><text x=\"90\" y=\"180\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"22\">z = -2 + t</text></svg>"
        }
      }
    }
  ],
  "21-1": [
    {
      "question": "Trong không gian Oxyz, mặt cầu tâm I(x₀;y₀;z₀) bán kính R có phương trình là:",
      "answers": [
        "(x-x₀)² + (y-y₀)² + (z-z₀)² = R²",
        "(x-x₀) + (y-y₀) + (z-z₀) = R",
        "(x-x₀) + (y-y₀) + (z-z₀) = R²",
        "(x-x₀)²-(y-y₀)²-(z-z₀)² = R²"
      ],
      "explain": "Đáp án đúng là: (x-x₀)² + (y-y₀)² + (z-z₀)² = R²."
    },
    {
      "question": "Trong không gian với hệ trục tọa độ Oxyz, phương trình nào sau đây là phương trình mặt cầu",
      "answers": [
        "x² + y² + z²-2x = 0",
        "x² + y²-z² + 2x-y + 1 = 0",
        "2x² + y² = (x + y)²-z² + 2x + 1",
        "(x + y)² = 2xy-z²-1"
      ],
      "explain": "Phương trình mặt cầu có dạng x² + y² + z²-2ax-2by-2cz + d = 0 với d = a² + b² + c²-R². Xét các đáp án, chỉ cóthỏa mãn, đồng thời ta có thể viết lại như sau: x² + y² + z²-2x = 0 hay (x-1)² + y² + z² = 1."
    },
    {
      "question": "Trong không gian với hệ trục tọa độ Oxyz, cho mặt cầu có phương trình (S): (x-1)² + y² + (z + 3)² = 16 có tâm là",
      "answers": [
        "I(1;0;-3)",
        "I(1;0;3)",
        "I(-1;0;-3)",
        "I(1;2;-3)"
      ],
      "explain": "Ta có: (x-1)² + y² + (z + 3)² = 16 ⇔ (x-1)² + y² + (z-(-3))² = 4² Do đó, tâm mặt cầu là I(1;0;-3)."
    },
    {
      "question": "Cho điểm M nằm ngoài mặt cầu S(O;R). Khẳng định nào sau đây là đúng?",
      "answers": [
        "OM>R",
        "O M",
        "OM = R",
        "OM ≤ R"
      ],
      "explain": "Đáp án đúng là: OM>R."
    },
    {
      "question": "Điều kiện đề phương trình x² + y² + z²-2ax-2by-2cz + d = 0 là phương trình mặt cầu là",
      "answers": [
        "a² + b² + c²-d>0",
        "a + b + c-d>0",
        "a² + b² + c² + d>0",
        "a² + b² + c²-d ≥ 0"
      ],
      "explain": "Phương trình mặt cầu có dạng x² + y² + z²-2ax-2by-2cz + d = 0 với d = a² + b² + c²-R². Để xác định một mặt cầu khi và chỉ khi R² = a² + b² + c²-d>0. II. Thông hiểu"
    }
  ],
  "21-2": [
    {
      "question": "Trong không gian với hệ trục tọa độ Oxyz, cho mặt cầu (S):x² + y² + z²-4x-2y + 2z-3 = 0 và một điểm M(4;2;-2). Mệnh đề nào sau đây là đúng?",
      "answers": [
        "Điểm M nằm trong mặt cầu (S)",
        "Điểm M là tâm của mặt cầu (S)",
        "Điểm M nằm trên mặt cầu (S)",
        "Điểm M nằm ngoài mặt cầu (S)"
      ],
      "explain": "Ta có: x² + y² + z²-4x-2y + 2z-3 = 0 (x-2)² + (y-1)² + (z + 1)² = 9 Do đó, tâm của mặt cầu là I(2;1;-1) Thay M(4;2;-2) vào phương trình mặt cầu, ta được 4 − 2 2 + 2 − 1 2 + − 2 + 1 2 = 6"
    },
    {
      "question": "Trong không gian với hệ trục tọa độ Oxyz, cho mặt cầu có phương trình (S):x² + y² + z²-2x + 10y + 3z + 1 = 0 đi qua điểm có tọa độ nào sau đây",
      "answers": [
        "(4;-1;0)",
        "(3;-2;-4)",
        "(2;1;9)",
        "(-1;3;-1)"
      ],
      "explain": "Ta thay tọa độ các điểm ở từng đáp án vào phương trình mặt cầu (S). Với A(3;-2;-4), có: 3² + (-2)² + (-4)²-2.3 + 10.(-2) + 3.(-4) + 1 = -8 ≠ 0 Do đó mặt cầu (S) không đi qua điểm có tọa độ (3;-2;-4) Với B(4;-1;0), có: 4² + (-1)² + 0²-2.4 + 10.(-1) + 3.0 + 1 = 0 Do đó, mặt cầu (S) đi qua điểm có tọa độ (4;-1;0) Với C(2;1;9), có: 2² + 1² + 9²-2.2 + 10.1 + 3.9 + 1 = 120 ≠ 0. Do đó, mặt cầu (S) không đi qua điểm có tọa độ (2;1;9) Với điểm D(-1;3;-1), có: (-1)² + 3² + (-1)²-2.(-1) + 10.3 + 3.(-1) + 1 = 41 ≠ 0 Do đó, mặt cầu (S) không đi qua điểm có tọa độ (-1;3;-1)"
    },
    {
      "question": "Phương trình mặt cầu tâm I(1;-2;3) bán kính R = 3 là",
      "answers": [
        "(x-1)² + (y + 2)² + (z-3)² = 9",
        "(x-1)² + (y + 2)² + (z-3)² = 3",
        "(x + 1)² + (y-2)² + (z + 3)² = 9",
        "(x + 1)² + (y-2)² + (z + 3)² = 3"
      ],
      "explain": "Phương trình mặt cầu tâm I(1;-2;3) bán kính R = 3 là (x-1)² + (y + 2)² + (z-3)² = 3² hay (x-1)² + (y + 2)² + (z-3)² = 9."
    },
    {
      "question": "Trong không gian Oxyz, mặt cầu (S) đi qua điểm O và cắt các tia Ox, Oy, Oz lần lượt tại các điểm A, B, C khác O thỏa mãn tam giác ABC có trọng tâm là điểm G(-6;-12;18). Tọa độ tâm của mặt cầu (S) là",
      "answers": [
        "(-9;-18;27)",
        "(9;18;-27)",
        "(-3;-6;9)",
        "(3;6;-9)"
      ],
      "explain": "Gọi A(a;0;0),B(0;b;0),C(0;0;c) Tam giác ABC có trọng tâm G(-6;-12;18) nên ta có: {{ (a + 0 + 0)/(3) = -6 | (0 + b + 0)/(3) = -12 | (0 + 0 + c)/(3) = 18 } ⇔ {{ a = -18 | b = -36 | c = 54 } Suy ra A(-18;0;0),B(0;-36;0),C(0;0;54) Gọi I(x;y;z), ta có: {{ IO = IA | IA = IB | IB = IC } ⇔ {{ IO² = IA² | IA² = IB² | IB² = IC² }. ⇔ {{ x² + y² + z² = (x + 18)² + y² + z² | (x + 18)² + y² + z² = x² + (y + 36)² + z² | x² + (y + 36)² + z² = x² + y² + (z-54)² } ⇔ {{ 36x + 324 = 0 | 36x + 324-72y-1296 = 0 | 72y + 1296 + 108z-2916 = 0 } ⇔ {{ x = -9 | y = -18 | z = 27 } Vậy tâm của mặt cầu là I(-9;-18;27)."
    },
    {
      "question": "Trong không gian Oxyz, cho đường thẳng \\(Δ:x-2/-3=y-1/2=z-1/2\\), \\((P):x+2y-2z-2=0\\), \\((Q):x+2y-2z+4=0\\). Gọi mặt cầu \\((S)(I,R)\\) có tâm \\(I\\) thuộc \\(Δ\\) và tiếp xúc với \\((P), (Q)\\). Khi đó đường kính của mặt cầu có giá trị bằng bao nhiêu?",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 15: Phương trình đường thẳng trong không gian Trắc nghiệm Toán 12 Bài 16: Công thức tính góc trong không gian Trắc nghiệm tổng hợp Toán 12 Chương 5 Trắc nghiệm Toán 12 Bài 18: Xác suất có điều kiện Trắc nghiệm Toán 12 Bài 19: Công thức xác suất toàn phần và công thức Bayes Trắc nghiệm tổng hợp Toán 12 Chương 6 Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Biến đổi phương trình xác định giá trị t",
        "params": {
          "tag": "Biến đổi phương trình xác định giá trị t",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 120\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"10\" y=\"65\" font-family=\"Arial, sans-serif\" font-size=\"24\" fill=\"#000000\">&#8660;</text><path d=\"M45 25 L45 95 M45 25 L53 25 M45 95 L53 95\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"65\" y=\"47\" font-family=\"Arial, sans-serif\" font-size=\"20\" fill=\"#000000\">-3t = 6 - 3t</text><text x=\"65\" y=\"85\" font-family=\"Arial, sans-serif\" font-size=\"20\" fill=\"#000000\">-3t = 3t - 6</text><path d=\"M225 25 L225 95 M225 25 L217 25 M225 95 L217 95\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"240\" y=\"65\" font-family=\"Arial, sans-serif\" font-size=\"24\" fill=\"#000000\">&#8660;</text><text x=\"280\" y=\"65\" font-family=\"Arial, sans-serif\" font-size=\"22\" fill=\"#000000\">t = 1.</text></svg>"
        }
      }
    }
  ],
  "22-1": [
    {
      "question": "Vectơ nào sau đây là vectơ pháp tuyến của mặt phẳng (P):x + 3y-4z + 5 = 0?",
      "answers": [
        "n⃗₂ = (1;3;-4)",
        "n⃗₁ = (3;4;5)",
        "n⃗₃ = (1;3;4)",
        "n⃗₄ = (3;-4;5)"
      ],
      "explain": "n⃗₂ = (1;3;-4)là một vectơ pháp tuyến của mặt phẳng (P)."
    },
    {
      "question": "Trong không gian Oxyz, mặt phẳng đi qua điểm K(1;1;1) nhận u⃗ = (1;0;1),v⃗ = (1;1;0) là cặp vectơ chỉ phương có phương trình tổng quát là:",
      "answers": [
        "-x + y + z-1 = 0",
        "x + y + z-3 = 0",
        "x-y + z-1 = 0",
        "x + y-z-1 = 0"
      ],
      "explain": "Có n⃗ = [u⃗,v⃗] = (-1;1;1) là một vectơ pháp tuyến của (P). Khi đó mặt phẳng cần tìm là -(x-1) + (y-1) + (z-1) = 0⇔ -x + y + z-1 = 0."
    },
    {
      "question": "Trong không gian Oxyz, mặt phẳng cắt ba trục tọa độ tại ba điểm D(3;0;0),E(0;-2;0),G(0;0;-7) có phương trình chính tắc là:",
      "answers": [
        "x/3-y/2-z/7 = 1",
        "x/3-y/2-z/7 + 1 = 0",
        "x/3 + y/2 + z/7 = 1",
        "x/3-y/2 + z/7 = 1"
      ],
      "explain": "Mặt phẳng (DEG) có phương trình chính tắc là x/3-y/2-z/7 = 1."
    },
    {
      "question": "Trong không gian Oxyz, đường thẳng đi qua điểm I(15;-16;17) và nhận u⃗ = (-7;8;-9) là vectơ chỉ phương có phương trình tham số là:",
      "answers": [
        "{{ x = 15-7t | y = -16 + 8t | z = 17-9t }",
        "{{ x = 15-7t | y = -16 + 8t | z = 17-9t² }",
        "{{ x = 15-7t² | y = -16 + 8t | z = 17-9t }",
        "{{ x = -7 + 15t | y = 8-16t | z = -9 + 17t }"
      ],
      "explain": "đường thẳng đi qua điểm I(15;-16;17) và nhận u⃗ = (-7;8;-9) là vectơ chỉ phương có phương trình tham số là {{ x = 15-7t | y = -16 + 8t | z = 17-9t }."
    },
    {
      "question": "Vectơ nào sau đây là vectơ chỉ phương của đường thẳng Δ:(x-5)/(8) = (y-9)/(6) = (z-12)/(3)?",
      "answers": [
        "u⃗₁ = (8;6;3)",
        "u⃗₂ = (8;6;-3)",
        "u⃗₃ = (-8;6;-3)",
        "u⃗₄ = (5;9;12)"
      ],
      "explain": "Đường thẳng D nhận u⃗₁ = (8;6;3) làm một vectơ chỉ phương."
    }
  ],
  "22-2": [
    {
      "question": "Vectơ nào sau đây là vectơ chỉ phương của đường thẳng Δ:{{ x = -4 + 2t | y = 7-3t | z = 8-9t }?",
      "answers": [
        "u⃗₄ = (2;-3;-9)",
        "u⃗₁ = (4;7;8)",
        "u⃗₂ = (-4;7;8)",
        "u⃗₃ = (2;3;9)"
      ],
      "explain": "u⃗₄ = (2;-3;-9) là một vectơ chỉ phương của ∆."
    },
    {
      "question": "Trong không gian Oxyz, cho mặt cầu (S):(x + 1)² + y² + (z-3)² = 4. Tọa độ tâm I và bán kính R của mặt cầu (S) lần lượt là",
      "answers": [
        "I(-1;0;3),R = 2",
        "I(-1;0;3),R = 4",
        "I(1;0;3),R = 4",
        "I(1;0;3),R = 2"
      ],
      "explain": "I(-1;0;3),R = 2 lần lượt là tâm và bán kính của mặt cầu (S)."
    },
    {
      "question": "Phương trình của mặt cầu (S) có tâm I(2;-1;3), bán kính R = 4 là",
      "answers": [
        "(x-2)² + (y + 1)² + (z-3)² = 16",
        "(x + 2)² + (y-1)² + (z + 3)² = 16",
        "(x + 2)² + (y-1)² + (z + 3)² = 4",
        "(x-2)² + (y + 1)² + (z-3)² = 4"
      ],
      "explain": "Phương trình của mặt cầu (S) có tâm I(2;-1;3), bán kính R = 4 là (x-2)² + (y + 1)² + (z-3)² = 16"
    },
    {
      "question": "Trong không gian với hệ trục tọa độ Oxyz, cho hai mặt phẳng (P):x-2y + 2z-1 = 0 và (Q):2x + 2y-z-3 = 0. Gọi α là góc giữa hai mặt phẳng (P) và (Q). Giá trị cosα bằng.",
      "answers": [
        "4/9",
        "-4/9",
        "2/3",
        "-2/3"
      ],
      "explain": "Ta có n₁⃗ = (1;-2;2),n₂⃗ = (2;2;-1) lần lượt là vectơ pháp tuyến của mặt phẳng (P) và (Q). Khi đó cosα = (|1.2 + (-2).2 + 2.(-1)|)/(√(1² + (-2)² + 2²).√(2² + 2² + (-1)²)) = 4/9."
    },
    {
      "question": "Trong không gian Oxyz, điểm nào dưới đây thuộc đường thẳng d:(x + 1)/(-1) = (y-2)/(3) = (z-1)/(3)?",
      "answers": [
        "P(-1;2;1)",
        "Q(1;-2;-1)",
        "A(1;2;1)",
        "N(-1;3;2)"
      ],
      "explain": "Thay tọa độ điểm P(-1;2;1) vào phương trình đường thẳng d ta thấy thỏa mãn."
    },
    {
      "question": "Trong không gian Oxyz, cho tứ diện ABCD có A(5;3;6),B(1;1;4),C(2;1;2) và D(0;0;4). Khoảng cách từ điểm A đến mặt phẳng (BCD) bằng bao nhiêu?",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 15: Phương trình đường thẳng trong không gian Trắc nghiệm Toán 12 Bài 16: Công thức tính góc trong không gian Trắc nghiệm Toán 12 Bài 17: Phương trình mặt cầu Trắc nghiệm Toán 12 Bài 18: Xác suất có điều kiện Trắc nghiệm Toán 12 Bài 19: Công thức xác suất toàn phần và công thức Bayes Trắc nghiệm tổng hợp Toán 12 Chương 6 Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ]
};
