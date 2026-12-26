// Ngân hàng bài tập Chương 2 Toán 12 nguồn SGK Kết nối tri thức & VietJack
export const CH2_EXERCISES = {
  "7-1": [
    {
      "question": "Cho hình hộp chữ nhật ABCD.A'B'C'D'. Vectơ nào sau đây cùng phương với vectơ BC?",
      "answers": [
        "vectơ DA",
        "vectơ DC",
        "vectơ BB'",
        "vectơ C'C"
      ],
      "explain": "Vectơ cùng phương với BC⃗ là DA⃗.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Hình hộp chữ nhật ABCD.A'B'C'D'",
        "params": {
          "tag": "Hình hộp chữ nhật ABCD.A'B'C'D'",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 260\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g stroke=\"#1e293b\" stroke-width=\"1.5\" fill=\"none\"><line x1=\"85\" y1=\"160\" x2=\"245\" y2=\"160\" stroke-dasharray=\"4,4\"/><line x1=\"245\" y1=\"160\" x2=\"315\" y2=\"140\" stroke-dasharray=\"4,4\"/><line x1=\"115\" y1=\"45\" x2=\"85\" y2=\"160\" stroke-dasharray=\"4,4\"/><line x1=\"85\" y1=\"160\" x2=\"35\" y2=\"200\"/><line x1=\"35\" y1=\"200\" x2=\"235\" y2=\"200\"/><line x1=\"235\" y1=\"200\" x2=\"315\" y2=\"140\"/><line x1=\"315\" y1=\"140\" x2=\"295\" y2=\"45\"/><line x1=\"295\" y1=\"45\" x2=\"115\" y2=\"45\"/><line x1=\"115\" y1=\"45\" x2=\"75\" y2=\"65\"/><line x1=\"75\" y1=\"65\" x2=\"35\" y2=\"200\"/><line x1=\"295\" y1=\"45\" x2=\"235\" y2=\"200\"/><line x1=\"75\" y1=\"65\" x2=\"275\" y2=\"65\"/><line x1=\"275\" y1=\"65\" x2=\"315\" y2=\"140\"/></g><g fill=\"#2563eb\" stroke=\"#2563eb\" stroke-width=\"2\"><circle cx=\"115\" cy=\"45\" r=\"2.5\"/><circle cx=\"75\" cy=\"65\" r=\"2.5\"/><circle cx=\"275\" cy=\"65\" r=\"2.5\"/><circle cx=\"295\" cy=\"45\" r=\"2.5\"/><circle cx=\"85\" cy=\"160\" r=\"2.5\"/><circle cx=\"35\" cy=\"200\" r=\"2.5\"/><circle cx=\"235\" cy=\"200\" r=\"2.5\"/><circle cx=\"315\" cy=\"140\" r=\"2.5\"/></g><g fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\"><text x=\"122\" y=\"42\">A</text><text x=\"62\" y=\"68\">B</text><text x=\"280\" y=\"62\">C</text><text x=\"318\" y=\"50\">D</text><text x=\"93\" y=\"165\">A'</text><text x=\"20\" y=\"205\">B'</text><text x=\"238\" y=\"215\">C'</text><text x=\"322\" y=\"145\">D'</text></g></svg>"
        }
      }
    },
    {
      "question": "Cho hình chóp S.ABC. Tổng của hai vectơ SA⃗ và AB⃗ là",
      "answers": [
        "SB⃗",
        "BS⃗",
        "BA⃗",
        "SC⃗"
      ],
      "explain": "Ta có: SA⃗ + AB⃗ = SB⃗."
    },
    {
      "question": "Cho khối lập phương ABCD.A^'B^'C^'D^'. Khi đó, góc giữa vectơ AB⃗ và vectơ AD⃗ là",
      "answers": [
        "90°",
        "60°",
        "45°",
        "30°"
      ],
      "explain": "Ta có: (AB⃗,AD⃗) = BAD(^) = 90°."
    },
    {
      "question": "Cho hình lập phương ABCD.A^'B^'C^'D^'. Khẳng định nào sau đây là sai?",
      "answers": [
        "(vectơ(A^'A),vectơ(CB^')) = 45°",
        "(AB⃗,vectơ(A^'D^')) = 90°",
        "(AB⃗,vectơ(A^'C^')) = 45°",
        "(AC⃗,vectơ(B^'D^')) = 90°"
      ],
      "explain": "Ta có: ABCD.A^'B^'C^'D^' là hình lập phương. Do đó, (AB⃗,vectơ(A^'D^')) = (AB⃗,AD⃗) = DAB(^) = 90°; (AB⃗,vectơ(A^'C^')) = (AB⃗,AC⃗) = BAC(^) = 45°; (AC⃗,vectơ(B^'D^')) = (AC⃗,BD⃗) = 90°; (vectơ(A^'A),vectơ(CB^')) = (vectơ(C^'C),vectơ(CB^')) = 180°-C^'CB^'(^) = 135°."
    },
    {
      "question": "Cho a⃗ và b⃗ là hai vectơ khác vectơ 0⃗. Mệnh đề nào sau đây đúng?",
      "answers": [
        "a⃗.b⃗ = (a⃗).(b⃗).cos(a⃗,b⃗)",
        "a⃗.b⃗ = (a⃗).(b⃗).sin(a⃗,b⃗)",
        "a⃗.b⃗ = -(a⃗).(b⃗).cos(a⃗,b⃗)",
        "a⃗.b⃗ = 0"
      ],
      "explain": "Ta có công thức tích vô hướng của hai vectơ a⃗ và b⃗ khác vectơ 0⃗ là: a⃗.b⃗ = (a⃗).(b⃗).cos(a⃗,b⃗). II. Thông hiểu"
    }
  ],
  "7-2": [
    {
      "question": "Cho hình lăng trụ ABC.A^'B^'C^'. Gọi M là trung điểm của cạnh BB^'. Đặt CA⃗ = a⃗,CB⃗ = b⃗,vectơ(AA^') = c⃗. Khẳng định nào sau đây đúng?",
      "answers": [
        "AM⃗ = b⃗-a⃗ + 1/2c⃗",
        "AM⃗ = a⃗ + c⃗-1/2b⃗",
        "AM⃗ = b⃗ + c⃗-1/2a⃗",
        "AM⃗ = a⃗-c⃗ + 1/2b⃗"
      ],
      "explain": "Ta có: AM⃗ = AB⃗ + BM⃗ = AB⃗ + 1/2vectơ(BB^') = AC⃗ + CB⃗ + 1/2vectơ(AA^') = -a⃗ + b⃗ + 1/2c⃗."
    },
    {
      "question": "Cho tứ diện ABCD. Lấy G là trọng tâm tam giác BCD. Phát biểu nào sau đây là sai?",
      "answers": [
        "GA⃗ + GB⃗ + GC⃗ + GD⃗ = 0⃗",
        "GB⃗ + GC⃗ + GD⃗ = 0⃗",
        "CB⃗ + CD⃗ = 3CG⃗",
        "AB⃗ + AC⃗ + AD⃗ = 3AG⃗"
      ],
      "explain": "Ta có: G là trọng tâm tam giác BCD nên GB⃗ + GC⃗ + GD⃗ = 0⃗, GA⃗ + GB⃗ + GC⃗ + GD⃗ = GA⃗ + 0⃗ = GA⃗, GB⃗ + GC⃗ + GD⃗ = 0⃗ ⇔ GB⃗ + GD⃗ = CG⃗ ⇔ GC⃗ + CB⃗ + GC⃗ + CD⃗ = CG⃗ ⇔ CB⃗ + CD⃗ = 3CG⃗. AB⃗ + AC⃗ + AD⃗ = AG⃗ + GB⃗ + AG⃗ + GC⃗ + AG⃗ + GD⃗ = 3AG⃗ + 0⃗ = 3vectơ(AG.) Do đó,"
    },
    {
      "question": "Cho hình lăng trụ ABC.A^'B^'C^'. Chọn khẳng định đúng trong các khẳng định dưới đây:",
      "answers": [
        "vectơ(B^'C) = -vectơ(AA^')-AB⃗ + AC⃗",
        "vectơ(B^'C) = vectơ(AA^') + AB⃗-AC⃗",
        "vectơ(B^'C) = -vectơ(AA^') + AB⃗-AC⃗",
        "vectơ(B^'C) = vectơ(AA^') + AB⃗ + AC⃗"
      ],
      "explain": "Ta có: vectơ(B^'C) = vectơ(B'B) + BC⃗ = vectơ(A^'A) + BA⃗ + AC⃗ = -vectơ(AA^')-AB⃗ + AC⃗."
    },
    {
      "question": "Cho a⃗ và b⃗là hai vectơ cùng hướng và đều khác vectơ 0⃗ . Mệnh đề nào sau đây đúng?",
      "answers": [
        "a⃗.b⃗ = (a⃗).(b⃗)",
        "a⃗.b⃗ = 0",
        "a⃗.b⃗ = -1",
        "a⃗.b⃗ = -(a⃗).(b⃗)"
      ],
      "explain": "Do a⃗ và b⃗ là hai vectơ cùng hướng và đều khác vectơ 0⃗ nên (a⃗,b⃗) = 0°. Suy ra a⃗.b⃗ = (a⃗).(b⃗)cos(a⃗,b⃗) = (a⃗).(b⃗)cos0° = (a⃗).(b⃗). III. Vận dụng"
    },
    {
      "question": "Một chiếc đèn chùm treo có khối lượng m= 5 kg được thiết kế với đĩa đèn được giữ bởi bốn đoạn xích SA,SB,SC,SD sao cho S.ABCD là hình chóp tứ giác đều có ASC(^) = 60°. Biết P⃗ = m.g⃗ trong đó g⃗ là vectơ gia tốc rơi tự do có độ lớn 10 m/s², P⃗ là trọng lượng của vật có đơn vị kg. Khi đó: a) SA⃗,SB⃗,SC⃗,SD⃗ là 4 vectơ đồng phẳng. b) |SA⃗| = |SB⃗| = |SC⃗| = |SD⃗|. c) Độ lớn của trọng lực P⃗ tác động lên chiếc đèn chùm bằng 50N. d) Độ lớn của lực căng cho mỗi sợi xích bằng (25√3)/(2)N. Số mệnh đề đúng trong các mệnh đề trên là:",
      "answers": [
        "3",
        "1",
        "2",
        "4"
      ],
      "explain": "a) Đúng. b) Đúng. Do S.ABCD là chóp tứ giác đều nên |SA⃗| = |SB⃗| = |SC⃗| = |SD⃗|. c) Đúng. Độ lớn của trọng lực P⃗ tác động lên chiếc đèn chùm là: P = mg = 5.10 = 50N. d) Sai. Ta có là hình chóp tứ giác đều ⇒ SA = SB = SC = SD và ASC(^) = 60° nên tam giác SAC đều. Gọi O là trung điểm AC. Để đèn chùm đứng yên thì hợp lực của các sợi xích phải cân bằng với mọi lực hay 4SO⃗ = P⃗ hay 4SO = P ⇔ SO = 12,5. Xét tam giác đều SAC có SA = (√3)/(2)SO = (25√3)/(4). Vậy độ lớn của lực căng cho mỗi sợi xích là (25√3)/(4)N"
    },
    {
      "question": "Cho hình hộp chữ nhật ABCD.A'B'C'D' như hình vẽ. Đặt một vật tại đỉnh A, khi đó tác động vào vật bởi những lực F₁, F₂, F₃ có giá trị lần lượt nằm trên các cạnh AB, AD, AA' và |F₁| = 2N, |F₂| = 3N, |F₃| = 4N. Hãy xác định độ lớn của hợp lực F tác động lên vật (làm tròn đến hàng phần trăm).",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm tổng hợp Toán 12 Chương 1 Trắc nghiệm Toán 12 Bài 7: Hệ trục toạ độ trong không gian Trắc nghiệm Toán 12 Bài 8: Biểu thức toạ độ của các phép toán vectơ Trắc nghiệm tổng hợp Toán 12 Chương 2 Trắc nghiệm Toán 12 Bài 9: Khoảng biến thiên và khoảng tứ phân vị Trắc nghiệm Toán 12 Bài 10: Phương sai và độ lệch chuẩn Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Hợp lực tác động lên vật ở đỉnh A",
        "params": {
          "tag": "Hợp lực tác động lên vật ở đỉnh A",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 260\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g stroke=\"#1e293b\" stroke-width=\"1.5\" fill=\"none\"><line x1=\"110\" y1=\"170\" x2=\"240\" y2=\"170\"/><line x1=\"240\" y1=\"170\" x2=\"320\" y2=\"110\"/><line x1=\"320\" y1=\"110\" x2=\"190\" y2=\"110\"/><line x1=\"190\" y1=\"110\" x2=\"110\" y2=\"170\"/><line x1=\"110\" y1=\"70\" x2=\"240\" y2=\"70\"/><line x1=\"240\" y1=\"70\" x2=\"320\" y2=\"10\"/><line x1=\"320\" y1=\"10\" x2=\"190\" y2=\"10\"/><line x1=\"190\" y1=\"10\" x2=\"110\" y2=\"70\"/><line x1=\"110\" y1=\"170\" x2=\"110\" y2=\"70\"/><line x1=\"240\" y1=\"170\" x2=\"240\" y2=\"70\"/><line x1=\"320\" y1=\"110\" x2=\"320\" y2=\"10\"/><line x1=\"190\" y1=\"110\" x2=\"190\" y2=\"10\"/></g><g fill=\"#2563eb\" stroke=\"#2563eb\" stroke-width=\"2\"><circle cx=\"110\" cy=\"170\" r=\"2.5\"/><circle cx=\"240\" cy=\"170\" r=\"2.5\"/><circle cx=\"320\" cy=\"110\" r=\"2.5\"/><circle cx=\"190\" cy=\"110\" r=\"2.5\"/><circle cx=\"110\" cy=\"70\" r=\"2.5\"/><circle cx=\"240\" cy=\"70\" r=\"2.5\"/><circle cx=\"320\" cy=\"10\" r=\"2.5\"/><circle cx=\"190\" cy=\"10\" r=\"2.5\"/></g><g fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\"><text x=\"100\" y=\"160\">A</text><text x=\"325\" y=\"120\">B</text><text x=\"240\" y=\"185\">C</text><text x=\"98\" y=\"180\">D</text><text x=\"112\" y=\"62\">A'</text><text x=\"322\" y=\"5\">B'</text><text x=\"242\" y=\"58\">C'</text><text x=\"95\" y=\"72\">D'</text></g><g stroke=\"#dc2626\" stroke-width=\"1.75\" fill=\"#dc2626\"><line x1=\"110\" y1=\"170\" x2=\"305\" y2=\"170\"/><polygon points=\"305,166 315,170 305,174\"/><line x1=\"110\" y1=\"170\" x2=\"170\" y2=\"130\"/><polygon points=\"167,126 177,126 172,135\"/><line x1=\"110\" y1=\"170\" x2=\"110\" y2=\"85\"/><polygon points=\"106,85 110,75 114,85\"/></g><g fill=\"#dc2626\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-style=\"italic\"><text x=\"290\" y=\"160\">F&#x20D7;&#x2081;</text><text x=\"135\" y=\"155\">F&#x20D7;&#x2082;</text><text x=\"116\" y=\"85\">F&#x20D7;&#x2083;</text></g></svg>"
        }
      }
    }
  ],
  "8-1": [
    {
      "question": "Trong không gian Oxyz, hình chiếu vuông góc của điểm A(3;4;1) lên trục Ox có tọa độ là",
      "answers": [
        "(3;0;0)",
        "(0;4;1)",
        "(3;4;0)",
        "(0;0;1)"
      ],
      "explain": "Hình chiếu vuông góc của điểm A(3;4;1) lên trục Ox có tọa độ là (3;0;0)."
    },
    {
      "question": "Trong không gian Oxyz, cho u⃗ = 2i⃗ + j⃗-k⃗. Tọa độ u⃗ là",
      "answers": [
        "(2;1;-1)",
        "(2;1;1)",
        "(-2;-1;1)",
        "(-2;-1;-1)"
      ],
      "explain": "Tọa độ của u⃗ là (2;1;-1)."
    },
    {
      "question": "Trong không gian Oxyz, hình chiếu vuông góc của điểm A(2;3;-1) trên mặt phẳng (Oxz) có tọa độ là",
      "answers": [
        "(2;0;-1)",
        "(0;2;3)",
        "(0;2;0)",
        "(0;3;0)"
      ],
      "explain": "Hình chiếu vuông góc của điểm A(2;3;-1) trên mặt phẳng (Oxz) có tọa độ (2;0;-1)."
    },
    {
      "question": "Trong không gian Oxyz, cho I(1;2;3). Điểm đối xứng với A qua trục Oz có tọa độ là",
      "answers": [
        "(1;2;-3)",
        "(-1;-2;3)",
        "(0;0;3)",
        "(-1;2;3)"
      ],
      "explain": "Điểm đối xứng với A qua trục Oz có tọa độ là (1;2;-3). II. Thông hiểu"
    },
    {
      "question": "Trong không gian với hệ trục Oxyz, cho hình bình hành ABCD và các đỉnh có tọa độ lần lượt là A(3;1;2),B(1;0;1),C(2;3;0). Tọa độ đỉnh D là",
      "answers": [
        "(0;2;-1)",
        "(1;1;0)",
        "(4;4;1)",
        "(1;3;-1)"
      ],
      "explain": "Gọi D(x;y;z). Do ABCD là hình bình hành nên AB⃗ = DC⃗. Ta có: AB⃗ = (-2;-1;-1),DC⃗ = (x-2;y-3;z). Suy ra {{ -2 = x-2 | -1 = y-3 | -1 = z } ⇒ {{ x = 0 | y = 2 | z = -1. } Vậy tọa độ đỉnh D là (0;2;-1)."
    }
  ],
  "8-2": [
    {
      "question": "Trong không gian với hệ trục Oxyz, cho hai vectơ u⃗ = (1;2;3) và v⃗ = 2i⃗ + aj⃗ + 6k⃗. Tìm giá trị của tham số a để u⃗ = 1/2v⃗.",
      "answers": [
        "a = 4",
        "a = 2",
        "a = 3",
        "a = 5"
      ],
      "explain": "Ta có: v⃗ = 2i⃗ + aj⃗ + 6k⃗ = (2;a;6). Để u⃗ = 2v⃗ suy ra {{ 1 = 1/2.2 | 2 = 1/2a | 3 = 1/2.6 } ⇒ a = 4"
    },
    {
      "question": "Trong không gian với hệ trục Oxyz, cho hình bình hành ABCD có tâm I có tọa độ các đỉnh B(3;1;0),D(0;4;-6). Tọa độ điểm I là",
      "answers": [
        "(3/2;5/2;-3)",
        "(3;5;-6)",
        "(-3/2;3/2;-3)",
        "(-3;5;-6)"
      ],
      "explain": "Gọi I(x;y;z). Ta có I là tâm của hình bình hành ABCD nên BI⃗ = ID⃗. Ta có: BI⃗ = (x-3;y-1;z),ID⃗ = (-x;4-y;-6-z). Suy ra, ta được: {{ x-3 = -x | y-1 = 4-y | z = -6-z } ⇔ {{ x = 3/2 | y = 5/2 | z = -3 } ⇒ I(3/2;5/2;-3)."
    },
    {
      "question": "Trong không gian với hệ trục Oxyz, cho điểm M thỏa mãn OM⃗ = 3i⃗ + 5j⃗-7k⃗ .Tìm tọa độ của điểm đối xứng M^' của M qua mặt phẳng (Oxz).",
      "answers": [
        "M^'(3;-5;-7)",
        "M^'(-3;-5;7)",
        "M^'(3;5;-7)",
        "M^'(-3;5;7)"
      ],
      "explain": "Ta có: OM⃗ = 3i⃗ + 5j⃗-7k⃗ ⇔ OM⃗ = (3;5;-7) ⇒ M(3;5;-7). Tọa độ của điểm đối xứng M^' của M qua mặt phẳng (Oxz) là M^'(3;5;-7). III. Vận dụng"
    },
    {
      "question": "Trong không gian với hệ trục Oxyz, cho ba điểm A(1;1;1),B(5;-1;2),C(3;2;-4). Tìm tọa độ điểm M thỏa mãn MA⃗ + 2MB⃗-MC⃗ = 0⃗",
      "answers": [
        "M(4;-3/2;9/2)",
        "M(4;-3/2;-9/2)",
        "M(4;3/2;9/2)",
        "M(-4;-3/2;9/2)"
      ],
      "explain": "Gọi M(a;b;c). Ta có: MA⃗ = (1-a;1-b;1-c),MB⃗ = (5-a;-1-b;2-c),MC⃗ = (3-a;2-b;-4-c). Theo đề để MA⃗ + 2MB⃗-MC⃗ = 0⃗ thì {{ 1-a + 2(5-a)-(3-a) = 0 | 1-b + 2(-1-b)-(2-b) = 0 | 1-c + 2(2-c)-(-4-c) = 0 }⇒ {{ a = 4 | b = -3/2 | c = 9/2 } Vậy M(4;-3/2;9/2)."
    },
    {
      "question": "Ở một sân bay, vị trí của máy bay được xác định bởi điểm M trong không gian Oxyz (như hình vẽ). Gọi H là hình chiếu vuông góc của M(a; b; c) xuống mặt phẳng (Oxy). Cho biết OM = 50, (i⃗, OH⃗) = 64°, (OH⃗, OM⃗) = 48°. Tìm S = a + b + c (kết quả làm tròn đến 1 chữ số sau dấu phẩy).",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 6: Vectơ trong không gian Trắc nghiệm Toán 12 Bài 8: Biểu thức toạ độ của các phép toán vectơ Trắc nghiệm tổng hợp Toán 12 Chương 2 Trắc nghiệm Toán 12 Bài 9: Khoảng biến thiên và khoảng tứ phân vị Trắc nghiệm Toán 12 Bài 10: Phương sai và độ lệch chuẩn Trắc nghiệm tổng hợp Toán 12 Chương 3 Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Vị trí máy bay trong không gian Oxyz",
        "params": {
          "tag": "Vị trí máy bay trong không gian Oxyz",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 260\">\n  <rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/>\n  \n  <!-- Axes -->\n  <line x1=\"130\" y1=\"190\" x2=\"60\" y2=\"190\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/>\n  <line x1=\"130\" y1=\"190\" x2=\"240\" y2=\"130\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/>\n  <line x1=\"130\" y1=\"190\" x2=\"130\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/>\n  \n  <!-- Axis labels -->\n  <text x=\"50\" y=\"205\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\">x</text>\n  <text x=\"245\" y=\"125\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\">y</text>\n  <text x=\"115\" y=\"30\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\">z</text>\n  \n  <text x=\"122\" y=\"143\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-style=\"italic\">O</text>\n  \n  <!-- Unit vectors -->\n  <path d=\"M130,190 L95,190\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow-small)\"/>\n  <text x=\"108\" y=\"203\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-style=\"italic\">i&#x20D7;</text>\n  \n  <path d=\"M130,190 L170,168\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow-small)\"/>\n  <text x=\"152\" y=\"182\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-style=\"italic\">j&#x20D7;</text>\n  \n  <path d=\"M130,190 L130,120\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow-small)\"/>\n  <text x=\"115\" y=\"120\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-style=\"italic\">k&#x20D7;</text>\n  \n  <!-- Points A, B, C, H, M -->\n  <text x=\"80\" y=\"190\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-style=\"italic\">A</text>\n  <text x=\"210\" y=\"145\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-style=\"italic\">B</text>\n  <text x=\"112\" y=\"70\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-style=\"italic\">C</text>\n  <text x=\"205\" y=\"195\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-style=\"italic\">H</text>\n  <circle cx=\"200\" cy=\"115\" r=\"2\" fill=\"#0f172a\"/>\n  <text x=\"220\" y=\"110\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\">M</text>\n  \n  <!-- Dashed lines -->\n  <line x1=\"80\" y1=\"190\" x2=\"200\" y2=\"195\" stroke=\"#1e293b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n  <line x1=\"210\" y1=\"145\" x2=\"200\" y2=\"195\" stroke=\"#1e293b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n  <line x1=\"200\" y1=\"195\" x2=\"130\" y2=\"190\" stroke=\"#1e293b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n  <line x1=\"200\" y1=\"195\" x2=\"200\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n  <line x1=\"130\" y1=\"70\" x2=\"200\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n  \n  <!-- Vector OM -->\n  <line x1=\"130\" y1=\"190\" x2=\"200\" y2=\"115\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/>\n  \n  <!-- Right angle marks -->\n  <polyline points=\"80,185 85,185 85,190\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"0.8\"/>\n  <polyline points=\"215,140 210,143 205,138\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"0.8\" transform=\"rotate(15 210 143)\"/>\n  <polyline points=\"125,70 125,75 130,75\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"0.8\"/>\n\n  <!-- Airplane icon simplified at M(200, 115) -->\n  <g transform=\"translate(195, 105) scale(0.6)\">\n    <path d=\"M10,0 L15,15 L25,18 L25,22 L16,20 L15,30 L18,34 L18,37 L10,34 L2,37 L2,34 L5,30 L4,20 L-5,22 L-5,18 L5,15 Z\" fill=\"#1e293b\"/>\n  </g>\n\n  <!-- Arrow markers definitions -->\n  <defs>\n    <marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"6\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 2 L 10 5 L 0 8 z\" fill=\"#1e293b\"/>\n    </marker>\n    <marker id=\"arrow-small\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 2 L 10 5 L 0 8 z\" fill=\"#1e293b\"/>\n    </marker>\n    <marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"6\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 2 L 10 5 L 0 8 z\" fill=\"#2563eb\"/>\n    </marker>\n  </defs>\n</svg>"
        }
      }
    }
  ],
  "9-1": [
    {
      "question": "Trong không gian Oxyz , cho vectơ a⃗ = (-2;6;2) . Vectơ có tọa 3/2a⃗độ là",
      "answers": [
        "(-3;9;3)",
        "(-6;9;6)",
        "(6;9;6)",
        "(-3;6;3)"
      ],
      "explain": "Ta có: 3/2a⃗=3/2(-2;6;2) = (3/2.(-2);3/2.6;3/2.2) = (-3;9;3)."
    },
    {
      "question": "Trong không gian Oxyz , cho hai điểm M(1;-2;2) và N(1;0;4) . Tọa độ trung điểm của đoạn thẳng MN là",
      "answers": [
        "(1;-1;3)",
        "(0;2;2)",
        "(2;-2;6)",
        "(1;0;3)"
      ],
      "explain": "Gọi I(x;y;z) là trung điểm MN, ta có: {{ x = (1 + 1)/(2) = 1 | y = (-2 + 0)/(2) = -1 | z = (2 + 4)/(2) = 3 } ⇒ I(1;-1;3)."
    },
    {
      "question": "Trong không gian Oxyz , cho vectơ u⃗ = (1;-2;3) . Vectơ nào sau đây cùng phương với vectơ u⃗?",
      "answers": [
        "b⃗ = (-3;6;-9)",
        "a⃗ = (2;4;6)",
        "c⃗ = (1/2;-2;3/2)",
        "d⃗ = (-1;-2;-3)"
      ],
      "explain": "Xét các đáp án, ta thấy: b⃗ = (-3;6;-9) = -3(1;-2;3) = -3u⃗. Suy ra u⃗ = -3b⃗nên hai vectơ u⃗,b⃗ cùng phương."
    },
    {
      "question": "Trong không gian Oxyz , cho ba điểm A(3;2;-5),B(1;2;4),C(2;5;-2). Tọa độ trọng tâm G của tam giác ABC là",
      "answers": [
        "(2;3;-1)",
        "(6;9-3)",
        "(2;3;1)",
        "(6;9;3)"
      ],
      "explain": "Gọi tọa độ điểm G(x;y;z), ta có: {{ x = (3 + 1 + 2)/(3) = 2 | y = (2 + 2 + 5)/(3) = 3 | z = (-5 + 4 + (-2))/(3) = -1 } ⇒ G(2;3;-1)."
    },
    {
      "question": "Trong không gian Oxyz , cho hai vectơ a⃗ = (1;2;3) , b⃗ = (4;5;6). Tọa độ vectơ a⃗ + b⃗ là",
      "answers": [
        "(5;7;9)",
        "(3;7;9)",
        "(5;3;9)",
        "(3;5;9)"
      ],
      "explain": "Ta có: a⃗ + b⃗ = (1 + 4;2 + 5;3 + 6) = (5;7;9). II. Thông hiểu"
    }
  ],
  "9-2": [
    {
      "question": "Trong không gian Oxyz , cho hai vectơ u⃗ = (1;2;3) và v⃗ = (4;-5;6) . Vectơ 2u⃗-3v⃗ cùng phương với vectơ nào?",
      "answers": [
        "c⃗ = (-10;19;-12)",
        "c⃗ = (4;-10;18)",
        "c⃗ = (-10;-11;-12)",
        "c⃗ = (-4;-10;18)"
      ],
      "explain": "Ta có: 2u⃗ = (2;4;6),3v⃗ = (12;-15;18). Suy ra 2u⃗-3v⃗ = (-10;19;-12)."
    },
    {
      "question": "Trong không gian Oxyz , cho hai điểm A(0;2;1) và B(3;-2;1) . Độ dài đoạn thẳng AB bằng",
      "answers": [
        "5",
        "3",
        "9",
        "25"
      ],
      "explain": "Ta có: AB⃗ = (3;-4;0). Do đó AB = √(3² + (-4)² + 0²) = 5"
    },
    {
      "question": "Trong không gian Oxyz , cho hai vectơ a⃗ = (3;0;1) và c⃗ = (1;1;0) . Tọa độ của vectơ b⃗ thỏa mãn đẳng thức b⃗-a⃗ + 2c⃗ = 0⃗ là",
      "answers": [
        "(1;-2;1)",
        "(5;3;-9)",
        "(-3;-7;-9)",
        "(-1;-2;1)"
      ],
      "explain": "Ta có: b⃗-a⃗ + 2c⃗ = 0⃗ hay b⃗ = a⃗-2c⃗ + 0⃗. Có: a⃗ = (3;0;1),2c⃗ = (2;2;0),0⃗ = (0;0;0). Do đó,b⃗ = a⃗-2c⃗ + 0⃗ = (1;-2;1)"
    },
    {
      "question": "Trong không gian Oxyz, cho ba điểm A(0;1;-1),B(1;2;0),(m;n;0). Giá trị m,n sao cho ba điểm A, B, C thẳng hàng:",
      "answers": [
        "m = 1,n = 2",
        "m = 1,n = 1",
        "m = 2,n = 1",
        "m = 2,n = 2"
      ],
      "explain": "Để ba điểm A, B, C thẳng hàng thì AB⃗ = kAC⃗. Ta có:AB⃗ = (1;1;1),AC⃗ = (m;n-1;1). Suy ra {{ m = 1.k | n-1 = 1.k | 1 = 1.k } ⇒ {{ k = 1 | m = 1 | n = 2 }. Vậy m = 1,n = 2. III. Vận dụng"
    },
    {
      "question": "Trên phần mềm mô phỏng việc điều khiển drone giao hàng trong không gian Oxyz, một đội gồm ba drone giao hàng A, B, C đang có tọa độ là A(1;1;1), B(5;7;9), C(9;11;4). Gọi d1, d2, d3 lần lượt là khoảng cách của mỗi cặp drone giao hàng trên. Tính d1 + d2 + d3. (Kết quả làm tròn đến hàng đơn vị).",
      "answers": [
        "31",
        "32",
        "25",
        "5"
      ],
      "explain": "Ta có: d₁ = AB = √((1-5)² + (1-7)² + (1-9)²) = 2√29; d₂ = BC = √((5-9)² + (7-11)² + (9-4)²); d₃ = AC = √((1-9)² + (1-11)² + (1-4)²) = √(173). Vậy d₁ + d₂ + d₃ = 2√29 + √57 + √(173)≈ 31.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Mo ta ba drone giao hang",
        "params": {
          "tag": "Mo ta ba drone giao hang",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><defs><linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#80d4ff\"/><stop offset=\"100%\" stop-color=\"#e6f7ff\"/></linearGradient></defs><rect x=\"20\" y=\"15\" width=\"320\" height=\"135\" rx=\"6\" fill=\"url(#bg)\" stroke=\"#94a3b8\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"><polygon points=\"140,95 270,120 110,40\" stroke-linejoin=\"round\"/></g><g transform=\"translate(110,40)\"><ellipse cx=\"0\" cy=\"-15\" rx=\"25\" ry=\"8\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"-12\" y=\"-7\" width=\"24\" height=\"30\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1.5\"/><line x1=\"-15\" y1=\"18\" x2=\"15\" y2=\"18\" stroke=\"#1e293b\" stroke-width=\"2\"/></g><g transform=\"translate(140,95)\"><ellipse cx=\"0\" cy=\"-15\" rx=\"25\" ry=\"8\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"-12\" y=\"-7\" width=\"24\" height=\"30\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1.5\"/><line x1=\"-15\" y1=\"18\" x2=\"15\" y2=\"18\" stroke=\"#1e293b\" stroke-width=\"2\"/></g><g transform=\"translate(270,120)\"><ellipse cx=\"0\" cy=\"-15\" rx=\"25\" ry=\"8\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"-12\" y=\"-7\" width=\"24\" height=\"30\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1.5\"/><line x1=\"-15\" y1=\"18\" x2=\"15\" y2=\"18\" stroke=\"#1e293b\" stroke-width=\"2\"/></g></svg>"
        }
      }
    },
    {
      "question": "Trong một căn phòng dạng hình hộp chữ nhật với chiều dài 8m, rộng 6m và cao 4m có 1 cây quạt treo tường. Cây quạt A treo chính giữa bức tường và cách trần 1m, cây quạt B treo chính giữa bức tường và cách trần 1,5m. Chọn hệ trục tọa độ Oxyz như hình vẽ bên dưới (đơn vị mét). Giả sử vectơ AB = (a;b;c). Tính a + b + c.",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 7: Hệ trục toạ độ trong không gian Trắc nghiệm tổng hợp Toán 12 Chương 2 Trắc nghiệm Toán 12 Bài 9: Khoảng biến thiên và khoảng tứ phân vị Trắc nghiệm Toán 12 Bài 10: Phương sai và độ lệch chuẩn Trắc nghiệm tổng hợp Toán 12 Chương 3 Trắc nghiệm Toán 12 Bài 11: Nguyên hàm Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Hình vẽ hệ trục Oxyz và hai quạt treo tường",
        "params": {
          "tag": "Hình vẽ hệ trục Oxyz và hai quạt treo tường",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><rect x=\"18\" y=\"10\" width=\"315\" height=\"140\" fill=\"#e0b0ff\" opacity=\"0.6\"/><polygon points=\"18,150 18,200 333,200 333,150\" fill=\"#f39c12\" opacity=\"0.5\"/><line x1=\"18\" y1=\"150\" x2=\"252\" y2=\"150\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"252\" y1=\"150\" x2=\"333\" y2=\"200\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"252\" y1=\"150\" x2=\"252\" y2=\"10\" stroke=\"#1e293b\" stroke-width=\"2\"/><polygon points=\"252,6 248,12 256,12\" fill=\"#1e293b\"/><text x=\"256\" y=\"12\" font-family=\"Arial, sans-serif\" font-size=\"11\" fill=\"#0f172a\">z</text><polygon points=\"18,150 12,154 12,146\" fill=\"#1e293b\"/><text x=\"14\" y=\"142\" font-family=\"Arial, sans-serif\" font-size=\"11\" fill=\"#0f172a\">x</text><polygon points=\"333,200\" fill=\"#1e293b\"/><text x=\"323\" y=\"196\" font-family=\"Arial, sans-serif\" font-size=\"11\" fill=\"#0f172a\">y</text><text x=\"244\" y=\"162\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">O</text><circle cx=\"110\" cy=\"65\" r=\"22\" fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><ellipse cx=\"110\" cy=\"65\" rx=\"16\" ry=\"16\" fill=\"#f97316\"/><rect x=\"106\" y=\"87\" width=\"8\" height=\"18\" fill=\"#64748b\" stroke=\"#1e293b\" stroke-width=\"1\"/><circle cx=\"270\" cy=\"265\" r=\"0\"/><circle cx=\"267\" cy=\"102\" r=\"20\" fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><ellipse cx=\"267\" cy=\"102\" rx=\"14\" ry=\"14\" fill=\"#f97316\"/><rect x=\"263\" y=\"122\" width=\"8\" height=\"16\" fill=\"#64748b\" stroke=\"#1e293b\" stroke-width=\"1\"/><line x1=\"18\" y1=\"94\" x2=\"245\" y2=\"94\" stroke=\"#ef4444\" stroke-width=\"2\"/><polygon points=\"20,94\" fill=\"#ef4444\"/><polygon points=\"245,94\" fill=\"#ef4444\"/><polygon points=\"18,91 12,94 18,97\" fill=\"#ef4444\"/><polygon points=\"245,91 251,94 245,97\" fill=\"#ef4444\"/><text x=\"122\" y=\"86\" font-family=\"Arial, sans-serif\" font-size=\"11\" fill=\"#0f172a\">8 m</text></svg>"
        }
      }
    }
  ],
  "10-1": [
    {
      "question": "Cho hình lập phương ABCD.A'B'C'D'. Gọi O là tâm của hình lập phương. Khẳng định nào sau đây là đúng?",
      "answers": [
        "AO⃗ = 1/2(AB⃗ + AD⃗ + vectơ(AA^'))",
        "AO⃗ = 1/3(AB⃗ + AD⃗ + vectơ(AA^'))",
        "AO⃗ = 1/4(AB⃗ + AD⃗ + vectơ(AA^'))",
        "AO⃗ = 2/3(AB⃗ + AD⃗ + vectơ(AA^'))"
      ],
      "explain": "Theo quy tắc hình hộp AB⃗ + AD⃗ + vectơ(AA^') = vectơ(AC^') mà O là trung điểm của AC' nên vectơ(AC^') = 2AO⃗. Do đó AB⃗ + AD⃗ + vectơ(AA^') = 2AO⃗ ⇒ AO⃗ = 1/2(AB⃗ + AD⃗ + vectơ(AA^'))."
    },
    {
      "question": "Cho tứ diện ABCD. Có bao nhiêu vectơ có điểm đầu là A và điểm cuối là một trong các đỉnh còn lại của tứ diện?",
      "answers": [
        "3",
        "1",
        "2",
        "4"
      ],
      "explain": "Ta có 3 vectơ: AB⃗;AC⃗;AD⃗."
    },
    {
      "question": "Cho tứ diện đều ABCD có cạnh bằng 2. Khi đó AB⃗.CA⃗ bằng",
      "answers": [
        "−2",
        "2",
        "-2√3",
        "2√3"
      ],
      "explain": "Ta có AB⃗.CA⃗ = -AB⃗.AC⃗ = -|AB⃗|.|AC⃗|.cos(AB⃗,AC⃗)= -2.2.cos60° = -2."
    },
    {
      "question": "Cho vectơ u⃗ = (1;-1;3). Tọa độ của vectơ -3u⃗ là:",
      "answers": [
        "(−3; 3; −9)",
        "(3; −3; 9)",
        "(3; −3; −9)",
        "(3; 3; 9)"
      ],
      "explain": "-3u⃗ = (-3;3;-9)."
    },
    {
      "question": "Trong không gian Oxyz, cho điểm A(3; −1; 5). Tọa độ của vectơ OA⃗ là",
      "answers": [
        "(3; −1; 5)",
        "(3; 1; 5)",
        "(−3; −1; 5)",
        "(−3; 1; −5)"
      ],
      "explain": "OA⃗ = (3;-1;5)."
    }
  ],
  "10-2": [
    {
      "question": "Trong không gian Oxyz, cho hai điểm M(1/2;1;-3) và N(1/2;-2;4). Tọa độ của vectơ MN⃗.",
      "answers": [
        "(0; −3; 7)",
        "(1; −1; 1)",
        "(0; 3; −7)",
        "(1/2;-1/2;1/2)"
      ],
      "explain": "MN⃗ = (1/2-1/2;-2-1;4 + 3) = (0;-3;7)."
    },
    {
      "question": "Trong không gian Oxyz, cho ba điểm A(−2; 1; 0), B(0; −2; 5), C(6; −2; 1). Tích vô hướng của hai vectơ AB⃗ và BC⃗ là",
      "answers": [
        "−8",
        "√38.√52",
        "-√38.√52",
        "8"
      ],
      "explain": ". Ta có AB⃗ = (2;-3;5),BC⃗ = (6;0;-4). Suy ra AB⃗.BC⃗ = 2.6 + (-3).0 + 5.(-4) = -8."
    },
    {
      "question": "Trong không gian Oxyz tìm tọa độ của điểm A biết điểm A nằm trên tia Oy và OA = 3.",
      "answers": [
        "A (0; 3; 0)",
        "A (1; - 3; 0)",
        "A (3; 0; 0)",
        "A(0; 0; 3)"
      ],
      "explain": "Ta có: A nằm trên tia Oy và OA = 3 nên OA⃗ = 3j⃗ suy ra A (0; 3; 0)."
    },
    {
      "question": "Trong không gian với hệ tọa độ Oxyz, có M₁(-1;0;0),M₂(0;2;0), M₃(0;0;-3) lần lượt là hình chiếu của M trên các trục Ox, Oy, Oz, tọa độ điểm M là:",
      "answers": [
        "M₁(-1;2;-3)",
        "M₁(1;-2;3)",
        "M₁(-1;2;3)",
        "M₁(-1;-2;3)"
      ],
      "explain": "M₁(-1;0;0),M₂(0;2;0),M₃(0;0;-3) lần lượt là hình chiếu của M trên các trục Ox, Oy, Oz nên {{ x_M = x_M₁ = -1 | y_M = y_M₁ = 2 | z_M = z_M₁ = -3 } ⇒ M(-1; 2; -3)."
    },
    {
      "question": "Trong không gian Oxyz, cho điểm I (-5; 0; 5) là trung điểm của đoạn MN, biết M(1; - 4; 7). Tìm tọa độ của điểm N.",
      "answers": [
        "N(-11; 4; 3)",
        "N(-10; 4; 3)",
        "N( -11; - 4; 3)",
        "N(-2; - 2; 6)"
      ],
      "explain": "Ta có: I (-5; 0; 5) là trung điểm của đoạn MN nên ta có {{ x_I = (x_M + x_N)/(2) | y_I = (y_M + y_N)/(2) | z_I = (z_M + z_N)/(2) } ⇒ {{ x_N = 2x_I-x_M | y_N = 2y_I-y_M | z_N = 2z_I-z_M } ⇔ {{ x_N = 2(-5)-1 | y_N = 2.0-(-4) | z_N = 2.5-7 } ⇔ {{ x_N = -11 | y_N = 4 | z_N = 3 }. Suy ra N(-11; 4; 3)."
    },
    {
      "question": "Trong không gian chọn hệ trục tọa độ cho trước, đơn vị đo lấy km, ra đa phát hiện một máy bay chiến đấu của Mỹ di chuyển với vận tốc và hướng không đổi từ điểm M(1000; 600; 14) đến điểm N trong 30 phút. Nếu máy bay tiếp tục giữ nguyên vận tốc và hướng bay thì tọa độ của máy bay sau 10 phút tiếp theo bằng Q(1400; 800; 16). Tính tổng hoành độ và tung độ của điểm N.",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 8: Biểu thức toạ độ của các phép toán vectơ Trắc nghiệm Toán 12 Bài 9: Khoảng biến thiên và khoảng tứ phân vị Trắc nghiệm Toán 12 Bài 10: Phương sai và độ lệch chuẩn Trắc nghiệm tổng hợp Toán 12 Chương 3 Trắc nghiệm Toán 12 Bài 11: Nguyên hàm Trắc nghiệm Toán 12 Bài 12: Tích phân Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ]
};
