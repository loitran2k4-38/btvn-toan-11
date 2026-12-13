// Ôn thi Học kì I — Tổng hợp lý thuyết & câu hỏi luyện nhanh 5 chương (bám sát đề cương THPT Trần Phú 2026–2027)
(function () {
const R = String.raw;
const { def, formula, note, ex, quiz } = window.T;

// ---------- HÌNH VẼ SVG MINH HỌA
function svgUnitCircle() {
  return `<svg width="230" height="210" viewBox="0 0 230 210" role="img" aria-label="Đường tròn lượng giác với điểm M(cos alpha; sin alpha)">
    <defs><marker id="arw1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 2 L9 5 L1 8 z" fill="currentColor"/></marker></defs>
    <g style="color:var(--muted)">
      <line class="axis" x1="20" y1="108" x2="212" y2="108" marker-end="url(#arw1)"/>
      <line class="axis" x1="112" y1="196" x2="112" y2="14" marker-end="url(#arw1)"/>
    </g>
    <circle class="solid" cx="112" cy="108" r="68"/>
    <line class="hl" x1="112" y1="108" x2="160" y2="60"/>
    <line class="dash" x1="160" y1="60" x2="160" y2="108"/>
    <line class="dash" x1="160" y1="60" x2="112" y2="60"/>
    <path class="hl" d="M 134 108 A 22 22 0 0 0 127.5 92.5"/>
    <circle class="pt" cx="160" cy="60" r="3.8"/>
    <circle class="pt-ink" cx="112" cy="108" r="2.5"/>
    <text class="lbl" x="206" y="123">x</text>
    <text class="lbl" x="119" y="21">y</text>
    <text class="lbl-muted" x="98" y="123">O</text>
    <text class="lbl-accent" x="165" y="54">M(x; y)</text>
    <text class="lbl-accent" x="137" y="99">α</text>
    <text class="lbl-muted" x="148" y="124">cos α</text>
    <text class="lbl-muted" x="72" y="64">sin α</text>
    <text class="lbl-muted" x="183" y="123">1</text>
  </svg>`;
}

function svgThalesPlanes() {
  return `<svg width="260" height="190" viewBox="0 0 260 190" role="img" aria-label="Ba mặt phẳng song song cắt hai cát tuyến theo định lí Thales trong không gian">
    <polygon class="hl-fill" points="45,42 185,42 225,18 85,18"/>
    <polygon class="hl-fill" points="45,104 185,104 225,80 85,80"/>
    <polygon class="hl-fill" points="45,170 185,170 225,146 85,146"/>
    <line class="solid" x1="104" y1="10" x2="80" y2="178"/>
    <line class="solid" x1="170" y1="10" x2="196" y2="178"/>
    <circle class="pt" cx="100.8" cy="32" r="3.3"/><text class="lbl" x="85" y="34">A</text>
    <circle class="pt" cx="92.0" cy="94" r="3.3"/><text class="lbl" x="77" y="97">B</text>
    <circle class="pt" cx="82.6" cy="160" r="3.3"/><text class="lbl" x="67" y="163">C</text>
    <circle class="pt" cx="173.4" cy="32" r="3.3"/><text class="lbl" x="180" y="34">A'</text>
    <circle class="pt" cx="183.0" cy="94" r="3.3"/><text class="lbl" x="190" y="97">B'</text>
    <circle class="pt" cx="193.2" cy="160" r="3.3"/><text class="lbl" x="200" y="163">C'</text>
    <text class="lbl-accent" x="228" y="27">(P)</text>
    <text class="lbl-accent" x="228" y="89">(Q)</text>
    <text class="lbl-accent" x="228" y="155">(R)</text>
  </svg>`;
}

// ---------- LÝ THUYẾT 5 CHƯƠNG
const THEORY = [
  {
    id: "chuong-1",
    title: "Chương I. Hàm số lượng giác và Phương trình lượng giác",
    html: def("1. Đường tròn lượng giác & giá trị lượng giác",
        R`<p>Trên đường tròn lượng giác tâm $O(0;0)$ bán kính $R = 1$, điểm $M(x; y)$ biểu diễn góc lượng giác có số đo $\alpha$ thỏa mãn:</p>`)
      + formula(R`\cos\alpha = x, \qquad \sin\alpha = y, \qquad \tan\alpha = \frac{y}{x}\ (x \ne 0), \qquad \cot\alpha = \frac{x}{y}\ (y \ne 0)`)
      + `<div class="fig">${svgUnitCircle()}</div>`
      + R`<ul>
          <li>Đổi đơn vị: $\pi\text{ rad} = 180^\circ$, nên $\alpha^\circ = \alpha\cdot\dfrac{\pi}{180}\text{ rad}$.</li>
          <li>Hệ thức cơ bản: $\sin^2\alpha + \cos^2\alpha = 1$, $1 + \tan^2\alpha = \dfrac{1}{\cos^2\alpha}$, $1 + \cot^2\alpha = \dfrac{1}{\sin^2\alpha}$, $\tan\alpha\cdot\cot\alpha = 1$.</li>
          <li><b>Mẹo nhớ:</b> trục đứng $Oy$ là trục $\sin$, trục ngang $Ox$ là trục $\cos$ (“sin đứng, cos nằm”).</li>
        </ul>`
      + def("2. Tính chất hàm số lượng giác", R`<div class="tbl"><table>
          <thead><tr><th>Hàm số</th><th>Tập xác định</th><th>Tập giá trị</th><th>Chẵn / Lẻ</th><th>Chu kì</th></tr></thead>
          <tbody>
            <tr><th>$y = \sin x$</th><td>$\mathbb{R}$</td><td>$[-1; 1]$</td><td>Lẻ</td><td>$2\pi$</td></tr>
            <tr><th>$y = \cos x$</th><td>$\mathbb{R}$</td><td>$[-1; 1]$</td><td>Chẵn</td><td>$2\pi$</td></tr>
            <tr><th>$y = \tan x$</th><td>$\mathbb{R}\setminus\left\{\frac{\pi}{2}+k\pi\right\}$</td><td>$\mathbb{R}$</td><td>Lẻ</td><td>$\pi$</td></tr>
            <tr><th>$y = \cot x$</th><td>$\mathbb{R}\setminus\{k\pi\}$</td><td>$\mathbb{R}$</td><td>Lẻ</td><td>$\pi$</td></tr>
          </tbody></table></div>`)
      + def("3. Công thức biến đổi lượng giác hay dùng", R`<ul>
          <li><b>Công thức cộng:</b> $\sin(a \pm b) = \sin a\cos b \pm \cos a\sin b$; $\cos(a \pm b) = \cos a\cos b \mp \sin a\sin b$; $\tan(a \pm b) = \dfrac{\tan a \pm \tan b}{1 \mp \tan a\tan b}$.</li>
          <li><b>Góc nhân đôi:</b> $\sin 2a = 2\sin a\cos a$; $\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$.</li>
          <li><b>Hạ bậc:</b> $\sin^2 a = \dfrac{1 - \cos 2a}{2}$; $\cos^2 a = \dfrac{1 + \cos 2a}{2}$.</li>
          <li><b>Tích thành tổng:</b> $\cos a\cos b = \dfrac{1}{2}[\cos(a-b)+\cos(a+b)]$; $\sin a\sin b = \dfrac{1}{2}[\cos(a-b)-\cos(a+b)]$; $\sin a\cos b = \dfrac{1}{2}[\sin(a-b)+\sin(a+b)]$.</li>
          <li><b>Tổng thành tích:</b> $\sin u + \sin v = 2\sin\dfrac{u+v}{2}\cos\dfrac{u-v}{2}$; $\cos u + \cos v = 2\cos\dfrac{u+v}{2}\cos\dfrac{u-v}{2}$; $\cos u - \cos v = -2\sin\dfrac{u+v}{2}\sin\dfrac{u-v}{2}$.</li>
        </ul>`)
      + def("4. Phương trình lượng giác cơ bản ($k \in \mathbb{Z}$)", R`<ul>
          <li>$\sin x = \sin\alpha \iff x = \alpha + k2\pi$ hoặc $x = \pi - \alpha + k2\pi$.</li>
          <li>$\cos x = \cos\alpha \iff x = \alpha + k2\pi$ hoặc $x = -\alpha + k2\pi$.</li>
          <li>$\tan x = \tan\alpha \iff x = \alpha + k\pi$ (với $\cos x \ne 0$).</li>
          <li>$\cot x = \cot\alpha \iff x = \alpha + k\pi$ (với $\sin x \ne 0$).</li>
        </ul>`)
      + note(R`<b>Trường hợp đặc biệt (rất hay gặp ở Phần I):</b>
        $\sin x = 0 \iff x = k\pi$; $\sin x = 1 \iff x = \frac{\pi}{2} + k2\pi$; $\sin x = -1 \iff x = -\frac{\pi}{2} + k2\pi$.<br>
        $\cos x = 0 \iff x = \frac{\pi}{2} + k\pi$; $\cos x = 1 \iff x = k2\pi$; $\cos x = -1 \iff x = \pi + k2\pi$.`)
      + ex(R`<b>Ví dụ 1.</b> Giải phương trình $\cos\left(x + \dfrac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2}$.`,
           R`<p>Vì $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$ nên phương trình tương đương:</p>
             <p>$\cos\left(x + \dfrac{\pi}{3}\right) = \cos\dfrac{\pi}{6} \iff x + \dfrac{\pi}{3} = \pm\dfrac{\pi}{6} + k2\pi\ (k \in \mathbb{Z})$.</p>
             <p>Giải hai nhánh: $x = -\dfrac{\pi}{6} + k2\pi$ hoặc $x = -\dfrac{\pi}{2} + k2\pi\ (k \in \mathbb{Z})$.</p>`)
      + quiz([
          { q: R`Trên đường tròn lượng giác, nếu $M(x; y)$ biểu diễn góc $\alpha$ thì:`,
            opts: [R`$\sin\alpha = x,\ \cos\alpha = y$`, R`$\cos\alpha = x,\ \sin\alpha = y$`, R`$\tan\alpha = \dfrac{x}{y}$`, R`$\cos\alpha = \dfrac{x}{y}$`], correct: 1,
            explain: R`Mẹo nhớ “sin đứng ($y$), cos nằm ($x$)”: $\cos\alpha = x,\ \sin\alpha = y$.` },
          { q: R`Công thức nhân đôi nào sau đây là <b>đúng</b>?`,
            opts: [R`$\cos 2a = 1 + 2\sin^2 a$`, R`$\sin 2a = \sin a\cos a$`, R`$\cos 2a = 1 - 2\sin^2 a$`, R`$\cos 2a = 2\sin^2 a - 1$`], correct: 2,
            explain: R`$\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$.` },
          { q: R`Nghiệm của phương trình $\cos x = 0$ là:`,
            opts: [R`$x = k\pi$`, R`$x = \dfrac{\pi}{2} + k2\pi$`, R`$x = \dfrac{\pi}{2} + k\pi$`, R`$x = k2\pi$`], correct: 2,
            explain: R`Có $2$ điểm đối xứng trên đường tròn có hoành độ $0$ là $\pm\dfrac{\pi}{2}$, nên $x = \dfrac{\pi}{2} + k\pi\ (k \in \mathbb{Z})$.` }
        ], "Luyện nhớ Chương I · Lượng giác")
  },

  {
    id: "chuong-2",
    title: "Chương II. Dãy số. Cấp số cộng và Cấp số nhân",
    html: def("1. Dãy số tăng, giảm, bị chặn", R`<ul>
          <li><b>Dãy tăng:</b> $u_{n+1} > u_n$ ($\forall n \in \mathbb{N}^*$), thường xét hiệu $u_{n+1} - u_n > 0$ hoặc tỉ số $\dfrac{u_{n+1}}{u_n} > 1$ (khi $u_n > 0$).</li>
          <li><b>Dãy giảm:</b> $u_{n+1} < u_n$ ($\forall n \in \mathbb{N}^*$).</li>
          <li><b>Dãy bị chặn:</b> tồn tại hai số $m, M$ sao cho $m \le u_n \le M$ với mọi $n \in \mathbb{N}^*$.</li>
        </ul>`)
      + def("2. Bảng so sánh Cấp số cộng (CSC) và Cấp số nhân (CSN)", R`<div class="tbl"><table>
          <thead><tr><th>Nội dung</th><th>Cấp số cộng $(u_n)$, công sai $d$</th><th>Cấp số nhân $(u_n)$, công bội $q$</th></tr></thead>
          <tbody>
            <tr><th>Hệ thức truy hồi</th><td>$u_{n+1} = u_n + d$</td><td>$u_{n+1} = u_n\cdot q$</td></tr>
            <tr><th>Số hạng tổng quát</th><td>$u_n = u_1 + (n - 1)d$</td><td>$u_n = u_1\cdot q^{n-1}$</td></tr>
            <tr><th>Ba số liên tiếp $a, b, c$</th><td>$a + c = 2b$</td><td>$b^2 = a\cdot c$</td></tr>
            <tr><th>Tổng $n$ số hạng đầu</th><td>$S_n = \dfrac{n(u_1 + u_n)}{2} = \dfrac{n[2u_1 + (n-1)d]}{2}$</td><td>$S_n = u_1\cdot\dfrac{1 - q^n}{1 - q}\ (q \ne 1)$</td></tr>
            <tr><th>Tổng vô hạn ($|q| < 1$)</th><td>Không áp dụng</td><td>$S = \dfrac{u_1}{1 - q}$ (CSN lùi vô hạn)</td></tr>
            <tr><th>Nhận diện thực tế</th><td>Tăng/giảm đều một lượng cố định mỗi kì</td><td>Tăng/giảm theo %, gấp $k$ lần, bóng nảy, lãi kép</td></tr>
          </tbody></table></div>`)
      + note(R`<b>Cẩn thận lệch chỉ số trong bài toán thực tế:</b> nếu lương <i>tháng thứ nhất</i> là $u_1$, mỗi tháng tăng $d$, thì <i>tháng thứ 25</i> là $u_{25} = u_1 + 24d$ (không phải $25d$!). Còn nếu gửi tiền <i>ban đầu</i> $A_0$, sau $n$ năm lãi kép $p\%$/năm thì $A_n = A_0\left(1 + \frac{p}{100}\right)^n$.`)
      + ex(R`<b>Ví dụ 2.</b> Thả quả bóng từ độ cao $9\text{ m}$, mỗi lần chạm đất bóng nảy lên bằng $\dfrac{2}{3}$ độ cao trước. Tính tổng quãng đường bóng đi được đến khi dừng hẳn.`,
           R`<p>Lần rơi đầu đi được $9\text{ m}$. Sau đó mỗi lần bóng nảy lên và rơi xuống cùng một độ cao: $2\cdot 6 + 2\cdot 6\cdot\dfrac{2}{3} + 2\cdot 6\cdot\left(\dfrac{2}{3}\right)^2 + \dots$</p>
             <p>Phần nảy – rơi là CSN lùi vô hạn có $u_1 = 12$, $q = \dfrac{2}{3}$ ($|q| < 1$).</p>
             <p>Tổng quãng đường: $S = 9 + \dfrac{12}{1 - \frac{2}{3}} = 9 + 36 = 45\text{ m}$.</p>`)
      + quiz([
          { q: R`Số hạng tổng quát của cấp số cộng $(u_n)$ công sai $d$ là:`,
            opts: [R`$u_n = u_1 + nd$`, R`$u_n = u_1 + (n - 1)d$`, R`$u_n = u_1\cdot d^{n-1}$`, R`$u_n = \dfrac{n(u_1 + d)}{2}$`], correct: 1,
            explain: R`CSC: $u_n = u_1 + (n - 1)d$; còn CSN là $u_n = u_1\cdot q^{n-1}$.` },
          { q: R`Điều kiện để cấp số nhân lùi vô hạn có tổng $S = \dfrac{u_1}{1 - q}$ là:`,
            opts: [R`$q > 1$`, R`$q \ne 1$`, R`$|q| < 1$`, R`$q > 0$`], correct: 2,
            explain: R`Chỉ khi $|q| < 1$ thì $q^n \to 0$ và tổng $S = \dfrac{u_1}{1 - q}$.` }
        ], "Luyện nhớ Chương II · Dãy số & Cấp số")
  },

  {
    id: "chuong-3",
    title: "Chương III. Các số đặc trưng đo xu thế trung tâm (Mẫu ghép nhóm)",
    html: def("1. Các đại lượng cơ bản của bảng tần số ghép nhóm", R`<p>Cho mẫu số liệu ghép nhóm gồm $k$ nhóm $[a_1; a_2), [a_2; a_3), \dots, [a_k; a_{k+1})$ với tần số tương ứng $n_1, n_2, \dots, n_k$:</p>
        <ul>
          <li><b>Cỡ mẫu:</b> $N = n_1 + n_2 + \dots + n_k$.</li>
          <li><b>Giá trị đại diện của nhóm $[a_i; a_{i+1})$:</b> $c_i = \dfrac{a_i + a_{i+1}}{2}$.</li>
          <li><b>Số trung bình cộng:</b> $\bar{x} = \dfrac{n_1 c_1 + n_2 c_2 + \dots + n_k c_k}{N}$.</li>
        </ul>`)
      + def("2. Mốt ($M_o$), Trung vị ($M_e$) và Tứ phân vị ($Q_1, Q_2, Q_3$)", R`<ul>
          <li><b>Mốt $M_o$:</b> xác định nhóm chứa mốt $[u_m; u_{m+1})$ là nhóm có <b>tần số $n_m$ lớn nhất</b> (quy ước $n_0 = 0$, $n_{k+1} = 0$):</li>
        </ul>`)
      + formula(R`M_o = u_m + \frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}\cdot(u_{m+1} - u_m)`)
      + R`<ul>
          <li><b>Trung vị $M_e$ (cũng là $Q_2$):</b> tìm nhóm đầu tiên $[u_m; u_{m+1})$ có tần số tích lũy $\ge \dfrac{N}{2}$. Gọi $C = n_1 + \dots + n_{m-1}$ là tổng tần số các nhóm đứng trước nó:</li>
        </ul>`
      + formula(R`M_e = Q_2 = u_m + \frac{\frac{N}{2} - C}{n_m}\cdot(u_{m+1} - u_m)`)
      + R`<ul>
          <li><b>Tứ phân vị thứ nhất $Q_1$ và thứ ba $Q_3$:</b> hoàn toàn tương tự trung vị, chỉ thay $\dfrac{N}{2}$ lần lượt bằng $\dfrac{N}{4}$ (cho $Q_1$) và $\dfrac{3N}{4}$ (cho $Q_3$).</li>
        </ul>`
      + note(R`<b>Kiểm tra nhanh tránh bấm nhầm:</b> kết quả $M_o$ phải nằm trong nhóm chứa mốt $[u_m; u_{m+1})$, và $M_e$ phải nằm trong nhóm chứa trung vị. Nếu tính ra nằm ngoài khoảng đó là chắc chắn nhầm $C$ hoặc độ dài nhóm $h = u_{m+1} - u_m$!`)
      + ex(R`<b>Ví dụ 3.</b> Mẫu số liệu ghép nhóm có bảng: $[0;30): 12$, $[30;60): 24$, $[60;90): 30$, $[90;120): 20$, $[120;150): 12$, $[150;180): 2$. Tìm trung vị $M_e$ và mốt $M_o$.`,
           R`<p>Cỡ mẫu $N = 12 + 24 + 30 + 20 + 12 + 2 = 100 \Rightarrow \dfrac{N}{2} = 50$.</p>
             <p>Tần số tích lũy: $12;\ 36;\ 66 \ge 50 \Rightarrow$ nhóm chứa trung vị là $[60;90)$ với $C = 36,\ n_m = 30,\ h = 30$.</p>
             <p>$M_e = 60 + \dfrac{50 - 36}{30}\cdot 30 = 60 + 14 = 74$.</p>
             <p>Nhóm có tần số lớn nhất là $[60;90)$ ($n_3 = 30, n_2 = 24, n_4 = 20$): $M_o = 60 + \dfrac{30 - 24}{(30-24)+(30-20)}\cdot 30 = 60 + \dfrac{6}{16}\cdot 30 = 71{,}25$.</p>`)
      + quiz([
          { q: R`Trong công thức tính trung vị $M_e = u_m + \dfrac{\frac{N}{2} - C}{n_m}\cdot h$, chữ $C$ là gì?`,
            opts: [R`Tần số của nhóm chứa trung vị`, R`Tổng tần số của tất cả các nhóm đứng trước nhóm chứa trung vị`, R`Giá trị đại diện của nhóm chứa trung vị`, R`Cỡ mẫu của bảng số liệu`], correct: 1,
            explain: R`$C = n_1 + \dots + n_{m-1}$ là tần số tích lũy của nhóm liền trước nhóm chứa trung vị.` },
          { q: R`Để tính tứ phân vị thứ ba $Q_3$, ta thay $\dfrac{N}{2}$ trong công thức trung vị bằng:`,
            opts: [R`$\dfrac{N}{4}$`, R`$\dfrac{2N}{3}$`, R`$\dfrac{3N}{4}$`, R`$\dfrac{N}{3}$`], correct: 2,
            explain: R`$Q_1 \leftrightarrow \dfrac{N}{4}$, $Q_2 = M_e \leftrightarrow \dfrac{N}{2}$, $Q_3 \leftrightarrow \dfrac{3N}{4}$.` }
        ], "Luyện nhớ Chương III · Thống kê")
  },

  {
    id: "chuong-4",
    title: "Chương IV. Quan hệ song song trong không gian",
    html: def("1. Giao tuyến hai mặt phẳng & Giao điểm đường – mặt", R`<ul>
          <li><b>Tìm giao tuyến $(P) \cap (Q)$:</b>
            <br>– <i>Cách 1:</i> Tìm 2 điểm chung phân biệt $A, B \Rightarrow (P) \cap (Q) = AB$.
            <br>– <i>Cách 2 (định lí giao tuyến):</i> Tìm 1 điểm chung $S$ và hai đường thẳng $a \subset (P),\ b \subset (Q)$ sao cho $a \parallel b \Rightarrow$ giao tuyến đi qua $S$ và song song với $a, b$.</li>
          <li><b>Tìm giao điểm $d \cap (P)$:</b> Chọn mặt phẳng phụ $(Q) \supset d$, tìm giao tuyến $\Delta = (Q) \cap (P)$, khi đó $I = d \cap \Delta$ là giao điểm cần tìm.</li>
        </ul>`)
      + def("2. Ba quan hệ song song cốt lõi", R`<div class="tbl"><table>
          <thead><tr><th>Quan hệ</th><th>Cách chứng minh thường dùng nhất</th></tr></thead>
          <tbody>
            <tr><th>$a \parallel b$</th><td>Dùng đường trung bình, định lí Thales đảo trong tam giác, hình bình hành, hoặc tính chất bắc cầu ($a \parallel c$ và $b \parallel c$).</td></tr>
            <tr><th>$d \parallel (P)$</th><td>Chỉ ra $d \not\subset (P)$ và $d \parallel d'$ với một đường $d' \subset (P)$.</td></tr>
            <tr><th>$(P) \parallel (Q)$</th><td>Chỉ ra trong $(P)$ có hai đường thẳng <b>cắt nhau</b> $a, b$ cùng song song với $(Q)$ (ví dụ trong hình hộp: $(AB'D') \parallel (C'BD)$ vì $AB' \parallel DC'$ và $B'D' \parallel BD$).</td></tr>
          </tbody></table></div>`)
      + def("3. Phép chiếu song song & Định lí Thales trong không gian", R`<ul>
          <li><b>Phép chiếu song song</b> lên $(P)$ theo phương $\Delta$: hình chiếu của điểm $M$ là giao điểm $M'$ của đường thẳng qua $M$ song song với $\Delta$ với mặt phẳng $(P)$. (Ví dụ hình hộp $ABCD.A'B'C'D'$: chiếu $C'$ lên $(ABCD)$ theo phương $A'A$ được $C$ vì $C'C \parallel A'A$.)</li>
          <li><b>Định lí Thales trong không gian:</b> Ba mặt phẳng đôi một song song $(P) \parallel (Q) \parallel (R)$ chắn trên hai cát tuyến bất kì các đoạn thẳng tương ứng tỉ lệ:</li>
        </ul>`)
      + formula(R`\frac{AB}{A'B'} = \frac{BC}{B'C'} = \frac{AC}{A'C'}`)
      + `<div class="fig">${svgThalesPlanes()}</div>`
      + ex(R`<b>Ví dụ 4 (Dạng trọng tâm rất hay thi tự luận).</b> Cho hình chóp $S.ABCD$, $M, N$ lần lượt là trọng tâm $\triangle ABC$ và $\triangle SBC$. Chứng minh $MN \parallel (SAB)$.`,
           R`<p>Gọi $I$ là trung điểm $BC$.</p>
             <p>Vì $M$ là trọng tâm $\triangle ABC$ nên $M \in AI$ và $\dfrac{IM}{IA} = \dfrac{1}{3}$.</p>
             <p>Vì $N$ là trọng tâm $\triangle SBC$ nên $N \in SI$ và $\dfrac{IN}{IS} = \dfrac{1}{3}$.</p>
             <p>Trong $\triangle SIA$, ta có $\dfrac{IM}{IA} = \dfrac{IN}{IS} = \dfrac{1}{3} \Rightarrow MN \parallel SA$ (định lí Thales đảo).</p>
             <p>Vì $SA \subset (SAB)$ và $MN \not\subset (SAB)$ nên $MN \parallel (SAB)$.</p>`)
      + quiz([
          { q: R`Để chứng minh $(P) \parallel (Q)$, cần chỉ ra trong $(P)$ có hai đường thẳng <b>cắt nhau</b> thỏa mãn điều kiện nào?`,
            opts: [R`Cùng vuông góc với $(Q)$`, R`Cùng song song với $(Q)$`, R`Cùng cắt $(Q)$`, R`Một đường song song, một đường nằm trong $(Q)$`], correct: 1,
            explain: R`Hai đường thẳng cắt nhau $a, b \subset (P)$ cùng song song với $(Q) \Rightarrow (P) \parallel (Q)$.` },
          { q: R`Ba mặt phẳng $(P) \parallel (Q) \parallel (R)$ cắt hai cát tuyến tại $A, B, C$ và $A', B', C'$. Hệ thức định lí Thales đúng là:`,
            opts: [R`$\dfrac{AB}{A'B'} = \dfrac{BC}{B'C'} = \dfrac{AC}{A'C'}$`, R`$AB + BC = A'B' + B'C'$`, R`$\dfrac{AB}{BC} = \dfrac{A'C'}{B'C'}$`, R`$AB\cdot A'B' = BC\cdot B'C'$`], correct: 0,
            explain: R`Ba mặt phẳng song song chắn trên hai cát tuyến các đoạn thẳng tương ứng tỉ lệ.` }
        ], "Luyện nhớ Chương IV · Quan hệ song song")
  },

  {
    id: "chuong-5",
    title: "Chương V. Giới hạn và Hàm số liên tục",
    html: def("1. Giới hạn dãy số", R`<ul>
          <li>Các giới hạn cơ bản: $\lim\dfrac{1}{n^k} = 0$ ($k \in \mathbb{N}^*$); $\lim q^n = 0$ nếu $|q| < 1$; $\lim c = c$.</li>
          <li>Dạng phân thức $\dfrac{P(n)}{Q(n)}$: chia cả tử và mẫu cho lũy thừa bậc cao nhất của $n$ ở mẫu. (Cùng bậc $\Rightarrow$ tỉ số hai hệ số bậc cao nhất; bậc tử $<$ bậc mẫu $\Rightarrow 0$.)</li>
          <li>Dạng chứa lũy thừa $a^n, b^n$: chia tử và mẫu cho cơ số có trị tuyệt đối lớn nhất.</li>
        </ul>`)
      + def("2. Giới hạn hàm số & khử dạng vô định", R`<ul>
          <li>Thay $x = x_0$ trực tiếp nếu mẫu khác $0$.</li>
          <li><b>Dạng $\dfrac{0}{0}$ (đa thức):</b> phân tích tử và mẫu có nhân tử $(x - x_0)$ rồi rút gọn.</li>
          <li><b>Dạng $\dfrac{0}{0}$ (chứa căn):</b> nhân tử và mẫu với biểu thức liên hợp ($\sqrt{A} - B$ nhân với $\sqrt{A} + B$) để xuất hiện $(x - x_0)$.</li>
          <li><b>Khi $x \to \pm\infty$:</b> chia cho $x^k$ bậc cao nhất. Chú ý đưa $x$ vào căn: $\sqrt{x^2} = |x| = x$ khi $x \to +\infty$, và $\sqrt{x^2} = -x$ khi $x \to -\infty$.</li>
        </ul>`)
      + def("3. Hàm số liên tục", R`<p>Hàm số $y = f(x)$ xác định trên khoảng $K$ chứa $x_0$ được gọi là <b>liên tục tại $x_0$</b> nếu:</p>`)
      + formula(R`\lim_{x \to x_0} f(x) = f(x_0)`)
      + R`<ul>
          <li>Nếu hàm số cho bằng hai công thức $x > x_0$ và $x < x_0$, cần kiểm tra $\lim_{x \to x_0^+} f(x) = \lim_{x \to x_0^-} f(x) = f(x_0)$.</li>
          <li>Hàm đa thức liên tục trên $\mathbb{R}$; hàm phân thức hữu tỉ, lượng giác liên tục trên từng khoảng của tập xác định (gián đoạn tại các điểm làm mẫu bằng $0$).</li>
          <li><b>Chứng minh phương trình có nghiệm:</b> nếu $f(x)$ liên tục trên $[a; b]$ và $f(a)\cdot f(b) < 0$ thì phương trình $f(x) = 0$ có ít nhất một nghiệm thuộc $(a; b)$.</li>
        </ul>`
      + ex(R`<b>Ví dụ 5.</b> Tính $\lim_{x \to 2}\dfrac{1 - \sqrt{x - 1}}{2x - 4}$.`,
           R`<p>Dạng $\dfrac{0}{0}$ chứa căn. Nhân tử và mẫu với lượng liên hợp $(1 + \sqrt{x - 1})$:</p>
             <p>$\lim_{x \to 2}\dfrac{1 - (x - 1)}{2(x - 2)(1 + \sqrt{x - 1})}$ $= \lim_{x \to 2}\dfrac{-(x - 2)}{2(x - 2)(1 + \sqrt{x - 1})}$ $= \lim_{x \to 2}\dfrac{-1}{2(1 + \sqrt{x - 1})} = -\dfrac{1}{4}$.</p>`)
      + quiz([
          { q: R`Điều kiện để hàm số $y = f(x)$ liên tục tại điểm $x_0$ thuộc tập xác định là:`,
            opts: [R`$\lim_{x \to x_0} f(x) = 0$`, R`$\lim_{x \to x_0} f(x) = f(x_0)$`, R`$f(x_0) \ne 0$`, R`$\lim_{x \to +\infty} f(x) = f(x_0)$`], correct: 1,
            explain: R`Hàm số liên tục tại $x_0$ khi và chỉ khi $\lim_{x \to x_0} f(x) = f(x_0)$.` },
          { q: R`Nếu $f(x)$ liên tục trên $[a; b]$ và thỏa mãn điều kiện nào sau đây thì phương trình $f(x) = 0$ có ít nhất một nghiệm trong $(a; b)$?`,
            opts: [R`$f(a)\cdot f(b) > 0$`, R`$f(a) + f(b) = 0$`, R`$f(a)\cdot f(b) < 0$`, R`$f(a) = f(b)$`], correct: 2,
            explain: R`Khi $f(a)$ và $f(b)$ trái dấu ($f(a)\cdot f(b) < 0$), đồ thị liên tục bắt buộc phải cắt trục hoành ít nhất một lần trên $(a; b)$.` }
        ], "Luyện nhớ Chương V · Giới hạn & Liên tục")
  }
];

const SUMMARY = R`<p><b>Cấu trúc đề thi HKI chuẩn THPT Trần Phú – Hoàn Kiếm (90 phút · 10,0 điểm):</b></p>
<div class="tbl"><table>
  <thead><tr><th>Phần</th><th>Dạng câu hỏi</th><th>Số câu</th><th>Điểm</th><th>Thời gian gợi ý</th></tr></thead>
  <tbody>
    <tr><th>Phần I</th><td>Trắc nghiệm 4 lựa chọn (0,25đ/câu)</td><td>12 câu</td><td>3,0đ</td><td>15–20 phút</td></tr>
    <tr><th>Phần II</th><td>Trắc nghiệm Đúng/Sai 4 ý (1,0đ/câu)</td><td>2 câu</td><td>2,0đ</td><td>15 phút</td></tr>
    <tr><th>Phần III</th><td>Trắc nghiệm Trả lời ngắn (0,5đ/câu)</td><td>4 câu</td><td>2,0đ</td><td>15–20 phút</td></tr>
    <tr><th>Phần IV</th><td>Tự luận (PTLG, Giới hạn, Liên tục, Thực tế CS, Hình KG)</td><td>3 câu (6 ý)</td><td>3,0đ</td><td>35 phút</td></tr>
  </tbody></table></div>
<ul>
  <li><b>Thang điểm câu Đúng/Sai 4 ý:</b> đúng 1 ý = 0,1đ · 2 ý = 0,25đ · 3 ý = 0,5đ · 4 ý = 1,0đ. Hãy tính thật kỹ từng ý!</li>
  <li><b>Bấm máy kiểm tra:</b> dùng phím <code>CALC</code> với $x = x_0 + 10^{-6}$ để kiểm tra giới hạn; thử nghiệm $x$ vào phương trình lượng giác; kiểm tra lại tổng cỡ mẫu $N$ trước khi tính $M_e, Q_1, Q_3$.</li>
  <li>Học xong 5 chương trên, em làm 20 câu luyện nhanh ở tab <b>Bài tập</b>, rồi chuyển sang mục <a href="bai.html?b=de-thi-hk1"><b>Đề HKI (3 mã đề thi thử)</b></a> để bấm giờ 90 phút.</li>
</ul>`;

// ---------- BÀI TẬP LUYỆN NHANH 20 CÂU THEO 5 CHƯƠNG
const PARTS = [
  { id: "I",   title: "Ôn nhanh Chương I — Lượng giác",
    formula: R`Hàm chẵn: $\cos(-x)=\cos x$; $\cos 2\alpha = 1 - 2\sin^2\alpha$; $\sin x = 1 \iff x = \dfrac{\pi}{2} + k2\pi$; $\cos x = \cos\alpha \iff x = \pm\alpha + k2\pi$.`,
    recap: R`<b>Trọng tâm:</b> đường tròn lượng giác, tính chẵn/lẻ – tuần hoàn, công thức nhân đôi và phương trình lượng giác cơ bản.` },
  { id: "II",  title: "Ôn nhanh Chương II — Dãy số, CSC, CSN",
    formula: R`CSC: $u_n = u_1 + (n-1)d$. CSN: $u_n = u_1 q^{n-1}$, $S_n = u_1\dfrac{q^n - 1}{q - 1}$. CSN lùi vô hạn ($|q|<1$): $S = \dfrac{u_1}{1 - q}$.`,
    recap: R`<b>Trọng tâm:</b> tính tăng/giảm, số hạng tổng quát và tổng $S_n$ của CSC, CSN, bài toán thực tế.` },
  { id: "III", title: "Ôn nhanh Chương III — Mẫu số liệu ghép nhóm",
    formula: R`$c_i = \dfrac{a_i+a_{i+1}}{2}$; $M_o = u_m + \dfrac{n_m - n_{m-1}}{(n_m - n_{m-1})+(n_m - n_{m+1})}\cdot h$; $Q_k = u_m + \dfrac{\text{mốc} - C}{n_m}\cdot h$ ($\text{mốc}: \frac{N}{4}, \frac{N}{2}, \frac{3N}{4}$).`,
    recap: R`<b>Trọng tâm:</b> cỡ mẫu $N$, giá trị đại diện, số trung bình, mốt $M_o$, trung vị $M_e$ và tứ phân vị.` },
  { id: "IV",  title: "Ôn nhanh Chương IV — Quan hệ song song trong không gian",
    formula: R`Giao tuyến qua $S$ song song $a \parallel b$; $d \parallel (P)$ khi $d \parallel d' \subset (P)$; $(P) \parallel (Q)$ khi chứa $2$ đường cắt nhau cùng song song; Thales: $\dfrac{AB}{A'B'} = \dfrac{BC}{B'C'}$.`,
    recap: R`<b>Trọng tâm:</b> giao tuyến, song song trong hình hộp/hình chóp, phép chiếu song song và định lí Thales.` },
  { id: "V",   title: "Ôn nhanh Chương V — Giới hạn & Hàm số liên tục",
    formula: R`Chia bậc cao nhất của $n$; khử $\dfrac{0}{0}$ bằng phân tích nhân tử hoặc nhân liên hợp $\sqrt{A} \pm B$; liên tục tại $x_0 \iff \lim_{x \to x_0} f(x) = f(x_0)$.`,
    recap: R`<b>Trọng tâm:</b> giới hạn dãy số, tổng CSN lùi vô hạn, khử dạng $\frac{0}{0}$ và điều kiện liên tục tại $x_0$.` }
];

const QS = [
  // ---------- CHƯƠNG I
  { id: "c1_1", part: "I", lv: "de", type: "mc", correct: 1,
    text: R`Trong các hàm số sau, hàm số nào là <b>hàm số chẵn</b>?`,
    opts: [R`$y = \sin x$`, R`$y = \cos x$`, R`$y = \tan x$`, R`$y = \cot x$`],
    hint: R`Hàm chẵn thỏa mãn $f(-x) = f(x)$ với mọi $x$ thuộc tập xác định.`,
    sol: [R`Ta có $\cos(-x) = \cos x$ với mọi $x \in \mathbb{R}$, nên $y = \cos x$ là hàm số chẵn.`, R`Ba hàm $\sin x, \tan x, \cot x$ đều là hàm số lẻ.`] },
  { id: "c1_2", part: "I", lv: "de", type: "mc", correct: 2,
    text: R`Nghiệm của phương trình $\sin x = 1$ là:`,
    opts: [R`$x = \dfrac{\pi}{2} + k\pi\ (k \in \mathbb{Z})$`, R`$x = k2\pi\ (k \in \mathbb{Z})$`, R`$x = \dfrac{\pi}{2} + k2\pi\ (k \in \mathbb{Z})$`, R`$x = -\dfrac{\pi}{2} + k2\pi\ (k \in \mathbb{Z})$`],
    hint: R`Trên đường tròn lượng giác, chỉ có đúng một điểm có tung độ bằng $1$.`,
    sol: [R`Điểm trên đường tròn lượng giác có tung độ $\sin x = 1$ ứng với góc $\dfrac{\pi}{2}$.`, R`Do đó $x = \dfrac{\pi}{2} + k2\pi\ (k \in \mathbb{Z})$.`] },
  { id: "c1_3", part: "I", lv: "vua", type: "num", ans: 0.28, tol: 0.005, show: "0,28", label: "$\\cos 2\\alpha =$",
    text: R`Cho $\sin\alpha = \dfrac{3}{5}$. Tính $\cos 2\alpha$. (Viết dưới dạng số thập phân hoặc phân số.)`,
    hint: R`Dùng công thức nhân đôi $\cos 2\alpha = 1 - 2\sin^2\alpha$.`,
    sol: [R`$\cos 2\alpha = 1 - 2\sin^2\alpha = 1 - 2\cdot\left(\dfrac{3}{5}\right)^2 = 1 - \dfrac{18}{25} = \dfrac{7}{25} = 0{,}28$.`] },
  { id: "c1_4", part: "I", lv: "vua", type: "num", ans: 4, label: "Số nghiệm:", unit: "nghiệm",
    text: R`Phương trình $\cos 2x = \dfrac{1}{2}$ có bao nhiêu nghiệm thuộc đoạn $[0; 2\pi]$?`,
    hint: R`Giải $2x = \pm\dfrac{\pi}{3} + k2\pi \Rightarrow x = \pm\dfrac{\pi}{6} + k\pi$, rồi đếm các giá trị $k \in \mathbb{Z}$ để $0 \le x \le 2\pi$.`,
    sol: [R`$\cos 2x = \dfrac{1}{2} = \cos\dfrac{\pi}{3} \iff 2x = \pm\dfrac{\pi}{3} + k2\pi \iff x = \pm\dfrac{\pi}{6} + k\pi\ (k \in \mathbb{Z})$.`,
          R`Nhánh $x = \dfrac{\pi}{6} + k\pi \in [0; 2\pi]$ cho $k \in \{0; 1\}$ (2 nghiệm: $\dfrac{\pi}{6}, \dfrac{7\pi}{6}$).`,
          R`Nhánh $x = -\dfrac{\pi}{6} + k\pi \in [0; 2\pi]$ cho $k \in \{1; 2\}$ (2 nghiệm: $\dfrac{5\pi}{6}, \dfrac{11\pi}{6}$).`,
          R`Tổng cộng có $4$ nghiệm.`] },

  // ---------- CHƯƠNG II
  { id: "c2_1", part: "II", lv: "de", type: "mc", correct: 0,
    text: R`Dãy số $(u_n)$ nào sau đây là <b>dãy số tăng</b>?`,
    opts: [R`$u_n = \dfrac{2n - 1}{n + 1}$`, R`$u_n = \dfrac{n + 3}{n + 1}$`, R`$u_n = -3n + 4$`, R`$u_n = \left(\dfrac{1}{2}\right)^n$`],
    hint: R`Tách phần nguyên các phân thức: $\dfrac{2n - 1}{n + 1} = 2 - \dfrac{3}{n + 1}$.`,
    sol: [R`$u_n = \dfrac{2n - 1}{n + 1} = 2 - \dfrac{3}{n + 1}$. Khi $n$ tăng, $\dfrac{3}{n+1}$ giảm nên $u_n$ tăng.`,
          R`Ba dãy còn lại đều giảm: $\dfrac{n+3}{n+1} = 1 + \dfrac{2}{n+1}$ giảm; $-3n+4$ giảm; $(1/2)^n$ giảm.`] },
  { id: "c2_2", part: "II", lv: "de", type: "num", ans: 38, label: "$u_{10} =$",
    text: R`Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và công sai $d = 4$. Tính $u_{10}$.`,
    hint: R`Áp dụng $u_n = u_1 + (n - 1)d$.`,
    sol: [R`$u_{10} = u_1 + 9d = 2 + 9\cdot 4 = 38$.`] },
  { id: "c2_3", part: "II", lv: "vua", type: "tf",
    text: R`Cho cấp số nhân $(u_n)$ có $u_1 = 3$ và công bội $q = 2$. Xét tính đúng, sai của các khẳng định sau:`,
    items: [
      { text: R`Ba số hạng đầu của cấp số nhân là $3;\ 6;\ 12$.`, ans: true },
      { text: R`Số hạng thứ $6$ là $u_6 = 192$.`, ans: false },
      { text: R`Tổng $5$ số hạng đầu là $S_5 = 93$.`, ans: true },
      { text: R`Số hạng tổng quát là $u_n = 3\cdot 2^{n-1}$.`, ans: true }
    ],
    hint: R`Tính bằng $u_n = u_1 q^{n-1}$ và $S_n = u_1\dfrac{q^n - 1}{q - 1}$.`,
    sol: [R`<b>a) Đúng:</b> $u_1 = 3,\ u_2 = 6,\ u_3 = 12$.`,
          R`<b>b) Sai:</b> $u_6 = 3\cdot 2^5 = 3\cdot 32 = 96 \ne 192$.`,
          R`<b>c) Đúng:</b> $S_5 = 3\cdot\dfrac{2^5 - 1}{2 - 1} = 3\cdot 31 = 93$.`,
          R`<b>d) Đúng:</b> $u_n = u_1\cdot q^{n-1} = 3\cdot 2^{n-1}$.`] },
  { id: "c2_4", part: "II", lv: "vua", type: "num", ans: 48, label: "Tổng quãng đường:", unit: "m",
    text: R`Một quả bóng được thả rơi từ độ cao $12\text{ m}$. Mỗi lần chạm đất, bóng nảy lên bằng $\dfrac{3}{5}$ độ cao lần rơi trước. Tính tổng quãng đường bóng đi được đến khi dừng hẳn.`,
    hint: R`Quãng đường $= 12 + 2\cdot\dfrac{u_1}{1 - q}$ với $u_1 = 12\cdot\dfrac{3}{5}$ và $q = \dfrac{3}{5}$.`,
    sol: [R`Lần rơi đầu đi được $12\text{ m}$. Các lần nảy – rơi tiếp theo có độ cao lần đầu $h_1 = 12\cdot\dfrac{3}{5} = 7{,}2\text{ m}$, công bội $q = \dfrac{3}{5}$.`,
          R`Tổng quãng đường: $S = 12 + 2\cdot\dfrac{7{,}2}{1 - 0{,}6} = 12 + 2\cdot 18 = 48\text{ m}$.`] },

  // ---------- CHƯƠNG III
  { id: "c3_1", part: "III", lv: "de", type: "mc", correct: 2,
    text: R`<p>Khảo sát chiều cao (cm) của học sinh một lớp thu được bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Chiều cao (cm)</th><td>$[150;155)$</td><td>$[155;160)$</td><td>$[160;165)$</td><td>$[165;170)$</td><td>$[170;175)$</td></tr>
        <tr><th>Số học sinh</th><td>4</td><td>10</td><td>16</td><td>8</td><td>2</td></tr>
      </table></div>
      <p>Giá trị đại diện của nhóm $[160;165)$ và cỡ mẫu $N$ lần lượt là:</p>`,
    opts: [R`$160$ và $40$`, R`$162{,}5$ và $38$`, R`$162{,}5$ và $40$`, R`$165$ và $40$`],
    hint: R`Giá trị đại diện là trung bình cộng hai đầu mút; cỡ mẫu là tổng các tần số.`,
    sol: [R`Giá trị đại diện của $[160;165)$ là $\dfrac{160 + 165}{2} = 162{,}5$.`,
          R`Cỡ mẫu $N = 4 + 10 + 16 + 8 + 2 = 40$.`] },
  { id: "c3_2", part: "III", lv: "vua", type: "num", ans: 162.14, tol: 0.02, show: "162,14", label: "$M_o \\approx$", unit: "cm",
    text: R`Với bảng chiều cao ở Câu 9, tính mốt $M_o$ của mẫu số liệu (làm tròn đến hàng phần trăm).`,
    hint: R`Nhóm chứa mốt là $[160;165)$ có $n_m = 16$, hai tần số kề là $10$ và $8$, độ dài nhóm $5$.`,
    sol: [R`Nhóm chứa mốt $[160;165)$ có $n_3 = 16,\ n_2 = 10,\ n_4 = 8,\ h = 5$.`,
          R`$M_o = 160 + \dfrac{16 - 10}{(16 - 10) + (16 - 8)}\cdot 5 = 160 + \dfrac{6}{14}\cdot 5 = 160 + \dfrac{15}{7} \approx 162{,}14$.`] },
  { id: "c3_3", part: "III", lv: "vua", type: "num", ans: 161.88, tol: 0.02, show: "161,88", label: "$M_e \\approx$", unit: "cm",
    text: R`Với bảng chiều cao ở Câu 9, tính trung vị $M_e$ của mẫu số liệu (làm tròn đến hàng phần trăm).`,
    hint: R`$N/2 = 20$. Tích lũy: $4;\ 14;\ 30 \ge 20 \Rightarrow$ nhóm $[160;165)$ với $C = 14$.`,
    sol: [R`$\dfrac{N}{2} = 20$. Nhóm chứa trung vị là $[160;165)$ với $C = 4 + 10 = 14,\ n_m = 16,\ h = 5$.`,
          R`$M_e = 160 + \dfrac{20 - 14}{16}\cdot 5 = 160 + \dfrac{15}{8} = 161{,}875 \approx 161{,}88$.`] },
  { id: "c3_4", part: "III", lv: "vua", type: "num", ans: 158, tol: 0.01, show: "158", label: "$Q_1 =$", unit: "cm",
    text: R`Với bảng chiều cao ở Câu 9, tính tứ phân vị thứ nhất $Q_1$ của mẫu số liệu.`,
    hint: R`$\dfrac{N}{4} = 10$. Tích lũy: $4;\ 14 \ge 10 \Rightarrow$ nhóm $[155;160)$ với $C = 4,\ n_m = 10$.`,
    sol: [R`$\dfrac{N}{4} = 10$. Nhóm chứa $Q_1$ là $[155;160)$ với $C = 4,\ n_m = 10,\ h = 5$.`,
          R`$Q_1 = 155 + \dfrac{10 - 4}{10}\cdot 5 = 155 + 3 = 158$.`] },

  // ---------- CHƯƠNG IV
  { id: "c4_1", part: "IV", lv: "de", type: "mc", correct: 1,
    text: R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là:`,
    opts: [R`Đường thẳng qua $S$ và song song với $AD$`, R`Đường thẳng qua $S$ và song song với $AB$`, R`Đường thẳng $SO$ ($O = AC \cap BD$)`, R`Đường thẳng qua $S$ và song song với $AC$`],
    hint: R`Hai mặt phẳng có điểm chung $S$ và chứa hai cạnh đối $AB \parallel CD$.`,
    sol: [R`Ta có $S \in (SAB) \cap (SCD)$, $AB \subset (SAB)$, $CD \subset (SCD)$ và $AB \parallel CD$.`,
          R`Suy ra giao tuyến của $(SAB)$ và $(SCD)$ là đường thẳng đi qua $S$ và song song với $AB$ (và $CD$).`] },
  { id: "c4_2", part: "IV", lv: "de", type: "mc", correct: 2,
    text: R`Cho hình hộp $ABCD.A'B'C'D'$. Hình chiếu song song của điểm $B'$ lên mặt phẳng $(ABCD)$ theo phương $AA'$ là điểm nào?`,
    opts: [R`Điểm $A$`, R`Điểm $C$`, R`Điểm $B$`, R`Điểm $D$`],
    hint: R`Đường thẳng qua $B'$ song song với $AA'$ chính là cạnh bên nào của hình hộp?`,
    sol: [R`Trong hình hộp, các cạnh bên song song nhau nên $B'B \parallel AA'$.`,
          R`Mà $B \in (ABCD)$ nên hình chiếu của $B'$ lên $(ABCD)$ theo phương $AA'$ là điểm $B$.`] },
  { id: "c4_3", part: "IV", lv: "vua", type: "mc", correct: 0,
    text: R`Cho hình hộp $ABCD.A'B'C'D'$. Khẳng định nào sau đây <b>đúng</b>?`,
    opts: [R`$(BDA') \parallel (B'D'C)$`, R`$(BDA') \parallel (A'C'C)$`, R`$(AB'C) \parallel (A'BD)$`, R`$(ABB'A') \parallel (ADD'A')$`],
    hint: R`Kiểm tra hai cặp đường thẳng cắt nhau tương ứng song song trong hai mặt phẳng.`,
    sol: [R`Trong hình hộp: $BD \parallel B'D'$ và $BA' \parallel CD'$ (do $BA'D'C$ là hình bình hành).`,
          R`Hai đường thẳng cắt nhau $BD, BA' \subset (BDA')$ lần lượt song song với $B'D', CD' \subset (B'D'C)$, nên $(BDA') \parallel (B'D'C)$.`] },
  { id: "c4_4", part: "IV", lv: "vua", type: "num", ans: 48, label: "$B'C' =$", unit: "cm",
    text: R`Ba mặt phẳng $(P), (Q), (R)$ đôi một song song cắt hai cát tuyến $d, d'$ lần lượt tại $A, B, C$ và $A', B', C'$. Biết $AB = 24\text{ cm}$, $BC = 36\text{ cm}$ và $A'B' = 32\text{ cm}$. Tính độ dài $B'C'$.`,
    hint: R`Áp dụng định lí Thales trong không gian: $\dfrac{AB}{A'B'} = \dfrac{BC}{B'C'}$.`,
    sol: [R`Theo định lí Thales trong không gian: $\dfrac{AB}{A'B'} = \dfrac{BC}{B'C'}$.`,
          R`Thay số: $\dfrac{24}{32} = \dfrac{36}{B'C'} \Rightarrow B'C' = \dfrac{36\cdot 32}{24} = 48\text{ cm}$.`] },

  // ---------- CHƯƠNG V
  { id: "c5_1", part: "V", lv: "de", type: "num", ans: 2, label: "Giới hạn:",
    text: R`Tính giới hạn $\lim_{n \to +\infty}\dfrac{4n^2 - 3n + 1}{2n^2 + 5}$.`,
    hint: R`Chia cả tử và mẫu cho $n^2$.`,
    sol: [R`$\lim_{n \to +\infty}\dfrac{4n^2 - 3n + 1}{2n^2 + 5} = \lim_{n \to +\infty}\dfrac{4 - \frac{3}{n} + \frac{1}{n^2}}{2 + \frac{5}{n^2}} = \dfrac{4}{2} = 2$.`] },
  { id: "c5_2", part: "V", lv: "vua", type: "num", ans: 5, label: "Giới hạn:",
    text: R`Tính giới hạn $\lim_{x \to 3}\dfrac{x^2 - x - 6}{x - 3}$.`,
    hint: R`Phân tích tử thức thành $(x - 3)(x + 2)$ rồi rút gọn.`,
    sol: [R`$\lim_{x \to 3}\dfrac{x^2 - x - 6}{x - 3} = \lim_{x \to 3}\dfrac{(x - 3)(x + 2)}{x - 3} = \lim_{x \to 3}(x + 2) = 5$.`] },
  { id: "c5_3", part: "V", lv: "vua", type: "num", ans: 0.25, show: "1/4", label: "Giới hạn:",
    text: R`Tính giới hạn $\lim_{x \to 1}\dfrac{\sqrt{x + 3} - 2}{x - 1}$. (Có thể nhập phân số.)`,
    hint: R`Nhân tử và mẫu với lượng liên hợp $\sqrt{x + 3} + 2$.`,
    sol: [R`$\lim_{x \to 1}\dfrac{(x + 3) - 4}{(x - 1)(\sqrt{x + 3} + 2)} = \lim_{x \to 1}\dfrac{1}{\sqrt{x + 3} + 2} = \dfrac{1}{2 + 2} = \dfrac{1}{4}$.`] },
  { id: "c5_4", part: "V", lv: "vua", type: "num", ans: 7, label: "$m =$",
    text: R`Tìm giá trị của tham số $m$ để hàm số $f(x) = \begin{cases} \dfrac{x^2 - 9}{x - 3} & \text{khi } x \ne 3 \\ m - 1 & \text{khi } x = 3 \end{cases}$ liên tục tại $x_0 = 3$.`,
    hint: R`Hàm liên tục tại $x_0 = 3$ khi $\lim_{x \to 3} f(x) = f(3)$.`,
    sol: [R`Ta có $f(3) = m - 1$ và $\lim_{x \to 3} f(x) = \lim_{x \to 3}\dfrac{(x - 3)(x + 3)}{x - 3} = \lim_{x \to 3}(x + 3) = 6$.`,
          R`Để hàm liên tục tại $x_0 = 3$: $m - 1 = 6 \iff m = 7$.`] }
];

window.LESSON = {
  parts: PARTS,
  questions: QS,
  theory: THEORY,
  summary: SUMMARY,
  intro: `Hệ thống ngắn gọn toàn bộ kiến thức <b>5 chương Học kì I</b> theo đề cương THPT Trần Phú – Hoàn Kiếm, kèm <b>20 câu luyện nhanh</b> (4 câu/chương) để khởi động trước khi làm 3 đề thi thử.`
};
})();
