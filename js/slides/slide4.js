registerSlide('slide4', `

<!-- ==================== 這一章在講什麼？ ==================== -->
<details class="toggle-section" open>
  <summary>這一章在講什麼？</summary>
  <div class="toggle-content">
    <p>本章拓展 Slides 3 的跨期模型，分析三種外生衝擊對經常帳的影響：</p>
    <ul>
      <li><strong>Terms-of-Trade (ToT) shocks</strong> — 貿易條件衝擊</li>
      <li><strong>World interest rate shocks</strong> — 世界利率衝擊</li>
      <li><strong>Import tariff shocks</strong> — 進口關稅衝擊</li>
    </ul>
    <p>這三種衝擊都建立在 Slides 3 的跨期邏輯上，屬於該架構的<strong>延伸應用</strong>。核心邏輯不變：家計單位在兩期之間做最適消費決策，經常帳 (CA) 反映儲蓄與投資的差距。</p>
  </div>
</details>

<!-- ==================== 貿易條件衝擊 ==================== -->
<details class="toggle-section">
  <summary>貿易條件衝擊（Terms-of-Trade Shocks）</summary>
  <div class="toggle-content">

    <!-- 從一商品走向兩商品 -->
    <details>
      <summary>從一商品走向兩商品</summary>
      <div class="toggle-content">
        <p>Slides 3 的模型只有一種商品，現在我們區分<strong>出口財</strong>與<strong>進口財</strong>兩種商品：</p>
        <ul>
          <li>國內生產出口財，產量為 $Q_t$（以出口財計價）</li>
          <li>消費者消費進口財，消費量為 $C_t$（以進口財計價）</li>
          <li>國際借貸以進口財為單位</li>
        </ul>
      </div>
    </details>

    <!-- ToT 定義 -->
    <details>
      <summary>ToT 定義</summary>
      <div class="toggle-content">
        <div class="formula-box">
          <p><strong>貿易條件（Terms of Trade）</strong></p>
          $$TT_t = \\frac{P_t^X}{P_t^M}$$
          <p>其中 $P_t^X$ 為出口財價格，$P_t^M$ 為進口財價格。</p>
        </div>
        <ul>
          <li>$TT_t$ 上升代表<strong>貿易條件改善</strong>：每單位出口財可以換到更多進口財</li>
          <li>$TT_t$ 下降代表<strong>貿易條件惡化</strong>：每單位出口財換到的進口財變少</li>
        </ul>
      </div>
    </details>

    <!-- 加入 ToT 的跨期預算約束 -->
    <details>
      <summary>加入 ToT 的跨期預算約束（IBC）</summary>
      <div class="toggle-content">
        <p>將出口收入換算為進口財單位後，跨期預算約束變成：</p>
        <div class="formula-box">
          <p><strong>含 ToT 的 IBC</strong></p>
          $$C_1 + \\frac{C_2}{1+r_1} = (1+r_0)B_0 + TT_1 Q_1 + \\frac{TT_2 Q_2}{1+r_1}$$
        </div>
        <ul>
          <li>左邊：兩期消費的現值（以進口財計價）</li>
          <li>右邊：初始淨資產 + 兩期出口收入（以進口財計價）的現值</li>
          <li>$TT_t Q_t$ 就是第 $t$ 期的出口收入轉換為進口財的數量</li>
        </ul>
      </div>
    </details>

    <!-- ToT shocks = endowment shocks -->
    <details>
      <summary>ToT shocks 等價於 Endowment shocks</summary>
      <div class="toggle-content">
        <div class="callout callout-important">
          <p><strong>核心等價性</strong></p>
          <p>在 IBC 中，$TT_t Q_t$ 扮演的角色與 Slides 3 中的 $Q_t$ 完全相同。因此，<strong>ToT shock 等價於 endowment shock</strong>，所有 Slides 3 的分析結論可以直接套用。</p>
        </div>
        <p>直覺：$TT_t$ 上升使得出口收入（以進口財計價）增加，就好像稟賦增加了一樣。</p>
      </div>
    </details>

    <!-- 結論表格 -->
    <details>
      <summary>ToT 衝擊對 CA 的影響：總結</summary>
      <div class="toggle-content">
        <table>
          <thead>
            <tr>
              <th>衝擊類型</th>
              <th>$TT_1$ 變化</th>
              <th>$TT_2$ 變化</th>
              <th>財富效果</th>
              <th>消費平滑</th>
              <th>$CA_1$ 影響</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>暫時性 ToT 改善</strong></td>
              <td>$\\uparrow$</td>
              <td>不變</td>
              <td>$\\uparrow$</td>
              <td>分散到兩期</td>
              <td><strong>$CA_1$ 改善（$\\uparrow$）</strong></td>
            </tr>
            <tr>
              <td><strong>永久性 ToT 改善</strong></td>
              <td>$\\uparrow$</td>
              <td>$\\uparrow$</td>
              <td>$\\uparrow$</td>
              <td>兩期等比增加</td>
              <td><strong>$CA_1$ 不變</strong></td>
            </tr>
            <tr>
              <td><strong>暫時性 ToT 惡化</strong></td>
              <td>$\\downarrow$</td>
              <td>不變</td>
              <td>$\\downarrow$</td>
              <td>分散到兩期</td>
              <td><strong>$CA_1$ 惡化（$\\downarrow$）</strong></td>
            </tr>
            <tr>
              <td><strong>永久性 ToT 惡化</strong></td>
              <td>$\\downarrow$</td>
              <td>$\\downarrow$</td>
              <td>$\\downarrow$</td>
              <td>兩期等比減少</td>
              <td><strong>$CA_1$ 不變</strong></td>
            </tr>
          </tbody>
        </table>
        <p>關鍵邏輯：暫時性衝擊觸發消費平滑機制，經常帳變動；永久性衝擊下消費與收入同幅變動，經常帳不受影響。</p>
      </div>
    </details>

    <!-- 不完全資訊 -->
    <details>
      <summary>不完全資訊：預期決定 CA 方向</summary>
      <div class="toggle-content">
        <p>當經濟體面臨 ToT 改善，但<strong>不確定這是暫時性或永久性</strong>時：</p>
        <ul>
          <li>若預期是<strong>暫時性</strong>：家計單位認為未來 ToT 會回落 → 想儲蓄多出來的收入 → <strong>$CA_1$ 改善</strong></li>
          <li>若預期是<strong>永久性</strong>：家計單位認為未來 ToT 也會維持高檔 → 不需額外儲蓄 → <strong>$CA_1$ 不變</strong></li>
        </ul>
        <div class="callout callout-important">
          <p><strong>重要結論</strong></p>
          <p>CA 的反應取決於經濟主體對衝擊持續性的<strong>預期</strong>，而非衝擊本身的實際持續性。這解釋了為什麼實證上同樣的 ToT 改善可能在不同國家產生不同的 CA 反應。</p>
        </div>
      </div>
    </details>

    <!-- 智利銅價案例 -->
    <details>
      <summary>案例：智利銅價與經常帳</summary>
      <div class="toggle-content">
        <p>智利是全球最大銅出口國，銅價變動直接影響其貿易條件：</p>
        <ul>
          <li>銅價上升 → $TT$ 改善 → 出口收入增加</li>
          <li>如果智利政府與民眾認為銅價上升是<strong>暫時性的</strong>，就會儲蓄多餘收入 → CA 改善</li>
          <li>如果認為是<strong>永久性的</strong>，就會增加消費 → CA 不變或甚至惡化</li>
        </ul>
        <p>實證發現：智利的 CA 與銅價（ToT）之間存在正相關，顯示智利傾向將銅價上漲視為暫時性衝擊，進行消費平滑。</p>
      </div>
    </details>

  </div>
</details>

<!-- ==================== 世界利率衝擊 ==================== -->
<details class="toggle-section">
  <summary>世界利率衝擊（World Interest Rate Shocks）</summary>
  <div class="toggle-content">

    <!-- 替代效果 -->
    <details>
      <summary>替代效果（Substitution Effect）</summary>
      <div class="toggle-content">
        <p>當世界利率 $r^*$ 上升時：</p>
        <div class="formula-box">
          <p><strong>替代效果的邏輯</strong></p>
          <p>$r^* \\uparrow$ → 存錢的報酬更高 → 第一期消費的機會成本上升 → $C_1 \\downarrow$，$C_2 \\uparrow$</p>
        </div>
        <ul>
          <li>替代效果<strong>永遠</strong>使 $C_1$ 下降、$CA_1$ 上升（無論借方或貸方）</li>
          <li>直覺：利率上升讓「今天花錢」變得更貴，理性消費者會延後消費</li>
        </ul>
      </div>
    </details>

    <!-- 所得效果 -->
    <details>
      <summary>所得效果（Income Effect）</summary>
      <div class="toggle-content">
        <p>利率變動也會改變家計單位的<strong>財富</strong>，進而影響消費：</p>
        <ul>
          <li><strong>Borrower（淨借方，$B_0 < 0$）</strong>：$r^* \\uparrow$ → 債務負擔加重 → 財富 $\\downarrow$ → $C_1 \\downarrow$，$C_2 \\downarrow$</li>
          <li><strong>Lender（淨貸方，$B_0 > 0$）</strong>：$r^* \\uparrow$ → 利息收入增加 → 財富 $\\uparrow$ → $C_1 \\uparrow$，$C_2 \\uparrow$</li>
        </ul>
      </div>
    </details>

    <!-- Borrower vs Lender 表格 -->
    <details>
      <summary>Borrower vs Lender 比較</summary>
      <div class="toggle-content">
        <table>
          <thead>
            <tr>
              <th>效果</th>
              <th>對 $C_1$ 的影響</th>
              <th>Borrower（$B_0 < 0$）</th>
              <th>Lender（$B_0 > 0$）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>替代效果</strong></td>
              <td>$C_1 \\downarrow$</td>
              <td>$C_1 \\downarrow$</td>
              <td>$C_1 \\downarrow$</td>
            </tr>
            <tr>
              <td><strong>所得效果</strong></td>
              <td>—</td>
              <td>$C_1 \\downarrow$（財富減少）</td>
              <td>$C_1 \\uparrow$（財富增加）</td>
            </tr>
            <tr>
              <td><strong>總效果</strong></td>
              <td>—</td>
              <td>$C_1 \\downarrow\\downarrow$（<strong>強化</strong>）</td>
              <td>$C_1$ 方向不確定（<strong>抵銷</strong>）</td>
            </tr>
            <tr>
              <td><strong>$CA_1$ 效果</strong></td>
              <td>—</td>
              <td>$CA_1 \\uparrow\\uparrow$</td>
              <td>$CA_1$ 方向不確定</td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-important">
          <p><strong>標準假設</strong></p>
          <p>一般分析中假設 <strong>substitution effect dominates income effect</strong>，因此即使是 Lender，$r^* \\uparrow$ 也會導致 $C_1 \\downarrow$，$CA_1 \\uparrow$。</p>
        </div>

        <p>總結：</p>
        <ul>
          <li>對 <strong>Borrower</strong>：替代效果與所得效果方向<strong>相同</strong>，互相強化 → $CA_1$ 明確改善</li>
          <li>對 <strong>Lender</strong>：替代效果與所得效果方向<strong>相反</strong>，互相抵銷 → $CA_1$ 方向取決於哪個效果較大</li>
        </ul>
      </div>
    </details>

  </div>
</details>

<!-- ==================== 進口關稅 ==================== -->
<details class="toggle-section">
  <summary>進口關稅（Import Tariffs）</summary>
  <div class="toggle-content">

    <!-- 三種情境總表 -->
    <details>
      <summary>三種關稅情境：總覽</summary>
      <div class="toggle-content">
        <table>
          <thead>
            <tr>
              <th>情境</th>
              <th>$\\tau_1$</th>
              <th>$\\tau_2$</th>
              <th>$\\frac{1+\\tau_1}{1+\\tau_2}$</th>
              <th>$C_1$ 變化</th>
              <th>$TB_1$ 變化</th>
              <th>福利</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>暫時性關稅</strong>（只有第1期）</td>
              <td>$\\tau > 0$</td>
              <td>$0$</td>
              <td>$> 1$</td>
              <td>$C_1 \\downarrow$</td>
              <td><strong>$TB_1 \\uparrow$</strong></td>
              <td>$\\downarrow$</td>
            </tr>
            <tr>
              <td><strong>永久性關稅</strong>（兩期相同）</td>
              <td>$\\tau > 0$</td>
              <td>$\\tau > 0$</td>
              <td>$= 1$</td>
              <td>不變</td>
              <td><strong>$TB_1$ 不變</strong></td>
              <td>$\\downarrow$</td>
            </tr>
            <tr>
              <td><strong>預期未來關稅</strong>（只有第2期）</td>
              <td>$0$</td>
              <td>$\\tau > 0$</td>
              <td>$< 1$</td>
              <td>$C_1 \\uparrow$</td>
              <td><strong>$TB_1 \\downarrow$</strong></td>
              <td>$\\downarrow$</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>

    <!-- 含稅 Euler Equation -->
    <details>
      <summary>含稅 Euler Equation</summary>
      <div class="toggle-content">
        <p>進口關稅改變了進口財在不同期間的<strong>相對價格</strong>，Euler equation 變為：</p>
        <div class="formula-box">
          <p><strong>含稅 Euler Equation</strong></p>
          $$U'(C_1) = \\beta(1+r_1)\\frac{1+\\tau_1}{1+\\tau_2}U'(C_2)$$
        </div>
        <ul>
          <li>$\\tau_t$ 為第 $t$ 期的從價進口關稅率</li>
          <li>比率 $\\frac{1+\\tau_1}{1+\\tau_2}$ 衡量關稅對跨期相對價格的扭曲</li>
          <li>若 $\\tau_1 > \\tau_2$：今天進口較貴 → 延後消費 → $C_1 \\downarrow$</li>
          <li>若 $\\tau_1 < \\tau_2$：未來進口較貴 → 提前消費 → $C_1 \\uparrow$</li>
          <li>若 $\\tau_1 = \\tau_2$：跨期相對價格不受影響 → 消費配置不變</li>
        </ul>
      </div>
    </details>

    <!-- 政府退稅 -->
    <details>
      <summary>政府退稅（Lump-sum Rebate）</summary>
      <div class="toggle-content">
        <p>假設政府將關稅收入以<strong>定額方式</strong>退還給家計單位：</p>
        <div class="formula-box">
          <p><strong>政府退稅</strong></p>
          $$L_t = \\tau_t C_t$$
          <p>其中 $L_t$ 為第 $t$ 期的退稅金額，$\\tau_t C_t$ 為關稅收入。</p>
        </div>
        <div class="callout callout-important">
          <p><strong>重要含意</strong></p>
          <p>由於關稅收入全數退還，經濟體的<strong>總資源約束不受關稅影響</strong>。關稅只透過改變跨期相對價格來影響消費配置，不會改變可用的總資源。</p>
        </div>
      </div>
    </details>

    <!-- 均衡系統 -->
    <details>
      <summary>均衡系統</summary>
      <div class="toggle-content">
        <p>完整的均衡由以下條件決定：</p>
        <table>
          <thead>
            <tr>
              <th>條件</th>
              <th>方程式</th>
              <th>說明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>含稅 Euler</strong></td>
              <td>$U'(C_1) = \\beta(1+r_1)\\frac{1+\\tau_1}{1+\\tau_2}U'(C_2)$</td>
              <td>跨期最適條件</td>
            </tr>
            <tr>
              <td><strong>資源約束</strong></td>
              <td>$C_1 + \\frac{C_2}{1+r_1} = (1+r_0)B_0 + Q_1 + \\frac{Q_2}{1+r_1}$</td>
              <td>因退稅，與無關稅時相同</td>
            </tr>
            <tr>
              <td><strong>貿易餘額</strong></td>
              <td>$TB_1 = Q_1 - C_1$</td>
              <td>產出減去消費</td>
            </tr>
          </tbody>
        </table>
        <p>注意：資源約束不含 $\\tau$，因為退稅完全抵銷了關稅的收入效果。關稅<strong>只</strong>透過 Euler equation 中的跨期價格比影響均衡。</p>
      </div>
    </details>

    <!-- 暫時性關稅分析 -->
    <details>
      <summary>暫時性關稅分析（$\\tau_1 > 0, \\tau_2 = 0$）</summary>
      <div class="toggle-content">
        <p>只在第1期課徵關稅：</p>
        <ul>
          <li>Euler 中的比率 $\\frac{1+\\tau_1}{1+0} = 1+\\tau_1 > 1$</li>
          <li>效果等同於利率上升：今天消費的成本相對上升</li>
          <li>結果：$C_1 \\downarrow$，$TB_1 \\uparrow$</li>
        </ul>
        <div class="callout callout-important">
          <p><strong>福利效果</strong></p>
          <p>雖然 $TB_1$ 改善，但<strong>福利下降</strong>。原因：關稅扭曲了跨期相對價格，使消費配置偏離最適狀態。消費者被迫偏離自由貿易下的最適消費路徑。</p>
        </div>
      </div>
    </details>

    <!-- 永久性關稅 -->
    <details>
      <summary>永久性關稅分析（$\\tau_1 = \\tau_2 = \\tau > 0$）</summary>
      <div class="toggle-content">
        <p>兩期課徵相同稅率：</p>
        <ul>
          <li>Euler 中的比率 $\\frac{1+\\tau}{1+\\tau} = 1$</li>
          <li>跨期相對價格<strong>不受影響</strong></li>
          <li>加上資源約束也不變 → $C_1$、$C_2$ 均不變</li>
          <li>結果：$TB_1$ 不變</li>
        </ul>
        <div class="callout callout-important">
          <p><strong>福利效果</strong></p>
          <p>即使 TB 不變，<strong>福利仍然下降</strong>。永久性關稅雖然不扭曲跨期配置，但會扭曲商品之間的配置（進口財相對國內財變貴），導致消費組合偏離最適。</p>
        </div>
      </div>
    </details>

    <!-- 預期未來關稅 -->
    <details>
      <summary>預期未來關稅分析（$\\tau_1 = 0, \\tau_2 > 0$）</summary>
      <div class="toggle-content">
        <p>預期第2期將課徵關稅：</p>
        <ul>
          <li>Euler 中的比率 $\\frac{1+0}{1+\\tau_2} = \\frac{1}{1+\\tau_2} < 1$</li>
          <li>效果等同於利率下降：未來消費成本相對上升，不如今天多消費</li>
          <li>結果：$C_1 \\uparrow$，$TB_1 \\downarrow$</li>
        </ul>
        <p>直覺：消費者知道未來進口要繳稅，所以趁現在免稅時多消費，導致貿易餘額惡化。</p>
      </div>
    </details>

    <!-- 為什麼關稅總是降低福利 -->
    <details>
      <summary>為什麼關稅總是降低福利？</summary>
      <div class="toggle-content">
        <div class="callout callout-important">
          <p><strong>跨期扭曲（Intertemporal Distortion）</strong></p>
          <p>關稅的核心問題在於它改變了跨期相對價格，使消費者偏離最適的消費路徑：</p>
          <ul>
            <li><strong>暫時性關稅</strong>：扭曲跨期配置（$C_1$ 相對 $C_2$ 太低）</li>
            <li><strong>永久性關稅</strong>：不扭曲跨期配置，但扭曲商品間配置（進口財消費太少）</li>
            <li><strong>預期未來關稅</strong>：扭曲跨期配置（$C_1$ 相對 $C_2$ 太高）</li>
          </ul>
          <p>無論哪種情境，關稅都會引入某種扭曲，導致均衡偏離 first-best，因此<strong>福利必然下降</strong>。</p>
        </div>
        <p>注意：這裡的分析假設小型開放經濟（無法影響世界價格），所以不存在 optimal tariff argument。</p>
      </div>
    </details>

  </div>
</details>

<!-- ==================== 公式整理 ==================== -->
<details class="toggle-section">
  <summary>公式整理</summary>
  <div class="toggle-content">
    <div class="formula-box">

      <p><strong>1. 貿易條件定義</strong></p>
      $$TT_t = \\frac{P_t^X}{P_t^M}$$

      <p><strong>2. 含 ToT 的跨期預算約束（IBC）</strong></p>
      $$C_1 + \\frac{C_2}{1+r_1} = (1+r_0)B_0 + TT_1 Q_1 + \\frac{TT_2 Q_2}{1+r_1}$$

      <p><strong>3. 含稅 Euler Equation</strong></p>
      $$U'(C_1) = \\beta(1+r_1)\\frac{1+\\tau_1}{1+\\tau_2}U'(C_2)$$

      <p><strong>4. 政府退稅</strong></p>
      $$L_t = \\tau_t C_t$$

      <p><strong>5. 經濟整體資源約束（含退稅後）</strong></p>
      $$C_1 + \\frac{C_2}{1+r_1} = (1+r_0)B_0 + Q_1 + \\frac{Q_2}{1+r_1}$$
      <p>由於關稅收入全數退還，資源約束與無關稅時完全相同。</p>

    </div>
  </div>
</details>

<!-- ==================== 三個重要觀念 ==================== -->
<details class="toggle-section">
  <summary>三個重要觀念</summary>
  <div class="toggle-content">
    <div class="callout callout-important">
      <p><strong>觀念 1：ToT shock 等價於 Endowment shock</strong></p>
      <p>在跨期預算約束中，$TT_t Q_t$ 的角色等同於稟賦 $Q_t$。ToT 改善就像稟賦增加，ToT 惡化就像稟賦減少。所有 Slides 3 關於暫時性 vs 永久性衝擊的結論都可直接套用。</p>
    </div>

    <div class="callout callout-important">
      <p><strong>觀念 2：利率衝擊透過替代效果與所得效果</strong></p>
      <p>世界利率上升同時產生兩種效果：替代效果（延後消費）和所得效果（借方變窮、貸方變富）。對借方兩效果同向強化；對貸方兩效果相反抵銷。標準假設下，替代效果主導，$r^* \\uparrow$ 總是使 $CA_1 \\uparrow$。</p>
    </div>

    <div class="callout callout-important">
      <p><strong>觀念 3：關稅改變跨期價格，不是總資源</strong></p>
      <p>因為政府退稅，關稅不影響經濟的總資源。關稅只透過 Euler equation 中的 $\\frac{1+\\tau_1}{1+\\tau_2}$ 比率改變跨期消費的相對價格。這種扭曲使消費偏離最適路徑，所以關稅無論暫時性或永久性，都會降低福利。</p>
    </div>
  </div>
</details>

`);
