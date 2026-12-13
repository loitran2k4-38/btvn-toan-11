// Đề kiểm tra Học kì I — 3 mã đề chuẩn cấu trúc THPT Trần Phú – Hoàn Kiếm (2026–2027)
// 90 phút · 10,0 điểm: 12 TN (3đ) + 2 Đúng/Sai (2đ) + 4 Trả lời ngắn (2đ) + 3 Tự luận (3đ)
(function () {
const R = String.raw;

// ---------- HÌNH VẼ SVG DÙNG CHUNG CHO CÁC ĐỀ
function svgUnitCircle() {
  return `<svg width="210" height="190" viewBox="0 0 210 190" role="img" aria-label="Đường tròn lượng giác với điểm M(x; y) biểu diễn góc alpha">
    <defs><marker id="arrA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 2 L9 5 L1 8 z" fill="currentColor"/></marker></defs>
    <g style="color:var(--muted)">
      <line class="axis" x1="18" y1="98" x2="196" y2="98" marker-end="url(#arrA)"/>
      <line class="axis" x1="102" y1="180" x2="102" y2="12" marker-end="url(#arrA)"/>
    </g>
    <circle class="solid" cx="102" cy="98" r="62"/>
    <line class="hl" x1="102" y1="98" x2="146" y2="54"/>
    <path class="hl" d="M 122 98 A 20 20 0 0 0 116 84"/>
    <circle class="pt" cx="146" cy="54" r="3.6"/>
    <circle class="pt-ink" cx="102" cy="98" r="2.4"/>
    <text class="lbl" x="190" y="112">x</text>
    <text class="lbl" x="108" y="20">y</text>
    <text class="lbl-muted" x="88" y="113">O</text>
    <text class="lbl-accent" x="150" y="48">M(x; y)</text>
    <text class="lbl-accent" x="125" y="90">α</text>
  </svg>`;
}

// Hình hộp ABCD.A'B'C'D' (đáy trên A'B'C'D' hoặc đáy dưới A'B'C'D')
function svgBoxTopPrime() {
  // Đáy dưới ABCD, đáy trên A'B'C'D' (chuẩn cho chiếu lên (ABCD))
  return `<svg width="250" height="185" viewBox="0 0 250 185" role="img" aria-label="Hình hộp ABCD.A'B'C'D'">
    <!-- Cạnh khuất -->
    <line class="dash" x1="36" y1="160" x2="88" y2="124"/>
    <line class="dash" x1="88" y1="124" x2="212" y2="124"/>
    <line class="dash" x1="88" y1="124" x2="108" y2="30"/>
    <!-- Đáy dưới thấy -->
    <line class="solid" x1="36" y1="160" x2="160" y2="160"/>
    <line class="solid" x1="160" y1="160" x2="212" y2="124"/>
    <!-- Đáy trên A'B'C'D' -->
    <polygon class="solid" points="56,66 180,66 232,30 108,30"/>
    <!-- Cạnh bên thấy -->
    <line class="solid" x1="36" y1="160" x2="56" y2="66"/>
    <line class="solid" x1="160" y1="160" x2="180" y2="66"/>
    <line class="solid" x1="212" y1="124" x2="232" y2="30"/>
    <text class="lbl" x="22" y="164">A</text>
    <text class="lbl" x="163" y="174">B</text>
    <text class="lbl" x="217" y="129">C</text>
    <text class="lbl" x="75" y="121">D</text>
    <text class="lbl" x="39" y="65">A'</text>
    <text class="lbl" x="184" y="74">B'</text>
    <text class="lbl" x="234" y="29">C'</text>
    <text class="lbl" x="104" y="22">D'</text>
  </svg>`;
}

function svgBoxBottomPrime() {
  // Đáy trên ABCD, đáy dưới A'B'C'D' (khớp hình Câu 7 đề cương)
  return `<svg width="245" height="185" viewBox="0 0 245 185" role="img" aria-label="Hình hộp ABCD.A'B'C'D'">
    <line class="dash" x1="66" y1="30" x2="86" y2="124"/>
    <line class="dash" x1="50" y1="160" x2="86" y2="124"/>
    <line class="dash" x1="86" y1="124" x2="210" y2="124"/>
    <polygon class="solid" points="30,66 154,66 190,30 66,30"/>
    <line class="solid" x1="30" y1="66" x2="50" y2="160"/>
    <line class="solid" x1="154" y1="66" x2="174" y2="160"/>
    <line class="solid" x1="190" y1="30" x2="210" y2="124"/>
    <line class="solid" x1="50" y1="160" x2="174" y2="160"/>
    <line class="solid" x1="174" y1="160" x2="210" y2="124"/>
    <text class="lbl" x="16" y="70">A</text>
    <text class="lbl" x="58" y="23">B</text>
    <text class="lbl" x="193" y="26">C</text>
    <text class="lbl" x="142" y="60">D</text>
    <text class="lbl" x="38" y="176">A'</text>
    <text class="lbl" x="88" y="140">B'</text>
    <text class="lbl" x="214" y="128">C'</text>
    <text class="lbl" x="172" y="176">D'</text>
  </svg>`;
}

function svgPyramidParallelogram() {
  return `<svg width="235" height="190" viewBox="0 0 235 190" role="img" aria-label="Hình chóp S.ABCD có đáy ABCD là hình bình hành">
    <line class="dash" x1="84" y1="22" x2="88" y2="122"/>
    <line class="dash" x1="40" y1="170" x2="88" y2="122"/>
    <line class="dash" x1="88" y1="122" x2="204" y2="122"/>
    <line class="solid" x1="40" y1="170" x2="156" y2="170"/>
    <line class="solid" x1="156" y1="170" x2="204" y2="122"/>
    <line class="solid" x1="84" y1="22" x2="40" y2="170"/>
    <line class="solid" x1="84" y1="22" x2="156" y2="170"/>
    <line class="solid" x1="84" y1="22" x2="204" y2="122"/>
    <circle class="pt-ink" cx="84" cy="22" r="2.6"/>
    <circle class="pt-ink" cx="88" cy="122" r="2.4"/>
    <circle class="pt-ink" cx="204" cy="122" r="2.4"/>
    <circle class="pt-ink" cx="156" cy="170" r="2.4"/>
    <circle class="pt-ink" cx="40" cy="170" r="2.4"/>
    <text class="lbl" x="80" y="15">S</text>
    <text class="lbl" x="72" y="126">A</text>
    <text class="lbl" x="208" y="125">B</text>
    <text class="lbl" x="160" y="175">C</text>
    <text class="lbl" x="24" y="174">D</text>
  </svg>`;
}

function svgThalesShelf() {
  return `<svg width="245" height="190" viewBox="0 0 245 190" role="img" aria-label="Kệ 3 tầng song song ABCD, IJKL và EFGH">
    <!-- Đường khuất đáy và cạnh BF -->
    <line class="dash" x1="42" y1="166" x2="90" y2="144"/>
    <line class="dash" x1="90" y1="144" x2="208" y2="144"/>
    <line class="dash" x1="90" y1="144" x2="96" y2="28"/>
    <!-- Đường khuất tầng giữa IJKL -->
    <line class="dash" x1="49" y1="100" x2="93" y2="78"/>
    <line class="dash" x1="93" y1="78" x2="191" y2="78"/>
    <!-- Tầng trên EFGH -->
    <polygon class="solid" points="56,48 144,48 174,28 96,28"/>
    <!-- Tầng giữa IJKL thấy -->
    <polyline class="hl" points="49,100 156,100 191,78"/>
    <!-- Tầng dưới ABCD thấy -->
    <polyline class="solid" points="42,166 168,166 208,144"/>
    <!-- Cạnh bên thấy -->
    <line class="solid" x1="42" y1="166" x2="56" y2="48"/>
    <line class="solid" x1="168" y1="166" x2="144" y2="48"/>
    <line class="solid" x1="208" y1="144" x2="174" y2="28"/>
    <!-- Nhãn -->
    <text class="lbl" x="28" y="170">A</text>
    <text class="lbl" x="78" y="156">B</text>
    <text class="lbl" x="213" y="148">C</text>
    <text class="lbl" x="169" y="180">D</text>
    <text class="lbl" x="42" y="49">E</text>
    <text class="lbl" x="92" y="21">F</text>
    <text class="lbl" x="176" y="24">G</text>
    <text class="lbl" x="145" y="42">H</text>
    <text class="lbl-accent" x="35" y="103">I</text>
    <text class="lbl-accent" x="79" y="81">J</text>
    <text class="lbl-accent" x="196" y="81">K</text>
    <text class="lbl-accent" x="144" y="114">L</text>
  </svg>`;
}

function svgPyramidTrapezoid() {
  return `<svg width="245" height="195" viewBox="0 0 245 195" role="img" aria-label="Hình chóp S.ABCD có đáy ABCD là hình thang">
    <line class="dash" x1="90" y1="22" x2="72" y2="124"/>
    <line class="dash" x1="34" y1="174" x2="72" y2="124"/>
    <line class="dash" x1="72" y1="124" x2="156" y2="124"/>
    <line class="solid" x1="34" y1="174" x2="210" y2="174"/>
    <line class="solid" x1="210" y1="174" x2="156" y2="124"/>
    <line class="solid" x1="90" y1="22" x2="34" y2="174"/>
    <line class="solid" x1="90" y1="22" x2="210" y2="174"/>
    <line class="solid" x1="90" y1="22" x2="156" y2="124"/>
    <text class="lbl" x="86" y="15">S</text>
    <text class="lbl" x="20" y="178">A</text>
    <text class="lbl" x="57" y="126">B</text>
    <text class="lbl" x="160" y="126">C</text>
    <text class="lbl" x="214" y="178">D</text>
  </svg>`;
}

const PARTS = [
  { id: "I",   title: "Trắc nghiệm nhiều phương án lựa chọn (3,0 điểm)",
    recap: R`<b>12 câu × 0,25đ.</b> Mỗi câu chỉ chọn đúng một phương án A, B, C hoặc D.` },
  { id: "II",  title: "Trắc nghiệm Đúng/Sai (2,0 điểm)",
    recap: R`<b>2 câu × 1,0đ.</b> Mỗi câu gồm 4 ý a, b, c, d. Thang điểm chuẩn mỗi câu: đúng 1 ý <b>0,1đ</b> · 2 ý <b>0,25đ</b> · 3 ý <b>0,5đ</b> · 4 ý <b>1,0đ</b>.` },
  { id: "III", title: "Trắc nghiệm Trả lời ngắn (2,0 điểm)",
    recap: R`<b>4 câu × 0,5đ.</b> Tính ra nháp và điền kết quả số (có thể dùng dấu phẩy thập phân hoặc phân số).` },
  { id: "IV",  title: "Tự luận (3,0 điểm)",
    recap: R`<b>3 câu × 1,0đ (6 ý × 0,5đ).</b> Giải chi tiết ra giấy trước, sau đó bấm mở lời giải chuẩn để đối chiếu và tự chấm từng ý.` }
];

// ============================================================================
// ĐỀ 1 — BÁM SÁT ĐỀ THAM KHẢO TRONG ĐỀ CƯƠNG THPT TRẦN PHÚ – HOÀN KIẾM 2026–2027
// ============================================================================
const QS1 = [
  // ---------- PHẦN I (12 câu x 0,25đ)
  { id: "p1_1", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0,
    text: R`Nghiệm của phương trình $\cos x = 1$ là:`,
    opts: [R`$x = k2\pi,\ k \in \mathbb{Z}$`, R`$x = \pi + k2\pi,\ k \in \mathbb{Z}$`, R`$x = k\pi,\ k \in \mathbb{Z}$`, R`$x = \dfrac{\pi}{2} + k2\pi,\ k \in \mathbb{Z}$`],
    hint: R`Trên đường tròn lượng giác, hoành độ bằng $1$ tại điểm gốc $A(1;0)$.`,
    sol: [R`$\cos x = 1 \iff x = k2\pi\ (k \in \mathbb{Z})$.`] },

  { id: "p1_2", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1, fig: svgUnitCircle,
    text: R`Giả sử $M(x; y)$ là điểm biểu diễn cho góc lượng giác có số đo $\alpha$ như hình vẽ bên dưới. Khẳng định nào sau đây đúng?`,
    opts: [R`$\sin\alpha = x$`, R`$\sin\alpha = y$`, R`$\sin\alpha = \dfrac{x}{y}$`, R`$\sin\alpha = \dfrac{y}{x}$`],
    hint: R`Trục tung $Oy$ là trục $\sin$, trục hoành $Ox$ là trục $\cos$.`,
    sol: [R`Theo định nghĩa giá trị lượng giác trên đường tròn lượng giác: $\cos\alpha = x$ và $\sin\alpha = y$.`] },

  { id: "p1_3", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0,
    text: R`Trong các dãy số $(u_n)$ cho bởi công thức của số hạng tổng quát $u_n$ dưới đây, dãy số nào là dãy số tăng?`,
    opts: [R`$u_n = \dfrac{n - 2}{n + 1}$`, R`$u_n = -2n + 5$`, R`$u_n = \dfrac{1}{n}$`, R`$u_n = -n^2$`],
    hint: R`Tách $u_n = \dfrac{n - 2}{n + 1} = 1 - \dfrac{3}{n + 1}$ rồi nhận xét khi $n$ tăng.`,
    sol: [R`$u_n = \dfrac{n - 2}{n + 1} = 1 - \dfrac{3}{n + 1}$. Khi $n$ tăng, $\dfrac{3}{n + 1}$ giảm nên $u_n$ tăng.`,
          R`Ba dãy còn lại đều giảm: $-2n + 5$, $\dfrac{1}{n}$ và $-n^2$ đều giảm khi $n$ tăng.`] },

  { id: "p1_4", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 3,
    text: R`Cấp số nhân $(u_n)$ có số hạng tổng quát là $u_n = \dfrac{3}{5}\cdot 2^{n-1},\ n \in \mathbb{N}^*$. Số hạng đầu tiên và công bội của cấp số nhân đó là:`,
    opts: [R`$u_1 = \dfrac{6}{5},\ q = 2$`, R`$u_1 = \dfrac{3}{5},\ q = -2$`, R`$u_1 = \dfrac{6}{5},\ q = -2$`, R`$u_1 = \dfrac{3}{5},\ q = 2$`],
    hint: R`Đối chiếu trực tiếp với công thức $u_n = u_1\cdot q^{n-1}$.`,
    sol: [R`Thay $n = 1$: $u_1 = \dfrac{3}{5}\cdot 2^0 = \dfrac{3}{5}$.`,
          R`Công bội $q = \dfrac{u_{n+1}}{u_n} = 2$.`] },

  { id: "p1_5", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0,
    text: R`<p>Khảo sát về thời gian tập thể dục của một số học sinh khối 11 được cho ở bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian (phút)</th><td>$[0;20)$</td><td>$[20;40)$</td><td>$[40;60)$</td><td>$[60;80)$</td><td>$[80;100)$</td></tr>
        <tr><th>Số học sinh</th><td>5</td><td>9</td><td>12</td><td>10</td><td>6</td></tr>
      </table></div>
      <p>Giá trị đại diện của nhóm $[40;60)$ là:</p>`,
    opts: [R`$50$`, R`$40$`, R`$30$`, R`$20$`],
    hint: R`Giá trị đại diện của nhóm $[a; b)$ là $\dfrac{a + b}{2}$.`,
    sol: [R`Giá trị đại diện của nhóm $[40;60)$ là $\dfrac{40 + 60}{2} = 50$.`] },

  { id: "p1_6", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1,
    text: R`<p>Khảo sát về số tiền trả cho việc tiêu thụ điện của một số hộ gia đình được cho ở bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Số tiền (nghìn đồng)</th><td>$[350;400)$</td><td>$[400;450)$</td><td>$[450;500)$</td><td>$[500;550)$</td><td>$[550;600)$</td></tr>
        <tr><th>Số hộ gia đình</th><td>6</td><td>14</td><td>21</td><td>17</td><td>2</td></tr>
      </table></div>
      <p>Mẫu số liệu trên cho biết có bao nhiêu hộ gia đình được khảo sát?</p>`,
    opts: [R`$350$`, R`$60$`, R`$250$`, R`$50$`],
    hint: R`Cộng tất cả các tần số ở hàng thứ hai.`,
    sol: [R`Số hộ gia đình được khảo sát là $6 + 14 + 21 + 17 + 2 = 60$.`] },

  { id: "p1_7", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2, fig: svgBoxBottomPrime,
    text: R`Cho hình hộp $ABCD.A'B'C'D'$. Mặt phẳng $(AB'D')$ song song với mặt phẳng nào sau đây?`,
    opts: [R`$(A'BD)$`, R`$(D'BD)$`, R`$(C'BD)$`, R`$(B'BD)$`],
    hint: R`Tìm hai đường thẳng cắt nhau trong $(AB'D')$ song song với hai đường thẳng trong mặt phẳng đối diện.`,
    sol: [R`Trong hình hộp: $B'D' \parallel BD$ và $AB' \parallel DC'$ (vì $AB'C'D$ là hình bình hành).`,
          R`Suy ra $(AB'D') \parallel (C'BD)$.`] },

  { id: "p1_8", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0, fig: svgBoxTopPrime,
    text: R`Cho hình hộp $ABCD.A'B'C'D'$. Hình chiếu của điểm $C'$ trên mặt phẳng $(ABCD)$ theo phương $A'A$ là điểm nào?`,
    opts: [R`Điểm $C$`, R`Điểm $D$`, R`Điểm $A$`, R`Điểm $B$`],
    hint: R`Đường thẳng qua $C'$ song song với $A'A$ cắt $(ABCD)$ tại đâu?`,
    sol: [R`Vì $C'C \parallel A'A$ và $C \in (ABCD)$ nên hình chiếu của $C'$ trên $(ABCD)$ theo phương $A'A$ là điểm $C$.`] },

  { id: "p1_9", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0, oneCol: true, fig: svgPyramidParallelogram,
    text: R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $\Delta$ là giao tuyến chung của hai mặt phẳng $(SAD)$ và $(SBC)$. Mệnh đề nào sau đây đúng?`,
    opts: [R`Đường thẳng $\Delta$ đi qua $S$ và song song với $AD$.`,
           R`Đường thẳng $\Delta$ đi qua $S$ và song song với $AB$.`,
           R`Đường thẳng $\Delta$ đi qua $S$ và song song với $SA$.`,
           R`Đường thẳng $\Delta$ đi qua $S$ và song song với $AC$.`],
    hint: R`Hai mặt phẳng có điểm chung $S$ và chứa hai cạnh song song $AD \parallel BC$.`,
    sol: [R`Ta có $S \in (SAD) \cap (SBC)$, $AD \subset (SAD)$, $BC \subset (SBC)$ và $AD \parallel BC$.`,
          R`Vậy giao tuyến $\Delta$ đi qua $S$ và song song với $AD$ (và $BC$).`] },

  { id: "p1_10", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1,
    text: R`Trong các giới hạn sau, giới hạn nào bằng $0$?`,
    opts: [R`$\lim_{n \to +\infty} 2^n$`, R`$\lim_{n \to +\infty}\left(\dfrac{4}{5}\right)^n$`, R`$\lim_{n \to +\infty}\dfrac{n}{n + 1}$`, R`$\lim_{n \to +\infty} n^4$`],
    hint: R`Nhớ: $\lim q^n = 0$ khi $|q| < 1$.`,
    sol: [R`Vì $\left|\dfrac{4}{5}\right| < 1$ nên $\lim_{n \to +\infty}\left(\dfrac{4}{5}\right)^n = 0$.`,
          R`Các giới hạn còn lại lần lượt bằng $+\infty$, $1$ và $+\infty$.`] },

  { id: "p1_11", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 3,
    text: R`Hàm số $y = \dfrac{1}{x - 2}$ gián đoạn tại điểm nào dưới đây?`,
    opts: [R`$x = -2$`, R`$x = 1$`, R`$x = 0$`, R`$x = 2$`],
    hint: R`Hàm phân thức hữu tỉ gián đoạn tại giá trị làm mẫu số bằng $0$.`,
    sol: [R`Mẫu số $x - 2 = 0 \iff x = 2$. Hàm số không xác định tại $x = 2$ nên gián đoạn tại $x = 2$.`] },

  { id: "p1_12", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 3,
    text: R`Nếu $\lim_{x \to 3} f(x) = 2$ thì $\lim_{x \to 3}[3x - 4f(x)]$ bằng:`,
    opts: [R`$-1$`, R`$6$`, R`$7$`, R`$1$`],
    hint: R`Thay trực tiếp $x = 3$ và $\lim_{x \to 3} f(x) = 2$.`,
    sol: [R`$\lim_{x \to 3}[3x - 4f(x)] = 3\cdot 3 - 4\cdot 2 = 9 - 8 = 1$.`] },

  // ---------- PHẦN II (2 câu x 1,0đ)
  { id: "p2_1", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`<p>Khi đo mắt cho học sinh khối 11 ở một trường THPT, nhân viên y tế ghi nhận lại ở bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Độ cận (D)</th><td>$[0{,}25;0{,}75)$</td><td>$[0{,}75;1{,}25)$</td><td>$[1{,}25;1{,}75)$</td><td>$[1{,}75;2{,}25)$</td><td>$[2{,}25;2{,}75)$</td></tr>
        <tr><th>Số học sinh</th><td>25</td><td>32</td><td>14</td><td>12</td><td>4</td></tr>
      </table></div>
      <p>Khi đó:</p>`,
    items: [
      { text: R`Nhóm chứa mốt của mẫu số liệu trên là $[0{,}75; 1{,}25)$.`, ans: true },
      { text: R`Mốt của mẫu số liệu trên là $M_o = 0{,}89$.`, ans: true },
      { text: R`Giá trị đại diện của nhóm $[2{,}25; 2{,}75)$ là $2{,}45$.`, ans: false },
      { text: R`Trung vị của mẫu số liệu trên là $M_e = 1{,}5$.`, ans: false }
    ],
    hint: R`Cỡ mẫu $N = 87$. Tính $M_o$ và $M_e$ trên nhóm $[0{,}75; 1{,}25)$ có độ dài $h = 0{,}5$.`,
    sol: [R`<b>a) Đúng:</b> Tần số lớn nhất là $32$ thuộc nhóm $[0{,}75; 1{,}25)$.`,
          R`<b>b) Đúng:</b> $M_o = 0{,}75 + \dfrac{32 - 25}{(32 - 25) + (32 - 14)}\cdot 0{,}5 = 0{,}75 + \dfrac{7}{25}\cdot 0{,}5 = 0{,}75 + 0{,}14 = 0{,}89$.`,
          R`<b>c) Sai:</b> Giá trị đại diện của $[2{,}25; 2{,}75)$ là $\dfrac{2{,}25 + 2{,}75}{2} = 2{,}5 \ne 2{,}45$.`,
          R`<b>d) Sai:</b> $N = 87 \Rightarrow \dfrac{N}{2} = 43{,}5$. Nhóm chứa trung vị là $[0{,}75; 1{,}25)$ với $C = 25,\ n_m = 32$. Do đó $M_e = 0{,}75 + \dfrac{43{,}5 - 25}{32}\cdot 0{,}5 \approx 1{,}04 \ne 1{,}5$.`] },

  { id: "p2_2", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`Cho cấp số cộng $(u_n)$ thoả mãn $\begin{cases} u_1 = -2 \\ u_{n+1} = u_n + 5 \end{cases}$ với $n \ge 1,\ n \in \mathbb{N}$. Khi đó:`,
    items: [
      { text: R`Ba số hạng đầu tiên của cấp số cộng $(u_n)$ lần lượt là $-2;\ 3;\ 8$.`, ans: true },
      { text: R`$45$ là một số hạng của cấp số cộng đã cho.`, ans: false },
      { text: R`Tổng $20$ số hạng đầu của cấp số cộng $(u_n)$ bằng $910$.`, ans: true },
      { text: R`Công thức số hạng tổng quát của cấp số cộng $(u_n)$ là $u_n = 5n - 3$.`, ans: false }
    ],
    hint: R`Đây là CSC với $u_1 = -2,\ d = 5 \Rightarrow u_n = u_1 + (n - 1)d = 5n - 7$.`,
    sol: [R`<b>a) Đúng:</b> $u_1 = -2,\ u_2 = -2 + 5 = 3,\ u_3 = 3 + 5 = 8$.`,
          R`<b>b) Sai:</b> $u_n = 5n - 7 = 45 \iff 5n = 52 \iff n = 10{,}4 \notin \mathbb{N}^*$. Vậy $45$ không là số hạng của CSC.`,
          R`<b>c) Đúng:</b> $S_{20} = \dfrac{20\cdot[2(-2) + 19\cdot 5]}{2} = 10\cdot(-4 + 95) = 910$.`,
          R`<b>d) Sai:</b> $u_n = -2 + 5(n - 1) = 5n - 7 \ne 5n - 3$.`] },

  // ---------- PHẦN III (4 câu x 0,5đ)
  { id: "p3_1", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 15.4, tol: 0.05, show: "15,4", label: "Tiền lương:", unit: "triệu đồng",
    text: R`Anh Nam được nhận vào làm việc ở một công ty về công nghệ với mức lương khởi điểm là $13\,000\,000$ đồng một tháng. Công ty sẽ tăng thêm lương cho anh Nam mỗi tháng là $100\,000$ đồng. Tính số tiền lương mà anh Nam nhận được ở tháng thứ $25$ làm việc cho công ty đó (đơn vị triệu đồng, làm tròn đến hàng phần chục).`,
    hint: R`Lương từng tháng lập thành CSC với $u_1 = 13$ (triệu), $d = 0{,}1$ (triệu). Tính $u_{25} = u_1 + 24d$.`,
    sol: [R`Đổi đơn vị triệu đồng: $u_1 = 13$, công sai $d = 0{,}1$.`,
          R`Tiền lương tháng thứ $25$: $u_{25} = 13 + 24\cdot 0{,}1 = 15{,}4$ (triệu đồng).`] },

  { id: "p3_2", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 74, tol: 0.01, show: "74", label: "$M_e =$", unit: "phút",
    text: R`<p>Khảo sát tổng thời gian sử dụng điện thoại thông minh trong ngày (đơn vị: phút) của một số học sinh, thu được mẫu số liệu ghép nhóm sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian</th><td>$[0;30)$</td><td>$[30;60)$</td><td>$[60;90)$</td><td>$[90;120)$</td><td>$[120;150)$</td><td>$[150;180)$</td></tr>
        <tr><th>Số học sinh</th><td>12</td><td>24</td><td>30</td><td>20</td><td>12</td><td>2</td></tr>
      </table></div>
      <p>Tìm trung vị của mẫu số liệu trên.</p>`,
    hint: R`Cỡ mẫu $N = 100 \Rightarrow \dfrac{N}{2} = 50$. Tần số tích lũy đến hết nhóm 2 là $36$, nhóm 3 là $66$.`,
    sol: [R`Cỡ mẫu $N = 12 + 24 + 30 + 20 + 12 + 2 = 100 \Rightarrow \dfrac{N}{2} = 50$.`,
          R`Nhóm chứa trung vị là $[60; 90)$ với $C = 12 + 24 = 36,\ n_m = 30,\ h = 30$.`,
          R`$M_e = 60 + \dfrac{50 - 36}{30}\cdot 30 = 60 + 14 = 74$ (phút).`] },

  { id: "p3_3", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 4, label: "$a + b =$",
    text: R`Biết rằng $\lim_{n \to +\infty}\dfrac{n^2 + 2n + 1}{3n^2 + 1} = \dfrac{a}{b}$ với $a, b$ là các số tự nhiên và $\dfrac{a}{b}$ là phân số tối giản. Tính $a + b$.`,
    hint: R`Chia cả tử và mẫu cho $n^2$ để tìm $\dfrac{a}{b}$.`,
    sol: [R`$\lim_{n \to +\infty}\dfrac{n^2 + 2n + 1}{3n^2 + 1} = \lim_{n \to +\infty}\dfrac{1 + \frac{2}{n} + \frac{1}{n^2}}{3 + \frac{1}{n^2}} = \dfrac{1}{3}$.`,
          R`Phân số $\dfrac{1}{3}$ tối giản nên $a = 1,\ b = 3 \Rightarrow a + b = 4$.`] },

  { id: "p3_4", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 60, label: "$GK =$", unit: "cm", fig: svgThalesShelf,
    text: R`Một kệ để đồ bằng gỗ có mâm tầng dưới là tứ giác $ABCD$ và mâm tầng trên là tứ giác $EFGH$. Biết $(ABCD) \parallel (EFGH)$. Bác thợ mộc đo được $AE = 90\text{ cm}$, $CG = 100\text{ cm}$ và muốn đóng thêm một mâm tầng giữa là tứ giác $IJKL$ sao cho $(IJKL) \parallel (ABCD)$ và $EI = 54\text{ cm}$. Tính độ dài đoạn $GK$ (đơn vị cm).`,
    hint: R`Áp dụng định lí Thales trong không gian cho 3 mặt phẳng song song: $\dfrac{GK}{CG} = \dfrac{EI}{AE}$.`,
    sol: [R`Vì ba mặt phẳng $(EFGH)$, $(IJKL)$, $(ABCD)$ đôi một song song và cắt hai cát tuyến $EA$, $GC$ tương ứng tại $E, I, A$ và $G, K, C$, theo định lí Thales trong không gian:`,
          R`$\dfrac{GK}{CG} = \dfrac{EI}{AE} \iff \dfrac{GK}{100} = \dfrac{54}{90} = \dfrac{3}{5} \Rightarrow GK = 60\text{ cm}$.`] },

  // ---------- PHẦN IV (3 câu Tự luận x 1,0đ)
  { id: "p4_1", part: "IV", lv: "vua", type: "essay", pts: 1,
    text: R`<p><b>a)</b> Giải phương trình lượng giác: $\cos\left(x + \dfrac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2}$.</p>
      <p><b>b)</b> Tính giới hạn: $\lim_{x \to 2}\left(\dfrac{1 - \sqrt{x - 1}}{2x - 4}\right)$.</p>`,
    subPts: [
      { label: "Ý a) Giải phương trình lượng giác", pts: 0.5 },
      { label: "Ý b) Tính giới hạn hàm số", pts: 0.5 }
    ],
    hint: R`Ý a: $\dfrac{\sqrt{3}}{2} = \cos\dfrac{\pi}{6}$. Ý b: dạng $\dfrac{0}{0}$, nhân tử và mẫu với $1 + \sqrt{x - 1}$.`,
    sol: [
      R`<b>a) (0,5đ)</b> $\cos\left(x + \dfrac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2} = \cos\dfrac{\pi}{6}$ $\iff \left[\begin{array}{l} x + \dfrac{\pi}{3} = \dfrac{\pi}{6} + k2\pi \\ x + \dfrac{\pi}{3} = -\dfrac{\pi}{6} + k2\pi \end{array}\right.$ $\iff \left[\begin{array}{l} x = -\dfrac{\pi}{6} + k2\pi \\ x = -\dfrac{\pi}{2} + k2\pi \end{array}\right.\ (k \in \mathbb{Z})$.`,
      R`<b>b) (0,5đ)</b> $\lim_{x \to 2}\dfrac{1 - \sqrt{x - 1}}{2(x - 2)}$ $= \lim_{x \to 2}\dfrac{1 - (x - 1)}{2(x - 2)(1 + \sqrt{x - 1})}$ $= \lim_{x \to 2}\dfrac{-(x - 2)}{2(x - 2)(1 + \sqrt{x - 1})}$ $= \lim_{x \to 2}\dfrac{-1}{2(1 + \sqrt{x - 1})} = -\dfrac{1}{4}$.`
    ] },

  { id: "p4_2", part: "IV", lv: "vua", type: "essay", pts: 1,
    text: R`<p><b>a)</b> Xét tính liên tục của hàm số $f(x) = \begin{cases} \dfrac{x^2 - x - 6}{x + 2} & \text{khi } x \ne -2 \\ 1 - 2x & \text{khi } x = -2 \end{cases}$ tại điểm $x_0 = -2$.</p>
      <p><b>b)</b> Bạn An thả một quả bóng cao su theo phương thẳng đứng từ độ cao $9\text{ m}$ so với mặt đất, mỗi lần chạm đất bóng này nảy lên độ cao bằng $\dfrac{2}{3}$ so với độ cao lần rơi trước. Biết quả bóng luôn chuyển động vuông góc với mặt đất. Tính tổng độ dài hành trình quả bóng di chuyển từ lúc được An thả ra đến khi nằm yên trên mặt đất.</p>`,
    subPts: [
      { label: "Ý a) Xét tính liên tục tại x₀ = -2", pts: 0.5 },
      { label: "Ý b) Tổng quãng đường quả bóng (CSN lùi vô hạn)", pts: 0.5 }
    ],
    hint: R`Ý a: tính $f(-2)$ và $\lim_{x \to -2} f(x)$ rồi so sánh. Ý b: tổng $= 9 + 2\cdot\left(6 + 6\cdot\frac{2}{3} + \dots\right)$.`,
    sol: [
      R`<b>a) (0,5đ)</b> Tập xác định $D = \mathbb{R}$, có $x_0 = -2 \in D$. Ta tính $f(-2) = 1 - 2(-2) = 5$.`,
      R`$\lim_{x \to -2} f(x) = \lim_{x \to -2}\dfrac{(x + 2)(x - 3)}{x + 2} = \lim_{x \to -2}(x - 3) = -5$. Vì $\lim_{x \to -2} f(x) \ne f(-2)$ nên hàm số <b>gián đoạn</b> (không liên tục) tại $x_0 = -2$.`,
      R`<b>b) (0,5đ)</b> Lần rơi đầu đi được $9\text{ m}$. Từ lần nảy thứ nhất, mỗi lần bóng nảy lên rồi rơi xuống đi quãng đường gấp đôi độ cao nảy lên: $u_1 = 2\cdot 9\cdot\dfrac{2}{3} = 12\text{ m}$, $u_2 = 12\cdot\dfrac{2}{3}$, … tạo thành CSN lùi vô hạn có $u_1 = 12,\ q = \dfrac{2}{3}$ ($|q| < 1$).`,
      R`Tổng độ dài hành trình: $S = 9 + \dfrac{12}{1 - \frac{2}{3}} = 9 + 36 = 45\text{ m}$.`
    ] },

  { id: "p4_3", part: "IV", lv: "kho", type: "essay", pts: 1, fig: svgPyramidTrapezoid,
    text: R`<p>Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang, $AD$ là đáy lớn. $M, N$ lần lượt là trọng tâm của tam giác $ABC$ và tam giác $SBC$.</p>
      <p><b>a)</b> Xác định giao tuyến của mặt phẳng $(SAB)$ và mặt phẳng $(SCD)$.</p>
      <p><b>b)</b> Chứng minh rằng đường thẳng $MN$ song song với mặt phẳng $(SAB)$.</p>`,
    subPts: [
      { label: "Ý a) Xác định giao tuyến (SAB) và (SCD)", pts: 0.5 },
      { label: "Ý b) Chứng minh MN // (SAB)", pts: 0.5 }
    ],
    hint: R`Ý a: kéo dài hai cạnh bên $AB$ và $CD$ cắt nhau tại $E$. Ý b: gọi $I$ là trung điểm $BC$, dùng định lí Thales đảo trong $\triangle SIA$ để chỉ ra $MN \parallel SA$.`,
    sol: [
      R`<b>a) (0,5đ)</b> Ta có $S$ là điểm chung thứ nhất của $(SAB)$ và $(SCD)$. Trong mặt phẳng $(ABCD)$, vì $ABCD$ là hình thang có đáy lớn $AD$ ($AD \parallel BC,\ AD > BC$) nên hai cạnh bên $AB$ và $CD$ cắt nhau tại điểm $E$.`,
      R`Vì $E \in AB \subset (SAB)$ và $E \in CD \subset (SCD)$ nên $E$ là điểm chung thứ hai. Vậy $(SAB) \cap (SCD) = SE$.`,
      R`<b>b) (0,5đ)</b> Gọi $I$ là trung điểm của $BC$. Vì $M$ là trọng tâm $\triangle ABC$ nên $M \in AI$ và $\dfrac{IM}{IA} = \dfrac{1}{3}$. Vì $N$ là trọng tâm $\triangle SBC$ nên $N \in SI$ và $\dfrac{IN}{IS} = \dfrac{1}{3}$.`,
      R`Xét $\triangle SIA$ có $\dfrac{IM}{IA} = \dfrac{IN}{IS} = \dfrac{1}{3} \Rightarrow MN \parallel SA$ (định lí Thales đảo). Mà $SA \subset (SAB)$ và $MN \not\subset (SAB)$ nên $MN \parallel (SAB)$.`
    ] }
];

// ============================================================================
// ĐỀ 2 — ĐỀ MỚI CHUẨN MA TRẬN TRẦN PHÚ (TƯƠNG ĐƯƠNG ĐỀ 1, ĐA DẠNG DẠNG BÀI)
// ============================================================================
const QS2 = [
  // ---------- PHẦN I
  { id: "p1_1", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1,
    text: R`Nghiệm của phương trình $\sin x = 0$ là:`,
    opts: [R`$x = k2\pi,\ k \in \mathbb{Z}$`, R`$x = k\pi,\ k \in \mathbb{Z}$`, R`$x = \dfrac{\pi}{2} + k\pi,\ k \in \mathbb{Z}$`, R`$x = \dfrac{\pi}{2} + k2\pi,\ k \in \mathbb{Z}$`],
    hint: R`Trên đường tròn lượng giác, có hai điểm đối xứng nhau có tung độ bằng $0$.`,
    sol: [R`$\sin x = 0 \iff x = k\pi\ (k \in \mathbb{Z})$.`] },

  { id: "p1_2", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0, fig: svgUnitCircle,
    text: R`Giả sử $M(x; y)$ là điểm biểu diễn cho góc lượng giác có số đo $\alpha$ như hình vẽ. Khẳng định nào sau đây đúng?`,
    opts: [R`$\cos\alpha = x$`, R`$\cos\alpha = y$`, R`$\tan\alpha = \dfrac{x}{y}$`, R`$\cot\alpha = \dfrac{y}{x}$`],
    hint: R`Hoành độ của điểm $M$ là $\cos\alpha$, tung độ là $\sin\alpha$.`,
    sol: [R`Trên đường tròn lượng giác, $M(\cos\alpha; \sin\alpha)$ nên $\cos\alpha = x$.`] },

  { id: "p1_3", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1,
    text: R`Trong các dãy số $(u_n)$ dưới đây, dãy số nào là <b>dãy số giảm</b>?`,
    opts: [R`$u_n = 2n - 3$`, R`$u_n = \dfrac{n + 3}{n + 1}$`, R`$u_n = \dfrac{n - 1}{n + 2}$`, R`$u_n = 3^n$`],
    hint: R`Tách phần nguyên: $\dfrac{n + 3}{n + 1} = 1 + \dfrac{2}{n + 1}$.`,
    sol: [R`$u_n = \dfrac{n + 3}{n + 1} = 1 + \dfrac{2}{n + 1}$. Khi $n$ tăng thì $\dfrac{2}{n + 1}$ giảm nên dãy giảm.`,
          R`Ba dãy còn lại đều tăng ($2n - 3$, $1 - \dfrac{3}{n + 2}$ và $3^n$).`] },

  { id: "p1_4", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2,
    text: R`Cấp số cộng $(u_n)$ có số hạng tổng quát là $u_n = 3n - 4,\ n \in \mathbb{N}^*$. Số hạng đầu $u_1$ và công sai $d$ lần lượt là:`,
    opts: [R`$u_1 = -4,\ d = 3$`, R`$u_1 = 1,\ d = 3$`, R`$u_1 = -1,\ d = 3$`, R`$u_1 = -1,\ d = -4$`],
    hint: R`Thay $n = 1$ để tìm $u_1$; lấy $u_2 - u_1$ để tìm $d$.`,
    sol: [R`$u_1 = 3\cdot 1 - 4 = -1$, $u_2 = 3\cdot 2 - 4 = 2 \Rightarrow d = u_2 - u_1 = 3$.`] },

  { id: "p1_5", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1,
    text: R`<p>Khảo sát cân nặng (kg) của một lớp học sinh khối 11 thu được bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Cân nặng (kg)</th><td>$[40;45)$</td><td>$[45;50)$</td><td>$[50;55)$</td><td>$[55;60)$</td><td>$[60;65)$</td></tr>
        <tr><th>Số học sinh</th><td>4</td><td>11</td><td>15</td><td>8</td><td>2</td></tr>
      </table></div>
      <p>Giá trị đại diện của nhóm $[50;55)$ là:</p>`,
    opts: [R`$50$`, R`$52{,}5$`, R`$55$`, R`$52$`],
    hint: R`Lấy trung bình cộng của $50$ và $55$.`,
    sol: [R`Giá trị đại diện của $[50;55)$ là $\dfrac{50 + 55}{2} = 52{,}5$.`] },

  { id: "p1_6", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 3,
    text: R`<p>Thành tích chạy $100\text{ m}$ (đơn vị: giây) của học sinh một khối được thống kê như sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian (giây)</th><td>$[11;12)$</td><td>$[12;13)$</td><td>$[13;14)$</td><td>$[14;15)$</td><td>$[15;16)$</td></tr>
        <tr><th>Số học sinh</th><td>5</td><td>13</td><td>18</td><td>9</td><td>5</td></tr>
      </table></div>
      <p>Có bao nhiêu học sinh tham gia khảo sát?</p>`,
    opts: [R`$40$`, R`$45$`, R`$55$`, R`$50$`],
    hint: R`Cộng tất cả các tần số trong bảng.`,
    sol: [R`Cỡ mẫu $N = 5 + 13 + 18 + 9 + 5 = 50$ học sinh.`] },

  { id: "p1_7", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0, fig: svgBoxTopPrime,
    text: R`Cho hình hộp $ABCD.A'B'C'D'$. Mặt phẳng $(BDA')$ song song với mặt phẳng nào sau đây?`,
    opts: [R`$(B'D'C)$`, R`$(B'D'A)$`, R`$(A'C'C)$`, R`$(ABB'A')$`],
    hint: R`Kiểm tra $BD \parallel B'D'$ và $BA' \parallel CD'$.`,
    sol: [R`Trong hình hộp: $BD \parallel B'D'$ và $BA' \parallel CD'$ (do $BA'D'C$ là hình bình hành).`,
          R`Hai đường thẳng cắt nhau $BD, BA' \subset (BDA')$ song song với hai đường trong $(B'D'C)$ nên $(BDA') \parallel (B'D'C)$.`] },

  { id: "p1_8", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 1, fig: svgBoxTopPrime,
    text: R`Cho hình hộp $ABCD.A'B'C'D'$. Hình chiếu song song của điểm $D'$ lên mặt phẳng $(ABCD)$ theo phương $B'B$ là điểm nào?`,
    opts: [R`Điểm $B$`, R`Điểm $D$`, R`Điểm $A$`, R`Điểm $C$`],
    hint: R`Tìm cạnh bên đi qua $D'$ và song song với $B'B$.`,
    sol: [R`Ta có $D'D \parallel B'B$ và $D \in (ABCD)$ nên hình chiếu của $D'$ là điểm $D$.`] },

  { id: "p1_9", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2, oneCol: true, fig: svgPyramidParallelogram,
    text: R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là:`,
    opts: [R`Đường thẳng đi qua $S$ và song song với $AD$.`,
           R`Đường thẳng đi qua $S$ và song song với $BD$.`,
           R`Đường thẳng đi qua $S$ và song song với $AB$.`,
           R`Đường thẳng $SO$ (với $O = AC \cap BD$).`],
    hint: R`Hai mặt phẳng có điểm chung $S$ và chứa hai cạnh đối $AB \parallel CD$.`,
    sol: [R`Do $S \in (SAB) \cap (SCD)$ và $AB \parallel CD$ nên giao tuyến đi qua $S$ và song song với $AB$.`] },

  { id: "p1_10", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2,
    text: R`Trong các giới hạn sau, giới hạn nào bằng $0$?`,
    opts: [R`$\lim_{n \to +\infty}\left(\dfrac{3}{2}\right)^n$`, R`$\lim_{n \to +\infty}\dfrac{2n + 1}{n - 3}$`, R`$\lim_{n \to +\infty}\left(-\dfrac{2}{3}\right)^n$`, R`$\lim_{n \to +\infty} n^3$`],
    hint: R`Xét giá trị tuyệt đối của cơ số $q$ so với $1$.`,
    sol: [R`Vì $\left|-\dfrac{2}{3}\right| = \dfrac{2}{3} < 1$ nên $\lim_{n \to +\infty}\left(-\dfrac{2}{3}\right)^n = 0$.`] },

  { id: "p1_11", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 0,
    text: R`Hàm số $y = \dfrac{2x + 1}{x + 3}$ gián đoạn tại điểm nào dưới đây?`,
    opts: [R`$x = -3$`, R`$x = 3$`, R`$x = -\dfrac{1}{2}$`, R`$x = 2$`],
    hint: R`Tìm nghiệm của mẫu số $x + 3 = 0$.`,
    sol: [R`Mẫu số bằng $0$ khi $x = -3$, nên hàm số gián đoạn tại $x = -3$.`] },

  { id: "p1_12", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 3,
    text: R`Nếu $\lim_{x \to 1} f(x) = -3$ thì $\lim_{x \to 1}\left[2x^2 - 3f(x)\right]$ bằng:`,
    opts: [R`$-7$`, R`$5$`, R`$-11$`, R`$11$`],
    hint: R`Thay $x = 1$ và $\lim_{x \to 1} f(x) = -3$, chú ý dấu trừ nhân dấu trừ.`,
    sol: [R`$\lim_{x \to 1}[2x^2 - 3f(x)] = 2\cdot 1^2 - 3\cdot(-3) = 2 + 9 = 11$.`] },

  // ---------- PHẦN II
  { id: "p2_1", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`<p>Điểm kiểm tra giữa kì môn Toán của học sinh một lớp được ghi lại ở bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Điểm</th><td>$[4;5)$</td><td>$[5;6)$</td><td>$[6;7)$</td><td>$[7;8)$</td><td>$[8;9)$</td><td>$[9;10)$</td></tr>
        <tr><th>Số học sinh</th><td>4</td><td>8</td><td>16</td><td>12</td><td>6</td><td>4</td></tr>
      </table></div>
      <p>Khi đó:</p>`,
    items: [
      { text: R`Cỡ mẫu là $N = 50$ và nhóm chứa mốt là $[6; 7)$.`, ans: true },
      { text: R`Mốt của mẫu số liệu (làm tròn đến hàng phần trăm) là $M_o \approx 6{,}67$.`, ans: true },
      { text: R`Trung vị của mẫu số liệu là $M_e = 6{,}8$.`, ans: false },
      { text: R`Số trung bình cộng của mẫu số liệu là $\bar{x} = 6{,}9$.`, ans: true }
    ],
    hint: R`Kiểm tra kỹ $M_e = 6 + \dfrac{25 - 12}{16}\cdot 1$ và dùng giá trị đại diện $4{,}5;\ 5{,}5;\ \dots;\ 9{,}5$ để tính $\bar{x}$.`,
    sol: [R`<b>a) Đúng:</b> $N = 4 + 8 + 16 + 12 + 6 + 4 = 50$; tần số lớn nhất là $16$ ở nhóm $[6; 7)$.`,
          R`<b>b) Đúng:</b> $M_o = 6 + \dfrac{16 - 8}{(16 - 8) + (16 - 12)}\cdot 1 = 6 + \dfrac{8}{12} = 6 + \dfrac{2}{3} \approx 6{,}67$.`,
          R`<b>c) Sai:</b> $\dfrac{N}{2} = 25$, tích lũy trước nhóm $[6; 7)$ là $C = 12$. Do đó $M_e = 6 + \dfrac{25 - 12}{16}\cdot 1 = 6{,}8125 \ne 6{,}8$.`,
          R`<b>d) Đúng:</b> $\bar{x} = \dfrac{4\cdot 4{,}5 + 8\cdot 5{,}5 + 16\cdot 6{,}5 + 12\cdot 7{,}5 + 6\cdot 8{,}5 + 4\cdot 9{,}5}{50} = \dfrac{345}{50} = 6{,}9$.`] },

  { id: "p2_2", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`Cho cấp số nhân $(u_n)$ thỏa mãn $\begin{cases} u_1 = 2 \\ u_{n+1} = 3u_n \end{cases}$ với $n \in \mathbb{N}^*$. Khi đó:`,
    items: [
      { text: R`Công bội của cấp số nhân là $q = 3$ và ba số hạng đầu là $2;\ 6;\ 18$.`, ans: true },
      { text: R`Số hạng thứ $5$ của cấp số nhân là $u_5 = 486$.`, ans: false },
      { text: R`Tổng $6$ số hạng đầu của cấp số nhân là $S_6 = 728$.`, ans: true },
      { text: R`Công thức số hạng tổng quát là $u_n = 2\cdot 3^n$.`, ans: false }
    ],
    hint: R`Nhớ $u_n = u_1\cdot q^{n-1}$ (số mũ là $n - 1$, không phải $n$).`,
    sol: [R`<b>a) Đúng:</b> $q = 3$, $u_1 = 2,\ u_2 = 6,\ u_3 = 18$.`,
          R`<b>b) Sai:</b> $u_5 = 2\cdot 3^4 = 2\cdot 81 = 162 \ne 486$ ($486$ là $u_6$).`,
          R`<b>c) Đúng:</b> $S_6 = 2\cdot\dfrac{3^6 - 1}{3 - 1} = 729 - 1 = 728$.`,
          R`<b>d) Sai:</b> $u_n = 2\cdot 3^{n-1} \ne 2\cdot 3^n$.`] },

  // ---------- PHẦN III
  { id: "p3_1", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 480, label: "Tổng số ghế:", unit: "ghế",
    text: R`Một rạp hát có $15$ hàng ghế. Hàng đầu tiên có $18$ ghế, mỗi hàng ghế phía sau có nhiều hơn hàng ngay trước nó $2$ ghế. Tính tổng số ghế của rạp hát đó.`,
    hint: R`Áp dụng tổng $15$ số hạng đầu của CSC có $u_1 = 18,\ d = 2$.`,
    sol: [R`Số ghế mỗi hàng lập thành CSC với $u_1 = 18,\ d = 2,\ n = 15$.`,
          R`Tổng số ghế: $S_{15} = \dfrac{15\cdot[2\cdot 18 + 14\cdot 2]}{2} = \dfrac{15\cdot 64}{2} = 480$ ghế.`] },

  { id: "p3_2", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 18, label: "$Q_3 =$", unit: "km",
    text: R`<p>Khảo sát quãng đường chạy bộ mỗi tuần (đơn vị: km) của $80$ thành viên một câu lạc bộ thu được bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Quãng đường (km)</th><td>$[0;5)$</td><td>$[5;10)$</td><td>$[10;15)$</td><td>$[15;20)$</td><td>$[20;25)$</td></tr>
        <tr><th>Số người</th><td>8</td><td>16</td><td>24</td><td>20</td><td>12</td></tr>
      </table></div>
      <p>Tìm tứ phân vị thứ ba $Q_3$ của mẫu số liệu trên.</p>`,
    hint: R`$\dfrac{3N}{4} = 60$. Tần số tích lũy: $8;\ 24;\ 48;\ 68 \ge 60 \Rightarrow$ nhóm $[15; 20)$.`,
    sol: [R`$\dfrac{3N}{4} = \dfrac{3\cdot 80}{4} = 60$. Nhóm chứa $Q_3$ là $[15; 20)$ với $C = 8 + 16 + 24 = 48,\ n_m = 20,\ h = 5$.`,
          R`$Q_3 = 15 + \dfrac{60 - 48}{20}\cdot 5 = 15 + 3 = 18$ (km).`] },

  { id: "p3_3", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 5, label: "$a + b =$",
    text: R`Biết rằng $\lim_{n \to +\infty}\dfrac{4n^2 - n + 3}{6n^2 + 5n - 1} = \dfrac{a}{b}$ với $a, b \in \mathbb{N}^*$ và $\dfrac{a}{b}$ là phân số tối giản. Tính $a + b$.`,
    hint: R`Chia tử và mẫu cho $n^2$, sau đó rút gọn phân số kết quả về tối giản.`,
    sol: [R`$\lim_{n \to +\infty}\dfrac{4n^2 - n + 3}{6n^2 + 5n - 1} = \dfrac{4}{6} = \dfrac{2}{3}$.`,
          R`Suy ra $a = 2,\ b = 3 \Rightarrow a + b = 5$.`] },

  { id: "p3_4", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 90, label: "$CK =$", unit: "cm", fig: svgThalesShelf,
    text: R`Một giá sách $3$ tầng có các mặt phẳng tầng dưới $(ABCD)$, tầng giữa $(IJKL)$ và tầng trên $(EFGH)$ đôi một song song. Đo được hai thanh chống $AE = 120\text{ cm}$, $CG = 150\text{ cm}$ và đoạn $AI = 72\text{ cm}$. Tính độ dài đoạn $CK$ (đơn vị cm).`,
    hint: R`Áp dụng định lí Thales trong không gian: $\dfrac{CK}{CG} = \dfrac{AI}{AE}$.`,
    sol: [R`Theo định lí Thales trong không gian với ba mặt phẳng song song $(ABCD) \parallel (IJKL) \parallel (EFGH)$:`,
          R`$\dfrac{CK}{CG} = \dfrac{AI}{AE} \iff \dfrac{CK}{150} = \dfrac{72}{120} = \dfrac{3}{5} \Rightarrow CK = 90\text{ cm}$.`] },

  // ---------- PHẦN IV
  { id: "p4_1", part: "IV", lv: "vua", type: "essay", pts: 1,
    text: R`<p><b>a)</b> Giải phương trình lượng giác: $\sin\left(2x - \dfrac{\pi}{4}\right) = \dfrac{1}{2}$.</p>
      <p><b>b)</b> Tính giới hạn: $\lim_{x \to 3}\dfrac{\sqrt{x + 1} - 2}{x^2 - 9}$.</p>`,
    subPts: [
      { label: "Ý a) Giải phương trình lượng giác", pts: 0.5 },
      { label: "Ý b) Tính giới hạn hàm số", pts: 0.5 }
    ],
    hint: R`Ý a: $\dfrac{1}{2} = \sin\dfrac{\pi}{6}$, nhớ chia cả $k2\pi$ cho $2$ khi tìm $x$. Ý b: phân tích $x^2 - 9 = (x - 3)(x + 3)$ và nhân liên hợp tử.`,
    sol: [
      R`<b>a) (0,5đ)</b> $\sin\left(2x - \dfrac{\pi}{4}\right) = \sin\dfrac{\pi}{6}$ $\iff \left[\begin{array}{l} 2x - \dfrac{\pi}{4} = \dfrac{\pi}{6} + k2\pi \\ 2x - \dfrac{\pi}{4} = \dfrac{5\pi}{6} + k2\pi \end{array}\right.$ $\iff \left[\begin{array}{l} 2x = \dfrac{5\pi}{12} + k2\pi \\ 2x = \dfrac{13\pi}{12} + k2\pi \end{array}\right.$ $\iff \left[\begin{array}{l} x = \dfrac{5\pi}{24} + k\pi \\ x = \dfrac{13\pi}{24} + k\pi \end{array}\right.\ (k \in \mathbb{Z})$.`,
      R`<b>b) (0,5đ)</b> $\lim_{x \to 3}\dfrac{(x + 1) - 4}{(x - 3)(x + 3)(\sqrt{x + 1} + 2)}$ $= \lim_{x \to 3}\dfrac{1}{(x + 3)(\sqrt{x + 1} + 2)}$ $= \dfrac{1}{6\cdot(2 + 2)} = \dfrac{1}{24}$.`
    ] },

  { id: "p4_2", part: "IV", lv: "vua", type: "essay", pts: 1,
    text: R`<p><b>a)</b> Tìm giá trị tham số $m$ để hàm số $f(x) = \begin{cases} \dfrac{x^2 - 5x + 6}{x - 2} & \text{khi } x \ne 2 \\ 2m + 3 & \text{khi } x = 2 \end{cases}$ liên tục tại điểm $x_0 = 2$.</p>
      <p><b>b)</b> Chị Lan gửi tiết kiệm $100$ triệu đồng vào ngân hàng với lãi suất $6\%$/năm theo thể thức lãi kép (cuối mỗi năm lãi nhập vào gốc). Hỏi sau $5$ năm chị Lan nhận được cả gốc lẫn lãi khoảng bao nhiêu triệu đồng (làm tròn đến hàng phần mười)?</p>`,
    subPts: [
      { label: "Ý a) Tìm m để hàm số liên tục tại x₀ = 2", pts: 0.5 },
      { label: "Ý b) Bài toán lãi kép (cấp số nhân)", pts: 0.5 }
    ],
    hint: R`Ý a: giải $\lim_{x \to 2} f(x) = f(2)$. Ý b: sau $n$ năm có $A_n = 100\cdot(1{,}06)^n$.`,
    sol: [
      R`<b>a) (0,5đ)</b> Ta có $f(2) = 2m + 3$ và $\lim_{x \to 2} f(x) = \lim_{x \to 2}\dfrac{(x - 2)(x - 3)}{x - 2} = \lim_{x \to 2}(x - 3) = -1$.`,
      R`Hàm số liên tục tại $x_0 = 2 \iff \lim_{x \to 2} f(x) = f(2) \iff 2m + 3 = -1 \iff m = -2$.`,
      R`<b>b) (0,5đ)</b> Mỗi năm số tiền nhân với $q = 1 + 0{,}06 = 1{,}06$. Sau $n$ năm, tổng số tiền là $A_n = 100\cdot 1{,}06^n$ (triệu đồng).`,
      R`Sau $5$ năm: $A_5 = 100\cdot 1{,}06^5 \approx 133{,}8226 \approx 133{,}8$ triệu đồng.`
    ] },

  { id: "p4_3", part: "IV", lv: "kho", type: "essay", pts: 1, fig: svgPyramidParallelogram,
    text: R`<p>Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của $SA$ và $SB$.</p>
      <p><b>a)</b> Xác định giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$.</p>
      <p><b>b)</b> Chứng minh rằng mặt phẳng $(OMN)$ song song với mặt phẳng $(SCD)$.</p>`,
    subPts: [
      { label: "Ý a) Xác định giao tuyến (SAB) và (SCD)", pts: 0.5 },
      { label: "Ý b) Chứng minh (OMN) // (SCD)", pts: 0.5 }
    ],
    hint: R`Ý b: chứng minh hai đường cắt nhau $OM$ và $MN$ trong $(OMN)$ lần lượt song song với $SC$ và $CD$ trong $(SCD)$.`,
    sol: [
      R`<b>a) (0,5đ)</b> Hai mặt phẳng $(SAB)$ và $(SCD)$ có điểm chung $S$, chứa hai đường thẳng $AB \subset (SAB),\ CD \subset (SCD)$ với $AB \parallel CD$. Vậy giao tuyến là đường thẳng $Sx$ đi qua $S$ và song song với $AB$ (và $CD$).`,
      R`<b>b) (0,5đ)</b> Trong $\triangle SAC$, $O$ là trung điểm $AC$ và $M$ là trung điểm $SA$ nên $OM$ là đường trung bình $\Rightarrow OM \parallel SC$. Mà $SC \subset (SCD)$ và $OM \not\subset (SCD) \Rightarrow OM \parallel (SCD)$.`,
      R`Trong $\triangle SAB$, $M, N$ là trung điểm $SA, SB$ nên $MN \parallel AB$. Mà $AB \parallel CD$ nên $MN \parallel CD \subset (SCD)$ và $MN \not\subset (SCD) \Rightarrow MN \parallel (SCD)$.`,
      R`Trong $(OMN)$, hai đường thẳng $OM$ và $MN$ cắt nhau tại $M$ và cùng song song với $(SCD)$, suy ra $(OMN) \parallel (SCD)$.`
    ] }
];

// ============================================================================
// ĐỀ 3 — ĐỀ NÂNG NHẸ CHUẨN MA TRẬN TRẦN PHÚ (LUYỆN MỨC 8–10 ĐIỂM)
// ============================================================================
const QS3 = [
  // ---------- PHẦN I
  { id: "p1_1", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2,
    text: R`Nghiệm của phương trình $\tan x = \sqrt{3}$ là:`,
    opts: [R`$x = \dfrac{\pi}{6} + k\pi,\ k \in \mathbb{Z}$`, R`$x = \dfrac{\pi}{3} + k2\pi,\ k \in \mathbb{Z}$`, R`$x = \dfrac{\pi}{3} + k\pi,\ k \in \mathbb{Z}$`, R`$x = -\dfrac{\pi}{3} + k\pi,\ k \in \mathbb{Z}$`],
    hint: R`$\tan\dfrac{\pi}{3} = \sqrt{3}$ và chu kì của hàm $\tan$ là $\pi$.`,
    sol: [R`$\tan x = \sqrt{3} = \tan\dfrac{\pi}{3} \iff x = \dfrac{\pi}{3} + k\pi\ (k \in \mathbb{Z})$.`] },

  { id: "p1_2", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 2,
    text: R`Công thức lượng giác nào sau đây là <b>sai</b>?`,
    opts: [R`$\cos 2a = 2\cos^2 a - 1$`, R`$\sin 2a = 2\sin a\cos a$`, R`$\cos(a + b) = \cos a\cos b + \sin a\sin b$`, R`$\sin(a - b) = \sin a\cos b - \cos a\sin b$`],
    hint: R`Nhớ câu “cos thì cos cos sin sin dấu trừ”.`,
    sol: [R`Công thức đúng là $\cos(a + b) = \cos a\cos b - \sin a\sin b$, nên đáp án C sai dấu.`] },

  { id: "p1_3", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 2,
    text: R`Dãy số $(u_n)$ nào sau đây là dãy số <b>bị chặn</b>?`,
    opts: [R`$u_n = n^2 - 1$`, R`$u_n = (-2)^n$`, R`$u_n = \dfrac{3n - 1}{n + 2}$`, R`$u_n = -4n + 5$`],
    hint: R`Tách $u_n = \dfrac{3n - 1}{n + 2} = 3 - \dfrac{7}{n + 2}$.`,
    sol: [R`$u_n = 3 - \dfrac{7}{n + 2}$. Vì $n \ge 1$ nên $0 < \dfrac{7}{n + 2} \le \dfrac{7}{3}$, suy ra $\dfrac{2}{3} \le u_n < 3$: dãy bị chặn.`,
          R`Các dãy còn lại không bị chặn trên hoặc không bị chặn dưới.`] },

  { id: "p1_4", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 1,
    text: R`Tổng của cấp số nhân lùi vô hạn $S = 1 + \dfrac{1}{3} + \dfrac{1}{9} + \dots + \dfrac{1}{3^n} + \dots$ bằng:`,
    opts: [R`$\dfrac{2}{3}$`, R`$\dfrac{3}{2}$`, R`$3$`, R`$\dfrac{4}{3}$`],
    hint: R`Áp dụng $S = \dfrac{u_1}{1 - q}$ với $u_1 = 1,\ q = \dfrac{1}{3}$.`,
    sol: [R`$S = \dfrac{1}{1 - \frac{1}{3}} = \dfrac{1}{\frac{2}{3}} = \dfrac{3}{2}$.`] },

  { id: "p1_5", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 2,
    text: R`<p>Thời gian giải một bài toán (phút) của $50$ học sinh được thống kê ở bảng sau:</p>
      <div class="tbl"><table>
        <tr><th>Thời gian (phút)</th><td>$[2;4)$</td><td>$[4;6)$</td><td>$[6;8)$</td><td>$[8;10)$</td><td>$[10;12)$</td></tr>
        <tr><th>Số học sinh</th><td>6</td><td>14</td><td>18</td><td>8</td><td>4</td></tr>
      </table></div>
      <p>Nhóm chứa mốt của mẫu số liệu trên là:</p>`,
    opts: [R`$[2;4)$`, R`$[4;6)$`, R`$[6;8)$`, R`$[8;10)$`],
    hint: R`Nhóm chứa mốt là nhóm có tần số lớn nhất.`,
    sol: [R`Tần số lớn nhất là $18$, thuộc nhóm $[6;8)$.`] },

  { id: "p1_6", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 1,
    text: R`Với bảng số liệu ở Câu 5 ($N = 50$), nhóm chứa <b>trung vị</b> $M_e$ là:`,
    opts: [R`$[4;6)$`, R`$[6;8)$`, R`$[8;10)$`, R`$[10;12)$`],
    hint: R`Tìm nhóm đầu tiên có tần số tích lũy $\ge \dfrac{N}{2} = 25$.`,
    sol: [R`Tần số tích lũy lần lượt là $6;\ 20;\ 38 \ge 25$, nên nhóm chứa trung vị là $[6;8)$.`] },

  { id: "p1_7", part: "I", lv: "de", type: "mc", pts: 0.25, correct: 3,
    text: R`Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $AB$ và $AC$. Đường thẳng $MN$ song song với mặt phẳng nào sau đây?`,
    opts: [R`$(ABC)$`, R`$(ABD)$`, R`$(ACD)$`, R`$(BCD)$`],
    hint: R`$MN$ là đường trung bình của tam giác $ABC$.`,
    sol: [R`Trong $\triangle ABC$, $MN$ là đường trung bình nên $MN \parallel BC$.`,
          R`Vì $BC \subset (BCD)$ và $MN \not\subset (BCD)$ nên $MN \parallel (BCD)$.`] },

  { id: "p1_8", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 0, fig: svgBoxTopPrime,
    text: R`Cho hình hộp $ABCD.A'B'C'D'$. Hình chiếu song song của đoạn thẳng $A'C'$ lên mặt phẳng $(ABCD)$ theo phương $B'B$ là đoạn thẳng nào?`,
    opts: [R`$AC$`, R`$BD$`, R`$AD$`, R`$BC$`],
    hint: R`Chiếu từng đầu mút $A'$ và $C'$ lên $(ABCD)$ theo phương $B'B$.`,
    sol: [R`Vì $A'A \parallel B'B$ và $C'C \parallel B'B$ nên hình chiếu của $A'$ là $A$, của $C'$ là $C$.`,
          R`Suy ra hình chiếu của đoạn $A'C'$ là đoạn $AC$.`] },

  { id: "p1_9", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 1, fig: svgPyramidTrapezoid,
    text: R`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang ($AD \parallel BC,\ AD > BC$). Gọi $E$ là giao điểm của $AB$ và $CD$. Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là:`,
    opts: [R`Đường thẳng qua $S$ và song song với $AD$`, R`Đường thẳng $SE$`, R`Đường thẳng $AC$`, R`Đường thẳng qua $S$ và song song với $AB$`],
    hint: R`Tìm hai điểm chung của $(SAB)$ và $(SCD)$.`,
    sol: [R`Hai mặt phẳng có điểm chung $S$ và điểm chung $E = AB \cap CD$. Vậy $(SAB) \cap (SCD) = SE$.`] },

  { id: "p1_10", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 0,
    text: R`Giá trị của giới hạn $\lim_{n \to +\infty}\dfrac{2\cdot 3^n - 5}{3^n + 2^n}$ bằng:`,
    opts: [R`$2$`, R`$0$`, R`$-5$`, R`$1$`],
    hint: R`Chia cả tử và mẫu cho $3^n$.`,
    sol: [R`$\lim_{n \to +\infty}\dfrac{2 - 5\cdot\left(\frac{1}{3}\right)^n}{1 + \left(\frac{2}{3}\right)^n} = \dfrac{2 - 0}{1 + 0} = 2$.`] },

  { id: "p1_11", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 2,
    text: R`Hàm số $y = \dfrac{x + 1}{x^2 - 4}$ liên tục trên khoảng nào sau đây?`,
    opts: [R`$(-3; 0)$`, R`$(-1; 3)$`, R`$(-2; 2)$`, R`$(0; 4)$`],
    hint: R`Hàm phân thức liên tục trên mọi khoảng không chứa nghiệm của mẫu số ($x = \pm 2$).`,
    sol: [R`Tập xác định $D = \mathbb{R}\setminus\{-2; 2\}$. Khoảng $(-2; 2) \subset D$ nên hàm số liên tục trên $(-2; 2)$.`] },

  { id: "p1_12", part: "I", lv: "vua", type: "mc", pts: 0.25, correct: 3, oneCol: true,
    text: R`Cho hàm số $y = f(x)$ thỏa mãn $\lim_{x \to 2^+} f(x) = 5$ và $\lim_{x \to 2^-} f(x) = 3$. Khẳng định nào sau đây đúng?`,
    opts: [R`$\lim_{x \to 2} f(x) = 4$.`,
           R`Hàm số liên tục tại $x = 2$ nếu $f(2) = 5$.`,
           R`Hàm số liên tục tại $x = 2$ nếu $f(2) = 3$.`,
           R`Không tồn tại $\lim_{x \to 2} f(x)$ và hàm số gián đoạn tại $x = 2$.`],
    hint: R`Giới hạn tại $x_0$ chỉ tồn tại khi giới hạn phải bằng giới hạn trái.`,
    sol: [R`Vì $\lim_{x \to 2^+} f(x) = 5 \ne 3 = \lim_{x \to 2^-} f(x)$ nên không tồn tại $\lim_{x \to 2} f(x)$, suy ra hàm số gián đoạn tại $x = 2$.`] },

  // ---------- PHẦN II
  { id: "p2_1", part: "II", lv: "vua", type: "tf", pts: 1,
    text: R`<p>Thu nhập theo tuần (đơn vị: triệu đồng) của $60$ công nhân tại một xưởng sản xuất được thống kê như sau:</p>
      <div class="tbl"><table>
        <tr><th>Thu nhập (triệu)</th><td>$[1;2)$</td><td>$[2;3)$</td><td>$[3;4)$</td><td>$[4;5)$</td><td>$[5;6)$</td></tr>
        <tr><th>Số công nhân</th><td>6</td><td>14</td><td>24</td><td>10</td><td>6</td></tr>
      </table></div>
      <p>Khi đó:</p>`,
    items: [
      { text: R`Cỡ mẫu là $N = 60$ và giá trị đại diện của nhóm $[3; 4)$ là $3{,}5$.`, ans: true },
      { text: R`Tứ phân vị thứ nhất (làm tròn đến hàng phần trăm) là $Q_1 \approx 2{,}64$.`, ans: true },
      { text: R`Trung vị của mẫu số liệu là $M_e = 3{,}5$.`, ans: false },
      { text: R`Mốt của mẫu số liệu (làm tròn đến hàng phần trăm) là $M_o \approx 3{,}42$.`, ans: true }
    ],
    hint: R`$\dfrac{N}{4} = 15$ thuộc nhóm $[2;3)$; $\dfrac{N}{2} = 30$ thuộc nhóm $[3;4)$; nhóm chứa mốt cũng là $[3;4)$.`,
    sol: [R`<b>a) Đúng:</b> $N = 6 + 14 + 24 + 10 + 6 = 60$; giá trị đại diện của $[3;4)$ là $3{,}5$.`,
          R`<b>b) Đúng:</b> $\dfrac{N}{4} = 15 \Rightarrow$ nhóm $[2;3)$ với $C = 6,\ n_m = 14$. $Q_1 = 2 + \dfrac{15 - 6}{14}\cdot 1 = 2 + \dfrac{9}{14} \approx 2{,}64$.`,
          R`<b>c) Sai:</b> $\dfrac{N}{2} = 30 \Rightarrow$ nhóm $[3;4)$ với $C = 20,\ n_m = 24$. $M_e = 3 + \dfrac{30 - 20}{24}\cdot 1 \approx 3{,}42 \ne 3{,}5$.`,
          R`<b>d) Đúng:</b> Nhóm $[3;4)$ có $n_3 = 24,\ n_2 = 14,\ n_4 = 10 \Rightarrow M_o = 3 + \dfrac{10}{10 + 14}\cdot 1 = 3 + \dfrac{5}{12} \approx 3{,}42$.`] },

  { id: "p2_2", part: "II", lv: "kho", type: "tf", pts: 1,
    text: R`Cho hàm số lượng giác $f(x) = 2\sin\left(x - \dfrac{\pi}{6}\right) + 1$. Xét các khẳng định sau:`,
    items: [
      { text: R`Tập xác định của hàm số là $\mathbb{R}$ và tập giá trị là $[-1; 3]$.`, ans: true },
      { text: R`$f\left(\dfrac{\pi}{6}\right) = 1$ và $f\left(\dfrac{2\pi}{3}\right) = 3$.`, ans: true },
      { text: R`Hàm số $f(x)$ là hàm số lẻ trên $\mathbb{R}$.`, ans: false },
      { text: R`Trên đoạn $[0; 2\pi]$, phương trình $f(x) = 2$ có đúng $2$ nghiệm.`, ans: true }
    ],
    hint: R`Dùng $-1 \le \sin\alpha \le 1$ cho ý a; thử $f(\pi/6)$ và $f(-\pi/6)$ cho ý c; giải $\sin(x - \frac{\pi}{6}) = \frac{1}{2}$ cho ý d.`,
    sol: [R`<b>a) Đúng:</b> $-1 \le \sin\left(x - \dfrac{\pi}{6}\right) \le 1 \Rightarrow -1 \le f(x) \le 3$.`,
          R`<b>b) Đúng:</b> $f\left(\dfrac{\pi}{6}\right) = 2\sin 0 + 1 = 1$; $f\left(\dfrac{2\pi}{3}\right) = 2\sin\dfrac{\pi}{2} + 1 = 3$.`,
          R`<b>c) Sai:</b> $f\left(\dfrac{\pi}{6}\right) = 1$, còn $f\left(-\dfrac{\pi}{6}\right) = 2\sin\left(-\dfrac{\pi}{3}\right) + 1 = 1 - \sqrt{3} \ne -1$, nên $f(x)$ không lẻ.`,
          R`<b>d) Đúng:</b> $f(x) = 2 \iff \sin\left(x - \dfrac{\pi}{6}\right) = \dfrac{1}{2} \iff x = \dfrac{\pi}{3} + k2\pi$ hoặc $x = \pi + k2\pi$. Trên $[0; 2\pi]$ có đúng $2$ nghiệm là $x = \dfrac{\pi}{3}$ và $x = \pi$.`] },

  // ---------- PHẦN III
  { id: "p3_1", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 16, label: "Số vi khuẩn:", unit: "nghìn con",
    text: R`Một loại vi khuẩn trong phòng thí nghiệm ban đầu có $500$ con, cứ sau mỗi $30$ phút số lượng lại tăng gấp đôi. Hỏi sau $2$ giờ $30$ phút có bao nhiêu <b>nghìn con</b> vi khuẩn?`,
    hint: R`$2$ giờ $30$ phút $= 150$ phút $= 5$ lần phân đôi. Nhớ đổi kết quả sang đơn vị nghìn con.`,
    sol: [R`Số lần phân đôi trong $150$ phút là $\dfrac{150}{30} = 5$ lần.`,
          R`Số vi khuẩn sau $5$ lần phân đôi: $500\cdot 2^5 = 16\,000$ con $= 16$ nghìn con.`] },

  { id: "p3_2", part: "III", lv: "vua", type: "num", pts: 0.5, ans: 6.7, tol: 0.01, show: "6,7", label: "$\\bar{x} =$", unit: "năm",
    text: R`<p>Khảo sát tuổi thọ (đơn vị: năm) của $40$ bóng đèn thu được mẫu số liệu ghép nhóm sau:</p>
      <div class="tbl"><table>
        <tr><th>Tuổi thọ (năm)</th><td>$[2;4)$</td><td>$[4;6)$</td><td>$[6;8)$</td><td>$[8;10)$</td><td>$[10;12)$</td></tr>
        <tr><th>Số bóng đèn</th><td>4</td><td>10</td><td>16</td><td>8</td><td>2</td></tr>
      </table></div>
      <p>Tính tuổi thọ trung bình $\bar{x}$ của mẫu số liệu trên.</p>`,
    hint: R`Giá trị đại diện các nhóm lần lượt là $3;\ 5;\ 7;\ 9;\ 11$.`,
    sol: [R`$\bar{x} = \dfrac{4\cdot 3 + 10\cdot 5 + 16\cdot 7 + 8\cdot 9 + 2\cdot 11}{40} = \dfrac{12 + 50 + 112 + 72 + 22}{40} = \dfrac{268}{40} = 6{,}7$ (năm).`] },

  { id: "p3_3", part: "III", lv: "kho", type: "num", pts: 0.5, ans: 11, label: "$a + b =$",
    text: R`Biết rằng $\lim_{x \to 0}\dfrac{\sqrt{3x + 16} - 4}{x} = \dfrac{a}{b}$ với $a, b \in \mathbb{N}^*$ và $\dfrac{a}{b}$ là phân số tối giản. Tính $a + b$.`,
    hint: R`Nhân tử và mẫu với lượng liên hợp $\sqrt{3x + 16} + 4$.`,
    sol: [R`$\lim_{x \to 0}\dfrac{(3x + 16) - 16}{x(\sqrt{3x + 16} + 4)} = \lim_{x \to 0}\dfrac{3}{\sqrt{3x + 16} + 4} = \dfrac{3}{4 + 4} = \dfrac{3}{8}$.`,
          R`Phân số $\dfrac{3}{8}$ tối giản nên $a = 3,\ b = 8 \Rightarrow a + b = 11$.`] },

  { id: "p3_4", part: "III", lv: "kho", type: "num", pts: 0.5, ans: 30, label: "$CK =$", unit: "cm", fig: svgThalesShelf,
    text: R`Một chậu cây dạng hình chóp cụt có đáy dưới $(ABCD)$ song song với miệng chậu $(EFGH)$, cạnh bên $AE = 40\text{ cm}$ và $CG = 50\text{ cm}$. Người ta đổ đất vào chậu sao cho mặt phẳng mặt đất $(IJKL)$ song song với đáy và cách miệng chậu dọc cạnh $AE$ một đoạn $EI = 16\text{ cm}$. Tính độ dài đoạn $CK$ (từ đáy lên đến mặt đất dọc theo cạnh $CG$, đơn vị cm).`,
    hint: R`Tính $AI = AE - EI$ trước, rồi áp dụng định lí Thales: $\dfrac{CK}{CG} = \dfrac{AI}{AE}$.`,
    sol: [R`Ta có $AI = AE - EI = 40 - 16 = 24\text{ cm}$.`,
          R`Theo định lí Thales trong không gian với $(ABCD) \parallel (IJKL) \parallel (EFGH)$: $\dfrac{CK}{CG} = \dfrac{AI}{AE} \iff \dfrac{CK}{50} = \dfrac{24}{40} = \dfrac{3}{5} \Rightarrow CK = 30\text{ cm}$.`] },

  // ---------- PHẦN IV
  { id: "p4_1", part: "IV", lv: "kho", type: "essay", pts: 1,
    text: R`<p><b>a)</b> Giải phương trình lượng giác: $\sin 2x = \cos\left(x + \dfrac{\pi}{6}\right)$.</p>
      <p><b>b)</b> Tính giới hạn dãy số: $\lim_{n \to +\infty}\left(\sqrt{n^2 + 4n} - n\right)$.</p>`,
    subPts: [
      { label: "Ý a) Giải phương trình lượng giác", pts: 0.5 },
      { label: "Ý b) Tính giới hạn dãy số", pts: 0.5 }
    ],
    hint: R`Ý a: đổi $\cos\left(x + \frac{\pi}{6}\right) = \sin\left(\frac{\pi}{2} - x - \frac{\pi}{6}\right) = \sin\left(\frac{\pi}{3} - x\right)$. Ý b: nhân liên hợp $\sqrt{n^2 + 4n} + n$.`,
    sol: [
      R`<b>a) (0,5đ)</b> $\sin 2x = \sin\left(\dfrac{\pi}{2} - x - \dfrac{\pi}{6}\right) = \sin\left(\dfrac{\pi}{3} - x\right)$ $\iff \left[\begin{array}{l} 2x = \dfrac{\pi}{3} - x + k2\pi \\ 2x = \pi - \left(\dfrac{\pi}{3} - x\right) + k2\pi \end{array}\right.$ $\iff \left[\begin{array}{l} x = \dfrac{\pi}{9} + k\dfrac{2\pi}{3} \\ x = \dfrac{2\pi}{3} + k2\pi \end{array}\right.\ (k \in \mathbb{Z})$.`,
      R`<b>b) (0,5đ)</b> $\lim_{n \to +\infty}\left(\sqrt{n^2 + 4n} - n\right)$ $= \lim_{n \to +\infty}\dfrac{(n^2 + 4n) - n^2}{\sqrt{n^2 + 4n} + n}$ $= \lim_{n \to +\infty}\dfrac{4n}{n\left(\sqrt{1 + \frac{4}{n}} + 1\right)}$ $= \dfrac{4}{1 + 1} = 2$.`
    ] },

  { id: "p4_2", part: "IV", lv: "kho", type: "essay", pts: 1,
    text: R`<p><b>a)</b> Chứng minh rằng phương trình $x^3 - 3x + 1 = 0$ có ít nhất một nghiệm thuộc khoảng $(0; 1)$.</p>
      <p><b>b)</b> Cho tam giác đều $A_1B_1C_1$ có cạnh bằng $4\text{ cm}$. Nối trung điểm các cạnh của tam giác $A_1B_1C_1$ ta được tam giác đều $A_2B_2C_2$; tiếp tục nối trung điểm các cạnh của $A_2B_2C_2$ được tam giác đều $A_3B_3C_3$, và cứ tiếp tục mãi như vậy. Tính tổng chu vi của tất cả các tam giác đều tạo thành.</p>`,
    subPts: [
      { label: "Ý a) Chứng minh phương trình có nghiệm trên (0; 1)", pts: 0.5 },
      { label: "Ý b) Tổng chu vi dãy tam giác đều (CSN lùi vô hạn)", pts: 0.5 }
    ],
    hint: R`Ý a: xét hàm $f(x) = x^3 - 3x + 1$ liên tục trên $[0; 1]$, tính $f(0)\cdot f(1)$. Ý b: chu vi các tam giác lập thành CSN lùi vô hạn với $u_1 = 12,\ q = \dfrac{1}{2}$.`,
    sol: [
      R`<b>a) (0,5đ)</b> Xét hàm số $f(x) = x^3 - 3x + 1$. Đây là hàm đa thức nên liên tục trên $\mathbb{R}$, suy ra liên tục trên đoạn $[0; 1]$.`,
      R`Ta có $f(0) = 1 > 0$ và $f(1) = 1 - 3 + 1 = -1 < 0 \Rightarrow f(0)\cdot f(1) = -1 < 0$. Theo định lí về hàm số liên tục, phương trình $x^3 - 3x + 1 = 0$ có ít nhất một nghiệm thuộc $(0; 1)$.`,
      R`<b>b) (0,5đ)</b> Tam giác đầu có chu vi $P_1 = 3\cdot 4 = 12\text{ cm}$. Mỗi tam giác sau có cạnh bằng một nửa cạnh tam giác trước nên chu vi lập thành CSN lùi vô hạn có $u_1 = 12,\ q = \dfrac{1}{2}$ ($|q| < 1$).`,
      R`Tổng chu vi của tất cả các tam giác đều: $S = \dfrac{u_1}{1 - q} = \dfrac{12}{1 - \frac{1}{2}} = 24\text{ cm}$.`
    ] },

  { id: "p4_3", part: "IV", lv: "kho", type: "essay", pts: 1, fig: svgPyramidTrapezoid,
    text: R`<p>Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với $AD \parallel BC$ và $AD = 2BC$. Gọi $M$ là trung điểm của $AD$ và $K$ là trung điểm của $SD$.</p>
      <p><b>a)</b> Xác định giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$.</p>
      <p><b>b)</b> Chứng minh rằng mặt phẳng $(CMK)$ song song với mặt phẳng $(SAB)$.</p>`,
    subPts: [
      { label: "Ý a) Xác định giao tuyến (SAB) và (SCD)", pts: 0.5 },
      { label: "Ý b) Chứng minh (CMK) // (SAB)", pts: 0.5 }
    ],
    hint: R`Ý b: xét hình bình hành $ABCM$ để có $CM \parallel AB$, và đường trung bình $MK$ trong $\triangle SAD$ để có $MK \parallel SA$.`,
    sol: [
      R`<b>a) (0,5đ)</b> $S$ là điểm chung thứ nhất. Trong $(ABCD)$, vì $AD \parallel BC$ và $AD = 2BC$ nên hai cạnh bên $AB$ và $CD$ cắt nhau tại $E$. Khi đó $E \in (SAB) \cap (SCD)$, vậy $(SAB) \cap (SCD) = SE$.`,
      R`<b>b) (0,5đ)</b> Vì $M$ là trung điểm $AD$ và $AD = 2BC$ nên $AM = BC$ và $AM \parallel BC \Rightarrow ABCM$ là hình bình hành $\Rightarrow CM \parallel AB$. Mà $AB \subset (SAB)$ và $CM \not\subset (SAB) \Rightarrow CM \parallel (SAB)$.`,
      R`Trong $\triangle SAD$, $M$ là trung điểm $AD$ và $K$ là trung điểm $SD$ nên $MK$ là đường trung bình $\Rightarrow MK \parallel SA$. Mà $SA \subset (SAB)$ và $MK \not\subset (SAB) \Rightarrow MK \parallel (SAB)$.`,
      R`Trong $(CMK)$, hai đường thẳng $CM$ và $MK$ cắt nhau tại $M$ và cùng song song với $(SAB)$, suy ra $(CMK) \parallel (SAB)$.`
    ] }
];

