// Ngân hàng bài tập Chương 1 Toán 12 nguồn SGK Kết nối tri thức & VietJack
export const CH1_EXERCISES = {
  "1-1": [
    {
      "question": "Cho hàm số y = f(x) có đồ thị như hình vẽ. Hàm số đã cho đồng biến trên khoảng nào?",
      "answers": [
        "(1;2)",
        "(-2;2)",
        "(0;2)",
        "(-1;1)"
      ],
      "explain": "- Xét trên khoảng (-2;2) đồ thị có đoạn hướng đi lên là hàm số đồng biến và có đoạn hướng đi xuống là hàm số nghịch biến nên loại. - Xét trên khoảng (0;2) đồ thị có đoạn hướng đi xuống là hàm số nghịch biến và có đoạn hướng đi lên là hàm số đồng biến nên loại. - Xét trên khoảng (-1;1) đồ thị có hướng đi xuống là hàm số nghịch biến nên loại. - Xét trên khoảng (1;2) đồ thị có hướng đi lên là hàm số đồng biến nên chọn.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số bậc ba",
        "params": {
          "tag": "Đồ thị hàm số bậc ba",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 340\">\n  <rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/>\n  <defs>\n    <pattern id=\"grid\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\">\n      <path d=\"M 20 0 L 0 0 0 20\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    </pattern>\n  </defs>\n  <rect width=\"320\" height=\"340\" fill=\"url(#grid)\"/>\n  \n  <!-- Axes -->\n  <path d=\"M 140 320 L 140 20\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/>\n  <path d=\"M 20 230 L 305 230\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/>\n  \n  <defs>\n    <marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 0 L 10 5 L 0 10 z\" fill=\"#334155\"/>\n    </marker>\n  </defs>\n\n  <!-- Labels -->\n  <text x=\"155\" y=\"25\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\">y</text>\n  <text x=\"300\" y=\"250\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\">x</text>\n  <text x=\"122\" y=\"248\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">O</text>\n  \n  <!-- Axis ticks and numbers -->\n  <circle cx=\"80\" cy=\"230\" r=\"3\" fill=\"#000\"/>\n  <text x=\"72\" y=\"250\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">-2</text>\n  \n  <circle cx=\"110\" cy=\"230\" r=\"3\" fill=\"#000\"/>\n  <text x=\"102\" y=\"250\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">-1</text>\n  \n  <circle cx=\"200\" cy=\"230\" r=\"3\" fill=\"#000\"/>\n  <text x=\"197\" y=\"250\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">1</text>\n\n  <circle cx=\"260\" cy=\"230\" r=\"3\" fill=\"#000\"/>\n  <text x=\"257\" y=\"250\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">2</text>\n\n  <circle cx=\"140\" cy=\"70\" r=\"3\" fill=\"#000\"/>\n  <text x=\"152\" y=\"75\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">3</text>\n\n  <circle cx=\"140\" cy=\"290\" r=\"3\" fill=\"#000\"/>\n  <text x=\"152\" y=\"295\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">-1</text>\n\n  <!-- Right angle mark -->\n  <polyline points=\"130,230 130,220 140,220\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1\"/>\n\n  <!-- Graph Curve: y = x^3 - 3x + 1 shifted/scaled roughly to match image -->\n  <!-- Local max at x = -1, y = 3 (approx) -> pixel (110, 70) -->\n  <!-- Local min at x = 1, y = -1 (approx) -> pixel (200, 290) -->\n  <path d=\"M 40 330 C 50 250, 70 80, 110 70 C 150 60, 160 250, 200 290 C 240 330, 245 100, 255 30\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"3\"/>\n</svg>"
        }
      }
    },
    {
      "question": "Cho hàm số y = f(x) có đồ thị như hình vẽ bên. Hàm số đã cho đồng biến trên khoảng nào dưới đây?",
      "answers": [
        "(−1; 0)",
        "(0; 1)",
        "(−∞; 1)",
        "(−1; 1)"
      ],
      "explain": "Quan sát đồ thị ta thấy đồ thị đi lên trong các khoảng (-1;0)và (1; + ∞). Vậy hàm số đồng biến trên các khoảng (-1;0) và (1; + ∞).",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số bậc bốn trùng phương",
        "params": {
          "tag": "Đồ thị hàm số bậc bốn trùng phương",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g stroke=\"#e2e8f0\" stroke-width=\"1\"><line x1=\"0\" y1=\"20\" x2=\"360\" y2=\"20\"/><line x1=\"0\" y1=\"40\" x2=\"360\" y2=\"40\"/><line x1=\"0\" y1=\"60\" x2=\"360\" y2=\"60\"/><line x1=\"0\" y1=\"80\" x2=\"360\" y2=\"80\"/><line x1=\"0\" y1=\"100\" x2=\"360\" y2=\"100\"/><line x1=\"0\" y1=\"120\" x2=\"360\" y2=\"120\"/><line x1=\"0\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"0\" y1=\"160\" x2=\"360\" y2=\"160\"/><line x1=\"0\" y1=\"180\" x2=\"360\" y2=\"180\"/><line x1=\"0\" y1=\"200\" x2=\"360\" y2=\"200\"/><line x1=\"20\" y1=\"0\" x2=\"20\" y2=\"220\"/><line x1=\"40\" y1=\"0\" x2=\"40\" y2=\"220\"/><line x1=\"60\" y1=\"0\" x2=\"60\" y2=\"220\"/><line x1=\"80\" y1=\"0\" x2=\"80\" y2=\"220\"/><line x1=\"100\" y1=\"0\" x2=\"100\" y2=\"220\"/><line x1=\"120\" y1=\"0\" x2=\"120\" y2=\"220\"/><line x1=\"140\" y1=\"0\" x2=\"140\" y2=\"220\"/><line x1=\"160\" y1=\"0\" x2=\"160\" y2=\"220\"/><line x1=\"180\" y1=\"0\" x2=\"180\" y2=\"220\"/><line x1=\"200\" y1=\"0\" x2=\"200\" y2=\"220\"/><line x1=\"220\" y1=\"0\" x2=\"220\" y2=\"220\"/><line x1=\"240\" y1=\"0\" x2=\"240\" y2=\"220\"/><line x1=\"260\" y1=\"0\" x2=\"260\" y2=\"220\"/><line x1=\"280\" y1=\"0\" x2=\"280\" y2=\"220\"/><line x1=\"300\" y1=\"0\" x2=\"300\" y2=\"220\"/><line x1=\"320\" y1=\"0\" x2=\"320\" y2=\"220\"/><line x1=\"340\" y1=\"0\" x2=\"340\" y2=\"220\"/></g><g stroke=\"#000000\" stroke-width=\"1.5\"><line x1=\"10\" y1=\"90\" x2=\"350\" y2=\"90\"/><polygon points=\"350,90 342,86 342,94\" fill=\"#000000\"/><line x1=\"180\" y1=\"210\" x2=\"180\" y2=\"10\"/><polygon points=\"180,10 176,18 184,18\" fill=\"#000000\"/></g><text x=\"350\" y=\"105\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-style=\"italic\" fill=\"#000000\">x</text><text x=\"190\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-style=\"italic\" fill=\"#000000\">y</text><text x=\"130\" y=\"105\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-style=\"italic\" fill=\"#000000\">O</text><circle cx=\"80\" cy=\"90\" r=\"2\" fill=\"#000000\"/><text x=\"90\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#000000\">-1</text><circle cx=\"260\" cy=\"90\" r=\"2\" fill=\"#000000\"/><text x=\"270\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#000000\">1</text><text x=\"195\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#000000\">-1</text><circle cx=\"180\" cy=\"130\" r=\"2\" fill=\"#000000\"/><text x=\"195\" y=\"175\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#000000\">-2</text><circle cx=\"180\" cy=\"210\" r=\"2\" fill=\"#000000\"/><path d=\"M 18 10 C 60 10, 70 200, 80 200 C 95 200, 150 130, 180 130 C 210 130, 265 200, 280 200 C 290 200, 300 10, 342 10\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polyline points=\"180,90 200,90 200,70\" fill=\"none\" stroke=\"#000\" stroke-width=\"1\"/></svg>"
        }
      }
    },
    {
      "question": "Cho hàm số y = x³ + 3x²-9x + 15. Khẳng định nào sau đây là khẳng định sai?",
      "answers": [
        "Hàm số đồng biến trên ℝ",
        "Hàm số nghịch biến trên khoảng (-3;1)",
        "Hàm số đồng biến trên (-9;-5)",
        "Hàm số đồng biến trên (5; + ∞)"
      ],
      "explain": "Tập xác định: D = ℝ Ta có y^' = 3x² + 6x-9;y^' = 0 ⇔ ({ x = 1 | x = -3 }). Bảng biến thiên: Kết luận: Hàm số đồng biến trên các khoảng: (-∞;-3),(1; + ∞). Hàm số nghịch biến trên khoảng (-3;1)."
    }
  ],
  "1-2": [
    {
      "question": "Chọn mệnh đề đúng về hàm số y = (2x-1)/(x + 2) .",
      "answers": [
        "Hàm số đồng biến trên từng khoảng xác định của nó",
        "Hàm số nghịch biến trên từng khoảng xác định của nó",
        "Hàm số đồng biến trên tập xác định của nó",
        "Hàm số nghịch biến trên tập xác định của nó"
      ],
      "explain": "Tập xác định:D = ℝ\\(-2). Ta có: y^' = (5)/((x + 2)²)>0,∀x ≠ -2. Nên hàm số đồng biến trên từng khoảng xác định của nó. Bảng biến thiên:"
    },
    {
      "question": "Hàm số nghịch biến khi y = -x³ + 3x² + 1 thuộc khoảng nào sau đây?",
      "answers": [
        "(-∞;0) và (2; + ∞)",
        "(0;2)",
        "(0; + ∞)",
        "(-∞;2)"
      ],
      "explain": "Ta có:y ' = − 3 x 2 + 6 x"
    },
    {
      "question": "Cho hàm số y = x²(3-x). Mệnh đề nào sau đây là đúng?",
      "answers": [
        "Hàm số đã cho đồng biến trên khoảng (0;2)",
        "Hàm số đã cho đồng biến trên khoảng (-∞;0)",
        "Hàm số đã cho đồng biến trên khoảng (2; + ∞)",
        "Hàm số đã cho đồng biến trên khoảng (-∞;3)"
      ],
      "explain": "Ta có y = -x³ + 3x²;y^' = -3x² + 6x;. Bảng biến thiên: Vậy hàm số đã cho đồng biến trên (0;2). III. Vận dụng"
    }
  ],
  "2-1": [
    {
      "question": "Cho hàm số f(x) xác định, liên tục trên R và có bảng biến thiên sau: Giá trị nhỏ nhất của hàm số bằng :",
      "answers": [
        "1/3",
        "-1",
        "3",
        "1"
      ],
      "explain": "Dựa vào bảng biến thiên min(ℝ)f(x) = f(1) = 1/3.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng biến thiên của hàm số",
        "params": {
          "tag": "Bảng biến thiên của hàm số",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 210\">\n  <rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/>\n  <line x1=\"60\" y1=\"10\" x2=\"60\" y2=\"195\" stroke=\"#000000\" stroke-width=\"1.5\"/>\n  <line x1=\"10\" y1=\"45\" x2=\"445\" y2=\"45\" stroke=\"#000000\" stroke-width=\"1.5\"/>\n  <line x1=\"10\" y1=\"85\" x2=\"445\" y2=\"85\" stroke=\"#000000\" stroke-width=\"1.5\"/>\n  <text x=\"32\" y=\"32\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\">x</text>\n  <text x=\"16\" y=\"70\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\">f'(x)</text>\n  <text x=\"16\" y=\"145\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\">f(x)</text>\n  <text x=\"108\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"16\">-&#x221E;</text>\n  <text x=\"245\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"16\">-1</text>\n  <text x=\"380\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"16\">1</text>\n  <text x=\"480\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"16\" visibility=\"hidden\">+&#x221E;</text>\n  <text x=\"425\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"16\">+&#x221E;</text>\n  <text x=\"175\" y=\"72\" font-family=\"Arial, sans-serif\" font-size=\"18\">+</text>\n  <text x=\"260\" y=\"72\" font-family=\"Arial, sans-serif\" font-size=\"18\">0</text>\n  <text x=\"310\" y=\"72\" font-family=\"Arial, sans-serif\" font-size=\"18\">-</text>\n  <text x=\"395\" y=\"72\" font-family=\"Arial, sans-serif\" font-size=\"18\">0</text>\n  <text x=\"442\" y=\"72\" font-family=\"Arial, sans-serif\" font-size=\"18\">+</text>\n  <text x=\"74\" y=\"130\" font-family=\"Arial, sans-serif\" font-size=\"16\">1</text>\n  <text x=\"275\" y=\"98\" font-family=\"Arial, sans-serif\" font-size=\"16\">3</text>\n  <text x=\"333\" y=\"173\" font-family=\"Arial, sans-serif\" font-size=\"22\">1</text>\n  <line x1=\"327\" y1=\"160\" x2=\"345\" y2=\"160\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n  <text x=\"333\" y=\"188\" font-family=\"Arial, sans-serif\" font-size=\"22\">3</text>\n  <text x=\"425\" y=\"130\" font-family=\"Arial, sans-serif\" font-size=\"16\">1</text>\n  <line x1=\"93\" y1=\"120\" x2=\"260\" y2=\"90\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n  <polygon points=\"260,90 252,91 254,98\" fill=\"#000000\"/>\n  <line x1=\"294\" y1=\"104\" x2=\"322\" y2=\"150\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n  <polygon points=\"322,150 314,147 319,143\" fill=\"#000000\"/>\n  <line x1=\"350\" y1=\"162\" x2=\"410\" y2=\"130\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n  <polygon points=\"410,130 402,130 405,137\" fill=\"#000000\"/>\n</svg>"
        }
      }
    },
    {
      "question": "Cho hàm số f(x) có bảng biến thiên như sau: Khẳng định nào sau đây đúng?",
      "answers": [
        "Hàm số có GTNN bằng 0",
        "Hàm số không có GTLN và GTNN",
        "Hàm số có GTLN và không có GTNN",
        "Hàm số có GTLN bằng 3"
      ],
      "explain": "Dựa vào bảng biến thiên ta có hàm số có GTNN bằng 0.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng biến thiên hàm số",
        "params": {
          "tag": "Bảng biến thiên hàm số",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 180\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><line x1=\"50\" y1=\"30\" x2=\"580\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"50\" y1=\"75\" x2=\"580\" y2=\"75\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"75\" y1=\"10\" x2=\"75\" y2=\"150\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><text x=\"60\" y=\"55\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">x</text><text x=\"60\" y=\"102\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">y'</text><text x=\"60\" y=\"145\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">y</text><text x=\"100\" y=\"55\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">-\\infty</text><text x=\"265\" y=\"55\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">-1</text><text x=\"405\" y=\"55\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">0</text><text x=\"505\" y=\"55\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">1</text><text x=\"545\" y=\"45\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">+\\infty</text><text x=\"200\" y=\"102\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">-</text><text x=\"270\" y=\"102\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">0</text><text x=\"335\" y=\"102\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">+</text><text x=\"405\" y=\"102\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">0</text><text x=\"455\" y=\"102\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">-</text><text x=\"505\" y=\"102\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">0</text><text x=\"545\" y=\"102\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">+</text><text x=\"100\" y=\"135\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">+\\infty</text><path d=\"M 135 130 L 260 160\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><polygon points=\"260,160 250,154 253,163\" fill=\"#0f172a\"/><text x=\"275\" y=\"165\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">0</text><path d=\"M 290 160 L 390 135\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><polygon points=\"390,135 381,133 384,142\" fill=\"#0f172a\"/><text x=\"405\" y=\"140\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">3</text><path d=\"M 425 140 L 515 160\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><polygon points=\"515,160 505,158 508,167\" fill=\"#0f172a\"/><text x=\"525\" y=\"165\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">0</text><path d=\"M 535 160 L 565 135\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><polygon points=\"565,135 556,137 559,145\" fill=\"#0f172a\"/><text x=\"570\" y=\"135\" font-size=\"16\" font-family=\"Arial\" fill=\"#0f172a\">+\\infty</text></svg>"
        }
      }
    },
    {
      "question": "Cho hàm số f(x) liên tục trên đoạn [-1; 3] và có bảng biến thiên như sau. Giá trị lớn nhất của hàm số f(x) liên tục trên đoạn [-1; 3] bằng",
      "answers": [
        "f(0)",
        "f(-1)",
        "f(3)",
        "f(2)"
      ],
      "explain": "Dựa vào bảng biến thiên ta có giá trị lớn nhất của hàm số f(x) liên tục trên đoạn bằngf(0) II. Thông hiểu",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng biến thiên của hàm số",
        "params": {
          "tag": "Bảng biến thiên của hàm số",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 180\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><line x1=\"10\" y1=\"35\" x2=\"440\" y2=\"35\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"10\" y1=\"75\" x2=\"440\" y2=\"75\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"80\" y1=\"10\" x2=\"80\" y2=\"170\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"40\" y=\"25\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#0f172a\">x</text><text x=\"35\" y=\"58\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#0f172a\">y'</text><text x=\"35\" y=\"130\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#0f172a\">y</text><text x=\"95\" y=\"25\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">-1</text><text x=\"215\" y=\"25\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">0</text><text x=\"310\" y=\"25\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">2</text><text x=\"420\" y=\"25\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">3</text><text x=\"150\" y=\"58\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">+</text><text x=\"216\" y=\"58\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">0</text><text x=\"260\" y=\"58\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">-</text><text x=\"311\" y=\"58\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">0</text><text x=\"365\" y=\"58\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">+</text><text x=\"95\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">0</text><text x=\"225\" y=\"105\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">5</text><text x=\"315\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">1</text><text x=\"420\" y=\"105\" font-family=\"Arial, sans-serif\" font-size=\"15\" fill=\"#0f172a\">4</text><line x1=\"105\" y1=\"150\" x2=\"210\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"210,115 202,117 206,122\" fill=\"#1e293b\"/><line x1=\"240\" y1=\"115\" x2=\"305\" y2=\"150\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"305,150 301,143 297,149\" fill=\"#1e293b\"/><line x1=\"325\" y1=\"150\" x2=\"410\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"410,115 402,117 406,122\" fill=\"#1e293b\"/></svg>"
        }
      }
    },
    {
      "question": "[-3; 1]",
      "answers": [
        "6",
        "2",
        "8",
        "4"
      ],
      "explain": "."
    },
    {
      "question": "Tìm giá trị lớn nhất M và giá trị nhỏ nhất m của hàm số y = x⁴ - 8x² + 3 trên đoạn [-1; 1]",
      "answers": [
        "M = 3; m = -4",
        "M = -3; m = -13",
        "M = -3; m = -4",
        "M = 3; m = -13"
      ],
      "explain": "Ta có y' = 4x³ – 16x; y' = 0 ⇔ x = 0 (vì chỉ tìm x ∈ (−1; 1)). Có y(0) = 3; y(1) = −4; y(−1) = −4. Do đó M = 3 và m = −4.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đoạn trừ một đến một",
        "params": {
          "tag": "Đoạn trừ một đến một",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 70\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"60\" y=\"42\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-size=\"24\" font-weight=\"bold\" fill=\"#000000\">[-1;1]</text></svg>"
        }
      }
    }
  ],
  "2-2": [
    {
      "question": "Giá trị lớn nhất và nhỏ nhất của hàm số y = x³-12x + 1 trên đoạn [-2; 3] lần lượt là :",
      "answers": [
        "17;-15",
        "-15;17",
        "10;-26",
        "6;-26"
      ],
      "explain": "Ta có y' = 3x² – 12 = 0 ⇔ x = 2 hoặc x = −2. Ta có y(−2) = 17; y (2) = −15; y(3) = −8. Vậy giá trị nhỏ nhất của hàm số là −15 và giá trị lớn nhất của hàm số là 17.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đoạn [-2; 3] của hàm số",
        "params": {
          "tag": "Đoạn [-2; 3] của hàm số",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"180\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"48\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">[-2; 3]</text></svg>"
        }
      }
    },
    {
      "question": "Tìm giá trị lớn nhất của hàm số f(x) = (x - 2)/(x + 1) trên đoạn [0; 2].",
      "answers": [
        "0",
        "Không tồn tại",
        "2",
        "-2"
      ],
      "explain": "Xét trên đoạn (0;2), ta có f'(x) = (3)/((x + 1)²)>0. III. Vận dụng",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đoạn 0 đến 2",
        "params": {
          "tag": "Đoạn 0 đến 2",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 80\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"80\" y=\"48\" font-family=\"Arial, sans-serif\" font-size=\"24\" text-anchor=\"middle\" fill=\"#0f172a\">[0; 2].</text></svg>"
        }
      }
    },
    {
      "question": "Cho hàm số y = (x + m)/(x-2)thỏa mãn min((3;5))y = 4. Mệnh đề nào dưới đây đúng",
      "answers": [
        "m>5",
        "4 ≤ m ≤ 5",
        "2 ≤ m",
        "m"
      ],
      "explain": "Hàm số y = (x + m)/(x-2) xác định và liên tục trên. Ta có y^' = (-2-m)/((x-2)²) + Xét.− 2 − m > 0 ⇔ m Khi đó hàm số đồng biến trên. + Xét − 2 − m − 2 * *. Khi đó hàm số nghịch biến trên. Vậy m = 7>5."
    },
    {
      "question": "Cho hàm số y = f(x) liên tục trên đoạn [-2; 2] và có đồ thị trên đoạn như sau: Tìm giá trị lớn nhất của hàm số f(x) trên đoạn [-2; 2].",
      "answers": [
        "A",
        "0",
        "1",
        "2"
      ],
      "explain": "Đáp số đúng: A."
    },
    {
      "question": "Cho hàm số y = f(x) có đồ thị như hình vẽ. Gọi M, m lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số y = 3/2 * f(x/2) trên đoạn [0; 2]. Tính M + m.",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 1: Tính đơn điệu và cực trị của hàm số Trắc nghiệm Toán 12 Bài 3: Đường tiệm cận của đồ thị hàm số Trắc nghiệm Toán 12 Bài 4: Khảo sát sự biến thiên và vẽ đồ thị của hàm số Trắc nghiệm Toán 12 Bài 5: Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn Trắc nghiệm tổng hợp Toán 12 Chương 1 Trắc nghiệm Toán 12 Bài 6: Vectơ trong không gian Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số bậc ba",
        "params": {
          "tag": "Đồ thị hàm số bậc ba",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><line x1=\"40\" y1=\"130\" x2=\"330\" y2=\"130\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"330,126 340,130 330,134\" fill=\"#1e293b\"/><line x1=\"130\" y1=\"20\" x2=\"130\" y2=\"200\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"126,20 130,10 134,20\" fill=\"#1e293b\"/><text x=\"145\" y=\"25\" font-size=\"12\" fill=\"#0f172a\">y</text><text x=\"345\" y=\"135\" font-size=\"12\" fill=\"#0f172a\">x</text><text x=\"142\" y=\"145\" font-size=\"12\" fill=\"#0f172a\">O</text><text x=\"145\" y=\"65\" font-size=\"11\" fill=\"#0f172a\">2</text><text x=\"123\" y=\"182\" font-size=\"11\" fill=\"#0f172a\">-2</text><text x=\"198\" y=\"145\" font-size=\"11\" fill=\"#0f172a\">1</text><text x=\"247\" y=\"145\" font-size=\"11\" fill=\"#0f172a\">2</text><line x1=\"130\" y1=\"65\" x2=\"127\" y2=\"65\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"130\" y1=\"182\" x2=\"130\" y2=\"185\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"198\" y1=\"130\" x2=\"198\" y2=\"134\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"247\" y1=\"130\" x2=\"247\" y2=\"134\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"130\" y1=\"182\" x2=\"247\" y2=\"182\" stroke=\"#64748b\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"247\" y1=\"130\" x2=\"247\" y2=\"182\" stroke=\"#64748b\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><path d=\"M 75 200 C 95 100 110 50 130 65 C 160 90 200 170 247 182 C 270 188 290 120 310 10\" fill=\"none\" stroke=\"#166534\" stroke-width=\"2\"/></svg>"
        }
      }
    }
  ],
  "3-1": [
    {
      "question": "Cho hàm số y = f(x) có đồ thị như hình vẽ. Đồ thị hàm số đã cho có tiệm cận đứng bằng",
      "answers": [
        "x = 1",
        "x = −1",
        "x = 0",
        "y = −1"
      ],
      "explain": "Từ đồ thị hàm số ta thấy: hàm số đã cho có một tiệm cận đứng x = 1.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số phân thức hữu tỉ",
        "params": {
          "tag": "Đồ thị hàm số phân thức hữu tỉ",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><path d=\"M 30 100 L 340 100 M 330 96 L 340 100 L 330 104\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1\"/><path d=\"M 150 200 L 150 20 M 146 30 L 150 20 L 154 30\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1\"/><path d=\"M 190 20 L 190 200\" fill=\"none\" stroke=\"#f87171\" stroke-width=\"1\"/><path d=\"M 30 130 L 340 130\" fill=\"none\" stroke=\"#f87171\" stroke-width=\"1\"/><circle cx=\"150\" cy=\"100\" r=\"2\" fill=\"#000000\"/><circle cx=\"150\" cy=\"130\" r=\"2\" fill=\"#000000\"/><circle cx=\"150\" cy=\"160\" r=\"2\" fill=\"#000000\"/><circle cx=\"210\" cy=\"100\" r=\"2\" fill=\"#000000\"/><circle cx=\"270\" cy=\"100\" r=\"2\" fill=\"#000000\"/><text x=\"138\" y=\"110\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"12\">O</text><text x=\"138\" y=\"134\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"11\">−1</text><text x=\"132\" y=\"164\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"11\">−2</text><text x=\"182\" y=\"112\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"11\">1</text><text x=\"212\" y=\"112\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"11\">2</text><text x=\"345\" y=\"105\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-style=\"italic\" font-size=\"12\">x</text><text x=\"138\" y=\"18\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-style=\"italic\" font-size=\"12\">y</text><path d=\"M 30 140 Q 140 145 150 180 L 150 220\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><path d=\"M 340 120 Q 210 115 198 20 L 196 10\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\"/></svg>"
        }
      }
    },
    {
      "question": "Cho hàm số y = (x + 1)/(x - 2). Khẳng định nào sau đây đúng?",
      "answers": [
        "Đồ thị hàm số có hai đường tiệm cận",
        "Hàm số nghịch biến trên ℝ \\setminus \\{2\\}",
        "Hàm số có một cực trị",
        "Giao điểm của đồ thị và trục tung là (-1; 0)"
      ],
      "explain": "lim(x → ±∞)y = 1 nên y= 1 là tiệm cận ngang. lim(x → 2⁺)y = + ∞,lim(x → 2⁻)y = -∞ nên x=2 là tiệm cận đứng. Do đó đồ thị hàm số có hai đường tiệm cận.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Tập xác định R trừ 2",
        "params": {
          "tag": "Tập xác định R trừ 2",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"180\" y=\"120\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"24\" text-anchor=\"middle\">\\(\\mathbb{R} \\setminus \\{2\\}\\)</text></svg>"
        }
      }
    },
    {
      "question": "Cho hàm số y = (2x + 1)/(x-2). Khẳng định nào dưới đây là đúng?",
      "answers": [
        "Đồ thị hàm số có tiệm cận đứng là x=2",
        "Hàm số có cực trị",
        "Đồ thị hàm số đi qua điểm A(1;3)",
        "Hàm số nghịch biến trên (-∞;2)∪(2; + ∞)"
      ],
      "explain": "Ta có lim(x → 2⁺)y = + ∞,lim(x → 2⁻)y = -∞ nên x=2 là tiệm cận đứng."
    },
    {
      "question": "Cho hàm số y = f(x) có đồ thị như hình vẽ. Đồ thị hàm số đã cho có bao nhiêu đường tiệm cận?",
      "answers": [
        "2",
        "4",
        "1",
        "3"
      ],
      "explain": "Từ đồ thị hàm số ta thấy: hàm số đã cho có một đường tiệm cận đứng và một tiệm cận xiên.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số chứa các tiệm cận",
        "params": {
          "tag": "Đồ thị hàm số chứa các tiệm cận",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 360\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(180, 180)\"><line x1=\"-150\" y1=\"0\" x2=\"150\" y2=\"0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"150,-4 160,0 150,4\" fill=\"#1e293b\"/><line x1=\"0\" y1=\"150\" x2=\"0\" y2=\"-150\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"-4,-150 0,-160 4,-150\" fill=\"#1e293b\"/><text x=\"145\" y=\"18\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">x</text><text x=\"10\" y=\"-140\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">y</text><text x=\"-10\" y=\"15\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">O</text><text x=\"-6\" y=\"-5\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">1</text><text x=\"20\" y=\"-115\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">5</text><text x=\"20\" y=\"-90\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">4</text><text x=\"-25\" y=\"-65\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">-3</text><text x=\"-25\" y=\"90\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">-4</text><text x=\"12\" y=\"-5\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">1</text><text x=\"-15\" y=\"20\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\">-1</text><line x1=\"-65\" y1=\"0\" x2=\"-65\" y2=\"-90\" stroke=\"#1e293b\" stroke-dasharray=\"3,3\"/><line x1=\"-65\" y1=\"-90\" x2=\"0\" y2=\"-90\" stroke=\"#1e293b\" stroke-dasharray=\"3,3\"/><line x1=\"45\" y1=\"0\" x2=\"45\" y2=\"-90\" stroke=\"#1e293b\" stroke-dasharray=\"3,3\"/><line x1=\"0\" y1=\"-90\" x2=\"45\" y2=\"-90\" stroke=\"#1e293b\" stroke-dasharray=\"3,3\"/><line x1=\"0\" y1=\"-110\" x2=\"-145\" y2=\"35\" stroke=\"#1e293b\" stroke-width=\"1\"/><path d=\"M-140,130 C-90,130 -40,110 -15,160\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M-5,200 C-5,140 -3,110 -2,0\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M-2,0 C-2,-30 -1,-100 20,-115\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M20,-115 C50,-130 90,-120 135,-140\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/></g></svg>"
        }
      }
    },
    {
      "question": "Đồ thị hàm số y = (2x-1)/(x + 3) có một đường tiệm cận ngang là",
      "answers": [
        "y= 2",
        "x= 3",
        "x= -3",
        "y= -2"
      ],
      "explain": "Ta có: lim(x → + ∞)(2x-1)/(x + 3) = 2;lim(x → -∞)(2x-1)/(x + 3) = 2nên y = 2 là một đường tiệm cận ngang. II. Thông hiểu"
    }
  ],
  "3-2": [
    {
      "question": "Đồ thị hàm số y = (2x-1)/(x-3)có bao nhiêu đường tiệm cận?",
      "answers": [
        "2",
        "0",
        "1",
        "3"
      ],
      "explain": "Ta có: lim(x → + ∞)(2x-1)/(x-3) = 2;lim(x → -∞)(2x-1)/(x-3) = 2 nên y = 2 là một đường tiệm cận ngang. lim(x → 3⁺)(2x-1)/(x-3) = + ∞;lim(x → 3⁻)(2x-1)/(x-3) = -∞ nên x = 3 là một đường tiệm cận đứng. Vậy đồ thị hàm số có 2 đường tiệm cận."
    },
    {
      "question": "Viết phương trình các đường tiệm cận của đồ thị hàm số y = (x + 3)/(2-x)?",
      "answers": [
        "x= 2 và y= -1",
        "x= -1 và y= 2",
        "x= 2và y = 1/2",
        "x= -1và y = 1/2"
      ],
      "explain": "Ta có lim(x → ±∞)y = -1 nên y= -1là tiệm cận ngang. Và lim(x → 2⁺)y = -∞;lim(x → 2⁻)y = + ∞ nên x= 2là tiệm cận đứng."
    },
    {
      "question": "Đường thẳng y = −1 là tiệm cận của đồ thị hàm số nào dưới đây?",
      "answers": [
        "y = (x + 3)/(2-x)",
        "y = (1)/(x + 1)",
        "y = (-2x + 1)/(2 + x)",
        "y = (-x² + 3)/(x-1)"
      ],
      "explain": "Do lim(x → ±∞)(x + 3)/(2-x) = lim(x → ±∞)(1 + 3/x)/(2/x-1) = -1 nên suy ra đồ thị hàm số y = (x + 3)/(2-x) nhận đường thẳng y = −1 là tiệm cận ngang."
    },
    {
      "question": "Đồ thị hàm số nào dưới đây có đường tiệm cận ngang qua điểm A(2;3)",
      "answers": [
        "y = (3x + 2)/(x + 3)",
        "y = (x + 3)/(3x + 2)",
        "y = (2x + 1)/(x-2)",
        "y = (3x + 1)/(2x-2)"
      ],
      "explain": "Có lim(x → + ∞)(3x + 2)/(x + 3) = 3;lim(x → -∞)(3x + 2)/(x + 3) = 3 nên y = 3 là tiệm cận ngang của đồ thị hàm số luôn đi qua điểm A(2; 3)."
    },
    {
      "question": "Nồng độ oxygen trong hồ theo thời gian t cho bởi công thức y(t) = 5-(15t)/(9t² + 1) với y được tính theo mg/l và t được tính theo giờ, t ≥ 0. Đường tiệm cận ngang của đồ thị hàm số y = y(t) khi t → +∞ có dạng y = a. Tính giá trị của a.",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 2: Giá trị lớn nhất và giá trị nhỏ nhất của hàm số Trắc nghiệm Toán 12 Bài 4: Khảo sát sự biến thiên và vẽ đồ thị của hàm số Trắc nghiệm Toán 12 Bài 5: Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn Trắc nghiệm tổng hợp Toán 12 Chương 1 Trắc nghiệm Toán 12 Bài 6: Vectơ trong không gian Trắc nghiệm Toán 12 Bài 7: Hệ trục toạ độ trong không gian Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "4-1": [
    {
      "question": "Đường cong trong hình bên là đồ thị của một hàm số trong bốn hàm số được liệt kê ở bốn phương án A, B, C, D dưới đây. Hỏi hàm số đó là hàm số nào?",
      "answers": [
        "y = x³ - 3x",
        "y = -x³ + 3x",
        "y = -x⁴ + 2x²",
        "y = x⁴ - 2x²"
      ],
      "explain": "Đặc trưng của đồ thị là hàm bậc ba nên. Hình dáng đồ thị thể hiện a > 0 nên chỉ có A phù hợp.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số bậc ba",
        "params": {
          "tag": "Đồ thị hàm số bậc ba",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 260\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><path d=\"M 40 130 L 320 130 M 310 124 L 322 130 L 310 136\" stroke=\"#000000\" stroke-width=\"1.5\" fill=\"none\"/><path d=\"M 180 240 L 180 15 M 174 27 L 180 15 L 186 27\" stroke=\"#000000\" stroke-width=\"1.5\" fill=\"none\"/><text x=\"332\" y=\"134\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-style=\"italic\" fill=\"#000000\">x</text><text x=\"192\" y=\"25\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-style=\"italic\" fill=\"#000000\">y</text><text x=\"165\" y=\"145\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-style=\"italic\" fill=\"#000000\">O</text><path d=\"M 90 250 C 70 200 90 70 135 60 C 150 55 170 120 190 140 C 210 160 235 210 265 10 C 270 -10 270 -30 275 -50\" stroke=\"#000000\" stroke-width=\"1.5\" fill=\"none\"/><path d=\"M 90 250 C 75 190 95 70 130 60 C 160 50 180 120 195 140 C 215 170 240 210 275 10\" stroke=\"#000000\" stroke-width=\"1.5\" fill=\"none\"/><path d=\"M 130 60 L 180 60\" stroke=\"#000000\" stroke-width=\"1\" stroke-dasharray=\"2,3\"/><path d=\"M 130 60 L 130 130\" stroke=\"#000000\" stroke-width=\"1\" stroke-dasharray=\"2,3\"/><path d=\"M 230 200 L 180 200\" stroke=\"#000000\" stroke-width=\"1\" stroke-dasharray=\"2,3\"/><path d=\"M 230 200 L 230 130\" stroke=\"#000000\" stroke-width=\"1\" stroke-dasharray=\"2,3\"/><text x=\"190\" y=\"65\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#000000\">2</text><text x=\"162\" y=\"205\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#000000\">-2</text><text x=\"122\" y=\"146\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#000000\">-1</text><text x=\"232\" y=\"146\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#000000\">1</text><circle cx=\"130\" cy=\"60\" r=\"2\" fill=\"#000000\"/><circle cx=\"230\" cy=\"200\" r=\"2\" fill=\"#000000\"/></svg>"
        }
      }
    },
    {
      "question": "Đường cong trong hình vẽ bên là đồ thị hàm số nào dưới đây?",
      "answers": [
        "y = (x + 1)/(x - 1)",
        "y = x^3 - 3x - 1",
        "y = (2x - 1)/(x - 1)",
        "y = x^4 + x^2 + 1"
      ],
      "explain": "Đồ thị đã cho là của hàm số nhất biến (bậc một trên bậc một) nên ta. Tiệm cận đứng của đồ thị là x = 1, tiệm cận ngang của đồ thị là y = 1.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số phân thức",
        "params": {
          "tag": "Đồ thị hàm số phân thức",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 260\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(40,20)\"><line x1=\"0\" y1=\"110\" x2=\"280\" y2=\"110\" stroke=\"#000\" stroke-width=\"1.5\"/><polygon points=\"280,110 272,106 272,114\" fill=\"#000\"/><text x=\"288\" y=\"114\" font-family=\"Arial\" font-size=\"14\" font-style=\"italic\">x</text><line x1=\"110\" y1=\"200\" x2=\"110\" y2=\"15\" stroke=\"#000\" stroke-width=\"1.5\"/><polygon points=\"110,15 106,23 114,23\" fill=\"#000\"/><text x=\"93\" y=\"25\" font-family=\"Arial\" font-size=\"14\" font-style=\"italic\">y</text><text x=\"116\" y=\"128\" font-family=\"Arial\" font-size=\"12\">O</text><line x1=\"160\" y1=\"210\" x2=\"160\" y2=\"10\" stroke=\"#000\" stroke-width=\"1\"/><line x1=\"0\" y1=\"75\" x2=\"295\" y2=\"75\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"164\" y=\"128\" font-family=\"Arial\" font-size=\"12\">1</text><text x=\"70\" y=\"128\" font-family=\"Arial\" font-size=\"12\">-1</text><text x=\"90\" y=\"69\" font-family=\"Arial\" font-size=\"12\">1</text><text x=\"84\" y=\"150\" font-family=\"Arial\" font-size=\"12\">-1</text><path d=\"M-10,85 C50,85 90,105 107,175 C110,210 115,225 125,240\" fill=\"none\" stroke=\"#0f5132\" stroke-width=\"1.8\"/><path d=\"M150,-10 C155,50 165,95 210,105 C250,110 280,110 295,110\" fill=\"none\" stroke=\"#0f5132\" stroke-width=\"1.8\"/></g></svg>"
        }
      }
    },
    {
      "question": "Đường cong trong hình vẽ là đồ thị của hàm số nào dưới đây?",
      "answers": [
        "y = -x³ + 3x + 1",
        "y = (x + 2)/(x-1)",
        "y = -x⁴ + x + 1",
        "y = x³ + 3x + 1"
      ],
      "explain": "Đặc trưng của đồ thị là hàm bậc ba nên. Hình dáng đồ thị thể hiện a > 0 nên chỉ có B phù hợp.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số bậc ba",
        "params": {
          "tag": "Đồ thị hàm số bậc ba",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(180, 110)\"><path d=\"M-120,-80 C-110,-40 -80,100 -50,60 C-20,20 -10,-40 20,-70 C50,-100 80,-20 100,80\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M-150,0 L140,0 M0,-90 L0,90\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"146,0 138,-4 138,4\" fill=\"#1e293b\"/><polygon points=\"0,-96 -4,-88 4,-88\" fill=\"#1e293b\"/><text x=\"148\" y=\"5\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">x</text><text x=\"8\" y=\"-82\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">y</text><text x=\"10\" y=\"18\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">O</text></g></svg>"
        }
      }
    },
    {
      "question": "Tâm đối xứng của đồ thị hàm số y = x³ + 1là",
      "answers": [
        "A(0;1)",
        "C(1;2)",
        "O(0;​​0)",
        "B(1;1)"
      ],
      "explain": "Tâm đối xứng của đồ thị hàm số là điểm có hoành độ là 0. Thay x = 0 vào hàm số ta được y = 0. Vậy tâm đối xứng của đồ thị hàm số là O(0; 0)."
    },
    {
      "question": "Xác định tâm đối xứng của đồ thị hàm số trong hình",
      "answers": [
        "B(1;1)",
        "C(1;2)",
        "O(0;0)",
        "A(0;1)"
      ],
      "explain": "Đồ thị hàm số nhận B(1;1).giao điểm của hai đường tiệm cận làm tâm đối xứng. II. Thông hiểu",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số và đường tiệm cận",
        "params": {
          "tag": "Đồ thị hàm số và đường tiệm cận",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 360\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(180, 260)\"><line x1=\"-150\" y1=\"0\" x2=\"160\" y2=\"0\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"0\" y1=\"150\" x2=\"0\" y2=\"-240\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><text x=\"170\" y=\"5\" font-family=\"Arial\" font-size=\"14\" font-style=\"italic\" fill=\"#1e293b\">x</text><text x=\"8\" y=\"-230\" font-family=\"Arial\" font-size=\"14\" font-style=\"italic\" fill=\"#1e293b\">y</text><text x=\"-15\" y=\"15\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">O</text><text x=\"-18\" y=\"-35\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">-1</text><text x=\"-18\" y=\"-75\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">-2</text><text x=\"-18\" y=\"5\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">-1</text><text x=\"-25\" y=\"-115\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">-2</text><text x=\"-25\" y=\"-155\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">-3</text><text x=\"-30\" y=\"-35\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">-1</text><text x=\"-30\" y=\"-75\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">-2</text><text x=\"-30\" y=\"-115\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">-3</text><text x=\"22\" y=\"5\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">1</text><text x=\"62\" y=\"5\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">2</text><text x=\"102\" y=\"5\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">3</text><text x=\"142\" y=\"5\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">4</text><text x=\"-68\" y=\"5\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">-1</text><text x=\"-108\" y=\"5\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">-2</text><text x=\"-148\" y=\"5\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">-3</text><text x=\"5\" y=\"-35\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">1</text><text x=\"5\" y=\"-75\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">2</text><text x=\"5\" y=\"-115\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">3</text><text x=\"5\" y=\"-155\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">4</text><text x=\"5\" y=\"-195\" font-family=\"Arial\" font-size=\"13\" fill=\"#1e293b\">5</text><circle cx=\"0\" cy=\"0\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"40\" cy=\"0\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"80\" cy=\"0\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"120\" cy=\"0\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"160\" cy=\"0\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"-40\" cy=\"0\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"-80\" cy=\"0\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"-120\" cy=\"0\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"0\" cy=\"-40\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"0\" cy=\"-80\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"0\" cy=\"-120\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"0\" cy=\"-160\" r=\"1.5\" fill=\"#1e293b\"/><circle cx=\"0\" cy=\"-200\" r=\"1.5\" fill=\"#1e293b\"/><line x1=\"40\" y1=\"-240\" x2=\"40\" y2=\"40\" stroke=\"#1e293b\" stroke-width=\"1\"/><text x=\"45\" y=\"-220\" font-family=\"Arial\" font-size=\"13\" transform=\"rotate(90, 45, -220)\" fill=\"#1e293b\">x = 1</text><line x1=\"-150\" y1=\"150\" x2=\"150\" y2=\"-150\" stroke=\"#1e293b\" stroke-width=\"1\"/><text x=\"-120\" y=\"110\" font-family=\"Arial\" font-size=\"12\" transform=\"rotate(-45, -120, 110)\" fill=\"#1e293b\">y = x</text><path d=\"M-150 160 Q -30 20 0 -40 Q 15 -70 50 150\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><path d=\"M20 -230 Q 30 -115 60 -115 Q 160 -115 190 -185\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><text x=\"18\" y=\"-18\" font-family=\"Arial\" font-size=\"11\" fill=\"#1e293b\">1</text></g><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 0 L 10 5 L 0 10 z\" fill=\"#1e293b\"/></marker></defs></svg>"
        }
      }
    }
  ],
  "4-2": [
    {
      "question": "Trong bốn hàm số được liệt kê ở bốn phương án A, B, C, D dưới đây. Hàm số nào có bảng biến thiên như sau?",
      "answers": [
        "y = 1/3x^3 - x^2 - 3x - 2/3",
        "y = -x^3 + 3x^2 + 9x - 2",
        "y = x^3 - 3x^2 - 9x - 2",
        "y = -1/3x^3 + x^2 + 3x + 2/3"
      ],
      "explain": "Dựa vào bảng biến thiên và các phương án lựa chọn, ta thấy: Đây là dạng hàm số bậc 3 có hệ số a > 0. Mặt khác, đồ thị hàm số đi qua điểm (−1; 1) nên.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng biến thiên hàm số",
        "params": {
          "tag": "Bảng biến thiên hàm số",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><line x1=\"20\" y1=\"45\" x2=\"400\" y2=\"45\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"90\" x2=\"400\" y2=\"90\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"65\" y1=\"25\" x2=\"65\" y2=\"210\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"40\" y=\"35\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">x</text><text x=\"100\" y=\"35\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">-∞</text><text x=\"210\" y=\"30\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">-1</text><text x=\"320\" y=\"30\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">3</text><text x=\"375\" y=\"35\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">+∞</text><text x=\"35\" y=\"72\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">y'</text><text x=\"165\" y=\"70\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">+</text><text x=\"215\" y=\"70\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">0</text><text x=\"270\" y=\"70\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">-</text><text x=\"325\" y=\"70\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">0</text><text x=\"375\" y=\"70\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">+</text><text x=\"35\" y=\"125\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">y</text><text x=\"380\" y=\"105\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">+∞</text><text x=\"80\" y=\"195\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">-∞</text><text x=\"210\" y=\"120\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">1</text><text x=\"270\" y=\"165\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">-29</text><line x1=\"285\" y1=\"155\" x2=\"320\" y2=\"155\" stroke=\"#0f172a\" stroke-width=\"1\"/><text x=\"298\" y=\"182\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">3</text><polyline points=\"100,185 185,130\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><polygon points=\"185,130 178,134 182,126\" fill=\"#0f172a\"/><polyline points=\"230,125 295,145\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><polygon points=\"295,145 289,146 292,139\" fill=\"#0f172a\"/><polyline points=\"330,140 375,108\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><polygon points=\"375,108 368,110 371,103\" fill=\"#0f172a\"/></svg>"
        }
      }
    },
    {
      "question": "Biết rằng hàm số y = f(x) = ax³ + bx² + cx + d (a ≠ 0) có đồ thị là một trong các dạng dưới đây: Mệnh đề nào sau đây là đúng?",
      "answers": [
        "Đồ thị (III) xảy ra khi a > 0 và f'(x) = 0 vô nghiệm hoặc có nghiệm kép",
        "Đồ thị (I) xảy ra khi a < 0 và f'(x) = 0 có hai nghiệm phân biệt",
        "Đồ thị (II) xảy ra khi a > 0 và f'(x) = 0 có hai nghiệm phân biệt",
        "Đồ thị (IV) xảy ra khi a > 0 và f'(x) = 0 có có nghiệm kép"
      ],
      "explain": "Đồ thị (III) xảy ra khi a > 0 và f'(x) = 0 vô nghiệm hoặc có nghiệm kép.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bốn dạng đồ thị hàm số bậc ba",
        "params": {
          "tag": "Bốn dạng đồ thị hàm số bậc ba",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 240\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g stroke=\"#000\" stroke-width=\"1.5\" fill=\"none\"><g transform=\"translate(80,100)\"><path d=\"M-60,50 C-40,50 -20,-30 0,-30 C20,-30 20,20 40,20 C50,20 60,-50 60,-50\" stroke=\"#000\"/><path d=\"M-70,0 L70,0\"/><path d=\"M60,-5 L70,0 L60,5\"/><path d=\"M0,-70 L0,70\"/><path d=\"M-5,-60 L0,-70 L5,-60\"/><text x=\"10\" y=\"-55\" font-size=\"12\" fill=\"#000\" stroke=\"none\">y</text><text x=\"60\" y=\"15\" font-size=\"12\" fill=\"#000\" stroke=\"none\">x</text><text x=\"-15\" y=\"145\" font-size=\"14\" font-weight=\"bold\" fill=\"#000\" stroke=\"none\">(I)</text></g><g transform=\"translate(240,100)\"><path d=\"M-60,-50 C-50,-50 -40,20 -30,20 C-20,20 -20,-30 0,-30 C20,-30 40,50 60,50\" stroke=\"#000\"/><path d=\"M-70,0 L70,0\"/><path d=\"M60,-5 L70,0 L60,5\"/><path d=\"M0,-70 L0,70\"/><path d=\"M-5,-60 L0,-70 L5,-60\"/><text x=\"10\" y=\"-55\" font-size=\"12\" fill=\"#000\" stroke=\"none\">y</text><text x=\"60\" y=\"15\" font-size=\"12\" fill=\"#000\" stroke=\"none\">x</text><text x=\"-15\" y=\"145\" font-size=\"14\" font-weight=\"bold\" fill=\"#000\" stroke=\"none\">(II)</text></g><g transform=\"translate(400,100)\"><path d=\"M-50,60 C-30,20 -10,0 0,0 C10,0 30,-20 50,-60\" stroke=\"#000\"/><path d=\"M-70,0 L70,0\"/><path d=\"M60,-5 L70,0 L60,5\"/><path d=\"M0,-70 L0,70\"/><path d=\"M-5,-60 L0,-70 L5,-60\"/><text x=\"10\" y=\"-55\" font-size=\"12\" fill=\"#000\" stroke=\"none\">y</text><text x=\"60\" y=\"15\" font-size=\"12\" fill=\"#000\" stroke=\"none\">x</text><text x=\"-15\" y=\"145\" font-size=\"14\" font-weight=\"bold\" fill=\"#000\" stroke=\"none\">(III)</text></g><g transform=\"translate(560,100)\"><path d=\"M-50,-60 C-30,-20 -10,0 0,0 C10,0 30,20 50,60\" stroke=\"#000\"/><path d=\"M-70,0 L70,0\"/><path d=\"M60,-5 L70,0 L60,5\"/><path d=\"M0,-70 L0,70\"/><path d=\"M-5,-60 L0,-70 L5,-60\"/><text x=\"10\" y=\"-55\" font-size=\"12\" fill=\"#000\" stroke=\"none\">y</text><text x=\"60\" y=\"15\" font-size=\"12\" fill=\"#000\" stroke=\"none\">x</text><text x=\"-15\" y=\"145\" font-size=\"14\" font-weight=\"bold\" fill=\"#000\" stroke=\"none\">(IV)</text></g></g></svg>"
        }
      }
    },
    {
      "question": "Bảng biến thiên trong hình dưới là đồ thị của một hàm số trong bốn hàm số được liệt kê ở bốn phương án A, B, C, D dưới đây. Hỏi hàm số đó là hàm số nào?",
      "answers": [
        "y = (-x + 3)/(x-1)",
        "y = (x + 3)/(x-1)",
        "y = (-x-2)/(x-1)",
        "y = (-x-3)/(x-1)"
      ],
      "explain": "Nhìn vào bảng biến thiên ta thấy ngay tiệm cận đứng x = 1, tiệm cận ngang y= -1. Suy ra loại Nhìn vào bảng biến thiên, hàm số nghịch biến trên các khoảng (-∞;1) và (1; + ∞). y = (-x-2)/(x-1) có ad-bc = 3>0. Loại y = (-x + 3)/(x-1)có ad-bc = 4>0. Loại y = (-x-3)/(x-1) có a d − b c = − 2. III. Vận dụng",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng biến thiên hàm số phân thức",
        "params": {
          "tag": "Bảng biến thiên hàm số phân thức",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 500 240\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><line x1=\"20\" y1=\"50\" x2=\"480\" y2=\"50\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"20\" y1=\"100\" x2=\"480\" y2=\"100\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"20\" x2=\"100\" y2=\"220\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"310\" y1=\"50\" x2=\"310\" y2=\"220\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"318\" y1=\"50\" x2=\"318\" y2=\"220\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"50\" y=\"38\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">x</text><text x=\"135\" y=\"38\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\">-\\infty</text><text x=\"310\" y=\"35\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\" text-anchor=\"middle\">1</text><text x=\"435\" y=\"38\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\">+\\infty</text><text x=\"45\" y=\"80\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">y'</text><text x=\"200\" y=\"80\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"24\">-</text><text x=\"380\" y=\"80\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"24\">-</text><text x=\"45\" y=\"160\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">y</text><text x=\"110\" y=\"128\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\">-1</text><text x=\"325\" y=\"128\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\">+\\infty</text><text x=\"240\" y=\"175\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\">-\\infty</text><text x=\"425\" y=\"205\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\">-1</text><line x1=\"135\" y1=\"135\" x2=\"225\" y2=\"170\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"227,171 217,172 222,165\" fill=\"#1e293b\"/><line x1=\"355\" y1=\"135\" x2=\"415\" y2=\"195\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"417,197 407,196 412,190\" fill=\"#1e293b\"/></svg>"
        }
      }
    },
    {
      "question": "Cho hàm số y = x³ + (m + 3)x² + 1-m với m là tham số. Giả sử tồn tại giá trị nào đó của tham số m thì đồ thị hàm đi qua gốc tọa độ, khi đó mệnh đề nào sau đây sai?",
      "answers": [
        "Đồ thị hàm số cắt trục hoành tại ba điểm phân biệt",
        "Đồ thị hàm số cắt trục tung tại một điểm",
        "Đồ thị hàm số tiếp xúc với trục hoành",
        "Đồ thị hàm số cắt trục hoành tại hai điểm phân biệt"
      ],
      "explain": "Đồ thị hàm số đi qua gốc tọa độ nên 1 – m = 0 ⇔ m = 1. Với m = 1 hàm số có dạng: y = x³ + 4x². Phương trình x³ + 4x² = 0 có hai nghiệm phân biệt nên đồ thị hàm số cắt trục hoành tại hai điểm phân biệt."
    },
    {
      "question": "Cho hàm số y = f(x) = ax³ + bx² + cx + d có bảng biến thiên sau: Đồ thị nào trong các phương án A, B thể hiện hàm số y = f(x)?",
      "answers": [
        "A",
        "0",
        "1",
        "2"
      ],
      "explain": "Dựa vào bảng biến thiên, ta thấy: +) Khi x → +∞ thì y → +∞. +) Tọa độ các điểm cực trị là (−1; 2) và (1; −2) nênlà phù hợp.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng biến thiên và đồ thị hàm số bậc ba",
        "params": {
          "tag": "Bảng biến thiên và đồ thị hàm số bậc ba",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 740 380\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#000\"><text x=\"30\" y=\"45\" font-style=\"italic\">x</text><line x1=\"65\" y1=\"30\" x2=\"710\" y2=\"30\" stroke=\"#000\" stroke-width=\"1.5\"/><line x1=\"95\" y1=\"10\" x2=\"95\" y2=\"130\" stroke=\"#000\" stroke-width=\"1.5\"/><line x1=\"65\" y1=\"80\" x2=\"710\" y2=\"80\" stroke=\"#000\" stroke-width=\"1.5\"/><line x1=\"65\" y1=\"130\" x2=\"710\" y2=\"130\" stroke=\"#000\" stroke-width=\"1.5\"/><text x=\"105\" y=\"60\">-\\infty</text><text x=\"320\" y=\"60\">-1</text><text x=\"535\" y=\"60\">1</text><text x=\"670\" y=\"60\">+\\infty</text><text x=\"30\" y=\"105\" font-style=\"italic\">y'</text><text x=\"212\" y=\"105\">+</text><text x=\"325\" y=\"105\">0</text><text x=\"427\" y=\"105\">-</text><text x=\"540\" y=\"105\">0</text><text x=\"612\" y=\"105\">+</text><text x=\"30\" y=\"175\" font-style=\"italic\">y</text><text x=\"85\" y=\"190\">-\\infty</text><text x=\"345\" y=\"155\">2</text><text x=\"525\" y=\"210\">-2</text><text x=\"680\" y=\"145\">+\\infty</text><line x1=\"135\" y1=\"195\" x2=\"325\" y2=\"158\" stroke=\"#000\" stroke-width=\"1\" marker-end=\"url(#arrow)\"/><line x1=\"370\" y1=\"160\" x2=\"515\" y2=\"200\" stroke=\"#000\" stroke-width=\"1\" marker-end=\"url(#arrow)\"/><line x1=\"565\" y1=\"195\" x2=\"675\" y2=\"150\" stroke=\"#000\" stroke-width=\"1\" marker-end=\"url(#arrow)\"/><text x=\"25\" y=\"255\" font-weight=\"bold\">A</text><text x=\"25\" y=\"325\" font-weight=\"bold\">B</text></g><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"6\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#000\"/></marker></defs></svg>"
        }
      }
    },
    {
      "question": "Cho hàm số bậc ba y = f(x) có đồ thị là đường cong trong hình sau. Phương trình f(f(x)) = 0 có bao nhiêu nghiệm thực phân biệt?",
      "answers": [
        "5",
        "6",
        "7",
        "8"
      ],
      "explain": "nghiệm Toán 12 Bài 3: Đường tiệm cận của đồ thị hàm số Trắc nghiệm Toán 12 Bài 5: Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn Trắc nghiệm tổng hợp Toán 12 Chương 1 Trắc nghiệm Toán 12 Bài 6: Vectơ trong không gian Trắc nghiệm Toán 12 Bài 7: Hệ trục toạ độ trong không gian Trắc nghiệm Toán 12 Bài 8: Biểu thức toạ độ của các phép toán vectơ Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số bậc ba f(x)",
        "params": {
          "tag": "Đồ thị hàm số bậc ba f(x)",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 340\">\n  <rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/>\n  <g stroke=\"#e2e8f0\" stroke-width=\"1\">\n    <path d=\"M 40,20 h 280 M 40,50 h 280 M 40,80 h 280 M 40,110 h 280 M 40,140 h 280 M 40,170 h 280 M 40,200 h 280 M 40,230 h 280 M 40,260 h 280 M 40,290 h 280\"/>\n    <path d=\"M 40,20 v 270 M 70,20 v 270 M 100,20 v 270 M 130,20 v 270 M 160,20 v 270 M 190,20 v 270 M 220,20 v 270 M 250,20 v 270 M 280,20 v 270 M 310,20 v 270\"/>\n  </g>\n  <g stroke=\"#000000\" stroke-width=\"1.5\" fill=\"none\">\n    <path d=\"M 160,20 v 270 M 40,170 h 280\"/>\n    <path d=\"M 160,20 l -4,10 m 4,-10 l 4,10\"/>\n    <path d=\"M 320,170 l -10,-4 m 10,4 l -10,4\"/>\n  </g>\n  <g fill=\"#000000\" font-family=\"Arial, sans-serif\" font-size=\"12\">\n    <text x=\"325\" y=\"165\">x</text>\n    <text x=\"168\" y=\"32\">y</text>\n    <text x=\"170\" y=\"185\">O</text>\n    <text x=\"122\" y=\"182\" text-anchor=\"middle\">-1</text>\n    <circle cx=\"122\" cy=\"170\" r=\"2.5\" fill=\"#000000\"/>\n    <text x=\"160\" y=\"110\" dx=\"10\">2</text>\n    <text x=\"220\" y=\"170\" dy=\"15\" text-anchor=\"middle\">1</text>\n    <circle cx=\"220\" cy=\"170\" r=\"2.5\" fill=\"#000000\"/>\n    <text x=\"250\" y=\"170\" dy=\"15\" text-anchor=\"middle\">2</text>\n    <circle cx=\"250\" cy=\"170\" r=\"2.5\" fill=\"#000000\"/>\n    <text x=\"148\" y=\"263\" text-anchor=\"end\">-2</text>\n  </g>\n  <g stroke=\"#000000\" stroke-width=\"1.5\" stroke-dasharray=\"4,4\" fill=\"none\">\n    <path d=\"M 250,170 v 90 H 160\"/>\n  </g>\n  <path d=\"M 90,320 C 105,250 130,110 160,110 C 190,110 220,180 250,260 C 270,300 280,160 300,20\" fill=\"none\" stroke=\"#000000\" stroke-width=\"2\"/>\n</svg>"
        }
      }
    }
  ],
  "5-1": [
    {
      "question": "Cho hàm số y = f(x), nếu x thay đổi từ x₁ đến x₂ thì:",
      "answers": [
        "∆x = x₂ − x₁",
        "∆x= x₂ + x₁",
        "∆x = x₁ – x₂",
        "Δx = x_2^2-x_1^2"
      ],
      "explain": "∆x= x₂ − x₁."
    },
    {
      "question": "Tốc độ thay đổi trung bình của y đối với x trên đoạn [x₁; x₂] là:",
      "answers": [
        "Δy/Δx = (f(x₂)-f(x₁))/(x₂-x₁)",
        "Δy/Δx = (f(x₂) + f(x₁))/(x₂ + x₁)",
        "Δx/Δy = (x₂-x₁)/(f(x₂)-f(x₁))",
        "Δx/Δy = (x₁-x₂)/(f(x₁)-f(x₂))"
      ],
      "explain": "Δy/Δx = (f(x₂)-f(x₁))/(x₂-x₁)."
    },
    {
      "question": "Một vật chuyển động trên một đường thẳng theo quy luật s = s(t), khi đó biểu thức biểu thị vận tốc tức thời của vật là:",
      "answers": [
        "v = s'(t)",
        "v = −s(t)",
        "v = s\"(t)",
        "v = −s\"(t)"
      ],
      "explain": "v = s'(t)."
    },
    {
      "question": "Nếu C = C(t) là nồng độ của một chất tham gia phản ứng hóa học tại thời điểm t. Tốc độ phản ứng tức thời (độ thay đổi của nồng độ) của chất đó tại thời điểm t là:",
      "answers": [
        "C'(t)",
        "2C(t)",
        "−C(t)",
        "(C(t))/(2)"
      ],
      "explain": "C'(t) là tốc độ phản ứng tức thời (độ thay đổi của nồng độ) của chất đó tại thời điểm t."
    },
    {
      "question": "Quy trình giải một bài toán tối ưu hóa được thực hiện theo các bước sau: (1) Xác định đại lượng Q mà ta cần làm cho giá trị của đại lượng ấy lớn nhất hoặc nhỏ nhất và biểu diễn nó qua các đại lượng khác trong bài toán. (2) Chọn một đại lượng thích hợp nào đó, kí hiệu là x và biểu diễn các đại lượng khác theo x. Khi đó đại lượng Q sẽ là hàm số của một biến x. Tìm tập xác định của hàm số Q = Q(x). (3) Tìm giá trị lớn nhất hoặc nhỏ nhất của hàm số Q = Q(x) bằng các phương pháp đã biết và kết luận. Thứ tự các bước đúng là:",
      "answers": [
        "(1) → (2) → (3)",
        "(1) → (3) → (2)",
        "(2) → (1) → (3)",
        "(2) → (3) → (1)"
      ],
      "explain": "Thứ tự đúng là (1) → (2) → (3). II. Thông hiểu"
    }
  ],
  "5-2": [
    {
      "question": "Một tên lửa bay vào không trung với quãng đường đi được s(t) = e^(t² + 3) + 2t.e^(3t + 1) (km). Hỏi vận tốc của tên lửa sau 1 giây là bao nhiêu?",
      "answers": [
        "10e⁴ (km/s)",
        "5e⁴ (km/s)",
        "3e⁴ (km/s)",
        "9e⁴ (km/s)"
      ],
      "explain": "Có v(t) = s^'(t) = 2te^(t² + 3) + (6t + 2).e^(3t + 1). Với t =1, ta có v(1) = 2.1.e^(1² + 3) + (6.1 + 2).e^(3.1 + 1) = 10e⁴ (km/s)."
    },
    {
      "question": "Một vật rơi tự do với phương trình chuyển động s = 1/2gt² trong đó g = 9,8 m/s² và t tính bằng giây (s). Vận tốc của vật tại thời điểm t = 5 s bằng:",
      "answers": [
        "49 (m/s)",
        "25 (m/s)",
        "10 (m/s)",
        "18 (m/s)"
      ],
      "explain": "Có v(t) = s^'(t) = gt. Do đó v(5) = 9,8.5 = 49 (m/s)."
    },
    {
      "question": "Cho chuyển động thẳng xác định bởi phương trình s = t³ – 3t² + 4t trong đó t tính bằng giây (s) và s được tính bằng mét (m). Gia tốc của chất điểm lúc t = 2 s bằng:",
      "answers": [
        "6 (m/s²)",
        "4 (m/s²)",
        "8 (m/s²)",
        "12 (m/s²)"
      ],
      "explain": "Có v(t) = s' = 3t² – 6t + 4; a(t) = v' = 6t – 6; Có a(2) = 6.2 – 6 = 6 (m/s²)."
    },
    {
      "question": "Giả sử chi phí C(x) (nghìn đồng) để sản xuất x bánh mì của một cửa hàng bánh được cho bởi hàm số C(x) = 2,5x³ – 500x + 100 000. Hàm chi phí biên của cửa hàng để sản xuất 120 bánh mì là:",
      "answers": [
        "107500 đồng",
        "108500 đồng",
        "106500 đồng",
        "105500 đồng"
      ],
      "explain": "Hàm chi phí biên là C'(x) = 7,5x² – 500. Có C'(120) = 7,5.120² – 500 = 107500 đồng. III. Vận dụng"
    },
    {
      "question": "Một vật chuyển động theo quy luật s = -1/2t³+9t²,với t (giây) là khoảng thời gian tính từ lúc vật bắt đầu chuyển động và s (mét) là quãng đường vật đi được trong thời gian đó. Hỏi trong khoảng thời gian 10 giây, kể từ lúc bắt đầu chuyển động, vận tốc lớn nhất của vật đạt được bằng bao nhiêu ?",
      "answers": [
        "54 (m/s)",
        "216 (m/s)",
        "30 (m/s)",
        "400 (m/s)"
      ],
      "explain": "Vận tốc chuyển động của vật: v(t) = s^'(t) = -3/2t² + 18t. Xét hàm v(t) = -3/2t² + 18t với t ∈ (0;10). Ta có v^'(t) = -3t + 18;v^'(t) = 0 ⇔ t = 6. Bảng biến thiên: Dựa vào bảng biến thiên, ta thấy vận tốc lớn nhất của vật trong khoảng 10 giây đầu là 54 m/s."
    },
    {
      "question": "Một công ty sản xuất dụng cụ thể thao nhận được một đơn đặt hàng sản xuất 8000 quả bóng tennis. Công ty này sở hữu một số máy móc, mỗi máy có thể sản xuất 30 quả bóng trong một giờ. Chi phí thiết lập các máy này là 200 nghìn đồng cho mỗi máy. Khi được thiết lập, hoạt động sản xuất sẽ hoàn toàn diễn ra tự động dưới sự giám sát. Số tiền phải trả cho người giám sát là 192 nghìn đồng một giờ. Số máy móc công ty nên sử dụng là bao nhiêu để chi phí hoạt động là thấp nhất?",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 4: Khảo sát sự biến thiên và vẽ đồ thị của hàm số Trắc nghiệm tổng hợp Toán 12 Chương 1 Trắc nghiệm Toán 12 Bài 6: Vectơ trong không gian Trắc nghiệm Toán 12 Bài 7: Hệ trục toạ độ trong không gian Trắc nghiệm Toán 12 Bài 8: Biểu thức toạ độ của các phép toán vectơ Trắc nghiệm tổng hợp Toán 12 Chương 2 Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng biến thiên của hàm số chi phí",
        "params": {
          "tag": "Bảng biến thiên của hàm số chi phí",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 500 200\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><path d=\"M 20 20 H 480 M 20 60 H 480 M 20 120 H 480 M 80 20 V 190\" stroke=\"#2563eb\" stroke-width=\"1.5\" fill=\"none\"/><text x=\"40\" y=\"42\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">x</text><text x=\"100\" y=\"42\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">0</text><text x=\"240\" y=\"42\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">16</text><text x=\"420\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">+&#8734;</text><text x=\"30\" y=\"92\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">f'(x)</text><text x=\"190\" y=\"92\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">-</text><text x=\"245\" y=\"92\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">0</text><text x=\"335\" y=\"92\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">+</text><text x=\"30\" y=\"155\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">f(x)</text><text x=\"95\" y=\"135\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">+&#8734;</text><text x=\"265\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">6400</text><text x=\"435\" y=\"135\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">+&#8734;</text><path d=\"M 125 130 L 255 160\" stroke=\"#000000\" stroke-width=\"1\" fill=\"none\"/><polygon points=\"255,160 248,155 248,162\" fill=\"#000000\"/><path d=\"M 285 160 L 420 130\" stroke=\"#000000\" stroke-width=\"1\" fill=\"none\"/><polygon points=\"420,130 412,128 415,135\" fill=\"#000000\"/></svg>"
        }
      }
    }
  ],
  "6-1": [
    {
      "question": "Cho hàm số y = f(x) có bảng biến thiên như sau: Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
      "answers": [
        "(−1; 3)",
        "(−2; 4)",
        "(−2; +∞)",
        "(−∞; −1)"
      ],
      "explain": "Dựa vào bảng biến thiên, hàm số đã cho nghịch biến trên khoảng (−1; 3).",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng biến thiên của hàm số",
        "params": {
          "tag": "Bảng biến thiên của hàm số",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><line x1=\"20\" y1=\"40\" x2=\"340\" y2=\"40\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"75\" x2=\"340\" y2=\"75\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"110\" x2=\"340\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"20\" x2=\"70\" y2=\"200\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"40\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\" fill=\"#0f172a\">x</text><text x=\"38\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\" fill=\"#0f172a\">y'</text><text x=\"42\" y=\"150\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\" fill=\"#0f172a\">y</text><text x=\"95\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">−∞</text><text x=\"205\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">−1</text><text x=\"300\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">3</text><text x=\"395\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\"></text><text x=\"330\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">+∞</text><text x=\"150\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">+</text><text x=\"210\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">0</text><text x=\"255\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">−</text><text x=\"305\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">0</text><text x=\"360\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">+</text><text x=\"90\" y=\"190\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">−∞</text><text x=\"225\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">4</text><text x=\"285\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">−2</text><text x=\"335\" y=\"95\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">+∞</text><polyline points=\"115,180 215,120\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"215,120 207,122 211,126\" fill=\"#1e293b\"/><polyline points=\"240,125 285,155\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"285,155 277,153 281,149\" fill=\"#1e293b\"/><polyline points=\"310,150 335,100\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"335,100 329,105 333,109\" fill=\"#1e293b\"/></svg>"
        }
      }
    },
    {
      "question": "Giá trị nhỏ nhất của hàm số f(x) = x³ – 3x + 2 trên đoạn [−3; 3] bằng",
      "answers": [
        "−16",
        "20",
        "0",
        "4"
      ],
      "explain": "Ta có f'(x) = 3x² – 3; f'(x) = 0 ⇔ x = 1 hoặc x = −1. Có f(−3) = −16; f(−1) = 4; f(1) = 0; f(3) = 20. Vậy min([-3;3])f(x) = -16."
    },
    {
      "question": "Tiệm cận đứng của đồ thị hàm số y = (4x + 1)/(x-1) là",
      "answers": [
        "x = 1",
        "y = 1/4",
        "y = 4",
        "x = 4"
      ],
      "explain": "Có lim(x → 1⁺)(4x + 1)/(x-1) = + ∞; lim(x → 1⁻)(4x + 1)/(x-1) = -∞ nên x = 1 là tiệm cận đứng của đồ thị hàm số."
    },
    {
      "question": "Cho hàm số y = f(x) có đồ thị là đường cong như hình bên dưới. Hàm số đã cho đồng biến trên khoảng nào dưới đây?",
      "answers": [
        "(0; 1)",
        "(-∞; 0)",
        "(1; +∞)",
        "(-1; 0)"
      ],
      "explain": "Dựa vào đồ thị hàm số ta có hàm số đồng biến trên khoảng (0; 1).",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số bậc bốn trùng phương",
        "params": {
          "tag": "Đồ thị hàm số bậc bốn trùng phương",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g stroke=\"#333333\" stroke-width=\"1.5\" fill=\"none\"><path d=\"M40 170 H330\"/><path d=\"M320 165 L330 170 L320 175\"/><path d=\"M190 200 V30\"/><path d=\"M185 40 L190 30 L195 40\"/></g><text x=\"340\" y=\"175\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#333333\">x</text><text x=\"200\" y=\"25\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#333333\">y</text><text x=\"172\" y=\"183\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#333333\">O</text><g stroke=\"#666666\" stroke-dasharray=\"4,4\" stroke-width=\"1\"><line x1=\"130\" y1=\"170\" x2=\"130\" y2=\"60\"/><line x1=\"250\" y1=\"170\" x2=\"250\" y2=\"60\"/><line x1=\"130\" y1=\"60\" x2=\"250\" y2=\"60\"/></g><circle cx=\"130\" cy=\"170\" r=\"2\" fill=\"#333333\"/><circle cx=\"250\" cy=\"170\" r=\"2\" fill=\"#333333\"/><circle cx=\"190\" cy=\"120\" r=\"2\" fill=\"#ffffff\" stroke=\"#333333\" stroke-width=\"1.5\"/><circle cx=\"130\" cy=\"60\" r=\"2\" fill=\"#ffffff\" stroke=\"#333333\" stroke-width=\"1.5\"/><circle cx=\"250\" cy=\"60\" r=\"2\" fill=\"#ffffff\" stroke=\"#333333\" stroke-width=\"1.5\"/><circle cx=\"190\" cy=\"60\" r=\"2\" fill=\"#ffffff\" stroke=\"#333333\" stroke-width=\"1.5\"/><text x=\"123\" y=\"190\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#333333\">-1</text><text x=\"247\" y=\"190\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#333333\">1</text><text x=\"200\" y=\"123\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#333333\">1</text><text x=\"200\" y=\"63\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#333333\">2</text><path d=\"M 90 210 Q 110 90 130 60 Q 160 120 190 120 Q 220 120 250 60 Q 270 90 290 210\" stroke=\"#334155\" stroke-width=\"2\" fill=\"none\"/></svg>"
        }
      }
    }
  ],
  "6-2": [
    {
      "question": "Cho hàm số f(x) liên tục trên đoạn [-2; 3] có đồ thị như hình vẽ dưới đây. Gọi m, M lần lượt là giá trị nhỏ nhất và giá trị lớn nhất của hàm số trên đoạn [-2; 3]. Giá trị của 2m - 3M bằng",
      "answers": [
        "-18",
        "-13",
        "-16",
        "-15"
      ],
      "explain": "Dựa vào đồ thị hàm số ta có m = −3; M = 4. Do đó 2m – 3M = 2.(−3) – 3.4 = −18.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số trên đoạn [-2; 3]",
        "params": {
          "tag": "Đồ thị hàm số trên đoạn [-2; 3]",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(180, 120)\"><path d=\"M-120 70 L-90 -50 C-70 -90 -40 -90 -20 -40 L20 70 L110 -40\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"-150\" y1=\"0\" x2=\"150\" y2=\"0\" stroke=\"#64748b\" stroke-width=\"1.5\"/><polygon points=\"150,0 142,-4 142,4\" fill=\"#64748b\"/><line x1=\"0\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#64748b\" stroke-width=\"1.5\"/><polygon points=\"0,-100 -4,-92 4,-92\" fill=\"#64748b\"/><text x=\"155\" y=\"15\" font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\">x</text><text x=\"10\" y=\"-90\" font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\">y</text><text x=\"-15\" y=\"15\" font-family=\"Arial, sans-serif\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\">O</text><text x=\"-125\" y=\"18\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#0f172a\">-2</text><text x=\"-65\" y=\"18\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#0f172a\">-1</text><text x=\"30\" y=\"18\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"105\" y=\"18\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#0f172a\">3</text><line x1=\"-120\" y1=\"0\" x2=\"-120\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"-120\" y1=\"70\" x2=\"0\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"-25\" y=\"74\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#0f172a\">-3</text><line x1=\"-60\" y1=\"0\" x2=\"-60\" y2=\"-55\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"-60\" y1=\"-55\" x2=\"0\" y2=\"-55\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"10\" y=\"-51\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#0f172a\">4</text><line x1=\"25\" y1=\"0\" x2=\"25\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"0\" y1=\"70\" x2=\"25\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"-22\" y=\"64\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#0f172a\">-2</text><line x1=\"110\" y1=\"0\" x2=\"110\" y2=\"-40\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"0\" y1=\"-40\" x2=\"110\" y2=\"-40\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"10\" y=\"-36\" font-family=\"Arial, sans-serif\" font-size=\"12\" fill=\"#0f172a\">3</text></g></svg>"
        }
      }
    },
    {
      "question": "Đồ thị sau là đồ thị của hàm số nào?",
      "answers": [
        "y = (x + 1)/(x - 1)",
        "y = (2x - 3)/(2x - 2)",
        "y = x/(x - 1)",
        "y = (x - 1)/(x + 1)"
      ],
      "explain": "Dựa vào đồ thị hàm số ta thấy đồ thị hàm số có tiệm cận đứng là x = 1 và tiệm cận ngang là y = 1. Lại có đồ thị hàm số đi qua điểm (−1; 0) và (0; −1) nên",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số phân thức",
        "params": {
          "tag": "Đồ thị hàm số phân thức",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><path d=\"M 30 130 L 330 130 M 140 200 L 140 20\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"330,126 345,130 330,134\" fill=\"#1e293b\"/><polygon points=\"136,20 140,5 144,20\" fill=\"#1e293b\"/><text x=\"122\" y=\"32\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"13\">y</text><text x=\"328\" y=\"148\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"13\">x</text><text x=\"148\" y=\"145\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"13\">O</text><circle cx=\"140\" cy=\"130\" r=\"2.5\" fill=\"#dc2626\"/><line x1=\"30\" y1=\"105\" x2=\"340\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1\"/><line x1=\"185\" y1=\"10\" x2=\"185\" y2=\"210\" stroke=\"#334155\" stroke-width=\"1\"/><text x=\"113\" y=\"109\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"12\">1</text><text x=\"98\" y=\"139\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"12\">-1</text><text x=\"96\" y=\"169\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"12\">-1</text><text x=\"190\" y=\"145\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"12\">1</text><path d=\"M 70 148 C 105 150, 125 160, 137 205\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 30 120 C 80 123, 110 135, 123 157\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 205 10 C 205 70, 215 90, 330 100\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/></svg>"
        }
      }
    },
    {
      "question": "Đồ thị như hình bên dưới là đồ thị của hàm số nào?",
      "answers": [
        "y = x^3 - 3x + 1",
        "y = -x^3 + 3x^2 + 1",
        "y = x^3 - 3x - 1",
        "y = -x^3 - 3x^2 - 1"
      ],
      "explain": "Dựa vào đồ thị hàm số ta có lim(x → -∞)y = -∞ nên. Vì đồ thị hàm số cắt trục tung tại điểm có tung độ dương nên",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số bậc ba trên hệ tọa độ",
        "params": {
          "tag": "Đồ thị hàm số bậc ba trên hệ tọa độ",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\"><line x1=\"20\" y1=\"140\" x2=\"340\" y2=\"140\"/><polygon points=\"340,140 330,135 330,145\" fill=\"#2563eb\"/><line x1=\"180\" y1=\"200\" x2=\"180\" y2=\"10\"/><polygon points=\"180,10 175,20 185,20\" fill=\"#2563eb\"/></g><text x=\"325\" y=\"130\" fill=\"#000000\" font-family=\"Arial\" font-size=\"14\" font-weight=\"bold\">x</text><text x=\"190\" y=\"25\" fill=\"#000000\" font-family=\"Arial\" font-size=\"14\" font-weight=\"bold\">y</text><g stroke=\"#2563eb\" stroke-width=\"1.5\"><line x1=\"100\" y1=\"136\" x2=\"100\" y2=\"144\"/><line x1=\"140\" y1=\"136\" x2=\"140\" y2=\"144\"/><line x1=\"220\" y1=\"136\" x2=\"220\" y2=\"144\"/><line x1=\"260\" y1=\"136\" x2=\"260\" y2=\"144\"/><line x1=\"176\" y1=\"90\" x2=\"184\" y2=\"90\"/><line x1=\"176\" y1=\"40\" x2=\"184\" y2=\"40\"/><line x1=\"176\" y1=\"180\" x2=\"184\" y2=\"180\"/></g><g fill=\"#000000\" font-family=\"Arial\" font-size=\"11\"><text x=\"95\" y=\"156\">-2</text><text x=\"138\" y=\"156\">-1</text><text x=\"218\" y=\"156\">1</text><text x=\"258\" y=\"156\">2</text><text x=\"156\" y=\"94\">2</text><text x=\"156\" y=\"44\">4</text><text x=\"152\" y=\"184\">-2</text><text x=\"167\" y=\"148\">O</text></g><g stroke=\"#64748b\" stroke-dasharray=\"2,2\" stroke-width=\"1\"><line x1=\"140\" y1=\"90\" x2=\"140\" y2=\"140\"/><line x1=\"140\" y1=\"90\" x2=\"180\" y2=\"90\"/><line x1=\"220\" y1=\"160\" x2=\"220\" y2=\"140\"/><line x1=\"220\" y1=\"160\" x2=\"180\" y2=\"160\"/></g><circle cx=\"140\" cy=\"90\" r=\"3\" fill=\"#000000\"/><circle cx=\"180\" cy=\"90\" r=\"3\" fill=\"#000000\"/><circle cx=\"220\" cy=\"140\" r=\"3\" fill=\"#000000\"/><circle cx=\"180\" cy=\"160\" r=\"3\" fill=\"#000000\"/><circle cx=\"220\" cy=\"160\" r=\"3\" fill=\"#000000\"/><path d=\"M 100 200 C 115 140, 130 80, 140 90 C 150 100, 200 180, 220 160 C 240 140, 260 20, 270 10\" stroke=\"#000000\" stroke-width=\"1.5\" fill=\"none\"/></svg>"
        }
      }
    },
    {
      "question": "Tiệm cận xiên của đồ thị hàm số y = (x² + 2x-2)/(x + 2) là",
      "answers": [
        "y = x",
        "y = −2",
        "y = 1",
        "y = x + 2"
      ],
      "explain": "Ta có y = (x² + 2x-2)/(x + 2) = x-(2)/(x + 2). Có lim(x → + ∞)(y-x) = lim(x → + ∞)((-2)/(x + 2)) = 0; lim(x → -∞)(y-x) = lim(x → -∞)((-2)/(x + 2)) = 0. Do đó y = x là tiệm cận xiên của đồ thị hàm số."
    },
    {
      "question": "Cho hàm số y = f(x) có f'(x) = (3x^2 – 10x + 3)(3x^2 – 25x + 48). Giả sử hàm số y = f(x) nghịch biến trên khoảng (a; b). Trong khoảng (a; b) có nhiều nhất bao nhiêu giá trị nguyên nhỏ hơn 2024.",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 12 Bài 5: Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn Trắc nghiệm Toán 12 Bài 6: Vectơ trong không gian Trắc nghiệm Toán 12 Bài 7: Hệ trục toạ độ trong không gian Trắc nghiệm Toán 12 Bài 8: Biểu thức toạ độ của các phép toán vectơ Trắc nghiệm tổng hợp Toán 12 Chương 2 Trắc nghiệm Toán 12 Bài 9: Khoảng biến thiên và khoảng tứ phân vị Xem thêm các tài liệu học tốt lớp 12 hay khác: Giải sgk Toán 12 Kết nối tri thức Giải Chuyên đề học tập Toán 12 Kết nối tri thức Giải SBT Toán 12 Kết nối tri thức HOT 500+ Đề thi thử tốt nghiệp THPT, ĐGNL các trường ĐH fle word có đáp án (2026). TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 12 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 500+ đề thi thử tốt nghiệp THPT Quốc gia form 2026 41 tài liệu 100+ đề thi HSA,TSA,V-ACT,BCA,BQP.2026 95 tài liệu Đề thi giữa kì, cuối kì 12 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 12 71 tài liệu Đề thi HSG 12 8 tài liệu Bài giảng Powerpoint 12 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Trang trước Trang sau Giải bài tập lớp 12 Kết nối tri thức khác Soạn văn 12 (hay nhất) Soạn văn 12 (ngắn nhất) Giải sgk Toán 12 Giải Tiếng Anh 12 Global Success Giải sgk Vật Lí 12 Giải sgk Hóa học 12 Giải sgk Sinh học 12 Giải sgk Lịch Sử 12 Giải sgk Địa Lí 12 Giải sgk Giáo dục KTPL 12 Giải sgk Tin học 12 Giải sgk Công nghệ 12 Giải sgk Hoạt động trải nghiệm 12 Giải sgk Giáo dục quốc phòng 12 Giải sgk Âm nhạc 12 Giải sgk Mĩ thuật 12 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng xét dấu đạo hàm f'(x)",
        "params": {
          "tag": "Bảng xét dấu đạo hàm f'(x)",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 160\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><line x1=\"60\" y1=\"30\" x2=\"560\" y2=\"30\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><line x1=\"60\" y1=\"90\" x2=\"560\" y2=\"90\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><line x1=\"90\" y1=\"10\" x2=\"90\" y2=\"130\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><text x=\"70\" y=\"65\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#000000\">x</text><text x=\"115\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#000000\">-&amp;infin;</text><text x=\"300\" y=\"30\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#000000\">1</text><line x1=\"290\" y1=\"35\" x2=\"315\" y2=\"35\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"300\" y=\"58\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#000000\">3</text><text x=\"440\" y=\"30\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#000000\">16</text><line x1=\"430\" y1=\"35\" x2=\"455\" y2=\"35\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"440\" y=\"58\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#000000\">3</text><text x=\"370\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#000000\">3</text><text x=\"535\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#000000\">+&amp;infin;</text><text x=\"50\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#000000\">f(x)</text><text x=\"200\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#000000\">+</text><text x=\"300\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#000000\">0</text><text x=\"335\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#000000\">-</text><text x=\"370\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#000000\">0</text><text x=\"405\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#000000\">-</text><text x=\"440\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#000000\">0</text><text x=\"490\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#000000\">+</text></svg>"
        }
      }
    }
  ]
};
