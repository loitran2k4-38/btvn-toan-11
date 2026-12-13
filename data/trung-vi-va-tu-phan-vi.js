// Bài 9. Trung vị và tứ phân vị của mẫu số liệu ghép nhóm
// Bám sát Chủ đề 9 trong Đề cương ôn tập HK1 Toán 11 (SGK thống nhất)
(function () {
const R = String.raw;
const { def, formula, note, ex, quiz } = window.T;

// Công thức gợi ý cho từng câu bài tập (chỉ hiện khi học sinh bấm nút "Công thức")
const F = {
  cf:   R`Tần số tích lũy nhóm $i$: $cf_i = n_1 + n_2 + \dots + n_i$. Tần số tích lũy nhóm cuối bằng cỡ mẫu $n$.`,
  cond: R`Nhóm chứa trung vị là nhóm đầu tiên có tần số tích lũy $\ge \dfrac{n}{2}$, tức $C < \dfrac{n}{2} \le C + n_m$.`,
  me:   R`Trung vị $M_e = Q_2 = a_m + \dfrac{\frac{n}{2} - C}{n_m}\cdot(a_{m+1} - a_m)$ (với $C < \dfrac{n}{2} \le C + n_m$).`,
  q1:   R`Tứ phân vị thứ nhất: $Q_1 = a_p + \dfrac{\frac{n}{4} - C_1}{n_p}\cdot(a_{p+1} - a_p)$ (với $C_1 < \dfrac{n}{4} \le C_1 + n_p$).`,
  q3:   R`Tứ phân vị thứ ba: $Q_3 = a_q + \dfrac{\frac{3n}{4} - C_3}{n_q}\cdot(a_{q+1} - a_q)$ (với $C_3 < \dfrac{3n}{4} \le C_3 + n_q$).`,
  mean: R`Số trung bình: $\bar{x} = \dfrac{\sum n_i c_i}{n}$; Mốt: $M_o = a_j + \dfrac{n_j - n_{j-1}}{(n_j - n_{j-1}) + (n_j - n_{j+1})}\cdot h$.`,
  all:  R`$Q_1$: mốc $\dfrac{n}{4}$; $Q_2 = M_e$: mốc $\dfrac{n}{2}$; $Q_3$: mốc $\dfrac{3n}{4}$. Công thức chung: $a_m + \dfrac{\text{mốc} - C}{n_m}\cdot h$.`
};

// ---------- LÝ THUYẾT
const THEORY = [
  {
    id: "tan-so-tich-luy",
    title: "Tần số tích lũy và Trung vị của mẫu số liệu ghép nhóm",
    html: def("Định nghĩa & Công thức", R`<p><b>Tần số tích lũy</b> của nhóm thứ $i$ là tổng tần số của nhóm đó và tất cả các nhóm đứng trước nó: $cf_i = n_1 + n_2 + \dots + n_i$. Tần số tích lũy của nhóm cuối cùng đúng bằng cỡ mẫu $n$.</p>
        <p>Gọi $[a_m; a_{m+1})$ là <b>nhóm chứa trung vị</b> — nhóm đầu tiên có tần số tích lũy $\ge \dfrac{n}{2}$ (tức $C < \dfrac{n}{2} \le C + n_m$, với $C = n_1 + \dots + n_{m-1}$ là tổng tần số các nhóm đứng trước và $n_m$ là tần số của nhóm đó). Khi đó:</p>`)
      + formula(R`M_e = a_m + \frac{\dfrac{n}{2} - C}{n_m}\cdot(a_{m+1} - a_m)`)
      + note(R`<b>Ý nghĩa:</b> trung vị chia mẫu số liệu thành hai phần bằng nhau ($50\%$ nhỏ hơn $M_e$, $50\%$ lớn hơn $M_e$). Khác với số trung bình, trung vị <b>không bị ảnh hưởng</b> bởi các giá trị bất thường (quá lớn hoặc quá nhỏ).`)
      + ex(R`<b>Ví dụ 1.</b> Cho mẫu số liệu có cỡ mẫu $n = 60$, nhóm chứa trung vị là $[8; 10)$ có tần số $n_m = 12$ và tổng tần số các nhóm đứng trước là $C = 24$. Tính trung vị $M_e$.`,
           R`<p>Ta có $\dfrac{n}{2} = 30$ và độ dài nhóm $h = 10 - 8 = 2$.</p>
             <p>$M_e = 8 + \dfrac{30 - 24}{12}\cdot 2 = 8 + 1 = 9$.</p>`)
      + quiz([
          { q: R`Tần số tích lũy của nhóm cuối cùng trong bảng tần số ghép nhóm luôn bằng:`,
            opts: [R`Độ dài nhóm $h$`, R`Cỡ mẫu $n$`, R`Số nhóm $k$`, R`$\dfrac{n}{2}$`], correct: 1,
            explain: R`Tần số tích lũy nhóm cuối là tổng tất cả các tần số, tức bằng cỡ mẫu $n$.` },
          { q: R`Nhóm chứa trung vị $[a_m; a_{m+1})$ thỏa mãn điều kiện nào giữa $C$ (tổng tần số đứng trước) và $n_m$ (tần số nhóm đó)?`,
            opts: [R`$C \ge \dfrac{n}{2}$`, R`$C + n_m < \dfrac{n}{2}$`, R`$C < \dfrac{n}{2} \le C + n_m$`, R`$n_m = \dfrac{n}{2}$`], correct: 2,
            explain: R`Vì là nhóm đầu tiên có tần số tích lũy $\ge \dfrac{n}{2}$ nên $C < \dfrac{n}{2} \le C + n_m$.` },
          { q: R`Khi mẫu số liệu có một vài giá trị bất thường (quá lớn hoặc quá nhỏ), đại lượng nào ít bị ảnh hưởng và đại diện tốt hơn?`,
            opts: [R`Số trung bình $\bar{x}$`, R`Trung vị $M_e$`, R`Giá trị lớn nhất`, R`Cỡ mẫu $n$`], correct: 1,
            explain: R`Trung vị $M_e$ không bị kéo lệch bởi giá trị ngoại lai.` }
        ], "Luyện nhớ mục 1 · Tần số tích lũy & Trung vị")
  },
  {
    id: "tu-phan-vi",
    title: "Tứ phân vị $Q_1, Q_2, Q_3$ của mẫu số liệu ghép nhóm",
    html: def("Công thức", R`<p>Ba tứ phân vị chia mẫu số liệu đã sắp xếp thành bốn phần đều nhau (mỗi phần chiếm khoảng $25\%$ số liệu):</p>
        <ul>
          <li><b>Tứ phân vị thứ hai $Q_2$:</b> chính là trung vị, $Q_2 = M_e$.</li>
          <li><b>Tứ phân vị thứ nhất $Q_1$:</b> xác định nhóm đầu tiên $[a_p; a_{p+1})$ có tần số tích lũy $\ge \dfrac{n}{4}$, đặt $C_1 = n_1 + \dots + n_{p-1}$:</li>
        </ul>`)
      + formula(R`Q_1 = a_p + \frac{\dfrac{n}{4} - C_1}{n_p}\cdot(a_{p+1} - a_p)`)
      + R`<ul>
          <li><b>Tứ phân vị thứ ba $Q_3$:</b> xác định nhóm đầu tiên $[a_q; a_{q+1})$ có tần số tích lũy $\ge \dfrac{3n}{4}$, đặt $C_3 = n_1 + \dots + n_{q-1}$:</li>
        </ul>`
      + formula(R`Q_3 = a_q + \frac{\dfrac{3n}{4} - C_3}{n_q}\cdot(a_{q+1} - a_q)`)
      + def("Ý nghĩa thực tiễn rất hay hỏi trong đề thi", R`<div class="tbl"><table>
          <thead><tr><th>Đại lượng</th><th>Tỉ lệ phía dưới</th><th>Tỉ lệ phía trên</th><th>Bài toán ứng dụng điển hình</th></tr></thead>
          <tbody>
            <tr><th>$Q_1$</th><td>$\approx 25\%$</td><td>$\approx 75\%$</td><td>Tìm ngưỡng của <b>25% thấp nhất / nhanh nhất</b></td></tr>
            <tr><th>$Q_2 = M_e$</th><td>$\approx 50\%$</td><td>$\approx 50\%$</td><td>Đại diện xu thế trung tâm khi có giá trị bất thường</td></tr>
            <tr><th>$Q_3$</th><td>$\approx 75\%$</td><td>$\approx 25\%$</td><td>Tìm ngưỡng của <b>25% cao cấp nhất / điểm cao nhất</b></td></tr>
          </tbody></table></div>`)
      + ex(R`<b>Ví dụ 2.</b> Lương tháng (triệu đồng) của $60$ công nhân: $[6;8): 8$, $[8;10): 18$, $[10;12): 20$, $[12;14): 10$, $[14;16): 4$. Tìm $M_e$ và $Q_3$.`,
           R`<p>Tần số tích lũy lần lượt là $8;\ 26;\ 46;\ 56;\ 60$.</p>
             <p>$\dfrac{n}{2} = 30 \in (26; 46] \Rightarrow$ nhóm $[10;12)$: $M_e = 10 + \dfrac{30 - 26}{20}\cdot 2 = 10{,}4$ (triệu đồng).</p>
             <p>$\dfrac{3n}{4} = 45 \in (26; 46] \Rightarrow$ nhóm $[10;12)$: $Q_3 = 10 + \dfrac{45 - 26}{20}\cdot 2 = 11{,}9$ (triệu đồng).</p>`)
      + quiz([
          { q: R`Các mốc dùng để tìm nhóm chứa $Q_1,\ Q_2,\ Q_3$ lần lượt là:`,
            opts: [R`$\dfrac{n}{3},\ \dfrac{n}{2},\ \dfrac{2n}{3}$`, R`$\dfrac{n}{4},\ \dfrac{n}{2},\ \dfrac{3n}{4}$`, R`$\dfrac{n}{2},\ \dfrac{n}{4},\ \dfrac{3n}{4}$`, R`$\dfrac{n}{4},\ \dfrac{3n}{4},\ n$`], correct: 1,
            explain: R`$Q_1$ ứng với $25\% = \dfrac{n}{4}$, $Q_2 = M_e$ ứng với $50\% = \dfrac{n}{2}$, $Q_3$ ứng với $75\% = \dfrac{3n}{4}$.` },
          { q: R`Muốn tìm ngưỡng giá trị cho <b>$25\%$ khách hàng cao cấp nhất</b> (hoặc $25\%$ điểm cao nhất), ta cần tính đại lượng nào?`,
            opts: [R`$Q_1$`, R`$Q_2$`, R`$Q_3$`, R`$M_o$`], correct: 2,
            explain: R`Có khoảng $75\%$ số liệu nhỏ hơn $Q_3$ và $25\%$ lớn hơn $Q_3$, nên ngưỡng $25\%$ cao nhất là $Q_3$.` },
          { q: R`Muốn chọn <b>$25\%$ vận động viên chạy nhanh nhất</b> (thời gian chạy ít nhất), ta dùng ngưỡng nào?`,
            opts: [R`$Q_1$`, R`$Q_2$`, R`$Q_3$`, R`$\bar{x}$`], correct: 0,
            explain: R`Thời gian chạy ít nhất nằm ở nhóm $25\%$ nhỏ nhất, tức ngưỡng $Q_1$.` }
        ], "Luyện nhớ mục 2 · Tứ phân vị")
  }
];

const SUMMARY = R`<ul>
  <li>Luôn viết thêm hàng <b>tần số tích lũy</b> $cf_1, cf_2, \dots, cf_k = n$ trước khi tìm $Q_1, Q_2, Q_3$.</li>
  <li>So sánh mốc $\dfrac{n}{4}$ (cho $Q_1$), $\dfrac{n}{2}$ (cho $Q_2 = M_e$), $\dfrac{3n}{4}$ (cho $Q_3$) với hàng tần số tích lũy để chọn đúng nhóm có $C < \text{mốc} \le C + n_m$.</li>
  <li>Công thức chung: $\text{giá trị} = a_m + \dfrac{\text{mốc} - C}{n_m}\cdot h$. Kết quả phải luôn thuộc $[a_m; a_{m+1})$.</li>
  <li>Phân biệt ứng dụng: <b>25% cao nhất $\to$ tìm $Q_3$</b>; <b>25% thấp nhất / thời gian ít nhất $\to$ tìm $Q_1$</b>.</li>
</ul>`;

const PARTS = [
  { id: "I",   title: "Trắc nghiệm nhiều phương án lựa chọn (3,0 điểm)", formula: F.all,
    recap: R`<b>12 câu × 0,25đ.</b> Luyện xác định tần số tích lũy, nhóm chứa và giá trị của $M_e, Q_1, Q_2, Q_3$.` },
  { id: "II",  title: "Trắc nghiệm Đúng/Sai (2,0 điểm)", formula: F.all,
    recap: R`<b>2 câu × 1,0đ.</b> Kết hợp kiểm tra cỡ mẫu, trung bình, mốt, trung vị và tứ phân vị trên cùng một bảng.` },
  { id: "III", title: "Trắc nghiệm Trả lời ngắn (2,0 điểm)", formula: F.all,
    recap: R`<b>4 câu × 0,5đ.</b> Điền kết quả số nguyên, số thập phân hoặc phân số.` },
  { id: "IV",  title: "Tự luận (3,0 điểm)", formula: F.all + " " + F.mean,
    recap: R`<b>3 câu × 1,0đ.</b> Giải chi tiết ra vở, sau đó bấm mở lời giải để đối chiếu và tự chấm từng ý.` }
];

// ============================================================================
// ĐỀ 1 — BÁM SÁT TOÀN BỘ CHỦ ĐỀ 9 TRONG ĐỀ CƯƠNG HK1 (SGK THỐNG NHẤT)
// ============================================================================
const QS1 = [
  // ---------- PHẦN I
  { id: "a1", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 3, oneCol: true,
    text: R`Đối với mẫu số liệu ghép nhóm, tứ phân vị thứ hai $Q_2$ bằng:`,
    opts: [R`số trung bình.`, R`mốt.`, R`tứ phân vị thứ nhất cộng tứ phân vị thứ ba.`, R`trung vị.`],
    hint: R`$Q_2$ chia mẫu số liệu thành hai phần bằng nhau ($50\%$).`,
    sol: [R`Tứ phân vị thứ hai $Q_2$ chính là trung vị $M_e$ của mẫu số liệu.`] },

  { id: "a2", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1,
    text: R`Đối với mẫu số liệu ghép nhóm, tứ phân vị thứ nhất $Q_1$ có ý nghĩa là:`,
    opts: [R`khoảng $25\%$ số liệu lớn hơn $Q_1$.`, R`khoảng $25\%$ số liệu nhỏ hơn $Q_1$.`, R`khoảng $50\%$ số liệu nhỏ hơn $Q_1$.`, R`khoảng $75\%$ số liệu nhỏ hơn $Q_1$.`],
    hint: R`$Q_1$ ứng với mốc $\dfrac{1}{4} = 25\%$ tính từ đầu nhỏ nhất của mẫu.`,
    sol: [R`$Q_1$ là giá trị mà khoảng $25\%$ số liệu của mẫu nhỏ hơn nó (và khoảng $75\%$ lớn hơn nó).`] },

  { id: "a3", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1, formula: F.cond,
    text: R`Cho mẫu số liệu ghép nhóm có cỡ mẫu $n$; $C$ là tổng tần số của các nhóm đứng trước nhóm chứa trung vị, $n_m$ là tần số của nhóm chứa trung vị. Khẳng định nào sau đây đúng?`,
    opts: [R`$C \ge \dfrac{n}{2}$`, R`$C < \dfrac{n}{2} \le C + n_m$`, R`$C + n_m < \dfrac{n}{2}$`, R`$n_m \ge \dfrac{n}{2}$`],
    hint: R`Nhóm chứa trung vị là nhóm <i>đầu tiên</i> có tần số tích lũy $\ge \dfrac{n}{2}$.`,
    sol: [R`Vì là nhóm đầu tiên có tần số tích lũy $\ge \dfrac{n}{2}$ nên tích lũy trước nó $C < \dfrac{n}{2}$ và tích lũy đến nó $C + n_m \ge \dfrac{n}{2}$.`] },

  { id: "a4", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 3, formula: F.me,
    text: R`<p>Người ta thống kê chiều cao của $40$ học sinh lớp 12A thu được bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Chiều cao (cm)</th><td>$[150;155)$</td><td>$[155;160)$</td><td>$[160;165)$</td><td>$[165;170)$</td><td>$[170;175)$</td><td>$[175;180)$</td></tr>
        <tr><th>Số học sinh</th><td>5</td><td>6</td><td>10</td><td>8</td><td>6</td><td>5</td></tr>
      </table></div>
      <p>Tứ phân vị thứ hai $Q_2$ của mẫu số liệu trên là:</p>`,
    opts: [R`$165$`, R`$162{,}5$`, R`$164$`, R`$164{,}5$`],
    hint: R`$\dfrac{n}{2} = 20$; tần số tích lũy $5;\ 11;\ 21 \ge 20 \Rightarrow$ nhóm $[160;165)$.`,
    sol: [R`Nhóm chứa $Q_2$ là $[160;165)$ với $C = 5 + 6 = 11,\ n_m = 10,\ h = 5$.`,
          R`$Q_2 = 160 + \dfrac{20 - 11}{10}\cdot 5 = 160 + 4{,}5 = 164{,}5$.`] },

  { id: "a5", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1,
    text: R`<p>Cho mẫu số liệu ghép nhóm về tuổi thọ (đơn vị: năm) của một loại bóng đèn mới như sau:</p>
      <div class="tbl"><table>
        <tr><th>Tuổi thọ</th><td>$[2;3{,}5)$</td><td>$[3{,}5;5)$</td><td>$[5;6{,}5)$</td><td>$[6{,}5;8)$</td></tr>
        <tr><th>Số bóng đèn</th><td>8</td><td>22</td><td>35</td><td>15</td></tr>
      </table></div>
      <p>Nhóm chứa trung vị của mẫu số liệu trên là:</p>`,
    opts: [R`$[3{,}5; 5)$`, R`$[5; 6{,}5)$`, R`$[6{,}5; 8)$`, R`$[2; 3{,}5)$`],
    hint: R`Cỡ mẫu $n = 80 \Rightarrow \dfrac{n}{2} = 40$. Tính tần số tích lũy.`,
    sol: [R`$n = 8 + 22 + 35 + 15 = 80$, tần số tích lũy: $8;\ 30;\ 65;\ 80$. Vì $30 < 40 \le 65$ nên nhóm chứa trung vị là $[5; 6{,}5)$.`] },

  { id: "a6", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 1, formula: F.me,
    text: R`<p>Khảo sát thời gian tập thể dục của một số học sinh khối 11 thu được mẫu số liệu ghép nhóm sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian (phút)</th><td>$[0;20)$</td><td>$[20;40)$</td><td>$[40;60)$</td><td>$[60;80)$</td><td>$[80;100)$</td></tr>
        <tr><th>Số học sinh</th><td>5</td><td>9</td><td>13</td><td>10</td><td>6</td></tr>
      </table></div>
      <p>Trung vị mẫu số liệu trên gần số nào nhất?</p>`,
    opts: [R`$41{,}23$`, R`$51{,}54$`, R`$40{,}55$`, R`$50{,}44$`],
    hint: R`$n = 43 \Rightarrow \dfrac{n}{2} = 21{,}5$; tích lũy $5;\ 14;\ 27 \Rightarrow$ nhóm $[40;60)$.`,
    sol: [R`$n = 43 \Rightarrow \dfrac{n}{2} = 21{,}5$, nhóm chứa trung vị là $[40;60)$ với $C = 14,\ n_m = 13,\ h = 20$.`,
          R`$M_e = 40 + \dfrac{21{,}5 - 14}{13}\cdot 20 \approx 51{,}54$.`] },

  { id: "a7", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1, formula: F.me,
    text: R`Một mẫu số liệu ghép nhóm có cỡ mẫu $n = 60$, nhóm chứa trung vị là $[8; 10)$ có tần số $12$ và tổng tần số của các nhóm đứng trước nhóm này là $24$. Trung vị của mẫu số liệu là:`,
    opts: [R`$8{,}5$`, R`$9$`, R`$9{,}5$`, R`$10$`],
    hint: R`Thay trực tiếp vào công thức $M_e = a_m + \dfrac{\frac{n}{2} - C}{n_m}\cdot h$.`,
    sol: [R`$M_e = 8 + \dfrac{30 - 24}{12}\cdot(10 - 8) = 8 + 1 = 9$.`] },

  { id: "a8", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 3, formula: F.q3,
    text: R`<p>Tuổi của $40$ khách hàng đến một cửa hàng trong một buổi sáng được thống kê như sau:</p>
      <div class="tbl"><table>
        <tr><th>Tuổi</th><td>$[20;30)$</td><td>$[30;40)$</td><td>$[40;50)$</td><td>$[50;60)$</td><td>$[60;70)$</td></tr>
        <tr><th>Số khách</th><td>7</td><td>15</td><td>12</td><td>4</td><td>2</td></tr>
      </table></div>
      <p>Tứ phân vị thứ ba $Q_3$ của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm) là:</p>`,
    opts: [R`$38{,}67$`, R`$32$`, R`$45$`, R`$46{,}67$`],
    hint: R`$\dfrac{3n}{4} = 30$; tích lũy $7;\ 22;\ 34 \Rightarrow$ nhóm $[40;50)$.`,
    sol: [R`Tần số tích lũy: $7;\ 22;\ 34;\ 38;\ 40$. Với $\dfrac{3n}{4} = 30$, nhóm chứa $Q_3$ là $[40;50)$ ($C = 22,\ n_m = 12,\ h = 10$).`,
          R`$Q_3 = 40 + \dfrac{30 - 22}{12}\cdot 10 = 40 + \dfrac{20}{3} \approx 46{,}67$.`] },

  { id: "a9", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0, formula: F.q1,
    text: R`<p>Đo chiều dài của $60$ lá dương xỉ trưởng thành, ta thu được kết quả sau:</p>
      <div class="tbl"><table>
        <tr><th>Chiều dài (cm)</th><td>$[10;20)$</td><td>$[20;30)$</td><td>$[30;40)$</td><td>$[40;50]$</td></tr>
        <tr><th>Số lá</th><td>8</td><td>18</td><td>24</td><td>10</td></tr>
      </table></div>
      <p>Tứ phân vị thứ nhất $Q_1$ của mẫu số liệu ghép nhóm thuộc khoảng nào sau đây?</p>`,
    opts: [R`$[20; 30)$`, R`$[10; 20)$`, R`$[40; 50]$`, R`$[30; 40)$`],
    hint: R`$\dfrac{n}{4} = 15$. So sánh với tần số tích lũy $8;\ 26;\ \dots$`,
    sol: [R`$\dfrac{n}{4} = 15$; tích lũy $8 < 15 \le 26$ nên $Q_1 \in [20; 30)$.`] },

  { id: "a10", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1, formula: F.q1,
    text: R`<p>Khi thống kê điểm môn Toán của $30$ học sinh lớp 11, ta thu được mẫu số liệu ghép nhóm sau:</p>
      <div class="tbl"><table>
        <tr><th>Điểm</th><td>$[0;2)$</td><td>$[2;4)$</td><td>$[4;6)$</td><td>$[6;8)$</td><td>$[8;10)$</td></tr>
        <tr><th>Số học sinh</th><td>2</td><td>4</td><td>4</td><td>13</td><td>7</td></tr>
      </table></div>
      <p>Nhóm chứa tứ phân vị thứ nhất là:</p>`,
    opts: [R`$[2; 4)$`, R`$[4; 6)$`, R`$[6; 8)$`, R`$[8; 10)$`],
    hint: R`$\dfrac{n}{4} = 7{,}5$. Tính tích lũy $2;\ 6;\ 10$.`,
    sol: [R`Tần số tích lũy: $2;\ 6;\ 10;\ 23;\ 30$. Nhóm đầu tiên có tích lũy $\ge 7{,}5$ là $[4; 6)$.`] },

  { id: "a11", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 3, formula: F.q3,
    text: R`Một mẫu số liệu ghép nhóm có cỡ mẫu $n = 80$, nhóm chứa tứ phân vị thứ ba là $[45; 50)$ có tần số $16$ và tổng tần số của các nhóm đứng trước nhóm này là $52$. Tứ phân vị thứ ba $Q_3$ là:`,
    opts: [R`$46{,}5$`, R`$48$`, R`$50$`, R`$47{,}5$`],
    hint: R`$\dfrac{3n}{4} = 60$, độ dài nhóm $h = 5$.`,
    sol: [R`$Q_3 = 45 + \dfrac{60 - 52}{16}\cdot 5 = 45 + 2{,}5 = 47{,}5$.`] },

  { id: "a12", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 1, formula: F.q1,
    text: R`<p>Cho bảng số liệu khảo sát về tuổi thọ (đơn vị: nghìn giờ) của một loại bóng đèn:</p>
      <div class="tbl"><table>
        <tr><th>Tuổi thọ</th><td>$[3;5)$</td><td>$[5;7)$</td><td>$[7;9)$</td><td>$[9;11)$</td><td>$[11;13)$</td></tr>
        <tr><th>Số bóng đèn</th><td>11</td><td>20</td><td>29</td><td>40</td><td>30</td></tr>
      </table></div>
      <p>Giá trị của tứ phân vị thứ nhất là:</p>`,
    opts: [R`$Q_1 = \dfrac{87}{8}$`, R`$Q_1 = \dfrac{206}{29}$`, R`$Q_1 = \dfrac{37}{4}$`, R`$Q_1 = \dfrac{87}{52}$`],
    hint: R`$n = 130 \Rightarrow \dfrac{n}{4} = 32{,}5$; tích lũy $11;\ 31;\ 60 \Rightarrow$ nhóm $[7; 9)$.`,
    sol: [R`$n = 11 + 20 + 29 + 40 + 30 = 130$, $\dfrac{n}{4} = 32{,}5$. Nhóm chứa $Q_1$ là $[7; 9)$ ($C = 31,\ n_m = 29,\ h = 2$).`,
          R`$Q_1 = 7 + \dfrac{32{,}5 - 31}{29}\cdot 2 = 7 + \dfrac{3}{29} = \dfrac{206}{29}$.`] },

  // ---------- PHẦN II
  { id: "b1", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`<p>Lương tháng (đơn vị: triệu đồng) của $60$ công nhân một xưởng may được thống kê như sau:</p>
      <div class="tbl"><table>
        <tr><th>Lương</th><td>$[6;8)$</td><td>$[8;10)$</td><td>$[10;12)$</td><td>$[12;14)$</td><td>$[14;16)$</td></tr>
        <tr><th>Số công nhân</th><td>8</td><td>18</td><td>20</td><td>10</td><td>4</td></tr>
      </table></div>`,
    items: [
      { text: R`Tần số tích lũy của nhóm $[8; 10)$ là $26$.`, ans: true },
      { text: R`Nhóm chứa trung vị là $[8; 10)$.`, ans: false },
      { text: R`Trung vị của mẫu số liệu là $10{,}4$ triệu đồng.`, ans: true },
      { text: R`Tứ phân vị thứ ba của mẫu số liệu là $11{,}9$ triệu đồng.`, ans: true }
    ],
    hint: R`Tần số tích lũy là $8;\ 26;\ 46;\ 56;\ 60$. So sánh với $\dfrac{n}{2} = 30$ và $\dfrac{3n}{4} = 45$.`,
    sol: [
      R`<b>a) Đúng:</b> Tích lũy của $[8; 10)$ là $8 + 18 = 26$.`,
      R`<b>b) Sai:</b> $\dfrac{n}{2} = 30 \in (26; 46]$ nên nhóm chứa trung vị là $[10; 12)$.`,
      R`<b>c) Đúng:</b> $M_e = 10 + \dfrac{30 - 26}{20}\cdot 2 = 10{,}4$ (triệu đồng).`,
      R`<b>d) Đúng:</b> $\dfrac{3n}{4} = 45 \in (26; 46] \Rightarrow Q_3 = 10 + \dfrac{45 - 26}{20}\cdot 2 = 11{,}9$ (triệu đồng).`
    ] },

  { id: "b2", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`<p>Số năm giảng dạy của một số giáo viên trường THPT A được ghi lại ở bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Số năm giảng dạy</th><td>$[0;5)$</td><td>$[5;10)$</td><td>$[10;15)$</td><td>$[15;20)$</td><td>$[20;25)$</td></tr>
        <tr><th>Số giáo viên</th><td>5</td><td>25</td><td>33</td><td>29</td><td>8</td></tr>
      </table></div>`,
    items: [
      { text: R`Mẫu số liệu ở bảng trên có $100$ số liệu.`, ans: true },
      { text: R`Số trung bình của mẫu ghép nhóm là $14$.`, ans: false },
      { text: R`Nhóm chứa mốt của mẫu số liệu trên là nhóm $[5; 10)$.`, ans: false },
      { text: R`Trung vị $Q_2$ của mẫu số liệu ghép nhóm là $\dfrac{430}{33}$.`, ans: true }
    ],
    hint: R`Giá trị đại diện là $2{,}5;\ 7{,}5;\ 12{,}5;\ 17{,}5;\ 22{,}5$. Tích lũy: $5;\ 30;\ 63;\ 92;\ 100$.`,
    sol: [
      R`<b>a) Đúng:</b> $n = 5 + 25 + 33 + 29 + 8 = 100$.`,
      R`<b>b) Sai:</b> $\bar{x} = \dfrac{5\cdot 2{,}5 + 25\cdot 7{,}5 + 33\cdot 12{,}5 + 29\cdot 17{,}5 + 8\cdot 22{,}5}{100} = \dfrac{1300}{100} = 13 \ne 14$.`,
      R`<b>c) Sai:</b> Tần số lớn nhất là $33$ thuộc nhóm $[10; 15)$, không phải $[5; 10)$.`,
      R`<b>d) Đúng:</b> $\dfrac{n}{2} = 50 \in (30; 63] \Rightarrow Q_2 = 10 + \dfrac{50 - 30}{33}\cdot 5 = 10 + \dfrac{100}{33} = \dfrac{430}{33}$.`
    ] },

  // ---------- PHẦN III
  { id: "c1", part: "III", lv: "de", type: "num", pts: 0.5, ans: 15, formula: F.q1, label: "Mốc tích lũy:",
    text: R`Một mẫu số liệu ghép nhóm có cỡ mẫu $n = 60$. Nhóm chứa tứ phân vị thứ nhất $Q_1$ là nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng số nào?`,
    hint: R`Tính $\dfrac{n}{4}$.`,
    sol: [R`Mốc tần số tích lũy của $Q_1$ là $\dfrac{n}{4} = \dfrac{60}{4} = 15$.`] },

  { id: "c2", part: "III", lv: "de", type: "num", pts: 0.5, ans: 45, formula: F.cf, label: "Cỡ mẫu $n =$",
    text: R`Một mẫu số liệu ghép nhóm có tần số tích lũy của nhóm cuối cùng bằng $45$. Tính cỡ mẫu của mẫu số liệu đó.`,
    hint: R`Tần số tích lũy nhóm cuối chính là tổng tất cả các tần số.`,
    sol: [R`Tần số tích lũy của nhóm cuối cùng bằng cỡ mẫu $n = 45$.`] },

  { id: "c3", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 26, formula: F.me, label: "$M_e =$",
    text: R`Một mẫu số liệu ghép nhóm có cỡ mẫu $n = 40$, nhóm chứa trung vị là $[20; 30)$ có tần số $10$ và tổng tần số của các nhóm đứng trước nhóm này là $14$. Tính trung vị của mẫu số liệu.`,
    hint: R`Áp dụng $M_e = 20 + \dfrac{20 - 14}{10}\cdot(30 - 20)$.`,
    sol: [R`$M_e = 20 + \dfrac{20 - 14}{10}\cdot 10 = 26$.`] },

  { id: "c4", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 42.5, tol: 0.01, show: "42,5", formula: F.q1, label: "$Q_1 =$",
    text: R`Một mẫu số liệu ghép nhóm có cỡ mẫu $n = 100$. Nhóm chứa tứ phân vị thứ nhất là $[40; 45)$ có tần số $14$, tổng tần số của các nhóm đứng trước nhóm này là $18$. Tính $Q_1$.`,
    hint: R`$\dfrac{n}{4} = 25$, độ dài nhóm $h = 5$.`,
    sol: [R`$Q_1 = 40 + \dfrac{25 - 18}{14}\cdot 5 = 40 + 2{,}5 = 42{,}5$.`] },

  // ---------- PHẦN IV
  { id: "d1", part: "IV", lv: "vua", type: "essay", pts: 1,
    text: R`<p>Tuổi thọ (năm) của $50$ bình ắc quy ô tô được cho như sau:</p>
      <div class="tbl"><table>
        <tr><th>Tuổi thọ (năm)</th><td>$[2;2{,}5)$</td><td>$[2{,}5;3)$</td><td>$[3;3{,}5)$</td><td>$[3{,}5;4)$</td><td>$[4;4{,}5)$</td><td>$[4{,}5;5)$</td></tr>
        <tr><th>Tần số</th><td>4</td><td>9</td><td>14</td><td>11</td><td>7</td><td>5</td></tr>
      </table></div>
      <p><b>a)</b> Tính tuổi thọ trung bình của $50$ bình ắc quy ô tô này.</p>
      <p><b>b)</b> Xác định mốt và giải thích ý nghĩa.</p>`,
    subPts: [
      { label: "Ý a) Tính tuổi thọ trung bình", pts: 0.5 },
      { label: "Ý b) Tính mốt và giải thích ý nghĩa", pts: 0.5 }
    ],
    hint: R`Giá trị đại diện là $2{,}25;\ 2{,}75;\ 3{,}25;\ 3{,}75;\ 4{,}25;\ 4{,}75$; nhóm chứa mốt $[3; 3{,}5)$.`,
    sol: [
      R`<b>a)</b> $\bar{x} = \dfrac{2{,}25\cdot 4 + 2{,}75\cdot 9 + 3{,}25\cdot 14 + 3{,}75\cdot 11 + 4{,}25\cdot 7 + 4{,}75\cdot 5}{50} = \dfrac{174}{50} = 3{,}48$ (năm).`,
      R`<b>b)</b> Nhóm chứa mốt là $[3; 3{,}5)$ ($n_3 = 14,\ n_2 = 9,\ n_4 = 11,\ h = 0{,}5$). $M_o = 3 + \dfrac{14 - 9}{(14 - 9) + (14 - 11)}\cdot 0{,}5 = 3{,}3125$. Ý nghĩa: tuổi thọ phổ biến nhất của loại bình ắc quy này là khoảng $3{,}31$ năm.`
    ] },

  { id: "d2", part: "IV", lv: "vua", type: "essay", pts: 1,
    text: R`<p>Số tiền thanh toán hóa đơn tiền nước một tháng (đơn vị: nghìn đồng) của các hộ gia đình trong một khu chung cư được tổng hợp bởi mẫu số liệu ghép nhóm như sau:</p>
      <div class="tbl"><table>
        <tr><th>Số tiền (nghìn đồng)</th><td>$[320;340)$</td><td>$[340;360)$</td><td>$[360;380)$</td><td>$[380;400)$</td><td>$[400;420)$</td></tr>
        <tr><th>Số hộ gia đình</th><td>12</td><td>15</td><td>22</td><td>8</td><td>3</td></tr>
      </table></div>
      <p><b>a)</b> Tính số tiền trung bình của các hộ gia đình sử dụng trong tháng (làm tròn đến hàng phần trăm).</p>
      <p><b>b)</b> Tìm các tứ phân vị và mốt của mẫu số liệu (làm tròn đến hàng phần trăm), giải thích ý nghĩa của mốt.</p>`,
    subPts: [
      { label: "Ý a) Tính số tiền trung bình", pts: 0.4 },
      { label: "Ý b) Tính Q₁, Q₂, Q₃ và M₀ + nêu ý nghĩa", pts: 0.6 }
    ],
    hint: R`Cỡ mẫu $n = 60$, tích lũy $12;\ 27;\ 49;\ 57;\ 60$. Các mốc: $15;\ 30;\ 45$.`,
    sol: [
      R`<b>a)</b> Cỡ mẫu $n = 60$, giá trị đại diện $330;\ 350;\ 370;\ 390;\ 410$. $\bar{x} = \dfrac{12\cdot 330 + 15\cdot 350 + 22\cdot 370 + 8\cdot 390 + 3\cdot 410}{60} = \dfrac{21700}{60} \approx 361{,}67$ (nghìn đồng).`,
      R`<b>b)</b> Tích lũy: $12;\ 27;\ 49;\ 57;\ 60$. $Q_1 = 340 + \dfrac{15 - 12}{15}\cdot 20 = 344$; $Q_2 = 360 + \dfrac{30 - 27}{22}\cdot 20 \approx 362{,}73$; $Q_3 = 360 + \dfrac{45 - 27}{22}\cdot 20 \approx 376{,}36$.`,
      R`Mốt thuộc nhóm $[360; 380)$: $M_o = 360 + \dfrac{22 - 15}{(22 - 15) + (22 - 8)}\cdot 20 \approx 366{,}67$. Ý nghĩa: mức tiền nước nhiều hộ gia đình trả nhất là khoảng $366{,}67$ nghìn đồng/tháng.`
    ] },

  { id: "d3", part: "IV", lv: "kho", type: "essay", pts: 1,
    text: R`<p>Một công ty bất động sản đã thống kê số lượng khách hàng theo giá đất họ đầu tư và thu được kết quả như sau:</p>
      <div class="tbl"><table>
        <tr><th>Mức giá (triệu đồng/$\text{m}^2$)</th><td>$[10;15)$</td><td>$[15;20)$</td><td>$[20;25)$</td><td>$[25;30)$</td><td>$[30;35)$</td></tr>
        <tr><th>Số khách hàng</th><td>15</td><td>25</td><td>38</td><td>29</td><td>13</td></tr>
      </table></div>
      <p><b>a)</b> Ước lượng mức giá có nhiều khách hàng lựa chọn nhất.</p>
      <p><b>b)</b> Công ty muốn hướng đến $25\%$ khách hàng cao cấp nhất thì nên kinh doanh bất động sản với mức giá ít nhất là bao nhiêu?</p>`,
    subPts: [
      { label: "Ý a) Ước lượng mức giá phổ biến nhất (tính M₀)", pts: 0.5 },
      { label: "Ý b) Ngưỡng 25% khách hàng cao cấp nhất (tính Q₃)", pts: 0.5 }
    ],
    hint: R`Ý a: tìm mốt $M_o$. Ý b: $25\%$ khách hàng cao cấp nhất ứng với phần trên $Q_3$ ($\dfrac{3n}{4} = 90$).`,
    sol: [
      R`<b>a)</b> $n = 15 + 25 + 38 + 29 + 13 = 120$. Nhóm chứa mốt là $[20; 25)$ ($n_3 = 38,\ n_2 = 25,\ n_4 = 29,\ h = 5$). $M_o = 20 + \dfrac{38 - 25}{(38 - 25) + (38 - 29)}\cdot 5 = 20 + \dfrac{65}{22} \approx 22{,}95$ (triệu đồng/$\text{m}^2$).`,
      R`<b>b)</b> Để hướng đến $25\%$ khách hàng cao cấp nhất, cần tìm tứ phân vị thứ ba $Q_3$. Tần số tích lũy: $15;\ 40;\ 78;\ 107;\ 120$. Với $\dfrac{3n}{4} = 90 \in (78; 107]$, nhóm chứa $Q_3$ là $[25; 30)$: $Q_3 = 25 + \dfrac{90 - 78}{29}\cdot 5 \approx 27{,}07$ (triệu đồng/$\text{m}^2$). Vậy công ty nên chọn mức giá từ khoảng $27{,}07$ triệu đồng/$\text{m}^2$ trở lên.`
    ] }
];

// ============================================================================
// ĐỀ 2 — ĐỀ LUYỆN THÊM MỚI CÙNG CẤU TRÚC (4 PHẦN · 10 ĐIỂM)
// ============================================================================
const QS2 = [
  { id: "a1", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2,
    text: R`Đối với mẫu số liệu ghép nhóm, tứ phân vị thứ ba $Q_3$ có ý nghĩa là:`,
    opts: [R`khoảng $25\%$ số liệu nhỏ hơn $Q_3$.`, R`khoảng $50\%$ số liệu nhỏ hơn $Q_3$.`, R`khoảng $75\%$ số liệu nhỏ hơn $Q_3$.`, R`khoảng $75\%$ số liệu lớn hơn $Q_3$.`],
    hint: R`$Q_3$ ứng với mốc $\dfrac{3}{4} = 75\%$ tính từ đầu nhỏ nhất.`,
    sol: [R`Khoảng $75\%$ số liệu nhỏ hơn $Q_3$ và khoảng $25\%$ số liệu lớn hơn $Q_3$.`] },

  { id: "a2", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0, oneCol: true,
    text: R`Khi mẫu số liệu có một vài giá trị bất thường (quá lớn hoặc quá nhỏ so với phần lớn số liệu còn lại), số đặc trưng nào sau đây thường được dùng để đại diện tốt hơn?`,
    opts: [R`Trung vị $M_e$.`, R`Số trung bình $\bar{x}$.`, R`Cỡ mẫu $n$.`, R`Độ dài nhóm $h$.`],
    hint: R`Số trung bình dễ bị kéo lệch bởi giá trị ngoại lai, còn trung vị thì không.`,
    sol: [R`Trung vị không bị ảnh hưởng bởi các giá trị bất thường nên thường được dùng làm đại diện trong trường hợp này.`] },

  { id: "a3", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 3,
    text: R`Với nhóm chứa tứ phân vị thứ ba $Q_3$ có tần số $n_m$ và tổng tần số các nhóm đứng trước là $C$, khẳng định nào đúng?`,
    opts: [R`$C < \dfrac{n}{4} \le C + n_m$`, R`$C < \dfrac{n}{2} \le C + n_m$`, R`$C \ge \dfrac{3n}{4}$`, R`$C < \dfrac{3n}{4} \le C + n_m$`],
    hint: R`$Q_3$ sử dụng mốc $\dfrac{3n}{4}$.`,
    sol: [R`Nhóm chứa $Q_3$ là nhóm đầu tiên có tần số tích lũy $\ge \dfrac{3n}{4}$, tức $C < \dfrac{3n}{4} \le C + n_m$.`] },

  { id: "a4", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1,
    text: R`Một mẫu số liệu có $n = 80$, nhóm chứa trung vị là $[30; 40)$ có tần số $16$ và tổng tần số các nhóm đứng trước là $32$. Trung vị $M_e$ là:`,
    opts: [R`$34$`, R`$35$`, R`$36$`, R`$32{,}5$`],
    hint: R`$M_e = 30 + \dfrac{40 - 32}{16}\cdot 10$.`,
    sol: [R`$M_e = 30 + \dfrac{40 - 32}{16}\cdot 10 = 35$.`] },

  { id: "a5", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2,
    text: R`Một mẫu số liệu có $n = 60$, nhóm chứa $Q_1$ là $[10; 14)$ có tần số $12$ và tổng tần số các nhóm đứng trước là $9$. Giá trị $Q_1$ là:`,
    opts: [R`$11$`, R`$11{,}5$`, R`$12$`, R`$12{,}5$`],
    hint: R`$\dfrac{n}{4} = 15$, độ dài nhóm $h = 4$.`,
    sol: [R`$Q_1 = 10 + \dfrac{15 - 9}{12}\cdot 4 = 12$.`] },

  { id: "a6", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 0,
    text: R`Một mẫu số liệu có $n = 120$, nhóm chứa $Q_3$ là $[60; 72)$ có tần số $24$ và tổng tần số các nhóm đứng trước là $78$. Giá trị $Q_3$ là:`,
    opts: [R`$66$`, R`$64$`, R`$68$`, R`$65$`],
    hint: R`$\dfrac{3n}{4} = 90$, độ dài nhóm $h = 12$.`,
    sol: [R`$Q_3 = 60 + \dfrac{90 - 78}{24}\cdot 12 = 66$.`] },

  { id: "a7", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1, formula: F.me,
    text: R`<p>Điểm kiểm tra của $40$ học sinh được cho ở bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Điểm</th><td>$[4;5)$</td><td>$[5;6)$</td><td>$[6;7)$</td><td>$[7;8)$</td><td>$[8;9)$</td><td>$[9;10)$</td></tr>
        <tr><th>Số học sinh</th><td>3</td><td>7</td><td>12</td><td>10</td><td>6</td><td>2</td></tr>
      </table></div>
      <p>Tần số tích lũy của nhóm $[6; 7)$ là:</p>`,
    opts: [R`$12$`, R`$22$`, R`$10$`, R`$32$`],
    hint: R`Cộng tần số từ nhóm đầu đến hết nhóm $[6; 7)$.`,
    sol: [R`Tần số tích lũy của $[6; 7)$ là $3 + 7 + 12 = 22$.`] },

  { id: "a8", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2,
    text: R`Với bảng điểm $40$ học sinh ở Câu 7, nhóm chứa trung vị $M_e$ là:`,
    opts: [R`$[5; 6)$`, R`$[7; 8)$`, R`$[6; 7)$`, R`$[8; 9)$`],
    hint: R`$\dfrac{n}{2} = 20$; so sánh với tích lũy $3;\ 10;\ 22;\ 32$.`,
    sol: [R`Vì $10 < 20 \le 22$ nên nhóm chứa trung vị là $[6; 7)$.`] },

  { id: "a9", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 3,
    text: R`Với bảng điểm ở Câu 7, trung vị $M_e$ của mẫu số liệu bằng:`,
    opts: [R`$\dfrac{19}{3}$`, R`$\dfrac{20}{3}$`, R`$6{,}5$`, R`$\dfrac{41}{6}$`],
    hint: R`$M_e = 6 + \dfrac{20 - 10}{12}\cdot 1$.`,
    sol: [R`$M_e = 6 + \dfrac{20 - 10}{12}\cdot 1 = 6 + \dfrac{5}{6} = \dfrac{41}{6}$.`] },

  { id: "a10", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 0,
    text: R`Với bảng điểm ở Câu 7, tứ phân vị thứ nhất $Q_1$ bằng:`,
    opts: [R`$6$`, R`$5{,}5$`, R`$5{,}8$`, R`$6{,}2$`],
    hint: R`$\dfrac{n}{4} = 10$ trùng đúng tần số tích lũy của nhóm $[5; 6)$!`,
    sol: [R`Nhóm đầu tiên có tích lũy $\ge 10$ là $[5; 6)$ ($C = 3,\ n_m = 7,\ h = 1$). $Q_1 = 5 + \dfrac{10 - 3}{7}\cdot 1 = 6$.`] },

  { id: "a11", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 1,
    text: R`Với bảng điểm ở Câu 7, tứ phân vị thứ ba $Q_3$ bằng:`,
    opts: [R`$7{,}5$`, R`$7{,}8$`, R`$8{,}0$`, R`$7{,}6$`],
    hint: R`$\dfrac{3n}{4} = 30 \in (22; 32] \Rightarrow$ nhóm $[7; 8)$.`,
    sol: [R`$Q_3 = 7 + \dfrac{30 - 22}{10}\cdot 1 = 7{,}8$.`] },

  { id: "a12", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 2,
    text: R`<p>Chiều dài (cm) của $80$ con cá trong một hồ nuôi được ghi lại như sau:</p>
      <div class="tbl"><table>
        <tr><th>Chiều dài (cm)</th><td>$[10;15)$</td><td>$[15;20)$</td><td>$[20;25)$</td><td>$[25;30)$</td><td>$[30;35)$</td></tr>
        <tr><th>Số con cá</th><td>10</td><td>18</td><td>28</td><td>16</td><td>8</td></tr>
      </table></div>
      <p>Tứ phân vị thứ nhất $Q_1$ của mẫu số liệu là:</p>`,
    opts: [R`$\dfrac{145}{9}$`, R`$\dfrac{155}{9}$`, R`$\dfrac{160}{9}$`, R`$\dfrac{165}{9}$`],
    hint: R`$\dfrac{n}{4} = 20$; tích lũy $10;\ 28 \Rightarrow$ nhóm $[15; 20)$.`,
    sol: [R`$Q_1 = 15 + \dfrac{20 - 10}{18}\cdot 5 = 15 + \dfrac{25}{9} = \dfrac{160}{9}$.`] },

  // ---------- PHẦN II
  { id: "b1", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`<p>Thời gian tự học ở nhà mỗi tuần (đơn vị: giờ) của $80$ học sinh khối 11 được thống kê:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian (giờ)</th><td>$[0;4)$</td><td>$[4;8)$</td><td>$[8;12)$</td><td>$[12;16)$</td><td>$[16;20)$</td></tr>
        <tr><th>Số học sinh</th><td>8</td><td>16</td><td>24</td><td>20</td><td>12</td></tr>
      </table></div>`,
    items: [
      { text: R`Tần số tích lũy của nhóm $[8; 12)$ là $48$.`, ans: true },
      { text: R`Tứ phân vị thứ nhất của mẫu số liệu là $Q_1 = 8$ giờ.`, ans: false },
      { text: R`Trung vị của mẫu số liệu (làm tròn đến hàng phần trăm) là $M_e \approx 10{,}67$ giờ.`, ans: true },
      { text: R`Tứ phân vị thứ ba của mẫu số liệu là $Q_3 = 14{,}4$ giờ.`, ans: true }
    ],
    hint: R`Tích lũy: $8;\ 24;\ 48;\ 68;\ 80$. Các mốc: $20;\ 40;\ 60$.`,
    sol: [
      R`<b>a) Đúng:</b> Tích lũy của $[8; 12)$ là $8 + 16 + 24 = 48$.`,
      R`<b>b) Sai:</b> $\dfrac{n}{4} = 20 \in (8; 24] \Rightarrow Q_1 = 4 + \dfrac{20 - 8}{16}\cdot 4 = 7 \ne 8$.`,
      R`<b>c) Đúng:</b> $\dfrac{n}{2} = 40 \in (24; 48] \Rightarrow M_e = 8 + \dfrac{40 - 24}{24}\cdot 4 = 8 + \dfrac{8}{3} \approx 10{,}67$.`,
      R`<b>d) Đúng:</b> $\dfrac{3n}{4} = 60 \in (48; 68] \Rightarrow Q_3 = 12 + \dfrac{60 - 48}{20}\cdot 4 = 14{,}4$.`
    ] },

  { id: "b2", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`<p>Doanh thu theo ngày (đơn vị: triệu đồng) của $50$ cửa hàng tiện lợi được ghi nhận ở bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Doanh thu (triệu)</th><td>$[10;15)$</td><td>$[15;20)$</td><td>$[20;25)$</td><td>$[25;30)$</td><td>$[30;35)$</td></tr>
        <tr><th>Số cửa hàng</th><td>5</td><td>15</td><td>16</td><td>10</td><td>4</td></tr>
      </table></div>`,
    items: [
      { text: R`Cỡ mẫu là $50$ và nhóm chứa trung vị là $[20; 25)$.`, ans: true },
      { text: R`Trung vị của mẫu số liệu là $21{,}5625$ triệu đồng.`, ans: true },
      { text: R`Tứ phân vị thứ nhất của mẫu số liệu là $Q_1 = 17{,}5$ triệu đồng.`, ans: true },
      { text: R`Khoảng $25\%$ cửa hàng có doanh thu cao nhất đạt từ $26{,}5$ triệu đồng/ngày trở lên.`, ans: false }
    ],
    hint: R`Tích lũy: $5;\ 20;\ 36;\ 46;\ 50$. Kiểm tra $Q_3$ ứng với $\dfrac{3n}{4} = 37{,}5$.`,
    sol: [
      R`<b>a) Đúng:</b> $n = 50$, $\dfrac{n}{2} = 25 \in (20; 36] \Rightarrow$ nhóm $[20; 25)$.`,
      R`<b>b) Đúng:</b> $M_e = 20 + \dfrac{25 - 20}{16}\cdot 5 = 20 + 1{,}5625 = 21{,}5625$.`,
      R`<b>c) Đúng:</b> $\dfrac{n}{4} = 12{,}5 \in (5; 20] \Rightarrow Q_1 = 15 + \dfrac{12{,}5 - 5}{15}\cdot 5 = 17{,}5$.`,
      R`<b>d) Sai:</b> $\dfrac{3n}{4} = 37{,}5 \in (36; 46] \Rightarrow Q_3 = 25 + \dfrac{37{,}5 - 36}{10}\cdot 5 = 25{,}75 \ne 26{,}5$.`
    ] },

  // ---------- PHẦN III
  { id: "c1", part: "III", lv: "de", type: "num", pts: 0.5, ans: 90, label: "Mốc tích lũy:",
    text: R`Một mẫu số liệu ghép nhóm có cỡ mẫu $n = 120$. Nhóm chứa tứ phân vị thứ ba $Q_3$ là nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng số nào?`,
    hint: R`Tính $\dfrac{3n}{4}$.`,
    sol: [R`Mốc của $Q_3$ là $\dfrac{3n}{4} = \dfrac{3\cdot 120}{4} = 90$.`] },

  { id: "c2", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 15, label: "$M_e =$",
    text: R`Một mẫu số liệu có $n = 50$, nhóm chứa trung vị là $[12; 18)$ có tần số $12$ và tổng tần số các nhóm đứng trước là $19$. Tính $M_e$.`,
    hint: R`$\dfrac{n}{2} = 25$, độ dài nhóm $h = 6$.`,
    sol: [R`$M_e = 12 + \dfrac{25 - 19}{12}\cdot 6 = 12 + 3 = 15$.`] },

  { id: "c3", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 30, label: "$Q_1 =$",
    text: R`Một mẫu số liệu có $n = 80$, nhóm chứa $Q_1$ là $[25; 35)$ có tần số $18$ và tổng tần số các nhóm đứng trước là $11$. Tính $Q_1$.`,
    hint: R`$\dfrac{n}{4} = 20$, độ dài nhóm $h = 10$.`,
    sol: [R`$Q_1 = 25 + \dfrac{20 - 11}{18}\cdot 10 = 25 + 5 = 30$.`] },

  { id: "c4", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 76, label: "$Q_3 =$",
    text: R`Một mẫu số liệu có $n = 60$, nhóm chứa $Q_3$ là $[70; 80)$ có tần số $15$ và tổng tần số các nhóm đứng trước là $36$. Tính $Q_3$.`,
    hint: R`$\dfrac{3n}{4} = 45$, độ dài nhóm $h = 10$.`,
    sol: [R`$Q_3 = 70 + \dfrac{45 - 36}{15}\cdot 10 = 70 + 6 = 76$.`] },

  // ---------- PHẦN IV
  { id: "d1", part: "IV", lv: "vua", type: "essay", pts: 1,
    text: R`<p>Kiểm tra khối lượng (kg) của $40$ bao gạo tại một kho lương thực thu được bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Khối lượng (kg)</th><td>$[48;49)$</td><td>$[49;50)$</td><td>$[50;51)$</td><td>$[51;52)$</td><td>$[52;53)$</td></tr>
        <tr><th>Số bao gạo</th><td>4</td><td>12</td><td>16</td><td>6</td><td>2</td></tr>
      </table></div>
      <p><b>a)</b> Tính khối lượng trung bình của $40$ bao gạo.</p>
      <p><b>b)</b> Tính ba tứ phân vị $Q_1, Q_2, Q_3$ của mẫu số liệu trên.</p>`,
    subPts: [
      { label: "Ý a) Tính khối lượng trung bình", pts: 0.4 },
      { label: "Ý b) Tính đủ Q₁, Q₂, Q₃", pts: 0.6 }
    ],
    hint: R`Tần số tích lũy: $4;\ 16;\ 32;\ 38;\ 40$. Các mốc $10;\ 20;\ 30$.`,
    sol: [
      R`<b>a)</b> $\bar{x} = \dfrac{4\cdot 48{,}5 + 12\cdot 49{,}5 + 16\cdot 50{,}5 + 6\cdot 51{,}5 + 2\cdot 52{,}5}{40} = \dfrac{2010}{40} = 50{,}25$ (kg).`,
      R`<b>b)</b> Tích lũy: $4;\ 16;\ 32;\ 38;\ 40$. $Q_1 = 49 + \dfrac{10 - 4}{12}\cdot 1 = 49{,}5$; $Q_2 = 50 + \dfrac{20 - 16}{16}\cdot 1 = 50{,}25$; $Q_3 = 50 + \dfrac{30 - 16}{16}\cdot 1 = 50{,}875$ (kg).`
    ] },

  { id: "d2", part: "IV", lv: "vua", type: "essay", pts: 1,
    text: R`<p>Điểm thi thử đại học của $100$ học sinh khối 12 được thống kê ở bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Điểm</th><td>$[15;18)$</td><td>$[18;21)$</td><td>$[21;24)$</td><td>$[24;27)$</td><td>$[27;30)$</td></tr>
        <tr><th>Số học sinh</th><td>8</td><td>22</td><td>36</td><td>24</td><td>10</td></tr>
      </table></div>
      <p><b>a)</b> Tính trung vị $M_e$ và mốt $M_o$ của mẫu số liệu (làm tròn đến hàng phần trăm).</p>
      <p><b>b)</b> Nhà trường muốn trao thưởng cho $25\%$ học sinh đạt điểm cao nhất thì nên chọn ngưỡng điểm tối thiểu là bao nhiêu?</p>`,
    subPts: [
      { label: "Ý a) Tính trung vị và mốt", pts: 0.5 },
      { label: "Ý b) Tìm ngưỡng 25% cao nhất (Q₃)", pts: 0.5 }
    ],
    hint: R`Tích lũy: $8;\ 30;\ 66;\ 90;\ 100$. Ý b cần tính $Q_3$ với $\dfrac{3n}{4} = 75$.`,
    sol: [
      R`<b>a)</b> $M_e = 21 + \dfrac{50 - 30}{36}\cdot 3 = 21 + \dfrac{5}{3} \approx 22{,}67$; $M_o = 21 + \dfrac{36 - 22}{(36 - 22) + (36 - 24)}\cdot 3 = 21 + \dfrac{21}{13} \approx 22{,}62$.`,
      R`<b>b)</b> Ngưỡng $25\%$ học sinh điểm cao nhất là $Q_3$. Với $\dfrac{3n}{4} = 75 \in (66; 90]$, $Q_3 = 24 + \dfrac{75 - 66}{24}\cdot 3 = 25{,}125$ điểm.`
    ] },

  { id: "d3", part: "IV", lv: "kho", type: "essay", pts: 1,
    text: R`<p>Thời gian hoàn thành đường chạy $5\text{ km}$ (phút) của $60$ vận động viên phong trào được thống kê:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian (phút)</th><td>$[18;22)$</td><td>$[22;26)$</td><td>$[26;30)$</td><td>$[30;34)$</td><td>$[34;38)$</td></tr>
        <tr><th>Số vận động viên</th><td>6</td><td>15</td><td>21</td><td>12</td><td>6</td></tr>
      </table></div>
      <p><b>a)</b> Tìm các tứ phân vị $Q_1, Q_2, Q_3$ của mẫu số liệu (làm tròn đến hàng phần trăm nếu cần).</p>
      <p><b>b)</b> Ban tổ chức muốn chọn $25\%$ vận động viên chạy <b>nhanh nhất</b> vào vòng chung kết. Hỏi thời gian tối đa để được chọn là bao nhiêu phút?</p>`,
    subPts: [
      { label: "Ý a) Tính Q₁, Q₂, Q₃", pts: 0.6 },
      { label: "Ý b) Nhận diện 25% nhanh nhất ứng với Q₁ và kết luận", pts: 0.4 }
    ],
    hint: R`Chạy <b>nhanh nhất</b> nghĩa là thời gian hoàn thành <b>ít nhất</b> $\Rightarrow$ thuộc $25\%$ thấp nhất, tức ngưỡng $Q_1$!`,
    sol: [
      R`<b>a)</b> Tích lũy: $6;\ 21;\ 42;\ 54;\ 60$. Các mốc $15;\ 30;\ 45$: $Q_1 = 22 + \dfrac{15 - 6}{15}\cdot 4 = 24{,}4$; $Q_2 = 26 + \dfrac{30 - 21}{21}\cdot 4 \approx 27{,}71$; $Q_3 = 30 + \dfrac{45 - 42}{12}\cdot 4 = 31$.`,
      R`<b>b)</b> $25\%$ vận động viên chạy nhanh nhất tương ứng với $25\%$ có thời gian chạy ít nhất, nên thời gian tối đa là $Q_1 = 24{,}4$ phút.`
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
  function quantile(a0, h, freqs, frac) {
    const n = freqs.reduce((s, x) => s + x, 0);
    const target = n * frac;
    let C = 0;
    for (let i = 0; i < freqs.length; i++) {
      if (C + freqs[i] >= target) {
        return { idx: i, C, nm: freqs[i], n, target, val: a0 + i * h + ((target - C) / freqs[i]) * h };
      }
      C += freqs[i];
    }
    return { idx: freqs.length - 1, C: n - freqs[freqs.length - 1], nm: freqs[freqs.length - 1], n, target, val: a0 + freqs.length * h };
  }

  // 4 câu MC (x 0,5đ = 2đ)
  { const n = r.pick([40, 60, 80, 100]), a = r.pick([10, 20, 30]), h = r.pick([4, 8, 12]);
    const nm = r.pick([8, 12, 16, 20]), d = r.pick([nm / 4, nm / 2, (3 * nm) / 4]);
    const C = n / 2 - d, ans = a + (d / nm) * h;
    const m = mc(r, R`$${t(ans)}$`, [R`$${t(ans + h / 4)}$`, R`$${t(ans - h / 4)}$`, R`$${t(ans + h / 2)}$`]);
    Q.push(Object.assign({ part: "I", lv: "de", type: "mc", pts: 0.5,
      text: R`Một mẫu số liệu có cỡ mẫu $n = ${n}$, nhóm chứa trung vị là $[${a}; ${a + h})$ có tần số $${nm}$ và tổng tần số các nhóm đứng trước là $${C}$. Trung vị $M_e$ là:`,
      hint: R`Áp dụng $M_e = ${a} + \dfrac{${n / 2} - ${C}}{${nm}}\cdot ${h}$.`,
      sol: [R`$M_e = ${a} + \dfrac{${n / 2} - ${C}}{${nm}}\cdot ${h} = ${t(ans)}$.`] }, m)); }

  { const a0 = r.pick([0, 10, 20]), h = r.pick([5, 10]);
    const f = [r.int(4, 8), r.int(8, 14), r.int(14, 20), r.int(8, 14), r.int(4, 8)];
    const q2 = quantile(a0, h, f, 0.5);
    const rightGrp = R`$[${a0 + q2.idx * h}; ${a0 + (q2.idx + 1) * h})$`;
    const wrongs = [0, 1, 2, 3, 4].filter(i => i !== q2.idx).slice(0, 3).map(i => R`$[${a0 + i * h}; ${a0 + (i + 1) * h})$`);
    const m = mc(r, rightGrp, wrongs);
    Q.push(Object.assign({ part: "I", lv: "de", type: "mc", pts: 0.5,
      text: R`<p>Cho mẫu số liệu ghép nhóm:</p>${makeTbl("Giá trị", a0, h, f)}<p>Nhóm chứa trung vị của mẫu số liệu là:</p>`,
      hint: R`Tính cỡ mẫu $n = ${q2.n}$, rồi tìm nhóm đầu tiên có tần số tích lũy $\ge ${t(q2.target)}$.`,
      sol: [R`$\dfrac{n}{2} = ${t(q2.target)}$ nằm trong khoảng $(${q2.C}; ${q2.C + q2.nm}]$ nên nhóm chứa trung vị là ${rightGrp}.`] }, m)); }

  { const a0 = r.pick([10, 20]), h = r.pick([4, 5, 10]);
    const f = [r.int(3, 7), r.int(10, 16), r.int(12, 18), r.int(8, 14), r.int(4, 8)];
    const q1 = quantile(a0, h, f, 0.25);
    const rightGrp = R`$[${a0 + q1.idx * h}; ${a0 + (q1.idx + 1) * h})$`;
    const wrongs = [0, 1, 2, 3, 4].filter(i => i !== q1.idx).slice(0, 3).map(i => R`$[${a0 + i * h}; ${a0 + (i + 1) * h})$`);
    const m = mc(r, rightGrp, wrongs);
    Q.push(Object.assign({ part: "I", lv: "de", type: "mc", pts: 0.5,
      text: R`<p>Cho mẫu số liệu ghép nhóm:</p>${makeTbl("Giá trị", a0, h, f)}<p>Nhóm chứa tứ phân vị thứ nhất $Q_1$ là:</p>`,
      hint: R`Tính $\dfrac{n}{4} = ${t(q1.target)}$ và so sánh với tần số tích lũy.`,
      sol: [R`$\dfrac{n}{4} = ${t(q1.target)}$ thuộc nhóm ${rightGrp}.`] }, m)); }

  { const a0 = r.pick([20, 30]), h = r.pick([5, 10]);
    const f = [r.int(4, 8), r.int(10, 15), r.int(14, 20), r.int(10, 16), r.int(3, 7)];
    const q3 = quantile(a0, h, f, 0.75);
    const rightGrp = R`$[${a0 + q3.idx * h}; ${a0 + (q3.idx + 1) * h})$`;
    const wrongs = [0, 1, 2, 3, 4].filter(i => i !== q3.idx).slice(0, 3).map(i => R`$[${a0 + i * h}; ${a0 + (i + 1) * h})$`);
    const m = mc(r, rightGrp, wrongs);
    Q.push(Object.assign({ part: "I", lv: "de", type: "mc", pts: 0.5,
      text: R`<p>Cho mẫu số liệu ghép nhóm:</p>${makeTbl("Giá trị", a0, h, f)}<p>Nhóm chứa tứ phân vị thứ ba $Q_3$ là:</p>`,
      hint: R`Tính $\dfrac{3n}{4} = ${t(q3.target)}$ và so sánh với tần số tích lũy.`,
      sol: [R`$\dfrac{3n}{4} = ${t(q3.target)}$ thuộc nhóm ${rightGrp}.`] }, m)); }

  // 2 câu Đúng/Sai (x 1đ = 2đ)
  for (let rep = 0; rep < 2; rep++) {
    const a0 = r.pick([0, 10, 20]), h = r.pick([4, 5, 10]);
    const f = [r.int(4, 8), r.int(10, 16), r.int(16, 24), r.int(10, 15), r.int(4, 8)];
    const q1 = quantile(a0, h, f, 0.25), q2 = quantile(a0, h, f, 0.5), q3 = quantile(a0, h, f, 0.75);
    const v1 = Math.round(q1.val * 100) / 100, v2 = Math.round(q2.val * 100) / 100, v3 = Math.round(q3.val * 100) / 100;
    const cf2 = f[0] + f[1];
    const bRight = r.next() < 0.5, dRight = r.next() < 0.5;
    Q.push({ part: "II", lv: "vua", type: "tf", pts: 1,
      text: R`<p>Cho mẫu số liệu ghép nhóm:</p>${makeTbl("Giá trị", a0, h, f)}<p>Xét tính đúng, sai của các khẳng định:</p>`,
      items: [
        { text: R`Cỡ mẫu là $${q2.n}$ và tần số tích lũy của nhóm thứ hai là $${cf2}$.`, ans: true },
        { text: R`Tứ phân vị thứ nhất (làm tròn đến hàng phần trăm) là $${t(bRight ? v1 : Math.round((v1 + 1.1) * 100) / 100)}$.`, ans: bRight },
        { text: R`Trung vị (làm tròn đến hàng phần trăm) là $${t(v2)}$.`, ans: true },
        { text: R`Tứ phân vị thứ ba (làm tròn đến hàng phần trăm) là $${t(dRight ? v3 : Math.round((v3 - 1.2) * 100) / 100)}$.`, ans: dRight }
      ],
      hint: R`Viết hàng tần số tích lũy rồi lần lượt tính $Q_1, Q_2, Q_3$ theo mốc $\dfrac{n}{4}, \dfrac{n}{2}, \dfrac{3n}{4}$.`,
      sol: [
        R`<b>a) Đúng:</b> $n = ${q2.n}$, $cf_2 = ${f[0]} + ${f[1]} = ${cf2}$.`,
        R`<b>b) ${bRight ? "Đúng" : "Sai"}:</b> $Q_1 \approx ${t(v1)}$.`,
        R`<b>c) Đúng:</b> $M_e \approx ${t(v2)}$.`,
        R`<b>d) ${dRight ? "Đúng" : "Sai"}:</b> $Q_3 \approx ${t(v3)}$.`
      ] });
  }

  // 4 câu Trả lời ngắn (x 1,5đ = 6đ -> tổng 10đ)
  { const n = r.pick([40, 60, 80, 100, 120]), kind = r.pick([["thứ nhất $Q_1$", 0.25], ["thứ ba $Q_3$", 0.75]]);
    Q.push({ part: "III", lv: "de", type: "num", pts: 1.5, ans: n * kind[1], label: "Mốc tích lũy:",
      text: R`Một mẫu số liệu có cỡ mẫu $n = ${n}$. Nhóm chứa tứ phân vị ${kind[0]} là nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng số nào?`,
      hint: R`Nhân $n$ với ${kind[1] === 0.25 ? "$\\dfrac{1}{4}$" : "$\\dfrac{3}{4}$"}.`,
      sol: [R`Mốc tích lũy $= ${n}\cdot ${kind[1] === 0.25 ? "\\dfrac{1}{4}" : "\\dfrac{3}{4}"} = ${n * kind[1]}$.`] }); }

  for (const [label, frac, sym] of [["trung vị $M_e$", 0.5, "M_e"], ["tứ phân vị thứ nhất $Q_1$", 0.25, "Q_1"], ["tứ phân vị thứ ba $Q_3$", 0.75, "Q_3"]]) {
    const a0 = r.pick([10, 20, 30]), h = r.pick([4, 5, 10]);
    const f = [r.int(4, 9), r.int(10, 16), r.int(15, 22), r.int(10, 16), r.int(4, 9)];
    const q = quantile(a0, h, f, frac);
    const v2 = Math.round(q.val * 100) / 100;
    Q.push({ part: "III", lv: "vua", type: "num", pts: 1.5, ans: q.val, tol: 0.02, show: show(q.val, 2), label: `$${sym} \\approx$`,
      text: R`<p>Tính ${label} của mẫu số liệu ghép nhóm sau (làm tròn đến hàng phần trăm):</p>${makeTbl("Giá trị", a0, h, f)}`,
      hint: R`Cỡ mẫu $n = ${q.n}$, mốc $= ${t(q.target)}$, nhóm $[${a0 + q.idx * h}; ${a0 + (q.idx + 1) * h})$ có $C = ${q.C},\ n_m = ${q.nm}$.`,
      sol: [R`$${sym} = ${a0 + q.idx * h} + \dfrac{${t(q.target)} - ${q.C}}{${q.nm}}\cdot ${h} \approx ${t(v2)}$.`] });
  }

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
