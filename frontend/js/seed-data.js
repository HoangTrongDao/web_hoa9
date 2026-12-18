// Dữ liệu dự phòng khi chạy Frontend độc lập (chưa bật Java Backend)
// Khi Java Backend đang chạy, Frontend tự động lấy dữ liệu qua REST API /api/...
window.KHTN_SEED_DATA = {
  "meta": {
    "title": "KHTN StudyHub",
    "subtitle": "Hệ thống học tập & luyện thi Khoa học Tự nhiên 9",
    "version": "1.0.0",
    "standardNote": "Theo CTGDPT 2018 (đkc: 25°C, 1 bar -> 1 mol khí = 24,79 lít)"
  },
  "topics": [
    {
      "id": "hoa-huu-co",
      "code": "CĐ1",
      "name": "Hóa học hữu cơ",
      "shortName": "Hóa hữu cơ",
      "description": "Khái niệm hydrocarbon, dãy alkane, alkene (ethylene) và dẫn xuất có tính acid điển hình (acetic acid).",
      "color": "#0d9488",
      "colorSoft": "rgba(13, 148, 136, 0.12)",
      "icon": "flask",
      "lessonIds": [
        "bai22-alkane",
        "bai23-alkene",
        "bai26-acetic-acid"
      ]
    },
    {
      "id": "di-truyen-hoc",
      "code": "CĐ2",
      "name": "Di truyền học",
      "shortName": "Di truyền học",
      "description": "Phương pháp nghiên cứu của Mendel, thí nghiệm lai một và hai cặp tính trạng, quy luật phân li và phân li độc lập.",
      "color": "#6366f1",
      "colorSoft": "rgba(99, 102, 241, 0.12)",
      "icon": "dna",
      "lessonIds": [
        "bai37-mendel"
      ]
    },
    {
      "id": "dien-tu-hoc",
      "code": "CĐ3",
      "name": "Điện từ học",
      "shortName": "Điện từ học",
      "description": "Hiện tượng cảm ứng điện từ, điều kiện xuất hiện dòng điện cảm ứng và ứng dụng thực tế trong máy phát điện.",
      "color": "#d97706",
      "colorSoft": "rgba(217, 119, 6, 0.12)",
      "icon": "magnet",
      "lessonIds": [
        "bai13-cam-ung-dien-tu"
      ]
    }
  ],
  "lessons": [
    {
      "id": "bai22-alkane",
      "topicId": "hoa-huu-co",
      "number": "Bài 22",
      "title": "Hydrocarbon, Alkane",
      "summary": "Nhận diện hydrocarbon, công thức chung alkane CₙH₂ₙ₊₂, đặc điểm liên kết đơn, phản ứng cháy tỏa nhiệt và ứng dụng làm nhiên liệu.",
      "durationMinutes": 35,
      "difficulty": "Cơ bản",
      "tags": [
        "CₙH₂ₙ₊₂",
        "Liên kết đơn",
        "Phản ứng cháy",
        "Nhiên liệu"
      ],
      "originalPages": [
        "assets/docs/bai22-alkane/page-1.png",
        "assets/docs/bai22-alkane/page-2.png",
        "assets/docs/bai22-alkane/page-3.png"
      ],
      "keyFormulas": [
        "Hydrocarbon: CₓHᵧ (chỉ chứa C và H)",
        "Alkane: CₙH₂ₙ₊₂ (n ≥ 1, n ∈ ℕ*)",
        "Phản ứng cháy: CₙH₂ₙ₊₂ + ((3n+1)/2)O₂ —(t°)→ nCO₂ + (n+1)H₂O",
        "Dấu hiệu nhận biết khi đốt cháy: n(CO₂) < n(H₂O) ⇒ n(alkane) = n(H₂O) - n(CO₂)"
      ],
      "theorySections": [
        {
          "title": "I. Khái niệm Hydrocarbon",
          "points": [
            "Hydrocarbon là những hợp chất hữu cơ được tạo thành từ hai nguyên tố carbon (C) và hydrogen (H).",
            "Công thức chung: CₓHᵧ (x, y là số nguyên dương). Ví dụ: CH₄, C₂H₄, C₄H₁₀, C₆H₆...",
            "Ở điều kiện thường, một số hydrocarbon là chất khí (C₁–C₄), còn lại là chất lỏng hoặc rắn. Hầu hết đều nhẹ hơn nước và hầu như không tan trong nước.",
            "Ví dụ quen thuộc: Methane (CH₄ - có trong bùn ao), Propane (C₃H₈ - có trong bình gas), Ethylene (C₂H₄ - sinh ra từ một số quả chín)."
          ],
          "callout": "Mẹo phân biệt: Nếu ngoài C và H còn có O, N, Cl, Br... (ví dụ C₂H₅OH, CH₃COOH) thì đó là DẪN XUẤT của hydrocarbon, KHÔNG phải hydrocarbon."
        },
        {
          "title": "II. Alkane — Khái niệm & Công thức cấu tạo",
          "points": [
            "Alkane (hydrocarbon no) là hydrocarbon mạch hở, chỉ chứa liên kết đơn (C–C, C–H) trong phân tử.",
            "Thành phần phân tử của các alkane hơn kém nhau một hay nhiều nhóm –CH₂–.",
            "Công thức chung: CₙH₂ₙ₊₂ (n ≥ 1, n là số nguyên dương).",
            "Trong phân tử methane (CH₄) có 4 liên kết đơn C–H; trong phân tử CₙH₂ₙ₊₂ có tổng cộng (3n + 1) liên kết đơn."
          ],
          "table": {
            "headers": [
              "Tên gọi",
              "CT phân tử",
              "CT cấu tạo thu gọn",
              "Phân tử khối (amu)"
            ],
            "rows": [
              [
                "Methane",
                "CH₄",
                "CH₄",
                "16"
              ],
              [
                "Ethane",
                "C₂H₆",
                "CH₃–CH₃",
                "30"
              ],
              [
                "Propane",
                "C₃H₈",
                "CH₃–CH₂–CH₃",
                "44"
              ],
              [
                "Butane",
                "C₄H₁₀",
                "CH₃–CH₂–CH₂–CH₃",
                "58"
              ]
            ]
          },
          "diagramSvg": "alkane-structures"
        },
        {
          "title": "III. Phản ứng cháy của Alkane",
          "points": [
            "Phản ứng cháy của alkane trong không khí tạo sản phẩm chủ yếu là carbon dioxide (CO₂) và hơi nước (H₂O).",
            "Phương trình minh họa: CH₄ + 2O₂ —(t°)→ CO₂ + 2H₂O",
            "Phương trình propane: C₃H₈ + 5O₂ —(t°)→ 3CO₂ + 4H₂O",
            "Phương trình butane: C₄H₁₀ + (13/2)O₂ —(t°)→ 4CO₂ + 5H₂O (hay 2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O)",
            "Nhận xét định lượng quan trọng: Khi đốt cháy hoàn toàn alkane luôn thu được n(CO₂) < n(H₂O) và n(alkane) = n(H₂O) - n(CO₂).",
            "Phản ứng tỏa nhiệt mạnh nên alkane được dùng làm nhiên liệu phổ biến."
          ],
          "callout": "Thí nghiệm đốt khí methane: Úp ống nghiệm khô trên ngọn lửa thấy có giọt nước đọng (có H₂O); rót nước vôi trong Ca(OH)₂ vào thấy vẩn đục trắng CaCO₃ (có CO₂)."
        },
        {
          "title": "IV. Ứng dụng làm nhiên liệu",
          "table": {
            "headers": [
              "Nhiên liệu khí hóa lỏng",
              "Nhiên liệu lỏng",
              "Nhiên liệu rắn"
            ],
            "rows": [
              [
                "Propane và butane dễ hóa lỏng, thành phần chính của LPG dùng cho bật lửa, bếp gas, một số động cơ.",
                "Alkane lỏng (C₅–C₁₇) dùng làm xăng, dầu hỏa, dầu diesel, nhiên liệu phản lực (jet fuel).",
                "Alkane rắn dùng làm nến paraffin."
              ]
            ]
          },
          "points": [
            "Methane (CH₄) là thành phần chính của khí thiên nhiên, khí mỏ dầu, biogas — dùng đun nấu, nhà máy luyện kim, gốm sứ, nhiệt điện.",
            "Xăng, dầu diesel, LPG đều là nhiên liệu hóa thạch; khi sử dụng cần lưu ý an toàn phòng cháy nổ và giảm phát thải khí nhà kính (CO₂, CH₄)."
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Hydrocarbon là gì?",
          "back": "Là hợp chất hữu cơ chỉ được tạo thành từ hai nguyên tố carbon (C) và hydrogen (H). Công thức chung: CₓHᵧ.",
          "tag": "Khái niệm"
        },
        {
          "front": "Alkane có đặc điểm cấu tạo nào?",
          "back": "Là hydrocarbon mạch hở, chỉ chứa các liên kết đơn (C–C, C–H) trong phân tử.",
          "tag": "Cấu tạo"
        },
        {
          "front": "Công thức chung của alkane là gì?",
          "back": "CₙH₂ₙ₊₂ (với n ≥ 1, n là số nguyên dương).",
          "tag": "Công thức"
        },
        {
          "front": "Tên gọi 4 alkane đầu tiên (C₁ → C₄)?",
          "back": "C₁: Methane (CH₄, M=16)\nC₂: Ethane (C₂H₆, M=30)\nC₃: Propane (C₃H₈, M=44)\nC₄: Butane (C₄H₁₀, M=58)",
          "tag": "Danh pháp"
        },
        {
          "front": "So sánh n(CO₂) và n(H₂O) khi đốt cháy hoàn toàn alkane?",
          "back": "Luôn có n(CO₂) < n(H₂O).\nSố mol alkane = n(H₂O) - n(CO₂).",
          "tag": "Định lượng"
        },
        {
          "front": "Thành phần chính của khí biogas và khí thiên nhiên?",
          "back": "Khí methane (CH₄). Đây là nhiên liệu sạch hơn than nhưng cũng là khí gây hiệu ứng nhà kính.",
          "tag": "Thực tế"
        },
        {
          "front": "Thành phần chính của khí hóa lỏng LPG (bình gas)?",
          "back": "Hỗn hợp propane (C₃H₈) và butane (C₄H₁₀) dễ hóa lỏng.",
          "tag": "Thực tế"
        },
        {
          "front": "Tính tan và khối lượng riêng của hydrocarbon so với nước?",
          "back": "Hầu hết nhẹ hơn nước và hầu như không tan trong nước.",
          "tag": "Tính chất vật lý"
        },
        {
          "front": "Phản ứng cháy của methane (CH₄)?",
          "back": "CH₄ + 2O₂ —(t°)→ CO₂ + 2H₂O\nPhản ứng tỏa nhiều nhiệt.",
          "tag": "Phương trình"
        }
      ],
      "mcqQuestions": [
        {
          "id": "alk-q1",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Alkane là các hydrocarbon",
          "options": [
            "no, mạch vòng.",
            "no, mạch hở.",
            "không no, mạch hở.",
            "không no, mạch vòng."
          ],
          "correctIndex": 1,
          "explanation": "Alkane là hydrocarbon no, mạch hở, trong phân tử chỉ chứa các liên kết đơn C–C và C–H."
        },
        {
          "id": "alk-q2",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Alkane là những hydrocarbon no, mạch hở, có công thức chung là",
          "options": [
            "CₙH₂ₙ₊₂ (n ≥ 1).",
            "CₙH₂ₙ (n ≥ 2).",
            "CₙH₂ₙ₋₂ (n ≥ 2).",
            "CₙH₂ₙ₋₆ (n ≥ 6)."
          ],
          "correctIndex": 0,
          "explanation": "Alkane có công thức chung CₙH₂ₙ₊₂ (n ≥ 1, n nguyên dương). CₙH₂ₙ là alkene."
        },
        {
          "id": "alk-q3",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Công thức phân tử nào sau đây KHÔNG phải là alkane?",
          "options": [
            "C₂H₆.",
            "C₃H₆.",
            "C₄H₁₀.",
            "C₅H₁₂."
          ],
          "correctIndex": 1,
          "explanation": "C₃H₆ có dạng CₙH₂ₙ (n = 3) nên là alkene (hoặc cycloalkane), không thỏa mãn CₙH₂ₙ₊₂."
        },
        {
          "id": "alk-q4",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Dãy các alkane được sắp xếp theo thứ tự tăng dần phân tử khối là",
          "options": [
            "hexane, heptane, propane, methane, ethane.",
            "methane, ethane, propane, hexane, heptane.",
            "heptane, hexane, propane, ethane, methane.",
            "methane, ethane, propane, heptane, hexane."
          ],
          "correctIndex": 1,
          "explanation": "Số C tăng dần: methane (1C) < ethane (2C) < propane (3C) < hexane (6C) < heptane (7C)."
        },
        {
          "id": "alk-q5",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Trong công nghiệp, alkane có ứng dụng chủ yếu là",
          "options": [
            "làm nhiên liệu, nguyên liệu.",
            "làm thực phẩm.",
            "làm hương liệu.",
            "làm mĩ phẩm."
          ],
          "correctIndex": 0,
          "explanation": "Alkane cháy tỏa nhiệt mạnh nên được ứng dụng làm nhiên liệu (xăng, dầu, LPG, khí thiên nhiên) và nguyên liệu tổng hợp hóa chất."
        },
        {
          "id": "alk-q6",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Trong phân tử methane (CH₄) có",
          "options": [
            "4 liên kết đơn C–H.",
            "1 liên kết đôi C=H và 3 liên kết đơn C–H.",
            "2 liên kết đơn C–H và 2 liên kết đôi C=H.",
            "1 liên kết đơn C–H và 3 liên kết đôi C=H."
          ],
          "correctIndex": 0,
          "explanation": "Carbon hóa trị IV liên kết với 4 nguyên tử H (hóa trị I) bằng 4 liên kết đơn C–H."
        },
        {
          "id": "alk-q7",
          "type": "theory",
          "difficulty": "Trung bình",
          "question": "Phát biểu nào sau đây KHÔNG đúng ở điều kiện thường về alkane?",
          "options": [
            "Các alkane từ C₁ đến C₄ và neopentane ở trạng thái khí.",
            "Các alkane từ C₅ đến C₁₇ (trừ neopentane) ở trạng thái lỏng.",
            "Các alkane không tan hoặc tan rất ít trong nước và nhẹ hơn nước.",
            "Các alkane không tan hoặc tan rất ít trong các dung môi hữu cơ."
          ],
          "correctIndex": 3,
          "explanation": "Alkane hầu như không tan trong nước nhưng tan tốt trong nhiều dung môi hữu cơ không phân cực (như xăng, benzene...)."
        },
        {
          "id": "alk-q8",
          "type": "theory",
          "difficulty": "Trung bình",
          "question": "Phát biểu nào sau đây về hydrocarbon là đúng?",
          "options": [
            "Những hợp chất mà trong phân tử chỉ có liên kết đơn là hydrocarbon no.",
            "Hydrocarbon chỉ có liên kết đơn trong phân tử là hydrocarbon no.",
            "Hydrocarbon có các liên kết đơn trong phân tử là hydrocarbon no.",
            "Hydrocarbon có ít nhất một liên kết đơn trong phân tử là hydrocarbon no."
          ],
          "correctIndex": 1,
          "explanation": "Hydrocarbon no phải (1) là hydrocarbon (chỉ gồm C, H) và (2) CHỈ chứa liên kết đơn (không có nối đôi hay nối ba)."
        },
        {
          "id": "alk-q9",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Biogas là loại khí sinh học sản xuất bằng cách ủ kín chất thải hữu cơ. Thành phần chính của biogas là",
          "options": [
            "N₂.",
            "CO₂.",
            "CH₄.",
            "NH₃."
          ],
          "correctIndex": 2,
          "explanation": "Thành phần chính của khí biogas là methane (CH₄), dùng làm nhiên liệu đun nấu, chạy máy phát điện."
        },
        {
          "id": "alk-q10",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Cho phương trình hóa học: 2X + 7O₂ —(t°)→ 4CO₂ + 6H₂O. Công thức của X là",
          "options": [
            "C₂H₂.",
            "C₂H₄.",
            "C₂H₆.",
            "C₆H₆."
          ],
          "correctIndex": 2,
          "explanation": "Bảo toàn nguyên tố: số C trong X = 4/2 = 2; số H trong X = 12/2 = 6 ⇒ X là C₂H₆ (ethane)."
        },
        {
          "id": "alk-q11",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Phần trăm khối lượng carbon trong C₄H₁₀ là",
          "options": [
            "28,57%.",
            "82,76%.",
            "17,24%.",
            "96,77%."
          ],
          "correctIndex": 1,
          "explanation": "M(C₄H₁₀) = 4×12 + 10 = 58 amu. %C = (48/58)×100% ≈ 82,76%."
        },
        {
          "id": "alk-q12",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Trong phân tử hydrocarbon X, hydrogen chiếm 25% về khối lượng. Công thức phân tử của X là",
          "options": [
            "CH₄.",
            "C₂H₄.",
            "C₂H₆.",
            "C₆H₆."
          ],
          "correctIndex": 0,
          "explanation": "Với CH₄: M = 16, %H = (4/16)×100% = 25%."
        },
        {
          "id": "alk-q13",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Khi đốt cháy hoàn toàn 1,2395 lít alkane X (đkc), thu được 6,1975 lít khí CO₂ (đkc). Công thức phân tử của X là",
          "options": [
            "C₃H₈.",
            "C₅H₁₀.",
            "C₄H₁₀.",
            "C₅H₁₂."
          ],
          "correctIndex": 3,
          "explanation": "n(X) = 1,2395/24,79 = 0,05 mol; n(CO₂) = 6,1975/24,79 = 0,25 mol ⇒ số C = 0,25/0,05 = 5. Alkane ⇒ C₅H₁₂."
        },
        {
          "id": "alk-q14",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Đốt cháy hoàn toàn một hydrocarbon X, thu được 7,437 lít CO₂ (đkc) và 7,2 gam nước. Công thức phân tử của X là",
          "options": [
            "C₂H₆.",
            "C₃H₈.",
            "C₄H₁₀.",
            "CH₄."
          ],
          "correctIndex": 1,
          "explanation": "n(CO₂) = 7,437/24,79 = 0,3 mol; n(H₂O) = 7,2/18 = 0,4 mol ⇒ n(H) = 0,8 mol. Tỉ lệ C : H = 0,3 : 0,8 = 3 : 8 ⇒ C₃H₈."
        },
        {
          "id": "alk-q15",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Đốt cháy hoàn toàn m gam butane (C₄H₁₀), thu được tổng thể tích CO₂ và hơi nước là 22,311 lít (đkc). Giá trị của m là",
          "options": [
            "4,5.",
            "5,0.",
            "5,8.",
            "6,0."
          ],
          "correctIndex": 2,
          "explanation": "C₄H₁₀ → 4CO₂ + 5H₂O. Tổng số mol = 22,311/24,79 = 0,9 mol = (4+5)×n(C₄H₁₀) ⇒ n(C₄H₁₀) = 0,1 mol ⇒ m = 0,1 × 58 = 5,8 g."
        },
        {
          "id": "alk-q16",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Khối lượng khí CO₂ và H₂O thu được khi đốt cháy hoàn toàn 8 gam khí methane (CH₄) lần lượt là",
          "options": [
            "44 gam và 9 gam.",
            "22 gam và 9 gam.",
            "22 gam và 18 gam.",
            "22 gam và 36 gam."
          ],
          "correctIndex": 2,
          "explanation": "n(CH₄) = 8/16 = 0,5 mol. Theo PT: n(CO₂) = 0,5 mol (m = 22 g); n(H₂O) = 1 mol (m = 18 g)."
        },
        {
          "id": "alk-q17",
          "type": "practice",
          "difficulty": "Khá",
          "question": "Đốt cháy hoàn toàn 12,395 lít khí methane (đkc). Thể tích không khí (đkc, giả sử O₂ chiếm 20% thể tích) cần dùng là",
          "options": [
            "123,95 lít.",
            "317,85 lít.",
            "540 lít.",
            "743,7 lít."
          ],
          "correctIndex": 0,
          "explanation": "n(CH₄) = 12,395/24,79 = 0,5 mol ⇒ n(O₂) = 1 mol ⇒ V(O₂) = 24,79 L ⇒ V(kk) = 5 × 24,79 = 123,95 L."
        },
        {
          "id": "alk-q18",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Tỉ khối hơi của một alkane đối với khí methane là 1,875. Công thức phân tử của alkane là",
          "options": [
            "C₃H₈.",
            "C₂H₆.",
            "C₄H₁₀.",
            "C₅H₁₂."
          ],
          "correctIndex": 1,
          "explanation": "M = 16 × 1,875 = 30 amu. Với alkane: 14n + 2 = 30 ⇒ n = 2 ⇒ C₂H₆."
        },
        {
          "id": "alk-q19",
          "type": "practice",
          "difficulty": "Khá",
          "question": "Đốt cháy hoàn toàn một alkane, thu được 0,2 mol khí CO₂ và 5,4 gam nước. Công thức phân tử của alkane là",
          "options": [
            "CH₄.",
            "C₂H₆.",
            "C₃H₈.",
            "C₄H₁₀."
          ],
          "correctIndex": 1,
          "explanation": "n(H₂O) = 5,4/18 = 0,3 mol ⇒ n(alkane) = 0,3 − 0,2 = 0,1 mol ⇒ số C = 0,2/0,1 = 2 ⇒ C₂H₆."
        },
        {
          "id": "alk-q20",
          "type": "practice",
          "difficulty": "Khá",
          "question": "Đốt cháy hoàn toàn hỗn hợp X gồm hai alkane kế tiếp trong dãy đồng đẳng, thu được 24,2 gam CO₂ và 12,6 gam H₂O. Công thức của 2 alkane là",
          "options": [
            "CH₄ và C₂H₆.",
            "C₂H₆ và C₃H₈.",
            "C₃H₈ và C₄H₁₀.",
            "C₄H₁₀ và C₅H₁₂."
          ],
          "correctIndex": 2,
          "explanation": "n(CO₂) = 24,2/44 = 0,55 mol; n(H₂O) = 12,6/18 = 0,70 mol ⇒ n(X) = 0,70 − 0,55 = 0,15 mol ⇒ n̄ = 0,55/0,15 ≈ 3,67 ⇒ C₃H₈ và C₄H₁₀."
        }
      ],
      "trueFalseQuestions": [
        {
          "id": "alk-tf1",
          "prompt": "Đặc điểm của liên kết hóa học trong hợp chất hữu cơ:",
          "statements": [
            {
              "label": "a)",
              "text": "Liên kết cộng hóa trị được hình thành do sự cho và nhận electron hoàn toàn giữa các nguyên tử.",
              "correct": false,
              "explanation": "Sai. Đó là liên kết ion; liên kết cộng hóa trị hình thành do sự dùng chung cặp electron."
            },
            {
              "label": "b)",
              "text": "Hóa trị phổ biến và đặc trưng của carbon trong các hợp chất hữu cơ là IV.",
              "correct": true,
              "explanation": "Đúng. Carbon luôn có hóa trị IV trong hầu hết hợp chất hữu cơ."
            },
            {
              "label": "c)",
              "text": "Việc xác định cấu trúc phân tử hợp chất hữu cơ không liên quan đến xem xét các liên kết cộng hóa trị.",
              "correct": false,
              "explanation": "Sai. Trật tự và loại liên kết cộng hóa trị quyết định cấu trúc phân tử."
            },
            {
              "label": "d)",
              "text": "Trong phân tử ethylene (C₂H₄), mỗi nguyên tử carbon liên kết với ba nguyên tử khác (1 C và 2 H).",
              "correct": true,
              "explanation": "Đúng. Mỗi C liên kết với 1 nguyên tử C kia (nối đôi) và 2 nguyên tử H (nối đơn)."
            }
          ]
        },
        {
          "id": "alk-tf2",
          "prompt": "Cách phân loại các hợp chất hữu cơ:",
          "statements": [
            {
              "label": "a)",
              "text": "Dẫn xuất của hydrocarbon chỉ chứa duy nhất hai nguyên tố là carbon và hydrogen.",
              "correct": false,
              "explanation": "Sai. Chỉ chứa C và H là hydrocarbon; dẫn xuất còn chứa thêm O, N, Cl, S..."
            },
            {
              "label": "b)",
              "text": "Hydrocarbon là những hợp chất có thể chứa nhiều nguyên tố khác ngoài carbon và hydrogen.",
              "correct": false,
              "explanation": "Sai. Hydrocarbon CHỈ chứa C và H."
            },
            {
              "label": "c)",
              "text": "Việc phân loại hợp chất hữu cơ là hydrocarbon hay dẫn xuất không dựa vào thành phần nguyên tố.",
              "correct": false,
              "explanation": "Sai. Dựa trực tiếp vào thành phần nguyên tố."
            },
            {
              "label": "d)",
              "text": "Các hợp chất chỉ chứa carbon và hydrogen được gọi là hydrocarbon, không phải dẫn xuất của hydrocarbon.",
              "correct": true,
              "explanation": "Đúng. Đây là định nghĩa chuẩn của hydrocarbon."
            }
          ]
        },
        {
          "id": "alk-tf3",
          "prompt": "Cấu trúc phân tử và hiện tượng đồng phân trong hóa học hữu cơ:",
          "statements": [
            {
              "label": "a)",
              "text": "Ethanol và dimethyl ether là hai chất đồng phân cấu tạo, cùng CTPT C₂H₆O nhưng khác nhau về trật tự liên kết.",
              "correct": true,
              "explanation": "Đúng. CH₃–CH₂–OH và CH₃–O–CH₃ cùng là C₂H₆O."
            },
            {
              "label": "b)",
              "text": "Các chất đồng phân, dù có cùng công thức phân tử, thường có các tính chất vật lý và hóa học khác nhau.",
              "correct": true,
              "explanation": "Đúng. Do cấu tạo phân tử khác nhau nên tính chất khác nhau."
            },
            {
              "label": "c)",
              "text": "Trật tự liên kết của các nguyên tử là yếu tố quyết định các tính chất đặc trưng của hợp chất hữu cơ.",
              "correct": true,
              "explanation": "Đúng. Mỗi chất hữu cơ có một trật tự liên kết xác định."
            },
            {
              "label": "d)",
              "text": "Các hợp chất có trật tự liên kết nguyên tử khác nhau thì luôn có tính chất hóa học giống hệt nhau.",
              "correct": false,
              "explanation": "Sai. Khác trật tự liên kết dẫn đến khác tính chất."
            }
          ]
        },
        {
          "id": "alk-tf4",
          "prompt": "Các loại cấu trúc mạch carbon trong phân tử:",
          "statements": [
            {
              "label": "a)",
              "text": "Butane (C₄H₁₀) chỉ có thể có cấu trúc mạch thẳng.",
              "correct": false,
              "explanation": "Sai. C₄H₁₀ có cả mạch thẳng (butane) và mạch nhánh (isobutane)."
            },
            {
              "label": "b)",
              "text": "Propane (C₃H₈) có cấu trúc mạch thẳng (không phân nhánh).",
              "correct": true,
              "explanation": "Đúng. C₃H₈ chỉ có 3 nguyên tử C nối liền nhau: CH₃–CH₂–CH₃."
            },
            {
              "label": "c)",
              "text": "Để phân loại cấu trúc mạch carbon, cần xem xét cách các nguyên tử carbon liên kết với nhau.",
              "correct": true,
              "explanation": "Đúng. Mạch hở không nhánh, mạch nhánh hoặc mạch vòng."
            },
            {
              "label": "d)",
              "text": "Cyclohexane (C₆H₁₂) có cấu trúc mạch vòng.",
              "correct": true,
              "explanation": "Đúng. 6 nguyên tử C tạo thành vòng kín."
            }
          ]
        }
      ],
      "essayQuestions": [
        {
          "id": "alk-es1",
          "title": "Câu 1: So sánh cấu tạo Methane, Propane, Ethylene",
          "question": "a) Nhận xét đặc điểm chung về thành phần nguyên tố của methane (CH₄), propane (C₃H₈) và ethylene (C₂H₄).\nb) So sánh loại liên kết cộng hóa trị giữa các nguyên tử trong phân tử của ba chất trên.",
          "hint": "Cả 3 đều chỉ chứa nguyên tố nào? Chú ý liên kết giữa C–C trong ethylene có gì khác?",
          "sampleAnswer": "a) Cả ba chất đều chỉ được cấu tạo từ hai nguyên tố là carbon (C) và hydrogen (H) ⇒ đều là hydrocarbon.\nb) Methane (CH₄): có 4 liên kết đơn C–H.\nPropane (C₃H₈): chỉ có liên kết đơn (2 liên kết C–C và 8 liên kết C–H).\nEthylene (C₂H₄): có 4 liên kết đơn C–H và 1 liên kết đôi C=C."
        },
        {
          "id": "alk-es2",
          "title": "Câu 2: Phân loại Alkane & Xác định CTPT",
          "question": "a) Chỉ ra các alkane trong số: (1) CH₃–CH₂–CH₃; (2) CH₂=CH₂; (3) CH₃–CH₂–CH₂–CH₃; (4) cyclobutane (vòng 4 C).\nb) Hydrocarbon A là alkane có khối lượng phân tử 44 amu. Xác định CTPT và viết CTCT của A.",
          "hint": "Alkane phải mạch hở và chỉ chứa liên kết đơn. Dùng 14n + 2 = 44.",
          "sampleAnswer": "a) Các alkane là (1) CH₃–CH₂–CH₃ (propane) và (3) CH₃–CH₂–CH₂–CH₃ (butane). Loại (2) vì có nối đôi, loại (4) vì mạch vòng.\nb) Đặt A là CₙH₂ₙ₊₂ ⇒ 14n + 2 = 44 ⇒ 14n = 42 ⇒ n = 3.\nVậy CTPT là C₃H₈ (propane). CTCT thu gọn: CH₃–CH₂–CH₃."
        },
        {
          "id": "alk-es3",
          "title": "Câu 3: Tính chất vật lý & ứng dụng thực tiễn",
          "question": "a) Dự đoán hiện tượng xảy ra khi cho xăng và dầu hỏa vào nước.\nb) Vì sao người ta thường dùng xăng để rửa sạch các vết bẩn dầu mỡ?",
          "hint": "Nhớ lại tính tan và khối lượng riêng của hydrocarbon.",
          "sampleAnswer": "a) Xăng và dầu hỏa là hỗn hợp các hydrocarbon không tan trong nước và nhẹ hơn nước ⇒ khi cho vào nước sẽ nổi lên trên mặt nước và tách thành 2 lớp.\nb) Vết bẩn dầu mỡ cũng là chất hữu cơ hầu như không tan trong nước nhưng tan tốt trong xăng (dung môi hữu cơ). Vì vậy dùng xăng có thể hòa tan và rửa sạch vết dầu mỡ."
        },
        {
          "id": "alk-es4",
          "title": "Câu 4: Tách và làm sạch khí",
          "question": "Nêu phương pháp hóa học để:\na) Loại bỏ khí carbonic (CO₂) ra khỏi hỗn hợp CO₂ và methane (CH₄).\nb) Loại bỏ khí methane (CH₄) ra khỏi hỗn hợp CO₂ và CH₄? (Mở rộng tư duy)",
          "hint": "CO₂ tác dụng với dung dịch kiềm nào tạo kết tủa? Còn CH₄ khó tan và trơ với dung dịch kiềm.",
          "sampleAnswer": "a) Dẫn hỗn hợp khí qua bình đựng dung dịch nước vôi trong dư Ca(OH)₂: CO₂ bị giữ lại tạo kết tủa trắng (CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O), còn CH₄ không phản ứng thoát ra ngoài.\nb) Với hỗn hợp CO₂ và CH₄, muốn giữ riêng CO₂ thì dẫn qua Ca(OH)₂ tạo CaCO₃ lọc lấy kết tủa, sau đó nung nóng kết tủa (CaCO₃ —t°→ CaO + CO₂↑) hoặc cho tác dụng với dung dịch HCl để thu lại CO₂ tinh khiết."
        }
      ]
    },
    {
      "id": "bai23-alkene",
      "topicId": "hoa-huu-co",
      "number": "Bài 23",
      "title": "Alkene (Ethylene)",
      "summary": "Cấu tạo đặc trưng chứa một liên kết đôi C=C, phản ứng cháy (nCO₂ = nH₂O), phản ứng cộng làm mất màu nước bromine và phản ứng trùng hợp tạo PE.",
      "durationMinutes": 35,
      "difficulty": "Trung bình",
      "tags": [
        "CₙH₂ₙ",
        "Liên kết đôi C=C",
        "Nước Br₂",
        "Trùng hợp PE"
      ],
      "originalPages": [
        "assets/docs/bai23-alkene/page-1.png",
        "assets/docs/bai23-alkene/page-2.png",
        "assets/docs/bai23-alkene/page-3.png"
      ],
      "keyFormulas": [
        "Alkene: CₙH₂ₙ (n ≥ 2, có 1 liên kết đôi C=C)",
        "Phản ứng cháy: CₙH₂ₙ + (3n/2)O₂ —(t°)→ nCO₂ + nH₂O  ⇒ n(CO₂) = n(H₂O)",
        "Phản ứng cộng Br₂: CH₂=CH₂ + Br₂ → Br–CH₂–CH₂–Br (1,2-dibromoethane)",
        "Phản ứng trùng hợp: nCH₂=CH₂ —(t°, xt, p)→ –(CH₂–CH₂)ₙ– (Polyethylene – PE)"
      ],
      "theorySections": [
        {
          "title": "I. Khái niệm Alkene & Cấu tạo Ethylene",
          "points": [
            "Alkene là hydrocarbon mạch hở, chứa các liên kết đơn và có MỘT liên kết đôi (C=C) trong phân tử.",
            "Công thức chung: CₙH₂ₙ (n ≥ 2, n là số nguyên dương).",
            "Alkene đơn giản nhất là ethylene: CTPT C₂H₄, CTCT thu gọn CH₂=CH₂.",
            "Trong liên kết đôi C=C có 1 liên kết kém bền (liên kết π), dễ bị phá vỡ ⇒ tạo nên tính chất hóa học đặc trưng (phản ứng cộng, trùng hợp) của alkene."
          ],
          "diagramSvg": "ethylene-structure"
        },
        {
          "title": "II. Tính chất vật lí của Ethylene",
          "points": [
            "Là chất khí, không màu, không mùi.",
            "Ít tan trong nước.",
            "Nhẹ hơn không khí (M = 28 < 29, tỉ khối d(C₂H₄/kk) = 28/29 ≈ 0,966)."
          ]
        },
        {
          "title": "III. Tính chất hóa học đặc trưng",
          "points": [
            "1. Phản ứng cháy (tỏa nhiều nhiệt): C₂H₄ + 3O₂ —(t°)→ 2CO₂ + 2H₂O. Nhận xét: luôn thu được n(CO₂) = n(H₂O).",
            "2. Phản ứng cộng với nước bromine (nhận biết alkene): CH₂=CH₂(k) + Br₂(dd) → Br–CH₂–CH₂–Br(l). Hiện tượng: nước bromine màu vàng da cam bị mất màu.",
            "Khối lượng bình bromine tăng lên chính bằng khối lượng alkene bị hấp thụ: m(bình tăng) = m(alkene).",
            "3. Phản ứng trùng hợp: nCH₂=CH₂ —(t°, xt, p)→ –(CH₂–CH₂)ₙ– (Polyethylene – PE). Nhựa PE là chất rắn, không tan trong nước, không độc nhưng rất khó phân hủy sinh học."
          ],
          "callout": "Phân biệt Alkane (CH₄) và Alkene (C₂H₄): Dẫn từng khí qua dung dịch nước bromine (Br₂). Khí làm mất màu nước bromine là ethylene (C₂H₄); không có hiện tượng là methane (CH₄)."
        },
        {
          "title": "IV. Ứng dụng của Ethylene",
          "points": [
            "Tổng hợp polymer: sản xuất nhựa PE (túi nilon, màng bọc thực phẩm, chai lọ), PVC.",
            "Tổng hợp hóa chất công nghiệp: ethylic alcohol (CH₂=CH₂ + H₂O —(acid, t°)→ C₂H₅OH), acetic acid, dung môi (1,2-dichloroethane).",
            "Trong nông nghiệp: kích thích quả mau chín (ủ chuối, xoài...)."
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Công thức chung của alkene?",
          "back": "CₙH₂ₙ (n ≥ 2, mạch hở, có 1 liên kết đôi C=C).",
          "tag": "Công thức"
        },
        {
          "front": "Vì sao ethylene dễ tham gia phản ứng cộng?",
          "back": "Vì trong liên kết đôi C=C có 1 liên kết kém bền (liên kết π), dễ bị phá vỡ trong phản ứng hóa học.",
          "tag": "Cấu tạo"
        },
        {
          "front": "Thuốc thử nhận biết ethylene và methane?",
          "back": "Dung dịch nước bromine (Br₂) màu vàng da cam: Ethylene làm mất màu; Methane không phản ứng.",
          "tag": "Nhận biết"
        },
        {
          "front": "Sản phẩm của C₂H₄ + Br₂ là gì?",
          "back": "1,2-dibromoethane (Br–CH₂–CH₂–Br hay C₂H₄Br₂), chất lỏng không màu.",
          "tag": "Phương trình"
        },
        {
          "front": "So sánh n(CO₂) và n(H₂O) khi đốt cháy hoàn toàn alkene?",
          "back": "Luôn bằng nhau: n(CO₂) = n(H₂O).",
          "tag": "Định lượng"
        },
        {
          "front": "Sản phẩm trùng hợp của ethylene là gì?",
          "back": "Polyethylene (nhựa PE): –(CH₂–CH₂)ₙ–. Chất rắn, không tan trong nước, khó phân hủy sinh học.",
          "tag": "Trùng hợp"
        },
        {
          "front": "Phương trình tổng hợp ethylic alcohol từ ethylene?",
          "back": "CH₂=CH₂ + H₂O —(acid, t°)→ C₂H₅OH",
          "tag": "Công nghiệp"
        },
        {
          "front": "Ứng dụng đặc biệt của ethylene trong nông nghiệp?",
          "back": "Kích thích trái cây mau chín.",
          "tag": "Thực tế"
        }
      ],
      "mcqQuestions": [
        {
          "id": "ale-q1",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Khí ethylene có tính chất vật lý là",
          "options": [
            "chất khí không màu, không mùi, tan trong nước, nhẹ hơn không khí.",
            "chất khí không màu, không mùi, ít tan trong nước, nhẹ hơn không khí.",
            "chất khí màu vàng lục, không mùi, ít tan trong nước, nặng hơn không khí.",
            "chất khí không màu, mùi hắc, ít tan trong nước, nặng hơn không khí."
          ],
          "correctIndex": 1,
          "explanation": "Ethylene (C₂H₄, M = 28) là khí không màu, không mùi, ít tan trong nước, nhẹ hơn không khí (28 < 29)."
        },
        {
          "id": "ale-q2",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Phản ứng giữa khí ethylene với dung dịch nước bromine thuộc loại",
          "options": [
            "phản ứng cộng.",
            "phản ứng thế.",
            "phản ứng trùng hợp.",
            "phản ứng trao đổi."
          ],
          "correctIndex": 0,
          "explanation": "Phân tử Br₂ cộng vào nối đôi C=C tạo 1,2-dibromoethane."
        },
        {
          "id": "ale-q3",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Sản phẩm thu được của phản ứng trùng hợp ethylene (eten) là",
          "options": [
            "(–CH₂=CH₂–)ₙ",
            "(–CH₂–CH₂–)ₙ",
            "(–CH=CH–)ₙ",
            "(–CH₃–CH₃–)ₙ"
          ],
          "correctIndex": 1,
          "explanation": "Liên kết kém bền trong nối đôi bị phá vỡ để nối dài thành mạch đơn: (–CH₂–CH₂–)ₙ (nhựa PE)."
        },
        {
          "id": "ale-q4",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Điểm khác biệt cơ bản trong cấu tạo phân tử của ethylene so với methane là",
          "options": [
            "hóa trị của nguyên tố carbon.",
            "liên kết giữa hai nguyên tử carbon.",
            "hóa trị của hydrogen.",
            "liên kết đôi của ethylene so với liên kết đơn của methane."
          ],
          "correctIndex": 3,
          "explanation": "Ethylene có 1 liên kết đôi C=C, trong khi methane chỉ có các liên kết đơn C–H."
        },
        {
          "id": "ale-q5",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Điểm giống nhau về tính chất hóa học giữa khí CH₄ và C₂H₄ là đều",
          "options": [
            "tham gia phản ứng cộng với dung dịch bromine.",
            "tham gia phản ứng cộng với khí hydrogen.",
            "tham gia phản ứng trùng hợp.",
            "tham gia phản ứng cháy với khí oxygen sinh ra CO₂ và H₂O."
          ],
          "correctIndex": 3,
          "explanation": "Cả alkane và alkene đều là hydrocarbon nên đều cháy sinh ra CO₂ và H₂O."
        },
        {
          "id": "ale-q6",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Hóa chất dùng để loại bỏ khí ethylene có lẫn trong khí methane là",
          "options": [
            "dung dịch bromine.",
            "dung dịch phenolphthalein.",
            "dung dịch hydrochloric acid.",
            "dung dịch nước vôi trong."
          ],
          "correctIndex": 0,
          "explanation": "Dẫn qua dung dịch Br₂ dư: C₂H₄ bị hấp thụ hết, CH₄ không phản ứng thoát ra tinh khiết."
        },
        {
          "id": "ale-q7",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Chất nào sau đây có tác dụng kích thích quả mau chín?",
          "options": [
            "methane.",
            "ethane.",
            "ethylene.",
            "acetylene."
          ],
          "correctIndex": 2,
          "explanation": "Ethylene là hormone thực vật dạng khí giúp thúc đẩy quả mau chín."
        },
        {
          "id": "ale-q8",
          "type": "theory",
          "difficulty": "Trung bình",
          "question": "Trong điều kiện nhiệt độ, áp suất không đổi thì khí ethylene phản ứng cháy với khí oxygen theo tỉ lệ thể tích là",
          "options": [
            "1 lít C₂H₄ phản ứng với 3 lít O₂.",
            "1 lít C₂H₄ phản ứng với 2 lít O₂.",
            "2 lít C₂H₄ phản ứng với 2 lít O₂.",
            "2 lít C₂H₄ phản ứng với 3 lít O₂."
          ],
          "correctIndex": 0,
          "explanation": "C₂H₄ + 3O₂ → 2CO₂ + 2H₂O ⇒ tỉ lệ thể tích C₂H₄ : O₂ = 1 : 3."
        },
        {
          "id": "ale-q9",
          "type": "theory",
          "difficulty": "Trung bình",
          "question": "Có hỗn hợp gồm C₂H₄, CH₄, CO₂. Để nhận ra từng khí trong hỗn hợp trên có thể sử dụng lần lượt các hóa chất là",
          "options": [
            "dung dịch nước bromine, SO₂.",
            "KOH; dung dịch nước bromine.",
            "NaOH; dung dịch nước bromine.",
            "Ca(OH)₂; dung dịch nước bromine."
          ],
          "correctIndex": 3,
          "explanation": "Ca(OH)₂ tạo kết tủa trắng nhận biết CO₂; dung dịch Br₂ bị mất màu nhận biết C₂H₄; khí còn lại là CH₄."
        },
        {
          "id": "ale-q10",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Ứng dụng nào sau đây KHÔNG phải là ứng dụng của ethylene?",
          "options": [
            "Điều chế PE.",
            "Điều chế ethylic alcohol và acetic acid.",
            "Điều chế khí gas.",
            "Dùng để ủ trái cây mau chín."
          ],
          "correctIndex": 2,
          "explanation": "Khí gas (LPG) có thành phần chính là propane và butane (alkane), không điều chế từ ethylene."
        },
        {
          "id": "ale-q11",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Khí X có tỉ khối so với hydrogen là 14. Công thức phân tử của khí X là",
          "options": [
            "CH₄.",
            "C₂H₄.",
            "C₂H₆.",
            "C₂H₂."
          ],
          "correctIndex": 1,
          "explanation": "M(X) = 14 × 2 = 28 amu ⇒ C₂H₄ (ethylene)."
        },
        {
          "id": "ale-q12",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Cho 4,2 gam một hydrocarbon X dạng CₙH₂ₙ cộng vừa đủ với Br₂, thu được 20,2 gam sản phẩm cộng. Công thức phân tử của X là",
          "options": [
            "C₄H₈.",
            "C₂H₄.",
            "C₂H₂.",
            "C₃H₆."
          ],
          "correctIndex": 3,
          "explanation": "m(Br₂) = 20,2 − 4,2 = 16 g ⇒ n(Br₂) = 16/160 = 0,1 mol = n(X) ⇒ M(X) = 4,2/0,1 = 42 ⇒ 14n = 42 ⇒ n = 3 (C₃H₆)."
        },
        {
          "id": "ale-q13",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Dẫn 0,2 mol một alkene A qua dung dịch bromine dư, khối lượng bình sau phản ứng tăng 5,6 gam. Công thức phân tử của A là",
          "options": [
            "C₂H₄.",
            "C₃H₆.",
            "C₄H₈.",
            "C₅H₁₀."
          ],
          "correctIndex": 0,
          "explanation": "m(bình tăng) = m(A) = 5,6 g ⇒ M(A) = 5,6 / 0,2 = 28 amu ⇒ C₂H₄."
        },
        {
          "id": "ale-q14",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Trùng hợp 6,1975 lít C₂H₄ (đkc), nếu hiệu suất phản ứng là 90% thì khối lượng polymer PE thu được là",
          "options": [
            "4,3 gam.",
            "7,3 gam.",
            "5,3 gam.",
            "6,3 gam."
          ],
          "correctIndex": 3,
          "explanation": "n(C₂H₄) = 6,1975/24,79 = 0,25 mol ⇒ m(C₂H₄) = 0,25 × 28 = 7 g ⇒ m(PE) = 7 × 90% = 6,3 g."
        },
        {
          "id": "ale-q15",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Cho 1,2395 lít khí ethylene (đkc) phản ứng vừa đủ với dung dịch bromine 5%. Khối lượng dung dịch bromine tham gia phản ứng là",
          "options": [
            "160 gam.",
            "80 gam.",
            "320 gam.",
            "32 gam."
          ],
          "correctIndex": 0,
          "explanation": "n(C₂H₄) = 0,05 mol = n(Br₂) ⇒ m(Br₂) = 0,05 × 160 = 8 g ⇒ m(dd 5%) = 8 / 0,05 = 160 g."
        },
        {
          "id": "ale-q16",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Trùng hợp 60 kg propylene thu được m kg polymer PP, biết hiệu suất H = 70%. Giá trị của m là",
          "options": [
            "42,0 kg.",
            "29,4 kg.",
            "84,0 kg.",
            "60,0 kg."
          ],
          "correctIndex": 0,
          "explanation": "Bảo toàn khối lượng: m(PP) = 60 × 70% = 42,0 kg."
        },
        {
          "id": "ale-q17",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Khối lượng khí ethylene cần dùng để phản ứng hết 8 gam bromine trong dung dịch là",
          "options": [
            "0,7 gam.",
            "7 gam.",
            "1,4 gam.",
            "14 gam."
          ],
          "correctIndex": 2,
          "explanation": "n(Br₂) = 8/160 = 0,05 mol = n(C₂H₄) ⇒ m(C₂H₄) = 0,05 × 28 = 1,4 g."
        },
        {
          "id": "ale-q18",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Cho 2,479 lít khí ethylene (đkc) phản ứng vừa đủ với dung dịch bromine 0,1M. Thể tích dung dịch bromine tham gia phản ứng là",
          "options": [
            "2 lít.",
            "1,5 lít.",
            "1 lít.",
            "0,5 lít."
          ],
          "correctIndex": 2,
          "explanation": "n(C₂H₄) = 2,479/24,79 = 0,1 mol = n(Br₂) ⇒ V = 0,1 / 0,1 = 1 lít."
        }
      ],
      "trueFalseQuestions": [
        {
          "id": "ale-tf1",
          "prompt": "Phản ứng của ethylene với dung dịch bromine:",
          "statements": [
            {
              "label": "a)",
              "text": "Trong phản ứng cộng với bromine, liên kết đôi của ethylene vẫn được bảo toàn nguyên vẹn.",
              "correct": false,
              "explanation": "Sai. Liên kết kém bền trong nối đôi bị phá vỡ thành liên kết đơn."
            },
            {
              "label": "b)",
              "text": "Ethylene không phản ứng và không làm thay đổi màu của dung dịch bromine.",
              "correct": false,
              "explanation": "Sai. Ethylene làm mất màu da cam của dung dịch nước bromine."
            },
            {
              "label": "c)",
              "text": "Phản ứng cộng của ethylene với bromine tạo ra một sản phẩm mới là 1,2-dibromoethane.",
              "correct": true,
              "explanation": "Đúng. CH₂=CH₂ + Br₂ → Br–CH₂–CH₂–Br."
            },
            {
              "label": "d)",
              "text": "Phản ứng giữa ethylene và bromine không phải phản ứng cộng và không có ứng dụng trong phân tích hóa học.",
              "correct": false,
              "explanation": "Sai. Đây là phản ứng cộng dùng để nhận biết alkene."
            }
          ]
        },
        {
          "id": "ale-tf2",
          "prompt": "Phản ứng trùng hợp của ethylene tạo nhựa PE:",
          "statements": [
            {
              "label": "a)",
              "text": "Polyethylene là một chất rắn, không tan trong nước và tương đối trơ về mặt hóa học.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "b)",
              "text": "Phản ứng trùng hợp của ethylene tạo ra một sản phẩm hoàn toàn khác là polypropylene (PP).",
              "correct": false,
              "explanation": "Sai. Ethylene trùng hợp tạo polyethylene (PE), còn propylene mới tạo PP."
            },
            {
              "label": "c)",
              "text": "Để giảm tác động môi trường của polyethylene, cần phát triển các biện pháp tái chế và quản lý chất thải nhựa hiệu quả.",
              "correct": true,
              "explanation": "Đúng. Vì nhựa PE rất khó phân hủy sinh học."
            },
            {
              "label": "d)",
              "text": "Polyethylene không có ứng dụng trong việc sản xuất túi nilon, màng bọc hay chai lọ.",
              "correct": false,
              "explanation": "Sai. Đây chính là những ứng dụng phổ biến nhất của nhựa PE."
            }
          ]
        },
        {
          "id": "ale-tf3",
          "prompt": "Các ứng dụng thực tiễn của Alkene:",
          "statements": [
            {
              "label": "a)",
              "text": "Propylene không phải là monomer được sử dụng để tổng hợp nên bất kỳ loại polymer nào.",
              "correct": false,
              "explanation": "Sai. Propylene là monomer tổng hợp nhựa polypropylene (PP)."
            },
            {
              "label": "b)",
              "text": "Một ứng dụng công nghiệp quan trọng của ethylene là phản ứng hydrat hóa để tạo ra ethanol.",
              "correct": true,
              "explanation": "Đúng. CH₂=CH₂ + H₂O —(acid, t°)→ C₂H₅OH."
            },
            {
              "label": "c)",
              "text": "Việc không ngừng nghiên cứu các quy trình sản xuất và ứng dụng mới, an toàn hơn là cần thiết để khai thác tối đa tiềm năng của alkene.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "d)",
              "text": "Trong nông nghiệp, người ta thường dùng khí propylene để kích thích cho trái cây mau chín.",
              "correct": false,
              "explanation": "Sai. Chất kích thích trái cây chín là ethylene, không phải propylene."
            }
          ]
        },
        {
          "id": "ale-tf4",
          "prompt": "Phản ứng cháy của ethylene và alkene:",
          "statements": [
            {
              "label": "a)",
              "text": "Sản phẩm của phản ứng cháy ethylene là CO₂ và H₂O.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "b)",
              "text": "Phản ứng cháy của 1 phân tử ethylene cần ba phân tử oxygen (O₂).",
              "correct": true,
              "explanation": "Đúng: C₂H₄ + 3O₂ → 2CO₂ + 2H₂O."
            },
            {
              "label": "c)",
              "text": "Để tối ưu hóa hiệu suất nhiệt từ phản ứng cháy của alkene, cần kiểm soát lượng oxygen cung cấp và điều kiện nhiệt độ.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "d)",
              "text": "Alkene khi cháy sinh ra ít nhiệt lượng và không được sử dụng trong công nghiệp.",
              "correct": false,
              "explanation": "Sai. Phản ứng cháy của alkene tỏa rất nhiều nhiệt."
            }
          ]
        }
      ],
      "essayQuestions": [
        {
          "id": "ale-es1",
          "title": "Câu 1: Phân biệt Ethane (C₂H₆) và Ethylene (C₂H₄)",
          "question": "Có hai bình đựng hai chất khí riêng biệt là C₂H₆ và C₂H₄. Chỉ dùng dung dịch bromine có thể phân biệt được hai chất khí trên không? Nêu cách tiến hành và viết PTHH.",
          "hint": "Chất nào có liên kết đôi C=C thì phản ứng cộng với nước Br₂.",
          "sampleAnswer": "Có thể phân biệt được.\nCách tiến hành: Dẫn lần lượt từng khí đi qua 2 ống nghiệm chứa dung dịch nước bromine (màu vàng da cam).\n- Ống nghiệm nào làm mất màu dung dịch Br₂ ⇒ khí đó là C₂H₄ (ethylene).\n  PTHH: CH₂=CH₂ + Br₂ → Br–CH₂–CH₂–Br.\n- Ống nghiệm không có hiện tượng ⇒ khí đó là C₂H₆ (ethane)."
        },
        {
          "id": "ale-es2",
          "title": "Câu 2: Thí nghiệm chuối chín",
          "question": "Chuẩn bị 3 quả chuối xanh và 1 quả chuối vừa chín, hai túi zipper. Túi 1: 2 quả chuối xanh. Túi 2: 1 quả chuối xanh và 1 quả chuối chín. Đóng kín hai túi. Giải thích hiện tượng quan sát được.",
          "hint": "Quả chuối chín giải phóng chất khí nào?",
          "sampleAnswer": "Hiện tượng: Quả chuối xanh ở túi 2 (để chung với quả chín) chín nhanh hơn hẳn so với chuối ở túi 1.\nGiải thích: Quả chuối vừa chín sinh ra khí ethylene (C₂H₄). Ethylene là khí có tác dụng kích thích trái cây mau chín nên khi để kín chung trong túi zipper sẽ đẩy nhanh quá trình chín của quả chuối xanh."
        },
        {
          "id": "ale-es3",
          "title": "Câu 3: Tính thể tích O₂ và không khí đốt cháy C₂H₄",
          "question": "Để đốt cháy hoàn toàn 4,958 lít khí ethylene (đkc) cần phải dùng:\na) Bao nhiêu lít oxygen (đkc)?\nb) Bao nhiêu lít không khí chứa 20% thể tích oxygen (đkc)?",
          "hint": "Viết PTHH C₂H₄ + 3O₂ → 2CO₂ + 2H₂O.",
          "sampleAnswer": "n(C₂H₄) = 4,958 / 24,79 = 0,2 mol.\nPTHH: C₂H₄ + 3O₂ —(t°)→ 2CO₂ + 2H₂O.\na) n(O₂) = 3 × 0,2 = 0,6 mol ⇒ V(O₂) = 0,6 × 24,79 = 14,874 lít.\nb) V(không khí) = 5 × V(O₂) = 5 × 14,874 = 74,37 lít."
        },
        {
          "id": "ale-es4",
          "title": "Câu 4: Điều chế PE trong công nghiệp",
          "question": "Vì sao ethylene có khả năng tham gia phản ứng trùng hợp tạo ra polymer? Để sản xuất được 280 kg polyethylene (PE) thì cần bao nhiêu lít khí ethylene (đkc), giả sử hiệu suất đạt 80%?",
          "hint": "Bảo toàn khối lượng có hiệu suất: m(C₂H₄ lý thuyết) = 280 kg, m(thực tế) = 280 / 0,8.",
          "sampleAnswer": "Ethylene có khả năng trùng hợp vì trong liên kết đôi C=C có 1 liên kết kém bền dễ bị phá vỡ để các phân tử liên kết nối tiếp nhau thành mạch rất dài.\nTính toán:\nTheo bảo toàn khối lượng (với H = 80%): m(C₂H₄ cần) = 280 / 0,8 = 350 kg = 350 000 g.\nn(C₂H₄) = 350 000 / 28 = 12 500 mol.\nV(C₂H₄, đkc) = 12 500 × 24,79 = 309 875 lít (≈ 309,875 m³)."
        }
      ]
    },
    {
      "id": "bai26-acetic-acid",
      "topicId": "hoa-huu-co",
      "number": "Bài 26",
      "title": "Acetic Acid",
      "summary": "Nhóm chức –COOH gây tính acid đặc trưng, tính chất vật lí (giấm ăn 2–5%), phản ứng với kim loại/base/oxide base/muối carbonate, phản ứng ester hóa và lên men giấm.",
      "durationMinutes": 45,
      "difficulty": "Trọng tâm",
      "tags": [
        "CH₃COOH",
        "Nhóm –COOH",
        "Ester hóa",
        "Lên men giấm"
      ],
      "originalPages": [
        "assets/docs/bai26-acetic-acid/page-1.png",
        "assets/docs/bai26-acetic-acid/page-2.png",
        "assets/docs/bai26-acetic-acid/page-3.png",
        "assets/docs/bai26-acetic-acid/page-4.png",
        "assets/docs/bai26-acetic-acid/page-5.png"
      ],
      "keyFormulas": [
        "CTPT: C₂H₄O₂ (M = 60 amu) | CTCT thu gọn: CH₃–COOH",
        "Tính acid: tác dụng Mg, Zn, CuO, NaOH, CaCO₃ tạo muối acetate",
        "Ester hóa: CH₃COOH + C₂H₅OH ⇌(H₂SO₄ đặc, t°) CH₃COOC₂H₅ + H₂O",
        "Lên men giấm: CH₃–CH₂–OH + O₂ —(men giấm)→ CH₃–COOH + H₂O",
        "Phản ứng cháy: CH₃COOH + 2O₂ —(t°)→ 2CO₂ + 2H₂O"
      ],
      "theorySections": [
        {
          "title": "I. Công thức & Đặc điểm cấu tạo",
          "points": [
            "Công thức phân tử: C₂H₄O₂ (phân tử khối M = 60 amu).",
            "Công thức cấu tạo thu gọn: CH₃COOH (hay CH₃–COOH).",
            "Trong phân tử có 1 nhóm –COOH (carboxyl) liên kết với nhóm –CH₃ (methyl), gồm tổng cộng 1 liên kết đôi (C=O) và 6 liên kết đơn.",
            "Chính nhóm chức –COOH làm cho acetic acid có tính acid đặc trưng."
          ],
          "diagramSvg": "acetic-structure"
        },
        {
          "title": "II. Tính chất vật lí",
          "points": [
            "Là chất lỏng, không màu, vị chua, có mùi đặc trưng (mùi giấm).",
            "Sôi ở 118 °C (cao hơn nước là 100 °C nhờ liên kết hydrogen mạnh giữa các phân tử).",
            "Tan vô hạn trong nước, khối lượng riêng là 1,045 g/mL ở 25 °C (nặng hơn nước).",
            "Giấm ăn là dung dịch acetic acid loãng có nồng độ thường từ 2% đến 5%."
          ]
        },
        {
          "title": "III. Tính chất hóa học",
          "points": [
            "1. Tính acid yếu (đầy đủ tính chất của một acid thông thường):",
            "• Làm đổi màu quỳ tím sang đỏ (hoặc hồng nhạt) và giấy chỉ thị pH.",
            "• Tác dụng với kim loại đứng trước H giải phóng H₂: 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂↑ (không phản ứng Cu, Ag).",
            "• Tác dụng với oxide base tạo muối & nước: 2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O.",
            "• Tác dụng với base (phản ứng trung hòa): CH₃COOH + NaOH → CH₃COONa + H₂O.",
            "• Tác dụng với muối carbonate giải phóng CO₂: 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O.",
            "2. Phản ứng ester hóa (thuận nghịch, chậm, hiệu suất < 100%): CH₃COOH + C₂H₅OH ⇌(H₂SO₄ đặc, t°) CH₃COOC₂H₅ (ethyl acetate) + H₂O.",
            "3. Phản ứng cháy: CH₃COOH + 2O₂ —(t°)→ 2CO₂ + 2H₂O."
          ],
          "callout": "Ứng dụng đời sống: Giấm ăn (chứa CH₃COOH) tẩy được cặn trắng CaCO₃ trong ấm đun nước và làm sáng đồ đồng bị xỉn màu (hòa tan lớp oxide CuO mỏng). Lưu ý trên chai acetic acid đặc có ký hiệu DỄ CHÁY và ĂN MÒN!"
        },
        {
          "title": "IV. Điều chế & Ứng dụng",
          "points": [
            "Điều chế giấm ăn bằng phương pháp lên men dung dịch ethylic alcohol loãng (có oxygen và men giấm): CH₃–CH₂–OH + O₂ —(men giấm)→ CH₃–COOH + H₂O.",
            "Ứng dụng rộng rãi: sản xuất giấm ăn (thực phẩm), keo dán, sơn, chất dẻo, tơ nhân tạo, dược phẩm, phẩm nhuộm và làm dung môi công nghiệp."
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Nhóm chức nào gây tính acid cho acetic acid?",
          "back": "Nhóm carboxyl (–COOH).",
          "tag": "Cấu tạo"
        },
        {
          "front": "Số liên kết đôi và đơn trong CH₃COOH?",
          "back": "1 liên kết đôi (C=O) và 6 liên kết đơn (3 C–H, 1 C–C, 1 C–O, 1 O–H).",
          "tag": "Cấu tạo"
        },
        {
          "front": "Nhiệt độ sôi, khối lượng riêng và nồng độ giấm ăn?",
          "back": "Sôi ở 118 °C; D = 1,045 g/mL (25 °C); tan vô hạn trong nước; giấm ăn có nồng độ 2% – 5%.",
          "tag": "Vật lí"
        },
        {
          "front": "PTHH giữa acetic acid và đá vôi (CaCO₃)?",
          "back": "2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O",
          "tag": "Phương trình"
        },
        {
          "front": "Phương trình phản ứng ester hóa?",
          "back": "CH₃COOH + C₂H₅OH ⇌(H₂SO₄ đặc, t°) CH₃COOC₂H₅ + H₂O\nĐặc điểm: thuận nghịch, chậm, H < 100%.",
          "tag": "Ester hóa"
        },
        {
          "front": "Vai trò của H₂SO₄ đặc trong phản ứng ester hóa?",
          "back": "Làm chất xúc tác và hút nước giúp chuyển dịch cân bằng về phía tạo ester.",
          "tag": "Ester hóa"
        },
        {
          "front": "Phương trình lên men giấm?",
          "back": "C₂H₅OH + O₂ —(men giấm)→ CH₃COOH + H₂O\nCần có oxygen (quá trình hiếu khí) và vi sinh vật.",
          "tag": "Điều chế"
        },
        {
          "front": "Phân biệt CH₃COOH, C₂H₅OH và NaOH?",
          "back": "Dùng quỳ tím: CH₃COOH làm hóa đỏ; NaOH làm hóa xanh; C₂H₅OH không đổi màu.",
          "tag": "Nhận biết"
        }
      ],
      "mcqQuestions": [
        {
          "id": "ace-q1",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Acetic acid có tính chất vật lý là",
          "options": [
            "chất lỏng, không màu, vị chua, tan vô hạn trong nước.",
            "chất lỏng, màu trắng, vị chua, tan vô hạn trong nước.",
            "chất lỏng, không màu, vị đắng, tan vô hạn trong nước.",
            "chất lỏng, không màu, vị chua, không tan trong nước."
          ],
          "correctIndex": 0,
          "explanation": "Acetic acid là chất lỏng không màu, vị chua, mùi đặc trưng và tan vô hạn trong nước."
        },
        {
          "id": "ace-q2",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Chất nào sau đây có tính chất hóa học đặc trưng giống acetic acid?",
          "options": [
            "CH₃OH.",
            "CH₃CHO.",
            "HCOOH.",
            "CH₃COOC₂H₅."
          ],
          "correctIndex": 2,
          "explanation": "HCOOH (formic acid) cũng chứa nhóm chức acid –COOH nên có tính chất hóa học tương tự CH₃COOH."
        },
        {
          "id": "ace-q3",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Số liên kết đôi và đơn trong phân tử acetic acid (CH₃COOH) lần lượt là",
          "options": [
            "1 và 6.",
            "6 và 1.",
            "5 và 1.",
            "1 và 5."
          ],
          "correctIndex": 0,
          "explanation": "Trong CH₃–C(=O)–O–H có 1 liên kết đôi C=O và 6 liên kết đơn (3 C–H, 1 C–C, 1 C–O, 1 O–H)."
        },
        {
          "id": "ace-q4",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Acetic acid có tính acid vì",
          "options": [
            "phân tử chứa ba nguyên tố C, H, O.",
            "phân tử có chứa đồng thời nhóm –OH và nhóm C=O.",
            "phân tử có chứa nhóm –COOH.",
            "acetic acid có công thức phân tử là C₂H₄O₂."
          ],
          "correctIndex": 2,
          "explanation": "Chính nhóm chức carboxyl (–COOH) quyết định tính acid đặc trưng của acetic acid."
        },
        {
          "id": "ace-q5",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Một số ấm đun nước lâu ngày có lớp cặn (chứa CaCO₃) màu trắng bám vào đáy ấm. Dung dịch có thể hòa tan được lớp cặn trên là",
          "options": [
            "cồn 70°.",
            "giấm ăn.",
            "nước vôi trong.",
            "nước muối."
          ],
          "correctIndex": 1,
          "explanation": "Giấm ăn chứa CH₃COOH phản ứng với CaCO₃ tạo muối tan (CH₃COO)₂Ca, khí CO₂ và H₂O."
        },
        {
          "id": "ace-q6",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Giấm ăn là dung dịch acetic acid có nồng độ thường là",
          "options": [
            "2% – 5%.",
            "5% – 9%.",
            "9% – 12%.",
            "12% – 15%."
          ],
          "correctIndex": 0,
          "explanation": "Theo lý thuyết bài học, giấm ăn thường có nồng độ acetic acid từ 2% đến 5%."
        },
        {
          "id": "ace-q7",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Khi bị kiến cắn, nên chọn chất nào sau đây bôi vào vết thương để giảm sưng tấy? Biết trong nọc kiến có formic acid.",
          "options": [
            "Vôi tôi.",
            "Muối ăn.",
            "Giấm ăn.",
            "Nước."
          ],
          "correctIndex": 0,
          "explanation": "Vôi tôi (Ca(OH)₂) có tính base sẽ trung hòa lượng acid (HCOOH) trong nọc kiến."
        },
        {
          "id": "ace-q8",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Phản ứng lên men giấm được viết đúng là",
          "options": [
            "C₂H₆O + H₂O —(men)→ CH₃COOH + H₂O.",
            "C₂H₅OH —(men)→ CH₃COOH + H₂O.",
            "C₂H₅OH + O₂ —(men)→ CH₃COOH.",
            "C₂H₅OH + O₂ —(men)→ CH₃COOH + H₂O."
          ],
          "correctIndex": 3,
          "explanation": "Lên men giấm cần có oxygen và men giấm: C₂H₅OH + O₂ —(men giấm)→ CH₃COOH + H₂O."
        },
        {
          "id": "ace-q9",
          "type": "theory",
          "difficulty": "Trung bình",
          "question": "Trong các chất sau: Mg, MgO, CuO, KOH, Na₂SO₄, Na₂SO₃. Có bao nhiêu chất tác dụng được với dung dịch acetic acid?",
          "options": [
            "3.",
            "4.",
            "5.",
            "6."
          ],
          "correctIndex": 2,
          "explanation": "Có 5 chất phản ứng: Mg (kim loại trước H), MgO, CuO (oxide base), KOH (base), Na₂SO₃ (muối của acid yếu hơn). Loại Na₂SO₄."
        },
        {
          "id": "ace-q10",
          "type": "theory",
          "difficulty": "Trung bình",
          "question": "Cho các chất sau: Zn, Cu, CuO, NaCl, C₂H₅OH, Ca(OH)₂. Có bao nhiêu chất tác dụng được với dung dịch acetic acid?",
          "options": [
            "3.",
            "4.",
            "5.",
            "6."
          ],
          "correctIndex": 1,
          "explanation": "Có 4 chất: Zn, CuO, C₂H₅OH (ester hóa) và Ca(OH)₂. Loại Cu (đứng sau H) và NaCl."
        },
        {
          "id": "ace-q11",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Khi nói về acetic acid, phát biểu nào sau đây KHÔNG đúng?",
          "options": [
            "Có phân tử khối là 60 amu.",
            "Tác dụng được với Na, NaOH, Na₂CO₃, ZnO, C₂H₅OH.",
            "Có tính acid mạnh hơn carbonic acid.",
            "Đẩy được H₂SO₄ ra khỏi dung dịch Na₂SO₄."
          ],
          "correctIndex": 3,
          "explanation": "Acetic acid là acid yếu, không thể đẩy acid mạnh H₂SO₄ ra khỏi muối."
        },
        {
          "id": "ace-q12",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Khi nói về đặc điểm của phản ứng ester hóa, phát biểu nào sau đây KHÔNG đúng?",
          "options": [
            "Phản ứng ester hóa là phản ứng thuận nghịch.",
            "Phản ứng ester hóa là phản ứng một chiều.",
            "Phản ứng ester hóa luôn có hiệu suất < 100%.",
            "Phản ứng ester hóa thường dùng xúc tác là H₂SO₄ đặc."
          ],
          "correctIndex": 1,
          "explanation": "Phản ứng ester hóa diễn ra thuận nghịch (mũi tên 2 chiều ⇌), chậm và không hoàn toàn."
        },
        {
          "id": "ace-q13",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Muốn trung hòa 6,72 gam một acid hữu cơ X cần dùng 200 gam dung dịch NaOH 2,24%. Công thức của X là",
          "options": [
            "CH₃COOH.",
            "CH₃CH₂COOH.",
            "HCOOH.",
            "CH₂=CHCOOH."
          ],
          "correctIndex": 0,
          "explanation": "m(NaOH) = 200 × 2,24% = 4,48 g ⇒ n(NaOH) = 0,112 mol = n(X) ⇒ M(X) = 6,72/0,112 = 60 ⇒ CH₃COOH."
        },
        {
          "id": "ace-q14",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Thể tích dung dịch NaOH 1M cần để trung hòa vừa đủ 200 gam dung dịch acetic acid 6% là",
          "options": [
            "100 mL.",
            "200 mL.",
            "300 mL.",
            "400 mL."
          ],
          "correctIndex": 1,
          "explanation": "m(CH₃COOH) = 200 × 6% = 12 g ⇒ n = 12/60 = 0,2 mol ⇒ V(NaOH 1M) = 0,2 L = 200 mL."
        },
        {
          "id": "ace-q15",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Hòa tan hoàn toàn 6,5 gam Zn vào dung dịch CH₃COOH. Thể tích khí H₂ thoát ra (đkc) là",
          "options": [
            "0,61975 lít.",
            "1,2395 lít.",
            "2,479 lít.",
            "3,7185 lít."
          ],
          "correctIndex": 2,
          "explanation": "n(Zn) = 6,5/65 = 0,1 mol ⇒ n(H₂) = 0,1 mol ⇒ V(H₂) = 0,1 × 24,79 = 2,479 lít."
        },
        {
          "id": "ace-q16",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Cho 9 gam CH₃COOH tác dụng vừa đủ với dung dịch NaOH, thu được m gam muối CH₃COONa. Giá trị của m là",
          "options": [
            "8,2.",
            "12,5.",
            "12,3.",
            "15,0."
          ],
          "correctIndex": 2,
          "explanation": "n(CH₃COOH) = 9/60 = 0,15 mol = n(CH₃COONa) ⇒ m = 0,15 × 82 = 12,3 g."
        },
        {
          "id": "ace-q17",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Hòa tan hoàn toàn 24 gam CuO vào dung dịch CH₃COOH 10%. Khối lượng dung dịch CH₃COOH cần dùng là",
          "options": [
            "360 gam.",
            "380 gam.",
            "340 gam.",
            "320 gam."
          ],
          "correctIndex": 0,
          "explanation": "n(CuO) = 24/80 = 0,3 mol ⇒ n(CH₃COOH) = 0,6 mol ⇒ m(ct) = 36 g ⇒ m(dd 10%) = 36/0,1 = 360 g."
        },
        {
          "id": "ace-q18",
          "type": "practice",
          "difficulty": "Khá",
          "question": "Cho 10 gam hỗn hợp C₂H₅OH và CH₃COOH tác dụng với Zn dư, thu được 1,2395 lít khí H₂ (đkc). Phần trăm khối lượng của ethylic alcohol và acetic acid lần lượt là",
          "options": [
            "30% và 70%.",
            "40% và 60%.",
            "70% và 30%.",
            "60% và 40%."
          ],
          "correctIndex": 1,
          "explanation": "Chỉ CH₃COOH tác dụng Zn! n(H₂) = 0,05 mol ⇒ n(CH₃COOH) = 0,1 mol ⇒ m = 6 g (60%). Còn C₂H₅OH = 4 g (40%)."
        },
        {
          "id": "ace-q19",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Cho 60 gam acetic acid tác dụng với 55,2 gam ethylic alcohol tạo ra 55 gam ethyl acetate. Hiệu suất của phản ứng là",
          "options": [
            "65,2%.",
            "62,5%.",
            "56,2%.",
            "72,5%."
          ],
          "correctIndex": 1,
          "explanation": "n(acid) = 1 mol; n(alcohol) = 1,2 mol ⇒ tính theo acid. n(ester thực) = 55/88 = 0,625 mol ⇒ H = 62,5%."
        },
        {
          "id": "ace-q20",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Cho 23 gam ethylic alcohol vào dung dịch acetic acid dư (H₂SO₄ đặc, t°). Khối lượng ethyl acetate thu được (biết hiệu suất 30%) là",
          "options": [
            "26,4 gam.",
            "13,2 gam.",
            "36,9 gam.",
            "32,1 gam."
          ],
          "correctIndex": 1,
          "explanation": "n(C₂H₅OH) = 23/46 = 0,5 mol ⇒ m(ester lý thuyết) = 0,5 × 88 = 44 g ⇒ m(thực tế) = 44 × 30% = 13,2 g."
        }
      ],
      "trueFalseQuestions": [
        {
          "id": "ace-tf1",
          "prompt": "Tính chất hóa học chung của acetic acid:",
          "statements": [
            {
              "label": "a)",
              "text": "Acetic acid có khả năng phản ứng với tất cả các kim loại để tạo muối và khí hydrogen.",
              "correct": false,
              "explanation": "Sai. Không phản ứng với các kim loại đứng sau H như Cu, Ag, Au."
            },
            {
              "label": "b)",
              "text": "Dung dịch acetic acid có khả năng làm quỳ tím hóa đỏ, thể hiện tính acid của nó.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "c)",
              "text": "Các thí nghiệm với kim loại (đứng trước H), base, và muối carbonate là phương pháp để kiểm chứng tính acid.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "d)",
              "text": "Acetic acid phản ứng được với các base mạnh như NaOH trong phản ứng trung hòa.",
              "correct": true,
              "explanation": "Đúng: CH₃COOH + NaOH → CH₃COONa + H₂O."
            }
          ]
        },
        {
          "id": "ace-tf2",
          "prompt": "Tính chất vật lý của acetic acid:",
          "statements": [
            {
              "label": "a)",
              "text": "Acetic acid có nhiệt độ sôi thấp hơn so với nhiệt độ sôi của nước (100 °C).",
              "correct": false,
              "explanation": "Sai. Nhiệt độ sôi của acetic acid là 118 °C, cao hơn nước."
            },
            {
              "label": "b)",
              "text": "Ở điều kiện thường, acetic acid là chất lỏng không màu, có vị chua đặc trưng của giấm.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "c)",
              "text": "Phương pháp chuẩn độ acid-base có thể dùng để xác định hàm lượng acetic acid trong mẫu giấm ăn.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "d)",
              "text": "Acetic acid nhẹ hơn nước, với khối lượng riêng chỉ khoảng 0,8 g/mL ở 25 °C.",
              "correct": false,
              "explanation": "Sai. Khối lượng riêng là 1,045 g/mL (nặng hơn nước); 0,8 g/mL là của ethanol."
            }
          ]
        },
        {
          "id": "ace-tf3",
          "prompt": "Phản ứng ester hóa giữa acetic acid và ethylic alcohol:",
          "statements": [
            {
              "label": "a)",
              "text": "Phản ứng ester hóa diễn ra nhanh chóng và hoàn toàn.",
              "correct": false,
              "explanation": "Sai. Phản ứng diễn ra chậm, thuận nghịch và không hoàn toàn (H < 100%)."
            },
            {
              "label": "b)",
              "text": "Sản phẩm của phản ứng giữa acetic acid và ethylic alcohol có xúc tác là ethyl acetate và nước.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "c)",
              "text": "Hiệu suất phản ứng ester hóa có thể cải thiện bằng cách điều chỉnh nhiệt độ và nồng độ các chất.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "d)",
              "text": "Acid sulfuric đặc thường được dùng làm chất xúc tác để tăng tốc độ và hỗ trợ chuyển dịch cân bằng.",
              "correct": true,
              "explanation": "Đúng."
            }
          ]
        },
        {
          "id": "ace-tf4",
          "prompt": "Phương pháp sinh học điều chế acetic acid (lên men giấm):",
          "statements": [
            {
              "label": "a)",
              "text": "Quá trình lên men giấm từ ethylic alcohol là quá trình kỵ khí, không cần đến oxygen.",
              "correct": false,
              "explanation": "Sai. Lên men giấm bắt buộc cần O₂ (hiếu khí)."
            },
            {
              "label": "b)",
              "text": "Quá trình chuyển hóa rượu ethylic thành acetic acid bằng lên men do vi sinh vật thực hiện.",
              "correct": true,
              "explanation": "Đúng (men giấm)."
            },
            {
              "label": "c)",
              "text": "Hiệu suất sản xuất có thể nâng cao nhờ kiểm soát chặt chẽ nhiệt độ, pH và áp dụng công nghệ.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "d)",
              "text": "Giấm ăn về cơ bản là dung dịch acetic acid loãng nồng độ khoảng 2% – 5%.",
              "correct": true,
              "explanation": "Đúng."
            }
          ]
        }
      ],
      "essayQuestions": [
        {
          "id": "ace-es1",
          "title": "Câu 1: Biển báo an toàn trên chai acetic acid đặc",
          "question": "Trên chai đựng acetic acid đặc có 2 biểu tượng cảnh báo GHS: hình ngọn lửa (Flammable) và hình ống nghiệm nhỏ giọt ăn mòn tay/bề mặt kim loại (Corrosive). Nêu ý nghĩa và biện pháp an toàn khi sử dụng, lưu trữ.",
          "hint": "Liên hệ tới tính dễ cháy và tính ăn mòn của acid đặc.",
          "sampleAnswer": "Ý nghĩa:\n- Hình ngọn lửa: chất dễ cháy (tránh xa nguồn nhiệt, tia lửa).\n- Hình ăn mòn: chất có tính ăn mòn, gây bỏng da, tổn thương mắt và hư hại kim loại.\nBiện pháp an toàn: Đeo kính bảo hộ, găng tay, làm việc nơi thông thoáng; đậy kín nắp chai; tránh xa lửa và nhiệt độ cao; bảo quản nơi khô ráo, xa tầm tay trẻ em; khi dính vào da phải rửa ngay với nhiều nước sạch."
        },
        {
          "id": "ace-es2",
          "title": "Câu 2: Phân biệt 3 dung dịch không màu",
          "question": "Hãy trình bày cách phân biệt 3 dung dịch riêng biệt: acetic acid (CH₃COOH), ethylic alcohol (C₂H₅OH) và sodium hydroxide (NaOH).",
          "hint": "Chỉ cần 1 chất chỉ thị quen thuộc nhất trong phòng thí nghiệm!",
          "sampleAnswer": "Lấy mỗi dung dịch một ít ra 3 ống nghiệm làm mẫu thử. Nhúng giấy quỳ tím vào từng mẫu:\n- Mẫu làm quỳ tím chuyển sang màu đỏ (hồng): acetic acid (CH₃COOH).\n- Mẫu làm quỳ tím chuyển sang màu xanh: sodium hydroxide (NaOH).\n- Mẫu không làm đổi màu quỳ tím: ethylic alcohol (C₂H₅OH)."
        },
        {
          "id": "ace-es3",
          "title": "Câu 3: Giải thích hiện tượng đời sống (cặn ấm nước & đồ đồng)",
          "question": "a) Vì sao dùng giấm ăn có thể làm sạch lớp cặn CaCO₃ trong ấm đun nước? Viết PTHH.\nb) Vì sao các loại rượu độ cồn thấp để lâu ngoài không khí lại bị chua?",
          "hint": "a) Acid tác dụng muối carbonate. b) Phản ứng lên men giấm.",
          "sampleAnswer": "a) Cặn CaCO₃ không tan trong nước nhưng phản ứng với CH₃COOH trong giấm tạo muối tan (CH₃COO)₂Ca dễ rửa trôi:\n2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O.\nb) Do vi khuẩn men giấm trong không khí oxi hóa ethylic alcohol bằng oxygen tạo thành acetic acid có vị chua:\nC₂H₅OH + O₂ —(men giấm)→ CH₃COOH + H₂O."
        },
        {
          "id": "ace-es4",
          "title": "Câu 4: Bài toán tổng hợp tác dụng với NaOH",
          "question": "Cho 80 gam dung dịch acetic acid 12% tác dụng với 200 mL dung dịch NaOH 1M thu được dung dịch X.\na) Viết PTHH.\nb) Cho quỳ tím vào dung dịch X thì quỳ tím thay đổi như thế nào?\nc) Cô cạn dung dịch X thu được bao nhiêu gam chất rắn khan?",
          "hint": "Tính số mol từng chất ban đầu để biết chất nào dư!",
          "sampleAnswer": "a) PTHH: CH₃COOH + NaOH → CH₃COONa + H₂O.\nb) n(CH₃COOH) = (80 × 12%) / 60 = 0,16 mol.\nn(NaOH) = 0,2 × 1 = 0,20 mol.\nVì 0,20 > 0,16 ⇒ NaOH dư (0,04 mol). Do đó dung dịch X có môi trường base ⇒ quỳ tím hóa xanh.\nc) Chất rắn khan gồm:\n- CH₃COONa: 0,16 × 82 = 13,12 g\n- NaOH dư: 0,04 × 40 = 1,60 g\nTổng khối lượng chất rắn khan = 13,12 + 1,60 = 14,72 gam."
        }
      ]
    },
    {
      "id": "bai37-mendel",
      "topicId": "di-truyen-hoc",
      "number": "Bài 37",
      "title": "Các quy luật di truyền của Mendel",
      "summary": "Đối tượng đậu Hà Lan, các thuật ngữ di truyền (allele, kiểu gene, kiểu hình, thuần chủng), lai một cặp tính trạng (phân li 3:1), lai phân tích và lai hai cặp tính trạng (9:3:3:1).",
      "durationMinutes": 45,
      "difficulty": "Trọng tâm",
      "tags": [
        "Quy luật phân li",
        "Phân li độc lập",
        "Lai phân tích",
        "9:3:3:1"
      ],
      "originalPages": [
        "assets/docs/bai37-mendel/page-1.png",
        "assets/docs/bai37-mendel/page-2.png",
        "assets/docs/bai37-mendel/page-3.png",
        "assets/docs/bai37-mendel/page-4.png"
      ],
      "keyFormulas": [
        "Lai 1 cặp (Aa × Aa): Tỉ lệ KG 1 AA : 2 Aa : 1 aa | Tỉ lệ KH 3 trội : 1 lặn",
        "Lai phân tích: AA × aa → 100% trội | Aa × aa → 1 trội : 1 lặn",
        "Lai 2 cặp (AaBb × AaBb): Tỉ lệ KH = (3:1)² = 9 : 3 : 3 : 1",
        "Với n cặp gene dị hợp PLĐL (AaBb... × AaBb...): Số loại GT = 2ⁿ | Số KG = 3ⁿ | Số KH = 2ⁿ"
      ],
      "theorySections": [
        {
          "title": "I. Phương pháp nghiên cứu của Mendel",
          "points": [
            "Gregor Johann Mendel (1822 – 1884), người đặt nền móng cho di truyền học hiện đại.",
            "Đối tượng nghiên cứu: Cây đậu Hà Lan vì có hoa lưỡng tính tự thụ phấn nghiêm ngặt, thời gian sinh trưởng ngắn, dễ trồng và có nhiều cặp tính trạng tương phản rõ rệt (hạt vàng/xanh, vỏ trơn/nhăn, hoa tím/trắng, thân cao/thấp...).",
            "Phương pháp độc đáo: tạo dòng thuần chủng → lai các cặp tương phản → theo dõi riêng rẽ từng cặp tính trạng qua nhiều thế hệ (F₁, F₂, F₃) → dùng toán thống kê phân tích định lượng."
          ]
        },
        {
          "title": "II. Thuật ngữ & Kí hiệu di truyền học",
          "table": {
            "headers": [
              "Thuật ngữ / Kí hiệu",
              "Ý nghĩa ngắn gọn"
            ],
            "rows": [
              [
                "Tính trạng / Tương phản",
                "Đặc điểm hình thái, cấu tạo, sinh lí / Hai biểu hiện trái ngược nhau (vd: cao – thấp)."
              ],
              [
                "Allele (alen)",
                "Các biến thể khác nhau của một gene (in hoa: trội A; in thường: lặn a)."
              ],
              [
                "Kiểu gene (KG) / Kiểu hình (KH)",
                "Tổ hợp các allele trong cơ thể (AA, Aa, aa) / Biểu hiện cụ thể ra bên ngoài (hoa tím, hoa trắng)."
              ],
              [
                "Thuần chủng (đồng hợp)",
                "Cơ thể có cặp allele giống nhau (AA hoặc aa); khác với dị hợp (Aa)."
              ],
              [
                "P, Pₜᶜ, G, F₁, F₂, ×",
                "Bố mẹ, bố mẹ thuần chủng, giao tử (♂ đực, ♀ cái), thế hệ con 1, 2, phép lai."
              ]
            ]
          }
        },
        {
          "title": "III. Quy luật phân li & Lai phân tích",
          "points": [
            "Thí nghiệm 1 cặp tính trạng: Pₜᶜ hoa tím (AA) × hoa trắng (aa) → F₁: 100% hoa tím (Aa) → F₁ tự thụ phấn → F₂: 3 hoa tím : 1 hoa trắng (KG: 1 AA : 2 Aa : 1 aa).",
            "Nội dung Quy luật phân li: Mỗi tính trạng do một cặp nhân tố di truyền (allele) quy định. Khi giảm phân tạo giao tử, mỗi allele phân li về một giao tử riêng (mỗi giao tử chỉ chứa 1 allele).",
            "Cơ sở tế bào học: Sự phân li của cặp allele tương ứng với sự phân li của cặp NST tương đồng trong giảm phân và tổ hợp ngẫu nhiên trong thụ tinh.",
            "Lai phân tích: Lai cơ thể mang tính trạng trội chưa biết KG với cơ thể đồng hợp lặn (aa). Nếu đời con đồng tính trội ⇒ P đồng hợp (AA). Nếu phân tính 1 : 1 ⇒ P dị hợp (Aa)."
          ],
          "diagramSvg": "mendel-punnett"
        },
        {
          "title": "IV. Quy luật phân li độc lập (Lai 2 cặp tính trạng)",
          "points": [
            "Thí nghiệm: Pₜᶜ vàng, trơn (AABB) × xanh, nhăn (aabb) → F₁: 100% vàng, trơn (AaBb) → F₁ tự thụ → F₂ gồm 4 kiểu hình theo tỉ lệ 9 vàng trơn : 3 vàng nhăn : 3 xanh trơn : 1 xanh nhăn.",
            "Phân tích riêng từng cặp: Vàng/Xanh = 3:1; Trơn/Nhăn = 3:1. Mà (3:1) × (3:1) = 9:3:3:1 ⇒ Hai cặp tính trạng di truyền độc lập.",
            "Nội dung: Các cặp nhân tố di truyền quy định các cặp tính trạng khác nhau phân li độc lập và tổ hợp tự do trong quá trình phát sinh giao tử.",
            "Điều kiện nghiệm đúng: Các cặp gene nằm trên các cặp NST tương đồng khác nhau.",
            "Biến dị tổ hợp (xuất hiện KH mới khác bố mẹ như vàng nhăn, xanh trơn ở F₂) là nguồn nguyên liệu quan trọng cho chọn giống và tiến hóa."
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Vì sao Mendel chọn cây đậu Hà Lan?",
          "back": "Tự thụ phấn nghiêm ngặt, thời gian sinh trưởng ngắn và có nhiều cặp tính trạng tương phản dễ nhận biết.",
          "tag": "Phương pháp"
        },
        {
          "front": "Phát biểu Quy luật phân li?",
          "back": "Mỗi tính trạng do 1 cặp allele quy định. Khi phát sinh giao tử, mỗi allele phân li về một giao tử; mỗi giao tử chỉ chứa 1 allele.",
          "tag": "Quy luật 1"
        },
        {
          "front": "Lai phân tích là gì? Dùng để làm gì?",
          "back": "Lai cơ thể mang tính trạng trội chưa rõ KG với cơ thể đồng hợp lặn (aa) để kiểm tra độ thuần chủng (xác định AA hay Aa).",
          "tag": "Lai phân tích"
        },
        {
          "front": "Kết quả F₂ khi Pₜᶜ (AA × aa) lai một cặp tính trạng?",
          "back": "KG: 1 AA : 2 Aa : 1 aa\nKH: 3 trội : 1 lặn (trội hoàn toàn).",
          "tag": "Tỉ lệ"
        },
        {
          "front": "Tỉ lệ KH F₂ trong phép lai AaBb × AaBb (PLĐL, trội hoàn toàn)?",
          "back": "9 A_B_ : 3 A_bb : 3 aaB_ : 1 aabb.",
          "tag": "Quy luật 2"
        },
        {
          "front": "Cơ sở tế bào học của quy luật phân li độc lập?",
          "back": "Các cặp gene nằm trên các cặp NST tương đồng khác nhau, phân li độc lập trong giảm phân tạo các giao tử với tỉ lệ bằng nhau.",
          "tag": "Cơ sở TB"
        },
        {
          "front": "Công thức nhanh với n cặp gene dị hợp PLĐL?",
          "back": "Giao tử: 2ⁿ\nSố KG F₂: 3ⁿ\nSố KH F₂ (trội hoàn toàn): 2ⁿ",
          "tag": "Công thức"
        },
        {
          "front": "Phép lai nào cho đời con 1 : 1 : 1 : 1?",
          "back": "AaBb × aabb (hoặc Aabb × aaBb).",
          "tag": "Bài tập"
        }
      ],
      "mcqQuestions": [
        {
          "id": "men-q1",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Đặc điểm nào của cây đậu Hà Lan tạo điều kiện thuận lợi cho việc nghiên cứu các quy luật di truyền của Mendel?",
          "options": [
            "Có hoa lưỡng tính, tự thụ phấn nghiêm ngặt.",
            "Sinh sản chậm và thời gian sống dài.",
            "Có hoa lưỡng tính, tự thụ phấn không nghiêm ngặt.",
            "Có hoa đơn tính, giao phấn nghiêm ngặt."
          ],
          "correctIndex": 0,
          "explanation": "Cây đậu Hà Lan tự thụ phấn nghiêm ngặt nên dễ tạo dòng thuần chủng và kiểm soát phép lai."
        },
        {
          "id": "men-q2",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Tập hợp các đặc điểm về hình thái, cấu tạo, sinh lý của một cơ thể được gọi là",
          "options": [
            "kiểu gene.",
            "tính trạng.",
            "allele.",
            "nhân tố di truyền."
          ],
          "correctIndex": 1,
          "explanation": "Tính trạng là những đặc điểm về hình thái, cấu tạo, sinh lý của một cơ thể."
        },
        {
          "id": "men-q3",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Tính trạng tương phản là",
          "options": [
            "các tính trạng cùng một loại nhưng biểu hiện trái ngược nhau.",
            "những tính trạng số lượng và chất lượng.",
            "tính trạng do một cặp allele quy định.",
            "các tính trạng khác biệt nhau bất kỳ."
          ],
          "correctIndex": 0,
          "explanation": "Ví dụ: thân cao – thân thấp, hạt vàng – hạt xanh, hạt trơn – hạt nhăn."
        },
        {
          "id": "men-q4",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Kiểu gene thuần chủng là",
          "options": [
            "AA và aa.",
            "Aa.",
            "AA và Aa.",
            "AA, Aa và aa."
          ],
          "correctIndex": 0,
          "explanation": "Thuần chủng nghĩa là đồng hợp tử về cặp gene đang xét (AA hoặc aa)."
        },
        {
          "id": "men-q5",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Trên cơ sở phép lai một cặp tính trạng, Mendel đã phát hiện ra",
          "options": [
            "quy luật đồng tính.",
            "quy luật phân li.",
            "quy luật đồng tính và quy luật phân li.",
            "quy luật phân li độc lập."
          ],
          "correctIndex": 2,
          "explanation": "Phép lai 1 cặp tính trạng cho F₁ đồng tính và F₂ phân li 3:1 (quy luật phân li)."
        },
        {
          "id": "men-q6",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Phép lai cho đời con có tỉ lệ 100% kiểu hình lặn là",
          "options": [
            "AA × AA.",
            "AA × aa.",
            "aa × AA.",
            "aa × aa."
          ],
          "correctIndex": 3,
          "explanation": "aa × aa chỉ tạo giao tử a nên 100% đời con là aa (kiểu hình lặn)."
        },
        {
          "id": "men-q7",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Muốn tiến hành phép lai phân tích, người ta cho đối tượng nghiên cứu (mang tính trạng trội)",
          "options": [
            "lai với bố mẹ.",
            "lai với F₁.",
            "lai với cá thể đồng hợp lặn về tính trạng tương ứng.",
            "tự thụ phấn."
          ],
          "correctIndex": 2,
          "explanation": "Lai phân tích là lai giữa cá thể mang tính trạng trội chưa biết KG với cá thể mang tính trạng lặn (aa)."
        },
        {
          "id": "men-q8",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Phép lai phân tích cho thấy cá thể trội có kiểu gene dị hợp là",
          "options": [
            "Aa × Aa.",
            "AA × AA.",
            "Aa × aa.",
            "AA × aa."
          ],
          "correctIndex": 2,
          "explanation": "Aa × aa cho đời con phân li 1 Aa : 1 aa (50% trội : 50% lặn)."
        },
        {
          "id": "men-q9",
          "type": "theory",
          "difficulty": "Trung bình",
          "question": "Thứ tự thực hiện phương pháp nghiên cứu của Mendel gồm: (1) Dùng toán xác suất phân tích kết quả; (2) Lai dòng thuần và phân tích F₁, F₂, F₃; (3) Thí nghiệm chứng minh; (4) Tạo dòng thuần bằng tự thụ phấn.",
          "options": [
            "4 – 2 – 3 – 1.",
            "4 – 2 – 1 – 3.",
            "4 – 3 – 2 – 1.",
            "4 – 1 – 2 – 3."
          ],
          "correctIndex": 1,
          "explanation": "Tạo dòng thuần (4) → Lai và thu thập F₁, F₂, F₃ (2) → Dùng toán thống kê phân tích (1) → Thí nghiệm kiểm chứng (3)."
        },
        {
          "id": "men-q10",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Kiểu gene AaBb khi giảm phân bình thường tạo ra các loại giao tử là",
          "options": [
            "AB, Ab, aB, ab.",
            "AB, Ab.",
            "Ab, aB, ab.",
            "AB, Ab, aB."
          ],
          "correctIndex": 0,
          "explanation": "Có 2 cặp gene dị hợp phân li độc lập ⇒ 2² = 4 loại giao tử với tỉ lệ bằng nhau: AB, Ab, aB, ab."
        },
        {
          "id": "men-q11",
          "type": "theory",
          "difficulty": "Trung bình",
          "question": "Điều kiện nghiệm đúng của định luật phân li độc lập là",
          "options": [
            "Các cặp gene quy định các cặp tính trạng nằm trên các cặp NST đồng dạng khác nhau.",
            "Tính trạng phải trội hoàn toàn.",
            "Tính trạng do 1 cặp gene điều khiển.",
            "Gene phải nằm trên NST và trong nhân."
          ],
          "correctIndex": 0,
          "explanation": "Nếu nằm cùng 1 NST thì chúng liên kết gene, không phân li độc lập."
        },
        {
          "id": "men-q12",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Cơ thể dị hợp về 2 cặp gene (AaBb) tự thụ phấn, F₁ thu được tổng số 240 hạt. Theo lý thuyết, số hạt dị hợp tử về cả 2 cặp gene ở F₁ là",
          "options": [
            "30.",
            "50.",
            "60.",
            "90."
          ],
          "correctIndex": 2,
          "explanation": "Tỉ lệ AaBb ở đời con = (2/4) × (2/4) = 1/4 ⇒ Số hạt = 240 × 1/4 = 60."
        },
        {
          "id": "men-q13",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Ở cà chua, gene A quy định thân đỏ thẫm trội hoàn toàn so với a thân xanh lục. Phép lai thân đỏ thẫm × thân đỏ thẫm → F₁: 75% đỏ thẫm : 25% xanh lục. Kiểu gene bố mẹ là",
          "options": [
            "AA × AA.",
            "AA × Aa.",
            "Aa × Aa.",
            "Aa × aa."
          ],
          "correctIndex": 2,
          "explanation": "Tỉ lệ 3 : 1 là kết quả đặc trưng của phép lai hai cơ thể dị hợp Aa × Aa."
        },
        {
          "id": "men-q14",
          "type": "practice",
          "difficulty": "Dễ",
          "question": "Tính trạng do 1 cặp allele quy định có quan hệ trội không hoàn toàn thì tỉ lệ phân li kiểu hình ở F₂ (Aa × Aa) là",
          "options": [
            "1 trội : 2 trung gian : 1 lặn.",
            "2 trội : 1 trung gian : 2 lặn.",
            "3 trội : 1 lặn.",
            "100% trung gian."
          ],
          "correctIndex": 0,
          "explanation": "KG F₂ là 1 AA : 2 Aa : 1 aa. Do trội không hoàn toàn nên KH trùng với tỉ lệ KG: 1 : 2 : 1."
        },
        {
          "id": "men-q15",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Phép lai nào cho đời con có kiểu hình thân thấp, quả màu trắng (aabb) chiếm tỉ lệ 1/16? (Các gene PLĐL)",
          "options": [
            "AaBb × aaBb.",
            "Aabb × AaBb.",
            "AaBb × AaBb.",
            "AaBb × aabb."
          ],
          "correctIndex": 2,
          "explanation": "AaBb × AaBb → aa (1/4) × bb (1/4) = 1/16 aabb."
        },
        {
          "id": "men-q16",
          "type": "practice",
          "difficulty": "Trung bình",
          "question": "Theo Mendel, với n cặp gene dị hợp phân li độc lập, trội lặn hoàn toàn, số lượng loại kiểu gen ở F₂ được xác định theo công thức",
          "options": [
            "2ⁿ.",
            "3ⁿ.",
            "4ⁿ.",
            "5ⁿ."
          ],
          "correctIndex": 1,
          "explanation": "Mỗi cặp Aa × Aa cho 3 loại KG (AA, Aa, aa) ⇒ n cặp cho 3ⁿ loại kiểu gen."
        },
        {
          "id": "men-q17",
          "type": "practice",
          "difficulty": "Khá",
          "question": "Phép lai AaBbCcDd × AaBbCcDd có thể sinh ra đời con có bao nhiêu loại kiểu gene?",
          "options": [
            "81.",
            "16.",
            "36.",
            "48."
          ],
          "correctIndex": 0,
          "explanation": "4 cặp dị hợp PLĐL ⇒ 3⁴ = 81 loại kiểu gene."
        },
        {
          "id": "men-q18",
          "type": "practice",
          "difficulty": "Khá",
          "question": "Phép lai AaBbCcDd × aaBbCcDd cho F₁ có kiểu hình lặn về cả 4 gene (aabbccdd) chiếm tỉ lệ",
          "options": [
            "1/128.",
            "1/64.",
            "1/24.",
            "1/48."
          ],
          "correctIndex": 0,
          "explanation": "Aa×aa → 1/2 aa; Bb×Bb → 1/4 bb; Cc×Cc → 1/4 cc; Dd×Dd → 1/4 dd. Tích = (1/2)×(1/4)³ = 1/128."
        },
        {
          "id": "men-q19",
          "type": "practice",
          "difficulty": "Khá",
          "question": "Phép lai AaBb × aaBb (A: thân cao, a: thấp; B: quả đỏ, b: vàng) cho đời con có kiểu hình thân cao, quả đỏ chiếm tỉ lệ",
          "options": [
            "37,5%.",
            "12,5%.",
            "18,75%.",
            "56,25%."
          ],
          "correctIndex": 0,
          "explanation": "Aa×aa → 1/2 A_; Bb×Bb → 3/4 B_. Tích = (1/2) × (3/4) = 3/8 = 37,5%."
        }
      ],
      "trueFalseQuestions": [
        {
          "id": "men-tf1",
          "prompt": "Thí nghiệm lai một cặp tính trạng và quy luật phân li của Mendel:",
          "statements": [
            {
              "label": "a)",
              "text": "Quy luật phân li nói về sự phân li của các cặp nhân tố di truyền trong quá trình phát sinh giao tử.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "b)",
              "text": "Mỗi giao tử bình thường chỉ chứa một trong hai nhân tố di truyền của cặp nhân tố di truyền.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "c)",
              "text": "Quy luật phân li không liên quan gì đến sự hình thành giao tử.",
              "correct": false,
              "explanation": "Sai. Bản chất của quy luật phân li xảy ra trong quá trình giảm phân tạo giao tử."
            },
            {
              "label": "d)",
              "text": "Kết quả thí nghiệm F₂ của Mendel với trội hoàn toàn là 3 trội : 1 lặn.",
              "correct": true,
              "explanation": "Đúng."
            }
          ]
        },
        {
          "id": "men-tf2",
          "prompt": "Phép lai phân tích:",
          "statements": [
            {
              "label": "a)",
              "text": "Phép lai phân tích luôn sử dụng cá thể mang tính trạng lặn (aa) để lai với cá thể cần kiểm tra.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "b)",
              "text": "Phép lai phân tích có thể xác định kiểu gene đồng hợp hay dị hợp của cá thể mang tính trạng trội.",
              "correct": true,
              "explanation": "Đúng. Đồng tính ⇒ AA, phân tính 1:1 ⇒ Aa."
            },
            {
              "label": "c)",
              "text": "Phép lai phân tích chỉ áp dụng được cho tính trạng lặn.",
              "correct": false,
              "explanation": "Sai. Cá thể lặn luôn thuần chủng (aa), chỉ cần kiểm tra cá thể mang tính trạng trội."
            },
            {
              "label": "d)",
              "text": "Phép lai phân tích luôn cho kết quả đời con đồng nhất.",
              "correct": false,
              "explanation": "Sai. Chỉ đồng nhất nếu cá thể trội là đồng hợp (AA)."
            }
          ]
        },
        {
          "id": "men-tf3",
          "prompt": "Cơ sở tế bào học của quy luật phân li độc lập:",
          "statements": [
            {
              "label": "a)",
              "text": "Sự phân li của các cặp gene không liên quan đến sự phân li của các NST.",
              "correct": false,
              "explanation": "Sai. Gene nằm trên NST nên phân li gắn liền với sự phân li NST trong giảm phân."
            },
            {
              "label": "b)",
              "text": "Các cặp gene nằm trên các cặp NST tương đồng khác nhau thì phân li độc lập.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "c)",
              "text": "Sự tổ hợp ngẫu nhiên của 4 loại giao tử AB, Ab, aB, ab tạo ra tỉ lệ kiểu hình F₂ là 9 : 3 : 3 : 1.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "d)",
              "text": "Quy luật phân li độc lập cũng áp dụng đúng cho hai gene nằm sát nhau trên cùng một NST.",
              "correct": false,
              "explanation": "Sai. Hai gene trên cùng 1 NST sẽ di truyền liên kết."
            }
          ]
        },
        {
          "id": "men-tf4",
          "prompt": "Biểu hiện của tính trạng lặn và ứng dụng:",
          "statements": [
            {
              "label": "a)",
              "text": "Tính trạng lặn có thể xuất hiện lại ở thế hệ F₂ khi hai cá thể dị hợp (Aa) giao phối với nhau.",
              "correct": true,
              "explanation": "Đúng (1/4 aa)."
            },
            {
              "label": "b)",
              "text": "Tính trạng lặn chỉ biểu hiện ra kiểu hình khi không có allele trội nào trong cặp gene (aa).",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "c)",
              "text": "Trong trội hoàn toàn, tính trạng lặn luôn bị tính trạng trội át chế trong kiểu gene dị hợp Aa.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "d)",
              "text": "Ở đời F₁ của thí nghiệm lai 1 cặp thuần chủng tương phản (AA × aa), chỉ biểu hiện tính trạng lặn.",
              "correct": false,
              "explanation": "Sai. F₁ biểu hiện 100% tính trạng trội (Aa)."
            }
          ]
        }
      ],
      "essayQuestions": [
        {
          "id": "men-es1",
          "title": "Câu 1: Giải thích hiện tượng tóc xoăn/thẳng",
          "question": "Một cặp vợ chồng đều có tóc xoăn sinh được hai người con: con thứ nhất tóc xoăn giống bố mẹ, con thứ hai tóc thẳng. Biết một cặp gene quy định tính trạng này. Hãy xác định tính trạng trội/lặn và kiểu gene của bố mẹ.",
          "hint": "Bố mẹ cùng kiểu hình mà sinh ra con khác kiểu hình ⇒ bố mẹ phải dị hợp!",
          "sampleAnswer": "Bố mẹ đều tóc xoăn nhưng sinh ra con tóc thẳng ⇒ tóc xoăn là tính trạng trội (A), tóc thẳng là tính trạng lặn (a).\nNgười con tóc thẳng có kiểu gene aa ⇒ nhận 1 allele a từ bố và 1 allele a từ mẹ.\nMà bố mẹ đều biểu hiện tóc xoăn (chứa A) ⇒ Cả bố và mẹ đều có kiểu gene dị hợp Aa."
        },
        {
          "id": "men-es2",
          "title": "Câu 2: Sơ đồ lai một cặp tính trạng (đậu Hà Lan)",
          "question": "Ở cà chua, quả đỏ (A) trội hoàn toàn so với quả vàng (a). Hãy viết sơ đồ lai từ P đến F₂ khi cho cây quả đỏ thuần chủng lai với cây quả vàng. Nêu tỉ lệ KG và KH ở F₂.",
          "hint": "Pₜᶜ: AA × aa → F₁: Aa → F₁ × F₁ → F₂.",
          "sampleAnswer": "Pₜᶜ: Quả đỏ (AA) × Quả vàng (aa)\nGₚ: A | a\nF₁: 100% Aa (quả đỏ)\nF₁ × F₁: Aa × Aa\nG(F₁): 1A : 1a | 1A : 1a\nF₂: 1 AA : 2 Aa : 1 aa (tỉ lệ KH: 3 quả đỏ : 1 quả vàng)."
        },
        {
          "id": "men-es3",
          "title": "Câu 3: Biến dị tổ hợp trong lai 2 cặp tính trạng",
          "question": "Ở đậu Hà Lan: A (quả xanh) trội so với a (quả vàng); B (cây cao) trội so với b (cây thấp). Viết sơ đồ lai P: Aabb × aaBb và chỉ ra các kiểu hình biến dị tổ hợp ở đời con.",
          "hint": "Tìm các loại giao tử của mỗi bên rồi kẻ bảng Punnett 2×2.",
          "sampleAnswer": "G(Aabb) = 1 Ab : 1 ab | G(aaBb) = 1 aB : 1 ab.\nF₁ gồm 4 tổ hợp với tỉ lệ 1 : 1 : 1 : 1:\n- 1 AaBb (quả xanh, cây cao)\n- 1 Aabb (quả xanh, cây thấp — giống bố)\n- 1 aaBb (quả vàng, cây cao — giống mẹ)\n- 1 aabb (quả vàng, cây thấp)\nKiểu hình biến dị tổ hợp (khác cả bố và mẹ): quả xanh, cây cao (AaBb) và quả vàng, cây thấp (aabb)."
        },
        {
          "id": "men-es4",
          "title": "Câu 4: Kiểm tra độ thuần chủng trong sản xuất giống",
          "question": "Để tránh hiện tượng phân li tính trạng làm xuất hiện tính trạng xấu ở đời con, người ta kiểm tra độ thuần chủng của giống bằng những cách nào? Ở động vật và thực vật dùng cách gì tối ưu?",
          "hint": "Nghĩ đến phép lai phân tích và tự thụ phấn.",
          "sampleAnswer": "- Cách 1 (áp dụng cho cả động vật và thực vật): Dùng phép lai phân tích — lai cá thể trội cần kiểm tra với cá thể mang tính trạng lặn (aa). Nếu đời con đồng tính trội ⇒ thuần chủng (AA); nếu phân tính 1:1 ⇒ không thuần chủng (Aa).\n- Cách 2 (đặc biệt hiệu quả ở thực vật tự thụ phấn): Cho cây trội tự thụ phấn qua 1 đời. Nếu đời con đồng nhất trội ⇒ thuần chủng (AA); nếu xuất hiện kiểu hình lặn ⇒ không thuần chủng (Aa)."
        }
      ]
    },
    {
      "id": "bai13-cam-ung-dien-tu",
      "topicId": "dien-tu-hoc",
      "number": "Bài 13",
      "title": "Cảm ứng điện từ",
      "summary": "Thí nghiệm nam châm vĩnh cửu và nam châm điện, điều kiện xuất hiện dòng điện cảm ứng (biến thiên số đường sức từ qua tiết diện S) và ứng dụng máy phát điện.",
      "durationMinutes": 30,
      "difficulty": "Cơ bản",
      "tags": [
        "Dòng điện cảm ứng",
        "Đường sức từ",
        "Faraday 1831",
        "Máy phát điện"
      ],
      "originalPages": [
        "assets/docs/bai13-cam-ung-dien-tu/page-1.png",
        "assets/docs/bai13-cam-ung-dien-tu/page-2.png",
        "assets/docs/bai13-cam-ung-dien-tu/page-3.png",
        "assets/docs/bai13-cam-ung-dien-tu/page-4.png"
      ],
      "keyFormulas": [
        "Điều kiện xuất hiện i(cư): Cuộn dây dẫn KÍN + số đường sức từ qua tiết diện S BIẾN THIÊN (tăng hoặc giảm)",
        "Cả nam châm và cuộn dây đứng yên (hoặc cùng chuyển động với cùng tốc độ/hướng) ⇒ KHÔNG có dòng điện cảm ứng",
        "Quay nam châm/khung dây trước nhau ⇒ đường sức từ luân phiên tăng giảm ⇒ Dòng điện xoay chiều"
      ],
      "theorySections": [
        {
          "title": "I. Hiện tượng cảm ứng điện từ",
          "points": [
            "Dòng điện xuất hiện trong cuộn dây dẫn kín khi từ trường xung quanh cuộn dây thay đổi được gọi là dòng điện cảm ứng (iᶜᵘ).",
            "Hiện tượng xuất hiện dòng điện cảm ứng được gọi là hiện tượng cảm ứng điện từ.",
            "Lịch sử khoa học: Do nhà bác học người Anh Michael Faraday (1791 – 1867) phát hiện vào năm 1831, mở đường cho việc chế tạo máy phát điện và nhiều thiết bị điện hiện đại."
          ]
        },
        {
          "title": "II. Hai thí nghiệm cốt lõi",
          "table": {
            "headers": [
              "Thí nghiệm & Thao tác",
              "Kim điện kế lệch?",
              "Có dòng điện cảm ứng?"
            ],
            "rows": [
              [
                "TN1: Giữ yên nam châm vĩnh cửu trước cuộn dây",
                "Không",
                "Không"
              ],
              [
                "TN1: Di chuyển nam châm lại gần hoặc ra xa cuộn dây",
                "Có",
                "Có"
              ],
              [
                "TN1: Quay nam châm trước cuộn dây",
                "Có",
                "Có"
              ],
              [
                "TN2: Công tắc mở / đã đóng ổn định (nam châm điện)",
                "Không",
                "Không"
              ],
              [
                "TN2: ĐANG đóng hoặc ĐANG ngắt công tắc K",
                "Có",
                "Có"
              ]
            ]
          },
          "diagramSvg": "electromagnetic-induction"
        },
        {
          "title": "III. Điều kiện xuất hiện dòng điện cảm ứng",
          "points": [
            "Các đường sức từ biểu diễn từ trường xung quanh nam châm thẳng và nam châm điện.",
            "Kết luận vàng: Trong cuộn dây dẫn KÍN xuất hiện dòng điện cảm ứng mỗi khi có sự BIẾN ĐỔI số đường sức từ xuyên qua tiết diện S của cuộn dây dẫn.",
            "Khi đưa nam châm lại gần: số đường sức từ xuyên qua tiết diện cuộn dây TĂNG ⇒ xuất hiện dòng cảm ứng.",
            "Khi kéo nam châm ra xa: số đường sức từ xuyên qua tiết diện cuộn dây GIẢM ⇒ xuất hiện dòng cảm ứng (ngược chiều với lúc lại gần).",
            "Nếu đoạn dây dẫn chỉ dịch chuyển song song với các đường sức từ (không cắt đường sức từ) hoặc nam châm quay quanh trục đối xứng của nó (dọc trục PQ) thì số đường sức từ không đổi ⇒ KHÔNG có dòng cảm ứng."
          ],
          "callout": "Cảnh giác bẫy trắc nghiệm! 'Từ trường mạnh' hay 'cuộn dây nằm trong từ trường' KHÔNG đủ để tạo dòng điện. Từ khóa bắt buộc là: BIẾN THIÊN (thay đổi/tăng/giảm) số đường sức từ!"
        },
        {
          "title": "IV. Ứng dụng thực tế",
          "points": [
            "Đinamô xe đạp: bánh xe làm nam châm quay trước cuộn dây dẫn kín ⇒ tạo dòng điện xoay chiều thắp sáng đèn.",
            "Máy phát điện xoay chiều công nghiệp: gồm hai bộ phận chính là nam châm và cuộn dây dẫn (quay tương đối với nhau).",
            "Đèn pin nạp điện bằng tay (bóp tay/lắc): cơ năng làm nam châm chuyển động/quay tạo dòng điện cảm ứng."
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín?",
          "back": "Khi số đường sức từ xuyên qua tiết diện S của cuộn dây dẫn BIẾN THIÊN (tăng hoặc giảm).",
          "tag": "Cốt lõi"
        },
        {
          "front": "Ai phát hiện hiện tượng cảm ứng điện từ và vào năm nào?",
          "back": "Nhà bác học người Anh Michael Faraday (1791 – 1867) phát hiện năm 1831.",
          "tag": "Lịch sử"
        },
        {
          "front": "Giữ yên nam châm vĩnh cửu mạnh ngay trong lòng cuộn dây kín, có dòng điện không?",
          "back": "KHÔNG! Vì số đường sức từ xuyên qua cuộn dây tuy nhiều nhưng KHÔNG thay đổi.",
          "tag": "Bẫy thi"
        },
        {
          "front": "Khi đóng hoặc ngắt công tắc K ở mạch nam châm điện bên cạnh cuộn dây kín?",
          "back": "Chỉ xuất hiện dòng điện cảm ứng TRONG KHOẢNG THỜI GIAN đang đóng hoặc đang ngắt khóa K (khi dòng điện và từ trường đang biến thiên).",
          "tag": "Thí nghiệm 2"
        },
        {
          "front": "Hai bộ phận chính bắt buộc của mọi máy phát điện?",
          "back": "Cuộn dây dẫn và nam châm (vĩnh cửu hoặc nam châm điện).",
          "tag": "Ứng dụng"
        },
        {
          "front": "Vì sao máy phát điện xoay chiều sinh ra dòng điện xoay chiều?",
          "back": "Vì khi nam châm (hoặc cuộn dây) quay, số đường sức từ xuyên qua tiết diện cuộn dây luân phiên TĂNG rồi GIẢM.",
          "tag": "Ứng dụng"
        },
        {
          "front": "Đưa nam châm lại gần làm LED đỏ sáng (LED vàng tắt). Kéo ra xa thì sao?",
          "back": "LED vàng sáng, LED đỏ tắt (vì chiều dòng điện cảm ứng đã đảo ngược).",
          "tag": "Chiều dòng điện"
        },
        {
          "front": "Dùng pin/ắc quy nối trực tiếp vào 2 đầu cuộn dây có phải cảm ứng điện từ?",
          "back": "KHÔNG. Đó là cấp nguồn điện một chiều trực tiếp, không do từ trường biến thiên sinh ra.",
          "tag": "Phân biệt"
        }
      ],
      "mcqQuestions": [
        {
          "id": "em-q1",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Dụng cụ dùng để làm thí nghiệm tạo ra dòng điện cảm ứng liên tục là",
          "options": [
            "một nam châm và một ống dây dẫn kín.",
            "một nam châm, một ampe kế và một vôn kế.",
            "một ống dây dẫn kín, một nam châm và bộ phận làm cho cuộn dây hoặc nam châm quay liên tục.",
            "một ống dây dẫn kín, một ampe kế và bộ phận quay."
          ],
          "correctIndex": 2,
          "explanation": "Cần có nam châm, cuộn dây kín và bộ phận tạo chuyển động quay tương đối liên tục để từ trường luôn biến thiên."
        },
        {
          "id": "em-q2",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Đinamô ở xe đạp có cấu tạo chính gồm",
          "options": [
            "nam châm và cuộn dây dẫn.",
            "điện tích và cuộn dây dẫn.",
            "nam châm và điện tích.",
            "nam châm điện và điện tích."
          ],
          "correctIndex": 0,
          "explanation": "Khi đạp xe, bánh xe tì vào núm đinamô làm nam châm quay trước cuộn dây dẫn."
        },
        {
          "id": "em-q3",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Cách để tạo ra dòng điện cảm ứng là",
          "options": [
            "nối hai cực của pin vào hai đầu cuộn dây dẫn.",
            "nối hai cực của nam châm với hai đầu cuộn dây dẫn.",
            "đưa một cực của ắc quy từ ngoài vào trong một cuộn dây dẫn kín.",
            "đưa một cực của nam châm từ ngoài vào trong một cuộn dây dẫn kín."
          ],
          "correctIndex": 3,
          "explanation": "Đưa cực nam châm vào lòng cuộn dây kín làm số đường sức từ tăng lên ⇒ sinh dòng điện cảm ứng."
        },
        {
          "id": "em-q4",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Hiện tượng nào sau đây KHÔNG liên quan đến hiện tượng cảm ứng điện từ?",
          "options": [
            "Dòng điện xuất hiện trong dây dẫn kín khi cuộn dây chuyển động trong từ trường.",
            "Dòng điện xuất hiện trong cuộn dây khi nối hai đầu với đinamô xe đạp đang quay.",
            "Dòng điện xuất hiện trong cuộn dây nếu bên cạnh có một dòng điện khác đang thay đổi.",
            "Dòng điện xuất hiện trong cuộn dây nếu nối hai đầu cuộn dây vào hai cực bình ắc quy."
          ],
          "correctIndex": 3,
          "explanation": "Nối với bình ắc quy là nguồn điện một chiều hóa học, không phải cảm ứng điện từ."
        },
        {
          "id": "em-q5",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Cách làm nào dưới đây KHÔNG thể tạo ra dòng điện cảm ứng?",
          "options": [
            "Quay nam châm vĩnh cửu trước ống dây dẫn kín.",
            "Đặt nam châm vĩnh cửu đứng yên trước ống dây dẫn kín.",
            "Đưa một cực nam châm từ ngoài vào trong ống dây dẫn kín.",
            "Rút cuộn dây ra xa nam châm vĩnh cửu."
          ],
          "correctIndex": 1,
          "explanation": "Đặt đứng yên trước ống dây ⇒ số đường sức từ không đổi ⇒ không có dòng điện."
        },
        {
          "id": "em-q6",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Khi đưa một cực của nam châm lại gần hay ra xa đầu cuộn dây thì số đường sức từ xuyên qua tiết diện S của cuộn dây",
          "options": [
            "không đổi.",
            "luôn tăng.",
            "tăng hoặc giảm (biến thiên).",
            "luôn giảm."
          ],
          "correctIndex": 2,
          "explanation": "Lại gần thì tăng, ra xa thì giảm ⇒ biến thiên."
        },
        {
          "id": "em-q7",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Điều kiện xuất hiện dòng điện cảm ứng trong một cuộn dây dẫn kín là",
          "options": [
            "khi số đường sức từ xuyên qua tiết diện cuộn dây rất lớn.",
            "khi số đường sức từ xuyên qua tiết diện cuộn dây không thay đổi.",
            "khi không có đường sức từ nào xuyên qua tiết diện cuộn dây.",
            "khi số đường sức từ xuyên qua tiết diện cuộn dây biến thiên."
          ],
          "correctIndex": 3,
          "explanation": "Điều kiện cốt lõi: số đường sức từ xuyên qua tiết diện S phải biến thiên."
        },
        {
          "id": "em-q8",
          "type": "theory",
          "difficulty": "Trung bình",
          "question": "Cách làm nào dưới đây KHÔNG tạo ra dòng điện cảm ứng trong một cuộn dây dẫn kín?",
          "options": [
            "Cho cuộn dây dẫn chuyển động theo phương song song với các đường sức từ giữa hai nhánh nam châm chữ U.",
            "Cho cuộn dây dẫn quay cắt các đường sức từ của nam châm chữ U.",
            "Cho một đầu nam châm điện chuyển động lại gần cuộn dây.",
            "Đặt nam châm điện ở trước đầu cuộn dây rồi ngắt mạch điện."
          ],
          "correctIndex": 0,
          "explanation": "Chuyển động tịnh tiến song song với từ trường đều không làm thay đổi số đường sức từ xuyên qua cuộn dây."
        },
        {
          "id": "em-q9",
          "type": "theory",
          "difficulty": "Trung bình",
          "question": "Trong máy phát điện xoay chiều, khi quay nam châm trước cuộn dây thì xuất hiện dòng điện xoay chiều vì",
          "options": [
            "từ trường trong lòng cuộn dây luôn tăng.",
            "số đường sức từ qua tiết diện S luôn tăng.",
            "từ trường trong lòng cuộn dây không biến đổi.",
            "số đường sức từ qua tiết diện S luân phiên tăng giảm."
          ],
          "correctIndex": 3,
          "explanation": "Luân phiên tăng và giảm số đường sức từ làm chiều dòng điện đổi liên tục ⇒ dòng điện xoay chiều."
        },
        {
          "id": "em-q10",
          "type": "theory",
          "difficulty": "Khá",
          "question": "Đặt thanh nam châm thẳng nằm dọc theo trục PQ đối diện cuộn dây (A-B và C-D là hai trục vuông góc với thanh nam châm). Thanh nam châm chuyển động như thế nào thì KHÔNG tạo ra dòng điện cảm ứng?",
          "options": [
            "Chuyển động từ ngoài vào trong cuộn dây.",
            "Quay quanh trục AB.",
            "Quay quanh trục CD.",
            "Quay quanh trục PQ."
          ],
          "correctIndex": 3,
          "explanation": "Khi quay quanh trục đối xứng PQ của chính thanh nam châm, từ trường xuyên qua cuộn dây hoàn toàn không đổi."
        },
        {
          "id": "em-q11",
          "type": "theory",
          "difficulty": "Khá",
          "question": "Ở gần nơi sét đánh, người ta thấy có cầu chì hoặc máy đo điện bị cháy. Nguyên nhân chính liên quan đến cảm ứng điện từ là",
          "options": [
            "dòng điện mạnh trong sét tạo từ trường mạnh biến thiên rất nhanh gây dòng cảm ứng mạnh ở mạch điện gần đó.",
            "tia sét luôn đi thẳng vào mọi ổ cắm.",
            "từ trường không đổi do sét tạo ra.",
            "dòng sét tạo từ trường biến thiên rất chậm."
          ],
          "correctIndex": 0,
          "explanation": "Sét có cường độ rất lớn biến thiên trong tích tắc ⇒ sinh từ trường biến thiên cực nhanh ⇒ gây dòng cảm ứng lớn."
        },
        {
          "id": "em-q12",
          "type": "theory",
          "difficulty": "Khá",
          "question": "Biết khi đưa nam châm vào lòng cuộn dây thì LED đỏ sáng, LED vàng tắt. Khi kéo nam châm ra ngoài thì LED đỏ tắt, LED vàng sáng. Hỏi khi giữ nam châm đứng yên và ĐƯA CUỘN DÂY LẠI GẦN nam châm thì xảy ra điều gì?",
          "options": [
            "Đèn LED đỏ sáng, đèn LED vàng không sáng.",
            "Đèn LED đỏ không sáng, đèn LED vàng sáng.",
            "Cả hai đèn không sáng.",
            "Cả hai đèn cùng sáng."
          ],
          "correctIndex": 0,
          "explanation": "Đưa cuộn dây lại gần nam châm hoàn toàn tương đương với đưa nam châm lại gần cuộn dây (đường sức từ tăng) ⇒ LED đỏ sáng."
        },
        {
          "id": "em-q13",
          "type": "theory",
          "difficulty": "Trung bình",
          "question": "Đặt hai cuộn dây gần nhau (một cuộn nối với nguồn điện qua khóa K và biến trở R, cuộn kia nối điện kế G). Cách tạo dòng điện cảm ứng trong cuộn nối điện kế là",
          "options": [
            "chỉ dịch chuyển con chạy biến trở R.",
            "chỉ đóng điện khóa K.",
            "chỉ ngắt điện khóa K đang đóng.",
            "cả ba cách trên đều đúng."
          ],
          "correctIndex": 3,
          "explanation": "Cả 3 cách đều làm thay đổi cường độ dòng điện qua nam châm điện ⇒ từ trường biến thiên ⇒ xuất hiện dòng điện cảm ứng."
        },
        {
          "id": "em-q14",
          "type": "theory",
          "difficulty": "Khá",
          "question": "Đặt khung dây ABCD nằm phẳng nằm ngang giữa hai cực N–S của nam châm chữ U (đường sức từ thẳng đứng). Nếu quay khung dây quanh trục PQ nằm ngang đi qua tâm khung dây thì có xuất hiện dòng điện cảm ứng không?",
          "options": [
            "Có.",
            "Không.",
            "Dòng cảm ứng tăng vô hạn.",
            "Không bao giờ có vì khung dây kín."
          ],
          "correctIndex": 0,
          "explanation": "Khi quay quanh trục ngang PQ, góc hợp bởi mặt phẳng khung và các đường sức từ thay đổi ⇒ số đường sức từ xuyên qua khung biến thiên ⇒ Có dòng điện cảm ứng."
        },
        {
          "id": "em-q15",
          "type": "theory",
          "difficulty": "Dễ",
          "question": "Nhà bác học Michael Faraday phát hiện ra hiện tượng cảm ứng điện từ vào năm",
          "options": [
            "1820.",
            "1831.",
            "1856.",
            "1905."
          ],
          "correctIndex": 1,
          "explanation": "Michael Faraday (1791 – 1867) phát hiện hiện tượng cảm ứng điện từ vào năm 1831."
        }
      ],
      "trueFalseQuestions": [
        {
          "id": "em-tf1",
          "prompt": "Phát biểu về điều kiện tạo dòng điện cảm ứng:",
          "statements": [
            {
              "label": "a)",
              "text": "Khi cuộn dây dẫn kín nằm yên trong từ trường không đổi, không xuất hiện dòng điện cảm ứng.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "b)",
              "text": "Sự thay đổi của từ trường qua tiết diện cuộn dây là điều kiện cần thiết để tạo dòng điện cảm ứng.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "c)",
              "text": "Dòng điện cảm ứng có thể xuất hiện trong cuộn dây kín mà không cần sự thay đổi của từ trường.",
              "correct": false,
              "explanation": "Sai. Bắt buộc phải có sự biến thiên."
            },
            {
              "label": "d)",
              "text": "Khi đang đóng hoặc mở khóa K trong mạch nam châm điện, dòng điện cảm ứng xuất hiện ở cuộn dây bên cạnh.",
              "correct": true,
              "explanation": "Đúng."
            }
          ]
        },
        {
          "id": "em-tf2",
          "prompt": "Thí nghiệm với nam châm vĩnh cửu và cuộn dây dẫn kín:",
          "statements": [
            {
              "label": "a)",
              "text": "Dòng điện cảm ứng xuất hiện khi số đường sức từ xuyên qua tiết diện cuộn dây thay đổi.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "b)",
              "text": "Nam châm vĩnh cửu có thể tạo ra dòng điện cảm ứng liên tục ngay cả khi đứng yên hoàn toàn trước cuộn dây.",
              "correct": false,
              "explanation": "Sai. Khi đứng yên thì không có dòng điện."
            },
            {
              "label": "c)",
              "text": "Dòng điện cảm ứng chỉ xuất hiện khi nam châm và cuộn dây chạm trực tiếp vào nhau.",
              "correct": false,
              "explanation": "Sai. Cảm ứng qua từ trường, không cần tiếp xúc cơ học."
            },
            {
              "label": "d)",
              "text": "Nếu nam châm vĩnh cửu đứng yên và cuộn dây dẫn kín di chuyển lại gần/ra xa thì vẫn có dòng điện cảm ứng.",
              "correct": true,
              "explanation": "Đúng. Chỉ cần có chuyển động tương đối làm đổi số đường sức từ."
            }
          ]
        },
        {
          "id": "em-tf3",
          "prompt": "Nguyên lý hoạt động của máy phát điện:",
          "statements": [
            {
              "label": "a)",
              "text": "Máy phát điện hoạt động dựa trên hiện tượng cảm ứng điện từ.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "b)",
              "text": "Máy phát điện vẫn phát điện được dù từ trường xuyên qua cuộn dây không bao giờ thay đổi.",
              "correct": false,
              "explanation": "Sai."
            },
            {
              "label": "c)",
              "text": "Hiện tượng cảm ứng điện từ xảy ra chỉ khi cuộn dây dẫn làm bằng kim loại sắt.",
              "correct": false,
              "explanation": "Sai. Dây thường làm bằng đồng (dẫn điện tốt)."
            },
            {
              "label": "d)",
              "text": "Khi từ trường biến đổi liên tục qua cuộn dây kín, dòng điện cảm ứng xuất hiện và cung cấp điện năng.",
              "correct": true,
              "explanation": "Đúng."
            }
          ]
        },
        {
          "id": "em-tf4",
          "prompt": "Thí nghiệm với nam châm điện:",
          "statements": [
            {
              "label": "a)",
              "text": "Dòng điện cảm ứng xuất hiện khi có sự biến thiên cường độ dòng điện qua nam châm điện.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "b)",
              "text": "Khi dòng điện qua nam châm điện đã ổn định không đổi, dòng điện cảm ứng vẫn xuất hiện mãi mãi.",
              "correct": false,
              "explanation": "Sai. Khi ổn định thì kim điện kế về số 0."
            },
            {
              "label": "c)",
              "text": "Dòng điện cảm ứng không xuất hiện khi nam châm điện không đổi đứng yên trước cuộn dây.",
              "correct": true,
              "explanation": "Đúng."
            },
            {
              "label": "d)",
              "text": "Số đường sức từ xuyên qua tiết diện cuộn dây thay đổi là nguyên nhân trực tiếp sinh dòng cảm ứng.",
              "correct": true,
              "explanation": "Đúng."
            }
          ]
        }
      ],
      "essayQuestions": [
        {
          "id": "em-es1",
          "title": "Câu 1: Bóng đèn 6V – 3W mắc nguồn một chiều và xoay chiều",
          "question": "Một bóng đèn có ghi 6V – 3W. Lần lượt mắc vào mạch điện một chiều rồi vào mạch điện xoay chiều có cùng hiệu điện thế hiệu dụng 6V. Trường hợp nào đèn sáng hơn? Tại sao?",
          "hint": "Tác dụng nhiệt/phát sáng phụ thuộc vào công suất và hiệu điện thế hiệu dụng.",
          "sampleAnswer": "Trong cả hai trường hợp, bóng đèn sáng như nhau (cùng độ sáng bình thường).\nGiải thích: Hiệu điện thế hiệu dụng của dòng điện xoay chiều (6V) được định nghĩa sao cho tác dụng nhiệt (và công suất tỏa sáng trên điện trở) tương đương với dòng điện một chiều có cùng giá trị hiệu điện thế 6V."
        },
        {
          "id": "em-es2",
          "title": "Câu 2: Nam châm điện chạy dòng xoay chiều đặt trước cuộn B",
          "question": "Đặt một nam châm điện A có dòng điện xoay chiều chạy qua trước cuộn dây dẫn kín B. Sau khi công tắc K đóng thì trong cuộn dây dẫn B có xuất hiện dòng điện cảm ứng không? Tại sao?",
          "hint": "Dòng điện xoay chiều có cường độ và chiều biến thiên thế nào?",
          "sampleAnswer": "CÓ xuất hiện dòng điện cảm ứng (và là dòng điện xoay chiều liên tục).\nGiải thích: Vì dòng điện chạy qua nam châm điện A là dòng điện xoay chiều có cường độ và chiều luôn thay đổi liên tục ⇒ từ trường do A tạo ra cũng biến thiên liên tục ⇒ số đường sức từ xuyên qua tiết diện cuộn B luôn biến thiên ⇒ xuất hiện dòng cảm ứng."
        },
        {
          "id": "em-es3",
          "title": "Câu 3: So sánh đinamô xe đạp & máy phát điện công nghiệp",
          "question": "Hãy so sánh chỗ giống nhau và khác nhau về cấu tạo, hoạt động của đinamô ở xe đạp và máy phát điện xoay chiều trong công nghiệp.",
          "hint": "Cả 2 đều dựa trên hiện tượng nào? Đinamô có rotor là nam châm hay cuộn dây?",
          "sampleAnswer": "- Giống nhau: Đều gồm 2 bộ phận chính là nam châm và cuộn dây dẫn; đều hoạt động dựa trên hiện tượng cảm ứng điện từ tạo dòng điện xoay chiều.\n- Khác nhau:\n  + Đinamô xe đạp: kích thước nhỏ, dùng nam châm vĩnh cửu quay (rotor), công suất nhỏ (~3–6W), quay nhờ bánh xe.\n  + Máy phát điện công nghiệp: kích thước lớn, thường dùng nam châm điện tạo từ trường mạnh, có thể quay cuộn dây hoặc nam châm, công suất rất lớn (kW đến MW), quay nhờ tua-bin nước, hơi nước, gió..."
        },
        {
          "id": "em-es4",
          "title": "Câu 4: Ba trường hợp với 2 đèn LED song song ngược chiều",
          "question": "Cho cuộn dây có mắc hai bóng đèn LED song song ngược chiều nhau vào hai đầu cuộn dây. Một nam châm thẳng đặt trước cuộn dây. Cho biết đèn LED có sáng không và giải thích trong 3 trường hợp:\na) Đặt nam châm đứng yên trước cuộn dây.\nb) Di chuyển nam châm ra xa hoặc lại gần cuộn dây.\nc) Xoay nam châm trước cuộn dây.",
          "hint": "Đèn LED chỉ cho dòng điện đi qua theo 1 chiều nhất định.",
          "sampleAnswer": "a) Không có đèn nào sáng (số đường sức từ không đổi ⇒ không có dòng cảm ứng).\nb) Có 1 đèn LED sáng (lại gần 1 đèn sáng; ra xa thì chiều dòng cảm ứng đổi ngược ⇒ đèn còn lại sáng).\nc) Hai đèn LED luân phiên bật tắt sáng nối tiếp nhau (khi nam châm quay, số đường sức từ tăng rồi giảm liên tục ⇒ sinh dòng xoay chiều luân phiên đổi chiều qua 2 LED mắc ngược chiều)."
        }
      ]
    }
  ],
  "examPresets": [
    {
      "id": "exam-all-midterm",
      "title": "Đề Thi Thử Tổng Hợp KHTN 9",
      "subtitle": "Bao gồm cả 3 chủ đề: Hóa hữu cơ, Di truyền học & Điện từ học",
      "durationMinutes": 40,
      "mcqCount": 25,
      "tfCount": 2,
      "scopeType": "all",
      "scopeId": "all",
      "badge": "Hot"
    },
    {
      "id": "exam-hoa-huu-co",
      "title": "Kiểm tra Chủ đề 1: Hóa học hữu cơ",
      "subtitle": "Alkane + Alkene + Acetic Acid (lý thuyết & bài tập tính toán)",
      "durationMinutes": 30,
      "mcqCount": 20,
      "tfCount": 2,
      "scopeType": "topic",
      "scopeId": "hoa-huu-co",
      "badge": "Chủ đề"
    },
    {
      "id": "exam-di-truyen",
      "title": "Kiểm tra Chủ đề 2: Di truyền học Mendel",
      "subtitle": "Lai 1 cặp, lai phân tích, lai 2 cặp PLĐL & công thức nhanh",
      "durationMinutes": 25,
      "mcqCount": 15,
      "tfCount": 2,
      "scopeType": "topic",
      "scopeId": "di-truyen-hoc",
      "badge": "Chủ đề"
    },
    {
      "id": "exam-dien-tu",
      "title": "Kiểm tra Chủ đề 3: Cảm ứng điện từ",
      "subtitle": "Thí nghiệm, điều kiện xuất hiện i(cư) & máy phát điện",
      "durationMinutes": 20,
      "mcqCount": 15,
      "tfCount": 2,
      "scopeType": "topic",
      "scopeId": "dien-tu-hoc",
      "badge": "Chủ đề"
    },
    {
      "id": "exam-15p-alkane",
      "title": "Kiểm tra 15 phút: Bài 22 Alkane",
      "subtitle": "10 câu trắc nghiệm + 1 câu Đúng/Sai chọn lọc",
      "durationMinutes": 15,
      "mcqCount": 10,
      "tfCount": 1,
      "scopeType": "lesson",
      "scopeId": "bai22-alkane",
      "badge": "15 phút"
    },
    {
      "id": "exam-15p-alkene",
      "title": "Kiểm tra 15 phút: Bài 23 Alkene",
      "subtitle": "10 câu trắc nghiệm + 1 câu Đúng/Sai chọn lọc",
      "durationMinutes": 15,
      "mcqCount": 10,
      "tfCount": 1,
      "scopeType": "lesson",
      "scopeId": "bai23-alkene",
      "badge": "15 phút"
    },
    {
      "id": "exam-15p-acetic",
      "title": "Kiểm tra 15 phút: Bài 26 Acetic Acid",
      "subtitle": "10 câu trắc nghiệm + 1 câu Đúng/Sai chọn lọc",
      "durationMinutes": 15,
      "mcqCount": 10,
      "tfCount": 1,
      "scopeType": "lesson",
      "scopeId": "bai26-acetic-acid",
      "badge": "15 phút"
    }
  ]
};
