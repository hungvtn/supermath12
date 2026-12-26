// Ngân hàng bài tập Chương 6 Toán 12 nguồn SGK Kết nối tri thức & VietJack
export const CH6_EXERCISES = {
  "23-1": [
    {
      "question": "Cho hai biến cố A và B bất kì, với P(B)>0. Chọn khẳng định sai trong các khẳng định dưới đây:",
      "answers": [
        "P(B) = (P(A|B))/(P(AB))",
        "P(A|B) = (P(AB))/(P(B))",
        "P(A|B).P(B) = P(AB)",
        "P(B) = (P(AB))/(P(A|B))"
      ],
      "explain": "Đáp án đúng là: P(B) = (P(A|B))/(P(AB))."
    },
    {
      "question": "Cho hai biến cố A và B là hai biến cố độc lập và P(A)>0,P(B)>0. Chọn khẳng định sai trong các khẳng định dưới đây.",
      "answers": [
        "P(A|B) = (P(BA))/(P(A)) = (P(A).P(B))/(P(A)) = P(B)",
        "P(A|B) = (P(AB))/(P(B)) = (P(A).P(B))/(P(B)) = P(A)",
        "P(B|A) = (P(BA))/(P(A)) = (P(A).P(B))/(P(A)) = P(B)",
        "P(AB) = P(A).P(B)"
      ],
      "explain": "Đáp án đúng là: P(A|B) = (P(BA))/(P(A)) = (P(A).P(B))/(P(A)) = P(B)."
    },
    {
      "question": "Cho hai biến cố A và B là hai biến cố độc lập, với P(A) = 0,2024, P(B) = 0,2025. Tính P(A|B)",
      "answers": [
        "0,2024",
        "0,7976",
        "0,7975",
        "0,2025"
      ],
      "explain": "Do A và B là hai biến cố độc lập, nên ta có: P(A|B) = (P(AB))/(P(B)) = (P(A).P(B))/(P(B)) = P(A) Suy ra P(A|B) = P(A) = 0,2024."
    },
    {
      "question": "Cho hai biến cố A và B là hai biến cố độc lập, với P(A) = 0,24, P(B) = 0,25. Tính P(B|Ā).",
      "answers": [
        "0,25",
        "0,24",
        "0,06",
        "0,49"
      ],
      "explain": "Ta có: P(B|Ā) = P(B) = 0,25."
    },
    {
      "question": "Cho hai biến cố A và B là hai biến cố độc lập, với P(A) = 0,6,P(B) = 0,7, P(A∩B) = 0,3. Tính P(A|B).",
      "answers": [
        "3/7",
        "1/2",
        "6/7",
        "1/7"
      ],
      "explain": "Ta có: P(A|B) = (P(A∩B))/(P(B)) = (0,3)/(0,7) = 3/7. II. Thông hiểu"
    }
  ],
  "23-2": [
    {
      "question": "Cho hai biến cố A và B với P(A) = 0,8,P(B) = 0,65, P(A∩B̄) = 0,55. Tính P(A∩B)",
      "answers": [
        "0, 25",
        "0,1",
        "0,15",
        "0,35"
      ],
      "explain": "Ta có: P(A∩B) + P(A∩B̄) = P(A) P(A∩B) = P(A)-P(A∩B̄) = 0,8-0,55 = 0,25."
    },
    {
      "question": "Một hộp chứa 4 quả bóng được đánh số từ 1 đến 4. An lấy ngẫu nhiên một quả bóng, bỏ ra ngoài, rồi lấy tiếp một quả bóng nữa. Xét các biến cố: A: “Quả bóng lấy ra lần đầu có số chẵn”. B: “Quả bóng lấy ra lần đầu có số lẻ”. Tính xác suất có điều kiện P(A|B).",
      "answers": [
        "2/3",
        "1/3",
        "1/2",
        "3/4"
      ],
      "explain": "Xác suất để quả bóng đầu tiên là số chẵn là: P(A) = 2/4 = 1/2. Xác suất để quả bóng đầu tiên có số lẻ là: P(B) = 2/4 = 1/2. Khi đã lấy được một quả bóng lẻ (là 1 hoặc 3), chúng ta có 3 quả còn lại trong hộp và trong đó có 2 quả đánh số chẵn. Do đó, P(A | B) = 2/3."
    },
    {
      "question": "Một hộp kín đựng 20 tấm thẻ giống nhau được đánh số từ 1 đến 20. Một người rút ngẫu nhiên ra một tấm thẻ từ trong hộp. Người đó được thông báo rằng thẻ rút ra mang số chẵn. Tính xác suất để người đó rút được thẻ số 10.",
      "answers": [
        "0,1",
        "0,4",
        "0,3",
        "0,2"
      ],
      "explain": "Theo đề bài, hộp có 20 tấm thẻ được đánh số từ 1 đến 20 nên có 10 tấm thẻ mang số chẵn trong hộp. Biết rằng thẻ rút ra là số chẵn, xác suất để người đó rút ra được thẻ số 10 là 1/10 = 0,1."
    },
    {
      "question": "Một công ty xây dựng đấu thầu hai dự án độc lập. Khả năng thắng thầu của các dự án 1 là 0,6 và dự án 2 là 0,7. Tính xác suất để công ty thắng thầu đúng 1 dự án.",
      "answers": [
        "0,46",
        "0,28",
        "0,7",
        "0,18"
      ],
      "explain": "Gọi A là biến cố: “Thắng thầu dự án 1”, Gọi B là biến cố: “Thắng thầu dự án 2”. Theo đề bài, P(A) = 0,6 nên P(Ā) = 0,4; P(B) = 0,7 nên P(B̄) = 0,3 với hai biến cố A, B độc lập. Gọi C là biến cố “thắng thầu đúng 1 dự án”. P(C) = P(A).P(B̄) + P(Ā).P(B) = 0,6.0,3 + 0,4.0,7 = 0,46. III. Vận dụng"
    },
    {
      "question": "Lớp 12A có 30 học sinh, trong đó có 17 bạn nữ còn lại là nam. Có 3 bạn tên Hiền, trong đó có 1 bạn nữ bà 2 bạn nam. Thầy giáo gọi ngẫu nhiên một bạn lên bảng, khi đó: a) Xác suất để có tên hiền là 1/10. b) Xác suất để có tên Hiền, biết bạn đó là nữ là 3/17. c) Xác suất để có tên Hiền, biết bạn đó là nam là 2/13. d) Nếu thầy giáo gọi 1 bạn có tên Hiền lên bảng thì xác suất để bạn đó là nam là 3/17. Số mệnh đề đúng trong các mệnh đề trên là",
      "answers": [
        "2",
        "1",
        "3",
        "0"
      ],
      "explain": "Gọi A là biến cố: “Học sinh được gọi lên bảng tên là Hiền” Gọi B là biến cố: “Học sinh được chọn mang giới tính nữ”. a) Xác suất để học sinh được gọi tên là Hiền là: P(A) = 3/30 = 1/10. Vậy ý a đúng. b) Xác suất để thầy giáo gọi bạn đó lên bảng tên Hiền và với điều kiện bạn đó là nữ là P(A | B). Ta có: P(B) = 17/30, P(AB) = 1/30 Do đó, P(A | B) = (P(A∩B))/(P(B)) = 1/30:17/30 = 1/17 Vậy ý b sai. c) Gọi C là biến cố “Học sinh được chọn mang giới tính nam”. Xác suất thầy giáo gọi bạn đó lên bảng có tên Hiền, với điều kiện bạn đó là nam là P(A | C). Ta có: P(C) = 13/30, P(A ∩ C) = 2/30. Do đó: P(A | C) = (P(A∩C))/(P(C)) = 2/30:13/30 = 2/13. Do đó, ý c đúng. d) Nếu thầy giáo gọi một bạn có tên Hiền lên bảng thì xác suất bạn đó là nam là P(C | A) = (P(A∩C))/(P(A)) = 2/30:3/30 = 2/3. Vậy ý d sai."
    },
    {
      "question": "Một bình đựng 50 viên bi kích thước, chất liệu như nhau, trong đó có 30 viên bi trắng và 20 viên bi xanh. Lấy ngẫu nhiên ra một viên bi (không trả lại), rồi lại lấy ngẫu nhiên ra một viên bi nữa. Tính xác suất để lấy được một viên bi trắng ở lần thứ nhất và một viên bi xanh ở lần thứ hai (kết quả làm tròn đến hàng phần trăm).",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 15: Phương trình đường thẳng trong không gian Trắc nghiệm Toán 12 Bài 16: Công thức tính góc trong không gian Trắc nghiệm Toán 12 Bài 17: Phương trình mặt cầu Trắc nghiệm tổng hợp Toán 12 Chương 5 Trắc nghiệm Toán 12 Bài 19: Công thức xác suất toàn phần và công thức Bayes Trắc nghiệm tổng hợp Toán 12 Chương 6 Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "24-1": [
    {
      "question": "Cho A, B là các biến cố của một phép thử T. Biết rằng 0 A. P(A) = P(B).P(A|B) + P(B̄).P(A|B̄). B. P(A) = P(B).P(A|B) + P(B̄).P(B|Ā). C. P(A) = P(B).P(A|B) + P(Ā).P(A|B̄). D. P(A) = P(B).P(A|B) + P(Ā).P(B|Ā).",
      "answers": [
        "A",
        "0",
        "1",
        "2"
      ],
      "explain": "Công thức tính xác suất toàn phần: P(A) = P(B).P(A|B) + P(B̄).P(A|B̄)."
    },
    {
      "question": "Cho A, B là các biến cố của một phép thử T. Biết rằng 0 A. P(A|B) = (P(A))/(P(B)). B. P(A|B) = (P(A).P(B|A))/(P(B)). C. P(A|B) = (P(B).P(B|A))/(P(A)). D. P(A|B) = (P(B))/(P(A)).",
      "answers": [
        "B",
        "0",
        "1",
        "2"
      ],
      "explain": "Theo công thức xác suất toàn phần, ta có: P(A) = P(B).P(A|B) + P(B̄).P(A|B̄). Do đó, công thức Bayes, còn có thể viết dưới dạng: P(A|B) = (P(A).P(B|A))/(P(B))."
    },
    {
      "question": "Cho A, B là các biến cố của một phép thử T. Biết rằng P(A)>0 và 0 A. P(B|A) = (P(A).P(A|B))/(P(B).P(A|B) + P(B̄).P(A|B̄)). B. P(B|A) = (P(B).P(A|B))/(P(A).P(B|A) + P(Ā).P(B|Ā)). C. P(B|A) = (P(B).P(A|B))/(P(B).P(A|B) + P(B̄).P(A|B̄)). D. P(B|A) = (P(A).P(A|B))/(P(A).P(B|A) + P(B̄).P(A|B̄)).",
      "answers": [
        "C",
        "0",
        "1",
        "2"
      ],
      "explain": "Cho A, B là các biến cố của một phép thử T. Biết rằng P(A)>0 và 0"
    },
    {
      "question": "Nếu hai biến cố A, B thỏa mãn P(A) = 0,3,P(B) = 0,6 và P(A|B) = 0,4 thì P(B|A) bằng A. 0,5 B. 0,6 C. 0,8 D. 0,2.",
      "answers": [
        "C",
        "0",
        "1",
        "2"
      ],
      "explain": "Ta có: P(B|A) = (P(B).P(A|B))/(P(A)) = (0,6.0,4)/(0,3) = 0,8."
    },
    {
      "question": "Cho hai biến cố A, B với P(B) = 0,6;P(A|B) = 0,7 và P(A|B̄) = 0,4. Khi đó, P(A) bằng A. 0,7 B. 0,4 C. 0,58. D. 0,52.",
      "answers": [
        "C",
        "0",
        "1",
        "2"
      ],
      "explain": "Ta có: P(B̄) = 1-P(B) = 1-0,6 = 0,4. Theo công thức xác suất toàn phần, ta có: P(A) = P(B).P(A|B) + P(B̄).P(A|B̄)= 0,6.0,7 + 0,4.0,4 = 0,58. II. Thông hiểu"
    }
  ],
  "24-2": [
    {
      "question": "Cho hai biến cố A, B với P(B) = 0,8;P(A|B) = 0,7 và P(A|B̄) = 0,45. Tính P(A) A. 0,25 B. 0,65 C. 0,55 D. 0,5.",
      "answers": [
        "B",
        "0",
        "1",
        "2"
      ],
      "explain": "Ta có: P(B̄) = 1-P(B) = 1-0,8 = 0,2. Theo công thức xác suất toàn phần, ta có: P(A) = P(B).P(A|B) + P(B̄).P(A|B̄)= 0,8.0,7 + 0,2.0,45 = 0,65."
    },
    {
      "question": "Cho hai biến cố A, B với P(B) = 0,3;P(A) = 0,4 và P(A|B) = 0,25. Khi đó, P(B|A) bằng A. 0,1875. B. 0,48 C. 0,333. D. 0,95.",
      "answers": [
        "A",
        "0",
        "1",
        "2"
      ],
      "explain": "Theo công thức Bayes, ta có: P(B|A) = (P(B).P(A|B))/(P(A)) = (0,3.0,25)/(0,4) = 0,1875."
    },
    {
      "question": "Một trường liên cấp có 3 khối gồm khối tiểu học, khối THCS và khối THPT. Tỉ lệ học sinh mỗi khối như sau: Khối tiểu học chiếm 25%, khối THCS chiếm 45%, khối THPT chiếm 30%. Xác suất học sinh tham gia ngoại khóa ở các khối tương ứng 30% khối tiểu học, 50% khối THCS, 40% khối THPT. Chọn ngẫu nhiên một học sinh trong trường. tính xác suất để học sinh được chọn tham gia hoạt động ngoại khóa. A. 0,42. B. 0,24. C. 0,3 D. 0,25.",
      "answers": [
        "A",
        "0",
        "1",
        "2"
      ],
      "explain": "Gọi A là biến cố: “Học sinh tham gia là học sinh khối tiểu học”, B là biến cố: “Học sinh tham gia là học sinh khối THCS”, C là biến cố: “Học sinh tham gia là học sinh khối THPT”, D là biến cố: “Học sinh tham gia hoạt động ngoại khóa”. Theo đề, ta có: P(A) = 0,25; P(B) = 0,45; P(C) = 0,3; P(D | A) = 0,3; P(D | B) = 0,5; P(D | C) = 0,4. Áp dụng công thức tính xác suất toàn phần, có: Xác suất học sinh tham gia ngoại khóa của trường đó là: P(D) = P(A).P(D | A) + P(B).P(D | B) + P(C).P(D | C) = 0,25.0,3 + 0,45.0,5 + 0,3.0,4 = 0,42."
    },
    {
      "question": "Một công ty du lịch bố trí chỗ cho đoàn khách tại ba khách sạn A, B, C theo tỉ lệ 20%, 50%, 30%. Tỉ lệ hỏng điều hòa ở khách sạn lần lượt là 5%, 4% và 8%. Tính xác suất để một khách nghỉ ở phòng điều hòa bị hỏng. A. (2)/(500). B. (27)/(500). C. (7)/(500). D. (23)/(500).",
      "answers": [
        "B",
        "0",
        "1",
        "2"
      ],
      "explain": "Theo đề bài, ta có: Tỉ lệ khách ở khách sạn A là: P(A) = 0,2. Tỉ lệ khách ở khách sạn B là: P(B) = 0,5. Tỉ lệ khách ở khách sạn C là: P(C) = 0,3. Gọi H là biến cố: “Phòng có điều hòa bị hỏng ở khách sạn”. Xác suất điều hòa bị hỏng ở khách sạn A là: P(H | A) = 0,05. Xác suất điều hòa bị hỏng ở khách sạn B là: P(H | B) = 0,04. Xác suất điều hòa bị hỏng ở khách sạn C là: P(H | C) = 0,08. Áp dụng công thức xác suất toàn phần, xác suất để một khách nghỉ ở phòng điều hòa bị hỏng là: P(H) = P(H | A).P(A) + P(H | B).P(B) + P(H | C).P(C) = 0,05.0,2 + 0,04.0,5 + 0,08.0,3 = 0,054 = (27)/(500). III. Vận dụng"
    },
    {
      "question": "Một chiếc hộp có 80 viên bi, trong đó 50 viên màu đỏ, 30 viên màu vàng ; các viên có kích thước và khối lượng như nhau. Sau khi kiểm tra, người ta thấy có 60% số viên bi màu đỏ đánh số và 50% viên bi màu vàng đánh số, những viên bi còn lại không đánh số. Khi đó: a) Số viên bi màu đỏ có đánh số là 30. b) Số viên bi màu vàng không đánh số là 15. c) Lấy ra ngẫu nhiên một viên vi trong hộp. Xác suất để viên bi được lấy ra có đánh số là 3/5. d) Lấy ra ngẫu nhiên một viên bi trong hộp. Xác suất để viên bi được lấy ra không có đánh số là 7/16. Số mệnh đề đúng trong các mệnh đề trên là: A. 1. B. 2. C. 3 D. 4.",
      "answers": [
        "C",
        "0",
        "1",
        "2"
      ],
      "explain": "a) Theo đề, ta có số viên bi màu đỏ có đánh số là 60%.50 = 30. Vậy ý a đúng. b) Số viên bi màu vàng không đánh số là 30.(1 – 50%) = 15. Vậy ý b đúng. c) Gọi A là biến cố: “Viên bi được lấy ra có đánh số”, B là biến cố: “Viên bi được lấy ra có màu đỏ”, B̄ là biến cố: “Viên bi được lấy ra có màu vàng”. Lúc này ta tính P(A) theo công thức: P(A) = P(B).P(A | B) + P(B̄).P(A |B̄). Theo đề bài, ta có: P(B) = 50/80 = 5/8; P(B̄) = 30/80 = 3/8; P(A | B) = 60% = 3/5; P(A |B̄) = 100% − 50% = 50% = 1/2. Vậy P(A) = P(B).P(A | B) + P(B̄).P(A |B̄) = 5/8.3/5 + 3/8.1/2 = 9/16. Vậy ý c sai. d) Có A là biến cố “Viên bi được lấy ra có đánh số” Suy ra Ā là biến cố “Viên bi được lấy ra không có đánh số”. Ta có: P(Ā) = 1 – P(A) = 1 – 9/16 = 7/16. Vậy ý d đúng. Vậy có 3 ý đúng."
    },
    {
      "question": "Trường THPT A có 20% học sinh tham gia câu lạc bộ âm nhạc, trong số học sinh đó thì có 75% học sinh biết chơi đàng guitar. Ngoài ra, có 10% số học sinh không tham gia câu lạc bộ âm nhạc cũng biết chơi đàn guitar. Chọn ngẫu nhiên 1 học sinh của trường. Giả sử học sinh đó biết chơi đàn guitar. Xác suất để chọn được học sinh thuộc câu lạc bộ âm nhạc là bao nhiêu (làm tròn kết quả đến hàng phần trăm)?",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 15: Phương trình đường thẳng trong không gian Trắc nghiệm Toán 12 Bài 16: Công thức tính góc trong không gian Trắc nghiệm Toán 12 Bài 17: Phương trình mặt cầu Trắc nghiệm tổng hợp Toán 12 Chương 5 Trắc nghiệm Toán 12 Bài 18: Xác suất có điều kiện Trắc nghiệm tổng hợp Toán 12 Chương 6 Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "25-1": [
    {
      "question": "Một động cơ điện có hai van bảo hiểm cùng hoạt động. Xác suất hoạt động tốt của van I là 0,9, của van II là 0,72. Xác suất hoạt động tốt của van I, biết van II hoạt động tốt là 0,96. Giả sử van I hoạt động tốt, xác suất hoạt động tốt của van II là:",
      "answers": [
        "0,768",
        "0,675",
        "0,66",
        "0,78"
      ],
      "explain": "Gọi A là biến cố “Van I hoạt động tốt”; B là biến cố “Van II hoạt động tốt”. Ta có P B | A = P A B P A =P B. P A | B P A= (0,72.0,96)/(0,9) = 0,768. Cần tính P(B|A) = (P(AB))/(P(A))= (P(B).P(A|B))/(P(A))= (0,72.0,96)/(0,9) = 0,768."
    },
    {
      "question": "Cho A và B là hai biến cố bất kì, với 0",
      "answers": [
        "P(A|B) = (P(AB))/(P(B))",
        "P(B|A) = (P(AB))/(P(B))",
        "P(A|B) = (P(B))/(P(AB))",
        "P(B|A) = (P(AB))/(P(B̄))"
      ],
      "explain": "P(A|B) = (P(AB))/(P(B))."
    },
    {
      "question": "Cho hai biến cố A, B thoả mãn P(A) = 0,4;P(B) = 0,3;P(A∣B) = 0,25. Khi đó, P(B∣A) bằng",
      "answers": [
        "0,1875",
        "0,333",
        "0,48",
        "0,95"
      ],
      "explain": "P(B|A) = (P(AB))/(P(A)) = (P(B).P(A|B))/(P(A))= (0,3.0,25)/(0,4) = 0,1875."
    },
    {
      "question": "Cho 2 biến cố A và B. Biết P(A|B) = 0,8;P(A|B̄) = 0,3; P(B) = 0,4. Giá trị P(A) bằng",
      "answers": [
        "0,5",
        "0,04",
        "0,1",
        "0,55"
      ],
      "explain": "P(A) = P(B).P(A|B) + P(B̄).P(A|B̄)= 0,4.0,8 + 0,6.0,3 = 0,5."
    },
    {
      "question": "Một mảnh đất chia thành hai khu vườn. Khu A có 150 cây ăn quả, khu B có 200 cây ăn quả. Trong đó, số cây Táo ở khu A và khu B lần lượt là 50 cây và 100 cây. Chọn ngẫu nhiên 1 cây trong mảnh đất. Xác suất cây được chọn là cây Táo, biết rằng cây đó ở khu B là",
      "answers": [
        "1/2",
        "1/4",
        "1/3",
        "2/3"
      ],
      "explain": "Gọi E là biến cố “Cây chọn được là cây Táo”, F là biến cố “Cậy chọn được ở khu B”. Ta có P(E|F) = (100)/(200) = 1/2."
    }
  ],
  "25-2": [
    {
      "question": "Để được chọn vào đội tuyển học sinh giỏi môn Toán cấp thành phố, mỗi thí sinh phải vượt qua hai vòng thi. Bạn Hà tham dự cuộc tuyển chọn này. Xác suất để Hà qua được vòng thứ nhất là 0,8. Nếu qua được vòng thứ nhất thì xác suất để Hà qua được vòng thứ hai là 0,7. Xác suất để bạn Hà được chọn vào đội tuyển này là",
      "answers": [
        "0,56",
        "0,06",
        "0,24",
        "0,875"
      ],
      "explain": "Gọi A là biến cố “Hà qua được vòng thứ nhất”; B là biến cố “Hà qua được vòng thứ hai”. AB là biến cố “Hà được chọn vào đội tuyển”. Ta có P(AB) = P(A).P(B|A)= 0,8.0,7 = 0,56."
    },
    {
      "question": "Giả sử tỉ lệ người dân của tỉnh X nghiện thuốc lá là 20%, tỉ lệ người bị bệnh phổi trong số người nghiện thuốc lá là 70%, trong số người không nghiện thuốc lá là 15%. Hỏi khi ta gặp ngẫu nhiên một người dân của tỉnh X thì khả năng mà người đó bị bệnh phổi là bao nhiêu %?",
      "answers": [
        "26%",
        "15%",
        "29%",
        "31%"
      ],
      "explain": "Gọi A là biến cố “Người đó nghiện thuốc lá”, Ā là biến cố “người không nghiện thuốc lá”; B là biến cố “người bị bệnh phổi”. Ta có P(A) = 0,2;P(B|A) = 0,7;P(Ā) = 0,8;P(B|Ā) = 0,15. Vậy P(B) = P(A).P(B|A) + P(Ā).P(B|Ā)= 0,2.0,7 + 0,8.0,15 = 0,26. Do đó tỉ lệ người mắc bệnh phổi của tỉnh X là 26%."
    },
    {
      "question": "Trong một đợt kiểm tra sức khoẻ, có một loại bệnh X mà tỉ lệ người mắc bệnh là 0,2% và một loại xét nghiệm Y mà ai mắc bệnh X khi xét nghiệm Y cũng có phản ứng dương tính. Tuy nhiên, có 6% những người không bị bệnh X lại có phản ứng dương tính với xét nghiệm Y. Chọn ngẫu nhiên 1 người trong đợt kiểm tra sức khoẻ đó. Giả sử người đó có phản ứng dương tính với xét nghiệm Y. Xác suất người đó bị mắc bệnh X là bao nhiêu (làm tròn kết quả đến hàng phần trăm)?",
      "answers": [
        "0,03",
        "0,3",
        "0,04",
        "0,4"
      ],
      "explain": "Xét các biến cố: A: \"Người được chọn mắc bệnh X\"; B: \"Người đượcó phản ứng dương tính với xét nghiệm Y\". Theo giả thiết ta có: P(A) = 0,002;P(Ā) = 1-0,002 = 0,998; P(B∣A) = 1;P(B∣Ā) = 0,06. Theo công thức Bayes, ta có: P(A∣B) = (P(A).P(B∣A))/(P(A).P(B∣A) + P(Ā).P(B∣Ā))= (0,002.1)/(0,002.1 + 0,998.0,06) ≈ 0,03."
    },
    {
      "question": "Trong một trường học, tỉ lệ học sinh nữ là 52%. Tỉ lệ học sinh nữ và tỉ lệ học sinh tham gia câu lạc bộ nghệ thuật lần lượt là 18% và 15%. Gặp ngẫu nhiên một học sinh của trường. Biết rằng học sinh có tham gia câu lạc bộ nghệ thuật. Tính xác suất học sinh đó là nam",
      "answers": [
        "10/23",
        "(207)/(1230)",
        "(207)/(1250)",
        "10/27"
      ],
      "explain": "Gọi B “ Học sinh đó tham gia câu lạc bộ nghệ thuật ” A là biến cố “Học sinh đó là nữ” P(A) = 52% = 0,52, P(Ā) = 1-0,52 = 0,48. P(B|A) = 18% = 0,18; P(B|Ā) = 15% = 0,15 Áp dụng công thức xác suất toàn phần P(B) = P(B|A).P(A) + P(B|Ā).P(Ā) = 0,18.0,52 + 0,15.0,48 = (207)/(1250) = 0,1656 Xác suất để học sinh đó là nam, biết rằng học sinh đó tham gia câu lạc bộ nghệ thuật, ta áp dụng công thức Bayes P(Ā|B) = (P(B|Ā).P(Ā))/(P(B))= (0,15.0,48)/(0,1656) = 10/23."
    },
    {
      "question": "Một xí nghiệp mỗi ngày sản xuất ra 2000 sản phẩm trong đó có 39 sản phẩm lỗi. Lần lượt lấy ra ngẫu nhiên hai sản phẩm không hoàn lại để kiểm tra. Tính xác suất của biến cố: Sản phẩm lấy ra lần thứ hai bị lỗi (làm tròn kết quả đến hàng phần trăm).",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 15: Phương trình đường thẳng trong không gian Trắc nghiệm Toán 12 Bài 16: Công thức tính góc trong không gian Trắc nghiệm Toán 12 Bài 17: Phương trình mặt cầu Trắc nghiệm tổng hợp Toán 12 Chương 5 Trắc nghiệm Toán 12 Bài 18: Xác suất có điều kiện Trắc nghiệm Toán 12 Bài 19: Công thức xác suất toàn phần và công thức Bayes Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ]
};