// ---------- CÔNG THỨC GỢI Ý RIÊNG CHO TỪNG CÂU (CHỈ HIỆN KHI BẤM NÚT "CÔNG THỨC")
const F = {
  ptCos1:   R`$\cos x = 1 \iff x = k2\pi\ (k \in \mathbb{Z})$; $\cos x = \cos\alpha \iff x = \pm\alpha + k2\pi$.`,
  ptSin0:   R`$\sin x = 0 \iff x = k\pi\ (k \in \mathbb{Z})$; $\sin x = \sin\alpha \iff x = \alpha + k2\pi$ hoặc $x = \pi - \alpha + k2\pi$.`,
  ptTan:    R`$\tan x = \tan\alpha \iff x = \alpha + k\pi\ (k \in \mathbb{Z},\ \cos x \ne 0)$.`,
  circle:   R`Trên đường tròn lượng giác, điểm $M(x; y)$ biểu diễn góc $\alpha$ có $\cos\alpha = x,\ \sin\alpha = y,\ \tan\alpha = \dfrac{y}{x}$.`,
  trigF:    R`$\cos(a \pm b) = \cos a\cos b \mp \sin a\sin b$; $\sin(a \pm b) = \sin a\cos b \pm \cos a\sin b$; $\sin 2a = 2\sin a\cos a$; $\cos 2a = 2\cos^2 a - 1$.`,
  mono:     R`Dãy tăng: $u_{n+1} - u_n > 0$; dãy giảm: $u_{n+1} - u_n < 0$. Phân thức $\dfrac{an+b}{cn+d}$: tách phần nguyên để nhận xét.`,
  bound:    R`Dãy bị chặn $\iff$ tồn tại hai số $m, M$ sao cho $m \le u_n \le M$ với mọi $n \in \mathbb{N}^*$.`,
  csc:      R`Cấp số cộng: $u_n = u_1 + (n - 1)d$; $S_n = \dfrac{n(u_1 + u_n)}{2} = \dfrac{n[2u_1 + (n - 1)d]}{2}$.`,
  csn:      R`Cấp số nhân: $u_n = u_1\cdot q^{n-1}$; $S_n = u_1\cdot\dfrac{1 - q^n}{1 - q}\ (q \ne 1)$.`,
  csnInf:   R`Tổng cấp số nhân lùi vô hạn ($|q| < 1$): $S = \dfrac{u_1}{1 - q}$.`,
  mid:      R`Giá trị đại diện của nhóm $[a_i; a_{i+1})$ là $c_i = \dfrac{a_i + a_{i+1}}{2}$.`,
  sizeN:    R`Cỡ mẫu bằng tổng tất cả các tần số: $N = n_1 + n_2 + \dots + n_k$.`,
  mgrp:     R`Nhóm chứa mốt là nhóm có tần số lớn nhất; nhóm chứa trung vị là nhóm đầu tiên có tần số tích lũy $\ge \dfrac{N}{2}$.`,
  mean:     R`Số trung bình: $\bar{x} = \dfrac{n_1 c_1 + \dots + n_k c_k}{N}$, với $c_i = \dfrac{a_i + a_{i+1}}{2}$.`,
  modeMe:   R`$M_o = a_j + \dfrac{n_j - n_{j-1}}{(n_j - n_{j-1}) + (n_j - n_{j+1})}\cdot h$; $M_e = a_m + \dfrac{\frac{N}{2} - C}{n_m}\cdot h$.`,
  statAll:  R`$\bar{x} = \dfrac{\sum n_i c_i}{N}$; $M_o = a_j + \dfrac{n_j - n_{j-1}}{(n_j - n_{j-1}) + (n_j - n_{j+1})}\cdot h$; $Q_k = a_m + \dfrac{\text{mốc} - C}{n_m}\cdot h$ ($\frac{N}{4}, \frac{N}{2}, \frac{3N}{4}$).`,
  me:       R`Trung vị: $M_e = a_m + \dfrac{\frac{N}{2} - C}{n_m}\cdot(a_{m+1} - a_m)$ (với $C < \dfrac{N}{2} \le C + n_m$).`,
  q3:       R`Tứ phân vị thứ ba: $Q_3 = a_q + \dfrac{\frac{3N}{4} - C_3}{n_q}\cdot(a_{q+1} - a_q)$ (với $C_3 < \dfrac{3N}{4} \le C_3 + n_q$).`,
  mpSS:     R`Hai mặt phẳng song song $(P) \parallel (Q)$ khi $(P)$ chứa hai đường thẳng cắt nhau cùng song song với $(Q)$.`,
  dSSmp:    R`Đường thẳng song song mặt phẳng: $d \not\subset (P)$ và $d \parallel d' \subset (P) \Rightarrow d \parallel (P)$.`,
  proj:     R`Phép chiếu song song lên $(P)$ theo phương $\Delta$: hình chiếu của $M$ là giao điểm của đường thẳng qua $M$ song song $\Delta$ với $(P)$.`,
  gtSS:     R`Định lí giao tuyến: $S \in (P) \cap (Q)$, $a \subset (P),\ b \subset (Q)$ với $a \parallel b \Rightarrow$ giao tuyến đi qua $S$ và song song $a, b$.`,
  gt2pt:    R`Giao tuyến hai mặt phẳng là đường thẳng đi qua $2$ điểm chung phân biệt của chúng.`,
  thales:   R`Định lí Thales trong không gian: ba mặt phẳng đôi một song song chắn trên hai cát tuyến các đoạn tỉ lệ $\dfrac{EI}{AE} = \dfrac{GK}{CG}$ và $\dfrac{AI}{AE} = \dfrac{CK}{CG}$.`,
  limSeq:   R`$\lim q^n = 0$ khi $|q| < 1$; $\lim\dfrac{1}{n^k} = 0$. Dạng phân thức đa thức: chia tử và mẫu cho $n^k$ bậc cao nhất.`,
  limExp:   R`Giới hạn chứa $a^n, b^n$: chia cả tử và mẫu cho cơ số có trị tuyệt đối lớn nhất; nhớ $\lim q^n = 0$ khi $|q| < 1$.`,
  limFun:   R`$\lim_{x \to x_0}[a f(x) + b g(x)] = a\lim_{x \to x_0} f(x) + b\lim_{x \to x_0} g(x)$; giới hạn tại $x_0$ tồn tại $\iff \lim_{x \to x_0^+} f(x) = \lim_{x \to x_0^-} f(x)$.`,
  limRoot:  R`Khử dạng $\dfrac{0}{0}$ hoặc $\infty - \infty$ có căn: nhân với lượng liên hợp $(\sqrt{A} - B)(\sqrt{A} + B) = A - B^2$.`,
  cont:     R`Hàm số $f(x)$ liên tục tại $x_0 \iff x_0 \in D$ và $\lim_{x \to x_0} f(x) = f(x_0)$. Hàm phân thức gián đoạn tại nghiệm của mẫu số.`,
  ivt:      R`Định lí giá trị trung gian: $f$ liên tục trên $[a; b]$ và $f(a)\cdot f(b) < 0 \Rightarrow f(x) = 0$ có ít nhất một nghiệm thuộc $(a; b)$.`,
  funcSin:  R`$-1 \le \sin u \le 1$; hàm lẻ thỏa $f(-x) = -f(x)$; $\sin u = \sin\alpha \iff u = \alpha + k2\pi$ hoặc $u = \pi - \alpha + k2\pi$.`,
  tl1:      R`a) $\cos u = \cos\alpha \iff u = \pm\alpha + k2\pi$; $\sin u = \sin\alpha \iff u = \alpha + k2\pi$ hoặc $\pi - \alpha + k2\pi$.<br>b) Dạng $\dfrac{0}{0}$ / $\infty - \infty$ chứa căn: nhân liên hợp $(\sqrt{A} - B)(\sqrt{A} + B) = A - B^2$.`,
  tl2a:     R`a) Liên tục tại $x_0 \iff \lim_{x \to x_0} f(x) = f(x_0)$.<br>b) CSN lùi vô hạn ($|q| < 1$): $S = \dfrac{u_1}{1 - q}$; lãi kép $p\%$/năm: $A_n = A_0\left(1 + \frac{p}{100}\right)^n$.`,
  tl2b:     R`a) $f$ liên tục trên $[a; b]$ và $f(a)\cdot f(b) < 0 \Rightarrow \exists c \in (a; b): f(c) = 0$.<br>b) Tổng CSN lùi vô hạn ($|q| < 1$): $S = \dfrac{u_1}{1 - q}$.`,
  tl3:      R`a) Tìm $2$ điểm chung phân biệt (hoặc $1$ điểm chung + $2$ đường song song).<br>b) $d \parallel (P)$ khi $d \parallel d' \subset (P)$; $(P) \parallel (Q)$ khi có $2$ đường cắt nhau cùng song song $(Q)$. Trọng tâm tam giác chia trung tuyến theo tỉ số $\dfrac{1}{3}$ từ cạnh đáy.`
};

