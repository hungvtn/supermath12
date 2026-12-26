// Lý thuyết trọng tâm & câu hỏi kiểm tra nhanh Toán 12 (SGK Kết nối tri thức & VietJack)
export const THEORY_UNITS = {
  "1": {
    "chapter": "Chương I • Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
    "code": "Bài 1",
    "title": "Tính đơn điệu và cực trị của hàm số",
    "summary": "Nắm vững mối liên hệ giữa dấu của đạo hàm bậc nhất y' với tính đồng biến, nghịch biến và điểm cực đại, cực tiểu của hàm số trên khoảng K.",
    "objectives": [
      "Phát biểu và vận dụng được định lí xét tính đồng biến, nghịch biến qua dấu của f'(x).",
      "Lập được bảng biến thiên để kết luận khoảng đơn điệu, điểm cực trị và giá trị cực trị.",
      "Nhận biết được tính đơn điệu, cực trị từ đồ thị hàm số f(x) hoặc đồ thị đạo hàm f'(x)."
    ],
    "sections": [
      {
        "heading": "Tính đồng biến, nghịch biến của hàm số",
        "blocks": [
          {
            "type": "callout",
            "variant": "definition",
            "label": "Định nghĩa (SGK KNTT)",
            "html": "\n                            Giả sử K là một khoảng, một đoạn hoặc một nửa khoảng và y = f(x) là hàm số xác định trên K.<br>\n                            • Hàm số y = f(x) được gọi là <span class=\"highlight\">đồng biến</span> trên K nếu với mọi x₁, x₂ ∈ K mà x₁ &lt; x₂ thì f(x₁) &lt; f(x₂).<br>\n                            • Hàm số y = f(x) được gọi là <span class=\"highlight\">nghịch biến</span> trên K nếu với mọi x₁, x₂ ∈ K mà x₁ &lt; x₂ thì f(x₁) &gt; f(x₂).\n                        "
          },
          {
            "type": "callout",
            "variant": "theorem",
            "label": "Định lí dấu đạo hàm",
            "html": "\n                            Cho hàm số y = f(x) có đạo hàm trên khoảng K:<br>\n                            • Nếu <span class=\"highlight\">f'(x) &gt; 0</span> với mọi x ∈ K thì hàm số f(x) <strong>đồng biến</strong> trên K.<br>\n                            • Nếu <span class=\"highlight\">f'(x) &lt; 0</span> với mọi x ∈ K thì hàm số f(x) <strong>nghịch biến</strong> trên K.<br>\n                            <strong>Chú ý mở rộng:</strong> Nếu f'(x) ≥ 0 (hoặc f'(x) ≤ 0) trên K và f'(x) = 0 chỉ tại một số hữu hạn điểm thì hàm số vẫn đồng biến (hoặc nghịch biến) trên K.\n                        "
          },
          {
            "type": "prose",
            "html": "\n                            <strong>Quy trình 4 bước xét tính đơn điệu của hàm số y = f(x):</strong>\n                            <ol>\n                                <li><strong>Bước 1:</strong> Tìm tập xác định D của hàm số.</li>\n                                <li><strong>Bước 2:</strong> Tính đạo hàm f'(x). Tìm các điểm xᵢ ∈ D mà tại đó f'(xᵢ) = 0 hoặc f'(x) không xác định.</li>\n                                <li><strong>Bước 3:</strong> Sắp xếp các điểm xᵢ theo thứ tự tăng dần và lập <strong>bảng biến thiên</strong>.</li>\n                                <li><strong>Bước 4:</strong> Nêu kết luận về các khoảng đồng biến, nghịch biến của hàm số.</li>\n                            </ol>\n                        "
          }
        ]
      },
      {
        "heading": "Cực trị của hàm số",
        "blocks": [
          {
            "type": "callout",
            "variant": "definition",
            "label": "Khái niệm điểm cực đại, điểm cực tiểu",
            "html": "\n                            Cho hàm số y = f(x) xác định và liên tục trên khoảng (a; b) chứa điểm x₀:<br>\n                            • Nếu tồn tại h &gt; 0 sao cho f(x) &lt; f(x₀) với mọi x ∈ (x₀ − h; x₀ + h) \\ {x₀} thì x₀ là <strong>điểm cực đại</strong> (CĐ).<br>\n                            • Nếu tồn tại h &gt; 0 sao cho f(x) &gt; f(x₀) với mọi x ∈ (x₀ − h; x₀ + h) \\ {x₀} thì x₀ là <strong>điểm cực tiểu</strong> (CT).<br>\n                            <em>Phân biệt thuật ngữ:</em> x₀ là <strong>điểm cực trị của hàm số</strong>; y₀ = f(x₀) là <strong>giá trị cực trị</strong>; điểm M(x₀; y₀) là <strong>điểm cực trị của đồ thị hàm số</strong>.\n                        "
          },
          {
            "type": "callout",
            "variant": "theorem",
            "label": "Dấu hiệu nhận biết cực trị qua đổi dấu f'(x)",
            "html": "\n                            • Nếu f'(x) đổi dấu từ <span class=\"highlight\">+ sang −</span> khi qua x₀ thì x₀ là <strong>điểm cực đại</strong>.<br>\n                            • Nếu f'(x) đổi dấu từ <span class=\"highlight red\">− sang +</span> khi qua x₀ thì x₀ là <strong>điểm cực tiểu</strong>.<br>\n                            • Nếu f'(x) <strong>không đổi dấu</strong> khi qua x₀ thì x₀ không phải điểm cực trị.\n                        "
          },
          {
            "type": "table",
            "isBbt": true,
            "headers": [
              "x",
              "−∞",
              "x₁",
              "x₂",
              "+∞"
            ],
            "rows": []
          },
          {
            "type": "table",
            "isBbt": true,
            "headers": [
              "Bảng biến thiên mẫu (y = x³ − 3x)",
              "−∞",
              "(−∞; −1)",
              "−1",
              "(−1; 1)",
              "1",
              "(1; +∞)",
              "+∞"
            ],
            "rows": [
              [
                "y'",
                "",
                "+",
                "0",
                "−",
                "0",
                "+",
                ""
              ],
              [
                "y",
                "−∞",
                "<span class='bbt-arrow'>↗</span>",
                "<span class='bbt-extrema'>2 (CĐ)</span>",
                "<span class='bbt-arrow'>↘</span>",
                "<span class='bbt-extrema'>−2 (CT)</span>",
                "<span class='bbt-arrow'>↗</span>",
                "+∞"
              ]
            ]
          },
          {
            "type": "diagram",
            "kind": "cubic",
            "title": "Đồ thị hàm bậc ba & điểm cực đại, cực tiểu"
          }
        ]
      },
      {
        "heading": "Công thức giải nhanh hàm bậc ba & phân thức bậc nhất",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Hàm bậc ba y = ax³ + bx² + cx + d (a ≠ 0)",
                "expr": "Δ' = b² − 3ac",
                "note": "Có 2 cực trị khi Δ' > 0; luôn đơn điệu trên ℝ khi Δ' ≤ 0."
              },
              {
                "name": "Hàm bậc nhất / bậc nhất y = (ax + b)/(cx + d)",
                "expr": "y' = <span class=\"frac\"><span>ad − bc</span><span>(cx + d)²</span></span>",
                "note": "Không bao giờ có cực trị. Chỉ đồng biến hoặc nghịch biến trên từng khoảng xác định."
              },
              {
                "name": "Điều kiện đồng biến trên ℝ (bậc 3)",
                "expr": "a > 0 và b² − 3ac ≤ 0",
                "note": "Nghịch biến trên ℝ khi a < 0 và b² − 3ac ≤ 0."
              }
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 1",
        "question": "Tìm các khoảng đơn điệu và cực trị của hàm số y = −x³ + 3x² + 9x − 2.",
        "solution": "\n                    • Tập xác định: D = ℝ.<br>\n                    • Đạo hàm: y' = −3x² + 6x + 9 = −3(x² − 2x − 3).<br>\n                    • y' = 0 ⇔ x = −1 hoặc x = 3.<br>\n                    • Vì hệ số a = −3 &lt; 0 nên y' &gt; 0 trên (−1; 3) và y' &lt; 0 trên (−∞; −1) và (3; +∞).<br>\n                    • <strong>Kết luận:</strong> Hàm số đồng biến trên (−1; 3), nghịch biến trên (−∞; −1) và (3; +∞).<br>\n                    • Hàm số đạt cực tiểu tại x = −1, y_CT = −7; đạt cực đại tại x = 3, y_CĐ = 25.\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 1",
        "question": "Tìm các khoảng đơn điệu của hàm số y = <span class=\"frac\"><span>2x − 1</span><span>x + 1</span></span>.",
        "solution": "\n                    • Tập xác định: D = ℝ \\ {−1}.<br>\n                    • Đạo hàm: y' = <span class=\"frac\"><span>2·1 − (−1)·1</span><span>(x + 1)²</span></span> = <span class=\"frac\"><span>3</span><span>(x + 1)²</span></span> &gt; 0 với mọi x ≠ −1.<br>\n                    • <span class=\"highlight red\">Lưu ý:</span> Không được viết hàm số đồng biến trên ℝ \\ {−1} hay (−∞; −1) ∪ (−1; +∞).<br>\n                    • <strong>Kết luận:</strong> Hàm số đồng biến trên từng khoảng (−∞; −1) và (−1; +∞); không có cực trị.\n                "
      }
    ],
    "pitfalls": [
      "Tuyệt đối không dùng dấu hợp (∪) khi kết luận khoảng đơn điệu của hàm phân thức có tiệm cận đứng (phải nói đồng biến/nghịch biến trên <strong>từng khoảng</strong>).",
      "Phân biệt kỹ: <em>điểm cực trị của hàm số</em> (chỉ ghi giá trị x) với <em>điểm cực trị của đồ thị</em> (ghi tọa độ (x₀; y₀)) và <em>giá trị cực trị</em> (ghi y₀).",
      "Tại x₀ mà f'(x₀) = 0 nhưng f'(x) không đổi dấu (như y = x³ tại x = 0) thì x₀ KHÔNG phải điểm cực trị."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Tổng hợp công thức giải nhanh & Lý thuyết Hàm số 12",
        "note": "Chuyên đề Ứng dụng đạo hàm khảo sát hàm số GDPT 2018 (Thầy Đỗ Văn Đức)",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Lý thuyết & Giải SGK Toán 12 KNTT Bài 1",
        "note": "Tài liệu đầy đủ các hoạt động & bài tập SGK",
        "url": "https://vietjack.com/toan-12-kn/"
      },
      {
        "title": "Loigiaihay - Toán 12 Kết nối tri thức Tập 1",
        "note": "Tóm tắt công thức và lời giải chi tiết",
        "url": "https://loigiaihay.com/toan-lop-12-ket-noi-tri-thuc-c1637.html"
      },
      {
        "title": "ToanMath - Chuyên đề Tính đơn điệu & Cực trị Toán 12",
        "note": "Tuyển tập bài tập trắc nghiệm & đúng sai GDPT 2018",
        "url": "https://toanmath.com/toan-12"
      }
    ]
  },
  "2": {
    "chapter": "Chương I • Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
    "code": "Bài 2",
    "title": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
    "summary": "Xác định giá trị lớn nhất (GTLN) và giá trị nhỏ nhất (GTNN) của hàm số trên một đoạn [a; b] hoặc trên một khoảng thông qua bảng biến thiên.",
    "objectives": [
      "Hiểu đúng định nghĩa GTLN (max) và GTNN (min) của hàm số trên tập D.",
      "Thành thạo quy trình 3 bước tìm GTLN, GTNN trên đoạn [a; b] không cần lập bảng biến thiên.",
      "Biết dùng bảng biến thiên để tìm GTLN, GTNN trên khoảng (a; b) hoặc nửa khoảng."
    ],
    "sections": [
      {
        "heading": "Định nghĩa giá trị lớn nhất, giá trị nhỏ nhất",
        "blocks": [
          {
            "type": "callout",
            "variant": "definition",
            "label": "Định nghĩa",
            "html": "\n                            Cho hàm số y = f(x) xác định trên tập D:<br>\n                            • Số M gọi là <strong>giá trị lớn nhất</strong> của f(x) trên D (kí hiệu M = max<sub>D</sub> f(x)) nếu f(x) ≤ M với mọi x ∈ D và <strong>tồn tại x₀ ∈ D sao cho f(x₀) = M</strong>.<br>\n                            • Số m gọi là <strong>giá trị nhỏ nhất</strong> của f(x) trên D (kí hiệu m = min<sub>D</sub> f(x)) nếu f(x) ≥ m với mọi x ∈ D và <strong>tồn tại x₁ ∈ D sao cho f(x₁) = m</strong>.\n                        "
          }
        ]
      },
      {
        "heading": "Cách tìm GTLN, GTNN trên đoạn [a; b]",
        "blocks": [
          {
            "type": "callout",
            "variant": "theorem",
            "label": "Định lí Weierstrass & Quy trình 3 bước",
            "html": "\n                            Mọi hàm số <strong>liên tục trên đoạn [a; b]</strong> đều có GTLN và GTNN trên đoạn đó.<br>\n                            <strong>Quy trình tìm max, min trên [a; b]:</strong>\n                            <ol>\n                                <li>Tìm các điểm x₁, x₂, ... thuộc khoảng <strong>(a; b)</strong> mà tại đó f'(x) = 0 hoặc f'(x) không xác định (loại các điểm nằm ngoài (a; b)).</li>\n                                <li>Tính các giá trị f(a), f(b), f(x₁), f(x₂), ...</li>\n                                <li>Số lớn nhất trong các giá trị trên là <strong>M = max<sub>[a; b]</sub> f(x)</strong>, số nhỏ nhất là <strong>m = min<sub>[a; b]</sub> f(x)</strong>.</li>\n                            </ol>\n                        "
          },
          {
            "type": "formulas",
            "items": [
              {
                "name": "Hàm bậc nhất / bậc nhất trên [a; b]",
                "expr": "max, min đạt tại hai đầu mút f(a), f(b)",
                "note": "Điều kiện: mẫu không có nghiệm thuộc [a; b]. Hàm luôn đơn điệu trên đoạn nên chỉ cần so sánh f(a) và f(b)."
              },
              {
                "name": "Bất đẳng thức Cauchy (AM–GM) hỗ trợ nhanh",
                "expr": "x + k/x ≥ 2√k (với x > 0, k > 0)",
                "note": "Dấu '=' xảy ra khi x = √k."
              }
            ]
          }
        ]
      },
      {
        "heading": "Tìm GTLN, GTNN trên khoảng (a; b) hoặc nửa khoảng",
        "blocks": [
          {
            "type": "prose",
            "html": "\n                            Khi tập D là khoảng mở (a; b), (−∞; +∞) hoặc nửa khoảng [a; b):\n                            <ul>\n                                <li><strong>Bắt buộc</strong> phải lập <strong>bảng biến thiên</strong> trên tập D (tính cả các giới hạn tại đầu mút nếu cần).</li>\n                                <li>Trên khoảng mở, hàm số có thể <strong>không tồn tại</strong> GTLN hoặc GTNN (ví dụ giá trị tiến tới +∞ hoặc chỉ tiến tới đầu mút mở mà không đạt được).</li>\n                            </ul>\n                        "
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 2",
        "question": "Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số f(x) = x³ − 3x² − 9x + 35 trên đoạn [−4; 4].",
        "solution": "\n                    • Hàm số liên tục trên [−4; 4].<br>\n                    • f'(x) = 3x² − 6x − 9 = 0 ⇔ x = −1 ∈ (−4; 4) hoặc x = 3 ∈ (−4; 4).<br>\n                    • Tính giá trị:<br>\n                    &nbsp;&nbsp;f(−4) = (−4)³ − 3(−4)² − 9(−4) + 35 = −41<br>\n                    &nbsp;&nbsp;f(−1) = −1 − 3 + 9 + 35 = 40<br>\n                    &nbsp;&nbsp;f(3) = 27 − 27 − 27 + 35 = 8<br>\n                    &nbsp;&nbsp;f(4) = 64 − 48 − 36 + 35 = 15<br>\n                    • <strong>Kết luận:</strong> max<sub>[−4; 4]</sub> f(x) = 40 (tại x = −1); min<sub>[−4; 4]</sub> f(x) = −41 (tại x = −4).\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 2",
        "question": "Tìm giá trị nhỏ nhất của hàm số y = x + <span class=\"frac\"><span>4</span><span>x</span></span> trên khoảng (0; +∞).",
        "solution": "\n                    • Đạo hàm: y' = 1 − <span class=\"frac\"><span>4</span><span>x²</span></span> = 0 ⇔ x = 2 (vì x &gt; 0).<br>\n                    • Trên (0; 2), y' &lt; 0; trên (2; +∞), y' &gt; 0.<br>\n                    • Hàm số đạt cực tiểu duy nhất tại x = 2 nên min<sub>(0; +∞)</sub> y = y(2) = 2 + <span class=\"frac\"><span>4</span><span>2</span></span> = 4.\n                "
      }
    ],
    "pitfalls": [
      "Quên kiểm tra điều kiện nghiệm f'(x) = 0 có nằm trong đoạn [a; b] hay không (nếu nằm ngoài phải loại ngay).",
      "Nhầm lẫn giữa <strong>giá trị cực đại</strong> và <strong>GTLN</strong>: GTLN phải xét cả hai đầu mút f(a), f(b) chứ không chỉ ở cực trị."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Tổng hợp công thức giải nhanh & Lý thuyết Hàm số 12",
        "note": "Chuyên đề Ứng dụng đạo hàm khảo sát hàm số GDPT 2018 (Thầy Đỗ Văn Đức)",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Toán 12 KNTT Bài 2: GTLN & GTNN",
        "note": "Hệ thống ví dụ & lời giải bài tập SGK",
        "url": "https://vietjack.com/toan-12-kn/"
      },
      {
        "title": "Loigiaihay - Giải Toán 12 KNTT",
        "note": "Tra cứu nhanh lời giải GTLN – GTNN",
        "url": "https://loigiaihay.com/toan-lop-12-ket-noi-tri-thuc-c1637.html"
      }
    ]
  },
  "3": {
    "chapter": "Chương I • Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
    "code": "Bài 3",
    "title": "Đường tiệm cận của đồ thị hàm số",
    "summary": "Xác định đường tiệm cận ngang, đường tiệm cận đứng và đường tiệm cận xiên (điểm mới trọng tâm của GDPT 2018) của đồ thị hàm số.",
    "objectives": [
      "Nắm vững định nghĩa giới hạn cho tiệm cận ngang, tiệm cận đứng và tiệm cận xiên.",
      "Thành thạo cách chia đa thức để tìm tiệm cận xiên của hàm hữu tỉ bậc 2 trên bậc 1.",
      "Đọc được các đường tiệm cận từ bảng biến thiên hoặc đồ thị."
    ],
    "sections": [
      {
        "heading": "Đường tiệm cận ngang (TCN) và Đường tiệm cận đứng (TCĐ)",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Tiệm cận ngang (y = y₀)",
                "expr": "lim<sub>x→+∞</sub> f(x) = y₀ hoặc lim<sub>x→−∞</sub> f(x) = y₀",
                "note": "Đồ thị có tối đa 2 đường TCN. Nếu bậc tử < bậc mẫu thì TCN là y = 0."
              },
              {
                "name": "Tiệm cận đứng (x = x₀)",
                "expr": "lim<sub>x→x₀⁺</sub> f(x) = ±∞ hoặc lim<sub>x→x₀⁻</sub> f(x) = ±∞",
                "note": "x₀ thường là nghiệm của mẫu số nhưng KHÔNG là nghiệm (hoặc bậc nhỏ hơn) của tử số."
              }
            ]
          },
          {
            "type": "diagram",
            "kind": "asymptote",
            "title": "Đồ thị hàm phân thức với Tiệm cận đứng và Tiệm cận ngang"
          }
        ]
      },
      {
        "heading": "Đường tiệm cận xiên (TCX)",
        "blocks": [
          {
            "type": "callout",
            "variant": "definition",
            "label": "Định nghĩa tiệm cận xiên (SGK KNTT)",
            "html": "\n                            Đường thẳng <strong>y = ax + b (a ≠ 0)</strong> gọi là <strong>đường tiệm cận xiên</strong> của đồ thị hàm số y = f(x) nếu:<br>\n                            <p class=\"center-text highlight\">lim<sub>x→+∞</sub> [f(x) − (ax + b)] = 0 &nbsp; hoặc &nbsp; lim<sub>x→−∞</sub> [f(x) − (ax + b)] = 0</p>\n                        "
          },
          {
            "type": "formulas",
            "items": [
              {
                "name": "Công thức tổng quát tìm a, b",
                "expr": "a = lim<sub>x→±∞</sub> <span class=\"frac\"><span>f(x)</span><span>x</span></span> ; b = lim<sub>x→±∞</sub> [f(x) − ax]",
                "note": "Áp dụng cho mọi hàm số (kể cả hàm chứa căn)."
              },
              {
                "name": "Mẹo chia đa thức (Hàm bậc 2 / bậc 1)",
                "expr": "f(x) = ax + b + <span class=\"frac\"><span>r</span><span>cx + d</span></span>",
                "note": "Khi thực hiện phép chia đa thức tử cho mẫu, phần thương ax + b chính là phương trình tiệm cận xiên!"
              }
            ]
          },
          {
            "type": "diagram",
            "kind": "oblique-asymptote",
            "title": "Đồ thị hàm bậc 2 trên bậc 1 với Tiệm cận đứng & Tiệm cận xiên"
          }
        ]
      },
      {
        "heading": "Trường hợp đặc biệt: Hàm y = (ax + b)/(cx + d)",
        "blocks": [
          {
            "type": "callout",
            "variant": "tip",
            "label": "Công thức nhanh hàm nhất biến",
            "html": "\n                            Với hàm số y = <span class=\"frac\"><span>ax + b</span><span>cx + d</span></span> (c ≠ 0, ad − bc ≠ 0):<br>\n                            • Tiệm cận đứng: <strong>x = −d/c</strong><br>\n                            • Tiệm cận ngang: <strong>y = a/c</strong><br>\n                            • Giao điểm hai đường tiệm cận là <strong>tâm đối xứng I(−d/c; a/c)</strong>.\n                        "
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 3",
        "question": "Tìm các đường tiệm cận của đồ thị hàm số y = <span class=\"frac\"><span>x² − 2x + 3</span><span>x − 1</span></span>.",
        "solution": "\n                    • Tập xác định: D = ℝ \\ {1}.<br>\n                    • Chia đa thức: y = x − 1 + <span class=\"frac\"><span>2</span><span>x − 1</span></span>.<br>\n                    • Khi x → 1⁺, y → +∞ và khi x → 1⁻, y → −∞ ⇒ <strong>Tiệm cận đứng: x = 1</strong>.<br>\n                    • Ta có lim<sub>x→±∞</sub> [y − (x − 1)] = lim<sub>x→±∞</sub> <span class=\"frac\"><span>2</span><span>x − 1</span></span> = 0 ⇒ <strong>Tiệm cận xiên: y = x − 1</strong>.<br>\n                    • Vì lim<sub>x→±∞</sub> y = ±∞ nên đồ thị <strong>không có tiệm cận ngang</strong>.\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 3",
        "question": "Tìm tiệm cận đứng và tiệm cận ngang của đồ thị hàm số y = <span class=\"frac\"><span>2x + 1</span><span>x − 3</span></span>.",
        "solution": "\n                    • Tiệm cận đứng: nghiệm mẫu x − 3 = 0 ⇒ <strong>x = 3</strong> (thay vào tử 2·3 + 1 = 7 ≠ 0).<br>\n                    • Tiệm cận ngang: lim<sub>x→±∞</sub> <span class=\"frac\"><span>2x + 1</span><span>x − 3</span></span> = 2 ⇒ <strong>y = 2</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Nghiệm của mẫu số NHƯNG làm tử số bằng 0 có thể bị triệt tiêu (khử dạng 0/0) — phải tính giới hạn trái/phải mới kết luận được có phải tiệm cận đứng hay không.",
      "Đồ thị hàm phân thức có <strong>tiệm cận xiên</strong> thì không có tiệm cận ngang trên cùng phía vô cực đó."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Tổng hợp công thức giải nhanh & Lý thuyết Hàm số 12",
        "note": "Chuyên đề Ứng dụng đạo hàm khảo sát hàm số GDPT 2018 (Thầy Đỗ Văn Đức)",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Đường tiệm cận (Toán 12 KNTT)",
        "note": "Lý thuyết tiệm cận đứng, ngang, xiên chuẩn GDPT 2018",
        "url": "https://vietjack.com/toan-12-kn/"
      },
      {
        "title": "ToanMath - Tuyển tập bài tập Đường tiệm cận Toán 12",
        "note": "Đọc tiệm cận từ bảng biến thiên & đồ thị",
        "url": "https://toanmath.com/toan-12"
      }
    ]
  },
  "4": {
    "chapter": "Chương I • Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
    "code": "Bài 4",
    "title": "Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
    "summary": "Sơ đồ khảo sát đầy đủ 3 dạng hàm số trọng tâm thi THPT: Hàm bậc ba, hàm phân thức bậc 1/bậc 1 và hàm phân thức bậc 2/bậc 1.",
    "objectives": [
      "Thực hiện đúng 4 bước sơ đồ khảo sát hàm số chuẩn SGK Kết nối tri thức.",
      "Nhận dạng nhanh dấu các hệ số a, b, c, d dựa vào hình dáng đồ thị.",
      "Xác định tâm đối xứng và trục đối xứng (nếu có) của đồ thị hàm số."
    ],
    "sections": [
      {
        "heading": "Sơ đồ khảo sát chung",
        "blocks": [
          {
            "type": "prose",
            "html": "\n                            <ol>\n                                <li><strong>Tìm tập xác định</strong> của hàm số.</li>\n                                <li><strong>Xét sự biến thiên:</strong> Tính y', giải y' = 0; tính các giới hạn tại vô cực, tiệm cận (nếu có); lập bảng biến thiên; kết luận chiều biến thiên và cực trị.</li>\n                                <li><strong>Tìm điểm đặc biệt & đối xứng:</strong> Giao với Oy (x = 0), giao với Ox (y = 0 nếu dễ tìm), tâm đối xứng.</li>\n                                <li><strong>Vẽ đồ thị</strong> hàm số đi qua các điểm đặc biệt và bám sát các đường tiệm cận.</li>\n                            </ol>\n                        "
          }
        ]
      },
      {
        "heading": "Nhận dạng 3 dạng đồ thị trọng tâm Toán 12",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "1. Hàm bậc ba: y = ax³ + bx² + cx + d (a ≠ 0)",
                "expr": "Nhánh cuối đi lên ⇔ a > 0",
                "note": "Giao Oy tại (0; d). Tâm đối xứng có hoành độ x_I = −b/(3a) (nghiệm của y'' = 0)."
              },
              {
                "name": "2. Hàm bậc 1/bậc 1: y = (ax + b)/(cx + d)",
                "expr": "TCĐ: x = −d/c ; TCN: y = a/c",
                "note": "Tâm đối xứng I(−d/c; a/c). Luôn đồng biến (ad−bc > 0) hoặc nghịch biến (ad−bc < 0)."
              },
              {
                "name": "3. Hàm bậc 2/bậc 1: y = (ax² + bx + c)/(px + q)",
                "expr": "TCĐ: x = −q/p ; TCX: y = mx + n",
                "note": "Giao điểm của TCĐ và TCX chính là tâm đối xứng của đồ thị."
              }
            ]
          },
          {
            "type": "callout",
            "variant": "tip",
            "label": "Mẹo đọc nhanh dấu hệ số của hàm bậc ba y = ax³ + bx² + cx + d",
            "html": "\n                            • <strong>Dấu a:</strong> Nhìn nhánh bên phải ngoài cùng - đi lên là a &gt; 0, đi xuống là a &lt; 0.<br>\n                            • <strong>Dấu d:</strong> Nhìn giao điểm đồ thị với trục tung Oy (x = 0 ⇒ y = d).<br>\n                            • <strong>Dấu b:</strong> Dựa vào hoành độ tâm đối xứng (điểm uốn) x_I = −b/(3a) = (x₁ + x₂)/2.<br>\n                            • <strong>Dấu c:</strong> Dựa vào tích hai hoành độ cực trị x₁·x₂ = c/(3a).\n                        "
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 4",
        "question": "Tìm tâm đối xứng của đồ thị hàm số y = x³ − 3x² + 2.",
        "solution": "\n                    • Tính đạo hàm cấp 1 và cấp 2: y' = 3x² − 6x; y'' = 6x − 6.<br>\n                    • y'' = 0 ⇔ x = 1. Khi x = 1 thì y(1) = 1 − 3 + 2 = 0.<br>\n                    • Vậy tâm đối xứng của đồ thị hàm bậc ba là <strong>I(1; 0)</strong>.\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 4",
        "question": "Xác định tâm đối xứng của đồ thị hàm số y = <span class=\"frac\"><span>x² − 2x + 2</span><span>x − 1</span></span>.",
        "solution": "\n                    • Ta viết lại: y = x − 1 + <span class=\"frac\"><span>1</span><span>x − 1</span></span>.<br>\n                    • Tiệm cận đứng: x = 1; Tiệm cận xiên: y = x − 1.<br>\n                    • Giao điểm hai đường tiệm cận tại x = 1 ⇒ y = 1 − 1 = 0.<br>\n                    • Vậy tâm đối xứng là <strong>I(1; 0)</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Trong đề thi mới, hàm phân thức bậc 2 trên bậc 1 rất hay hỏi tiệm cận xiên và tâm đối xứng — nhớ tâm đối xứng là giao của TCĐ và TCX (không phải trục Ox).",
      "Khi xét dấu b, c của hàm bậc ba, đừng quên xét dấu của a trước vì x₁ + x₂ = −2b/(3a) và x₁x₂ = c/(3a)."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Tổng hợp công thức giải nhanh & Lý thuyết Hàm số 12",
        "note": "Chuyên đề Ứng dụng đạo hàm khảo sát hàm số GDPT 2018 (Thầy Đỗ Văn Đức)",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Khảo sát và vẽ đồ thị hàm số (KNTT)",
        "note": "Đầy đủ đồ thị mẫu SGK Toán 12",
        "url": "https://vietjack.com/toan-12-kn/"
      },
      {
        "title": "ToanMath - Nhận dạng đồ thị hàm số GDPT 2018",
        "note": "Phân dạng nhận biết hệ số a, b, c, d",
        "url": "https://toanmath.com/toan-12"
      }
    ]
  },
  "5": {
    "chapter": "Chương I • Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
    "code": "Bài 5",
    "title": "Ứng dụng đạo hàm để giải quyết một số vấn đề thực tiễn",
    "summary": "Chuyển hóa bài toán thực tế (tối ưu diện tích, thể tích, chi phí, lợi nhuận, vận tốc – gia tốc) về mô hình hàm số và tìm GTLN/GTNN bằng đạo hàm.",
    "objectives": [
      "Thiết lập được hàm mục tiêu f(x) và xác định đúng miền điều kiện thực tế của biến x.",
      "Vận dụng quy tắc đạo hàm để giải quyết bài toán tối ưu hình học, kinh tế và vật lí.",
      "Nắm chắc mối quan hệ đạo hàm giữa quãng đường s(t), vận tốc v(t) và gia tốc a(t)."
    ],
    "sections": [
      {
        "heading": "Quy trình giải bài toán tối ưu thực tiễn",
        "blocks": [
          {
            "type": "prose",
            "html": "\n                            <ol>\n                                <li><strong>Đặt ẩn và tìm điều kiện:</strong> Chọn đại lượng thay đổi làm ẩn x (kèm đơn vị và khoảng giá trị hợp lí về mặt thực tế).</li>\n                                <li><strong>Lập hàm mục tiêu:</strong> Biểu diễn đại lượng cần tối đa/tối thiểu (diện tích, thể tích, chi phí, lợi nhuận...) theo một biến y = f(x).</li>\n                                <li><strong>Tìm GTLN hoặc GTNN:</strong> Tính f'(x), giải f'(x) = 0 và lập bảng biến thiên trên miền xác định của x.</li>\n                                <li><strong>Đối chiếu & kết luận:</strong> Kiểm tra giá trị tìm được có thỏa mãn điều kiện thực tế và trả lời đúng yêu cầu đề bài.</li>\n                            </ol>\n                        "
          }
        ]
      },
      {
        "heading": "Ứng dụng đạo hàm trong Vật lí & Kinh tế",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Chuyển động cơ học",
                "expr": "v(t) = s'(t) ; a(t) = v'(t) = s''(t)",
                "note": "Vận tốc là đạo hàm của quãng đường; gia tốc là đạo hàm của vận tốc theo thời gian t."
              },
              {
                "name": "Bài toán Lợi nhuận (Kinh tế)",
                "expr": "Lợi nhuận = Doanh thu − Chi phí",
                "note": "Nếu bán q sản phẩm với giá p(q) và chi phí C(q), hàm lợi nhuận P(q) = q·p(q) − C(q)."
              },
              {
                "name": "Chi phí trung bình",
                "expr": "C̄(x) = <span class=\"frac\"><span>C(x)</span><span>x</span></span>",
                "note": "Thường đạt cực tiểu tại x₀ sao cho C'(x₀) = C̄(x₀)."
              }
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 5",
        "question": "Từ một tấm tôn hình vuông cạnh 12 cm, cắt ở bốn góc bốn hình vuông cạnh x (cm) rồi gập lên thành hộp không nắp. Tìm x để thể tích hộp lớn nhất.",
        "solution": "\n                    • Điều kiện thực tế: 0 &lt; x &lt; 6.<br>\n                    • Đáy hộp là hình vuông cạnh 12 − 2x, chiều cao là x.<br>\n                    • Thể tích hộp: V(x) = x(12 − 2x)² = 4x(6 − x)² = 4(x³ − 12x² + 36x).<br>\n                    • Đạo hàm: V'(x) = 4(3x² − 24x + 36) = 12(x² − 8x + 12) = 0 ⇔ x = 2 (nhận) hoặc x = 6 (loại).<br>\n                    • Lập BBT trên (0; 6): V'(x) &gt; 0 trên (0; 2) và V'(x) &lt; 0 trên (2; 6).<br>\n                    • Vậy thể tích lớn nhất khi <strong>x = 2 cm</strong> (V<sub>max</sub> = 128 cm³).\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 5",
        "question": "Một vật chuyển động có phương trình s(t) = −t³ + 6t² + 9t (m). Tìm vận tốc lớn nhất của vật trong khoảng thời gian từ t = 0 đến t = 5 giây.",
        "solution": "\n                    • Vận tốc tức thời: v(t) = s'(t) = −3t² + 12t + 9.<br>\n                    • Xét hàm v(t) trên [0; 5]: v'(t) = −6t + 12 = 0 ⇔ t = 2 ∈ [0; 5].<br>\n                    • Vì hệ số a = −3 &lt; 0 nên v(t) đạt GTLN tại đỉnh parabol t = 2: v<sub>max</sub> = v(2) = −12 + 24 + 9 = <strong>21 m/s</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Quên đặt điều kiện thực tế cho ẩn x (ví dụ độ dài cạnh phải dương, không vượt quá nửa chiều dài tấm tôn).",
      "Bài toán hỏi <em>tìm vận tốc lớn nhất</em> thì phải đạo hàm thêm một lần nữa hàm v(t), tức giải v'(t) = 0 (không phải s'(t) = 0)."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Tổng hợp công thức giải nhanh & Lý thuyết Hàm số 12",
        "note": "Chuyên đề Ứng dụng đạo hàm khảo sát hàm số GDPT 2018 (Thầy Đỗ Văn Đức)",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 5: Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
        "note": "Tổng hợp các bài toán tối ưu SGK KNTT",
        "url": "https://vietjack.com/toan-12-kn/"
      },
      {
        "title": "ToanMath - Bài toán thực tế Ứng dụng đạo hàm",
        "note": "Các bài toán kinh tế, vật lý, hình học thi THPT",
        "url": "https://toanmath.com/toan-12"
      }
    ]
  },
  "6": {
    "chapter": "Chương I • Tổng kết & Hệ thống hóa kiến thức",
    "code": "Ôn tập Chương I",
    "title": "Tổng hợp toàn bộ Chương I - Ứng dụng đạo hàm",
    "summary": "Bảng tổng hợp công thức cốt lõi, quy trình giải nhanh và bài tập tổng hợp cuối Chương I chuẩn SGK Kết nối tri thức.",
    "objectives": [
      "Hệ thống hóa 5 chủ đề lớn: Đơn điệu, Cực trị, GTLN–GTNN, Tiệm cận và Khảo sát đồ thị.",
      "Nắm chắc các công thức giải nhanh thường dùng trong đề thi THPT."
    ],
    "sections": [
      {
        "heading": "Bảng tổng hợp công thức vàng Chương I",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Đơn điệu trên K",
                "expr": "f'(x) ≥ 0 (đồng biến) / f'(x) ≤ 0 (nghịch biến)",
                "note": "Dấu '=' chỉ xảy ra tại hữu hạn điểm."
              },
              {
                "name": "Cực trị",
                "expr": "f'(x₀) = 0 & f'(x) đổi dấu qua x₀",
                "note": "+ → − là CĐ; − → + là CT."
              },
              {
                "name": "Tiệm cận xiên",
                "expr": "y = ax + b (lim[f(x)−(ax+b)] = 0)",
                "note": "Với hàm (bậc 2)/(bậc 1): lấy thương phép chia."
              },
              {
                "name": "Tâm đối xứng bậc 3",
                "expr": "I(x_I; y_I) với y''(x_I) = 0",
                "note": "x_I = −b/(3a) là trung điểm 2 điểm cực trị."
              }
            ]
          },
          {
            "type": "table",
            "headers": [
              "Dạng hàm số",
              "Số cực trị có thể có",
              "Tiệm cận",
              "Tâm đối xứng"
            ],
            "rows": [
              [
                "y = ax³ + bx² + cx + d",
                "0 hoặc 2",
                "Không có",
                "Điểm uốn (−b/3a; y₀)"
              ],
              [
                "y = (ax + b)/(cx + d)",
                "0 (không bao giờ có)",
                "1 TCĐ + 1 TCN",
                "I(−d/c; a/c)"
              ],
              [
                "y = (ax² + bx + c)/(px + q)",
                "0 hoặc 2",
                "1 TCĐ + 1 TCX",
                "Giao điểm TCĐ & TCX"
              ]
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "Bài tập cuối chương I — SGK KNTT",
        "question": "Tìm tất cả các giá trị thực của tham số m để hàm số y = x³ − 3x² + mx + 1 đồng biến trên ℝ.",
        "solution": "\n                    • Tập xác định: D = ℝ. Đạo hàm: y' = 3x² − 6x + m.<br>\n                    • Hàm số đồng biến trên ℝ ⇔ y' ≥ 0 với mọi x ∈ ℝ.<br>\n                    • Vì hệ số a = 3 &gt; 0 nên điều kiện là Δ' ≤ 0 ⇔ (−3)² − 3·m ≤ 0 ⇔ 9 − 3m ≤ 0 ⇔ <strong>m ≥ 3</strong>.\n                "
      },
      {
        "source": "Bài tập cuối chương I — SGK KNTT",
        "question": "Cho hàm số y = <span class=\"frac\"><span>x + 1</span><span>x − 2</span></span>. Tìm GTLN và GTNN của hàm số trên đoạn [3; 5].",
        "solution": "\n                    • Đạo hàm: y' = <span class=\"frac\"><span>−3</span><span>(x − 2)²</span></span> &lt; 0 với mọi x ∈ [3; 5] ⇒ hàm số nghịch biến trên [3; 5].<br>\n                    • Do đó: max<sub>[3; 5]</sub> y = y(3) = <span class=\"frac\"><span>4</span><span>1</span></span> = 4; min<sub>[3; 5]</sub> y = y(5) = <span class=\"frac\"><span>6</span><span>3</span></span> = 2.\n                "
      }
    ],
    "pitfalls": [
      "Với bài toán tham số m để hàm nhất biến y = (ax + b)/(cx + d) đồng biến trên khoảng (α; β): ngoài ad − bc > 0 PHẢI kiểm tra điều kiện nghiệm mẫu x = −d/c ∉ (α; β)!"
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Tổng hợp công thức giải nhanh & Lý thuyết Hàm số 12",
        "note": "Chuyên đề Ứng dụng đạo hàm khảo sát hàm số GDPT 2018 (Thầy Đỗ Văn Đức)",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài tập cuối chương 1 Toán 12 KNTT",
        "note": "chi tiết toàn bộ bài tập cuối chương I",
        "url": "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-1-toan-12-ket-noi-tri-thuc.jsp"
      },
      {
        "title": "ToanMath - Tổng ôn Chương 1 Ứng dụng đạo hàm",
        "note": "Đề ôn tập theo cấu trúc 3 phần THPT mới",
        "url": "https://toanmath.com/toan-12"
      }
    ]
  },
  "7": {
    "chapter": "Chương II • Vectơ và hệ trục tọa độ trong không gian",
    "code": "Bài 6",
    "title": "Vectơ trong không gian",
    "summary": "Mở rộng các khái niệm, quy tắc cộng, trừ, nhân với một số và tích vô hướng của vectơ từ mặt phẳng lên không gian ba chiều.",
    "objectives": [
      "Nhận biết sự bằng nhau, cùng phương, cùng hướng của hai vectơ trong không gian.",
      "Vận dụng thành thạo quy tắc ba điểm, quy tắc hình bình hành và quy tắc hình hộp.",
      "Tính được góc giữa hai vectơ và tích vô hướng của hai vectơ trong không gian."
    ],
    "sections": [
      {
        "heading": "Các quy tắc phép toán vectơ trong không gian",
        "blocks": [
          {
            "type": "callout",
            "variant": "theorem",
            "label": "4 quy tắc cốt lõi",
            "html": "\n                            • <strong>Quy tắc ba điểm:</strong> Với mọi điểm A, B, C: <strong>AB⃗ + BC⃗ = AC⃗</strong>.<br>\n                            • <strong>Quy tắc hiệu:</strong> Với mọi điểm O, A, B: <strong>AB⃗ = OB⃗ − OA⃗</strong>.<br>\n                            • <strong>Quy tắc hình bình hành:</strong> ABCD là hình bình hành ⇔ <strong>AB⃗ + AD⃗ = AC⃗</strong>.<br>\n                            • <strong>Quy tắc hình hộp:</strong> Cho hình hộp ABCD.A'B'C'D', ta có:<br>\n                            <p class=\"center-text highlight\">AB⃗ + AD⃗ + AA'⃗ = AC'⃗</p>\n                        "
          },
          {
            "type": "callout",
            "variant": "tip",
            "label": "Tính chất trung điểm và trọng tâm",
            "html": "\n                            • Nếu I là trung điểm AB: IA⃗ + IB⃗ = 0⃗ và với mọi điểm M: MA⃗ + MB⃗ = 2MI⃗.<br>\n                            • Nếu G là trọng tâm ΔABC: GA⃗ + GB⃗ + GC⃗ = 0⃗ và MA⃗ + MB⃗ + MC⃗ = 3MG⃗.<br>\n                            • Nếu G là trọng tâm tứ diện ABCD: GA⃗ + GB⃗ + GC⃗ + GD⃗ = 0⃗ và MA⃗ + MB⃗ + MC⃗ + MD⃗ = 4MG⃗.\n                        "
          }
        ]
      },
      {
        "heading": "Tích vô hướng và góc giữa hai vectơ",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Định nghĩa tích vô hướng",
                "expr": "u⃗ · v⃗ = |u⃗| · |v⃗| · cos(u⃗, v⃗)",
                "note": "Góc giữa hai vectơ nằm trong đoạn [0°; 180°]."
              },
              {
                "name": "Điều kiện vuông góc",
                "expr": "u⃗ ⊥ v⃗ ⇔ u⃗ · v⃗ = 0",
                "note": "Rất hay dùng để chứng minh hai đường thẳng vuông góc trong không gian."
              },
              {
                "name": "Bình phương vô hướng",
                "expr": "(u⃗)² = |u⃗|²",
                "note": "Dùng để tính độ dài đoạn thẳng thông qua phân tích vectơ."
              }
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 6",
        "question": "Cho hình hộp ABCD.A'B'C'D'. Rút gọn tổng vectơ u⃗ = AB⃗ + AD⃗ + AA'⃗ + C'A⃗.",
        "solution": "\n                    • Theo quy tắc hình hộp: AB⃗ + AD⃗ + AA'⃗ = AC'⃗.<br>\n                    • Do đó u⃗ = AC'⃗ + C'A⃗ = AA⃗ = <strong>0⃗</strong>.\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 6",
        "question": "Cho tứ diện đều ABCD cạnh a. Tính tích vô hướng AB⃗ · AC⃗ và góc giữa hai vectơ AB⃗, CD⃗.",
        "solution": "\n                    • Tam giác ABC đều cạnh a nên (AB⃗, AC⃗) = 60° ⇒ AB⃗ · AC⃗ = a·a·cos 60° = <strong><span class=\"frac\"><span>a²</span><span>2</span></span></strong>.<br>\n                    • Xét AB⃗ · CD⃗ = AB⃗ · (AD⃗ − AC⃗) = AB⃗ · AD⃗ − AB⃗ · AC⃗ = <span class=\"frac\"><span>a²</span><span>2</span></span> − <span class=\"frac\"><span>a²</span><span>2</span></span> = 0.<br>\n                    • Suy ra AB⃗ ⊥ CD⃗, nên góc giữa hai vectơ là <strong>90°</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Nhầm hướng khi tính góc giữa hai vectơ: góc (AB⃗, BC⃗) không phải góc B trong tam giác ABC mà là góc bù (180° − B), vì hai vectơ chưa chung điểm đầu!"
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Sổ tay Toán học 12: Vectơ & Tọa độ không gian",
        "note": "Công thức tọa độ điểm, vectơ, tích vô hướng trong không gian 3 chiều",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 6: Vectơ trong không gian (KNTT)",
        "note": "Lý thuyết & giải bài tập SGK Toán 12",
        "url": "https://vietjack.com/toan-12-kn/"
      },
      {
        "title": "ToanMath - Chuyên đề Vectơ không gian Oxyz",
        "note": "Tài liệu tổng hợp Chương II GDPT 2018",
        "url": "https://toanmath.com/toan-12"
      }
    ]
  },
  "8": {
    "chapter": "Chương II • Vectơ và hệ trục tọa độ trong không gian",
    "code": "Bài 7",
    "title": "Hệ trục tọa độ trong không gian",
    "summary": "Xác định tọa độ của điểm và tọa độ của vectơ trong hệ trục Descartes vuông góc Oxyz, cùng hình chiếu lên các trục và mặt phẳng tọa độ.",
    "objectives": [
      "Hiểu khái niệm hệ trục Oxyz với bộ ba vectơ đơn vị đôi một vuông góc i⃗, j⃗, k⃗.",
      "Tìm được tọa độ của điểm M và tọa độ vectơ AB⃗ khi biết A, B.",
      "Tìm nhanh hình chiếu vuông góc và điểm đối xứng qua các trục, mặt phẳng tọa độ."
    ],
    "sections": [
      {
        "heading": "Hệ tọa độ Oxyz và tọa độ điểm, vectơ",
        "blocks": [
          {
            "type": "callout",
            "variant": "definition",
            "label": "Định nghĩa tọa độ trong Oxyz",
            "html": "\n                            Hệ trục Oxyz gồm 3 trục Ox, Oy, Oz đôi một vuông góc tại O với 3 vectơ đơn vị i⃗, j⃗, k⃗:<br>\n                            • i⃗ = (1; 0; 0), j⃗ = (0; 1; 0), k⃗ = (0; 0; 1); i⃗² = j⃗² = k⃗² = 1 và i⃗·j⃗ = j⃗·k⃗ = k⃗·i⃗ = 0.<br>\n                            • <strong>M(x; y; z)</strong> ⇔ <strong>OM⃗ = x·i⃗ + y·j⃗ + z·k⃗</strong>.<br>\n                            • <strong>u⃗ = (a; b; c)</strong> ⇔ <strong>u⃗ = a·i⃗ + b·j⃗ + c·k⃗</strong>.\n                        "
          },
          {
            "type": "diagram",
            "kind": "oxyz-vector",
            "title": "Hệ trục tọa độ Oxyz và hình chiếu điểm M lên (Oxy)"
          }
        ]
      },
      {
        "heading": "Tọa độ vectơ AB⃗, hình chiếu và điểm đối xứng",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Tọa độ vectơ AB⃗",
                "expr": "AB⃗ = (x_B − x_A ; y_B − y_A ; z_B − z_A)",
                "note": "Lấy tọa độ điểm ngọn B trừ tọa độ điểm gốc A."
              },
              {
                "name": "Quy tắc hình chiếu của M(x₀; y₀; z₀)",
                "expr": "Thiếu thành phần nào cho thành phần đó bằng 0",
                "note": "Chiếu lên Ox: (x₀;0;0) | lên (Oxy): (x₀;y₀;0) | lên (Oxz): (x₀;0;z₀)."
              },
              {
                "name": "Quy tắc đối xứng của M(x₀; y₀; z₀)",
                "expr": "Thiếu thành phần nào đổi dấu thành phần đó",
                "note": "Đối xứng qua (Oxy): (x₀;y₀;−z₀) | qua Ox: (x₀;−y₀;−z₀) | qua O: (−x₀;−y₀;−z₀)."
              }
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 7",
        "question": "Trong không gian Oxyz, cho điểm M(3; −2; 5). Tìm tọa độ hình chiếu của M lên trục Oy và mặt phẳng (Oxz), cùng điểm đối xứng với M qua mặt phẳng (Oyz).",
        "solution": "\n                    • Hình chiếu lên trục Oy (giữ y, cho x = z = 0): <strong>(0; −2; 0)</strong>.<br>\n                    • Hình chiếu lên (Oxz) (giữ x, z, cho y = 0): <strong>(3; 0; 5)</strong>.<br>\n                    • Điểm đối xứng qua (Oyz) (giữ y, z, đổi dấu x): <strong>(−3; −2; 5)</strong>.\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 7",
        "question": "Cho hình bình hành ABCD biết A(1; 0; 2), B(3; 2; 1), C(4; −1; 3). Tìm tọa độ đỉnh D.",
        "solution": "\n                    • ABCD là hình bình hành ⇔ AB⃗ = DC⃗.<br>\n                    • AB⃗ = (2; 2; −1), DC⃗ = (4 − x_D; −1 − y_D; 3 − z_D).<br>\n                    • Suy ra x_D = 4 − 2 = 2; y_D = −1 − 2 = −3; z_D = 3 − (−1) = 4 ⇒ <strong>D(2; −3; 4)</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Nhầm lẫn dấu khi tính AB⃗ (nhớ: sau trừ trước = B − A).",
      "Khi đề cho vectơ viết dưới dạng u⃗ = 2i⃗ − 3k⃗ (khuyết j⃗) thì tọa độ là (2; 0; −3), không phải (2; −3; 0)!"
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Sổ tay Toán học 12: Vectơ & Tọa độ không gian",
        "note": "Công thức tọa độ điểm, vectơ, tích vô hướng trong không gian 3 chiều",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 7: Hệ trục tọa độ trong không gian",
        "note": "Hướng dẫn chi tiết bài tập SGK KNTT",
        "url": "https://vietjack.com/toan-12-kn/"
      }
    ]
  },
  "9": {
    "chapter": "Chương II • Vectơ và hệ trục tọa độ trong không gian",
    "code": "Bài 8",
    "title": "Biểu thức tọa độ của các phép toán vectơ",
    "summary": "Công thức tọa độ của phép cộng, trừ, nhân với số thực, tích vô hướng, độ dài vectơ, góc giữa hai vectơ, trung điểm và trọng tâm.",
    "objectives": [
      "Tính thành thạo tọa độ tổng, hiệu, tích vô hướng và độ dài vectơ.",
      "Tính được góc giữa hai vectơ trong Oxyz.",
      "Tìm được tọa độ trung điểm đoạn thẳng, trọng tâm tam giác và trọng tâm tứ diện."
    ],
    "sections": [
      {
        "heading": "Biểu thức tọa độ các phép toán & tích vô hướng",
        "blocks": [
          {
            "type": "prose",
            "html": "Cho hai vectơ <strong>u⃗ = (x₁; y₁; z₁)</strong> và <strong>v⃗ = (x₂; y₂; z₂)</strong>, cùng số thực k ∈ ℝ:"
          },
          {
            "type": "formulas",
            "items": [
              {
                "name": "Cộng, trừ, nhân số",
                "expr": "<span class=\"nowrap\">u⃗ ± v⃗ = (x₁ ± x₂; y₁ ± y₂; z₁ ± z₂)</span><br><span class=\"nowrap\">ku⃗ = (kx₁; ky₁; kz₁)</span>",
                "note": ""
              },
              {
                "name": "Tích vô hướng",
                "expr": "<span class=\"nowrap\">u⃗ · v⃗ = x₁x₂ + y₁y₂ + z₁z₂</span>",
                "note": "Hai vectơ vuông góc ⇔ <span class=\"nowrap\">x₁x₂ + y₁y₂ + z₁z₂ = 0.</span>"
              },
              {
                "name": "Độ dài vectơ & khoảng cách AB",
                "expr": "|u⃗| = √(x₁² + y₁² + z₁²)",
                "note": "AB = √[(x_B−x_A)² + (y_B−y_A)² + (z_B−z_A)²]."
              },
              {
                "name": "Cosin góc giữa 2 vectơ",
                "expr": "<span class=\"nowrap\">cos(u⃗, v⃗) = <span class=\"frac\"><span>x₁x₂ + y₁y₂ + z₁z₂</span><span>√(x₁²+y₁²+z₁²)·√(x₂²+y₂²+z₂²)</span></span></span>",
                "note": "Áp dụng với u⃗, v⃗ ≠ 0⃗."
              }
            ]
          }
        ]
      },
      {
        "heading": "Tọa độ trung điểm, trọng tâm & điều kiện cùng phương",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Trung điểm I của AB",
                "expr": "I(<span class=\"frac\"><span>x_A+x_B</span><span>2</span></span>; <span class=\"frac\"><span>y_A+y_B</span><span>2</span></span>; <span class=\"frac\"><span>z_A+z_B</span><span>2</span></span>)",
                "note": ""
              },
              {
                "name": "Trọng tâm G của ΔABC",
                "expr": "G(<span class=\"frac\"><span>x_A+x_B+x_C</span><span>3</span></span>; <span class=\"frac\"><span>y_A+y_B+y_C</span><span>3</span></span>; <span class=\"frac\"><span>z_A+z_B+z_C</span><span>3</span></span>)",
                "note": ""
              },
              {
                "name": "Hai vectơ cùng phương",
                "expr": "u⃗ = k·v⃗ ⇔ <span class=\"frac\"><span>x₁</span><span>x₂</span></span> = <span class=\"frac\"><span>y₁</span><span>y₂</span></span> = <span class=\"frac\"><span>z₁</span><span>z₂</span></span>",
                "note": "(Khi các mẫu khác 0)."
              }
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 8",
        "question": "Cho u⃗ = (1; −2; 2) và v⃗ = (2; 1; −2). Tính u⃗ · v⃗, |u⃗| và góc giữa u⃗, v⃗.",
        "solution": "\n                    • u⃗ · v⃗ = 1·2 + (−2)·1 + 2·(−2) = 2 − 2 − 4 = <strong>−4</strong>.<br>\n                    • |u⃗| = √(1² + (−2)² + 2²) = √9 = <strong>3</strong>; |v⃗| = √(2² + 1² + (−2)²) = 3.<br>\n                    • cos(u⃗, v⃗) = <span class=\"frac\"><span>−4</span><span>3·3</span></span> = −<span class=\"frac\"><span>4</span><span>9</span></span> ⇒ (u⃗, v⃗) ≈ <strong>116,4°</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Tích vô hướng là một <strong>số thực</strong> (có thể âm, bằng 0 hoặc dương), không phải vectơ.",
      "Nếu tích vô hướng âm thì góc giữa hai vectơ là góc tù (&gt; 90°)."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Sổ tay Toán học 12: Vectơ & Tọa độ không gian",
        "note": "Công thức tọa độ điểm, vectơ, tích vô hướng trong không gian 3 chiều",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 8: Biểu thức tọa độ các phép toán vectơ",
        "note": "Đầy đủ ví dụ và lời giải SGK KNTT",
        "url": "https://vietjack.com/toan-12-kn/"
      }
    ]
  },
  "10": {
    "chapter": "Chương II • Tổng kết & Hệ thống hóa kiến thức",
    "code": "Ôn tập Chương II",
    "title": "Tổng hợp Chương II - Vectơ & Hệ trục Oxyz",
    "summary": "Bảng tra cứu nhanh toàn bộ công thức vectơ hình học và biểu thức tọa độ trong không gian Oxyz.",
    "objectives": [
      "Kết hợp linh hoạt giữa giải bài toán bằng vectơ thuần túy và gắn hệ trục Oxyz.",
      "Giải quyết bài toán thực tế về lực, vận tốc, góc trong không gian 3D."
    ],
    "sections": [
      {
        "heading": "Bảng tổng hợp công thức Chương II",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Khái niệm",
              "Biểu thức vectơ",
              "Biểu thức tọa độ Oxyz"
            ],
            "rows": [
              [
                "Tổng / Hiệu",
                "AB⃗ + BC⃗ = AC⃗ ; OB⃗ − OA⃗ = AB⃗",
                "(x₁±x₂; y₁±y₂; z₁±z₂)"
              ],
              [
                "Độ dài",
                "|u⃗| = √(u⃗²)",
                "√(x² + y² + z²)"
              ],
              [
                "Tích vô hướng",
                "u⃗ · v⃗ = |u⃗||v⃗|cos(u⃗, v⃗)",
                "x₁x₂ + y₁y₂ + z₁z₂"
              ],
              [
                "Vuông góc",
                "u⃗ ⊥ v⃗ ⇔ u⃗ · v⃗ = 0",
                "x₁x₂ + y₁y₂ + z₁z₂ = 0"
              ],
              [
                "Trung điểm / Trọng tâm",
                "IA⃗+IB⃗=0⃗ ; GA⃗+GB⃗+GC⃗=0⃗",
                "(A+B)/2 ; (A+B+C)/3"
              ]
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "Bài tập cuối chương II — SGK KNTT",
        "question": "Cho ba điểm A(1; 2; −1), B(2; −1; 3), C(−4; 7; 5). Tìm tọa độ điểm D sao cho ABCD là hình thang có AB // CD và CD = 2AB.",
        "solution": "\n                    • Ta có AB⃗ = (1; −3; 4).<br>\n                    • Để AB // CD và CD = 2AB (theo thứ tự đỉnh hình thang ABCD) thì DC⃗ = 2·AB⃗ = (2; −6; 8).<br>\n                    • Gọi D(x; y; z) ⇒ DC⃗ = (−4 − x; 7 − y; 5 − z) = (2; −6; 8).<br>\n                    • Giải ra: x = −6; y = 13; z = −3 ⇒ <strong>D(−6; 13; −3)</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Chú ý thứ tự 4 đỉnh của hình bình hành/hình thang ABCD: vectơ cạnh đáy phải là AB⃗ và DC⃗ (cùng chiều), tránh nhầm thành CD⃗ dẫn đến hai cạnh chéo nhau."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Sổ tay Toán học 12: Vectơ & Tọa độ không gian",
        "note": "Công thức tọa độ điểm, vectơ, tích vô hướng trong không gian 3 chiều",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài tập cuối chương 2 Toán 12 KNTT",
        "note": "chi tiết bài tập tổng hợp Chương II",
        "url": "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-2-toan-12-ket-noi-tri-thuc.jsp"
      }
    ]
  },
  "11": {
    "chapter": "Chương III • Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm",
    "code": "Bài 9",
    "title": "Khoảng biến thiên và khoảng tứ phân vị",
    "summary": "Nắm vững cách xác định khoảng biến thiên R và khoảng tứ phân vị Δ_Q của mẫu số liệu ghép nhóm, cùng ý nghĩa nhận biết giá trị ngoại lệ.",
    "objectives": [
      "Tính đúng khoảng biến thiên R từ đầu mút hai nhóm ngoài cùng có tần số dương.",
      "Tính đúng các tứ phân vị Q₁, Q₂, Q₃ và khoảng tứ phân vị Δ_Q = Q₃ − Q₁.",
      "Giải thích được ưu điểm của Δ_Q so với R khi mẫu có giá trị bất thường (ngoại lệ)."
    ],
    "sections": [
      {
        "heading": "Khoảng biến thiên (R)",
        "blocks": [
          {
            "type": "callout",
            "variant": "definition",
            "label": "Công thức khoảng biến thiên",
            "html": "\n                            Cho mẫu số liệu ghép nhóm có nhóm đầu tiên (tần số n₁ &gt; 0) là [a₁; a₂) và nhóm cuối cùng (tần số n<sub>k</sub> &gt; 0) là [a<sub>k</sub>; a<sub>k+1</sub>):<br>\n                            <p class=\"center-text highlight\">R = a<sub>k+1</sub> − a₁</p>\n                            (Hiệu giữa đầu mút phải của nhóm cuối cùng và đầu mút trái của nhóm đầu tiên).\n                        "
          },
          {
            "type": "prose",
            "html": "<strong>Ý nghĩa:</strong> Khoảng biến thiên R đo độ trải rộng toàn bộ dữ liệu; R càng lớn thì mẫu số liệu càng phân tán. Nhược điểm của R là chỉ phụ thuộc vào 2 nhóm đầu–cuối nên dễ bị ảnh hưởng bởi <em>giá trị ngoại lệ</em>."
          }
        ]
      },
      {
        "heading": "Khoảng tứ phân vị (Δ_Q)",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Khoảng tứ phân vị",
                "expr": "Δ_Q = Q₃ − Q₁",
                "note": "Đo độ phân tán của 50% số liệu ở chính giữa mẫu; không bị ảnh hưởng bởi các giá trị bất thường ở hai đầu."
              },
              {
                "name": "Công thức nội suy tứ phân vị thứ r (r = 1, 2, 3)",
                "expr": "Q<sub>r</sub> = u<sub>m</sub> + <span class=\"frac\"><span><span class=\"frac\"><span>r·n</span><span>4</span></span> − C</span><span>n<sub>m</sub></span></span> · (u<sub>m+1</sub> − u<sub>m</sub>)",
                "note": "Trong đó [u_m; u_{m+1}) là nhóm đầu tiên có tần số tích lũy ≥ r·n/4; C là tần số tích lũy của nhóm liền trước; n_m là tần số của nhóm chứa Q_r."
              }
            ]
          },
          {
            "type": "callout",
            "variant": "tip",
            "label": "Quy ước nhận biết giá trị ngoại lệ (SGK KNTT)",
            "html": "Giá trị x gọi là <strong>giá trị ngoại lệ</strong> nếu x &gt; Q₃ + 1,5·Δ_Q hoặc x &lt; Q₁ − 1,5·Δ_Q."
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 9",
        "question": "Cho bảng ghép nhóm thời gian chạy 100 m của 40 học sinh: [12; 13): 4; [13; 14): 10; [14; 15): 16; [15; 16): 8; [16; 17): 2. Tính khoảng biến thiên R và khoảng tứ phân vị Δ_Q.",
        "solution": "\n                    • <strong>Khoảng biến thiên:</strong> R = 17 − 12 = <strong>5</strong>.<br>\n                    • Cỡ mẫu n = 40. Tần số tích lũy lần lượt: 4, 14, 30, 38, 40.<br>\n                    • Tìm Q₁: <span class=\"frac\"><span>n</span><span>4</span></span> = 10 ⇒ nhóm chứa Q₁ là [13; 14) (tích lũy 14 ≥ 10, C = 4, n<sub>m</sub> = 10).<br>\n                    &nbsp;&nbsp;Q₁ = 13 + <span class=\"frac\"><span>10 − 4</span><span>10</span></span> · 1 = <strong>13,6</strong>.<br>\n                    • Tìm Q₃: <span class=\"frac\"><span>3n</span><span>4</span></span> = 30 ⇒ nhóm chứa Q₃ là [14; 15) (tích lũy 30 ≥ 30, C = 14, n<sub>m</sub> = 16).<br>\n                    &nbsp;&nbsp;Q₃ = 14 + <span class=\"frac\"><span>30 − 14</span><span>16</span></span> · 1 = <strong>15</strong>.<br>\n                    • <strong>Khoảng tứ phân vị:</strong> Δ_Q = 15 − 13,6 = <strong>1,4</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Nếu nhóm đầu hoặc nhóm cuối có tần số bằng 0 thì phải bỏ nhóm đó đi trước khi lấy đầu mút tính R.",
      "Nhớ kiểm tra đơn vị độ dài nhóm h = u<sub>m+1</sub> − u<sub>m</sub> khi thay vào công thức tính Q₁ và Q₃."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Thống kê mẫu số liệu ghép nhóm Toán 12",
        "note": "Bảng công thức tính phương sai, độ lệch chuẩn, tứ phân vị mẫu ghép nhóm",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 9: Khoảng biến thiên và khoảng tứ phân vị",
        "note": "Hướng dẫn chi tiết bài tập SGK Toán 12 KNTT",
        "url": "https://vietjack.com/toan-12-kn/"
      },
      {
        "title": "Loigiaihay - Toán 12 KNTT Chương III",
        "note": "Tóm tắt công thức Thống kê ghép nhóm",
        "url": "https://loigiaihay.com/toan-lop-12-ket-noi-tri-thuc-c1637.html"
      }
    ]
  },
  "12": {
    "chapter": "Chương III • Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm",
    "code": "Bài 10",
    "title": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "summary": "Tính giá trị đại diện, số trung bình, phương sai s² và độ lệch chuẩn s để đánh giá độ ổn định của mẫu số liệu ghép nhóm.",
    "objectives": [
      "Tính được giá trị đại diện cᵢ và số trung bình x̄ của mẫu ghép nhóm.",
      "Tính chính xác phương sai s² và độ lệch chuẩn s = √(s²).",
      "Biết dùng độ lệch chuẩn để so sánh mức độ đồng đều giữa hai mẫu số liệu."
    ],
    "sections": [
      {
        "heading": "Các bước và công thức tính Phương sai & Độ lệch chuẩn",
        "blocks": [
          {
            "type": "prose",
            "html": "Xét bảng tần số ghép nhóm gồm k nhóm [a₁; a₂), ..., [a<sub>k</sub>; a<sub>k+1</sub>) với tần số n₁, ..., n<sub>k</sub> và cỡ mẫu n = n₁ + ... + n<sub>k</sub>:"
          },
          {
            "type": "formulas",
            "items": [
              {
                "name": "1. Giá trị đại diện của nhóm thứ i",
                "expr": "cᵢ = <span class=\"frac\"><span>aᵢ + aᵢ₊₁</span><span>2</span></span>",
                "note": "Là trung bình cộng hai đầu mút của mỗi nhóm."
              },
              {
                "name": "2. Số trung bình cộng",
                "expr": "x̄ = <span class=\"frac\"><span>n₁c₁ + n₂c₂ + ... + n<sub>k</sub>c<sub>k</sub></span><span>n</span></span>",
                "note": "Dùng để đại diện cho xu thế trung tâm của mẫu."
              },
              {
                "name": "3. Phương sai (s²)",
                "expr": "s² = <span class=\"frac\"><span>1</span><span>n</span></span> ∑ nᵢ(cᵢ − x̄)² = <span class=\"frac\"><span>1</span><span>n</span></span> ∑ nᵢcᵢ² − x̄²",
                "note": "Công thức rút gọn vế phải rất tiện khi bấm máy tính cầm tay!"
              },
              {
                "name": "4. Độ lệch chuẩn (s)",
                "expr": "s = √(s²)",
                "note": "Có cùng đơn vị đo với số liệu ban đầu; s càng nhỏ thì số liệu càng đồng đều."
              }
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 10",
        "question": "Khảo sát điểm kiểm tra (thang 10) của 20 học sinh: [4; 6): 4 em; [6; 8): 10 em; [8; 10): 6 em. Tính số trung bình, phương sai và độ lệch chuẩn.",
        "solution": "\n                    • Giá trị đại diện: c₁ = 5, c₂ = 7, c₃ = 9.<br>\n                    • Số trung bình: x̄ = <span class=\"frac\"><span>4·5 + 10·7 + 6·9</span><span>20</span></span> = <span class=\"frac\"><span>144</span><span>20</span></span> = <strong>7,2</strong>.<br>\n                    • Phương sai: s² = <span class=\"frac\"><span>4·5² + 10·7² + 6·9²</span><span>20</span></span> − 7,2² = <span class=\"frac\"><span>100 + 490 + 486</span><span>20</span></span> − 51,84 = 53,8 − 51,84 = <strong>1,96</strong>.<br>\n                    • Độ lệch chuẩn: s = √(1,96) = <strong>1,4</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Theo chuẩn SGK Toán 12 KNTT (thống kê mô tả), mẫu số ở công thức phương sai ghép nhóm là <strong>n</strong> (không phải n − 1).",
      "Đừng quên lấy căn bậc hai khi đề hỏi <em>độ lệch chuẩn</em>, hoặc bình phương khi đề cho s và hỏi <em>phương sai</em>."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Thống kê mẫu số liệu ghép nhóm Toán 12",
        "note": "Bảng công thức tính phương sai, độ lệch chuẩn, tứ phân vị mẫu ghép nhóm",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 10: Phương sai và độ lệch chuẩn (KNTT)",
        "note": "Bài tập mẫu & bấm máy tính Casio/Vinacal",
        "url": "https://vietjack.com/toan-12-kn/"
      }
    ]
  },
  "13": {
    "chapter": "Chương III • Tổng kết & Hệ thống hóa kiến thức",
    "code": "Ôn tập Chương III",
    "title": "Tổng hợp Chương III - Đo mức độ phân tán mẫu số liệu",
    "summary": "So sánh đầy đủ 4 số đặc trưng đo mức độ phân tán (R, Δ_Q, s², s) và phương pháp giải nhanh bài tập cuối Chương III.",
    "objectives": [
      "Phân biệt khi nào nên dùng Δ_Q thay cho R hoặc s.",
      "Thành thạo chuyển đổi giữa phương sai, độ lệch chuẩn và đọc bảng ghép nhóm."
    ],
    "sections": [
      {
        "heading": "Bảng so sánh 4 số đặc trưng đo độ phân tán",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Số đặc trưng",
              "Kí hiệu",
              "Công thức cốt lõi",
              "Ảnh hưởng bởi ngoại lệ?"
            ],
            "rows": [
              [
                "Khoảng biến thiên",
                "R",
                "a<sub>max</sub> − a<sub>min</sub>",
                "Có (rất nhạy)"
              ],
              [
                "Khoảng tứ phân vị",
                "Δ_Q",
                "Q₃ − Q₁",
                "Không (ổn định nhất)"
              ],
              [
                "Phương sai",
                "s²",
                "(1/n)∑nᵢcᵢ² − x̄²",
                "Có"
              ],
              [
                "Độ lệch chuẩn",
                "s",
                "√(s²)",
                "Có (cùng đơn vị mẫu)"
              ]
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "Bài tập cuối chương III — SGK KNTT",
        "question": "Hai xạ thủ A và B có cùng điểm trung bình x̄ = 8,5, nhưng độ lệch chuẩn của A là s_A = 0,45 còn của B là s_B = 1,12. Xạ thủ nào bắn ổn định hơn?",
        "solution": "\n                    • Vì cả hai có cùng điểm trung bình nhưng <strong>s_A &lt; s_B</strong> (0,45 &lt; 1,12), độ phân tán điểm số của xạ thủ A nhỏ hơn.<br>\n                    • Vậy <strong>xạ thủ A bắn ổn định hơn</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Chỉ dùng phương sai/độ lệch chuẩn để so sánh độ ổn định trực tiếp khi hai mẫu có số trung bình tương đương hoặc cùng thang đo."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Thống kê mẫu số liệu ghép nhóm Toán 12",
        "note": "Bảng công thức tính phương sai, độ lệch chuẩn, tứ phân vị mẫu ghép nhóm",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài tập cuối chương 3 Toán 12 KNTT",
        "note": "chi tiết toàn bộ bài tập cuối chương III",
        "url": "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-3-toan-12-ket-noi-tri-thuc.jsp"
      }
    ]
  },
  "14": {
    "chapter": "Chương IV • Nguyên hàm và Tích phân",
    "code": "Bài 11",
    "title": "Nguyên hàm (Phân dạng đề thi 2026 & Cơ bản)",
    "summary": "Hệ thống toàn diện lý thuyết nền tảng và 6 dạng nguyên hàm trọng tâm trong cấu trúc đề thi Tốt nghiệp THPT từ năm 2026 theo Chương trình GDPT 2018.",
    "objectives": [
      "Nắm vững định nghĩa, tính chất và bảng 9 cặp nguyên hàm cơ bản & mở rộng bậc nhất f(ax + b).",
      "Thành thạo phương pháp tìm nguyên hàm của hàm cho bởi nhiều công thức liên tục (dạng bài mới thi 2026).",
      "Vận dụng kỹ thuật che nghiệm Heaviside trong bài toán hàm phân thức hữu tỷ và sơ đồ múa cột từng phần 30 giây.",
      "Mô hình hóa bài toán thực tiễn STEAM (quãng đường, vận tốc, nồng độ) và giải quyết bài toán ẩn hàm vận dụng cao."
    ],
    "sections": [
      {
        "accordion": true,
        "defaultOpen": true,
        "badge": "📖 CƠ BẢN",
        "heading": "Kiến thức nền tảng & Bảng nguyên hàm chuẩn",
        "blocks": [
          {
            "type": "callout",
            "variant": "definition",
            "label": "Định nghĩa & Bản chất",
            "html": "Cho hàm số f(x) xác định trên K. Hàm số F(x) được gọi là một <strong>nguyên hàm</strong> của f(x) trên K nếu <strong>F'(x) = f(x)</strong> với mọi x ∈ K.<br>Họ tất cả các nguyên hàm: <span class=\"highlight\">∫ f(x) dx = F(x) + C</span> (với C ∈ ℝ là hằng số tùy ý)."
          },
          {
            "type": "callout",
            "variant": "theorem",
            "label": "Tính chất tuyến tính quan trọng",
            "html": "• <strong>∫ k·f(x) dx = k ∫ f(x) dx</strong> (k ≠ 0).<br>• <strong>∫ [f(x) ± g(x)] dx = ∫ f(x) dx ± ∫ g(x) dx</strong>.<br>• <em>Cảnh báo bẫy sai:</em> KHÔNG CÓ công thức ∫ f(x)·g(x)dx = ∫ f(x)dx · ∫ g(x)dx!"
          },
          {
            "type": "table",
            "headers": [
              "Hàm số f(x)",
              "Nguyên hàm cơ bản ∫ f(x)dx",
              "Nguyên hàm mở rộng ∫ f(ax+b)dx (a ≠ 0)"
            ],
            "rows": [
              [
                "k (hằng số)",
                "kx + C",
                "k(ax+b)/a + C"
              ],
              [
                "x<sup>α</sup> (α ≠ −1)",
                "<span class=\"frac\"><span>x<sup>α+1</sup></span><span>α + 1</span></span> + C",
                "<span class=\"frac\"><span>1</span><span>a</span></span> · <span class=\"frac\"><span>(ax+b)<sup>α+1</sup></span><span>α + 1</span></span> + C"
              ],
              [
                "<span class=\"frac\"><span>1</span><span>x</span></span>",
                "ln|x| + C",
                "<span class=\"frac\"><span>1</span><span>a</span></span> ln|ax + b| + C"
              ],
              [
                "e<sup>x</sup>",
                "e<sup>x</sup> + C",
                "<span class=\"frac\"><span>1</span><span>a</span></span> e<sup>ax+b</sup> + C"
              ],
              [
                "a<sup>x</sup> (0 &lt; a ≠ 1)",
                "<span class=\"frac\"><span>a<sup>x</sup></span><span>ln a</span></span> + C",
                "<span class=\"frac\"><span>1</span><span>k</span></span> · <span class=\"frac\"><span>a<sup>kx+b</sup></span><span>ln a</span></span> + C"
              ],
              [
                "cos x",
                "sin x + C",
                "<span class=\"frac\"><span>1</span><span>a</span></span> sin(ax + b) + C"
              ],
              [
                "sin x",
                "−cos x + C",
                "−<span class=\"frac\"><span>1</span><span>a</span></span> cos(ax + b) + C"
              ],
              [
                "<span class=\"frac\"><span>1</span><span>cos²x</span></span>",
                "tan x + C",
                "<span class=\"frac\"><span>1</span><span>a</span></span> tan(ax + b) + C"
              ],
              [
                "<span class=\"frac\"><span>1</span><span>sin²x</span></span>",
                "−cot x + C",
                "−<span class=\"frac\"><span>1</span><span>a</span></span> cot(ax + b) + C"
              ]
            ]
          },
          {
            "type": "practice",
            "question": "∫x⁵dx bằng",
            "options": [
              "-x⁶/6 + C",
              "x⁶/6 + C",
              "5x⁴ + C",
              "x⁴ + C"
            ],
            "correctIndex": 1,
            "explain": "Ta có: ∫x⁵dx = x⁶/6 + C"
          }
        ]
      },
      {
        "accordion": true,
        "defaultOpen": false,
        "badge": "🔥 DẠNG THI 2026",
        "badgeClass": "hot",
        "heading": "Dạng 1: Hàm cho bởi nhiều công thức (Hàm từng khúc liên tục)",
        "blocks": [
          {
            "type": "prose",
            "html": "<p><strong>Dấu hiệu & Đặc trưng trong Đề thi mới 2026:</strong> Hàm số rẽ nhánh f(x) = { f₁(x) khi x ≥ x₀ ; f₂(x) khi x &lt; x₀ } liên tục trên ℝ. Đây là dạng xuất hiện thường xuyên trong đề tham khảo và đề thi tốt nghiệp GDPT 2018.</p>"
          },
          {
            "type": "callout",
            "variant": "tip",
            "label": "Phương pháp giải chuẩn 3 bước",
            "html": "<strong>Bước 1:</strong> Lấy nguyên hàm từng nhánh độc lập:<br>&nbsp;&nbsp;&nbsp;&nbsp;F(x) = { F₁(x) + C₁ khi x ≥ x₀ ; F₂(x) + C₂ khi x &lt; x₀ }.<br><strong>Bước 2:</strong> Áp dụng điều kiện liên tục tại điểm rẽ nhánh x₀:<br>&nbsp;&nbsp;&nbsp;&nbsp;lim_{x→x₀⁺} F(x) = lim_{x→x₀⁻} F(x) ⇔ <strong>F₁(x₀) + C₁ = F₂(x₀) + C₂</strong>.<br><strong>Bước 3:</strong> Dùng giả thiết F(a) = y₀ để giải ra hằng số C₁ hoặc C₂, từ đó suy ra hằng số còn lại và tính giá trị yêu cầu F(b)."
          },
          {
            "type": "practice",
            "question": "Nguyên hàm của hàm số f(x) = cosx bằng",
            "options": [
              "∫cosxdx = sinx + C",
              "∫cosxdx = (sinx)/(2) + C",
              "∫cosxdx = -sinx + C",
              "∫cosxdx = (cos²x)/(2) + C"
            ],
            "correctIndex": 0,
            "explain": "Ta có: ∫cosxdx = sinx + C."
          }
        ]
      },
      {
        "accordion": true,
        "defaultOpen": false,
        "badge": "🔥 DẠNG THI 2026",
        "badgeClass": "hot",
        "heading": "Dạng 2: Phân thức hữu tỷ & Kỹ thuật che nghiệm Heaviside",
        "blocks": [
          {
            "type": "prose",
            "html": "<p><strong>Phương pháp phân tách mẫu số:</strong> Khi gặp phân thức P(x)/Q(x):<br>• Nếu bậc tử ≥ bậc mẫu: Luôn chia đa thức để tách phần nguyên trước.<br>• Nếu mẫu có 2 nghiệm đơn: (mx + n)/[(x − a)(x − b)] = A/(x − a) + B/(x − b).</p>"
          },
          {
            "type": "callout",
            "variant": "tip",
            "label": "Kỹ thuật che số Heaviside (Nhẩm A, B trong 3 giây)",
            "html": "• Để tìm <strong>A</strong> (ứng với mẫu x − a): Che biểu thức (x − a) lại, thay x = a vào phần còn lại của phân thức!<br>• Để tìm <strong>B</strong> (ứng với mẫu x − b): Che biểu thức (x − b) lại, thay x = b vào phần còn lại!<br><em>Ví dụ:</em> (2x + 1)/[(x − 1)(x + 2)]:<br>A (tại x = 1) = (2·1 + 1)/(1 + 2) = 3/3 = 1.<br>B (tại x = −2) = [2(−2) + 1]/(−2 − 1) = −3/−3 = 1.<br>⇒ Tách được ngay: 1/(x − 1) + 1/(x + 2). Nguyên hàm là: ln|x − 1| + ln|x + 2| + C."
          },
          {
            "type": "practice",
            "question": "Cho hai hàm số f(x),g(x) là hàm số liên tục, có F(x),G(x) lần lượt là nguyên hàm của f(x),g(x). Xét các mệnh đề sau: (I). F(x) + G(x) là một nguyên hàm của f(x) + g(x). (II).kF(x) là một nguyên hàm của kf(x) với k ≠ 0. (III). F(x).G(x) là một nguyên hàm của f(x).g(x). Các mệnh đề đúng là",
            "options": [
              "(II) và (III)",
              "(I) và (III)",
              "Cả ba mệnh đề",
              "(I) và (II)"
            ],
            "correctIndex": 3,
            "explain": "II. Thông hiểu"
          }
        ]
      },
      {
        "accordion": true,
        "defaultOpen": false,
        "badge": "🔥 DẠNG THI 2026",
        "badgeClass": "hot",
        "heading": "Dạng 3: Hàm hợp & Đổi biến vi phân chuẩn mực",
        "blocks": [
          {
            "type": "prose",
            "html": "<p><strong>Bản chất vi phân:</strong> ∫ f(u(x)) · u'(x) dx = ∫ f(u) du = F(u) + C. Nắm chắc bảng chuyển đổi vi phân để đưa thẳng về nguyên hàm cơ bản mà không cần đặt ẩn phụ rườm rà.</p>"
          },
          {
            "type": "callout",
            "variant": "theorem",
            "label": "Bảng các cụm vi phân thường gặp nhất",
            "html": "• x dx = (1/2) d(x² + a)<br>• (1/x) dx = d(ln x)<br>• eˣ dx = d(eˣ)<br>• cos x dx = d(sin x) &nbsp;|&nbsp; sin x dx = −d(cos x)<br>• <strong>Công thức đặc biệt:</strong> ∫ [u'(x) / u(x)] dx = ln|u(x)| + C &nbsp;|&nbsp; ∫ [u'(x) / √u(x)] dx = 2√u(x) + C."
          },
          {
            "type": "practice",
            "question": "Nguyên hàm của hàm số f(x) = cos3x bằng",
            "options": [
              "∫cos3xdx = -3sin3x + C",
              "∫cos3xdx = -(sin3x)/(3) + C",
              "∫cos3xdx = (sin3x)/(3) + C",
              "∫cos3xdx = 3sin3x + C"
            ],
            "correctIndex": 2,
            "explain": "Ta có công thức ∫cos(ax + b)dx = 1/asin(ax + b) + C. Do đó ∫cos3xdx = (sin3x)/(3) + C."
          }
        ]
      },
      {
        "accordion": true,
        "defaultOpen": false,
        "badge": "🔥 DẠNG THI 2026",
        "badgeClass": "hot",
        "heading": "Dạng 4: Ứng dụng thực tiễn STEAM & Chuyển động vật lý",
        "blocks": [
          {
            "type": "prose",
            "html": "<p><strong>Mô hình hóa toán học trong đề thi 2026:</strong> Bám sát triết lý đưa toán học vào đời sống thực tế, các câu hỏi về vận tốc, gia tốc, dung tích bể chứa và tốc độ tăng trưởng là điểm nhấn trọng tâm.</p>"
          },
          {
            "type": "callout",
            "variant": "definition",
            "label": "Hệ thức liên hệ chuyển động",
            "html": "• Vận tốc v(t) là nguyên hàm của gia tốc a(t): <strong>v(t) = ∫ a(t) dt</strong> (với v(0) = v₀).<br>• Quãng đường s(t) là nguyên hàm của vận tốc v(t): <strong>s(t) = ∫ v(t) dt</strong> (với s(0) = s₀)."
          },
          {
            "type": "practice",
            "question": "Nguyên hàm của hàm số f(x) = x²-3x + 1/x là",
            "options": [
              "x³/3-3/2x² + lnx + C",
              "x³/3-3/2x² + ln(x) + C",
              "2x-3-1/x² + C",
              "x³/3 + 3/2x² + lnx + C"
            ],
            "correctIndex": 1,
            "explain": "Ta có: ∫f(x)dx = ∫(x²-3x + 1/x)dx = ∫x²dx-∫3xdx + ∫1/xdx = x³/3-3/2x² + ln(x) + C."
          }
        ]
      },
      {
        "accordion": true,
        "defaultOpen": false,
        "badge": "🔥 DẠNG THI 2026",
        "badgeClass": "hot",
        "heading": "Dạng 5: Nguyên hàm từng phần & Sơ đồ múa cột 30 giây",
        "blocks": [
          {
            "type": "prose",
            "html": "<p><strong>Công thức gốc:</strong> ∫ u dv = u·v − ∫ v du. Thứ tự ưu tiên đặt u: <em>\"Nhất lô (logarit), nhì đa (đa thức), tam lượng (lượng giác), tứ mũ (hàm mũ)\"</em>, phần còn lại là dv.</p>"
          },
          {
            "type": "callout",
            "variant": "tip",
            "label": "Kỹ thuật múa cột đường chéo (Tabular Integration)",
            "html": "Lập 2 cột song song:<br>• <strong>Cột D (Đạo hàm u):</strong> Đạo hàm liên tiếp đến khi triệt tiêu về 0.<br>• <strong>Cột I (Nguyên hàm dv):</strong> Lấy nguyên hàm tương ứng từng dòng.<br>• <strong>Quy tắc dấu:</strong> Nối chéo các dòng mang dấu đan xen: dòng 1 (+) chéo dòng 2, dòng 2 (−) chéo dòng 3, dòng 3 (+) chéo dòng 4... Cho ngay kết quả trong 1 dòng viết!"
          },
          {
            "type": "practice",
            "question": "Hàm số F(x) = 2sinx-3cosx + 1 là một nguyên hàm của hàm số nào sau đây?",
            "options": [
              "f(x) = 2cosx + 3sinx",
              "f(x) = 2sinx-3cosx",
              "f(x) = -2cosx + 3sinx",
              "f(x) = -2cosx-3sinx"
            ],
            "correctIndex": 0,
            "explain": "Ta có: f(x) = F^'(x) = (2sinx-3cosx + 1)^' = 2cosx + 3sinx. Vậy F(x) = 2sinx-3cosx + 1 là một nguyên hàm của hàm số f(x) = 2cosx + 3sinx."
          }
        ]
      },
      {
        "accordion": true,
        "defaultOpen": false,
        "badge": "🔥 DẠNG THI 2026",
        "badgeClass": "hot",
        "heading": "Dạng 6: Ẩn hàm & Phương trình vi phân vận dụng cao (Điểm 9+)",
        "blocks": [
          {
            "type": "prose",
            "html": "<p><strong>Đặc trưng câu phân hóa:</strong> Cho biểu thức liên hệ giữa f'(x) và f(x), yêu cầu tính giá trị f(x₀). Cần quy về dạng đạo hàm của một tích hoặc một thương hàm số.</p>"
          },
          {
            "type": "callout",
            "variant": "warning",
            "label": "Các công thức nhận diện vi phân cốt lõi",
            "html": "• f'(x) + f(x) = g(x) ⇔ [eˣ · f(x)]' = eˣ · g(x)<br>• x·f'(x) + f(x) = g(x) ⇔ [x · f(x)]' = g(x)<br>• f'(x) / f²(x) = g(x) ⇔ [−1 / f(x)]' = g(x)<br>• f'(x) / f(x) = g(x) ⇔ [ln|f(x)|]' = g(x)"
          },
          {
            "type": "practice",
            "question": "Tìm nguyên hàm của hàm số f(x) = e^(3x)(1-3e^(-5x))",
            "options": [
              "1/3e^(3x)-3/2e^(-2x) + C",
              "e^(3x)-3e^(-2x) + C",
              "e^(3x) + 6e^(-2x) + C",
              "1/3e^(3x) + 3/2e^(-2x) + C"
            ],
            "correctIndex": 3,
            "explain": "Ta có: ∫f(x)dx = ∫e^(3x)(1-3e^(-5x))dx = ∫(e^(3x)-3e^(-2x))dx = ∫e^(3x)dx-3∫e^(-2x)dx = (e^(3x))/(3) + 3/2e^(-2x) + C. III. Vận dụng"
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "Đề tham khảo GDPT 2018 — Bộ GD&ĐT",
        "question": "Cho hàm số f(x) = { 2x + 1 khi x ≥ 0 ; eˣ khi x &lt; 0 }. Biết F(x) là một nguyên hàm của f(x) trên ℝ thỏa mãn F(1) = 3. Tính F(−1).",
        "solution": "\n                    • Với x ≥ 0: F(x) = x² + x + C₁.<br>\n                    &nbsp;&nbsp;F(1) = 1² + 1 + C₁ = 3 ⇒ C₁ = 1. Do đó F(x) = x² + x + 1 (với x ≥ 0).<br>\n                    • Với x &lt; 0: F(x) = eˣ + C₂.<br>\n                    • Do F(x) là nguyên hàm trên ℝ nên F(x) liên tục tại x = 0:<br>\n                    &nbsp;&nbsp;lim_{x→0⁺} F(x) = lim_{x→0⁻} F(x) ⇒ 0² + 0 + C₁ = e⁰ + C₂ ⇒ 1 = 1 + C₂ ⇒ C₂ = 0.<br>\n                    • Vậy với x &lt; 0: F(x) = eˣ.<br>\n                    • Thay x = −1: <strong>F(−1) = e⁻¹ = 1/e</strong>.\n                "
      },
      {
        "source": "Đề thi thử THPT 2026 — Dạng Hữu tỷ che nghiệm",
        "question": "Tìm nguyên hàm F(x) của f(x) = (3x + 1) / (x² − x − 2) trên khoảng (2; +∞).",
        "solution": "\n                    • Phân tích mẫu: x² − x − 2 = (x + 1)(x − 2).<br>\n                    • Đặt (3x + 1)/[(x + 1)(x − 2)] = A/(x + 1) + B/(x − 2).<br>\n                    • Che (x + 1): A = [3(−1) + 1]/(−1 − 2) = −2/−3 = 2/3.<br>\n                    • Che (x − 2): B = [3(2) + 1]/(2 + 1) = 7/3.<br>\n                    • Vậy F(x) = <strong>(2/3) ln(x + 1) + (7/3) ln(x − 2) + C</strong> (do x &gt; 2).\n                "
      }
    ],
    "pitfalls": [
      "Nhầm lẫn điều kiện liên tục hàm nhiều công thức: Quên cho F₁(x₀) + C₁ = F₂(x₀) + C₂ mà lại lấy chung 1 hằng số C cho cả hai nhánh.",
      "Quên chia đa thức khi gặp phân thức có bậc tử lớn hơn hoặc bằng bậc mẫu.",
      "Nhầm dấu trong công thức từng phần: ∫ u dv = u·v MINUS ∫ v du (dấu trừ chứ không phải cộng).",
      "Quên nhân hệ số 1/a khi lấy nguyên hàm hàm hợp bậc nhất f(ax + b)."
    ],
    "references": [
      {
        "title": "Bộ GD&ĐT - Cấu trúc định dạng đề thi Kỳ thi tốt nghiệp THPT từ năm 2025",
        "note": "Quy định chuẩn 3 phần trắc nghiệm GDPT 2018",
        "url": "https://moet.gov.vn/"
      },
      {
        "title": "Tailieuonthi.org - Trọn bộ Bảng Nguyên hàm & Tích phân Toán 12",
        "note": "Hệ thống công thức nguyên hàm, tích phân, ứng dụng diện tích & thể tích",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 11: Nguyên hàm (Toán 12 KNTT)",
        "note": "Bảng nguyên hàm & giải bài tập SGK Tập 2",
        "url": "https://vietjack.com/toan-12-kn/"
      }
    ]
  },
  "15": {
    "chapter": "Chương IV • Nguyên hàm và Tích phân",
    "code": "Bài 12",
    "title": "Tích phân",
    "summary": "Nắm chắc định nghĩa tích phân xác định qua công thức Newton–Leibniz, các tính chất đổi cận, chèn cận và ứng dụng tính quãng đường, sản lượng.",
    "objectives": [
      "Tính được tích phân xác định bằng công thức Newton–Leibniz.",
      "Vận dụng 4 tính chất của tích phân (hệ số, tổng hiệu, đổi cận, chèn cận).",
      "Tính được tích phân hàm chứa dấu giá trị tuyệt đối bằng cách tách khoảng."
    ],
    "sections": [
      {
        "heading": "Công thức Newton–Leibniz và ý nghĩa hình học",
        "blocks": [
          {
            "type": "callout",
            "variant": "theorem",
            "label": "Công thức Newton–Leibniz",
            "html": "\n                            Nếu f(x) liên tục trên đoạn [a; b] và F(x) là một nguyên hàm của f(x) trên [a; b] thì:<br>\n                            <p class=\"center-text highlight\">∫<sub>a</sub><sup>b</sup> f(x) dx = F(x)|<sub>a</sub><sup>b</sup> = F(b) − F(a)</p>\n                            <em>Lưu ý:</em> Tích phân chỉ phụ thuộc vào hàm f và hai cận a, b, <strong>không phụ thuộc vào biến số</strong>: ∫<sub>a</sub><sup>b</sup> f(x) dx = ∫<sub>a</sub><sup>b</sup> f(t) dt.\n                        "
          },
          {
            "type": "diagram",
            "kind": "integral-area",
            "title": "Ý nghĩa hình học của tích phân (diện tích hình thang cong)"
          }
        ]
      },
      {
        "heading": "Các tính chất trọng tâm của tích phân",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "1. Đổi cận & cận trùng",
                "expr": "∫<sub>a</sub><sup>a</sup> f(x)dx = 0 ; ∫<sub>a</sub><sup>b</sup> f(x)dx = −∫<sub>b</sub><sup>a</sup> f(x)dx",
                "note": ""
              },
              {
                "name": "2. Chèn cận trung gian c",
                "expr": "∫<sub>a</sub><sup>b</sup> f(x)dx = ∫<sub>a</sub><sup>c</sup> f(x)dx + ∫<sub>c</sub><sup>b</sup> f(x)dx",
                "note": "Cực kỳ hữu ích với hàm cho bởi nhiều công thức hoặc chứa |g(x)|."
              },
              {
                "name": "3. Tính tuyến tính",
                "expr": "∫<sub>a</sub><sup>b</sup> [αf(x) + βg(x)]dx = α∫<sub>a</sub><sup>b</sup> f(x)dx + β∫<sub>a</sub><sup>b</sup> g(x)dx",
                "note": ""
              },
              {
                "name": "4. Ý nghĩa vật lí (quãng đường)",
                "expr": "s = ∫<sub>t₁</sub><sup>t₂</sup> v(t) dt",
                "note": "Quãng đường đi được từ t₁ đến t₂ khi vận tốc v(t) ≥ 0."
              }
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 12",
        "question": "Tính tích phân I = ∫<sub>0</sub><sup>2</sup> |x − 1| dx.",
        "solution": "\n                    • Xét dấu: x − 1 ≤ 0 trên [0; 1] và x − 1 ≥ 0 trên [1; 2].<br>\n                    • Chèn cận c = 1:<br>\n                    &nbsp;&nbsp;I = ∫<sub>0</sub><sup>1</sup> (1 − x) dx + ∫<sub>1</sub><sup>2</sup> (x − 1) dx<br>\n                    &nbsp;&nbsp;= [x − <span class=\"frac\"><span>x²</span><span>2</span></span>]<sub>0</sub><sup>1</sup> + [<span class=\"frac\"><span>x²</span><span>2</span></span> − x]<sub>1</sub><sup>2</sup><br>\n                    &nbsp;&nbsp;= (1 − <span class=\"frac\"><span>1</span><span>2</span></span>) + [(2 − 2) − (<span class=\"frac\"><span>1</span><span>2</span></span> − 1)] = <span class=\"frac\"><span>1</span><span>2</span></span> + <span class=\"frac\"><span>1</span><span>2</span></span> = <strong>1</strong>.\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 12",
        "question": "Một ô tô đang chạy với vận tốc 10 m/s thì tăng tốc với gia tốc a(t) = 2t (m/s²). Tính quãng đường ô tô đi được trong 3 giây đầu kể từ lúc tăng tốc.",
        "solution": "\n                    • Vận tốc của ô tô: v(t) = v(0) + ∫<sub>0</sub><sup>t</sup> 2u du = 10 + t² (m/s).<br>\n                    • Quãng đường trong 3 giây đầu: s = ∫<sub>0</sub><sup>3</sup> (10 + t²) dt = [10t + <span class=\"frac\"><span>t³</span><span>3</span></span>]<sub>0</sub><sup>3</sup> = 30 + 9 = <strong>39 m</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Quên đổi dấu khi bỏ dấu giá trị tuyệt đối trên đoạn mà biểu thức bên trong mang dấu âm.",
      "Cẩn thận khi tính F(b) − F(a) với cận dưới a = 0 của hàm cos(0) = 1 hay e⁰ = 1 (không phải bằng 0!)."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Trọn bộ Bảng Nguyên hàm & Tích phân Toán 12",
        "note": "Hệ thống công thức nguyên hàm, tích phân, ứng dụng diện tích & thể tích",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 12: Tích phân (Toán 12 KNTT)",
        "note": "Lý thuyết chuẩn SGK & lời giải chi tiết",
        "url": "https://vietjack.com/toan-12-kn/"
      }
    ]
  },
  "16": {
    "chapter": "Chương IV • Nguyên hàm và Tích phân",
    "code": "Bài 13",
    "title": "Ứng dụng hình học của tích phân",
    "summary": "Áp dụng tích phân để tính diện tích hình phẳng giới hạn bởi các đường cong, thể tích vật thể theo thiết diện S(x) và thể tích khối tròn xoay.",
    "objectives": [
      "Viết đúng công thức tính diện tích hình phẳng (nhớ có dấu giá trị tuyệt đối!).",
      "Tính được thể tích vật thể bất kì khi biết diện tích thiết diện S(x).",
      "Phân biệt và áp dụng đúng công thức thể tích khối tròn xoay quanh trục Ox (có π và f²)."
    ],
    "sections": [
      {
        "heading": "1. Diện tích hình phẳng",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Hình phẳng giới hạn bởi y = f(x), Ox, x = a, x = b",
                "expr": "S = ∫<sub>a</sub><sup>b</sup> |f(x)| dx",
                "note": "Giải f(x) = 0 trên (a; b) để tách khoảng bỏ dấu trị tuyệt đối."
              },
              {
                "name": "Hình phẳng giới hạn bởi y = f(x), y = g(x), x = a, x = b",
                "expr": "S = ∫<sub>a</sub><sup>b</sup> |f(x) − g(x)| dx",
                "note": "Nếu chưa cho x = a, x = b thì giải phương trình hoành độ giao điểm f(x) = g(x) để tìm hai cận."
              }
            ]
          },
          {
            "type": "diagram",
            "kind": "integral-area",
            "title": "Diện tích hình phẳng giới hạn bởi đồ thị hàm số và trục hoành"
          }
        ]
      },
      {
        "heading": "2. Thể tích vật thể & Thể tích khối tròn xoay",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Thể tích vật thể có thiết diện S(x)",
                "expr": "V = ∫<sub>a</sub><sup>b</sup> S(x) dx",
                "note": "Không có π! S(x) là diện tích mặt cắt vuông góc trục Ox tại hoành độ x ∈ [a; b]."
              },
              {
                "name": "Thể tích khối tròn xoay quanh trục Ox",
                "expr": "V = π ∫<sub>a</sub><sup>b</sup> [f(x)]² dx",
                "note": "Áp dụng cho hình phẳng giới hạn bởi y = f(x), y = 0, x = a, x = b quay quanh Ox."
              },
              {
                "name": "Khối tròn xoay giới hạn bởi 2 đường cùng phía với Ox",
                "expr": "V = π ∫<sub>a</sub><sup>b</sup> |f²(x) − g²(x)| dx",
                "note": "Lưu ý là f²(x) − g²(x), KHÔNG phải [f(x) − g(x)]²."
              }
            ]
          },
          {
            "type": "diagram",
            "kind": "integral-volume",
            "title": "Khối tròn xoay tạo thành khi quay quanh trục Ox"
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 13",
        "question": "Tính diện tích hình phẳng giới hạn bởi đồ thị hai hàm số y = x² và y = 2x.",
        "solution": "\n                    • Phương trình hoành độ giao điểm: x² = 2x ⇔ x = 0 hoặc x = 2.<br>\n                    • Diện tích: S = ∫<sub>0</sub><sup>2</sup> |2x − x²| dx = ∫<sub>0</sub><sup>2</sup> (2x − x²) dx (vì 2x ≥ x² trên [0; 2]).<br>\n                    • S = [x² − <span class=\"frac\"><span>x³</span><span>3</span></span>]<sub>0</sub><sup>2</sup> = 4 − <span class=\"frac\"><span>8</span><span>3</span></span> = <strong><span class=\"frac\"><span>4</span><span>3</span></span></strong>.\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 13",
        "question": "Cho hình phẳng giới hạn bởi y = √x, trục Ox và hai đường thẳng x = 1, x = 4 quay quanh trục Ox. Tính thể tích khối tròn xoay tạo thành.",
        "solution": "\n                    • V = π ∫<sub>1</sub><sup>4</sup> (√x)² dx = π ∫<sub>1</sub><sup>4</sup> x dx = π [<span class=\"frac\"><span>x²</span><span>2</span></span>]<sub>1</sub><sup>4</sup> = π (<span class=\"frac\"><span>16</span><span>2</span></span> − <span class=\"frac\"><span>1</span><span>2</span></span>) = <strong><span class=\"frac\"><span>15π</span><span>2</span></span></strong>.\n                "
      }
    ],
    "pitfalls": [
      "Rất hay quên hằng số <strong>π</strong> hoặc quên bình phương <strong>f(x)</strong> trong công thức thể tích khối tròn xoay V = π∫[f(x)]²dx.",
      "Nhầm lẫn công thức thể tích thiết diện V = ∫S(x)dx (không có π) với thể tích khối tròn xoay (có π)."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Trọn bộ Bảng Nguyên hàm & Tích phân Toán 12",
        "note": "Hệ thống công thức nguyên hàm, tích phân, ứng dụng diện tích & thể tích",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 13: Ứng dụng hình học của tích phân",
        "note": "Đầy đủ công thức diện tích & thể tích SGK KNTT",
        "url": "https://vietjack.com/toan-12-kn/"
      }
    ]
  },
  "17": {
    "chapter": "Chương IV • Tổng kết & Hệ thống hóa kiến thức",
    "code": "Ôn tập Chương IV",
    "title": "Tổng hợp Chương IV - Nguyên hàm & Tích phân",
    "summary": "Bảng đối chiếu nhanh công thức nguyên hàm, tính chất tích phân và ứng dụng hình học cuối Chương IV.",
    "objectives": [
      "Nhớ chính xác toàn bộ bảng nguyên hàm & không nhầm dấu sin/cos.",
      "Phân biệt 3 công thức ứng dụng hình học của tích phân."
    ],
    "sections": [
      {
        "heading": "Bảng tóm tắt toàn bộ Chương IV",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Nội dung",
              "Công thức chuẩn",
              "Lỗi cần tránh"
            ],
            "rows": [
              [
                "Nguyên hàm xⁿ (n ≠ −1)",
                "xⁿ⁺¹/(n+1) + C",
                "Nhầm sang công thức đạo hàm n·xⁿ⁻¹"
              ],
              [
                "Nguyên hàm 1/x",
                "ln|x| + C",
                "Thiếu dấu giá trị tuyệt đối"
              ],
              [
                "Diện tích hình phẳng",
                "∫<sub>a</sub><sup>b</sup> |f(x) − g(x)| dx",
                "Quên trị tuyệt đối khi đồ thị cắt nhau"
              ],
              [
                "Thể tích tròn xoay (Ox)",
                "π ∫<sub>a</sub><sup>b</sup> [f(x)]² dx",
                "Quên π hoặc quên bình phương"
              ],
              [
                "Thể tích thiết diện S(x)",
                "∫<sub>a</sub><sup>b</sup> S(x) dx",
                "Nhân nhầm thêm π"
              ]
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "Bài tập cuối chương IV — SGK KNTT",
        "question": "Biết ∫<sub>0</sub><sup>2</sup> f(x) dx = 5 và ∫<sub>0</sub><sup>2</sup> g(x) dx = −2. Tính I = ∫<sub>0</sub><sup>2</sup> [2f(x) − 3g(x) + 1] dx.",
        "solution": "\n                    • Tách theo tính chất tuyến tính:<br>\n                    &nbsp;&nbsp;I = 2∫<sub>0</sub><sup>2</sup> f(x)dx − 3∫<sub>0</sub><sup>2</sup> g(x)dx + ∫<sub>0</sub><sup>2</sup> 1 dx<br>\n                    &nbsp;&nbsp;= 2·5 − 3·(−2) + (2 − 0) = 10 + 6 + 2 = <strong>18</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Khi tính ∫<sub>a</sub><sup>b</sup> k dx phải bằng k(b − a), đừng quên phần cận dưới nếu a ≠ 0."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Trọn bộ Bảng Nguyên hàm & Tích phân Toán 12",
        "note": "Hệ thống công thức nguyên hàm, tích phân, ứng dụng diện tích & thể tích",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài tập cuối chương 4 Toán 12 KNTT",
        "note": "chi tiết toàn bộ bài tập cuối chương IV",
        "url": "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-4-toan-12-ket-noi-tri-thuc.jsp"
      }
    ]
  },
  "18": {
    "chapter": "Chương V • Phương pháp tọa độ trong không gian (Oxyz)",
    "code": "Bài 14",
    "title": "Phương trình mặt phẳng",
    "summary": "Nắm chắc khái niệm vectơ pháp tuyến, cặp vectơ chỉ phương (tích có hướng), viết phương trình tổng quát mặt phẳng, phương trình đoạn chắn và công thức khoảng cách.",
    "objectives": [
      "Xác định nhanh vectơ pháp tuyến từ phương trình tổng quát Ax + By + Cz + D = 0.",
      "Tính được tích có hướng [u⃗, v⃗] để tìm vectơ pháp tuyến từ hai vectơ chỉ phương.",
      "Viết được phương trình mặt phẳng, mặt phẳng theo đoạn chắn và tính khoảng cách d(M, (P))."
    ],
    "sections": [
      {
        "heading": "Vectơ pháp tuyến & Tích có hướng của hai vectơ",
        "blocks": [
          {
            "type": "callout",
            "variant": "definition",
            "label": "Vectơ pháp tuyến & Cặp vectơ chỉ phương",
            "html": "\n                            • Vectơ n⃗ ≠ 0⃗ có giá vuông góc với mặt phẳng (P) gọi là <strong>vectơ pháp tuyến</strong> của (P).<br>\n                            • Nếu a⃗ = (a₁; a₂; a₃) và b⃗ = (b₁; b₂; b₃) là cặp vectơ chỉ phương (không cùng phương, giá song song hoặc nằm trong (P)) thì:<br>\n                            <p class=\"center-text highlight\">n⃗ = [a⃗, b⃗] = (a₂b₃ − a₃b₂ ; a₃b₁ − a₁b₃ ; a₁b₂ − a₂b₁)</p>\n                            là một vectơ pháp tuyến của (P).\n                        "
          },
          {
            "type": "diagram",
            "kind": "oxyz-plane",
            "title": "Mặt phẳng (P) và vectơ pháp tuyến n⃗"
          }
        ]
      },
      {
        "heading": "Phương trình tổng quát, đoạn chắn & khoảng cách",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Phương trình mặt phẳng qua M₀(x₀; y₀; z₀), VTPT n⃗ = (A; B; C)",
                "expr": "A(x − x₀) + B(y − y₀) + C(z − z₀) = 0",
                "note": "Khai triển ra dạng tổng quát Ax + By + Cz + D = 0 (A² + B² + C² > 0)."
              },
              {
                "name": "Phương trình mặt phẳng theo đoạn chắn",
                "expr": "<span class=\"frac\"><span>x</span><span>a</span></span> + <span class=\"frac\"><span>y</span><span>b</span></span> + <span class=\"frac\"><span>z</span><span>c</span></span> = 1",
                "note": "Mặt phẳng cắt Ox, Oy, Oz lần lượt tại A(a;0;0), B(0;b;0), C(0;0;c) với abc ≠ 0."
              },
              {
                "name": "Khoảng cách từ điểm M(x₀; y₀; z₀) đến (P)",
                "expr": "d(M, (P)) = <span class=\"frac\"><span>|Ax₀ + By₀ + Cz₀ + D|</span><span>√(A² + B² + C²)</span></span>",
                "note": "Cũng dùng để tính khoảng cách giữa hai mặt phẳng song song."
              },
              {
                "name": "Vị trí tương đối 2 mặt phẳng",
                "expr": "(P) // (Q) ⇔ A₁/A₂ = B₁/B₂ = C₁/C₂ ≠ D₁/D₂",
                "note": "(P) ⊥ (Q) ⇔ n₁⃗ · n₂⃗ = A₁A₂ + B₁B₂ + C₁C₂ = 0."
              }
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 14",
        "question": "Viết phương trình mặt phẳng (P) đi qua điểm M(1; −2; 3) và vuông góc với trục Oy.",
        "solution": "\n                    • Mặt phẳng (P) vuông góc với trục Oy nên nhận vectơ đơn vị j⃗ = (0; 1; 0) làm vectơ pháp tuyến.<br>\n                    • Phương trình (P): 0(x − 1) + 1(y + 2) + 0(z − 3) = 0 ⇔ <strong>y + 2 = 0</strong>.\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 14",
        "question": "Tính khoảng cách từ điểm A(2; −1; 3) đến mặt phẳng (P): 2x − y + 2z − 5 = 0.",
        "solution": "\n                    • d(A, (P)) = <span class=\"frac\"><span>|2·2 − (−1) + 2·3 − 5|</span><span>√(2² + (−1)² + 2²)</span></span> = <span class=\"frac\"><span>|4 + 1 + 6 − 5|</span><span>√9</span></span> = <span class=\"frac\"><span>6</span><span>3</span></span> = <strong>2</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Nhầm thứ tự tính thành phần thứ hai của tích có hướng [a⃗, b⃗]: hoành–tung–cao phải theo vòng tròn (2·3−3·2 ; 3·1−1·3 ; 1·2−2·1).",
      "Quên dấu giá trị tuyệt đối ở tử số trong công thức khoảng cách d(M, (P))."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Cẩm nang Hình học không gian Oxyz Toán 12",
        "note": "Phương trình mặt phẳng, đường thẳng, mặt cầu, góc & khoảng cách Oxyz",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 14: Phương trình mặt phẳng (KNTT)",
        "note": "Lý thuyết & bài tập SGK Toán 12 Tập 2",
        "url": "https://vietjack.com/toan-12-kn/"
      },
      {
        "title": "ToanMath - Chuyên đề Mặt phẳng trong không gian Oxyz",
        "note": "Tổng hợp dạng bài & trắc nghiệm có đáp án",
        "url": "https://toanmath.com/toan-12"
      }
    ]
  },
  "19": {
    "chapter": "Chương V • Phương pháp tọa độ trong không gian (Oxyz)",
    "code": "Bài 15",
    "title": "Phương trình đường thẳng trong không gian",
    "summary": "Viết phương trình tham số và phương trình chính tắc của đường thẳng trong Oxyz; xét vị trí tương đối giữa hai đường thẳng (chéo nhau, cắt nhau, song song, trùng nhau).",
    "objectives": [
      "Đọc chính xác điểm đi qua M₀ và vectơ chỉ phương u⃗ từ phương trình tham số hoặc chính tắc.",
      "Chuyển đổi linh hoạt giữa hai dạng phương trình đường thẳng.",
      "Xét được vị trí tương đối giữa hai đường thẳng trong không gian."
    ],
    "sections": [
      {
        "heading": "Vectơ chỉ phương & 2 dạng phương trình đường thẳng",
        "blocks": [
          {
            "type": "prose",
            "html": "Đường thẳng Δ đi qua điểm <strong>M₀(x₀; y₀; z₀)</strong> và có vectơ chỉ phương <strong>u⃗ = (a; b; c) ≠ 0⃗</strong>:"
          },
          {
            "type": "formulas",
            "items": [
              {
                "name": "1. Phương trình tham số (t ∈ ℝ)",
                "expr": "{{SYS: x = x₀ + at ;; y = y₀ + bt ;; z = z₀ + ct}}",
                "note": "Mỗi giá trị t ứng với đúng một điểm thuộc Δ — rất tiện khi tìm giao điểm với mặt phẳng."
              },
              {
                "name": "2. Phương trình chính tắc (khi abc ≠ 0)",
                "expr": "<span class=\"frac\"><span>x − x₀</span><span>a</span></span> = <span class=\"frac\"><span>y − y₀</span><span>b</span></span> = <span class=\"frac\"><span>z − z₀</span><span>c</span></span>",
                "note": "Điều kiện bắt buộc là cả 3 tọa độ a, b, c của u⃗ đều khác 0."
              }
            ]
          },
          {
            "type": "diagram",
            "kind": "oxyz-line",
            "title": "Đường thẳng Δ qua M₀ với vectơ chỉ phương u⃗"
          }
        ]
      },
      {
        "heading": "Vị trí tương đối giữa hai đường thẳng d₁ và d₂",
        "blocks": [
          {
            "type": "callout",
            "variant": "theorem",
            "label": "Cách xét vị trí tương đối",
            "html": "\n                            Cho d₁ qua M₁ có VTCP u₁⃗; d₂ qua M₂ có VTCP u₂⃗:<br>\n                            • <strong>Nếu u₁⃗, u₂⃗ cùng phương ([u₁⃗, u₂⃗] = 0⃗):</strong><br>\n                            &nbsp;&nbsp;– M₁ ∈ d₂ ⇒ <strong>d₁ ≡ d₂</strong> (trùng nhau).<br>\n                            &nbsp;&nbsp;– M₁ ∉ d₂ ⇒ <strong>d₁ // d₂</strong> (song song).<br>\n                            • <strong>Nếu u₁⃗, u₂⃗ không cùng phương ([u₁⃗, u₂⃗] ≠ 0⃗):</strong><br>\n                            &nbsp;&nbsp;– [u₁⃗, u₂⃗] · M₁M₂⃗ = 0 (hoặc hệ PT giao điểm có nghiệm) ⇒ <strong>d₁ cắt d₂</strong>.<br>\n                            &nbsp;&nbsp;– [u₁⃗, u₂⃗] · M₁M₂⃗ ≠ 0 (hệ vô nghiệm) ⇒ <strong>d₁ và d₂ chéo nhau</strong>.\n                        "
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 15",
        "question": "Viết phương trình tham số và phương trình chính tắc của đường thẳng Δ đi qua A(1; −2; 3) và B(3; 0; 2).",
        "solution": "\n                    • Vectơ chỉ phương: u⃗ = AB⃗ = (3 − 1; 0 − (−2); 2 − 3) = (2; 2; −1).<br>\n                    • <strong>Phương trình tham số:</strong> {{SYS: x = 1 + 2t ;; y = −2 + 2t ;; z = 3 − t}} (t ∈ ℝ).<br>\n                    • <strong>Phương trình chính tắc:</strong> <span class=\"frac\"><span>x − 1</span><span>2</span></span> = <span class=\"frac\"><span>y + 2</span><span>2</span></span> = <span class=\"frac\"><span>z − 3</span><span>−1</span></span>.\n                "
      }
    ],
    "pitfalls": [
      "Đọc nhầm dấu điểm đi qua từ phương trình chính tắc: trong (x + 2)/3 thì x₀ = −2 (không phải +2!).",
      "Khi đề cho (1 − x)/2 thì hệ số của x là −1 nên phải đổi thành (x − 1)/(−2) để lấy đúng tọa độ a = −2 của VTCP."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Cẩm nang Hình học không gian Oxyz Toán 12",
        "note": "Phương trình mặt phẳng, đường thẳng, mặt cầu, góc & khoảng cách Oxyz",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 15: Phương trình đường thẳng trong không gian",
        "note": "Lý thuyết & bài tập SGK Toán 12 KNTT",
        "url": "https://vietjack.com/toan-12-kn/"
      }
    ]
  },
  "20": {
    "chapter": "Chương V • Phương pháp tọa độ trong không gian (Oxyz)",
    "code": "Bài 16",
    "title": "Công thức tính góc trong không gian",
    "summary": "Ba công thức tính góc giữa hai đường thẳng, góc giữa đường thẳng và mặt phẳng, và góc giữa hai mặt phẳng trong hệ tọa độ Oxyz.",
    "objectives": [
      "Nhớ chính xác giá trị góc giữa các đối tượng hình học luôn nằm trong [0°; 90°].",
      "Phân biệt khi nào dùng cos (đường–đường, mặt–mặt) và khi nào dùng sin (đường–mặt)."
    ],
    "sections": [
      {
        "heading": "Ba công thức tính góc trong Oxyz",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "1. Góc giữa 2 đường thẳng d₁, d₂ (VTCP u₁⃗, u₂⃗)",
                "expr": "cos(d₁, d₂) = <span class=\"frac\"><span>|u₁⃗ · u₂⃗|</span><span>|u₁⃗| · |u₂⃗|</span></span>",
                "note": "Có trị tuyệt đối ở tử số để góc ∈ [0°; 90°]."
              },
              {
                "name": "2. Góc giữa đường thẳng d (u⃗) và mặt phẳng (P) (n⃗)",
                "expr": "sin(d, (P)) = <span class=\"frac\"><span>|u⃗ · n⃗|</span><span>|u⃗| · |n⃗|</span></span>",
                "note": "ĐÂY LÀ SIN (không phải cos!), vì n⃗ vuông góc với (P)."
              },
              {
                "name": "3. Góc giữa 2 mặt phẳng (P), (Q) (VTPT n₁⃗, n₂⃗)",
                "expr": "cos((P), (Q)) = <span class=\"frac\"><span>|n₁⃗ · n₂⃗|</span><span>|n₁⃗| · |n₂⃗|</span></span>",
                "note": "Có trị tuyệt đối ở tử số nên góc ∈ [0°; 90°]."
              }
            ]
          },
          {
            "type": "callout",
            "variant": "tip",
            "label": "Mẹo ghi nhớ không bao giờ nhầm",
            "html": "\n                            • <strong>Cùng loại</strong> (đường–đường hoặc mặt–mặt) ⇒ dùng <strong>cos</strong>.<br>\n                            • <strong>Khác loại</strong> (đường–mặt) ⇒ dùng <strong>sin</strong>.<br>\n                            • Mọi công thức góc giữa đường/mặt trong Oxyz đều có <strong>giá trị tuyệt đối |...|</strong> trên tử!\n                        "
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 16",
        "question": "Tính góc giữa đường thẳng d có VTCP u⃗ = (1; 1; 0) và mặt phẳng (P): x + z − 1 = 0.",
        "solution": "\n                    • Mặt phẳng (P) có VTPT n⃗ = (1; 0; 1).<br>\n                    • Áp dụng công thức (đường – mặt ⇒ dùng <strong>sin</strong>):<br>\n                    &nbsp;&nbsp;sin(d, (P)) = <span class=\"frac\"><span>|1·1 + 1·0 + 0·1|</span><span>√(1²+1²+0²) · √(1²+0²+1²)</span></span> = <span class=\"frac\"><span>1</span><span>√2 · √2</span></span> = <span class=\"frac\"><span>1</span><span>2</span></span>.<br>\n                    • Suy ra góc giữa d và (P) bằng <strong>30°</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Nhầm dùng cos thay cho sin khi tính góc giữa đường thẳng và mặt phẳng (ví dụ trên nếu dùng nhầm cos sẽ ra 60° thay vì 30°!).",
      "Quên trị tuyệt đối khiến cos hoặc sin ra số âm (chỉ khi tính góc giữa 2 <em>vectơ</em> mới không có trị tuyệt đối)."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Cẩm nang Hình học không gian Oxyz Toán 12",
        "note": "Phương trình mặt phẳng, đường thẳng, mặt cầu, góc & khoảng cách Oxyz",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 16: Công thức tính góc trong không gian",
        "note": "Đầy đủ ví dụ & lời giải SGK Toán 12 KNTT",
        "url": "https://vietjack.com/toan-12-kn/"
      }
    ]
  },
  "21": {
    "chapter": "Chương V • Phương pháp tọa độ trong không gian (Oxyz)",
    "code": "Bài 17",
    "title": "Phương trình mặt cầu",
    "summary": "Viết phương trình mặt cầu dạng chính tắc và dạng khai triển; xác định tâm, bán kính và xét vị trí tương đối giữa mặt cầu với mặt phẳng.",
    "objectives": [
      "Đọc được tâm I và bán kính R từ cả hai dạng phương trình mặt cầu.",
      "Kiểm tra được điều kiện tồn tại mặt cầu a² + b² + c² − d > 0 từ dạng khai triển.",
      "Giải được bài toán viết PT mặt cầu tiếp xúc mặt phẳng hoặc nhận đoạn AB làm đường kính."
    ],
    "sections": [
      {
        "heading": "Hai dạng phương trình mặt cầu trong Oxyz",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "1. Dạng chính tắc (Tâm I(a; b; c), bán kính R > 0)",
                "expr": "(x − a)² + (y − b)² + (z − c)² = R²",
                "note": "Nhớ lấy căn bậc hai của vế phải để ra R!"
              },
              {
                "name": "2. Dạng khai triển",
                "expr": "x² + y² + z² − 2ax − 2by − 2cz + d = 0",
                "note": "Điều kiện là mặt cầu: a² + b² + c² − d > 0. Khi đó tâm I(a; b; c) và R = √(a² + b² + c² − d)."
              },
              {
                "name": "Mặt cầu tiếp xúc mặt phẳng (P)",
                "expr": "R = d(I, (P))",
                "note": "Nếu d(I, (P)) < R thì (P) cắt mặt cầu theo đường tròn bán kính r = √(R² − d²)."
              }
            ]
          },
          {
            "type": "diagram",
            "kind": "oxyz-sphere",
            "title": "Mặt cầu (S) tâm I và bán kính R trong không gian Oxyz"
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 17",
        "question": "Tìm tâm và bán kính của mặt cầu (S): x² + y² + z² − 4x + 6y − 2z − 2 = 0.",
        "solution": "\n                    • Chia hệ số của x, y, z cho (−2) ta được tâm: a = 2, b = −3, c = 1 ⇒ <strong>I(2; −3; 1)</strong>.<br>\n                    • Hệ số tự do d = −2.<br>\n                    • Bán kính: R = √(2² + (−3)² + 1² − (−2)) = √(4 + 9 + 1 + 2) = √16 = <strong>4</strong>.\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 17",
        "question": "Viết phương trình mặt cầu đường kính AB với A(1; 2; −3) và B(3; −4; 1).",
        "solution": "\n                    • Tâm I là trung điểm AB: I(<span class=\"frac\"><span>1+3</span><span>2</span></span>; <span class=\"frac\"><span>2−4</span><span>2</span></span>; <span class=\"frac\"><span>−3+1</span><span>2</span></span>) = <strong>I(2; −1; −1)</strong>.<br>\n                    • Bán kính R = IA = √[(1−2)² + (2+1)² + (−3+1)²] = √(1 + 9 + 4) = √14.<br>\n                    • Phương trình mặt cầu: <strong>(x − 2)² + (y + 1)² + (z + 1)² = 14</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Quên chia cho (−2) các hệ số trước x, y, z khi tìm tâm từ phương trình khai triển (hoặc quên đổi dấu ở dạng chính tắc).",
      "Ghi nhầm R = vế phải (ví dụ R = 14 thay vì R = √14)."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Cẩm nang Hình học không gian Oxyz Toán 12",
        "note": "Phương trình mặt phẳng, đường thẳng, mặt cầu, góc & khoảng cách Oxyz",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 17: Phương trình mặt cầu (KNTT)",
        "note": "Lý thuyết & bài tập SGK Toán 12 Tập 2",
        "url": "https://vietjack.com/toan-12-kn/"
      }
    ]
  },
  "22": {
    "chapter": "Chương V • Tổng kết & Hệ thống hóa kiến thức",
    "code": "Ôn tập Chương V",
    "title": "Tổng hợp Chương V - Hình học tọa độ Oxyz",
    "summary": "Toàn bộ hệ thống công thức viết phương trình mặt phẳng, đường thẳng, mặt cầu, khoảng cách và tính góc trong Oxyz.",
    "objectives": [
      "Phân biệt rành mạch VTPT của mặt phẳng và VTCP của đường thẳng.",
      "Thành thạo bài toán phối hợp: hình chiếu lên mặt phẳng/đường thẳng, giao điểm đường–mặt, mặt phẳng cắt mặt cầu."
    ],
    "sections": [
      {
        "heading": "Bảng tổng kết công thức vàng Oxyz",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Đối tượng",
              "Vectơ đặc trưng",
              "Phương trình / Công thức"
            ],
            "rows": [
              [
                "Mặt phẳng (P)",
                "VTPT n⃗ = (A; B; C)",
                "A(x−x₀) + B(y−y₀) + C(z−z₀) = 0"
              ],
              [
                "Đường thẳng d",
                "VTCP u⃗ = (a; b; c)",
                "(x−x₀)/a = (y−y₀)/b = (z−z₀)/c"
              ],
              [
                "Mặt cầu (S)",
                "Tâm I(a;b;c), bán kính R",
                "(x−a)² + (y−b)² + (z−c)² = R²"
              ],
              [
                "Khoảng cách M → (P)",
                "VTPT n⃗",
                "|Ax₀+By₀+Cz₀+D| / √(A²+B²+C²)"
              ],
              [
                "Góc d & (P)",
                "u⃗ và n⃗",
                "sin φ = |u⃗·n⃗| / (|u⃗|·|n⃗|)"
              ]
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "Bài tập cuối chương V — SGK KNTT",
        "question": "Tìm tọa độ giao điểm H của đường thẳng d: <span class=\"frac\"><span>x − 1</span><span>2</span></span> = <span class=\"frac\"><span>y + 1</span><span>−1</span></span> = <span class=\"frac\"><span>z</span><span>1</span></span> với mặt phẳng (P): x + 2y − z + 3 = 0.",
        "solution": "\n                    • Tham số hóa điểm H ∈ d: H(1 + 2t; −1 − t; t).<br>\n                    • Thay vào (P): (1 + 2t) + 2(−1 − t) − t + 3 = 0 ⇔ 2 − t = 0 ⇔ t = 2.<br>\n                    • Suy ra <strong>H(5; −3; 2)</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Luôn kiểm tra vectơ kết quả có khác 0⃗ hay không trước khi kết luận là VTPT hoặc VTCP."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Cẩm nang Hình học không gian Oxyz Toán 12",
        "note": "Phương trình mặt phẳng, đường thẳng, mặt cầu, góc & khoảng cách Oxyz",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài tập cuối chương 5 Toán 12 KNTT",
        "note": "chi tiết toàn bộ bài tập cuối chương V",
        "url": "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-5-toan-12-ket-noi-tri-thuc.jsp"
      }
    ]
  },
  "23": {
    "chapter": "Chương VI • Xác suất có điều kiện",
    "code": "Bài 18",
    "title": "Xác suất có điều kiện",
    "summary": "Khái niệm xác suất có điều kiện P(A|B), công thức nhân xác suất cho hai biến cố bất kỳ, dấu hiệu nhận biết hai biến cố độc lập và cách tính bằng bảng thống kê / sơ đồ cây.",
    "objectives": [
      "Hiểu và tính đúng xác suất có điều kiện P(A|B) khi biết biến cố B đã xảy ra.",
      "Vận dụng thành thạo công thức nhân xác suất P(A ∩ B) = P(B)·P(A|B).",
      "Kiểm tra được tính độc lập của hai biến cố bằng P(A|B) = P(A) hoặc P(A ∩ B) = P(A)P(B)."
    ],
    "sections": [
      {
        "heading": "Định nghĩa xác suất có điều kiện và Công thức nhân",
        "blocks": [
          {
            "type": "callout",
            "variant": "definition",
            "label": "Định nghĩa (SGK KNTT)",
            "html": "\n                            Cho hai biến cố A và B với P(B) &gt; 0. Xác suất của biến cố A với điều kiện biến cố B đã xảy ra gọi là <strong>xác suất có điều kiện</strong>, kí hiệu là <strong>P(A|B)</strong>:<br>\n                            <p class=\"center-text highlight\">P(A|B) = <span class=\"frac\"><span>P(A ∩ B)</span><span>P(B)</span></span> = <span class=\"frac\"><span>n(A ∩ B)</span><span>n(B)</span></span></p>\n                        "
          },
          {
            "type": "formulas",
            "items": [
              {
                "name": "Công thức nhân xác suất",
                "expr": "P(A ∩ B) = P(B) · P(A|B) = P(A) · P(B|A)",
                "note": "Dùng rất nhiều khi lấy lần lượt các phần tử (không hoàn lại)."
              },
              {
                "name": "Biến cố đối có điều kiện",
                "expr": "P(Ā|B) = 1 − P(A|B)",
                "note": "Lưu ý chỉ lấy phần bù cho biến cố đứng TRƯỚC dấu gạch đứng '|'."
              },
              {
                "name": "Hai biến cố A, B độc lập",
                "expr": "P(A|B) = P(A) ⇔ P(A ∩ B) = P(A) · P(B)",
                "note": "Khi A, B độc lập, việc B xảy ra không làm thay đổi xác suất của A."
              }
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 18",
        "question": "Một hộp có 6 bi xanh và 4 bi đỏ. Lấy lần lượt 2 viên bi không hoàn lại. Tính xác suất để viên thứ hai lấy được màu đỏ, biết viên thứ nhất lấy được màu xanh.",
        "solution": "\n                    • Gọi A là biến cố viên 1 màu xanh, B là biến cố viên 2 màu đỏ.<br>\n                    • Khi viên 1 đã lấy màu xanh (không hoàn lại), trong hộp còn 5 bi xanh và 4 bi đỏ (tổng 9 bi).<br>\n                    • Do đó P(B|A) = <strong><span class=\"frac\"><span>4</span><span>9</span></span></strong>.\n                "
      },
      {
        "source": "SGK Toán 12 KNTT — Bài 18",
        "question": "Cho P(A) = 0,4; P(B) = 0,5 và P(A ∩ B) = 0,2. Tính P(A|B), P(B|A) và xét xem A, B có độc lập không.",
        "solution": "\n                    • P(A|B) = <span class=\"frac\"><span>P(A ∩ B)</span><span>P(B)</span></span> = <span class=\"frac\"><span>0,2</span><span>0,5</span></span> = <strong>0,4</strong>.<br>\n                    • P(B|A) = <span class=\"frac\"><span>P(A ∩ B)</span><span>P(A)</span></span> = <span class=\"frac\"><span>0,2</span><span>0,4</span></span> = <strong>0,5</strong>.<br>\n                    • Vì P(A|B) = 0,4 = P(A) (hoặc P(A)·P(B) = 0,2 = P(A ∩ B)) nên A và B <strong>độc lập</strong>.\n                "
      }
    ],
    "pitfalls": [
      "Nhầm mẫu số giữa P(A|B) (chia cho P(B)) và P(B|A) (chia cho P(A)): biến cố đứng SAU dấu '|' là điều kiện nằm ở mẫu!",
      "Công thức P(Ā|B) = 1 − P(A|B) ĐÚNG, nhưng P(A|B̄) ≠ 1 − P(A|B)!"
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Chuyên đề Xác suất có điều kiện & Công thức Bayes",
        "note": "Lý thuyết xác suất toàn phần, công thức Bayes và sơ đồ hình cây 2 giai đoạn",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 18: Xác suất có điều kiện (KNTT)",
        "note": "Lý thuyết & lời giải bài tập SGK Toán 12 Tập 2",
        "url": "https://vietjack.com/toan-12-kn/"
      },
      {
        "title": "ToanMath - Chuyên đề Xác suất có điều kiện GDPT 2018",
        "note": "Phân dạng bài tập sơ đồ cây & bảng thống kê",
        "url": "https://toanmath.com/toan-12"
      }
    ]
  },
  "24": {
    "chapter": "Chương VI • Xác suất có điều kiện",
    "code": "Bài 19",
    "title": "Công thức xác suất toàn phần và công thức Bayes",
    "summary": "Áp dụng công thức xác suất toàn phần và công thức Bayes qua sơ đồ hình cây 2 giai đoạn để giải các bài toán phân loại, kiểm định, y học, kỹ thuật.",
    "objectives": [
      "Vẽ được sơ đồ hình cây 2 giai đoạn cho bài toán xác suất.",
      "Tính đúng xác suất biến cố kết quả P(B) bằng công thức xác suất toàn phần.",
      "Tính đúng xác suất hậu nghiệm P(A|B) bằng công thức Bayes."
    ],
    "sections": [
      {
        "heading": "Công thức xác suất toàn phần & Công thức Bayes",
        "blocks": [
          {
            "type": "formulas",
            "items": [
              {
                "name": "Công thức xác suất toàn phần",
                "expr": "P(B) = P(A)·P(B|A) + P(Ā)·P(B|Ā)",
                "note": "Tổng xác suất đi qua 2 nhánh dẫn đến B trên sơ đồ cây (nhớ P(Ā) = 1 − P(A))."
              },
              {
                "name": "Công thức Bayes",
                "expr": "P(A|B) = <span class=\"frac\"><span>P(A) · P(B|A)</span><span>P(B)</span></span> = <span class=\"frac\"><span>P(A) · P(B|A)</span><span>P(A)·P(B|A) + P(Ā)·P(B|Ā)</span></span>",
                "note": "Dùng để suy ngược nguyên nhân A khi đã biết kết quả B xảy ra."
              }
            ]
          },
          {
            "type": "diagram",
            "kind": "bayes-tree",
            "title": "Sơ đồ hình cây 2 giai đoạn cho Xác suất toàn phần & Bayes"
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "SGK Toán 12 KNTT — Bài 19",
        "question": "Một nhà máy có 2 phân xưởng: Phân xưởng I sản xuất 70% sản phẩm (tỉ lệ phế phẩm 2%), Phân xưởng II sản xuất 30% sản phẩm (tỉ lệ phế phẩm 5%). Lấy ngẫu nhiên 1 sản phẩm. Tính xác suất lấy được phế phẩm; và nếu sản phẩm đó là phế phẩm, tính xác suất nó do Phân xưởng I sản xuất.",
        "solution": "\n                    • Gọi A: \"Sản phẩm của phân xưởng I\" ⇒ P(A) = 0,7; P(Ā) = 0,3.<br>\n                    • Gọi B: \"Sản phẩm là phế phẩm\" ⇒ P(B|A) = 0,02; P(B|Ā) = 0,05.<br>\n                    • <strong>Xác suất toàn phần:</strong><br>\n                    &nbsp;&nbsp;P(B) = 0,7 · 0,02 + 0,3 · 0,05 = 0,014 + 0,015 = <strong>0,029</strong>.<br>\n                    • <strong>Công thức Bayes:</strong><br>\n                    &nbsp;&nbsp;P(A|B) = <span class=\"frac\"><span>0,7 · 0,02</span><span>0,029</span></span> = <span class=\"frac\"><span>0,014</span><span>0,029</span></span> = <strong><span class=\"frac\"><span>14</span><span>29</span></span></strong> ≈ 0,483.\n                "
      }
    ],
    "pitfalls": [
      "Nhầm lẫn chiều điều kiện giữa P(B|A) (xác suất dương tính khi bị bệnh — độ nhạy) và P(A|B) (xác suất thực sự bị bệnh khi đã dương tính).",
      "Khi đề cho tỉ lệ phần trăm (2%, 5%) nhớ đổi đúng thành 0,02 và 0,05 (tránh nhầm 0,2 hoặc 0,5)."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Chuyên đề Xác suất có điều kiện & Công thức Bayes",
        "note": "Lý thuyết xác suất toàn phần, công thức Bayes và sơ đồ hình cây 2 giai đoạn",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài 19: Xác suất toàn phần & Công thức Bayes",
        "note": "Đầy đủ ví dụ y khoa, sản xuất chuẩn SGK KNTT",
        "url": "https://vietjack.com/toan-12-kn/"
      },
      {
        "title": "Loigiaihay - Toán 12 KNTT Chương VI",
        "note": "Hướng dẫn chi tiết bài tập xác suất",
        "url": "https://loigiaihay.com/toan-lop-12-ket-noi-tri-thuc-c1637.html"
      }
    ]
  },
  "25": {
    "chapter": "Chương VI • Tổng kết & Hệ thống hóa kiến thức",
    "code": "Ôn tập Chương VI",
    "title": "Tổng hợp Chương VI - Xác suất có điều kiện & Bayes",
    "summary": "Hệ thống hóa toàn bộ công thức Chương VI và chiến thuật vẽ sơ đồ cây giải nhanh bài toán xác suất thi THPT 2025–2026.",
    "objectives": [
      "Phân biệt đúng bài toán dùng P(A|B) trực tiếp, xác suất toàn phần và Bayes.",
      "Thành thạo kiểm tra tổng xác suất các nhánh từ một đỉnh trên sơ đồ cây luôn bằng 1."
    ],
    "sections": [
      {
        "heading": "Bảng tóm tắt công thức Chương VI",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Công thức",
              "Biểu thức",
              "Khi nào dùng?"
            ],
            "rows": [
              [
                "Xác suất có điều kiện",
                "P(A|B) = P(A∩B)/P(B)",
                "Biết B đã xảy ra, tính xác suất A"
              ],
              [
                "Công thức nhân",
                "P(A∩B) = P(A)·P(B|A)",
                "Tính xác suất cả A và B cùng xảy ra"
              ],
              [
                "Xác suất toàn phần",
                "P(B) = P(A)P(B|A) + P(Ā)P(B|Ā)",
                "Tính xác suất kết quả qua nhiều nhánh"
              ],
              [
                "Công thức Bayes",
                "P(A|B) = P(A)P(B|A) / P(B)",
                "Biết kết quả B, tính ngược xác suất nguyên nhân A"
              ]
            ]
          }
        ]
      }
    ],
    "examples": [
      {
        "source": "Bài tập cuối chương VI — SGK KNTT",
        "question": "Một xét nghiệm nhanh cho kết quả dương tính với 95% người mắc bệnh và cho kết quả dương tính giả với 4% người không mắc bệnh. Biết tỉ lệ người mắc bệnh trong cộng đồng là 1%. Nếu một người xét nghiệm dương tính, xác suất người đó thực sự mắc bệnh là bao nhiêu (làm tròn đến hàng phần trăm)?",
        "solution": "\n                    • Gọi M: \"người mắc bệnh\" ⇒ P(M) = 0,01; P(M̄) = 0,99.<br>\n                    • Gọi D: \"xét nghiệm dương tính\" ⇒ P(D|M) = 0,95; P(D|M̄) = 0,04.<br>\n                    • P(D) = 0,01 · 0,95 + 0,99 · 0,04 = 0,0095 + 0,0396 = 0,0491.<br>\n                    • Theo Bayes: P(M|D) = <span class=\"frac\"><span>0,0095</span><span>0,0491</span></span> ≈ <strong>0,19</strong> (19%).\n                "
      }
    ],
    "pitfalls": [
      "Luôn kiểm tra lại các nhánh xuất phát từ cùng một nút trên sơ đồ cây xem tổng xác suất đã bằng 1 hay chưa."
    ],
    "references": [
      {
        "title": "Tailieuonthi.org - Chuyên đề Xác suất có điều kiện & Công thức Bayes",
        "note": "Lý thuyết xác suất toàn phần, công thức Bayes và sơ đồ hình cây 2 giai đoạn",
        "url": "https://tailieuonthi.org/"
      },
      {
        "title": "VietJack - Bài tập cuối chương 6 Toán 12 KNTT",
        "note": "chi tiết toàn bộ bài tập cuối chương VI",
        "url": "https://vietjack.com/toan-12-kn/bai-tap-cuoi-chuong-6-toan-12-ket-noi-tri-thuc.jsp"
      }
    ]
  }
};
