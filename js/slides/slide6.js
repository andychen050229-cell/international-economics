registerSlide('slide6', `
<h2>Ch6: 不確定性與預防性儲蓄</h2>

<details class="toggle-section">
<summary>這一章在講什麼？</summary>
<div class="toggle-content">
<ul>
  <li>前幾章的衝擊都是確定性的，這章把<strong>不確定性</strong>放進模型</li>
  <li>核心概念：<strong>預防性儲蓄（precautionary saving）</strong></li>
  <li>面對不確定的未來，家戶會多存一點 &rarr; 當期消費下降 &rarr; TB和CA改善</li>
  <li>重要前提：市場是否完整（complete vs incomplete markets）
    <ul>
      <li><strong>不完全市場</strong>：家戶只能持有單一bond，沒辦法針對bad state買保險 &rarr; 必須靠precautionary saving自我保險 &rarr; uncertainty影響CA</li>
      <li><strong>完全市場</strong>：家戶可以買state-contingent claims &rarr; 完全保險 &rarr; 不需要precautionary saving &rarr; uncertainty不影響CA</li>
    </ul>
  </li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>歷史動機：Great Moderation 與美國 CA 赤字</summary>
<div class="toggle-content">
<ul>
  <li><strong>Great Moderation是什麼？</strong>1984年後美國output growth波動顯著下降</li>
</ul>
<table>
  <thead>
    <tr>
      <th>期間</th>
      <th>GDP Growth 標準差</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1947Q1 &ndash; 1983Q4</td>
      <td>1.2%</td>
    </tr>
    <tr>
      <td>1984Q1 &ndash; 2017Q4</td>
      <td>0.6%</td>
    </tr>
  </tbody>
</table>
<ul>
  <li>三種解釋：運氣、政策改善、結構性變化</li>
  <li>與CA赤字同時出現：平均CA/GDP從 <strong>+0.34%</strong> 變為 <strong>&minus;2.8%</strong></li>
  <li>預防性儲蓄的連結：$CA = S - I$，波動變小 &rarr; 預防性儲蓄下降 &rarr; $S$ 下降 &rarr; $CA$ 下降</li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>不完全市場下的模型</summary>
<div class="toggle-content">

<details>
<summary>基準：沒有不確定性</summary>
<ul>
  <li>$Q_1 = Q_2 = Q$，$r^* = 0$，$\\beta = 1$，$B_0 = 0$</li>
  <li>結果：$C_1 = C_2 = Q$，$CA_1 = 0$</li>
</ul>
</details>

<details>
<summary>引入不確定性</summary>
<ul>
  <li>$Q_2 = Q \\pm \\sigma$，各機率 $\\frac{1}{2}$（mean-preserving spread）</li>
  <li>$E(Q_2) = Q$，$Var(Q_2) = \\sigma^2$</li>
</ul>
</details>

<details>
<summary>預算限制（Incomplete Markets）</summary>
<ul>
  <li>家戶只能持有單一bond $B_1$</li>
  <li>Good state：$C_2^g = 2Q + \\sigma - C_1$</li>
  <li>Bad state：$C_2^b = 2Q - \\sigma - C_1$</li>
</ul>
</details>

<details>
<summary>家戶最適化問題</summary>
<div class="formula-box">
$$\\max \\ln C_1 + \\frac{1}{2}\\ln(2Q + \\sigma - C_1) + \\frac{1}{2}\\ln(2Q - \\sigma - C_1)$$
</div>
<p>FOC：</p>
<div class="formula-box">
$$\\frac{1}{C_1} = \\frac{1}{2}\\left[\\frac{1}{2Q + \\sigma - C_1} + \\frac{1}{2Q - \\sigma - C_1}\\right]$$
</div>
</details>

<details>
<summary>證明Precautionary Saving：$C_1 < Q$</summary>
<ul>
  <li>在 $C_1 = Q$ 時，評估RHS：
    $$RHS = \\frac{1}{2}\\left[\\frac{1}{Q + \\sigma} + \\frac{1}{Q - \\sigma}\\right] = \\frac{Q}{Q^2 - \\sigma^2}$$
  </li>
  <li>因為 $Q^2 > Q^2 - \\sigma^2$，所以 $\\frac{Q}{Q^2 - \\sigma^2} > \\frac{1}{Q}$，RHS &gt; LHS</li>
  <li>因為 $\\ln$ 是凹函數（concave），最適 $C_1 < Q$</li>
</ul>
<div class="callout callout-important">
  <strong>關鍵概念：</strong>不確定性使得家戶在第一期消費低於確定情境，多存一點作為緩衝 &mdash; 這就是預防性儲蓄。
</div>
</details>

<details>
<summary>對TB和CA的影響</summary>
<ul>
  <li>$\\sigma\\uparrow \\;\\Rightarrow\\; C_1\\downarrow \\;\\Rightarrow\\; CA_1\\uparrow$</li>
  <li>不確定性越大 &rarr; 預防性儲蓄越多 &rarr; CA surplus越大</li>
</ul>
</details>

<details>
<summary>與Great Moderation的連結</summary>
<ul>
  <li>Great Moderation：$\\sigma\\downarrow$ &rarr; 預防性儲蓄下降 &rarr; $C_1\\uparrow$ &rarr; $CA_1\\downarrow$</li>
  <li>這可以解釋為什麼美國在1984年後CA赤字擴大</li>
</ul>
</details>

<details>
<summary>為什麼是Incomplete Markets才有這個效果？</summary>
<ul>
  <li>因為家戶只有一個bond，無法針對不同state買保險</li>
  <li>只能靠多存錢（precautionary saving）來自我保險</li>
  <li>如果市場是complete的，家戶可以買state-contingent claims，就不需要多存錢了</li>
</ul>
</details>

</div>
</details>

<details class="toggle-section">
<summary>完全市場下的模型</summary>
<div class="toggle-content">

<details>
<summary>State-Contingent Claims</summary>
<ul>
  <li>Good-state claim：在好狀態支付1單位，壞狀態支付0</li>
  <li>Bad-state claim：在壞狀態支付1單位，好狀態支付0</li>
</ul>
</details>

<details>
<summary>價格</summary>
<ul>
  <li>對稱機率下：$P_g = P_b = \\frac{1}{2}$</li>
</ul>
</details>

<details>
<summary>家戶預算限制</summary>
<ul>
  <li>第一期：$C_1 + P_g B_g + P_b B_b = Q$</li>
  <li>Good state：$C_2^g = Q + \\sigma + B_g$</li>
  <li>Bad state：$C_2^b = Q - \\sigma + B_b$</li>
</ul>
</details>

<details>
<summary>最適化結果</summary>
<div class="formula-box">
$$C_1 = C_2^g = C_2^b = Q$$
</div>
<ul>
  <li>消費在所有狀態下都相等，完美平滑</li>
</ul>
</details>

<details>
<summary>最適資產部位</summary>
<ul>
  <li>$B_g = -\\sigma$（好狀態時借入）</li>
  <li>$B_b = \\sigma$（壞狀態時獲得保險賠付）</li>
</ul>
</details>

<details>
<summary>結論</summary>
<ul>
  <li>$TB_1 = CA_1 = 0$</li>
  <li>Uncertainty <strong>不影響</strong> CA</li>
  <li>家戶可以完全保險，不需要precautionary saving</li>
</ul>
</details>

</div>
</details>

<details class="toggle-section">
<summary>Incomplete vs Complete Markets 總對照</summary>
<div class="toggle-content">
<table>
  <thead>
    <tr>
      <th>比較項目</th>
      <th>Incomplete Markets</th>
      <th>Complete Markets</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>可交易資產</td>
      <td>單一risk-free bond</td>
      <td>State-contingent claims（每個state一個）</td>
    </tr>
    <tr>
      <td>能否保險</td>
      <td>不能，只能跨期平滑</td>
      <td>可以，跨期<em>且</em>跨狀態平滑</td>
    </tr>
    <tr>
      <td>Precautionary saving</td>
      <td>有（$C_1 < Q$）</td>
      <td>無（$C_1 = Q$）</td>
    </tr>
    <tr>
      <td>$\\sigma\\uparrow$ 對CA效果</td>
      <td>$CA_1\\uparrow$（surplus變大）</td>
      <td>無影響（$CA_1 = 0$）</td>
    </tr>
    <tr>
      <td>$\\sigma\\downarrow$ 對CA效果</td>
      <td>$CA_1\\downarrow$（surplus變小）</td>
      <td>無影響（$CA_1 = 0$）</td>
    </tr>
  </tbody>
</table>
</div>
</details>

<details class="toggle-section">
<summary>Exercise 6.4：CA 作為巨災保險</summary>
<div class="toggle-content">

<details>
<summary>設定</summary>
<ul>
  <li>$Q_1 = 10$，$r^* = 0$，$B_0 = 0$</li>
  <li>$Q_2 = 1$（機率 $p$）&mdash; 巨災</li>
  <li>$Q_2 = \\frac{111}{11}$（機率 $1-p$）&mdash; 正常</li>
</ul>
</details>

<details>
<summary>Q1：$p = 0$ &rarr; certainty case</summary>
<ul>
  <li>$Q_2 = \\frac{111}{11} \\approx 10.09$</li>
  <li>$C_1 = \\frac{Q_1 + Q_2}{2} = \\frac{10 + 111/11}{2} \\approx 10.045$</li>
  <li>$TB_1 / Q_1 < 0$（小額赤字，因為未來收入略高）</li>
</ul>
</details>

<details>
<summary>Q2：$p = 0.01$ &rarr; $E(Q_2) = 10$</summary>
<ul>
  <li>$E(Q_2) = 0.01 \\times 1 + 0.99 \\times \\frac{111}{11} = 0.01 + 9.99 = 10$</li>
  <li>Mean不變但風險變大 &mdash; 這是mean-preserving spread</li>
</ul>
</details>

<details>
<summary>Q3：$p = 0.01$ 求解均衡</summary>
<ul>
  <li>$C_1 \\approx 9.705$</li>
  <li>$TB_1 / Q_1 \\approx 2.95\\%$</li>
  <li>即使巨災機率只有1%，也產生了顯著的預防性儲蓄</li>
</ul>
</details>

<details>
<summary>Q4：$p$ 從0.01變0.02</summary>
<ul>
  <li>$E(Q_2) = 0.02 \\times 1 + 0.98 \\times \\frac{111}{11} \\approx 9.91$</li>
  <li>$E(Q_2)$ 下降了，不再是mean-preserving spread</li>
  <li>效果同時包含：風險增加 + 預期收入下降</li>
</ul>
</details>

<details>
<summary>Q5：$p = 0.02$ 均衡</summary>
<ul>
  <li>$C_1 \\approx 9.479$</li>
  <li>$TB_1 / Q_1 \\approx 5.21\\%$</li>
  <li>風險加倍，TB surplus大約也加倍</li>
</ul>
</details>

<details>
<summary>比較總結</summary>
<table>
  <thead>
    <tr>
      <th>$p$</th>
      <th>$C_1$</th>
      <th>$TB_1 / Q_1$</th>
      <th>$E(Q_2)$</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>0（無風險）</td>
      <td>&asymp; 10.045</td>
      <td>&lt; 0</td>
      <td>111/11 &asymp; 10.09</td>
    </tr>
    <tr>
      <td>0.01</td>
      <td>&asymp; 9.705</td>
      <td>&asymp; 2.95%</td>
      <td>10</td>
    </tr>
    <tr>
      <td>0.02</td>
      <td>&asymp; 9.479</td>
      <td>&asymp; 5.21%</td>
      <td>&asymp; 9.91</td>
    </tr>
  </tbody>
</table>
<div class="callout callout-important">
  <strong>關鍵洞見：</strong>CA surplus扮演<strong>巨災保險</strong>的角色。即使巨災發生的機率很小，家戶也會透過國際儲蓄（跑出CA surplus）來自我保險。
</div>
</details>

</div>
</details>

<details class="toggle-section">
<summary>公式整理</summary>
<div class="toggle-content">
<div class="formula-box">
  <p><strong>公式1 &mdash; Mean-preserving spread：</strong><br>
  $Q_2 = Q \\pm \\sigma$，各機率 $\\frac{1}{2}$；$E(Q_2) = Q$，$Var(Q_2) = \\sigma^2$</p>

  <p><strong>公式2 &mdash; Incomplete markets FOC：</strong><br>
  $$\\frac{1}{C_1} = \\frac{1}{2}\\left[\\frac{1}{2Q + \\sigma - C_1} + \\frac{1}{2Q - \\sigma - C_1}\\right]$$</p>

  <p><strong>公式3 &mdash; Precautionary saving核心不等式：</strong><br>
  $$\\frac{Q}{Q^2 - \\sigma^2} > \\frac{1}{Q} \\;\\Rightarrow\\; C_1 < Q$$</p>

  <p><strong>公式4 &mdash; Complete markets均衡：</strong><br>
  $C_1 = C_2^g = C_2^b = Q$，$B_g = -\\sigma$，$B_b = \\sigma$，$CA_1 = 0$</p>

  <p><strong>公式5 &mdash; State-contingent claim價格：</strong><br>
  $P_g = P_b = \\frac{1}{2}$（對稱機率下的公平定價）</p>
</div>
</div>
</details>

<details class="toggle-section">
<summary>三個最重要的觀念</summary>
<div class="toggle-content">
<ul>
  <li><strong>觀念1：Precautionary saving是不確定性在incomplete markets下的產物</strong><br>
  當家戶無法針對不同狀態買保險時，只能靠多存錢來自我保險。不確定性越大，預防性儲蓄越多，CA surplus越大。</li>

  <li><strong>觀念2：Complete markets消除了precautionary saving</strong><br>
  有了state-contingent claims，家戶可以跨狀態平滑消費，不需要多存錢。因此在完全市場下，不確定性對CA沒有影響。</li>

  <li><strong>觀念3：CA可以被理解為一種國際保險工具</strong><br>
  在incomplete markets下，國家透過跑出CA surplus來累積國外資產，作為面對巨災時的保險。即使災難機率很小，也會產生顯著的預防性儲蓄效果。</li>
</ul>
</div>
</details>
`);