function attachFormulas(list, map) {
  return list.map(q => (map[q.id] ? Object.assign({ formula: map[q.id] }, q) : q));
}

const F1 = {
  p1_1: F.ptCos1, p1_2: F.circle, p1_3: F.mono, p1_4: F.csn,
  p1_5: F.mid, p1_6: F.sizeN, p1_7: F.mpSS, p1_8: F.proj, p1_9: F.gtSS,
  p1_10: F.limSeq, p1_11: F.cont, p1_12: F.limFun,
  p2_1: F.modeMe, p2_2: F.csc,
  p3_1: F.csc, p3_2: F.me, p3_3: F.limSeq, p3_4: F.thales,
  p4_1: F.tl1, p4_2: F.tl2a, p4_3: F.tl3
};
const F2 = {
  p1_1: F.ptSin0, p1_2: F.circle, p1_3: F.mono, p1_4: F.csc,
  p1_5: F.mid, p1_6: F.sizeN, p1_7: F.mpSS, p1_8: F.proj, p1_9: F.gtSS,
  p1_10: F.limSeq, p1_11: F.cont, p1_12: F.limFun,
  p2_1: F.statAll, p2_2: F.csn,
  p3_1: F.csc, p3_2: F.q3, p3_3: F.limSeq, p3_4: F.thales,
  p4_1: F.tl1, p4_2: F.tl2a, p4_3: F.tl3
};
const F3 = {
  p1_1: F.ptTan, p1_2: F.trigF, p1_3: F.bound, p1_4: F.csnInf,
  p1_5: F.mgrp, p1_6: F.mgrp, p1_7: F.dSSmp, p1_8: F.proj, p1_9: F.gt2pt,
  p1_10: F.limExp, p1_11: F.cont, p1_12: F.limFun,
  p2_1: F.statAll, p2_2: F.funcSin,
  p3_1: F.csn, p3_2: F.mean, p3_3: F.limRoot, p3_4: F.thales,
  p4_1: F.tl1, p4_2: F.tl2b, p4_3: F.tl3
};

window.LESSON = {
  parts: PARTS,
  sets: [attachFormulas(QS1, F1), attachFormulas(QS2, F2), attachFormulas(QS3, F3)],
  scoring: "points",
  timer: true,
  intro: `Bộ <b>3 đề thi thử Học kì I</b> bám sát ma trận đề cương THPT Trần Phú – Hoàn Kiếm (90 phút · 10,0 điểm). ` +
    `Đề 1 bám sát đề tham khảo trong đề cương; Đề 2 và Đề 3 mới cùng cấu trúc. ` +
    `Cần tra công thức? Xem <a href="bai.html?b=on-tap-hk1-ly-thuyet#ly-thuyet"><b>Tổng hợp lý thuyết 5 chương</b></a>.`
};
})();
