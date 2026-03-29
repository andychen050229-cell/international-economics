registerSlide('exercise', `

<!-- ==================== 練習題包含什麼？ ==================== -->
<details class="toggle-section">
  <summary>練習題包含什麼？</summary>
  <div class="toggle-content">
    <p>這些題目並不是獨立的計算題，而是在檢驗是否理解「跨期的邏輯」。</p>
    <p>每一題的本質都可以歸結為同一個問題：當「終身財富」或「跨期相對價格」改變時，household 和 firm 會怎麼調整今天的決策？</p>

    <div class="callout callout-important">
      <strong>判斷 CA 方向時，永遠要問：</strong>
      <ul>
        <li>households 會不會多 saving？ → 看 $\\bar{Y}$ 和 $r^*$</li>
        <li>firms 會不會多 investment？ → 看 $A_2$ 和 $r^*$</li>
      </ul>
      <p>知道 S 和 I 的變化後，代入 $CA = S - I$ 就能判斷。</p>
    </div>
  </div>
</details>

<!-- ============================================================ -->
<!-- CHAPTER 4 EXERCISES                                          -->
<!-- ============================================================ -->

<h2>Chapter 4 Exercises</h2>

<!-- ==================== Exercise 4.1 ==================== -->
<details class="toggle-section">
  <summary>Exercise 4.1｜Terms of Trade 與 Current Account（Kuwait）</summary>
  <div class="toggle-content">

    <details>
      <summary>題目原文 / 設定</summary>
      <div class="toggle-content">
        <ul>
          <li>Kuwait 生產 <strong>oil</strong>，消費 <strong>wheat</strong></li>
          <li>效用函數：$U = C_1 C_2$（等價於 $\\ln C_1 + \\ln C_2$）</li>
          <li>每期 oil 稟賦：$Q^{oil} = 5$ barrels</li>
          <li>初始條件：$(1+r_0)B_0 = 1.1$，世界利率 $r^* = 0.1$</li>
          <li>Terms of trade：$TT_t = P_t^{oil} / P_t^{wheat}$</li>
          <li>收入以 wheat 計：$Y_t = TT_t \\cdot Q_t^{oil}$</li>
        </ul>
      </div>
    </details>

    <details>
      <summary>Q1：計算 ToT</summary>
      <div class="toggle-content">
        <p>已知 $P_1^{oil}=1, P_1^{wheat}=1, P_2^{oil}=2, P_2^{wheat}=1$</p>
        <div class="formula-box">
          $$TT_1 = \\frac{P_1^{oil}}{P_1^{wheat}} = 1, \\quad TT_2 = \\frac{P_2^{oil}}{P_2^{wheat}} = 2$$
        </div>
        <p>ToT 改善：第二期 oil 相對 wheat 變貴了。</p>
      </div>
    </details>

    <details>
      <summary>Q2：計算 $C, TB, CA, B_1$</summary>
      <div class="toggle-content">
        <p><strong>Step 1：計算收入</strong></p>
        <ul>
          <li>$Y_1 = TT_1 \\times 5 = 5$</li>
          <li>$Y_2 = TT_2 \\times 5 = 10$</li>
        </ul>

        <p><strong>Step 2：計算終身財富</strong></p>
        <div class="formula-box">
          $$\\bar{Y} = Y_1 + \\frac{Y_2}{1+r^*} + (1+r_0)B_0 = 5 + \\frac{10}{1.1} + 1.1 \\approx 15.191$$
        </div>

        <p><strong>Step 3：Euler equation + IBC</strong></p>
        <p>$\\ln C_1 + \\ln C_2$ 的 Euler equation：$C_2 = (1+r^*)C_1 = 1.1 C_1$</p>
        <div class="formula-box">
          $$C_1 + \\frac{C_2}{1.1} = \\bar{Y} \\implies 2C_1 = 15.191 \\implies C_1 \\approx 7.595$$
          $$C_2 = 1.1 \\times 7.595 \\approx 8.355$$
        </div>

        <p><strong>Step 4：TB 與 CA</strong></p>
        <div class="formula-box">
          $$TB_1 = Y_1 - C_1 = 5 - 7.595 = -2.595$$
          $$CA_1 = TB_1 + r_0 B_0 = -2.595 + 0.1 = -2.495$$
          $$B_1 = B_0 + CA_1$$
        </div>
      </div>
    </details>

    <details>
      <summary>Q3：若 $P_2^{oil}=1$（ToT 不變）</summary>
      <div class="toggle-content">
        <p>若 ToT 保持不變（$TT_2 = 1$），則：</p>
        <div class="formula-box">
          $$\\bar{Y}' = 5 + \\frac{5}{1.1} + 1.1 \\approx 10.645$$
        </div>
        <p>終身財富大幅縮水 → $C_1$ 下降 → CA 赤字大幅改善。</p>
      </div>
    </details>

    <details>
      <summary>經濟直覺</summary>
      <div class="toggle-content">
        <div class="callout callout-important">
          <strong>核心邏輯：</strong>越強的未來 ToT 改善預期，越會推動今天的 CA deficit。因為 household 預期未來更富有，今天就會多消費、少儲蓄。
        </div>
      </div>
    </details>

  </div>
</details>

<!-- ==================== Exercise 4.2 ==================== -->
<details class="toggle-section">
  <summary>Exercise 4.2｜Anticipated Terms of Trade Shock</summary>
  <div class="toggle-content">

    <details>
      <summary>題目原文 / 設定（Chile）</summary>
      <div class="toggle-content">
        <ul>
          <li>稟賦：$Q_1 = Q_2 = 10$</li>
          <li>初始 ToT：$TT_1 = TT_2 = 1$</li>
          <li>$B_0 = 0$，$r^* = 0.05$</li>
          <li>效用函數：$U = \\sqrt{C_1 C_2}$</li>
        </ul>
      </div>
    </details>

    <details>
      <summary>Q1：Baseline 計算</summary>
      <div class="toggle-content">
        <p><strong>Step 1：終身財富</strong></p>
        <div class="formula-box">
          $$\\bar{Y} = 10 + \\frac{10}{1.05} = 10 + 9.524 = 19.524$$
        </div>

        <p><strong>Step 2：最適消費</strong></p>
        <p>$\\sqrt{C_1 C_2}$ 等價於 $\\frac{1}{2}\\ln C_1 + \\frac{1}{2}\\ln C_2$，Euler equation 同樣給出 $C_2 = (1+r^*)C_1$。</p>
        <div class="formula-box">
          $$C_1 + \\frac{1.05 C_1}{1.05} = 19.524 \\implies 2C_1 = 19.524 \\implies C_1 \\approx 9.762$$
          $$TB_1 = 10 - 9.762 = 0.238$$
        </div>
      </div>
    </details>

    <details>
      <summary>Q2：預期 $TT_2$ 上升 50%</summary>
      <div class="toggle-content">
        <p>若預期 $TT_2 = 1.5$：</p>
        <div class="formula-box">
          $$Y_2 = 1.5 \\times 10 = 15$$
          $$\\bar{Y}' = 10 + \\frac{15}{1.05} = 10 + 14.286 = 24.286$$
        </div>
        <p>終身財富變大 → $C_1$ 上升 → $TB_1$ 轉為負 → CA deficit。</p>
      </div>
    </details>

    <details>
      <summary>Q3：與 Chile 的連結</summary>
      <div class="toggle-content">
        <p>智利在預期銅價上漲時，實際上是 CA surplus 而非模型預測的 deficit。</p>
        <div class="callout callout-important">
          <strong>解釋：</strong>這暗示 imperfect foresight — 智利家庭可能沒有完全預期到未來 ToT 的改善，或者政府的 stabilization fund 限制了消費的增加。
        </div>
      </div>
    </details>

  </div>
</details>

<!-- ==================== Exercise 4.5 ==================== -->
<details class="toggle-section">
  <summary>Exercise 4.5｜Oil Discovery 與 Extraction Costs</summary>
  <div class="toggle-content">

    <details>
      <summary>題目原文 / 設定</summary>
      <div class="toggle-content">
        <ul>
          <li>效用函數：$U = -C_1^{-1} - C_2^{-1}$</li>
          <li>稟賦：$Q_1 = 8, Q_2 = 5$</li>
          <li>初始條件：$(1+r_0)B_0 = 2$，$r^* = 0.1$</li>
        </ul>
      </div>
    </details>

    <details>
      <summary>Q1：Baseline 計算</summary>
      <div class="toggle-content">
        <p><strong>Step 1：終身財富</strong></p>
        <div class="formula-box">
          $$\\bar{Y} = 8 + \\frac{5}{1.1} + 2 = 14.545$$
        </div>

        <p><strong>Step 2：Euler equation</strong></p>
        <p>$U' = C^{-2}$，所以 Euler equation 為：</p>
        <div class="formula-box">
          $$C_1^{-2} = (1+r^*) C_2^{-2} \\implies \\frac{C_2}{C_1} = \\sqrt{1.1} \\implies C_2 = \\sqrt{1.1} \\cdot C_1$$
        </div>
        <p>代入 IBC 可解出 $C_1$ 和 $C_2$。</p>
      </div>
    </details>

    <details>
      <summary>Q2：發現 20 桶油，期望油價 0.2</summary>
      <div class="toggle-content">
        <p>未來收入增加：$20 \\times 0.2 = 4$</p>
        <div class="formula-box">
          $$\\bar{Y}' = \\bar{Y} + \\frac{4}{1.1} = 14.545 + 3.636 = 18.182$$
        </div>
        <p>Lifetime wealth 上升 → $C_1$ 增加 → CA deficit。</p>
      </div>
    </details>

    <details>
      <summary>Q3：Extraction cost = 3.5</summary>
      <div class="toggle-content">
        <p>NPV 計算：</p>
        <div class="formula-box">
          $$NPV = -3.5 + \\frac{4}{1.1} = -3.5 + 3.636 = 0.136 > 0$$
        </div>
        <p>NPV 為正 → 值得投資開採。</p>
      </div>
    </details>

    <details>
      <summary>Q4：油價跌到 0.1</summary>
      <div class="toggle-content">
        <p>新的未來收入：$20 \\times 0.1 = 2$</p>
        <div class="formula-box">
          $$NPV = -3.5 + \\frac{2}{1.1} = -3.5 + 1.818 = -1.682 < 0$$
        </div>
        <p>NPV 為負 → 不值得開採。</p>
      </div>
    </details>

    <details>
      <summary>Q5：經濟直覺</summary>
      <div class="toggle-content">
        <div class="callout callout-important">
          <strong>時間軸邏輯：</strong>Discovery today → deficit today（因為預期未來收入增加，今天先借錢消費）；production later → repayment later（未來實際產出後償還借款）。
        </div>
      </div>
    </details>

  </div>
</details>

<!-- ==================== Exercise 4.6 ==================== -->
<details class="toggle-section">
  <summary>Exercise 4.6｜Unfulfilled Expectations（錯誤預期）</summary>
  <div class="toggle-content">

    <details>
      <summary>題目原文 / 設定</summary>
      <div class="toggle-content">
        <ul>
          <li>效用函數：$\\ln C_1 + \\ln C_2$</li>
          <li>每期 1 噸銅</li>
          <li>$B_0 = 0$，$TT_1 = TT_2 = 1$，$r^* = 0$</li>
        </ul>
      </div>
    </details>

    <details>
      <summary>Q1：Baseline 計算</summary>
      <div class="toggle-content">
        <div class="formula-box">
          $$\\bar{Y} = 1 + \\frac{1}{1} = 2$$
          $$C_1 = C_2 = 1, \\quad TB = 0$$
        </div>
        <p>完全平滑消費，貿易餘額為零。</p>
      </div>
    </details>

    <details>
      <summary>Q2：預期 $TT_2 = 1.5$</summary>
      <div class="toggle-content">
        <p>預期未來 ToT 改善：</p>
        <div class="formula-box">
          $$Y_2^e = 1.5 \\times 1 = 1.5$$
          $$\\bar{Y}^e = 1 + \\frac{1.5}{1} = 2.5$$
          $$C_1 = C_2 = \\frac{2.5}{2} = 1.25$$
          $$TB_1 = Y_1 - C_1 = 1 - 1.25 = -0.25$$
        </div>
      </div>
    </details>

    <details>
      <summary>Q3：預期沒實現</summary>
      <div class="toggle-content">
        <p>Period 1 已經按樂觀預期行動（$C_1 = 1.25$，借了 0.25）。</p>
        <p>但 Period 2 的 ToT 實際沒有改善（$TT_2 = 1$）：</p>
        <div class="formula-box">
          $$C_2 = Y_2 - (1+r^*)(C_1 - Y_1) = 1 - 1 \\times 0.25 = 0.75$$
        </div>

        <div class="callout callout-important">
          <strong>後果：</strong>Period 2 消費暴跌到 0.75，比 baseline 的 1 還低。錯誤的樂觀預期導致過度借貸，最終必須在 Period 2 還債，消費被迫壓縮。
        </div>
      </div>
    </details>

  </div>
</details>

<!-- ==================== Exercise 4.7 ==================== -->
<details class="toggle-section">
  <summary>Exercise 4.7｜Import Tariffs（完整推導題）</summary>
  <div class="toggle-content">

    <details>
      <summary>題目原文 / 設定</summary>
      <div class="toggle-content">
        <ul>
          <li>效用函數：$\\ln C_1 + \\ln C_2$</li>
          <li>不生產食物，oil 稟賦 $Q_1, Q_2$</li>
          <li>$B_0 = 0$，ToT = 1</li>
          <li>政府對進口食物課 ad valorem tariff $\\tau_t$</li>
          <li>稅金全額退還給家計單位（lump-sum rebate）</li>
        </ul>
      </div>
    </details>

    <details>
      <summary>Q1-2：Household IBC（含稅）</summary>
      <div class="toggle-content">
        <p>家計單位面對的食物價格含稅：$(1+\\tau_t)$ per unit。</p>
        <p>Household 的 intertemporal budget constraint：</p>
        <div class="formula-box">
          $$(1+\\tau_1)C_1 + \\frac{(1+\\tau_2)C_2}{1+r^*} = Q_1 + \\frac{Q_2}{1+r^*} + L_1 + \\frac{L_2}{1+r^*}$$
        </div>
        <p>其中 $L_t$ 為政府退還的 lump-sum transfer。</p>
      </div>
    </details>

    <details>
      <summary>Q3-4：含稅 Euler equation</summary>
      <div class="toggle-content">
        <p>Lagrangian 最適化後：</p>
        <div class="formula-box">
          $$\\frac{C_2}{C_1} = (1+r^*) \\frac{1+\\tau_1}{1+\\tau_2}$$
        </div>
        <p>當 $\\tau_1 > \\tau_2$ 時，第一期進口品更貴 → household 傾向延後消費 → $C_2/C_1$ 較高。</p>
        <p>當 $\\tau_1 < \\tau_2$ 時，第一期相對便宜 → household 傾向提前消費 → $C_1$ 較高。</p>
      </div>
    </details>

    <details>
      <summary>Q5-6：Government budget + Resource constraint</summary>
      <div class="toggle-content">
        <p>政府預算：$L_t = \\tau_t C_t$（稅金全額退還）。</p>
        <p>代入 Household IBC 後：</p>
        <div class="formula-box">
          $$C_1 + \\frac{C_2}{1+r^*} = Q_1 + \\frac{Q_2}{1+r^*}$$
        </div>
        <p>稅金全額退還不改變 overall 資源 — Household IBC 化簡後與無稅時相同。</p>
      </div>
    </details>

    <details>
      <summary>Q7：均衡消費（以 $\\theta$ 表示）</summary>
      <div class="toggle-content">
        <p>定義 $\\theta = \\frac{1+\\tau_2}{1+\\tau_1}$，結合 Euler equation 與 resource constraint：</p>
        <div class="formula-box">
          $$C_1 = \\frac{\\bar{Q}}{1 + \\frac{\\theta}{1+r^*} \\cdot (1+r^*)} = \\frac{\\bar{Q}}{1 + \\theta}$$
        </div>
        <p>其中 $\\bar{Q} = Q_1 + \\frac{Q_2}{1+r^*}$。</p>
      </div>
    </details>

    <details>
      <summary>Q8：TB 三種情境</summary>
      <div class="toggle-content">
        <p>$TB_1 = Q_1 - C_1$，根據 $\\theta$ 的不同：</p>

        <table>
          <thead>
            <tr><th>情境</th><th>$\\theta$ 值</th><th>$C_1$ 變化</th><th>$TB_1$ 效果</th></tr>
          </thead>
          <tbody>
            <tr><td>Permanent tariff（$\\tau_1 = \\tau_2$）</td><td>$\\theta = 1$</td><td>不變</td><td>不變</td></tr>
            <tr><td>Temporary tariff（$\\tau_1 > 0, \\tau_2 = 0$）</td><td>$\\theta < 1$</td><td>$C_1$ 下降</td><td>$TB_1$ 改善</td></tr>
            <tr><td>Anticipated tariff（$\\tau_1 = 0, \\tau_2 > 0$）</td><td>$\\theta > 1$</td><td>$C_1$ 上升</td><td>$TB_1$ 惡化</td></tr>
          </tbody>
        </table>
      </div>
    </details>

    <details>
      <summary>Q9：Welfare maximization</summary>
      <div class="toggle-content">
        <div class="callout callout-important">
          <strong>最適關稅：</strong>$\\theta^* = 1$，即兩期稅率一樣高（或一樣低）時，welfare 最大。Permanent uniform tariff 不扭曲跨期決策，temporary 或 anticipated tariff 都會造成福利損失。
        </div>
      </div>
    </details>

  </div>
</details>

<!-- ============================================================ -->
<!-- CHAPTER 5 EXERCISES                                          -->
<!-- ============================================================ -->

<h2>Chapter 5 Exercises</h2>

<!-- ==================== Exercise 5.4 ==================== -->
<details class="toggle-section">
  <summary>Exercise 5.4｜Gas Producer 的投資決策</summary>
  <div class="toggle-content">

    <details>
      <summary>題目原文 / 設定</summary>
      <div class="toggle-content">
        <ul>
          <li>生產函數：$F(I_1) = I_1^{1/2}$</li>
          <li>Gas price = 2，equipment price = 1</li>
          <li>利率 $r = 20\\%$</li>
        </ul>
      </div>
    </details>

    <details>
      <summary>Step-by-step 推導</summary>
      <div class="toggle-content">
        <p><strong>Firm 的問題：</strong></p>
        <div class="formula-box">
          $$\\max_{I_1} \\; \\frac{2 \\cdot I_1^{1/2}}{1.2} - I_1$$
        </div>

        <p><strong>FOC：</strong></p>
        <div class="formula-box">
          $$\\frac{2 \\cdot \\frac{1}{2} I_1^{-1/2}}{1.2} = 1 \\implies \\frac{1}{1.2} I_1^{-1/2} = 1$$
          $$I_1^{-1/2} = 1.2 \\implies I_1^{1/2} = \\frac{1}{1.2} = \\frac{5}{6}$$
          $$I_1^* = \\frac{25}{36} \\approx 0.694$$
        </div>

        <p><strong>產出：</strong></p>
        <div class="formula-box">
          $$F(I_1^*) = (I_1^*)^{1/2} = \\frac{5}{6} \\approx 0.833$$
        </div>
      </div>
    </details>

  </div>
</details>

<!-- ==================== Exercise 5.5 ==================== -->
<details class="toggle-section">
  <summary>Exercise 5.5｜Complete Production Economy（大題）</summary>
  <div class="toggle-content">

    <details>
      <summary>題目原文 / 設定</summary>
      <div class="toggle-content">
        <ul>
          <li>效用函數：$\\ln C_1 + \\ln C_2$</li>
          <li>生產函數：$Q_t = A_t I_{t-1}^\\alpha$</li>
          <li>$I_0 = 16$，$A_1 = 10/3$，$A_2 = 16/5$，$\\alpha = 3/4$</li>
          <li>$B_0^h = 8$（household 的初始外國資產）</li>
          <li>$r_0 = 0.25$（過去的利率），$r^* = 0.2$（世界利率）</li>
        </ul>
      </div>
    </details>

    <details>
      <summary>Q1：計算 $Q_1$ 與 $\\Pi_1$</summary>
      <div class="toggle-content">
        <div class="formula-box">
          $$Q_1 = A_1 \\cdot I_0^\\alpha = \\frac{10}{3} \\cdot 16^{3/4} = \\frac{10}{3} \\cdot 8 = \\frac{80}{3} \\approx 26.67$$
        </div>
        <p>Period 1 沒有投資成本（$I_0$ 已經發生），所以：</p>
        <div class="formula-box">
          $$\\Pi_1 = Q_1 = \\frac{80}{3}$$
        </div>
      </div>
    </details>

    <details>
      <summary>Q2：FOC → $I_1$，$Q_2$，$\\Pi_2$</summary>
      <div class="toggle-content">
        <p><strong>Firm 的 FOC：</strong></p>
        <div class="formula-box">
          $$A_2 \\alpha I_1^{\\alpha - 1} = 1 + r^*$$
          $$\\frac{16}{5} \\cdot \\frac{3}{4} \\cdot I_1^{-1/4} = 1.2$$
          $$\\frac{12}{5} I_1^{-1/4} = 1.2 \\implies I_1^{-1/4} = 0.5 \\implies I_1 = 16$$
        </div>

        <p><strong>第二期產出：</strong></p>
        <div class="formula-box">
          $$Q_2 = A_2 \\cdot I_1^\\alpha = \\frac{16}{5} \\cdot 16^{3/4} = \\frac{16}{5} \\cdot 8 = \\frac{128}{5} = 25.6$$
        </div>

        <p><strong>第二期利潤：</strong></p>
        <div class="formula-box">
          $$\\Pi_2 = Q_2 - (1+r^*) I_1 = 25.6 - 1.2 \\times 16 = 25.6 - 19.2 = 6.4$$
        </div>
      </div>
    </details>

    <details>
      <summary>Q3：終身財富與最適消費</summary>
      <div class="toggle-content">
        <p><strong>Household 的終身財富：</strong></p>
        <div class="formula-box">
          $$\\bar{Y} = \\Pi_1 + \\frac{\\Pi_2}{1+r^*} + (1+r_0)B_0^h = \\frac{80}{3} + \\frac{6.4}{1.2} + 1.25 \\times 8$$
          $$= 26.67 + 5.33 + 10 = 42$$
        </div>

        <p><strong>最適消費（$\\ln C_1 + \\ln C_2$，Euler: $C_2 = 1.2 C_1$）：</strong></p>
        <div class="formula-box">
          $$C_1 + \\frac{1.2 C_1}{1.2} = 42 \\implies 2C_1 = 42 \\implies C_1 = 21$$
        </div>
      </div>
    </details>

    <details>
      <summary>Q4：$TB_1$ 與 $CA_1$</summary>
      <div class="toggle-content">
        <div class="formula-box">
          $$TB_1 = Q_1 - C_1 - I_1 = \\frac{80}{3} - 21 - 16 = 26.67 - 37 = -10.33$$
          $$CA_1 = TB_1 + r_0 B_0^h = -10.33 + 0.25 \\times 8 = -10.33 + 2 = -8.33$$
        </div>
      </div>
    </details>

    <details>
      <summary>Q5：$r^* = 50\\%$ 的衝擊</summary>
      <div class="toggle-content">
        <p>利率大幅上升到 50%：</p>
        <ul>
          <li><strong>Investment 崩跌：</strong>FOC 中 $1+r^*$ 大幅上升 → $I_1$ 大幅下降</li>
          <li><strong>Saving 增加：</strong>高利率鼓勵延後消費 → $C_1$ 下降 → $S$ 上升</li>
          <li><strong>CA 翻轉：</strong>$S$ 上升 + $I$ 下降 → $CA = S - I$ 翻轉為順差</li>
        </ul>
      </div>
    </details>

    <details>
      <summary>Q6：$A_1 = 4$（temporary productivity shock）</summary>
      <div class="toggle-content">
        <p>$A_1$ 上升是 temporary productivity shock：</p>
        <ul>
          <li>$Q_1$ 增加（今天產出更多）</li>
          <li>$A_2$ 不變 → $I_1$ 不變（投資由 $A_2$ 和 $r^*$ 決定）</li>
          <li>$\\Pi_1$ 增加 → $\\bar{Y}$ 增加 → $C_1$ 增加，但增幅小於 $Q_1$ 的增幅（consumption smoothing）</li>
          <li>$Q_1$ 增加比 $C_1$ 增加更多 → $TB_1$ 改善 → CA 改善</li>
        </ul>
        <div class="callout callout-important">
          <strong>Temporary shock 的邏輯：</strong>暫時性的正向衝擊 → household 不會全部花掉 → saving 增加 → CA 改善。
        </div>
      </div>
    </details>

  </div>
</details>

<!-- ==================== 所有練習題的核心概念總整理 ==================== -->
<details class="toggle-section">
  <summary>所有練習題的核心概念總整理</summary>
  <div class="toggle-content">

    <table>
      <thead>
        <tr>
          <th>題號</th>
          <th>衝擊類型</th>
          <th>$S$ 變化</th>
          <th>$I$ 變化</th>
          <th>$CA = S - I$</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>4.1</td>
          <td>預期未來 ToT 改善</td>
          <td>$S \\downarrow$（$\\bar{Y} \\uparrow$, $C_1 \\uparrow$）</td>
          <td>不變</td>
          <td>Deficit</td>
        </tr>
        <tr>
          <td>4.2</td>
          <td>Anticipated ToT shock</td>
          <td>$S \\downarrow$</td>
          <td>不變</td>
          <td>Deficit</td>
        </tr>
        <tr>
          <td>4.5</td>
          <td>Oil discovery（未來收入↑）</td>
          <td>$S \\downarrow$</td>
          <td>可能 $I \\uparrow$</td>
          <td>Deficit</td>
        </tr>
        <tr>
          <td>4.6</td>
          <td>Unfulfilled expectations</td>
          <td>$S \\downarrow$（過度樂觀）</td>
          <td>不變</td>
          <td>Deficit → 被迫調整</td>
        </tr>
        <tr>
          <td>4.7</td>
          <td>Temporary tariff</td>
          <td>$S \\uparrow$（$C_1 \\downarrow$）</td>
          <td>不變</td>
          <td>Surplus（改善）</td>
        </tr>
        <tr>
          <td>4.7</td>
          <td>Anticipated tariff</td>
          <td>$S \\downarrow$（$C_1 \\uparrow$）</td>
          <td>不變</td>
          <td>Deficit（惡化）</td>
        </tr>
        <tr>
          <td>5.4</td>
          <td>Firm FOC（單純投資題）</td>
          <td>N/A</td>
          <td>由 FOC 決定</td>
          <td>N/A</td>
        </tr>
        <tr>
          <td>5.5</td>
          <td>Complete economy + $r^*$ 上升</td>
          <td>$S \\uparrow$</td>
          <td>$I \\downarrow$</td>
          <td>Surplus</td>
        </tr>
        <tr>
          <td>5.5</td>
          <td>Temporary productivity shock</td>
          <td>$S \\uparrow$（smoothing）</td>
          <td>不變</td>
          <td>Surplus（改善）</td>
        </tr>
      </tbody>
    </table>

    <div class="callout callout-important">
      <strong>萬用公式：</strong>所有題目的核心邏輯都是 $CA = S - I$。判斷衝擊對 CA 的影響，只需分別看 saving 和 investment 各自怎麼變，再相減即可。
    </div>

  </div>
</details>

`);
