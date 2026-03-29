registerSlide('slide3', `
<h2>Ch3: 經常帳決定理論 (CA Determination Theory)</h2>
<p>兩期小型開放經濟模型 (Two-Period Small Open Economy Model)</p>

<!-- Section: 這一章在講什麼？ -->
<details class="toggle-section">
  <summary>這一章在講什麼？</summary>
  <div class="toggle-content">
    <ul>
      <li>上一章回答「經常帳赤字能不能持續」，這一章回答<strong>「經常帳與貿易餘額為什麼會變動」</strong></li>
      <li>核心架構：<strong>小型開放經濟，兩期模型</strong>建立經常帳的決定理論</li>
      <li>從「會計」進入「行為」：
        <ul>
          <li>會計：$CA = S - I$（恆等式，永遠成立）</li>
          <li>行為：家戶如何<strong>最適化選擇</strong>消費，進而決定儲蓄、經常帳</li>
        </ul>
      </li>
    </ul>
  </div>
</details>

<!-- Section: 小型開放經濟是什麼？ -->
<details class="toggle-section">
  <summary>小型開放經濟是什麼？</summary>
  <div class="toggle-content">
    <ul>
      <li>定義：<strong>世界價格與世界利率不受本國經濟條件影響</strong>，本國是 price taker</li>
      <li>本國無法影響世界利率 $r^*$，只能「接受」</li>
    </ul>
    <table>
      <thead>
        <tr>
          <th></th>
          <th>小型開放</th>
          <th>大型開放</th>
          <th>封閉</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>已開發</strong></td>
          <td>比利時、荷蘭、瑞士</td>
          <td>美國、日本、歐元區</td>
          <td rowspan="2">北韓（近似封閉）</td>
        </tr>
        <tr>
          <td><strong>新興</strong></td>
          <td>台灣、泰國、智利</td>
          <td>中國、印度、巴西</td>
        </tr>
      </tbody>
    </table>
    <div class="callout callout-important">
      <p>本章分析對象：<strong>小型開放經濟</strong>。利率由世界市場決定，不受本國影響。</p>
    </div>
  </div>
</details>

<!-- Section: 模型設定：兩期小型開放經濟 -->
<details class="toggle-section">
  <summary>模型設定：兩期小型開放經濟</summary>
  <div class="toggle-content">
    <h4>基本假設</h4>
    <ul>
      <li><strong>稟賦經濟 (Endowment Economy)</strong>：每期產出 $Q_t$ 外生給定，沒有投資決策</li>
      <li><strong>商品不可儲存</strong>：不能把第一期的商品留到第二期</li>
      <li><strong>代表性家戶 (Representative Household)</strong>：所有家戶都相同，分析一個家戶即可代表整個經濟</li>
      <li>兩期：$t = 1, 2$</li>
    </ul>

    <h4>逐期預算限制</h4>
    <p>第一期：</p>
    $$C_1 + B_1 = (1+r_0)B_0 + Q_1$$
    <p>第二期：</p>
    $$C_2 + B_2 = (1+r_1)B_1 + Q_2$$
    <p>終端條件（No-Ponzi-Game condition）：</p>
    $$B_2 = 0$$
    <ul>
      <li>$C_t$：第 $t$ 期消費</li>
      <li>$B_t$：第 $t$ 期末持有的國際債券（$B_t > 0$ 為債權國，$B_t < 0$ 為債務國）</li>
      <li>$r_t$：第 $t$ 期利率</li>
      <li>$Q_t$：第 $t$ 期稟賦（產出）</li>
    </ul>

    <h4>跨期預算限制 (Intertemporal Budget Constraint, IBC)</h4>
    <p>將兩期合併，消去 $B_1$：</p>
    $$C_1 + \\frac{C_2}{1+r_1} = (1+r_0)B_0 + Q_1 + \\frac{Q_2}{1+r_1} \\equiv \\bar{Y}$$
    <ul>
      <li>左邊：<strong>消費的現值</strong></li>
      <li>右邊：<strong>終身財富 $\\bar{Y}$</strong>（初始財富 + 稟賦現值）</li>
    </ul>

    <h4>IBC 圖形性質</h4>
    <ul>
      <li>斜率：$-(1+r_1)$</li>
      <li><strong>稟賦點 A</strong>：$(Q_1 + r_0 B_0,\\; Q_2)$，代表「不借不貸」的點</li>
      <li><strong>截距 B</strong>（橫軸）：$\\bar{Y}$，代表所有財富都在第一期消費</li>
      <li><strong>截距 C</strong>（縱軸）：$\\bar{Y}(1+r_1)$，代表所有財富都在第二期消費</li>
    </ul>
  </div>
</details>

<!-- Section: 偏好與效用函數 -->
<details class="toggle-section">
  <summary>偏好與效用函數</summary>
  <div class="toggle-content">
    <h4>效用函數</h4>
    $$L = U(C_1) + \\beta U(C_2)$$
    <ul>
      <li>$U'(C) > 0$：邊際效用為正（多消費多快樂）</li>
      <li>$U''(C) < 0$：邊際效用遞減（消費越多，額外快樂越少）</li>
      <li>$\\beta \\in (0,1]$：時間偏好折現因子</li>
    </ul>

    <h4>無異曲線四大性質</h4>
    <ul>
      <li><strong>負斜率</strong>：要維持相同效用，一期消費增加必須減少另一期消費</li>
      <li><strong>越往右上越好</strong>：更多消費帶來更高效用</li>
      <li><strong>不相交</strong>：偏好的一致性</li>
      <li><strong>凸向原點</strong>：反映消費平滑偏好，消費者偏好平穩的消費路徑</li>
    </ul>

    <h4>邊際替代率 (MRS)</h4>
    $$MRS = \\frac{U'(C_1)}{\\beta U'(C_2)}$$
    <p>MRS 代表家戶願意用多少第二期消費來換取一單位第一期消費。</p>
  </div>
</details>

<!-- Section: 最適消費決策 -->
<details class="toggle-section">
  <summary>最適消費決策</summary>
  <div class="toggle-content">
    <h4>最適化問題</h4>
    $$\\max_{C_1, C_2} \\; U(C_1) + \\beta U(C_2)$$
    <p>subject to:</p>
    $$C_1 + \\frac{C_2}{1+r_1} = \\bar{Y}$$

    <h4>Euler Equation</h4>
    $$U'(C_1) = \\beta(1+r_1)U'(C_2)$$
    <p>即：</p>
    $$MRS = 1 + r_1$$
    <ul>
      <li>無異曲線的斜率 = 預算線的斜率</li>
      <li>今天少消費一單位的邊際損失 = 明天多消費 $(1+r)$ 單位的邊際收益</li>
    </ul>

    <h4>利率平價</h4>
    <p>小型開放經濟中，國內利率等於世界利率：</p>
    $$r_1 = r^*$$

    <h4>均衡三條件</h4>
    <table>
      <thead>
        <tr>
          <th>條件</th>
          <th>方程式</th>
          <th>含義</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Euler Equation</td>
          <td>$U'(C_1) = \\beta(1+r^*)U'(C_2)$</td>
          <td>跨期最適配置</td>
        </tr>
        <tr>
          <td>IBC</td>
          <td>$C_1 + \\frac{C_2}{1+r^*} = \\bar{Y}$</td>
          <td>預算限制</td>
        </tr>
        <tr>
          <td>利率平價</td>
          <td>$r_1 = r^*$</td>
          <td>小型開放經濟的價格接受</td>
        </tr>
      </tbody>
    </table>
  </div>
</details>

<!-- Section: 貿易餘額與經常帳 -->
<details class="toggle-section">
  <summary>貿易餘額與經常帳</summary>
  <div class="toggle-content">
    <h4>定義</h4>
    $$TB_1 = Q_1 - C_1$$
    $$CA_1 = TB_1 + r_0 B_0$$
    <ul>
      <li>$TB_1 > 0$：貿易順差（出口 > 進口）</li>
      <li>$TB_1 < 0$：貿易逆差（進口 > 出口）</li>
      <li>$CA_1 > 0$：經常帳盈餘（本國對外淨貸出）</li>
      <li>$CA_1 < 0$：經常帳赤字（本國對外淨借入）</li>
    </ul>

    <h4>借貸的經濟含義</h4>
    <ul>
      <li>若 $C_1 > Q_1 + r_0 B_0$：家戶消費超過當期所得，$CA_1 < 0$，向國外借貸</li>
      <li>若 $C_1 < Q_1 + r_0 B_0$：家戶消費低於當期所得，$CA_1 > 0$，對外放貸</li>
      <li>經常帳反映的是<strong>跨期貿易</strong>：用今天的消費交換明天的消費</li>
    </ul>
  </div>
</details>

<!-- Section: 衝擊分析一：暫時性所得下降 -->
<details class="toggle-section">
  <summary>衝擊分析一：暫時性所得下降 (Temporary Output Decline)</summary>
  <div class="toggle-content">
    <h4>設定</h4>
    <ul>
      <li>$\\Delta Q_1 = -\\Delta$ （第一期產出下降 $\\Delta$）</li>
      <li>$\\Delta Q_2 = 0$ （第二期產出不變）</li>
    </ul>

    <h4>結果</h4>
    <ul>
      <li>終身財富下降：$\\Delta \\bar{Y} = -\\Delta$</li>
      <li>消費下降幅度<strong>小於</strong>產出下降：$|\\Delta C_1| < |\\Delta Q_1|$</li>
      <li>家戶會「借」來平滑消費，不會讓第一期消費承受全部衝擊</li>
      <li>$TB_1$ 惡化（進口增加或出口減少）</li>
      <li>$CA_1$ 惡化（對外借入增加）</li>
      <li>第二期反轉：$TB_2$ 改善，$CA_2$ 改善（償還借款）</li>
    </ul>

    <div class="callout callout-important">
      <p>這就是 <strong>Consumption Smoothing（消費平滑）</strong>：家戶透過國際借貸，將暫時性的所得衝擊分散到兩期，避免消費劇烈波動。</p>
    </div>
  </div>
</details>

<!-- Section: 衝擊分析二：永久性所得下降 -->
<details class="toggle-section">
  <summary>衝擊分析二：永久性所得下降 (Permanent Output Decline)</summary>
  <div class="toggle-content">
    <h4>設定</h4>
    <ul>
      <li>$\\Delta Q_1 = \\Delta Q_2 = -\\Delta$ （兩期產出都下降 $\\Delta$）</li>
    </ul>

    <h4>結果</h4>
    <ul>
      <li>終身財富下降幅度更大：$\\Delta \\bar{Y} = -\\Delta - \\frac{\\Delta}{1+r^*}$</li>
      <li>兩期消費都大約下降 $\\Delta$：$\\Delta C_1 \\approx \\Delta C_2 \\approx -\\Delta$</li>
      <li>$TB$ 與 $CA$ <strong>變化很小</strong>（幾乎不變）</li>
      <li>因為產出和消費同幅下降，不需要借貸</li>
    </ul>

    <div class="callout callout-important">
      <p>這叫「<strong>認命 (Adjustment)</strong>」：永久性衝擊無法透過借貸來平滑，家戶只能調整消費水準來適應新的現實。</p>
    </div>
  </div>
</details>

<!-- Section: 核心原則 -->
<details class="toggle-section">
  <summary>核心原則：Finance vs. Adjust</summary>
  <div class="toggle-content">
    <table>
      <thead>
        <tr>
          <th></th>
          <th>暫時性衝擊 (Temporary)</th>
          <th>永久性衝擊 (Permanent)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>消費反應</strong></td>
          <td>$|\\Delta C| < |\\Delta Q|$，消費只小幅下降</td>
          <td>$|\\Delta C| \\approx |\\Delta Q|$，消費完全調整</td>
        </tr>
        <tr>
          <td><strong>CA 反應</strong></td>
          <td>CA 大幅惡化</td>
          <td>CA 幾乎不變</td>
        </tr>
        <tr>
          <td><strong>策略</strong></td>
          <td><strong>Finance</strong>：用經常帳（借貸）吸收衝擊</td>
          <td><strong>Adjust</strong>：用消費本身吸收衝擊</td>
        </tr>
        <tr>
          <td><strong>直覺</strong></td>
          <td>暫時的困難可以借錢撐過去</td>
          <td>永久的困難只能改變生活方式</td>
        </tr>
      </tbody>
    </table>
  </div>
</details>

<!-- Section: 衝擊分析三：預期未來所得增加 -->
<details class="toggle-section">
  <summary>衝擊分析三：預期未來所得增加 (Expected Future Output Increase)</summary>
  <div class="toggle-content">
    <h4>設定</h4>
    <ul>
      <li>$\\Delta Q_1 = 0$ （第一期產出不變）</li>
      <li>$\\Delta Q_2 > 0$ （預期第二期產出增加）</li>
    </ul>

    <h4>結果</h4>
    <ul>
      <li>終身財富增加：$\\Delta \\bar{Y} = \\frac{\\Delta Q_2}{1+r^*} > 0$</li>
      <li>$C_1$ <strong>立刻增加</strong>（即使第一期產出沒變）</li>
      <li>$TB_1$ 惡化，$CA_1$ 惡化</li>
      <li>第二期收入增加後償還借款</li>
    </ul>

    <div class="callout callout-important">
      <p><strong>Good news about the future causes a current account deficit.</strong></p>
      <p>對未來的好消息會造成當期經常帳赤字。家戶預期未來所得增加，今天就開始增加消費（借貸），導致 CA 赤字。</p>
    </div>
  </div>
</details>

<!-- Section: 用 Log Preferences 求封閉解 -->
<details class="toggle-section">
  <summary>用 Log Preferences 求封閉解</summary>
  <div class="toggle-content">
    <h4>假設</h4>
    <ul>
      <li>$U(C) = \\ln C$</li>
      <li>$\\beta = 1$（不偏好任何一期）</li>
      <li>初始無外債：$B_0 = 0$</li>
    </ul>

    <h4>最適解</h4>
    $$C_1^* = \\frac{1}{2}\\bar{Y}$$
    $$C_2^* = \\frac{1}{2}\\bar{Y}(1+r^*)$$
    <p>家戶將終身財富的一半配置在第一期（以現值衡量）。</p>

    <h4>衝擊分析的封閉解</h4>

    <details>
      <summary>暫時性所得下降</summary>
      <div>
        $$\\Delta C_1 = \\frac{1}{2}\\Delta Q_1$$
        $$\\Delta CA_1 = \\frac{1}{2}\\Delta Q_1$$
        <p>消費只下降產出下降的一半，另一半由 CA 赤字吸收。</p>
      </div>
    </details>

    <details>
      <summary>永久性所得下降</summary>
      <div>
        $$\\Delta C_1 = \\frac{1}{2}\\left(\\Delta Q_1 + \\frac{\\Delta Q_2}{1+r^*}\\right) = \\frac{1}{2}\\Delta Q_1\\left(1 + \\frac{1}{1+r^*}\\right)$$
        $$\\Delta CA_1 \\approx 0$$
        <p>當 $\\Delta Q_1 = \\Delta Q_2 = -\\Delta$ 時，消費幾乎完全調整，CA 幾乎不變。</p>
      </div>
    </details>

    <details>
      <summary>預期未來所得增加</summary>
      <div>
        $$\\Delta CA_1 = -\\frac{1}{2(1+r^*)}\\Delta Q_2 < 0$$
        <p>未來好消息導致當期 CA 赤字，赤字大小取決於 $\\Delta Q_2$ 的現值的一半。</p>
      </div>
    </details>
  </div>
</details>

<!-- Section: Exercise 3.2 -->
<details class="toggle-section">
  <summary>Exercise 3.2：不同效用函數的驗證</summary>
  <div class="toggle-content">
    <h4>設定</h4>
    <ul>
      <li>效用函數：$U = -C_1^{-1} - C_2^{-1}$</li>
      <li>$\\beta = 1$，$B_0 = 0$</li>
    </ul>

    <h4>Euler Equation</h4>
    $$C_1^{-2} = (1+r_1) C_2^{-2}$$
    <p>化簡得：</p>
    $$C_2 = \\sqrt{1+r_1} \\; C_1$$

    <h4>結論</h4>
    <p><strong>質性結果與 log utility 完全一致</strong>：衝擊的方向和性質不變，只有數量比例不同。</p>

    <table>
      <thead>
        <tr>
          <th>衝擊類型</th>
          <th>Log Utility</th>
          <th>$U = -C^{-1}$</th>
          <th>質性結果</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>暫時性 $\\Delta Q_1$</td>
          <td>$\\Delta C_1 = \\frac{1}{2}\\Delta Q_1$</td>
          <td>$|\\Delta C_1| < |\\Delta Q_1|$（比例不同）</td>
          <td>一致：消費平滑</td>
        </tr>
        <tr>
          <td>永久性 $\\Delta Q$</td>
          <td>$\\Delta CA \\approx 0$</td>
          <td>$\\Delta CA \\approx 0$</td>
          <td>一致：CA 不變</td>
        </tr>
        <tr>
          <td>預期未來增加</td>
          <td>$\\Delta CA_1 < 0$</td>
          <td>$\\Delta CA_1 < 0$</td>
          <td>一致：好消息造成赤字</td>
        </tr>
      </tbody>
    </table>
  </div>
</details>

<!-- Section: 公式整理 -->
<details class="toggle-section">
  <summary>公式整理</summary>
  <div class="toggle-content">
    <div class="formula-box">
      <h4>本章重要公式</h4>
      <p><strong>1. 第一期預算限制</strong></p>
      $$C_1 + B_1 = (1+r_0)B_0 + Q_1$$

      <p><strong>2. 第二期預算限制</strong></p>
      $$C_2 + B_2 = (1+r_1)B_1 + Q_2, \\quad B_2 = 0$$

      <p><strong>3. 跨期預算限制 (IBC)</strong></p>
      $$C_1 + \\frac{C_2}{1+r_1} = (1+r_0)B_0 + Q_1 + \\frac{Q_2}{1+r_1} = \\bar{Y}$$

      <p><strong>4. 效用函數</strong></p>
      $$L = U(C_1) + \\beta U(C_2)$$

      <p><strong>5. Euler Equation</strong></p>
      $$U'(C_1) = \\beta(1+r_1)U'(C_2)$$

      <p><strong>6. 貿易餘額</strong></p>
      $$TB_1 = Q_1 - C_1$$

      <p><strong>7. 經常帳</strong></p>
      $$CA_1 = TB_1 + r_0 B_0 = (Q_1 - C_1) + r_0 B_0$$

      <p><strong>8. Log Utility 最適解 ($\\beta=1, B_0=0$)</strong></p>
      $$C_1^* = \\frac{1}{2}\\bar{Y}, \\quad C_2^* = \\frac{1}{2}\\bar{Y}(1+r^*)$$
    </div>
  </div>
</details>

<!-- Section: 三個最重要的觀念 -->
<details class="toggle-section">
  <summary>三個最重要的觀念</summary>
  <div class="toggle-content">
    <div class="callout callout-important">
      <h4>Takeaway 1：CA 是跨期消費平滑的工具</h4>
      <p>經常帳不只是貿易統計數字，它反映家戶透過國際借貸進行<strong>跨期消費平滑</strong>的結果。</p>
    </div>

    <div class="callout callout-important">
      <h4>Takeaway 2：暫時性 vs. 永久性衝擊反應截然不同</h4>
      <ul>
        <li><strong>暫時性衝擊</strong> → Finance：用 CA 吸收，消費小幅調整</li>
        <li><strong>永久性衝擊</strong> → Adjust：用消費吸收，CA 幾乎不變</li>
      </ul>
    </div>

    <div class="callout callout-important">
      <h4>Takeaway 3：好消息可以造成赤字</h4>
      <p>預期未來所得增加 → 今天就開始增加消費 → CA 赤字。<strong>經常帳赤字不一定是壞事</strong>，可能反映對未來的樂觀預期。</p>
    </div>
  </div>
</details>
`);
