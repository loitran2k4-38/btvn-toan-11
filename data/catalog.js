// DANH MỤC BÀI TẬP
// Thêm bài: tạo data/<slug>.js rồi thêm một dòng vào "lessons" của chương tương ứng.
// Thêm chương: thêm một khối { id, so, title, lessons: [...] } theo đúng thứ tự trong sách.
// Bài chưa soạn xong: thêm soon: true để hiện "Sắp có".
// de: số mã đề soạn sẵn của bài (khớp với số phần tử của sets trong data/<slug>.js).
window.CATALOG = {
  title: "Toán 11",
  chapters: [
    {
      id: "c2",
      so: "Chương II",
      title: "Dãy số. Cấp số cộng. Cấp số nhân",
      lessons: [
        { slug: "day-so",      so: "Bài 5", title: "Dãy số",      formula: "(u<sub>n</sub>)",
          desc: "Số hạng, hệ thức truy hồi, dãy tăng/giảm, bị chặn, bài toán thực tế.", minutes: 45, de: 3 },
        { slug: "cap-so-cong", so: "Bài 6", title: "Cấp số cộng", formula: "u<sub>n+1</sub> = u<sub>n</sub> + d",
          desc: "Công sai, số hạng tổng quát, tổng n số hạng đầu, bài toán thực tế.", minutes: 45, de: 3 },
        { slug: "cap-so-nhan", so: "Bài 7", title: "Cấp số nhân", formula: "u<sub>n+1</sub> = u<sub>n</sub> · q",
          desc: "Công bội, số hạng tổng quát, tổng n số hạng đầu, bài toán thực tế.", minutes: 45, de: 3 }
      ]
    },
    {
      id: "c3",
      so: "Chương III",
      title: "Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm",
      lessons: [
        { slug: "so-trung-binh-va-mot", so: "Bài 8", title: "Số trung bình và mốt của mẫu số liệu ghép nhóm",
          formula: "x̄, M<sub>o</sub>",
          desc: "Bảng tần số ghép nhóm, độ dài nhóm, giá trị đại diện, số trung bình, mốt và ý nghĩa thực tiễn.", minutes: 45, de: 2 },
        { slug: "trung-vi-va-tu-phan-vi", so: "Bài 9", title: "Trung vị và tứ phân vị của mẫu số liệu ghép nhóm",
          formula: "M<sub>e</sub>, Q<sub>1</sub>, Q<sub>2</sub>, Q<sub>3</sub>",
          desc: "Tần số tích lũy, trung vị, các tứ phân vị Q1, Q2, Q3 và ứng dụng phân tích dữ liệu.", minutes: 45, de: 2 }
      ]
    },
    {
      id: "hk1",
      so: "Ôn thi HKI",
      title: "Ôn tập & Đề thi thử Học kì I (THPT Trần Phú)",
      lessons: [
        { slug: "on-tap-hk1-ly-thuyet", so: "Ôn tập", title: "Tổng hợp lý thuyết & luyện nhanh 5 chương",
          formula: "Ch. I–V",
          desc: "Hệ thống công thức cốt lõi 5 chương kèm 20 câu luyện nhanh (Lượng giác, Dãy số, Thống kê, Không gian, Giới hạn).",
          minutes: 60, de: 1 },
        { slug: "de-thi-hk1", so: "Đề HKI", title: "Bộ đề thi thử Học kì I (chuẩn 4 phần · 10 điểm)",
          formula: "90 phút",
          desc: "12 TN · 2 Đúng/Sai · 4 Trả lời ngắn · 3 Tự luận bám sát đề cương THPT Trần Phú 2026–2027.",
          minutes: 90, de: 3 }
      ]
    }
  ]
};
