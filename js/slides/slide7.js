registerSlide('slide7', `
<h2>Ch7: 大型開放經濟 / 兩國模型</h2>

<details class="toggle-section">
<summary>這一章在講什麼？</summary>
<div class="toggle-content">
<ul>
  <li>前幾章：國家規模夠小 → 世界利率 $r^*$ 是外生給定的（Price-taker）</li>
  <li>但對美國這類大型經濟體不成立 → 美國是 <strong>Price-maker</strong></li>
  <li>核心：世界利率不再外生 given，而是由兩國互動共同決定的<strong>內生變數</strong></li>
</ul>

<div class="callout callout-important">
讀完這章要能回答：
<ul>
  <li>$r^*$ 由什麼決定？</li>
  <li>CA 方向取決於什麼？</li>
  <li>大國 shock 如何傳導？</li>
  <li>國家規模如何影響？</li>
  <li>Global Saving Glut vs Made in USA？</li>
</ul>
</div>

<p>Small open economy 是 large open economy 在 $\\alpha \\to 0$ 時的極限特例。</p>
</div>
</details>

<details class="toggle-section">
<summary>兩國模型的基本架構</summary>
<div class="toggle-content">

<details>
<summary>設定與均衡條件</summary>
<ul>
  <li>兩個國家：US 和 RW（Rest of World）</li>
  <li>全球經常帳清算條件：
    <div class="formula-box">$$CA^{US} + CA^{RW} = 0$$</div>
  </li>
</ul>
</details>

<details>
<summary>CA Schedules 與世界均衡利率</summary>
<p>兩國的 CA schedule 都對利率遞增。為什麼？</p>
<div class="formula-box">
$r \\uparrow \\;\\Longrightarrow\\; S \\uparrow,\\; I \\downarrow \\;\\Longrightarrow\\; CA = S - I \\uparrow$
</div>
<p>均衡世界利率 $r^*$ 位於兩國 autarky 利率之間。</p>
</details>

<details>
<summary>圖形：CA 均衡</summary>
<p><strong>基本均衡圖</strong>：兩條 CA 曲線交於均衡點 A</p>
<svg viewBox="0 0 420 320" width="420" height="320" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border:1px solid #ccc;display:block;margin:1em auto;">
  <!-- Axes -->
  <line x1="60" y1="280" x2="390" y2="280" stroke="#333" stroke-width="2"/>
  <line x1="60" y1="280" x2="60" y2="30" stroke="#333" stroke-width="2"/>
  <!-- Axis labels -->
  <text x="225" y="310" text-anchor="middle" font-size="14" fill="#333">$CA^{US}$</text>
  <text x="25" y="155" text-anchor="middle" font-size="14" fill="#333" transform="rotate(-90,25,155)">$r^*$</text>
  <!-- CA^US line (upward sloping, blue) -->
  <line x1="100" y1="250" x2="350" y2="80" stroke="#2563eb" stroke-width="2.5"/>
  <text x="355" y="75" font-size="13" fill="#2563eb">$CA^{US}$</text>
  <!-- CA^RW line (downward sloping, red, reflected) -->
  <line x1="100" y1="80" x2="350" y2="250" stroke="#dc2626" stroke-width="2.5"/>
  <text x="355" y="255" font-size="13" fill="#dc2626">$CA^{RW}$</text>
  <!-- Equilibrium point A -->
  <circle cx="225" cy="165" r="5" fill="#333"/>
  <text x="235" y="155" font-size="14" font-weight="bold" fill="#333">A</text>
  <!-- Dashed lines to axes -->
  <line x1="60" y1="165" x2="225" y2="165" stroke="#999" stroke-width="1" stroke-dasharray="5,4"/>
  <text x="40" y="170" font-size="12" fill="#333">$r^*$</text>
  <line x1="225" y1="165" x2="225" y2="280" stroke="#999" stroke-width="1" stroke-dasharray="5,4"/>
  <text x="220" y="295" font-size="12" fill="#333">0</text>
</svg>
</details>

<details>
<summary>圖形：封閉經濟（Autarky）對照</summary>
<p>B = US autarky 利率（較低），C = RW autarky 利率（較高），A = 開放經濟均衡 $r^*$</p>
<svg viewBox="0 0 420 320" width="420" height="320" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border:1px solid #ccc;display:block;margin:1em auto;">
  <!-- Axes -->
  <line x1="60" y1="280" x2="390" y2="280" stroke="#333" stroke-width="2"/>
  <line x1="60" y1="280" x2="60" y2="30" stroke="#333" stroke-width="2"/>
  <text x="225" y="310" text-anchor="middle" font-size="14" fill="#333">$CA^{US}$</text>
  <text x="25" y="155" text-anchor="middle" font-size="14" fill="#333" transform="rotate(-90,25,155)">$r$</text>
  <!-- CA^US line -->
  <line x1="100" y1="250" x2="350" y2="80" stroke="#2563eb" stroke-width="2.5"/>
  <text x="355" y="75" font-size="13" fill="#2563eb">$CA^{US}$</text>
  <!-- CA^RW line -->
  <line x1="100" y1="80" x2="350" y2="250" stroke="#dc2626" stroke-width="2.5"/>
  <text x="355" y="255" font-size="13" fill="#dc2626">$CA^{RW}$</text>
  <!-- Point A (equilibrium) -->
  <circle cx="225" cy="165" r="5" fill="#333"/>
  <text x="235" y="155" font-size="14" font-weight="bold" fill="#333">A</text>
  <!-- Point B (US autarky, lower r, on CA^US at CA=0) -->
  <circle cx="225" cy="210" r="5" fill="#2563eb"/>
  <text x="235" y="215" font-size="14" font-weight="bold" fill="#2563eb">B</text>
  <line x1="60" y1="210" x2="225" y2="210" stroke="#2563eb" stroke-width="1" stroke-dasharray="4,4"/>
  <text x="30" y="215" font-size="11" fill="#2563eb">$r^{US}_{aut}$</text>
  <!-- Point C (RW autarky, higher r, on CA^RW at CA=0) -->
  <circle cx="225" cy="120" r="5" fill="#dc2626"/>
  <text x="235" y="115" font-size="14" font-weight="bold" fill="#dc2626">C</text>
  <line x1="60" y1="120" x2="225" y2="120" stroke="#dc2626" stroke-width="1" stroke-dasharray="4,4"/>
  <text x="30" y="125" font-size="11" fill="#dc2626">$r^{RW}_{aut}$</text>
  <!-- r* line -->
  <line x1="60" y1="165" x2="225" y2="165" stroke="#999" stroke-width="1" stroke-dasharray="5,4"/>
  <text x="40" y="170" font-size="12" fill="#333">$r^*$</text>
</svg>
<p>開放後，$r^*$ 介於 $r^{US}_{aut}$ 和 $r^{RW}_{aut}$ 之間。</p>
</details>

<details>
<summary>衝擊分析：美國投資激增</summary>
<p>US CA schedule 左移 → $r^*$ 上升 → US deficit 變大</p>
<svg viewBox="0 0 420 340" width="420" height="340" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border:1px solid #ccc;display:block;margin:1em auto;">
  <!-- Axes -->
  <line x1="60" y1="290" x2="390" y2="290" stroke="#333" stroke-width="2"/>
  <line x1="60" y1="290" x2="60" y2="30" stroke="#333" stroke-width="2"/>
  <text x="225" y="325" text-anchor="middle" font-size="14" fill="#333">$CA^{US}$</text>
  <text x="25" y="160" text-anchor="middle" font-size="14" fill="#333" transform="rotate(-90,25,160)">$r$</text>
  <!-- Original CA^US (blue solid) -->
  <line x1="130" y1="260" x2="350" y2="80" stroke="#2563eb" stroke-width="2"/>
  <text x="355" y="75" font-size="12" fill="#2563eb">$CA^{US}$</text>
  <!-- Shifted CA^US (blue dashed, left) -->
  <line x1="80" y1="260" x2="300" y2="80" stroke="#2563eb" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="305" y="75" font-size="12" fill="#2563eb">$CA^{US\\prime}$</text>
  <!-- Shift arrow -->
  <line x1="260" y1="150" x2="210" y2="150" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arrowBlue)"/>
  <defs>
    <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
      <path d="M0,0 L8,3 L0,6 Z" fill="#2563eb"/>
    </marker>
    <marker id="arrowRed" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
      <path d="M0,0 L8,3 L0,6 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- CA^RW (red, unchanged) -->
  <line x1="100" y1="80" x2="350" y2="260" stroke="#dc2626" stroke-width="2"/>
  <text x="355" y="265" font-size="12" fill="#dc2626">$CA^{RW}$</text>
  <!-- Old equilibrium A -->
  <circle cx="237" cy="170" r="5" fill="#888"/>
  <text x="245" y="165" font-size="14" font-weight="bold" fill="#888">A</text>
  <!-- New equilibrium A' -->
  <circle cx="210" cy="148" r="5" fill="#333"/>
  <text x="218" y="143" font-size="14" font-weight="bold" fill="#333">A'</text>
  <!-- r* lines -->
  <line x1="60" y1="170" x2="237" y2="170" stroke="#888" stroke-width="1" stroke-dasharray="4,4"/>
  <text x="30" y="175" font-size="11" fill="#888">$r^*$</text>
  <line x1="60" y1="148" x2="210" y2="148" stroke="#333" stroke-width="1" stroke-dasharray="4,4"/>
  <text x="25" y="148" font-size="11" fill="#333">$r^{*\\prime}$</text>
</svg>
</details>

</div>
</details>

<details class="toggle-section">
<summary>微觀基礎：從 household optimization 推導均衡</summary>
<div class="toggle-content">

<details>
<summary>模型設定</summary>
<ul>
  <li>兩期稟賦經濟（Two-period endowment economy）</li>
  <li>Log utility: $u(C) = \\ln C$</li>
  <li>初始條件：$B_0^{US} = 0$（無初始外債）</li>
</ul>
</details>

<details>
<summary>US 最適消費與 CA Schedule</summary>
<p>US 最適消費：</p>
<div class="formula-box">
$$C_1^{US} = \\frac{1}{2}\\left(Q_1^{US} + \\frac{Q_2^{US}}{1+r_1}\\right)$$
</div>
<p>US CA Schedule：</p>
<div class="formula-box">
$$CA^{US}(r_1) = \\frac{1}{2}Q_1^{US} - \\frac{1}{2}\\frac{Q_2^{US}}{1+r_1}$$
</div>
<p>RW 的 CA Schedule 對稱推導，形式相同。</p>
</details>

<details>
<summary>世界均衡利率</summary>
<div class="formula-box">
$$r^* = \\frac{Q_2^W}{Q_1^W} - 1$$
</div>
<p>其中 $Q_t^W = Q_t^{US} + Q_t^{RW}$。</p>
<div class="callout callout-important">
$r^*$ 只取決於全球總 endowment path，<strong>不取決於分配</strong>（distribution across countries）。
</div>
</details>

<details>
<summary>CA 方向判定</summary>
<p>US 產生 surplus（$CA^{US} > 0$）的條件：</p>
<div class="formula-box">
$$\\frac{Q_1^{US}}{Q_1^{RW}} > \\frac{Q_2^{US}}{Q_2^{RW}}$$
</div>
<p>直覺：US 在 period 1 相對稟賦較豐裕 → 借出資金 → CA surplus。</p>
</details>

</div>
</details>

<details class="toggle-section">
<summary>國際傳導：大國 shock 如何外溢</summary>
<div class="toggle-content">
<p>大國的 shock 透過世界利率 $r^*$ 傳導至其他國家：</p>
<table>
  <thead>
    <tr><th>US Shock</th><th>$C_1^{US}$</th><th>$r^*$</th><th>$C_1^{RW}$</th></tr>
  </thead>
  <tbody>
    <tr><td>$Q_1^{US} \\uparrow$</td><td>$\\uparrow$</td><td>$\\downarrow$</td><td>$\\uparrow$</td></tr>
    <tr><td>$Q_2^{US} \\uparrow$</td><td>$\\uparrow$</td><td>$\\uparrow$</td><td>$\\downarrow$</td></tr>
  </tbody>
</table>
<ul>
  <li>$Q_1^{US} \\uparrow$：US 當期稟賦增加 → 全球資金供給增加 → $r^* \\downarrow$ → RW 消費受益</li>
  <li>$Q_2^{US} \\uparrow$：US 未來稟賦增加 → 全球未來供給增加 → $r^* \\uparrow$ → RW 當期消費受損</li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>國家規模（Country Size）的作用</summary>
<div class="toggle-content">
<p>加入 household 數量 $N^{US}$, $N^{RW}$，定義人口份額：</p>
<div class="formula-box">
$$\\alpha = \\frac{N^{US}}{N^{US} + N^{RW}}$$
</div>
<p>世界均衡利率變為：</p>
<div class="formula-box">
$$r^* = \\frac{\\alpha\\, Q_2^{US} + (1-\\alpha)\\, Q_2^{RW}}{\\alpha\\, Q_1^{US} + (1-\\alpha)\\, Q_1^{RW}} - 1$$
</div>

<details>
<summary>兩個極限情形</summary>
<table>
  <thead>
    <tr><th>極限</th><th>含義</th><th>結果</th></tr>
  </thead>
  <tbody>
    <tr><td>$\\alpha \\to 1$</td><td>US 占全世界</td><td><strong>封閉經濟</strong>（$r^*$ 完全由 US 決定）</td></tr>
    <tr><td>$\\alpha \\to 0$</td><td>US 無限小</td><td><strong>小型開放經濟</strong>（US 是 price-taker）</td></tr>
  </tbody>
</table>
</details>

</div>
</details>

<details class="toggle-section">
<summary>美國 CA Deficit 的兩種解釋</summary>
<div class="toggle-content">

<details>
<summary>事實</summary>
<ul>
  <li>1996 年：deficit &approx; 1.5% GDP</li>
  <li>2006 年：deficit &approx; 6% GDP</li>
  <li>2009 年：deficit &approx; 3% GDP</li>
</ul>
</details>

<details>
<summary>假說 1：Global Saving Glut（GSG）</summary>
<ul>
  <li>RW 儲蓄增加 → RW CA schedule 右移</li>
  <li>$r^* \\downarrow$</li>
  <li>US deficit 擴大</li>
</ul>
</details>

<details>
<summary>假說 2：Made in the USA</summary>
<ul>
  <li>US 儲蓄下降 / 投資上升 → US CA schedule 左移</li>
  <li>$r^* \\uparrow$</li>
  <li>US deficit 擴大</li>
</ul>
</details>

<details>
<summary>如何判別？</summary>
<p>兩種假說都能解釋 deficit 擴大，但 $r^*$ 方向<strong>相反</strong>：</p>
<table>
  <thead>
    <tr><th>假說</th><th>US CA</th><th>$r^*$ 方向</th></tr>
  </thead>
  <tbody>
    <tr><td>Global Saving Glut</td><td>Deficit 擴大</td><td>$\\downarrow$ 下降</td></tr>
    <tr><td>Made in USA</td><td>Deficit 擴大</td><td>$\\uparrow$ 上升</td></tr>
  </tbody>
</table>
<div class="callout callout-important">
資料顯示：危機前（pre-crisis）支持 GSG 假說；危機後（post-crisis）Made in USA 的解釋更重要。
</div>
</details>

</div>
</details>

<details class="toggle-section">
<summary>Exercise 7.5：兩國稟賦經濟</summary>
<div class="toggle-content">
<p><strong>設定</strong>：US 和 Europe，$\\alpha = 0.5$（等規模）</p>

<details>
<summary>Q1: Symmetric baseline</summary>
<p>$(Q_1^{US}, Q_2^{US}) = (10, 10)$，$(Q_1^{EU}, Q_2^{EU}) = (10, 10)$</p>
<div class="formula-box">
$$r^* = \\frac{10+10}{10+10} - 1 = 0, \\quad CA^{US} = 0$$
</div>
</details>

<details>
<summary>Q2: Temporary US contraction</summary>
<p>$(Q_1^{US}, Q_2^{US}) = (8, 10)$，EU 不變</p>
<div class="formula-box">
$$r^* = \\frac{10+10}{8+10} - 1 = \\frac{1}{9}, \\quad CA^{US} = -\\frac{1}{2}$$
</div>
<p>暫時性衰退 → $r^* \\uparrow$ → US 借入資金 → CA deficit</p>
</details>

<details>
<summary>Q3: Protracted US contraction</summary>
<p>$(Q_1^{US}, Q_2^{US}) = (8, 6)$，EU 不變</p>
<div class="formula-box">
$$r^* = \\frac{6+10}{8+10} - 1 = -\\frac{1}{9}, \\quad CA^{US} = +\\frac{5}{8}$$
</div>
<p>持續性衰退 → $r^* \\downarrow$ → US 反而借出資金 → CA surplus</p>
</details>

<details>
<summary>比較表格</summary>
<table>
  <thead>
    <tr><th>情境</th><th>$(Q_1^{US}, Q_2^{US})$</th><th>$r^*$</th><th>$CA^{US}$</th></tr>
  </thead>
  <tbody>
    <tr><td>Baseline</td><td>(10, 10)</td><td>0</td><td>0</td></tr>
    <tr><td>Temporary contraction</td><td>(8, 10)</td><td>$+1/9$</td><td>$-1/2$</td></tr>
    <tr><td>Protracted contraction</td><td>(8, 6)</td><td>$-1/9$</td><td>$+5/8$</td></tr>
  </tbody>
</table>
</details>

<details>
<summary>Q4: 2008 Great Recession 的解讀</summary>
<p>2008 金融危機期間 $r^* \\downarrow$，表明市場認為這是 <strong>protracted contraction</strong>（持續性衰退），而非僅是暫時性的。</p>
<div class="callout callout-important">
Shock 的<strong>持續性</strong>（persistence）比<strong>幅度</strong>（magnitude）更能決定 CA 方向。
</div>
</details>

</div>
</details>

<details class="toggle-section">
<summary>三個重要的觀念</summary>
<div class="toggle-content">
<ol>
  <li><strong>觀念 1</strong>：大型開放經濟中，$r^*$ 是<strong>內生的</strong>，由全球的 saving 和 investment 共同決定。</li>
  <li><strong>觀念 2</strong>：CA 方向取決於<strong>相對 endowment path 的變化</strong>，而非單一國家的絕對水準。</li>
  <li><strong>觀念 3</strong>：Global Saving Glut vs Made in USA 的辯論可以用 $r^*$ 的方向來判別。</li>
</ol>
</div>
</details>
`);
