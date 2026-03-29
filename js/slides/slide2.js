registerSlide('slide2', `
<h2>經常帳可持續性</h2>

<details class="toggle-section">
<summary>這一章在講什麼？</summary>
<div class="toggle-content">
<ul>
  <li>上一章是「看帳」，這一章開始問「這筆帳撐不撐得下去？」</li>
  <li>核心問題：經常帳赤字（current account deficit）是否可持續？</li>
  <li>不是在問「赤字好不好」，而是從跨期預算限制的角度看是否可償還</li>
  <li>讀完要能回答：
    <ol>
      <li>淨債務國能否永遠維持貿易赤字？</li>
      <li>淨債務國能否永遠維持經常帳赤字？</li>
      <li>有限期和無限期答案一不一樣？</li>
      <li>CA 除了 $CA = TB + rB_{t-1}$ 還有哪些等價表示法？</li>
    </ol>
  </li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>美國能永遠赤字嗎？</summary>
<div class="toggle-content">
<ul>
  <li>美國已連續數十年維持貿易赤字與經常帳赤字</li>
  <li>2020年 NIIP 約為 -14.1 兆美元（-67% GDP）</li>
  <li>答案取決於 NIIP：
    <ul>
      <li><strong>淨債務國</strong>（$NIIP < 0$）：不能永遠赤字。必須在某些時期產生順差來償還債務。</li>
      <li><strong>淨債權國</strong>（$NIIP > 0$）：理論上可以。來自外國資產的利息收入可以支撐赤字。</li>
    </ul>
  </li>
  <li>白話：如果負債了，銀行不可能讓你無限期只借不還；但如果有大量存款，可以一邊花錢一邊靠利息撐著。</li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>二期模型：建立基本框架</summary>
<div class="toggle-content">

<details>
<summary>模型設定</summary>
<ul>
  <li>兩期（period 1 和 period 2）</li>
  <li>初始 NIIP 為 $B_0$</li>
  <li>利率 $r$</li>
  <li>$TB_t$：第 $t$ 期的貿易餘額</li>
  <li>$CA_t$：第 $t$ 期的經常帳</li>
</ul>
</details>

<details>
<summary>兩條基本定義式</summary>
<ul>
  <li><strong>Definition 1</strong>：經常帳 = 投資所得 + 貿易餘額
    $$CA_t = rB_{t-1} + TB_t$$
    <ul>
      <li>$rB_{t-1}$：上一期淨外國資產的利息收入。若 $B_{t-1} < 0$，則為利息支出。</li>
      <li>白話：你的經常帳就是「上一期的存款利息（或負債利息）加上今年做生意的盈虧」。</li>
    </ul>
  </li>
  <li><strong>Definition 2</strong>：經常帳 = NIIP 的變動
    $$CA_t = B_t - B_{t-1}$$
    <ul>
      <li>經常帳是「淨財富的變動量」。CA 是流量，NIIP 是存量。</li>
    </ul>
  </li>
</ul>
</details>

<details>
<summary>合併得到 NIIP 動態式</summary>
<ul>
  <li>合併兩條定義式，得到 <strong>NIIP 動態方程式</strong>：
    $$B_t = (1+r)B_{t-1} + TB_t$$
  </li>
  <li>套用到二期模型：
    $$B_1 = (1+r)B_0 + TB_1$$
    $$B_2 = (1+r)B_1 + TB_2$$
  </li>
  <li>白話：你的年底淨財富 = 去年的淨財富加上累積利息 + 今年做生意的收入或支出。</li>
</ul>
</details>

<details>
<summary>終止條件（Terminal Condition）</summary>
<ul>
  <li>$B_2 = 0$（橫截條件）</li>
  <li>$B_2$ 不能為負：世界結束時欠錢不還，違反<strong>龐氏騙局限制（No-Ponzi scheme condition）</strong>。</li>
  <li>$B_2$ 不能為正：世界結束時借錢給別人卻收不回來——沒有理性國家會這樣做。</li>
  <li>唯一合理的解：$B_2 = 0$。這就是<strong>橫截條件（Transversality Condition）</strong>。</li>
  <li>白話：遊戲結束時必須結清帳目。你不能欠錢跑掉，也不能借錢出去然後世界就結束了。</li>
</ul>
</details>

</div>
</details>

<details class="toggle-section">
<summary>跨期預算限制式（Intertemporal Budget Constraint, IBC）</summary>
<div class="toggle-content">
<ul>
  <li>公式推導：寫出兩期的 flow budget constraints，代入終止條件 $B_2 = 0$，整理後得到：
    $$B_0 = -\\frac{TB_1}{1+r} - \\frac{TB_2}{(1+r)^2}$$
  </li>
  <li>推廣到 $n$ 期模型：
    $$B_0 = -\\sum_{t=1}^{n}\\frac{TB_t}{(1+r)^t}$$
  </li>
  <li>經濟意義：現在的家底必須等於未來所有貿易順差的折現值總和
    <ul>
      <li>若 $B_0 < 0$（債務國）：右邊的折現值總和必須為正，代表未來某些時期必須有 $TB > 0$（貿易順差）。</li>
      <li>若 $B_0 > 0$（債權國）：右邊可以為負，兩期都有赤字的空間。</li>
      <li>白話：IBC 就像一個人的「一輩子收支平衡表」。如果一開始就負債，你一輩子賺的總和必須超過花的總和，才能還清。</li>
    </ul>
  </li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>永遠赤字的可能性：TB vs CA</summary>
<div class="toggle-content">
<ul>
  <li>二期模型下 CA 結論：由 $CA_1 + CA_2 = -B_0$，永遠 CA 赤字需要 $B_0 > 0$。</li>
  <li>推廣到有限 $T$ 期模型</li>
</ul>

<p><strong>有限期結論總整理</strong></p>
<table>
  <thead>
    <tr>
      <th></th>
      <th>淨債務國（$B_0 < 0$）</th>
      <th>淨債權國（$B_0 > 0$）</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>能否永遠 TB 赤字？</td>
      <td>不行</td>
      <td>可以</td>
    </tr>
    <tr>
      <td>能否永遠 CA 赤字？</td>
      <td>不行</td>
      <td>可以</td>
    </tr>
  </tbody>
</table>

<ul>
  <li><strong>無限期模型</strong>：
    <ul>
      <li>無限期 IBC：
        $$B_0 = -\\sum_{t=1}^{\\infty}\\frac{TB_t}{(1+r)^t}$$
      </li>
      <li>龐氏騙局限制（No-Ponzi-scheme condition）：
        $$\\lim_{n\\to\\infty}\\frac{B_n}{(1+r)^n} \\geq 0$$
      </li>
      <li>橫截條件（Transversality condition）：
        $$\\lim_{n\\to\\infty}\\frac{B_n}{(1+r)^n} = 0$$
      </li>
      <li>結論與有限期相同：不論有限期或無限期，淨債務國都不能永遠維持貿易赤字。</li>
    </ul>
  </li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>問題：TB 不行，那 CA 呢？</summary>
<div class="toggle-content">
<ul>
  <li>設定：部分還息政策
    $$TB_t = -\\omega \\times r \\times B_{t-1}$$
    其中 $0 < \\omega < 1$
  </li>
  <li>NIIP 動態：
    $$B_t = [1 + r(1 - \\omega)]B_{t-1}$$
  </li>
  <li>因為 $[1 + r(1 - \\omega)] > 1$ 且 $B_0 < 0$，債務的絕對值會持續成長。</li>
  <li>白話：這就是「複利」——利滾利。</li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>經常帳路徑</summary>
<div class="toggle-content">
<ul>
  <li>代入部分還息政策後的 CA 路徑：
    $$CA_t = r(1 - \\omega)B_{t-1}$$
  </li>
  <li>因為 $r(1 - \\omega) > 0$ 且 $B_{t-1} < 0$：
    $$CA_t < 0 \\quad \\forall t$$
  </li>
  <li>每一期都是經常帳赤字！</li>
  <li>往前解 NIIP：
    $$B_t = [1 + r(1 - \\omega)]^t B_0$$
  </li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>檢查橫截條件：這條路徑可持續嗎？</summary>
<div class="toggle-content">
<ul>
  <li>計算折現後 NIIP：
    $$\\frac{B_t}{(1+r)^t} = \\left(\\frac{1+r(1-\\omega)}{1+r}\\right)^t B_0$$
  </li>
  <li>因為 $\\omega > 0$ 且 $r > 0$：$1+r(1-\\omega) < 1+r$，所以比值嚴格小於 1。</li>
  <li>當 $t \\to \\infty$：
    $$\\lim_{t\\to\\infty}\\frac{B_t}{(1+r)^t} = 0 \\quad \\checkmark$$
  </li>
  <li>橫截條件滿足！這條路徑是可持續的。</li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>但 TB 必須持續成長</summary>
<div class="toggle-content">
<ul>
  <li>TB surplus 必須以 $r(1-\\omega)$ 的成長率越來越大。</li>
  <li><strong>關鍵條件</strong>：GDP 成長率必須 $\\geq r(1-\\omega)$。</li>
  <li>如果 GDP 成長率 $< r(1-\\omega)$，國家將被迫持續壓縮國內吸收（domestic absorption）。</li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>無限期結論總整理</summary>
<div class="toggle-content">
<table>
  <thead>
    <tr>
      <th></th>
      <th>有限期</th>
      <th>無限期</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>淨債務國能否永遠 TB 赤字？</td>
      <td>不行</td>
      <td>不行</td>
    </tr>
    <tr>
      <td>淨債務國能否永遠 CA 赤字？</td>
      <td>不行</td>
      <td>可以（有條件）</td>
    </tr>
    <tr>
      <td>條件</td>
      <td>&mdash;</td>
      <td>1. 橫截條件成立<br>2. GDP 成長率 $\\geq r(1-\\omega)$</td>
    </tr>
  </tbody>
</table>
</div>
</details>

<details class="toggle-section">
<summary>經常帳的四種等價表示</summary>
<div class="toggle-content">
<ul>
  <li>以下四種 CA 的表示方式都是<strong>會計恆等式</strong>——永遠成立。</li>
</ul>

<details>
<summary>Identity 1：NIIP 變動</summary>
<p>$CA_t = B_t - B_{t-1}$</p>
<p>資產負債表觀點：經常帳等於 NIIP 的變動。</p>
</details>

<details>
<summary>Identity 2：投資所得 + 貿易餘額</summary>
<p>$CA_t = rB_{t-1} + TB_t$</p>
<p>對外交易觀點：經常帳等於投資所得加上貿易餘額。</p>
</details>

<details>
<summary>Identity 3：儲蓄 - 投資</summary>
<p>$CA_t = S_t - I_t$</p>
<p>國內資本配置觀點：經常帳等於儲蓄投資缺口。</p>
</details>

<details>
<summary>Identity 4：所得 - 吸收</summary>
<p>$CA_t = Y_t - A_t$，其中 $A_t = C_t + G_t + I_t$</p>
<p>總體支出觀點：經常帳等於所得減去吸收。</p>
</details>

<p><strong>四種表示的統整表格</strong></p>
<table>
  <thead>
    <tr>
      <th>公式</th>
      <th>解讀</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>$CA_t = B_t - B_{t-1}$</td>
      <td>資產負債表觀點：NIIP 的變動</td>
    </tr>
    <tr>
      <td>$CA_t = rB_{t-1} + TB_t$</td>
      <td>對外交易觀點：投資所得 + 貿易餘額</td>
    </tr>
    <tr>
      <td>$CA_t = S_t - I_t$</td>
      <td>國內資本配置：儲蓄投資缺口</td>
    </tr>
    <tr>
      <td>$CA_t = Y_t - A_t$</td>
      <td>總體支出觀點：所得減去吸收</td>
    </tr>
  </tbody>
</table>

<div class="callout callout-important">
  <strong>注意：</strong>四種表示都只是會計恆等式，無法回答「為什麼 CA 是這個數字」。要回答因果問題，需要行為模型。
</div>
</div>
</details>

<details class="toggle-section">
<summary>公式整理</summary>
<div class="toggle-content">
<div class="formula-box">
  <p><strong>公式 1：</strong> $CA_t = rB_{t-1} + TB_t$</p>
  <p><strong>公式 2：</strong> $CA_t = B_t - B_{t-1}$</p>
  <p><strong>公式 3：</strong> $B_t = (1+r)B_{t-1} + TB_t$</p>
  <p><strong>公式 4：</strong> $B_0 = -\\sum_{t=1}^{\\infty}\\frac{TB_t}{(1+r)^t}$</p>
  <p><strong>公式 5：</strong> $\\lim_{T\\to\\infty}\\frac{B_T}{(1+r)^T} = 0$</p>
  <p><strong>公式 6：</strong> $B_t = [1+r(1-\\omega)]^t B_0$</p>
  <p><strong>公式 7：</strong> $CA_t = B_t - B_{t-1} = rB_{t-1}+TB_t = S_t - I_t = Y_t - A_t$</p>
</div>
</div>
</details>

<details class="toggle-section">
<summary>三個重要的觀念</summary>
<div class="toggle-content">
<ul>
  <li><strong>觀念 1：TB deficit 的不可持續性是絕對的。</strong>不論有限期或無限期，淨債務國都不能永遠維持貿易赤字。</li>
  <li><strong>觀念 2：CA deficit 的不可持續性是有條件的。</strong>在有限期下不可能，但在無限期下，只要 GDP 成長率夠快且橫截條件成立，CA 可以永遠赤字。</li>
  <li><strong>觀念 3：四種 CA 恆等式只是會計，不是因果。</strong>要解釋因果關係，需要行為模型。</li>
</ul>
</div>
</details>
`);
