// Bài 8. Số trung bình và mốt của mẫu số liệu ghép nhóm
// Bám sát Chủ đề 8 trong Đề cương ôn tập HK1 Toán 11 (SGK thống nhất)
(function () {
const R = String.raw;
const { def, formula, note, ex, quiz } = window.T;

// Công thức gợi ý cho từng câu bài tập (chỉ hiện khi học sinh bấm nút "Công thức")
const F = {
  len:  R`Độ dài của nhóm $[a_i; a_{i+1})$ là $h = a_{i+1} - a_i$.`,
  mid:  R`Giá trị đại diện của nhóm $[a_i; a_{i+1})$ là $c_i = \dfrac{a_i + a_{i+1}}{2}$.`,
  n:    R`Cỡ mẫu bằng tổng tất cả các tần số: $n = n_1 + n_2 + \dots + n_k$.`,
  adj:  R`Hiệu chỉnh nhóm số nguyên $a - b$ thành nửa khoảng $[a - 0{,}5;\ b + 0{,}5)$.`,
  mean: R`Số trung bình: $\bar{x} = \dfrac{n_1 c_1 + n_2 c_2 + \dots + n_k c_k}{n}$, với $c_i = \dfrac{a_i + a_{i+1}}{2}$.`,
  pct:  R`Với bảng tỉ lệ phần trăm $f_i\%$: $\bar{x} = \dfrac{f_1 c_1 + f_2 c_2 + \dots + f_k c_k}{100}$, với $c_i = \dfrac{a_i + a_{i+1}}{2}$.`,
  mgrp: R`Nhóm chứa mốt là nhóm $[a_j; a_{j+1})$ có <b>tần số $n_j$ lớn nhất</b>.`,
  mode: R`Mốt: $M_o = a_j + \dfrac{n_j - n_{j-1}}{(n_j - n_{j-1}) + (n_j - n_{j+1})}\cdot h$ (nhóm chứa mốt $[a_j; a_{j+1})$ có tần số $n_j$ lớn nhất, độ dài $h = a_{j+1} - a_j$, quy ước $n_0 = 0,\ n_{k+1} = 0$).`,
  both: R`$\bar{x} = \dfrac{\sum n_i c_i}{n}$ với $c_i = \dfrac{a_i + a_{i+1}}{2}$; $M_o = a_j + \dfrac{n_j - n_{j-1}}{(n_j - n_{j-1}) + (n_j - n_{j+1})}\cdot h$.`,
  all:  R`Hiệu chỉnh $a - b \to [a - 0{,}5;\ b + 0{,}5)$; $\bar{x} = \dfrac{\sum n_i c_i}{n}$; $M_o = a_j + \dfrac{n_j - n_{j-1}}{(n_j - n_{j-1}) + (n_j - n_{j+1})}\cdot h$; $Q_k = a_m + \dfrac{\text{mốc} - C}{n_m}\cdot h$.`
};

// ---------- LÝ THUYẾT
const THEORY = [
  {
    id: "mau-ghep-nhom",
    title: "Mẫu số liệu ghép nhóm, độ dài và giá trị đại diện",
    html: def("Định nghĩa", R`<p><b>Mẫu số liệu ghép nhóm</b> là mẫu số liệu cho dưới dạng bảng tần số của các nhóm nửa khoảng $[a_1; a_2),\ [a_2; a_3),\ \dots,\ [a_k; a_{k+1})$ với tần số tương ứng $n_1, n_2, \dots, n_k$.</p>
        <ul>
          <li><b>Cỡ mẫu:</b> $n = n_1 + n_2 + \dots + n_k$.</li>
          <li><b>Độ dài của nhóm</b> $[a_i; a_{i+1})$: $h_i = a_{i+1} - a_i$.</li>
          <li><b>Giá trị đại diện của nhóm</b> $[a_i; a_{i+1})$: là trung điểm của nhóm đó:</li>
        </ul>`)
      + formula(R`c_i = \frac{a_i + a_{i+1}}{2}`)
      + note(R`<b>Hiệu chỉnh nhóm rời rạc:</b> nếu bảng cho các nhóm số nguyên dạng $1 - 3;\ 4 - 6;\ 7 - 9;\ \dots$ (có khe hở giữa đầu mút), trước khi tính mốt hoặc trung vị/tứ phân vị ta hiệu chỉnh bằng cách trừ $0{,}5$ ở đầu trái và cộng $0{,}5$ ở đầu phải: $[0{,}5; 3{,}5),\ [3{,}5; 6{,}5),\ [6{,}5; 9{,}5),\ \dots$ (giá trị đại diện vẫn không đổi!).`)
      + ex(R`<b>Ví dụ 1.</b> Cho nhóm $[12; 18)$ trong một bảng tần số ghép nhóm. Tìm độ dài và giá trị đại diện của nhóm đó.`,
           R`<p>Độ dài nhóm: $18 - 12 = 6$.</p><p>Giá trị đại diện: $c = \dfrac{12 + 18}{2} = 15$.</p>`)
      + quiz([
          { q: R`Giá trị đại diện của nhóm $[a; b)$ được tính bằng công thức nào?`,
            opts: [R`$b - a$`, R`$\dfrac{a + b}{2}$`, R`$\dfrac{b - a}{2}$`, R`$a + b$`], correct: 1,
            explain: R`Giá trị đại diện là trung bình cộng hai đầu mút: $c = \dfrac{a + b}{2}$.` },
          { q: R`Độ dài của nhóm $[20; 35)$ là bao nhiêu?`,
            opts: [R`$27{,}5$`, R`$15$`, R`$55$`, R`$20$`], correct: 1,
            explain: R`Độ dài nhóm bằng đầu mút phải trừ đầu mút trái: $35 - 20 = 15$.` },
          { q: R`Khi hiệu chỉnh nhóm rời rạc $4 - 6$ sang dạng nửa khoảng liên tiếp, ta được:`,
            opts: [R`$[4; 6)$`, R`$[3{,}5; 6{,}5)$`, R`$[3{,}5; 6)$`, R`$[4; 6{,}5)$`], correct: 1,
            explain: R`Trừ $0{,}5$ ở đầu trái và cộng $0{,}5$ ở đầu phải: $[3{,}5; 6{,}5)$.` }
        ], "Luyện nhớ mục 1 · Mẫu ghép nhóm")
  },
  {
    id: "so-trung-binh",
    title: "Số trung bình của mẫu số liệu ghép nhóm",
    html: def("Công thức", R`<p>Số trung bình $\bar{x}$ của mẫu số liệu ghép nhóm được tính bằng trung bình cộng có trọng số của các giá trị đại diện $c_i$ với tần số $n_i$:</p>`)
      + formula(R`\bar{x} = \frac{n_1 c_1 + n_2 c_2 + \dots + n_k c_k}{n}`)
      + R`<ul>
          <li>Nếu bảng cho theo <b>tần suất / tỉ lệ phần trăm</b> $f_i\%$ ($\sum f_i = 100$) thì $\bar{x} = \dfrac{f_1 c_1 + f_2 c_2 + \dots + f_k c_k}{100}$.</li>
          <li><b>Ý nghĩa:</b> số trung bình của mẫu ghép nhóm là giá trị <i>xấp xỉ</i> số trung bình của mẫu số liệu gốc, dùng để đại diện cho xu thế trung tâm của mẫu.</li>
        </ul>`
      + ex(R`<b>Ví dụ 2.</b> Thời gian đi học (phút) của $40$ học sinh: $[0;10): 6$, $[10;20): 14$, $[20;30): 11$, $[30;40): 7$, $[40;50): 2$. Tính thời gian đi học trung bình.`,
           R`<p>Giá trị đại diện lần lượt là $5;\ 15;\ 25;\ 35;\ 45$. Cỡ mẫu $n = 40$.</p>
             <p>$\bar{x} = \dfrac{6\cdot 5 + 14\cdot 15 + 11\cdot 25 + 7\cdot 35 + 2\cdot 45}{40} = \dfrac{850}{40} = 21{,}25$ (phút).</p>`)
      + quiz([
          { q: R`Khi tính số trung bình $\bar{x}$ của mẫu số liệu ghép nhóm, ta lấy tần số $n_i$ nhân với đại lượng nào?`,
            opts: [R`Đầu mút trái $a_i$`, R`Độ dài nhóm $h_i$`, R`Giá trị đại diện $c_i$`, R`Đầu mút phải $a_{i+1}$`], correct: 2,
            explain: R`Luôn dùng giá trị đại diện $c_i = \dfrac{a_i + a_{i+1}}{2}$: $\bar{x} = \dfrac{n_1 c_1 + \dots + n_k c_k}{n}$.` },
          { q: R`Nếu bảng cho theo tỉ lệ phần trăm $f_i\%$ ($\sum f_i = 100$) thì mẫu số trong công thức $\bar{x}$ là:`,
            opts: [R`Số nhóm $k$`, R`$100$`, R`Tổng các giá trị đại diện`, R`Độ dài nhóm $h$`], correct: 1,
            explain: R`$\bar{x} = \dfrac{f_1 c_1 + f_2 c_2 + \dots + f_k c_k}{100}$.` }
        ], "Luyện nhớ mục 2 · Số trung bình")
  },
  {
    id: "mot",
    title: "Mốt của mẫu số liệu ghép nhóm",
    html: def("Định nghĩa & Công thức", R`<p>Gọi $[a_j; a_{j+1})$ là <b>nhóm chứa mốt</b> — nhóm có tần số $n_j$ lớn nhất (khi các nhóm có cùng độ dài $h = a_{j+1} - a_j$). Mốt $M_o$ của mẫu số liệu ghép nhóm là:</p>`)
      + formula(R`M_o = a_j + \frac{n_j - n_{j-1}}{(n_j - n_{j-1}) + (n_j - n_{j+1})}\cdot h`)
      + R`<ul>
          <li>Trong đó $n_{j-1}$ và $n_{j+1}$ là tần số của nhóm liền trước và liền sau nhóm chứa mốt (quy ước $n_0 = 0$ nếu $j = 1$, và $n_{k+1} = 0$ nếu $j = k$).</li>
          <li><b>Ý nghĩa:</b> mốt xấp xỉ giá trị có khả năng xuất hiện nhiều nhất trong mẫu số liệu.</li>
        </ul>`
      + note(R`<b>Mẹo kiểm tra nhanh:</b> giá trị $M_o$ tính ra <b>luôn nằm bên trong</b> khoảng $[a_j; a_{j+1})$. Nếu tần số nhóm đứng trước lớn hơn nhóm đứng sau ($n_{j-1} > n_{j+1}$) thì $M_o$ lệch về phía đầu trái $a_j$, và ngược lại.`)
      + ex(R`<b>Ví dụ 3.</b> Thời gian tập thể dục (phút) của $50$ người: $[10;20): 5$, $[20;30): 11$, $[30;40): 18$, $[40;50): 10$, $[50;60): 6$. Tính mốt $M_o$ (làm tròn đến hàng phần trăm).`,
           R`<p>Nhóm có tần số lớn nhất là $[30;40)$ với $a_3 = 30,\ n_3 = 18,\ n_2 = 11,\ n_4 = 10,\ h = 10$.</p>
             <p>$M_o = 30 + \dfrac{18 - 11}{(18 - 11) + (18 - 10)}\cdot 10 = 30 + \dfrac{7}{15}\cdot 10 \approx 34{,}67$ (phút).</p>`)
      + quiz([
          { q: R`Nhóm chứa mốt là nhóm nào trong bảng tần số ghép nhóm (các nhóm cùng độ dài)?`,
            opts: [R`Nhóm ở chính giữa bảng`, R`Nhóm có tần số lớn nhất`, R`Nhóm có đầu mút lớn nhất`, R`Nhóm đầu tiên có tích lũy $\ge \frac{n}{2}$`], correct: 1,
            explain: R`Nhóm chứa mốt luôn là nhóm có tần số $n_j$ lớn nhất.` },
          { q: R`Trong công thức $M_o = a_j + \dfrac{n_j - n_{j-1}}{(n_j - n_{j-1}) + (n_j - n_{j+1})}\cdot h$, nếu nhóm chứa mốt là nhóm đầu tiên ($j = 1$) thì ta quy ước $n_0$ bằng:`,
            opts: [R`$1$`, R`$n_1$`, R`$0$`, R`$n_2$`], correct: 2,
            explain: R`Khi không có nhóm liền trước (hoặc liền sau), ta quy ước tần số nhóm đó bằng $0$.` }
        ], "Luyện nhớ mục 3 · Mốt")
  }
];

const SUMMARY = R`<ul>
  <li>Độ dài nhóm $[a_i; a_{i+1})$: $h = a_{i+1} - a_i$. Giá trị đại diện: $c_i = \dfrac{a_i + a_{i+1}}{2}$. Cỡ mẫu: $n = \sum n_i$.</li>
  <li>Số trung bình: $\bar{x} = \dfrac{n_1 c_1 + \dots + n_k c_k}{n}$.</li>
  <li>Mốt: nhóm chứa mốt $[a_j; a_{j+1})$ có tần số $n_j$ lớn nhất; $M_o = a_j + \dfrac{n_j - n_{j-1}}{(n_j - n_{j-1}) + (n_j - n_{j+1})}\cdot h$.</li>
  <li>Cẩn thận: không lấy đầu mút $a_i$ thay cho giá trị đại diện $c_i$ khi tính $\bar{x}$, và nhớ hiệu chỉnh $\pm 0{,}5$ với bảng rời rạc dạng $1 - 3,\ 4 - 6,\ \dots$</li>
</ul>`;

const PARTS = [
  { id: "I",   title: "Trắc nghiệm nhiều phương án lựa chọn (3,0 điểm)", formula: F.both,
    recap: R`<b>12 câu × 0,25đ.</b> Nắm vững độ dài nhóm, giá trị đại diện, cỡ mẫu, công thức tính $\bar{x}$ và $M_o$.` },
  { id: "II",  title: "Trắc nghiệm Đúng/Sai (2,0 điểm)", formula: F.both,
    recap: R`<b>2 câu × 1,0đ.</b> Đọc kỹ bảng tần số ghép nhóm, kiểm tra từng ý a, b, c, d.` },
  { id: "III", title: "Trắc nghiệm Trả lời ngắn (2,0 điểm)", formula: F.both,
    recap: R`<b>4 câu × 0,5đ.</b> Điền kết quả số nguyên hoặc thập phân.` },
  { id: "IV",  title: "Tự luận (3,0 điểm)", formula: F.both,
    recap: R`<b>3 câu × 1,0đ.</b> Trình bày chi tiết ra vở, sau đó bấm mở lời giải để đối chiếu và tự chấm điểm.` }
];

// ============================================================================
// ĐỀ 1 — BÁM SÁT TOÀN BỘ CHỦ ĐỀ 8 TRONG ĐỀ CƯƠNG HK1 (SGK THỐNG NHẤT)
// ============================================================================
const QS1 = [
  // ---------- PHẦN I
  { id: "a1", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 3, formula: F.mid,
    text: R`Giá trị đại diện của nhóm $[a_i; a_{i+1})$ là:`,
    opts: [R`$a_i$`, R`$a_{i+1}$`, R`$\dfrac{a_{i+1} - a_i}{2}$`, R`$\dfrac{a_{i+1} + a_i}{2}$`],
    hint: R`Giá trị đại diện là trung bình cộng hai đầu mút của nhóm.`,
    sol: [R`Giá trị đại diện của nhóm $[a_i; a_{i+1})$ là $c_i = \dfrac{a_i + a_{i+1}}{2}$.`] },

  { id: "a2", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0, formula: F.len,
    text: R`Số tiền (đơn vị: nghìn đồng) mà $85$ khách mua nước rửa chén tại một cửa hàng tiện ích được cho bằng bảng số liệu ghép nhóm, trong đó có nhóm $[80; 90)$. Độ dài của nhóm này là:`,
    opts: [R`$10$`, R`$60$`, R`$80$`, R`$90$`],
    hint: R`Độ dài nhóm $[a; b)$ bằng $b - a$.`,
    sol: [R`Độ dài của nhóm $[80; 90)$ là $90 - 80 = 10$.`] },

  { id: "a3", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1, formula: F.mid,
    text: R`Trong mẫu số liệu ghép nhóm, giá trị đại diện của nhóm $[a; b)$ là:`,
    opts: [R`$b - a$`, R`$\dfrac{a + b}{2}$`, R`$a$`, R`$\dfrac{b - a}{2}$`],
    hint: R`Lấy trung điểm của hai đầu mút $a$ và $b$.`,
    sol: [R`Giá trị đại diện của nhóm $[a; b)$ là $\dfrac{a + b}{2}$.`] },

  { id: "a4", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 3, formula: F.mean,
    text: R`<p>Cho mẫu số liệu với cỡ mẫu $n$ được cho dưới bảng tần số ghép nhóm:</p>
      <div class="tbl"><table>
        <tr><th>Nhóm</th><td>$[u_1;u_2)$</td><td>$[u_2;u_3)$</td><td>$\dots$</td><td>$[u_k;u_{k+1})$</td></tr>
        <tr><th>Giá trị đại diện</th><td>$c_1$</td><td>$c_2$</td><td>$\dots$</td><td>$c_k$</td></tr>
        <tr><th>Tần số</th><td>$n_1$</td><td>$n_2$</td><td>$\dots$</td><td>$n_k$</td></tr>
      </table></div>
      <p>Số trung bình $\bar{x}$ của mẫu số liệu trên được tính bằng công thức nào sau đây?</p>`,
    opts: [
      R`$\bar{x} = \dfrac{u_1 + u_2 + \dots + u_k}{n}$`,
      R`$\bar{x} = \dfrac{c_1 + c_2 + \dots + c_k}{n}$`,
      R`$\bar{x} = \dfrac{n_1 u_1 + n_2 u_2 + \dots + n_k u_k}{n}$`,
      R`$\bar{x} = \dfrac{n_1 c_1 + n_2 c_2 + \dots + n_k c_k}{n}$`
    ],
    hint: R`Nhân mỗi giá trị đại diện $c_i$ với tần số $n_i$ tương ứng, cộng lại rồi chia cho cỡ mẫu $n$.`,
    sol: [R`Công thức số trung bình của mẫu số liệu ghép nhóm là $\bar{x} = \dfrac{n_1 c_1 + n_2 c_2 + \dots + n_k c_k}{n}$.`] },

  { id: "a5", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 3, formula: F.n,
    text: R`<p>Chiều cao (đơn vị: cm) của các học sinh nam trong một lớp được thống kê như sau:</p>
      <div class="tbl"><table>
        <tr><th>Chiều cao</th><td>$[140;145)$</td><td>$[145;150)$</td><td>$[150;155)$</td><td>$[155;160)$</td><td>$[160;165)$</td></tr>
        <tr><th>Số học sinh</th><td>4</td><td>9</td><td>12</td><td>8</td><td>5</td></tr>
      </table></div>
      <p>Cỡ mẫu của mẫu số liệu ghép nhóm trên bằng:</p>`,
    opts: [R`$5$`, R`$25$`, R`$40$`, R`$38$`],
    hint: R`Cỡ mẫu bằng tổng tất cả các tần số.`,
    sol: [R`$n = 4 + 9 + 12 + 8 + 5 = 38$.`] },

  { id: "a6", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2, formula: F.n,
    text: R`<p>Tìm hiểu thời gian xem tivi trong tuần của một số học sinh thu được kết quả sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian (giờ)</th><td>$[0;5)$</td><td>$[5;10)$</td><td>$[10;15)$</td><td>$[15;20)$</td><td>$[20;25)$</td></tr>
        <tr><th>Số học sinh</th><td>8</td><td>16</td><td>4</td><td>2</td><td>2</td></tr>
      </table></div>
      <p>Số học sinh có thời gian xem tivi từ $10$ giờ trở lên là:</p>`,
    opts: [R`$7$`, R`$22$`, R`$8$`, R`$28$`],
    hint: R`Cộng tần số của các nhóm $[10;15)$, $[15;20)$ và $[20;25)$.`,
    sol: [R`Số học sinh xem tivi từ $10$ giờ trở lên là $4 + 2 + 2 = 8$ học sinh.`] },

  { id: "a7", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 1, formula: F.mean,
    text: R`<p>Thời gian đi từ nhà đến trường (đơn vị: phút) của $40$ học sinh được thống kê như sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian</th><td>$[0;10)$</td><td>$[10;20)$</td><td>$[20;30)$</td><td>$[30;40)$</td><td>$[40;50)$</td></tr>
        <tr><th>Số học sinh</th><td>6</td><td>14</td><td>11</td><td>7</td><td>2</td></tr>
      </table></div>
      <p>Thời gian đi học trung bình của $40$ học sinh đó (tính theo mẫu số liệu ghép nhóm) bằng:</p>`,
    opts: [R`$16{,}25$ phút`, R`$21{,}25$ phút`, R`$26{,}25$ phút`, R`$25$ phút`],
    hint: R`Giá trị đại diện các nhóm là $5;\ 15;\ 25;\ 35;\ 45$.`,
    sol: [R`$\bar{x} = \dfrac{5\cdot 6 + 15\cdot 14 + 25\cdot 11 + 35\cdot 7 + 45\cdot 2}{40} = \dfrac{850}{40} = 21{,}25$ (phút).`] },

  { id: "a8", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 3, formula: F.pct,
    text: R`<p>Độ tuổi của các nhân viên một công ty được thống kê theo tỉ lệ phần trăm như sau:</p>
      <div class="tbl"><table>
        <tr><th>Độ tuổi</th><td>$[20;25)$</td><td>$[25;30)$</td><td>$[30;35)$</td><td>$[35;40)$</td><td>$[40;45)$</td></tr>
        <tr><th>Tỉ lệ (%)</th><td>10</td><td>30</td><td>35</td><td>15</td><td>10</td></tr>
      </table></div>
      <p>Tuổi trung bình của nhân viên công ty đó (tính theo mẫu số liệu ghép nhóm) là:</p>`,
    opts: [R`$32{,}5$ tuổi`, R`$29{,}25$ tuổi`, R`$34{,}25$ tuổi`, R`$31{,}75$ tuổi`],
    hint: R`Giá trị đại diện là $22{,}5;\ 27{,}5;\ 32{,}5;\ 37{,}5;\ 42{,}5$. Nhân với tỉ lệ rồi chia $100$.`,
    sol: [R`$\bar{x} = \dfrac{22{,}5\cdot 10 + 27{,}5\cdot 30 + 32{,}5\cdot 35 + 37{,}5\cdot 15 + 42{,}5\cdot 10}{100} = 31{,}75$ (tuổi).`] },

  { id: "a9", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 1, formula: F.mean,
    text: R`<p>Thống kê về thời lượng mỗi trận đấu bi-a trong vòng tứ kết giải đấu European Open thu được mẫu số liệu ghép nhóm sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian</th><td>$[9{,}5;12{,}5)$</td><td>$[12{,}5;15{,}5)$</td><td>$[15{,}5;18{,}5)$</td><td>$[18{,}5;21{,}5)$</td><td>$[21{,}5;24{,}5)$</td></tr>
        <tr><th>Số trận</th><td>3</td><td>12</td><td>15</td><td>24</td><td>2</td></tr>
      </table></div>
      <p>Số trung bình của mẫu số liệu trên gần nhất với giá trị nào sau đây?</p>`,
    opts: [R`$17$`, R`$17{,}5$`, R`$18$`, R`$18{,}5$`],
    hint: R`Giá trị đại diện là $11;\ 14;\ 17;\ 20;\ 23$; cỡ mẫu $n = 56$.`,
    sol: [R`$n = 3 + 12 + 15 + 24 + 2 = 56$. Giá trị đại diện: $11;\ 14;\ 17;\ 20;\ 23$.`,
          R`$\bar{x} = \dfrac{11\cdot 3 + 14\cdot 12 + 17\cdot 15 + 20\cdot 24 + 23\cdot 2}{56} = \dfrac{491}{28} \approx 17{,}54$, gần nhất với $17{,}5$.`] },

  { id: "a10", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 1, formula: F.mean,
    text: R`<p>Trung tâm ngoại ngữ thống kê bảng điểm môn Tiếng Anh của một khóa học trong bảng bên dưới:</p>
      <div class="tbl"><table>
        <tr><th>Điểm</th><td>$[0;2)$</td><td>$[2;4)$</td><td>$[4;6)$</td><td>$[6;8)$</td><td>$[8;10)$</td></tr>
        <tr><th>Học viên</th><td>10</td><td>30</td><td>55</td><td>42</td><td>9</td></tr>
      </table></div>
      <p>Số trung bình của mẫu số liệu thuộc khoảng nào trong các khoảng dưới đây?</p>`,
    opts: [R`$[8;10)$`, R`$[4;6)$`, R`$[2;4)$`, R`$[6;8)$`],
    hint: R`Giá trị đại diện là $1;\ 3;\ 5;\ 7;\ 9$, cỡ mẫu $n = 146$.`,
    sol: [R`$\bar{x} = \dfrac{1\cdot 10 + 3\cdot 30 + 5\cdot 55 + 7\cdot 42 + 9\cdot 9}{10 + 30 + 55 + 42 + 9} = \dfrac{750}{146} \approx 5{,}14 \in [4; 6)$.`] },

  { id: "a11", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2, formula: F.mgrp,
    text: R`<p>Điều tra về thu nhập của công nhân xí nghiệp X (đơn vị: nghìn đồng/tháng), người ta ghi được bảng tần số ghép nhóm sau:</p>
      <div class="tbl"><table>
        <tr><th>Tiền lương</th><td>$[5000;5500)$</td><td>$[5500;6000)$</td><td>$[6000;6500)$</td><td>$[6500;7000)$</td><td>$[7000;7500)$</td><td>$[7500;8000)$</td></tr>
        <tr><th>Số người</th><td>25</td><td>28</td><td>35</td><td>40</td><td>30</td><td>27</td></tr>
      </table></div>
      <p>Hỏi mốt của mẫu số liệu đã cho thuộc nhóm nào?</p>`,
    opts: [R`$[7000; 7500)$`, R`$[6000; 6500)$`, R`$[6500; 7000)$`, R`$[7500; 8000)$`],
    hint: R`Nhóm chứa mốt là nhóm có tần số lớn nhất.`,
    sol: [R`Tần số lớn nhất là $40$ thuộc nhóm $[6500; 7000)$, nên mốt thuộc nhóm $[6500; 7000)$.`] },

  { id: "a12", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 1, formula: F.mode,
    text: R`<p>Thời gian tập thể dục mỗi ngày (đơn vị: phút) của $50$ người được thống kê như sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian</th><td>$[10;20)$</td><td>$[20;30)$</td><td>$[30;40)$</td><td>$[40;50)$</td><td>$[50;60)$</td></tr>
        <tr><th>Số người</th><td>5</td><td>11</td><td>18</td><td>10</td><td>6</td></tr>
      </table></div>
      <p>Mốt của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm) là:</p>`,
    opts: [R`$35$`, R`$34{,}67$`, R`$35{,}33$`, R`$33{,}89$`],
    hint: R`Nhóm chứa mốt là $[30;40)$ với $n_m = 18,\ n_{m-1} = 11,\ n_{m+1} = 10,\ h = 10$.`,
    sol: [R`$M_o = 30 + \dfrac{18 - 11}{(18 - 11) + (18 - 10)}\cdot 10 = 30 + \dfrac{7}{15}\cdot 10 \approx 34{,}67$.`] },

  // ---------- PHẦN II
  { id: "b1", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`<p>Một thư viện ghi lại số giờ các sinh viên mượn sách đọc tại thư viện trong một tháng và thu được mẫu số liệu ghép nhóm sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian (giờ)</th><td>$[1;5)$</td><td>$[5;9)$</td><td>$[9;13)$</td><td>$[13;17)$</td><td>$[17;21)$</td><td>$[21;25)$</td></tr>
        <tr><th>Số sinh viên</th><td>10</td><td>14</td><td>31</td><td>2</td><td>5</td><td>23</td></tr>
      </table></div>`,
    items: [
      { text: R`Thời gian mượn sách đọc trung bình của sinh viên là $13{,}21$ giờ (làm tròn đến hàng phần trăm).`, ans: true },
      { text: R`Cỡ mẫu của mẫu số liệu ghép nhóm trên là $85$.`, ans: true },
      { text: R`Độ dài của mỗi nhóm trong mẫu số liệu ghép nhóm trên là $3$.`, ans: false },
      { text: R`Thời gian sinh viên mượn sách đọc nhiều nhất (mốt) là $9{,}48$ giờ (làm tròn đến hàng phần trăm).`, ans: false }
    ],
    hint: R`Giá trị đại diện là $3;\ 7;\ 11;\ 15;\ 19;\ 23$; độ dài nhóm $h = 5 - 1 = 4$.`,
    sol: [
      R`<b>a) Đúng:</b> $n = 10 + 14 + 31 + 2 + 5 + 23 = 85$; $\bar{x} = \dfrac{10\cdot 3 + 14\cdot 7 + 31\cdot 11 + 2\cdot 15 + 5\cdot 19 + 23\cdot 23}{85} = \dfrac{1123}{85} \approx 13{,}21$ (giờ).`,
      R`<b>b) Đúng:</b> Cỡ mẫu $n = 85$.`,
      R`<b>c) Sai:</b> Độ dài của mỗi nhóm là $5 - 1 = 4 \ne 3$.`,
      R`<b>d) Sai:</b> Nhóm chứa mốt là $[9;13)$ ($n_3 = 31,\ n_2 = 14,\ n_4 = 2,\ h = 4$), nên $M_o = 9 + \dfrac{31 - 14}{(31 - 14) + (31 - 2)}\cdot 4 = 9 + \dfrac{68}{46} \approx 10{,}48$ giờ $\ne 9{,}48$.`
    ] },

  { id: "b2", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`<p>Thời gian chờ xe buýt (đơn vị: phút) của $45$ hành khách tại một điểm dừng được ghi lại như sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian</th><td>$[0;5)$</td><td>$[5;10)$</td><td>$[10;15)$</td><td>$[15;20)$</td><td>$[20;25)$</td></tr>
        <tr><th>Số hành khách</th><td>6</td><td>14</td><td>11</td><td>9</td><td>5</td></tr>
      </table></div>`,
    items: [
      { text: R`Nhóm chứa mốt của mẫu số liệu là $[5;10)$.`, ans: true },
      { text: R`Cỡ mẫu của mẫu số liệu là $45$.`, ans: true },
      { text: R`Mốt của mẫu số liệu xấp xỉ $8{,}33$ phút (làm tròn đến hàng phần trăm).`, ans: false },
      { text: R`Thời gian chờ trung bình của các hành khách nhỏ hơn $11$ phút.`, ans: false }
    ],
    hint: R`Nhóm chứa mốt $[5;10)$ có $n_2 = 14,\ n_1 = 6,\ n_3 = 11,\ h = 5$. Giá trị đại diện là $2{,}5;\ 7{,}5;\ 12{,}5;\ 17{,}5;\ 22{,}5$.`,
    sol: [
      R`<b>a) Đúng:</b> Tần số lớn nhất là $14$, ứng với nhóm $[5;10)$.`,
      R`<b>b) Đúng:</b> $n = 6 + 14 + 11 + 9 + 5 = 45$.`,
      R`<b>c) Sai:</b> $M_o = 5 + \dfrac{14 - 6}{(14 - 6) + (14 - 11)}\cdot 5 = 5 + \dfrac{40}{11} \approx 8{,}64 \ne 8{,}33$ (phút).`,
      R`<b>d) Sai:</b> $\bar{x} = \dfrac{6\cdot 2{,}5 + 14\cdot 7{,}5 + 11\cdot 12{,}5 + 9\cdot 17{,}5 + 5\cdot 22{,}5}{45} = \dfrac{527{,}5}{45} \approx 11{,}72 > 11$ (phút).`
    ] },

  // ---------- PHẦN III
  { id: "c1", part: "III", lv: "de", type: "num", pts: 0.5, ans: 15, formula: F.mid, label: "Giá trị đại diện:",
    text: R`Trong một mẫu số liệu ghép nhóm, tính giá trị đại diện của nhóm $[12; 18)$.`,
    hint: R`Lấy trung bình cộng của $12$ và $18$.`,
    sol: [R`Giá trị đại diện của nhóm $[12; 18)$ là $\dfrac{12 + 18}{2} = 15$.`] },

  { id: "c2", part: "III", lv: "de", type: "num", pts: 0.5, ans: 5, formula: F.len, label: "Độ dài nhóm:", unit: "cm",
    text: R`Chiều cao (cm) của học sinh một lớp được ghép thành các nhóm, trong đó có nhóm $[155; 160)$. Tính độ dài của nhóm này.`,
    hint: R`Lấy đầu mút phải trừ đầu mút trái.`,
    sol: [R`Độ dài của nhóm $[155; 160)$ là $160 - 155 = 5$.`] },

  { id: "c3", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 45.8, tol: 0.01, show: "45,8", formula: F.mean, label: "$\\bar{x} =$", unit: "phút",
    text: R`<p>Thời gian tập thể dục mỗi ngày (đơn vị: phút) của $50$ người được thống kê như sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian</th><td>$[20;30)$</td><td>$[30;40)$</td><td>$[40;50)$</td><td>$[50;60)$</td><td>$[60;70)$</td></tr>
        <tr><th>Số người</th><td>5</td><td>12</td><td>15</td><td>10</td><td>8</td></tr>
      </table></div>
      <p>Tính số trung bình của mẫu số liệu ghép nhóm trên.</p>`,
    hint: R`Giá trị đại diện lần lượt là $25;\ 35;\ 45;\ 55;\ 65$.`,
    sol: [R`$\bar{x} = \dfrac{5\cdot 25 + 12\cdot 35 + 15\cdot 45 + 10\cdot 55 + 8\cdot 65}{50} = \dfrac{2290}{50} = 45{,}8$ (phút).`] },

  { id: "c4", part: "III", lv: "de", type: "num", pts: 0.5, ans: 17.5, tol: 0.01, show: "17,5", formula: F.mgrp + " " + F.mid, label: "Giá trị đại diện:", unit: "phút",
    text: R`<p>Thời gian chờ xe buýt (đơn vị: phút) của một số hành khách được thống kê như sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian</th><td>$[5;10)$</td><td>$[10;15)$</td><td>$[15;20)$</td><td>$[20;25)$</td><td>$[25;30)$</td></tr>
        <tr><th>Số hành khách</th><td>3</td><td>7</td><td>12</td><td>9</td><td>4</td></tr>
      </table></div>
      <p>Tính giá trị đại diện của nhóm chứa mốt.</p>`,
    hint: R`Tìm nhóm có tần số lớn nhất, rồi tính trung điểm của nhóm đó.`,
    sol: [R`Tần số lớn nhất là $12$ thuộc nhóm $[15; 20)$. Giá trị đại diện của nhóm này là $\dfrac{15 + 20}{2} = 17{,}5$.`] },

  // ---------- PHẦN IV
  { id: "d1", part: "IV", lv: "vua", type: "essay", pts: 1,
    text: R`<p>Quãng đường (km) từ nhà đến nơi làm việc của $40$ công nhân một nhà máy được ghi lại như sau:</p>
      <div class="tbl"><table>
        <tr><td>5</td><td>3</td><td>10</td><td>20</td><td>25</td><td>11</td><td>13</td><td>7</td><td>12</td><td>31</td></tr>
        <tr><td>19</td><td>10</td><td>12</td><td>17</td><td>18</td><td>11</td><td>32</td><td>17</td><td>16</td><td>2</td></tr>
        <tr><td>7</td><td>9</td><td>7</td><td>8</td><td>3</td><td>5</td><td>12</td><td>15</td><td>18</td><td>3</td></tr>
        <tr><td>12</td><td>14</td><td>2</td><td>9</td><td>6</td><td>15</td><td>15</td><td>7</td><td>6</td><td>12</td></tr>
      </table></div>
      <p><b>a)</b> Ghép nhóm dãy số liệu trên thành các khoảng có độ rộng bằng nhau, khoảng đầu tiên là $[0; 5)$. Tìm giá trị đại diện cho mỗi nhóm.</p>
      <p><b>b)</b> Tính số trung bình của mẫu số liệu không ghép nhóm và mẫu số liệu ghép nhóm. Giá trị nào chính xác hơn?</p>
      <p><b>c)</b> Xác định nhóm chứa mốt của mẫu số liệu ghép nhóm thu được.</p>`,
    subPts: [
      { label: "Ý a) Lập bảng ghép nhóm & tìm giá trị đại diện", pts: 0.4 },
      { label: "Ý b) Tính hai số trung bình và so sánh", pts: 0.4 },
      { label: "Ý c) Xác định nhóm chứa mốt", pts: 0.2 }
    ],
    hint: R`Giá trị nhỏ nhất là $2$, lớn nhất là $32$ nên chia thành $7$ nhóm từ $[0;5)$ đến $[30;35)$. Đếm kỹ tổng tần số bằng $40$.`,
    sol: [
      R`<b>a)</b> Các nhóm từ $[0;5)$ đến $[30;35)$ có tần số lần lượt là: $[0;5): 5$, $[5;10): 11$, $[10;15): 11$, $[15;20): 9$, $[20;25): 1$, $[25;30): 1$, $[30;35): 2$. Giá trị đại diện tương ứng: $2{,}5;\ 7{,}5;\ 12{,}5;\ 17{,}5;\ 22{,}5;\ 27{,}5;\ 32{,}5$.`,
      R`<b>b)</b> Số trung bình mẫu gốc: $\bar{x} = \dfrac{476}{40} = 11{,}9$ km. Số trung bình mẫu ghép nhóm: $\bar{x}_{\text{gn}} = \dfrac{5\cdot 2{,}5 + 11\cdot 7{,}5 + 11\cdot 12{,}5 + 9\cdot 17{,}5 + 1\cdot 22{,}5 + 1\cdot 27{,}5 + 2\cdot 32{,}5}{40} = 12{,}625$ km. Mẫu không ghép nhóm chính xác hơn vì dùng đúng giá trị gốc.`,
      R`<b>c)</b> Tần số lớn nhất là $11$ nên có hai nhóm chứa mốt là $[5; 10)$ và $[10; 15)$.`
    ] },

  { id: "d2", part: "IV", lv: "de", type: "essay", pts: 1,
    text: R`<p>Trẻ sơ sinh được xem là nhẹ cân nếu cân nặng khi sinh dưới $2\text{ kg}$, là thừa cân nếu cân nặng trên $4\text{ kg}$, là có cân nặng trung bình nếu cân nặng từ $2\text{ kg}$ đến $4\text{ kg}$. Thống kê cân nặng (kg) của $15$ trẻ sơ sinh tại một bệnh viện:</p>
      <p>$3{,}4;\ 2{,}7;\ 1{,}9;\ 3{,}5;\ 3{,}3;\ 2{,}8;\ 4{,}2;\ 2{,}6;\ 2{,}8;\ 3{,}0;\ 3{,}7;\ 3{,}9;\ 4{,}1;\ 2{,}7;\ 2{,}5$.</p>
      <p><b>a)</b> Tìm số trẻ nhẹ cân, có cân nặng trung bình, thừa cân trong $15$ trẻ sơ sinh trên.</p>
      <p><b>b)</b> Xây dựng mẫu số liệu ghép nhóm cho mẫu số liệu trên.</p>`,
    subPts: [
      { label: "Ý a) Đếm số trẻ theo 3 mức cân nặng", pts: 0.5 },
      { label: "Ý b) Lập bảng mẫu số liệu ghép nhóm", pts: 0.5 }
    ],
    hint: R`Tìm các số $< 2$ và các số $> 4$ trước, phần còn lại là nhóm $[2; 4]$.`,
    sol: [
      R`<b>a)</b> Nhẹ cân ($< 2\text{ kg}$): $1$ trẻ ($1{,}9$). Thừa cân ($> 4\text{ kg}$): $2$ trẻ ($4{,}2;\ 4{,}1$). Cân nặng trung bình ($[2; 4]$): $15 - 1 - 2 = 12$ trẻ.`,
      R`<b>b)</b> Bảng mẫu số liệu ghép nhóm gồm $3$ nhóm: Dưới $2\text{ kg}$ ($1$ trẻ); $[2; 4]\text{ kg}$ ($12$ trẻ); Trên $4\text{ kg}$ ($2$ trẻ).`
    ] },

  { id: "d3", part: "IV", lv: "kho", type: "essay", pts: 1, formula: F.all,
    text: R`<p>Số nguyện vọng đăng kí vào đại học của các bạn trong lớp được thống kê trong bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Số nguyện vọng</th><td>$1 - 3$</td><td>$4 - 6$</td><td>$7 - 9$</td><td>$10 - 12$</td></tr>
        <tr><th>Số học sinh</th><td>5</td><td>18</td><td>13</td><td>7</td></tr>
      </table></div>
      <p><b>a)</b> Trung bình một bạn trong lớp đăng kí bao nhiêu nguyện vọng?</p>
      <p><b>b)</b> Tìm các tứ phân vị của mẫu số liệu (sau khi hiệu chỉnh nhóm).</p>
      <p><b>c)</b> Tìm mốt của mẫu số liệu và giải thích ý nghĩa của giá trị tìm được.</p>`,
    subPts: [
      { label: "Ý a) Tính số nguyện vọng trung bình", pts: 0.3 },
      { label: "Ý b) Hiệu chỉnh nhóm & tính Q₁, Q₂, Q₃", pts: 0.4 },
      { label: "Ý c) Tính mốt và nêu ý nghĩa", pts: 0.3 }
    ],
    hint: R`Hiệu chỉnh nhóm rời rạc thành $[0{,}5; 3{,}5),\ [3{,}5; 6{,}5),\ [6{,}5; 9{,}5),\ [9{,}5; 12{,}5)$ có độ dài $h = 3$.`,
    sol: [
      R`<b>a)</b> $n = 5 + 18 + 13 + 7 = 43$. Giá trị đại diện: $2;\ 5;\ 8;\ 11$. $\bar{x} = \dfrac{5\cdot 2 + 18\cdot 5 + 13\cdot 8 + 7\cdot 11}{43} = \dfrac{281}{43} \approx 6{,}53$ nguyện vọng.`,
      R`<b>b)</b> Hiệu chỉnh các nhóm thành $[0{,}5; 3{,}5),\ [3{,}5; 6{,}5),\ [6{,}5; 9{,}5),\ [9{,}5; 12{,}5)$ ($h = 3$). Tích lũy: $5;\ 23;\ 36;\ 43$. $\dfrac{n}{4} = 10{,}75 \Rightarrow Q_1 = 3{,}5 + \dfrac{10{,}75 - 5}{18}\cdot 3 \approx 4{,}46$; $\dfrac{n}{2} = 21{,}5 \Rightarrow Q_2 = 3{,}5 + \dfrac{21{,}5 - 5}{18}\cdot 3 = 6{,}25$; $\dfrac{3n}{4} = 32{,}25 \Rightarrow Q_3 = 6{,}5 + \dfrac{32{,}25 - 23}{13}\cdot 3 \approx 8{,}63$.`,
      R`<b>c)</b> Nhóm chứa mốt là $[3{,}5; 6{,}5)$ ($n_2 = 18,\ n_1 = 5,\ n_3 = 13$). $M_o = 3{,}5 + \dfrac{18 - 5}{(18 - 5) + (18 - 13)}\cdot 3 = 3{,}5 + \dfrac{13}{6} \approx 5{,}67$. Ý nghĩa: số học sinh đăng kí khoảng $5{,}67$ (tức $5$–$6$) nguyện vọng là nhiều nhất.`
    ] }
];

// ============================================================================
// ĐỀ 2 — ĐỀ LUYỆN THÊM MỚI CÙNG CẤU TRÚC (4 PHẦN · 10 ĐIỂM)
// ============================================================================
const QS2 = [
  { id: "a1", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1,
    text: R`Trong một bảng tần số ghép nhóm, độ dài của nhóm $[25; 32)$ là:`,
    opts: [R`$28{,}5$`, R`$7$`, R`$57$`, R`$3{,}5$`],
    hint: R`Độ dài nhóm $[a; b)$ bằng $b - a$.`,
    sol: [R`Độ dài nhóm $[25; 32)$ là $32 - 25 = 7$.`] },

  { id: "a2", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2,
    text: R`Giá trị đại diện của nhóm $[160; 170)$ là:`,
    opts: [R`$10$`, R`$160$`, R`$165$`, R`$170$`],
    hint: R`Lấy trung bình cộng của $160$ và $170$.`,
    sol: [R`Giá trị đại diện của $[160; 170)$ là $\dfrac{160 + 170}{2} = 165$.`] },

  { id: "a3", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0,
    text: R`Sau khi hiệu chỉnh, nhóm số nguyên $5 - 9$ trở thành nửa khoảng nào sau đây?`,
    opts: [R`$[4{,}5; 9{,}5)$`, R`$[5; 9)$`, R`$[4{,}5; 9)$`, R`$[5; 9{,}5)$`],
    hint: R`Trừ $0{,}5$ ở đầu trái và cộng $0{,}5$ ở đầu phải.`,
    sol: [R`Hiệu chỉnh nhóm $5 - 9$ thu được $[5 - 0{,}5;\ 9 + 0{,}5) = [4{,}5; 9{,}5)$.`] },

  { id: "a4", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2,
    text: R`<p>Số lượng sách mỗi học sinh đọc trong một học kì được thống kê ở bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Số quyển</th><td>$[0;3)$</td><td>$[3;6)$</td><td>$[6;9)$</td><td>$[9;12)$</td><td>$[12;15)$</td></tr>
        <tr><th>Số học sinh</th><td>5</td><td>12</td><td>15</td><td>7</td><td>3</td></tr>
      </table></div>
      <p>Cỡ mẫu của mẫu số liệu trên là:</p>`,
    opts: [R`$40$`, R`$45$`, R`$42$`, R`$39$`],
    hint: R`Cộng tổng các tần số.`,
    sol: [R`$n = 5 + 12 + 15 + 7 + 3 = 42$.`] },

  { id: "a5", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1,
    text: R`Với bảng ở Câu 4, số học sinh đọc dưới $6$ quyển sách là:`,
    opts: [R`$12$`, R`$17$`, R`$32$`, R`$15$`],
    hint: R`Cộng tần số hai nhóm $[0;3)$ và $[3;6)$.`,
    sol: [R`Số học sinh đọc dưới $6$ quyển là $5 + 12 = 17$ học sinh.`] },

  { id: "a6", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2, formula: F.n,
    text: R`Với bảng ở Câu 4, nhóm chứa mốt của mẫu số liệu là:`,
    opts: [R`$[3;6)$`, R`$[9;12)$`, R`$[6;9)$`, R`$[0;3)$`],
    hint: R`Chọn nhóm có tần số lớn nhất.`,
    sol: [R`Tần số lớn nhất là $15$ thuộc nhóm $[6;9)$.`] },

  { id: "a7", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 0,
    text: R`<p>Quãng đường di chuyển mỗi ngày (km) của $50$ tài xế giao hàng được thống kê:</p>
      <div class="tbl"><table>
        <tr><th>Quãng đường (km)</th><td>$[20;30)$</td><td>$[30;40)$</td><td>$[40;50)$</td><td>$[50;60)$</td><td>$[60;70)$</td></tr>
        <tr><th>Số tài xế</th><td>6</td><td>10</td><td>18</td><td>12</td><td>4</td></tr>
      </table></div>
      <p>Quãng đường trung bình mỗi ngày của $50$ tài xế là:</p>`,
    opts: [R`$44{,}6\text{ km}$`, R`$45\text{ km}$`, R`$43{,}8\text{ km}$`, R`$46{,}2\text{ km}$`],
    hint: R`Giá trị đại diện là $25;\ 35;\ 45;\ 55;\ 65$.`,
    sol: [R`$\bar{x} = \dfrac{6\cdot 25 + 10\cdot 35 + 18\cdot 45 + 12\cdot 55 + 4\cdot 65}{50} = \dfrac{2230}{50} = 44{,}6$ (km).`] },

  { id: "a8", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 3, formula: F.pct,
    text: R`Với bảng quãng đường ở Câu 7, mốt $M_o$ của mẫu số liệu (làm tròn đến hàng phần trăm) là:`,
    opts: [R`$45{,}00$`, R`$44{,}29$`, R`$46{,}25$`, R`$45{,}71$`],
    hint: R`Nhóm chứa mốt $[40;50)$ có $n_3 = 18,\ n_2 = 10,\ n_4 = 12,\ h = 10$.`,
    sol: [R`$M_o = 40 + \dfrac{18 - 10}{(18 - 10) + (18 - 12)}\cdot 10 = 40 + \dfrac{8}{14}\cdot 10 \approx 45{,}71$.`] },

  { id: "a9", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 1, formula: F.mean,
    text: R`<p>Thống kê tỉ lệ phần trăm tiền chi tiêu cho ăn uống mỗi tuần (nghìn đồng) của sinh viên:</p>
      <div class="tbl"><table>
        <tr><th>Chi tiêu</th><td>$[200;300)$</td><td>$[300;400)$</td><td>$[400;500)$</td><td>$[500;600)$</td></tr>
        <tr><th>Tỉ lệ (%)</th><td>15</td><td>40</td><td>35</td><td>10</td></tr>
      </table></div>
      <p>Mức chi tiêu trung bình mỗi tuần là:</p>`,
    opts: [R`$380$ nghìn đồng`, R`$390$ nghìn đồng`, R`$400$ nghìn đồng`, R`$385$ nghìn đồng`],
    hint: R`Giá trị đại diện là $250;\ 350;\ 450;\ 550$.`,
    sol: [R`$\bar{x} = \dfrac{15\cdot 250 + 40\cdot 350 + 35\cdot 450 + 10\cdot 550}{100} = \dfrac{39000}{100} = 390$ (nghìn đồng).`] },

  { id: "a10", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 2,
    text: R`Trong bảng thống kê ở Câu 9, nhóm chứa mốt là $[300; 400)$ và mốt $M_o$ bằng:`,
    opts: [R`$350$`, R`$375$`, R`$383{,}33$`, R`$366{,}67$`],
    hint: R`Có thể dùng trực tiếp tỉ lệ phần trăm thay cho tần số: $n_2 = 40,\ n_1 = 15,\ n_3 = 35,\ h = 100$.`,
    sol: [R`$M_o = 300 + \dfrac{40 - 15}{(40 - 15) + (40 - 35)}\cdot 100 = 300 + \dfrac{25}{30}\cdot 100 \approx 383{,}33$.`] },

  { id: "a11", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 0,
    text: R`Khi nhóm chứa mốt là nhóm đầu tiên $[a_1; a_2)$ có tần số $n_1$ và nhóm liền sau có tần số $n_2$, ta quy ước $n_0 = 0$. Khi đó công thức tính mốt là:`,
    opts: [
      R`$M_o = a_1 + \dfrac{n_1}{2n_1 - n_2}\cdot(a_2 - a_1)$`,
      R`$M_o = a_1 + \dfrac{n_1 - n_2}{2n_1 - n_2}\cdot(a_2 - a_1)$`,
      R`$M_o = a_1 + \dfrac{n_2}{2n_1 - n_2}\cdot(a_2 - a_1)$`,
      R`$M_o = a_1 + \dfrac{n_1}{n_1 + n_2}\cdot(a_2 - a_1)$`
    ],
    hint: R`Thay $n_{j-1} = 0$ vào công thức mốt tổng quát.`,
    sol: [R`Thay $n_0 = 0$: $M_o = a_1 + \dfrac{n_1 - 0}{(n_1 - 0) + (n_1 - n_2)}\cdot(a_2 - a_1) = a_1 + \dfrac{n_1}{2n_1 - n_2}\cdot(a_2 - a_1)$.`] },

  { id: "a12", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 3,
    text: R`<p>Số điểm ghi được mỗi trận của một đội bóng rổ trong $25$ trận:</p>
      <div class="tbl"><table>
        <tr><th>Số điểm</th><td>$[60;70)$</td><td>$[70;80)$</td><td>$[80;90)$</td><td>$[90;100)$</td></tr>
        <tr><th>Số trận</th><td>10</td><td>7</td><td>5</td><td>3</td></tr>
      </table></div>
      <p>Mốt của mẫu số liệu trên (làm tròn đến hàng phần trăm) là:</p>`,
    opts: [R`$65{,}00$`, R`$67{,}50$`, R`$68{,}33$`, R`$67{,}69$`],
    hint: R`Nhóm đầu tiên $[60;70)$ có tần số lớn nhất $n_1 = 10$, quy ước $n_0 = 0,\ n_2 = 7$.`,
    sol: [R`$M_o = 60 + \dfrac{10 - 0}{(10 - 0) + (10 - 7)}\cdot 10 = 60 + \dfrac{100}{13} \approx 67{,}69$.`] },

  // ---------- PHẦN II
  { id: "b1", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`<p>Thời gian hoàn thành một bài kiểm tra trực tuyến (phút) của $50$ học sinh được ghi lại như sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian (phút)</th><td>$[15;20)$</td><td>$[20;25)$</td><td>$[25;30)$</td><td>$[30;35)$</td><td>$[35;40)$</td></tr>
        <tr><th>Số học sinh</th><td>4</td><td>11</td><td>19</td><td>12</td><td>4</td></tr>
      </table></div>`,
    items: [
      { text: R`Độ dài của mỗi nhóm là $5$ và cỡ mẫu là $50$.`, ans: true },
      { text: R`Giá trị đại diện của nhóm $[25;30)$ là $27{,}5$.`, ans: true },
      { text: R`Thời gian làm bài trung bình của $50$ học sinh là $27{,}6$ phút.`, ans: true },
      { text: R`Mốt của mẫu số liệu là $M_o \approx 28{,}5$ phút.`, ans: false }
    ],
    hint: R`Tính $\bar{x}$ với các giá trị đại diện $17{,}5;\ 22{,}5;\ 27{,}5;\ 32{,}5;\ 37{,}5$, và $M_o = 25 + \dfrac{8}{8+7}\cdot 5$.`,
    sol: [
      R`<b>a) Đúng:</b> Độ dài nhóm $h = 5$; cỡ mẫu $n = 4 + 11 + 19 + 12 + 4 = 50$.`,
      R`<b>b) Đúng:</b> $\dfrac{25 + 30}{2} = 27{,}5$.`,
      R`<b>c) Đúng:</b> $\bar{x} = \dfrac{4\cdot 17{,}5 + 11\cdot 22{,}5 + 19\cdot 27{,}5 + 12\cdot 32{,}5 + 4\cdot 37{,}5}{50} = \dfrac{1380}{50} = 27{,}6$ (phút).`,
      R`<b>d) Sai:</b> $M_o = 25 + \dfrac{19 - 11}{(19 - 11) + (19 - 12)}\cdot 5 = 25 + \dfrac{40}{15} \approx 27{,}67 \ne 28{,}5$ (phút).`
    ] },

  { id: "b2", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`<p>Lượng nước tiêu thụ trong tháng (đơn vị: $\text{m}^3$) của $40$ hộ gia đình ở một khu phố được thống kê:</p>
      <div class="tbl"><table>
        <tr><th>Lượng nước ($\text{m}^3$)</th><td>$[4;8)$</td><td>$[8;12)$</td><td>$[12;16)$</td><td>$[16;20)$</td><td>$[20;24)$</td></tr>
        <tr><th>Số hộ gia đình</th><td>5</td><td>13</td><td>12</td><td>6</td><td>4</td></tr>
      </table></div>`,
    items: [
      { text: R`Nhóm chứa mốt là $[8;12)$.`, ans: true },
      { text: R`Số hộ tiêu thụ từ $12\text{ m}^3$ trở lên chiếm $55\%$ tổng số hộ.`, ans: true },
      { text: R`Mốt của mẫu số liệu là $M_o \approx 11{,}56\text{ m}^3$ (làm tròn đến hàng phần trăm).`, ans: true },
      { text: R`Lượng nước tiêu thụ trung bình là $14{,}2\text{ m}^3$.`, ans: false }
    ],
    hint: R`Kiểm tra số hộ $\ge 12\text{ m}^3$ là $12 + 6 + 4 = 22$ trên tổng $40$ hộ.`,
    sol: [
      R`<b>a) Đúng:</b> Tần số lớn nhất là $13$ thuộc nhóm $[8;12)$.`,
      R`<b>b) Đúng:</b> Có $12 + 6 + 4 = 22$ hộ, tỉ lệ $\dfrac{22}{40} = 55\%$.`,
      R`<b>c) Đúng:</b> $M_o = 8 + \dfrac{13 - 5}{(13 - 5) + (13 - 12)}\cdot 4 = 8 + \dfrac{32}{9} \approx 11{,}56\text{ m}^3$.`,
      R`<b>d) Sai:</b> $\bar{x} = \dfrac{5\cdot 6 + 13\cdot 10 + 12\cdot 14 + 6\cdot 18 + 4\cdot 22}{40} = \dfrac{524}{40} = 13{,}1 \ne 14{,}2\text{ m}^3$.`
    ] },

  // ---------- PHẦN III
  { id: "c1", part: "III", lv: "de", type: "num", pts: 0.5, ans: 27.5, tol: 0.01, show: "27,5", label: "Giá trị đại diện:",
    text: R`Tính giá trị đại diện của nhóm $[24; 31)$ trong một mẫu số liệu ghép nhóm.`,
    hint: R`Tính $\dfrac{24 + 31}{2}$.`,
    sol: [R`Giá trị đại diện là $\dfrac{24 + 31}{2} = 27{,}5$.`] },

  { id: "c2", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 25, label: "$x =$",
    text: R`<p>Cho bảng tần số ghép nhóm có cỡ mẫu $n = 80$:</p>
      <div class="tbl"><table>
        <tr><th>Nhóm</th><td>$[0;10)$</td><td>$[10;20)$</td><td>$[20;30)$</td><td>$[30;40)$</td></tr>
        <tr><th>Tần số</th><td>14</td><td>$x$</td><td>26</td><td>15</td></tr>
      </table></div>
      <p>Tìm $x$.</p>`,
    hint: R`Tổng các tần số bằng cỡ mẫu $n = 80$.`,
    sol: [R`$14 + x + 26 + 15 = 80 \iff x = 80 - 55 = 25$.`] },

  { id: "c3", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 20.25, tol: 0.01, show: "20,25", label: "$\\bar{x} =$",
    text: R`Với bảng số liệu ở Câu 16 (khi đã biết $x = 25$), tính số trung bình $\bar{x}$ của mẫu số liệu.`,
    hint: R`Giá trị đại diện là $5;\ 15;\ 25;\ 35$, cỡ mẫu $n = 80$.`,
    sol: [R`$\bar{x} = \dfrac{14\cdot 5 + 25\cdot 15 + 26\cdot 25 + 15\cdot 35}{80} = \dfrac{1620}{80} = 20{,}25$.`] },

  { id: "c4", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 20.83, tol: 0.02, show: "20,83", label: "$M_o \\approx$",
    text: R`Với bảng số liệu ở Câu 16 (khi $x = 25$), tính mốt $M_o$ của mẫu số liệu (làm tròn đến hàng phần trăm).`,
    hint: R`Nhóm chứa mốt là $[20;30)$ với $n_3 = 26,\ n_2 = 25,\ n_4 = 15,\ h = 10$.`,
    sol: [R`$M_o = 20 + \dfrac{26 - 25}{(26 - 25) + (26 - 15)}\cdot 10 = 20 + \dfrac{10}{12} \approx 20{,}83$.`] },

  // ---------- PHẦN IV
  { id: "d1", part: "IV", lv: "vua", type: "essay", pts: 1,
    text: R`<p>Số lượng cuộc gọi mỗi ngày của $40$ nhân viên chăm sóc khách hàng được thống kê ở bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Số cuộc gọi</th><td>$[20;30)$</td><td>$[30;40)$</td><td>$[40;50)$</td><td>$[50;60)$</td><td>$[60;70)$</td></tr>
        <tr><th>Số nhân viên</th><td>3</td><td>9</td><td>16</td><td>8</td><td>4</td></tr>
      </table></div>
      <p><b>a)</b> Tính số cuộc gọi trung bình mỗi ngày của một nhân viên.</p>
      <p><b>b)</b> Tìm mốt của mẫu số liệu (làm tròn đến hàng phần trăm) và nêu ý nghĩa thực tế.</p>`,
    subPts: [
      { label: "Ý a) Tính số trung bình", pts: 0.5 },
      { label: "Ý b) Tính mốt và giải thích ý nghĩa", pts: 0.5 }
    ],
    hint: R`Giá trị đại diện $25;\ 35;\ 45;\ 55;\ 65$; nhóm chứa mốt $[40;50)$.`,
    sol: [
      R`<b>a)</b> $\bar{x} = \dfrac{3\cdot 25 + 9\cdot 35 + 16\cdot 45 + 8\cdot 55 + 4\cdot 65}{40} = \dfrac{1810}{40} = 45{,}25$ (cuộc gọi).`,
      R`<b>b)</b> Nhóm chứa mốt $[40;50)$ có $n_3 = 16,\ n_2 = 9,\ n_4 = 8,\ h = 10$. $M_o = 40 + \dfrac{16 - 9}{(16 - 9) + (16 - 8)}\cdot 10 = 40 + \dfrac{70}{15} \approx 44{,}67$. Ý nghĩa: mức phổ biến nhất mà các nhân viên thực hiện là khoảng $45$ cuộc gọi mỗi ngày.`
    ] },

  { id: "d2", part: "IV", lv: "vua", type: "essay", pts: 1,
    text: R`<p>Số lỗi chính tả trong một bài luận của $30$ học sinh được thống kê trong bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Số lỗi</th><td>$0 - 2$</td><td>$3 - 5$</td><td>$6 - 8$</td><td>$9 - 11$</td></tr>
        <tr><th>Số học sinh</th><td>8</td><td>12</td><td>7</td><td>3</td></tr>
      </table></div>
      <p><b>a)</b> Hiệu chỉnh các nhóm rời rạc sang dạng nửa khoảng liên tiếp và tính số lỗi trung bình.</p>
      <p><b>b)</b> Tìm mốt của mẫu số liệu và nêu ý nghĩa.</p>`,
    subPts: [
      { label: "Ý a) Hiệu chỉnh nhóm & tính số trung bình", pts: 0.5 },
      { label: "Ý b) Tính mốt và nêu ý nghĩa", pts: 0.5 }
    ],
    hint: R`Hiệu chỉnh thành $[-0{,}5; 2{,}5),\ [2{,}5; 5{,}5),\ [5{,}5; 8{,}5),\ [8{,}5; 11{,}5)$ có độ dài $h = 3$.`,
    sol: [
      R`<b>a)</b> Bảng sau hiệu chỉnh: $[-0{,}5; 2{,}5): 8$, $[2{,}5; 5{,}5): 12$, $[5{,}5; 8{,}5): 7$, $[8{,}5; 11{,}5): 3$. Giá trị đại diện: $1;\ 4;\ 7;\ 10$. $\bar{x} = \dfrac{8\cdot 1 + 12\cdot 4 + 7\cdot 7 + 3\cdot 10}{30} = \dfrac{135}{30} = 4{,}5$ (lỗi).`,
      R`<b>b)</b> Nhóm chứa mốt là $[2{,}5; 5{,}5)$ ($n_2 = 12,\ n_1 = 8,\ n_3 = 7,\ h = 3$). $M_o = 2{,}5 + \dfrac{12 - 8}{(12 - 8) + (12 - 7)}\cdot 3 = 2{,}5 + \dfrac{12}{9} \approx 3{,}83$. Ý nghĩa: số học sinh mắc khoảng $4$ lỗi chính tả là nhiều nhất.`
    ] },

  { id: "d3", part: "IV", lv: "kho", type: "essay", pts: 1, formula: F.all,
    text: R`<p>Cho mẫu số liệu ghép nhóm có bảng tần số như sau, biết số trung bình của mẫu là $\bar{x} = 27$:</p>
      <div class="tbl"><table>
        <tr><th>Nhóm</th><td>$[10;20)$</td><td>$[20;30)$</td><td>$[30;40)$</td><td>$[40;50)$</td></tr>
        <tr><th>Tần số</th><td>6</td><td>$m$</td><td>10</td><td>4</td></tr>
      </table></div>
      <p><b>a)</b> Tìm tần số $m$ còn thiếu.</p>
      <p><b>b)</b> Với $m$ vừa tìm được, tính mốt $M_o$ của mẫu số liệu (làm tròn đến hàng phần trăm).</p>`,
    subPts: [
      { label: "Ý a) Lập phương trình tìm m", pts: 0.5 },
      { label: "Ý b) Tính mốt M₀", pts: 0.5 }
    ],
    hint: R`Giá trị đại diện là $15;\ 25;\ 35;\ 45$; giải phương trình $\dfrac{6\cdot 15 + 25m + 10\cdot 35 + 4\cdot 45}{20 + m} = 27$.`,
    sol: [
      R`<b>a)</b> Cỡ mẫu $n = 20 + m$. Ta có $\bar{x} = \dfrac{90 + 25m + 350 + 180}{20 + m} = \dfrac{620 + 25m}{20 + m} = 27$.`,
      R`Giải phương trình: $620 + 25m = 540 + 27m \iff 2m = 80 \iff m = 40$.`,
      R`<b>b)</b> Với $m = 40$, nhóm chứa mốt là $[20; 30)$ ($n_2 = 40,\ n_1 = 6,\ n_3 = 10,\ h = 10$). $M_o = 20 + \dfrac{40 - 6}{(40 - 6) + (40 - 10)}\cdot 10 = 20 + \dfrac{34}{64}\cdot 10 = 25{,}3125 \approx 25{,}31$.`
    ] }
];

// ---------- LUYỆN TẬP: SINH BẢNG TẦN SỐ NGẪU NHIÊN THEO MÃ
function gen(G, r) {
  const { t, mc, show } = G;
  const Q = [];
  function makeTbl(label, a0, h, freqs) {
    const hdr = freqs.map((_, i) => `<td>$[${a0 + i * h};${a0 + (i + 1) * h})$</td>`).join("");
    const row = freqs.map(f => `<td>${f}</td>`).join("");
    return `<div class="tbl"><table><tr><th>${label}</th>${hdr}</tr><tr><th>Tần số</th>${row}</tr></table></div>`;
  }
  function stats(a0, h, freqs) {
    const n = freqs.reduce((s, x) => s + x, 0);
    const cs = freqs.map((_, i) => a0 + (i + 0.5) * h);
    const mean = freqs.reduce((s, f, i) => s + f * cs[i], 0) / n;
    let jm = 0;
    freqs.forEach((f, i) => { if (f > freqs[jm]) jm = i; });
    const nm = freqs[jm], prev = jm > 0 ? freqs[jm - 1] : 0, next = jm + 1 < freqs.length ? freqs[jm + 1] : 0;
    const mode = a0 + jm * h + ((nm - prev) / ((nm - prev) + (nm - next))) * h;
    return { n, cs, mean, jm, mode };
  }

  // 4 câu MC (x 0,5đ = 2đ)
  { const a = r.int(10, 50), h = r.pick([4, 6, 8, 10]);
    const m = mc(r, R`$${t(a + h / 2)}$`, [R`$${h}$`, R`$${a}$`, R`$${a + h}$`]);
    Q.push(Object.assign({ part: "I", lv: "de", type: "mc", pts: 0.5,
      text: R`Giá trị đại diện của nhóm $[${a}; ${a + h})$ là:`,
      hint: R`Lấy trung bình cộng hai đầu mút.`,
      sol: [R`$\dfrac{${a} + ${a + h}}{2} = ${t(a + h / 2)}$.`] }, m)); }

  { const a = r.int(20, 90), h = r.pick([5, 10, 15, 20]);
    const m = mc(r, R`$${h}$`, [R`$${a}$`, R`$${a + h}$`, R`$${t(a + h / 2)}$`]);
    Q.push(Object.assign({ part: "I", lv: "de", type: "mc", pts: 0.5,
      text: R`Độ dài của nhóm $[${a}; ${a + h})$ là:`,
      hint: R`Lấy đầu mút phải trừ đầu mút trái.`,
      sol: [R`$${a + h} - ${a} = ${h}$.`] }, m)); }

  { const a0 = r.pick([0, 10, 20]), h = r.pick([5, 10]);
    const f = [r.int(3, 8), r.int(10, 15), r.int(18, 25), r.int(8, 14), r.int(2, 6)];
    const st = stats(a0, h, f);
    const m = mc(r, R`$${st.n}$`, [R`$${st.n + 5}$`, R`$${st.n - 4}$`, R`$${f.length}$`]);
    Q.push(Object.assign({ part: "I", lv: "de", type: "mc", pts: 0.5,
      text: R`<p>Cho bảng tần số ghép nhóm:</p>${makeTbl("Nhóm", a0, h, f)}<p>Cỡ mẫu của mẫu số liệu trên là:</p>`,
      hint: R`Cộng tất cả các tần số.`,
      sol: [R`$n = ${f.join(" + ")} = ${st.n}$.`] }, m)); }

  { const a0 = r.pick([10, 20, 30]), h = r.pick([5, 10]);
    const peak = r.pick([1, 2, 3]);
    const f = [4, 7, 9, 6, 3].map((v, i) => i === peak ? v + 12 : v + r.int(0, 3));
    const rightGrp = R`$[${a0 + peak * h}; ${a0 + (peak + 1) * h})$`;
    const wrongs = [0, 1, 2, 3, 4].filter(i => i !== peak).slice(0, 3).map(i => R`$[${a0 + i * h}; ${a0 + (i + 1) * h})$`);
    const m = mc(r, rightGrp, wrongs);
    Q.push(Object.assign({ part: "I", lv: "de", type: "mc", pts: 0.5,
      text: R`<p>Cho mẫu số liệu ghép nhóm:</p>${makeTbl("Giá trị", a0, h, f)}<p>Nhóm chứa mốt của mẫu số liệu là:</p>`,
      hint: R`Chọn nhóm có tần số lớn nhất.`,
      sol: [R`Tần số lớn nhất là $${f[peak]}$ thuộc nhóm ${rightGrp}.`] }, m)); }

  // 2 câu Đúng/Sai (x 2đ = 4đ? Giữ chuẩn 1đ/câu -> 2đ; tăng 4 câu NUM x 1đ = 4đ; tổng = 8đ? Thêm 4 MC nữa = 10đ!)
  for (let rep = 0; rep < 2; rep++) {
    const a0 = r.pick([0, 10, 20]), h = r.pick([4, 6, 10]);
    const f = [r.int(4, 8), r.int(9, 13), r.int(16, 22), r.int(8, 12), r.int(3, 7)];
    const st = stats(a0, h, f);
    const mean2 = Math.round(st.mean * 100) / 100;
    const mode2 = Math.round(st.mode * 100) / 100;
    const wrongMean = Math.round((mean2 + r.pick([1.2, -1.3])) * 100) / 100;
    const wrongMode = Math.round((mode2 + r.pick([0.9, -0.8])) * 100) / 100;
    const aRight = r.next() < 0.5, cRight = r.next() < 0.5;
    Q.push({ part: "II", lv: "vua", type: "tf", pts: 1,
      text: R`<p>Cho mẫu số liệu ghép nhóm sau:</p>${makeTbl("Giá trị", a0, h, f)}<p>Xét tính đúng, sai của các khẳng định:</p>`,
      items: [
        { text: R`Cỡ mẫu là $${aRight ? st.n : st.n + 2}$ và độ dài mỗi nhóm là $${h}$.`, ans: aRight },
        { text: R`Nhóm chứa mốt là $[${a0 + st.jm * h}; ${a0 + (st.jm + 1) * h})$.`, ans: true },
        { text: R`Số trung bình (làm tròn đến hàng phần trăm) là $${t(cRight ? mean2 : wrongMean)}$.`, ans: cRight },
        { text: R`Mốt của mẫu số liệu (làm tròn đến hàng phần trăm) là $${t(mode2)}$.`, ans: true }
      ],
      hint: R`Tính tổng tần số $n$, các giá trị đại diện $c_i$, rồi áp dụng công thức $\bar{x}$ và $M_o$.`,
      sol: [
        R`<b>a) ${aRight ? "Đúng" : "Sai"}:</b> Cỡ mẫu $n = ${st.n}$, độ dài nhóm $h = ${h}$.`,
        R`<b>b) Đúng:</b> Tần số lớn nhất là $${f[st.jm]}$ ở nhóm $[${a0 + st.jm * h}; ${a0 + (st.jm + 1) * h})$.`,
        R`<b>c) ${cRight ? "Đúng" : "Sai"}:</b> $\bar{x} \approx ${t(mean2)}$.`,
        R`<b>d) Đúng:</b> $M_o \approx ${t(mode2)}$.`
      ] });
  }

  // 4 câu Trả lời ngắn (x 1,5đ = 6đ -> tổng 2 + 2 + 6 = 10đ)
  { const a = r.int(10, 60), h = r.pick([6, 8, 10, 12]);
    Q.push({ part: "III", lv: "de", type: "num", pts: 1.5, ans: a + h / 2, label: "Giá trị đại diện:",
      text: R`Tính giá trị đại diện của nhóm $[${a}; ${a + h})$.`,
      hint: R`Lấy trung bình cộng của $${a}$ và $${a + h}$.`,
      sol: [R`$\dfrac{${a} + ${a + h}}{2} = ${t(a + h / 2)}$.`] }); }

  { const a0 = r.pick([10, 20]), h = 10;
    const f = [5, 10, 15, 12, 8];
    const k = r.pick([1, 2]);
    const ff = f.map(x => x * k);
    const st = stats(a0, h, ff);
    Q.push({ part: "III", lv: "vua", type: "num", pts: 1.5, ans: st.mean, tol: 0.02, show: show(st.mean, 2), label: "$\\bar{x} =$",
      text: R`<p>Tính số trung bình $\bar{x}$ của mẫu số liệu ghép nhóm sau:</p>${makeTbl("Giá trị", a0, h, ff)}`,
      hint: R`Giá trị đại diện: $${st.cs.map(t).join(";\\ ")}$, cỡ mẫu $n = ${st.n}$.`,
      sol: [R`$\bar{x} = \dfrac{${ff.map((v, i) => `${v}\\cdot ${t(st.cs[i])}`).join(" + ")}}{${st.n}} = ${t(Math.round(st.mean * 100) / 100)}$.`] }); }

  { const a0 = r.pick([0, 5, 10]), h = r.pick([5, 10]);
    const f = [r.int(3, 7), r.int(8, 12), r.int(16, 24), r.int(7, 13), r.int(2, 6)];
    const st = stats(a0, h, f);
    const m2 = Math.round(st.mode * 100) / 100;
    Q.push({ part: "III", lv: "vua", type: "num", pts: 1.5, ans: st.mode, tol: 0.02, show: show(st.mode, 2), label: "$M_o \\approx$",
      text: R`<p>Tính mốt $M_o$ của mẫu số liệu ghép nhóm sau (làm tròn đến hàng phần trăm):</p>${makeTbl("Giá trị", a0, h, f)}`,
      hint: R`Nhóm chứa mốt $[${a0 + st.jm * h}; ${a0 + (st.jm + 1) * h})$ có $n_m = ${f[st.jm]}$, $h = ${h}$.`,
      sol: [R`$M_o = ${a0 + st.jm * h} + \dfrac{${f[st.jm]} - ${f[st.jm - 1]}}{(${f[st.jm]} - ${f[st.jm - 1]}) + (${f[st.jm]} - ${f[st.jm + 1]})}\cdot ${h} \approx ${t(m2)}$.`] }); }

  { const a0 = r.pick([10, 20, 30]), h = r.pick([4, 6, 8]);
    const f = [r.int(4, 9), r.int(10, 14), r.int(18, 26), r.int(9, 13), r.int(3, 7)];
    const st = stats(a0, h, f);
    Q.push({ part: "III", lv: "de", type: "num", pts: 1.5, ans: st.cs[st.jm], label: "Giá trị đại diện:",
      text: R`<p>Tìm giá trị đại diện của nhóm chứa mốt trong bảng sau:</p>${makeTbl("Giá trị", a0, h, f)}`,
      hint: R`Xác định nhóm có tần số lớn nhất rồi tính trung điểm của nó.`,
      sol: [R`Nhóm chứa mốt là $[${a0 + st.jm * h}; ${a0 + (st.jm + 1) * h})$, có giá trị đại diện là $${t(st.cs[st.jm])}$.`] }); }

  return Q.map((q, i) => Object.assign({ id: "g" + (i + 1) }, q));
}

window.LESSON = {
  parts: PARTS,
  sets: [QS1, QS2],
  gen,
  scoring: "points",
  theory: THEORY,
  summary: SUMMARY
};
})();
