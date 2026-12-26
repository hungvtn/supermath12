import { mountThemeSwitcher } from "../scripts/theme-manager.js";

mountThemeSwitcher('#link-theme-slot');

const RESOURCE_SECTIONS = [
    {
        id: "tailieu",
        heading: "🌟 Tuyển tập Tài liệu Trọng tâm từ Tailieuonthi.org",
        badge: "Tài liệu ôn thi THPT chọn lọc",
        items: [
            {
                title: "Tailieuonthi.org — Tổng hợp công thức giải nhanh và lý thuyết Toán 12 (Thầy Đỗ Văn Đức)",
                desc: "Hệ thống toàn bộ kiến thức trọng tâm ôn thi tốt nghiệp THPT và ĐGNL: Đơn điệu, cực trị, tiệm cận, Oxyz, nguyên hàm, tích phân, thống kê, xác suất Bayes.",
                tag: "Công thức giải nhanh",
                link: "https://tailieuonthi.org/"
            },
            {
                title: "Tailieuonthi.org — Sổ tay Toán học 12: Tổng hợp các công thức toán học cần nhớ",
                desc: "Sổ tay cô đọng giúp học sinh tra cứu tức thì mọi định lí, bảng đạo hàm, bảng nguyên hàm và công thức trắc nghiệm 3 năm THPT.",
                tag: "Sổ tay bỏ túi",
                link: "https://tailieuonthi.org/"
            },
            {
                title: "Tailieuonthi.org — Tổng hợp lý thuyết & Công thức Toán 12 chương trình mới (Mapstudy)",
                desc: "Bảng đạo hàm mở rộng, bảng biến thiên chuẩn và các bài toán thực tế tối ưu theo chương trình sách giáo khoa GDPT 2018 mới.",
                tag: "Chương trình mới",
                link: "https://tailieuonthi.org/"
            },
            {
                title: "Tailieuonthi.org — Tài liệu tóm tắt kiến thức Toán 3 năm (10, 11, 12) của DPAD",
                desc: "Tài liệu hệ thống hóa kiến thức xuyên suốt chuẩn bị cho kỳ thi tốt nghiệp THPT, lọc kỹ các câu hỏi vận dụng và vận dụng cao.",
                tag: "Tổng ôn 3 năm",
                link: "https://tailieuonthi.org/"
            },
            {
                title: "Tailieuonthi.org — Tuyển tập Đề thi thử Tốt nghiệp THPT cấu trúc 3 phần (Có giải chi tiết)",
                desc: "Bộ đề bám sát chuẩn cấu trúc mới của Bộ GD&ĐT (12 câu trắc nghiệm nhiều lựa chọn + 4 câu đúng/sai + 6 câu trả lời ngắn).",
                tag: "Đề thi thử THPT",
                link: "https://tailieuonthi.org/"
            }
        ]
    },
    {
        id: "analysis",
        heading: "📘 Chuyên đề Giải tích: Đạo hàm, Khảo sát hàm số, Nguyên hàm & Tích phân",
        badge: "Chương I & Chương IV",
        items: [
            {
                title: "Tailieuonthi.org — Chuyên đề Đạo hàm & Khảo sát sự biến thiên của hàm số",
                desc: "Phương pháp tìm tiệm cận đứng, ngang, xiên; bảng xét dấu và nhận dạng đồ thị hàm phân thức bậc nhất trên bậc nhất, bậc hai trên bậc nhất.",
                tag: "Khảo sát hàm số",
                link: "https://tailieuonthi.org/"
            },
            {
                title: "Tailieuonthi.org — Bảng công thức Nguyên hàm, Tích phân & Ứng dụng hình học",
                desc: "Trọn bộ bảng nguyên hàm mở rộng, công thức tính diện tích hình phẳng giới hạn bởi đồ thị và thể tích khối tròn xoay.",
                tag: "Nguyên hàm - Tích phân",
                link: "https://tailieuonthi.org/"
            },
            {
                title: "VietJack — Bài tập cuối Chương I: Ứng dụng đạo hàm khảo sát hàm số",
                desc: "Lời giải chi tiết từng bài tập cuối chương I trong SGK Kết nối tri thức Tập 1.",
                tag: "SGK KNTT",
                link: "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-1-toan-12-ket-noi-tri-thuc.jsp"
            },
            {
                title: "VietJack — Bài tập cuối Chương IV: Nguyên hàm, Tích phân & Ứng dụng hình học",
                desc: "Lời giải chi tiết hệ thống bài tập cuối chương IV trong SGK Kết nối tri thức Tập 2.",
                tag: "SGK KNTT",
                link: "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-4-toan-12-ket-noi-tri-thuc.jsp"
            },
            {
                title: "Loigiaihay — Giải bài tập cuối Chương IV (Trang 27–28 SGK KNTT Tập 2)",
                desc: "Hướng dẫn giải chi tiết bài tập cuối chương tích phân và ứng dụng thực tiễn.",
                tag: "SGK KNTT",
                link: "https://loigiaihay.com/giai-toan-12-bai-tap-cuoi-chuong-4-trang-27-28-ket-noi-tri-thuc-a143527.html"
            }
        ]
    },
    {
        id: "geo",
        heading: "📐 Chuyên đề Hình học không gian & Phương pháp tọa độ Oxyz",
        badge: "Chương II & Chương V",
        items: [
            {
                title: "Tailieuonthi.org — Cẩm nang Hình học không gian Oxyz Toán 12",
                desc: "Phương pháp lập phương trình mặt phẳng, phương trình đường thẳng tham số/chính tắc, vị trí tương đối và phương trình mặt cầu.",
                tag: "Hình học Oxyz",
                link: "https://tailieuonthi.org/"
            },
            {
                title: "Tailieuonthi.org — Chuyên đề Vectơ trong không gian & Hệ trục tọa độ Oxyz",
                desc: "Quy tắc 3 điểm, hình bình hành, hình hộp; tích có hướng, tích vô hướng và công thức tính góc, khoảng cách trong không gian 3D.",
                tag: "Vectơ không gian",
                link: "https://tailieuonthi.org/"
            },
            {
                title: "VietJack — Bài tập cuối Chương II: Vectơ và hệ trục tọa độ trong không gian",
                desc: "Lời giải chi tiết toàn bộ bài tập cuối chương II trong SGK Kết nối tri thức Tập 1.",
                tag: "SGK KNTT",
                link: "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-2-toan-12-ket-noi-tri-thuc.jsp"
            },
            {
                title: "VietJack — Bài tập cuối Chương V: Mặt phẳng, Đường thẳng, Góc & Mặt cầu Oxyz",
                desc: "Lời giải chi tiết toàn bộ bài tập cuối chương V trong SGK Kết nối tri thức Tập 2.",
                tag: "SGK KNTT",
                link: "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-5-toan-12-ket-noi-tri-thuc.jsp"
            },
            {
                title: "ToanMath — Chuyên đề Hình học tọa độ không gian Oxyz GDPT 2018",
                desc: "Tuyển tập bài tập trắc nghiệm và bài toán thực tế tọa độ Oxyz chuẩn cấu trúc mới.",
                tag: "ToanMath 12",
                link: "https://toanmath.com/toan-12"
            }
        ]
    },
    {
        id: "prob",
        heading: "📊 Chuyên đề Thống kê mẫu số liệu ghép nhóm & Xác suất Bayes",
        badge: "Chương III & Chương VI",
        items: [
            {
                title: "Tailieuonthi.org — Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm",
                desc: "Phương pháp nội suy khoảng biến thiên, tứ phân vị Q1, Q2, Q3, khoảng tứ phân vị, phương sai và độ lệch chuẩn mẫu ghép nhóm.",
                tag: "Thống kê 12",
                link: "https://tailieuonthi.org/"
            },
            {
                title: "Tailieuonthi.org — Chuyên đề Xác suất có điều kiện, Toàn phần & Công thức Bayes",
                desc: "Quy trình vẽ sơ đồ hình cây 2 giai đoạn, áp dụng công thức nhân xác suất và công thức Bayes giải các bài toán thực tiễn.",
                tag: "Xác suất Bayes",
                link: "https://tailieuonthi.org/"
            },
            {
                title: "VietJack — Bài tập cuối Chương III: Mẫu số liệu ghép nhóm KNTT",
                desc: "Lời giải chi tiết bài tập cuối chương III trong SGK Kết nối tri thức Tập 1.",
                tag: "SGK KNTT",
                link: "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-3-toan-12-ket-noi-tri-thuc.jsp"
            },
            {
                title: "VietJack — Bài tập cuối Chương VI: Xác suất có điều kiện, Toàn phần & Bayes",
                desc: "Lời giải chi tiết bài tập cuối chương VI trong SGK Kết nối tri thức Tập 2.",
                tag: "SGK KNTT",
                link: "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-6-toan-12-ket-noi-tri-thuc.jsp"
            },
            {
                title: "Loigiaihay — Giải bài tập cuối Chương VI (Trang 79–80 SGK KNTT Tập 2)",
                desc: "Giải bài tập SGK KNTT chương xác suất có điều kiện và sơ đồ cây.",
                tag: "SGK KNTT",
                link: "https://loigiaihay.com/giai-toan-12-bai-tap-tap-cuoi-chuong-6-trang-79-80-ket-noi-tri-thuc-a143530.html"
            }
        ]
    },
    {
        id: "exam",
        heading: "🎯 Đề thi Tốt nghiệp THPT & Trọn bộ SGK GDPT 2018",
        badge: "Cấu trúc mới 2025–2026",
        items: [
            {
                title: "ToanMath — Tuyển tập đề thi thử Tốt nghiệp THPT môn Toán chuẩn 3 phần",
                desc: "Kho đề thi thử các trường chuyên và sở GD&ĐT trên toàn quốc bám sát 12 câu TN + 4 câu Đ/S + 6 câu TLN.",
                tag: "Đề thi thử toàn quốc",
                link: "https://toanmath.com/de-thi-thu-tn-thpt-mon-toan"
            },
            {
                title: "VietJack — Trọn bộ Lý thuyết & Giải SGK Toán 12 Kết nối tri thức (19 bài + Ôn tập)",
                desc: "Đầy đủ các hoạt động, luyện tập và bài tập SGK cả năm học Toán 12.",
                tag: "Trọn bộ SGK KNTT",
                link: "https://vietjack.com/toan-12-kn/"
            },
            {
                title: "Loigiaihay — Giải bài tập SGK Toán 12 Kết nối tri thức Tập 1 & Tập 2",
                desc: "Cung cấp lời giải chi tiết và phương pháp giải nhanh cho học sinh 12.",
                tag: "Loigiaihay 12",
                link: "https://loigiaihay.com/toan-lop-12-ket-noi-tri-thuc-c1637.html"
            },
            {
                title: "VietJack — Tổng hợp đề kiểm tra giữa kỳ, cuối kỳ Toán 12 có đáp án",
                desc: "Bộ đề kiểm tra GK1, CK1, GK2, CK2 chuẩn ma trận mới của Bộ GD&ĐT.",
                tag: "Đề kiểm tra định kỳ",
                link: "https://vietjack.com/de-thi-toan-12/"
            }
        ]
    },
    // BEGIN_DRIVE_SECTION
    {
        "id": "drive-word",
        "heading": "📄 Kho đề thi Word (.docx) TN THPT Toán 12 (Google Drive)",
        "badge": "25 file Word + Thư mục",
        "items": [
            {
                "title": "📁 Thư mục Google Drive gốc — Toàn bộ đề thi TN THPT & TS10 (51 file Word)",
                "desc": "Thư mục tổng hợp toàn bộ đề Word (.docx) môn Toán 12, Hóa 12 và Toán 9 chia sẻ công khai.",
                "tag": "Google Drive gốc",
                "link": "https://drive.google.com/drive/folders/1NOUVrDnMbjkNtD0tNWC99fzOsVYxsm1C"
            },
            {
                "title": "📁 Thư mục Toán 12 — TN THPT (25 đề Word chuẩn 2025–2026)",
                "desc": "Trọn bộ 25 đề Word Toán 12 từ các Sở GD&ĐT và trường THPT chuyên/chất lượng cao.",
                "tag": "Toán 12 Folder",
                "link": "https://drive.google.com/drive/folders/1isDAzyWITGsQtRNRqQgCjnkShqwdlHE5"
            },
            {
                "title": "📄 Đề 1 (de-thi-thu-tn-thpt-2025-mon-toan-truong-thcsthpt-le-loi-binh-thua.docx)",
                "desc": "SỞ GD&ĐT BÌNH THUẬN | TRƯỜNG THCS&THPT LÊ LỢI | ĐỀ CHÍNH THỨC | (Đề thi có 05 trang) |...",
                "tag": "Đề số 81",
                "link": "https://docs.google.com/document/d/1d2Y-ACbVubn6odvuxKAY0Rdd5u7XyL8V/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 2 (de-kscl-toan-12-thi-tn-thpt-2025-truong-thpt-yen-dinh-1-thanh-hoa.docx)",
                "desc": "SỞ GD&ĐT THANH HÓA | TRƯỜNG THPT YÊN ĐỊNH 1 | (Đề thi gồm 04 trang) | ĐỀ KSCL THI TỐT N...",
                "tag": "Đề số 82",
                "link": "https://docs.google.com/document/d/1NTb8gomktPcwoVxQB0L_8dPi2VeP4Hf3/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 3 (de-khao-sat-lan-3-toan-12-nam-2024-2025-truong-thpt-tran-nguyen-h.docx)",
                "desc": "TRƯỜNG THPT TRẦN NGUYÊN HÃN | TỔ TOÁN | KIỂM TRA KHẢO SÁT CHẤT LƯỢNG LẦN III NĂM HỌC 20...",
                "tag": "Đề số 83",
                "link": "https://docs.google.com/document/d/1SihBHbLM3mwpGRF5s2tCOSOZL-LMK7Tm/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 4 (52-S-GI-O-D-C-O-T-O-H-NG-Y-NTR-NG-THPT-PH-D-C-Ma_de_1101.docx)",
                "desc": "SỞ GIÁO DỤC & ĐÀO TẠO HƯNG YÊNTRƯỜNG THPT PHỤ DỰC--------------------(Đề thi có ___ tra...",
                "tag": "Đề số 84",
                "link": "https://docs.google.com/document/d/12MfGuyOC2hpelOajpQ8_2ncs4BBDU8Wf/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 5 (de-khao-sat-truc-tuyen-toan-12-nam-2025-2026-so-gddt-quang-ninh.docx)",
                "desc": "SỞ GIÁO DỤC VÀ ĐÀO TẠO | TỈNH QUẢNG NINH | (Đề thi có 05 trang) | ĐỀ KHẢO SÁT CHẤT LƯỢN...",
                "tag": "Đề số 85",
                "link": "https://docs.google.com/document/d/13tijgnTtztdnvCvl8iNu5DSOCT7PbyRd/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 6 (de-thi-thu-tot-nghiep-thpt-2025-lan-2-mon-toan-so-gddt-bac-giang.docx)",
                "desc": "SỞ GIÁO DỤC VÀ ĐÀO TẠO | BẮC GIANG | (Đề thi có 04 trang) | ĐỀ THI THỬ TỐT NGHIỆP THPT...",
                "tag": "Đề số 86",
                "link": "https://docs.google.com/document/d/1R83Y0T8dqZ_Ep23qV-LyRJ0j7Y0gbHqy/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 7 (de-thi-thu-tot-nghiep-thpt-nam-2025-mon-toan-so-gddt-soc-trang.docx)",
                "desc": "SỞ GIÁO DỤC VÀ ĐÀO TẠO | TỈNH SÓC TRĂNG | ĐỀ CHÍNH THỨC | (Đề thi có 04 trang) | THI TH...",
                "tag": "Đề số 87",
                "link": "https://docs.google.com/document/d/1w5YOFUbU36X8xx5Wl1AMX8_kKEbdj1cc/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 8 (de-thi-thu-tot-nghiep-thpt-nam-2025-mon-toan-so-gddt-hue.docx)",
                "desc": "UBND THÀNH PHỐ HUẾ | SỞ GIÁO DỤC VÀ ĐÀO TẠO | ĐỀ CHÍNH THỨC | (Đề thi có 04 trang) | KỲ...",
                "tag": "Đề số 88",
                "link": "https://docs.google.com/document/d/14e4s5uwFdlL36iIi2IP-3dUfl2GRkq7h/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 9 (de-thi-thu-tot-nghiep-thpt-2026-mon-toan-truong-thpt-ngo-quyen-tp.docx)",
                "desc": "SỞ GD&ĐT THÀNH PHỐ HỒ CHÍ MINH TRƯỜNG THPT NGÔ QUYỀN ĐỀ CHÍNH THỨCĐề thi gồm 06 trangĐỀ...",
                "tag": "Đề số 89",
                "link": "https://docs.google.com/document/d/15S2MOA5-iAsTP9ttUIwds1bZa0ySwBMG/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 10 (de-thi-thu-tn-thpt-2026-mon-toan-lan-3-truong-thpt-tran-phu-quang.docx)",
                "desc": "SỞ GD & ĐT TỈNH QUẢNG NINH | TRƯỜNG THPT TRẦN PHÚ | ĐỀ THI THỬ TỐT NGHIỆP THPT (LẦN 3)...",
                "tag": "Đề số 90",
                "link": "https://docs.google.com/document/d/1ni7Qm5WsIbpMPtpb7zi-lreyr5z6qTZs/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 11 (de-on-thi-tot-nghiep-thpt-2026-mon-toan-truong-thpt-luong-the-vin.docx)",
                "desc": "SỞ GIÁO DỤC VÀ ĐÀO TẠO | THÀNH PHỐ HỒ CHÍ MINH | TRƯỜNG THPT LƯƠNG THẾ VINH | ÔN LUYỆN...",
                "tag": "Đề số 91",
                "link": "https://docs.google.com/document/d/1nzoPcbJDBuyGZObNRjMI8sPFFfBIhq5Q/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 12 (de-on-thi-tot-nghiep-thpt-2026-mon-toan-truong-thpt-nguyen-thi-di.docx)",
                "desc": "SỞ GIÁO DỤC VÀ ĐÀO TẠO TP HỒ CHÍ MINH | TRƯỜNG THPT NGUYỄN THỊ DIỆU | ĐỀ ÔN TẬP THI TỐT...",
                "tag": "Đề số 92",
                "link": "https://docs.google.com/document/d/1FCiI9iP1Exi75CbXuURlk9FlXjVE3Emx/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 13 (de-thi-thu-tn-thpt-2026-mon-toan-lan-1-truong-thpt-mo-duc-2-quang.docx)",
                "desc": "SỞ GD&ĐT QUẢNG NGÃITRƯỜNG THPT SỐ 2 MỘ ĐỨC--------------------(Đề thi có 4 trang) | ĐỀ...",
                "tag": "Đề số 93",
                "link": "https://docs.google.com/document/d/1SDmsuGyiqbz8U1-DH4vWowdfxunAVaBf/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 14 (de-thi-thu-tn-thpt-2026-lan-1-mon-toan-truong-thpt-cua-lo-nghe-an.docx)",
                "desc": "SỞ GD&ĐT NGHỆ AN | TRƯỜNG THPT CỬA LÒ | ĐỀ CHÍNH THỨC | (Đề thi có 4 trang) | ĐỀ THI TH...",
                "tag": "Đề số 94",
                "link": "https://docs.google.com/document/d/1XAmg05QG8ovGubB0fJkbW_oHM1PkSGy0/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 15 (de-khao-sat-toan-12-lan-5-nam-2025-2026-truong-thpt-yen-lac-phu-t.docx)",
                "desc": "SỞ GD-ĐT PHÚ THỌTRƯỜNG THPT YÊN LẠC-----------------------(Đề thi có 05 trang) | ĐỀ KHẢ...",
                "tag": "Đề số 95",
                "link": "https://docs.google.com/document/d/1juOsfFpwFJydEKqAsflxaEyJc7gRKJXG/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 16 (de-khao-sat-lan-1-toan-12-nam-2025-2026-truong-thpt-nguyen-gia-th.docx)",
                "desc": "SỞ GIÁO DỤC VÀ ĐÀO TẠO HÀ NỘI ĐỀ KHẢO SÁT LẦN I NĂM HỌC 2025-2026 | TRƯỜNG THPT NGUYỄN...",
                "tag": "Đề số 96",
                "link": "https://docs.google.com/document/d/1-xbMCTSy1dbBlxexwQA2ESkDtnvzi9bE/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 17 (de-khao-sat-lan-1-toan-12-nam-2025-2026-truong-thpt-nguyen-dang-d.docx)",
                "desc": "SỞ GD&ĐT BẮC NINH | TRƯỜNG THPT NGUYỄN ĐĂNG ĐẠO | Đề gồm 04 trang | ĐỀ KHẢO SÁT CHẤT LƯ...",
                "tag": "Đề số 97",
                "link": "https://docs.google.com/document/d/1MdvNMVf2BFB63sXKbj905r_838hPflWL/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 18 (de-thi-thu-tn-thpt-2025-mon-toan-lan-5-truong-thpt-quy-hop-2-nghe.docx)",
                "desc": "Trường THPT Quỳ Hợp 2 | Tổ Toán – Tin | Đề thi thử tốt nghiệp môn Toán lần 5 năm học 20...",
                "tag": "Đề số 98",
                "link": "https://docs.google.com/document/d/1cFMqLknRTKD0VWRAgIeHvcjZe7onANSz/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 19 (de-thi-thu-tot-nghiep-thpt-nam-2025-mon-toan-truong-thpt-kon-tum.docx)",
                "desc": "TRƯỜNG THPT KONTUM | ĐỀ CHÍNH THỨC | (Đề có 04 trang) | ĐỀ THI THỬ TỐT NGHIỆP THPT NĂM...",
                "tag": "Đề số 99",
                "link": "https://docs.google.com/document/d/1qfOxf89HQVsOiEaAXqo3PsVlHUkzjkzT/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 20 (de-thi-thu-tot-nghiep-thpt-2025-mon-toan-lien-truong-thpt-tien-gi.docx)",
                "desc": "SỞ GD VÀ ĐT TIỀN GIANG | Đề liên trường | ĐỀ CHÍNH THỨC | (Đề thi có 04 trang) | MÃ ĐỀ...",
                "tag": "Đề số 100",
                "link": "https://docs.google.com/document/d/1BkEiPI3y27mFq77njrTuraipfou_-CwI/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 21 (de-thi-thu-toan-tn-thpt-2025-lan-2-cum-truong-thpt-tp-chi-linh-ha.docx)",
                "desc": "SỞ GIÁO DỤC VÀ ĐÀO TẠO HẢI DƯƠNGCỤM TRƯỜNG THPT | THÀNH PHỐ CHÍ LINH(Đề thi có 04 trang...",
                "tag": "Đề số 101",
                "link": "https://docs.google.com/document/d/14yTUbYKRNfNwqPXGdEmkVXQaQ5pf2iEh/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 22 (de-thi-thu-tn-thpt-2025-lan-2-mon-toan-cum-cac-truong-thpt-tp-hai.docx)",
                "desc": "SỞ GD&ĐT HẢI DƯƠNG | CỤM CÁC TRƯỜNG THPT | THÀNH PHỐ HẢI DƯƠNG | ĐỀ CHÍNH THỨC | (Đề có...",
                "tag": "Đề số 102",
                "link": "https://docs.google.com/document/d/1rdJmPqwjoxB8oxK7uH23Bc4kR_yXL7dq/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 23 (de-khao-sat-toan-12-nam-2024-2025-truong-thpt-nguyen-dang-dao-bac.docx)",
                "desc": "SỞ GD&ĐT BẮC NINH | TRƯỜNG THPT NGUYỄN ĐĂNG ĐẠO | ĐỀ KHẢO SÁT CHẤT LƯỢNG KHỐI 12 | NĂM...",
                "tag": "Đề số 103",
                "link": "https://docs.google.com/document/d/1IgryTwRWluvrIvjP9iXob8wfeQzUzL4r/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 24 (49-S-GI-O-D-C-V-O-T-O-H-N-IC-M-TR-NG-THPT-S-1-Ma_de_1101.docx)",
                "desc": "SỞ GIÁO DỤC VÀ ĐÀO TẠO HÀ NỘICỤM TRƯỜNG THPT SỐ 1 | (Đề thi có:4 trang) | ĐỀ THI THỬ TN...",
                "tag": "Đề số 104",
                "link": "https://docs.google.com/document/d/1T65v4w7DrvXEpI7Qf3hF22QANo1AN-G3/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            },
            {
                "title": "📄 Đề 25 (53-S-GD-T-H-I-PH-NGC-M-13-TR-NG-THPT-Ma_de_1001.docx)",
                "desc": "SỞ GD&ĐT HẢI PHÒNGCỤM 13 TRƯỜNG THPT-------------------- | MÃ ĐỀ THI: 1001 | ĐỀ THI THỬ...",
                "tag": "Đề số 105",
                "link": "https://docs.google.com/document/d/1lMlHtu8GHQD_61E9rREIK_iFg8uB4DI5/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true"
            }
        ]
    }
    // END_DRIVE_SECTION
];

let activeCat = 'all';
let searchQuery = '';

function renderResources() {
    const container = document.querySelector('.mid-section');
    if (!container) return;

    const q = searchQuery.trim().toLowerCase();

    const filteredSections = RESOURCE_SECTIONS.map(sec => {
        if (activeCat !== 'all' && sec.id !== activeCat) return null;

        const matchedItems = sec.items.filter(item => {
            if (!q) return true;
            return item.title.toLowerCase().includes(q) ||
                   item.desc.toLowerCase().includes(q) ||
                   item.tag.toLowerCase().includes(q);
        });

        if (matchedItems.length === 0) return null;

        return { ...sec, items: matchedItems };
    }).filter(Boolean);

    if (filteredSections.length === 0) {
        container.innerHTML = `<div style="text-align:center;padding:40px;color:var(--text-secondary);background:var(--bg-surface);border-radius:var(--radius-lg);border:1px solid var(--border-color);">Không tìm thấy tài liệu phù hợp với "${searchQuery}". Vui lòng thử từ khóa khác.</div>`;
        return;
    }

    container.innerHTML = filteredSections.map(sec => `
        <section class="box-container">
            <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 24px;border-bottom:1px solid var(--border-color);background:var(--primary-soft);">
                <h2 style="font-size:1.15rem;font-weight:800;color:var(--primary);margin:0;padding:0;background:none;border:none;">${sec.heading}</h2>
                <span style="font-size:0.78rem;font-weight:800;color:var(--primary);background:var(--bg-surface);padding:4px 10px;border-radius:var(--radius-full);border:1px solid var(--border-color);">${sec.badge}</span>
            </div>
            <ul>
                ${sec.items.map(item => `
                    <li>
                        <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;">
                            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                <span style="font-size:0.75rem;font-weight:800;color:var(--accent);background:var(--accent-soft);padding:2px 8px;border-radius:4px;">${item.tag}</span>
                                <div class="link-content">${item.title}</div>
                            </div>
                            <div style="font-size:0.88rem;color:var(--text-secondary);line-height:1.45;">${item.desc}</div>
                        </div>
                        <a class="link-btn" href="${item.link}" target="_blank" rel="noopener noreferrer">Mở tài liệu ↗</a>
                    </li>
                `).join('')}
            </ul>
        </section>
    `).join('');
}

function bindLinkEvents() {
    const searchInput = document.getElementById('link-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderResources();
        });
    }

    document.querySelectorAll('.link-pill').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.link-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCat = btn.dataset.cat;
            renderResources();
        });
    });
}

renderResources();
bindLinkEvents();
