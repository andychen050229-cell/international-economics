registerSlide('slide5', `
<details class="toggle-section">
<summary>這一章在講什麼？</summary>
<div class="toggle-content">
<ul>
  <li>前面的模型都假設經濟體只是收到外生給定的 endowment（$Q_1, Q_2$），然後透過消費平滑決定 CA。</li>
  <li><details>
    <summary>這一章做了一個額外的考量：</summary>
    <ul>
      <li>把生產（production）與投資（investment）納入模型。</li>
      <li>CA 不再只是「消費對外生所得的反應」，而是由 households 的儲蓄決策與 firms 的投資決策共同決定。</li>
    </ul>
  </details></li>
  <li><details>
    <summary>核心工具：</summary>
    <ul>
      <li>Saving schedule
        <ul><li>$S(r_1; A_1, A_2)$</li></ul>
      </li>
      <li>Investment schedule
        <ul><li>$I(r_1; A_2)$</li></ul>
      </li>
      <li>Current account schedule
        <ul><li>$CA(r_1; A_1, A_2) = S - I$。</li></ul>
      </li>
      <li>Metzler diagram：
        <ul><li>把三條曲線統整在一張圖上做比較靜態。</li></ul>
      </li>
    </ul>
  </details></li>
  <li><details>
    <summary>具體來說，讀完這一章要能回答：</summary>
    <ol>
      <li>廠商如何決定最適投資水準？</li>
      <li>生產力衝擊如何同時影響儲蓄和投資？</li>
      <li>為什麼未來生產力的好消息會讓今天的 CA 惡化？</li>
      <li>開放經濟和封閉經濟的調整機制有什麼不同？</li>
      <li>ToT shocks 在生產經濟中效果如何？</li>
    </ol>
  </details></li>
  <li><details>
    <summary>這個章節的重點：</summary>
    <ul>
      <li>$CA = S - I$</li>
      <li>Slides 3 ~ 4 只看 $S$（households 面）</li>
      <li>Slides 5 同時看 $S$（households）和 $I$（firms），讓分析更完整。</li>
    </ul>
  </details></li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>為什麼一定要把投資放進來？</summary>
<div class="toggle-content">
<ul>
  <li>投資（machines, structures, equipment, inventories）約占 GDP 的 <strong>20%</strong>。
    <ul><li>不是邊緣項目，而是總體經濟中非常大的部分。</li></ul>
  </li>
  <li>投資是 aggregate demand 中<strong>波動最劇烈</strong>的部分。
    <ul>
      <li>比消費、政府支出都更不穩定。</li>
      <li>因此在景氣循環中非常關鍵。</li>
    </ul>
  </li>
  <li>Recall：
    <ul>
      <li>$CA = S - I$。</li>
      <li>如果只看 saving 不看 investment $\\longrightarrow$ 對 CA 的理解就不完整。</li>
    </ul>
  </li>
</ul>
</div>
</details>

<details class="toggle-section">
<summary>生產經濟的基本架構</summary>
<div class="toggle-content">
<details>
  <summary>模型設定</summary>
  <ul>
    <li>仍然是 two-period model（period 1、period 2）。</li>
    <li>產出不再外生給定，而是由資本生產出來：
      $$Q_t = A_t F(I_{t-1})$$
      <ul>
        <li>$A_t > 0$：技術水準（technology level / productivity）。</li>
        <li>$I_{t-1}$：前一期的投資 $\\longrightarrow$ 決定本期資本存量與產出。</li>
        <li>$F(\\cdot)$：生產函數。</li>
      </ul>
    </li>
    <li><strong>白話來說：</strong>
      <ul>
        <li>如果第 1 期多投資買機器（$I_1$），那第 2 期的產出（$Q_2$）就會變大。</li>
        <li>投資的角色是：
          <ul><li>把現在的資源轉成未來更大的生產能力。</li></ul>
        </li>
      </ul>
    </li>
  </ul>
</details>
<details>
  <summary>生產函數 $F(\\cdot)$ 的三大性質</summary>
  <ul>
    <li><strong>零資本，零產出：</strong>
      <ul><li>$F(0) = 0$</li></ul>
    </li>
    <li><strong>邊際產出為正：</strong>
      <ul><li>$F'(I_t) > 0$ $\\longrightarrow$ 投資越多，未來產出越高。</li></ul>
    </li>
    <li><strong>邊際報酬遞減：</strong>
      <ul><li>$F''(I_t) < 0$ $\\longrightarrow$ 每增加一單位投資，額外增加的產出越來越少。</li></ul>
    </li>
    <li><details>
      <summary>具體例子：</summary>
      <ul>
        <li>$F(0) = 0$ $\\checkmark$</li>
        <li>$MPK = \\frac{1}{2}I_1^{-1/2} > 0$ $\\checkmark$</li>
        <li>$\\frac{dMPK}{dI_1} = -\\frac{1}{4}I_1^{-3/2} < 0$ $\\checkmark$</li>
      </ul>
    </details></li>
  </ul>
</details>
<details>
  <summary>邊際資本產出（MPK）</summary>
  $$MPK_t = A_t F'(I_{t-1})$$
  <ul>
    <li>$MPK > 0$ 且隨投資增加而下降。</li>
    <li><strong>白話來說：</strong>
      <ul>
        <li>你第一台機器帶來的產量增加很大。
          <ul><li>效率提升顯著。</li></ul>
        </li>
        <li>但第 100 台機器帶來的額外產量就很小了。
          <ul><li>邊際效益遞減。</li></ul>
        </li>
      </ul>
    </li>
  </ul>
</details>
<details>
  <summary>生產力提高的效果</summary>
  <ul>
    <li>若 $A_2 \\uparrow$：
      <ul>
        <li>生產函數往上抬升（逆時針轉動） $\\longrightarrow$ 同樣投資，更高產出。</li>
        <li>MPK curve 上移且右移 $\\longrightarrow$ 同樣投資，邊際報酬更高。</li>
      </ul>
    </li>
    <li><strong>白話來說：</strong>
      <ul><li>技術進步就像幫你的機器升級了 $\\longrightarrow$ 同樣一台機器，能產更多東西。</li></ul>
    </li>
  </ul>
</details>
</div>
</details>

<details class="toggle-section">
<summary>廠商的投資決策</summary>
<div class="toggle-content">
<details>
  <summary>廠商問題</summary>
  <ul>
    <li>Period 1：廠商借款 $D_1^f = I_1$ 來購買投資品。</li>
    <li>Period 2：生產、賣出產出、償還貸款。
      <ul>
        <li>利潤：
          $$\\Pi_2 = A_2 F(I_1) - (1+r_1)I_1$$
          <ul>
            <li>第一項：投資帶來的產出收入（revenue from production）。</li>
            <li>第二項：資本成本（cost of capital）。</li>
          </ul>
        </li>
      </ul>
    </li>
    <li>廠商目標：
      $$\\max_{I_1}\\; A_2 F(I_1) - (1+r_1)I_1$$
    </li>
  </ul>
</details>
<details>
  <summary>一階條件（FOC）</summary>
  <details>
    <summary>對 $I_1$ 微分：</summary>
    $$A_2 F'(I_1) = 1 + r_1$$
    <ul>
      <li>左邊：<strong>邊際資本產出（MPK）</strong> $\\longrightarrow$ 多投一單位的收益。</li>
      <li>右邊：<strong>邊際資本成本</strong> $\\longrightarrow$ 多投一單位的成本。</li>
    </ul>
  </details>
  <details>
    <summary><strong>白話來說：</strong></summary>
    <ul>
      <li>廠商會一直投資，直到「多買一台機器帶來的收益」剛好等於「多買一台機器要付的利息成本」。</li>
      <li>如果 MPK 還大於成本，就繼續投。</li>
      <li>如果已經等於了，就停。</li>
    </ul>
  </details>
  <details>
    <summary>隱含的數學前提</summary>
    <ul>
      <li>為了讓這個「停止點」真的存在，生產函數必須滿足 $F''(I_1) < 0$。</li>
      <li>白話來說：
        <ul><li>隨著機器（$I_1$）越買越多，新機器帶來的額外產能會越來越差。</li></ul>
      </li>
      <li>這保證了左邊的 MPK 曲線是往下掉的，最終一定會與右邊固定的利息成本線（$1+r_1$）相交，讓老闆準確地踩下煞車。</li>
    </ul>
  </details>
  <details>
    <summary>總體經濟意涵：</summary>
    <ul>
      <li>透過 FOC 等式 $A_2F'(I_1) = 1+r_1$，我們可以解釋總經圖表上的兩大現象：
        <ul>
          <li>利率與投資的「反向關係」（線上移動）：
            <ul>
              <li>當 $r_1 \\uparrow$：
                <ul>
                  <li>也就是升息時。</li>
                  <li>右邊的資金成本變貴了。</li>
                  <li>廠商被迫縮減投資 $I_1 \\downarrow$ 以提高左邊的 MPK 來因應。</li>
                  <li>這就是為什麼圖表上的投資需求曲線是一條負斜率的線。</li>
                </ul>
              </li>
            </ul>
          </li>
          <li>未來生產力預期與投資的「正向關係」（整條線平移）：
            <ul>
              <li>當 $A_2 \\uparrow$：
                <ul>
                  <li>預期未來技術大突破或景氣大好。</li>
                  <li>左邊的 MPK 整體提升，在相同的利率成本下，廠商會大舉擴張投資 $I_1 \\uparrow$。</li>
                  <li>這就是為什麼當 $A_2$ 增加時，整條投資需求曲線會向右平移。</li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </li>
    </ul>
  </details>
</details>
<details>
  <summary>利率上升的影響</summary>
  <ul>
    <li>$r_1 \\uparrow$ $\\longrightarrow$ 資本成本線 $1+r_1$ 上移 $\\longrightarrow$ 與 MPK 交點左移：
      $$I_1 \\downarrow, \\quad \\Pi_2 \\downarrow$$
    </li>
    <li><strong>白話來說：</strong>
      <ul><li>借款變貴了，原本「勉強值得投」的項目不再值得 $\\longrightarrow$ 投資量下降。</li></ul>
    </li>
  </ul>
</details>
<details>
  <summary>生產力上升的影響</summary>
  <ul>
    <li>$A_2 \\uparrow$ $\\longrightarrow$ MPK curve 上移 $\\longrightarrow$ 與固定成本線交點右移：
      $$I_1 \\uparrow, \\quad \\Pi_2 \\uparrow$$
    </li>
    <li><strong>白話來說：</strong>
      <ul><li>未來技術更好 $\\longrightarrow$ 同樣投資的報酬更高 $\\longrightarrow$ 廠商更願意投。</li></ul>
    </li>
  </ul>
</details>
<details>
  <summary>投資曲線（Investment Schedule）</summary>
  $$I_1 = I(r_1^{-};\\; A_2^{+})$$
  <ul>
    <li><strong>向右下傾斜：</strong>
      <ul><li>利率越高 $\\longrightarrow$ 投資越少。</li></ul>
    </li>
    <li>$A_2 \\uparrow$<strong> 時右移：</strong>
      <ul><li>未來生產力越高 $\\longrightarrow$ 在每個利率水準下都投更多。</li></ul>
    </li>
    <li>注意！！
      <ul>
        <li>投資只依賴 $A_2$（未來生產力），不依賴 $A_1$（當期生產力）。</li>
        <li>因為投資是為了提高 <strong>period 2 output</strong>，所以報酬取決於未來。</li>
      </ul>
    </li>
    <li><details>
      <summary>背後隱含的經濟學直覺：</summary>
      <ul>
        <li>費雪分離定理：
          <ul>
            <li>只要金融市場是暢通的（可以自由借貸），廠商的投資決策就只看「未來這筆投資賺不賺錢（MPK）」，跟「現在公司或國家手上有沒有錢（$A_1$ 決定的當期財富）」完全無關。</li>
            <li>當期生產力 $A_1$ 改變，影響的是人們現在的「儲蓄意願（$S$）」。</li>
            <li>未來生產力 $A_2$ 改變，影響的才是廠商的「投資意願（$I$）」。</li>
            <li>結論：
              <ul>
                <li>現在有沒有錢，去問儲蓄 $S$。</li>
                <li>未來賺不賺錢，才來問投資 $I$。</li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </details></li>
  </ul>
</details>
</div>
</details>

<details class="toggle-section">
<summary>家戶的儲蓄決策</summary>
<div class="toggle-content">
<details>
  <summary>與 Slides 3 的差異</summary>
  <ul>
    <li>Recall：
      <ul><li>在 endowment economy 中，家戶收到的是外生所得 $Q_1, Q_2$。</li></ul>
    </li>
    <li>現在改成：
      <ul>
        <li>households own firms $\\longrightarrow$ 收入來自 firms' profits。
          <ul>
            <li>第 1 期收入：$\\Pi_1(r_0, A_1)$。</li>
            <li>第 2 期收入：$\\Pi_2(r_1, A_2)$。</li>
          </ul>
        </li>
      </ul>
    </li>
  </ul>
</details>
<details>
  <summary>IBC</summary>
  $$C_1 + \\frac{C_2}{1+r_1} = (1+r_0)B_0^h + \\Pi_1(r_0, A_1) + \\frac{\\Pi_2(r_1, A_2)}{1+r_1}$$
  <ul>
    <li>Euler equation 形式不變：
      <ul><li>$U'(C_1) = \\beta(1+r_1)U'(C_2)$。</li></ul>
    </li>
    <li>注意！！
      <ul>
        <li>數學形式看似跟 Slides 3 的一樣。
          <ul><li>但 $\\bar{Y}$ 的組成變了！！</li></ul>
        </li>
        <li>$\\longrightarrow$ 特別是 $\\Pi_2 = \\Pi_2(r_1, A_2)$。</li>
        <li>也就是說：
          <ul><li>家庭財富現在受 firms 的利潤與利率共同影響。</li></ul>
        </li>
      </ul>
    </li>
  </ul>
</details>
<details>
  <summary>消費的比較靜態</summary>
  $$C_1 = C(r_1^{-},\\; A_1^{+},\\; A_2^{+})$$
  <ul>
    <li>$C_1$ 對 $r_1$ 負相關：
      <details>
        <summary>根據講義的設定，這裡有<strong>三個效果</strong>同時發力，全部都在壓低當期消費：</summary>
        <ul>
          <li>替代效果：
            <ul><li>利率上升，儲蓄報酬變好 $\\longrightarrow$ 傾向把消費延後到未來。</li></ul>
          </li>
          <li>借款人的所得效果：
            <ul><li>若家戶是「借款人」（$C_1 > \\Pi_1$），利率上升讓借款變貴 $\\longrightarrow$ 家戶變窮。</li>
            <li>負向所得效果。</li></ul>
          </li>
          <li>利潤下降的所得效果（Production economy 獨有）：
            <ul><li>$r_1 \\uparrow \\longrightarrow \\Pi_2 \\downarrow \\longrightarrow$ 家戶更窮。</li>
            <li>負向所得效果。</li></ul>
          </li>
          <li>這三股力量疊加，確保了 $C_1$ 必定隨著利率上升而下降！</li>
        </ul>
      </details>
    </li>
    <li>$C_1$ 對 $A_1$ 正相關：
      <ul><li>當期 profits 增加 $\\longrightarrow$ 但 consumption smoothing $\\longrightarrow$ 只花掉部分。</li></ul>
    </li>
    <li>$C_1$ 對 $A_2$ 正相關：
      <ul><li>未來更富 $\\longrightarrow$ borrow against future income $\\longrightarrow$ 今天多花。</li></ul>
    </li>
  </ul>
</details>
<details>
  <summary>儲蓄曲線（Saving Schedule）</summary>
  <ul>
    <li>定義：
      <ul>
        <li>$S_1 = Y_1 - C_1 - G_1$。</li>
        <li>其中 $Y_1 = r_0 B_0 + A_1 F(I_0)$ $\\longrightarrow$ $Y_1 = Y_1(A_1^{+})$。</li>
      </ul>
    </li>
    <li>由 $S_1 = Y_1(A_1) - C(r_1, A_1, A_2)$ 可得：
      $$S_1 = S(r_1^{+};\\; A_1^{+},\\; A_2^{-})$$
    </li>
    <li>三個關鍵比較靜態：
      <ul>
        <li>$r_1 \\uparrow$ $\\longrightarrow$ $C_1 \\downarrow$ $\\longrightarrow$ $S_1 \\uparrow$。</li>
        <li>$A_1 \\uparrow$ $\\longrightarrow$ income rise $>$ consumption rise $\\longrightarrow$ $S_1 \\uparrow$。</li>
        <li>$A_2 \\uparrow$ $\\longrightarrow$ current income 不變但 $C_1 \\uparrow$ $\\longrightarrow$ $S_1 \\downarrow$。</li>
      </ul>
    </li>
    <li>圖形性質：
      <ul>
        <li><strong>向右上傾斜。</strong></li>
        <li>$A_1 \\uparrow$ $\\longrightarrow$ 右移。</li>
        <li>$A_2 \\uparrow$ $\\longrightarrow$ 左移。</li>
      </ul>
    </li>
  </ul>
</details>
</div>
</details>

<details class="toggle-section">
<summary>Current Account Schedule 與 Metzler Diagram</summary>
<div class="toggle-content">
<details>
  <summary>CA Schedule</summary>
  $$CA_1 = S_1 - I_1 = CA(r_1^{+};\\; A_1^{+},\\; A_2^{-})$$
  <ul>
    <li>為什麼對 $r_1$ 正相關？
      <ul><li>$r_1 \\uparrow$ $\\longrightarrow$ $S \\uparrow$ 且 $I \\downarrow$ $\\longrightarrow$ $CA \\uparrow$。</li></ul>
    </li>
    <li>為什麼對 $A_1$ 正相關？
      <ul><li>$A_1 \\uparrow$ $\\longrightarrow$ $S \\uparrow$，$I$ 不變 $\\longrightarrow$ $CA \\uparrow$。</li></ul>
    </li>
    <li>為什麼對 $A_2$ 負相關？
      <ul><li>$A_2 \\uparrow$ $\\longrightarrow$ $S \\downarrow$ 且 $I \\uparrow$ $\\longrightarrow$ 超額資金需求 $\\longrightarrow$ $CA \\downarrow$。</li></ul>
    </li>
  </ul>
</details>
<details>
  <summary>Metzler Diagram</summary>
  <ul>
    <li>左圖：
      <ul>
        <li>一條向右上的 $S$ 曲線 + 一條向右下的 $I$ 曲線。</li>
        <li>在任何給定 $r_1$ 下，$S$ 與 $I$ 之間的水平距離 = $CA$。</li>
      </ul>
    </li>
    <li>右圖：
      <ul><li>把水平距離畫成 $CA(r_1)$。</li></ul>
    </li>
    <li><strong>白話來說：</strong>
      <ul>
        <li>Metzler diagram 就像一個「儲蓄 vs 投資的拔河圖」。</li>
        <li>如果存的錢比投的多（$S > I$）$\\longrightarrow$ 多出來的錢流到國外 $\\longrightarrow$ $CA > 0$。</li>
        <li>如果投的比存的多（$I > S$）$\\longrightarrow$ 差額要跟國外借 $\\longrightarrow$ $CA < 0$。</li>
      </ul>
    </li>
  </ul>
</details>
<details>
  <summary>開放經濟 vs 封閉經濟</summary>
  $$
  \\begin{array}{|c|c|c|}
  \\hline
  & \\textbf{開放經濟} & \\textbf{封閉經濟} \\\\
  \\hline
  \\text{利率} & r_1 = r^* \\text{（外生）} & r_1 = r^c \\text{（內生，使 }S=I\\text{）} \\\\
  \\hline
  \\text{CA} & CA = CA(r^*) \\text{（內生）} & CA = 0 \\text{（固定）} \\\\
  \\hline
  \\end{array}
  $$
  <ul>
    <li>若 $r^* < r^c$：
      <ul>
        <li>世界利率比封閉利率低 $\\longrightarrow$ 儲蓄動機弱 + 投資誘因強 <br>$\\longrightarrow$ $S < I$ $\\longrightarrow$ $CA < 0$。</li>
        <li><strong>白話來說：</strong>
          <ul><li>世界資金很便宜，企業狂借來投資，但國內人不太想存錢<br>$\\longrightarrow$ 國家整體向世界借錢。</li></ul>
        </li>
      </ul>
    </li>
  </ul>
</details>
</div>
</details>

<details class="toggle-section">
<summary>衝擊分析</summary>
<div class="toggle-content">
<details>
  <summary>衝擊 1：世界利率上升（$r^* \\uparrow$）</summary>
  <ul>
    <li>$S_1 \\uparrow$（households 更願意存錢）。</li>
    <li>$I_1 \\downarrow$（firms 投資更貴）。</li>
    <li>$CA_1 \\uparrow$（兩個方向都讓 CA 改善）。</li>
    <li>注意！！
      <ul><li>這比 endowment economy 的效果更強 $\\longrightarrow$ 因為這裡 investment 也一起往有利 CA 的方向動。</li></ul>
    </li>
    <li><details>
      <summary>怎麼看圖？</summary>
      <details>
        <summary>世界利率上升 $r^* \\uparrow$</summary>
        <ul>
          <li>圖形沿著曲線「線上移動」（不是平移！）
            <ul><li>因為 Y 軸就是利率 $r_1$，所以當世界利率從 $r^*$ 往上爬升到 $r^{*'}$ 時，我們只要順著同一條 $CA(r_1; A_1, A_2)$ 曲線往右方找新的交點即可。
              <ul><li>注意！在開放經濟中 $r_1 = r^*$。</li></ul>
            </li></ul>
          </li>
          <li>對應到 X 軸，經常帳的數值從 $CA_1$ 往右移動到了 $CA_1'$。
            <ul><li>赤字縮小，或是順差擴大，總之就是 CA 改善了）</li></ul>
          </li>
        </ul>
      </details>
      <details>
        <summary>背後邏輯：</summary>
        <ul>
          <li>雖然這張圖上只有一條 CA 線，但它的背後是 $S$ 和 $I$ 兩股力量在作用。</li>
          <li>民眾端（儲蓄）：
            <ul><li>世界利率變高，利息超好賺 $\\longrightarrow$ 大家瘋狂存錢，延後消費。
              <ul><li>$\\longrightarrow S_1 \\uparrow$。</li></ul>
            </li></ul>
          </li>
          <li>企業端（投資）：
            <ul><li>世界利率變貴，借錢成本太高 $\\longrightarrow$ 老闆果斷砍掉投資計畫。
              <ul><li>$\\longrightarrow I_1 \\downarrow$。</li></ul>
            </li></ul>
          </li>
          <li>總結：
            <ul><li>國內「存下來的錢」變多，但「需要用的錢（投資）」變少，這導致國內閒置資金大爆發，這些錢最終都會流向國外放貸。</li>
            <li>$\\longrightarrow CA_1$ 大幅改善。</li></ul>
          </li>
        </ul>
      </details>
      <details>
        <summary>與 Slides 3 做比較：</summary>
        <ul>
          <li>為什麼講義特別強調「這比 endowment economy 的效果更強」？
            <ul>
              <li>因為在以前的 endowment economy 裡，沒有「企業投資」這回事，利率上升只能靠「大家多存錢 $S \\uparrow$」來改善 CA。</li>
              <li>但在 production economy 裡，我們達成：
                <ul>
                  <li>開源，多存錢 $\\longrightarrow$ $S \\uparrow$</li>
                  <li>節流，少投資 $\\longrightarrow$ $I \\downarrow$</li>
                  <li>這兩股力量都在把錢往國外推，所以 CA 改善的幅度會比以前猛烈得多。</li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </details>
    </details></li>
  </ul>
</details>
<details>
  <summary>衝擊 2：暫時性生產力提高（$A_1 \\uparrow$，$A_2$ 不變）</summary>
  <ul>
    <li>Saving schedule 右移（$Y_1 \\uparrow$ 但 $C_1$ 只增加一部分）。</li>
    <li>Investment schedule 不變（投資看的是 $A_2$）。</li>
    <li>$CA_1 \\uparrow$。</li>
    <li><strong>白話來說：</strong>
      <ul><li>今年工廠效率突然變好，多生產了一批貨。</li>
      <li>但你知道這只是暫時的，所以不會全部花掉 $\\longrightarrow$ 多存起來 $\\longrightarrow$ CA 改善。</li></ul>
    </li>
    <li><details>
      <summary>怎麼看圖？</summary>
      <ul>
        <li><strong>暫時性生產力提高</strong> $A_1 \\uparrow$</li>
      </ul>
      <details>
        <summary>左圖（$S$ vs $I$ 拔河現場）：</summary>
        <ul>
          <li>$S$ 曲線向右平移：
            <ul>
              <li>當期生產力 $A_1 \\uparrow$ 讓當期所得增加。</li>
              <li>但因為消費平滑（Consumption smoothing）的特性，消費增加的幅度小於所得增加的幅度，因此在每一個給定的利率水準下，儲蓄都會增加。
                <ul><li>整條 $S$ 曲線右移至 $S(r_1; A_1', A_2)$。</li></ul>
              </li>
            </ul>
          </li>
          <li>$I$ 曲線原地不動：
            <ul><li>因為廠商的投資計畫只看「未來生產力 $A_2$」。</li>
            <li>既然 $A_2$ 不變，投資曲線 $I(r_1; A_2)$ 就穩定不變。</li></ul>
          </li>
          <li>開放經濟的結果：
            <ul><li>在給定的世界利率 $r^*$ 之下，投資維持在 $I_1$，但儲蓄已經大步向右擴張到了 $S_1'$。</li></ul>
          </li>
          <li>注意！！
            <ul><li>如果是封閉經濟，過多的儲蓄會把國內均衡利率從原本的 $r^c$ 往下壓低到 $r^{c'}$。</li></ul>
          </li>
        </ul>
      </details>
      <details>
        <summary><strong>右圖（</strong>$CA$<strong> 視角）：</strong></summary>
        <ul>
          <li>$CA$<strong> 曲線向右平移</strong>：
            <ul>
              <li>經常帳是儲蓄與投資的差額。
                <ul><li>$CA = S - I$。</li></ul>
              </li>
              <li>既然 $S$ 變大而 $I$ 沒變，這個差額自然在每個利率水準下都被撐大了。
                <ul><li>導致整條 $CA$ 曲線往右平移至 $CA(r_1; A_1', A_2)$。</li></ul>
              </li>
            </ul>
          </li>
          <li><strong>結論</strong>：
            <ul><li>對應回固定的世界利率 $r^*$，經常帳的數字從原本的 $CA_1$ 往右移動到了 $CA_1'$，迎來了經常帳的改善。
              <ul><li>順差擴大或赤字縮小。</li></ul>
            </li></ul>
          </li>
        </ul>
      </details>
    </details></li>
  </ul>
</details>
<details>
  <summary>衝擊 3：預期未來生產力提高（$A_2 \\uparrow$，$A_1$ 不變）</summary>
  <ul>
    <li>Saving schedule <strong>左移</strong>：
      <ul><li>households 覺得未來更富 $\\longrightarrow$ 今天多花 $\\longrightarrow$ $S \\downarrow$。</li></ul>
    </li>
    <li>Investment schedule <strong>右移</strong>：
      <ul><li>firms 預期未來回報更高 $\\longrightarrow$ 現在多投 $\\longrightarrow$ $I \\uparrow$。</li></ul>
    </li>
    <li><strong>超額資金需求：</strong>
      <ul><li>$S \\downarrow$ 且 $I \\uparrow$ $\\longrightarrow$ $CA_1 \\downarrow$。</li></ul>
    </li>
    <li><strong>白話來說：</strong>
      <ul>
        <li>聽說明年工廠要大升級（$A_2 \\uparrow$）。</li>
        <li>老闆趕快借錢買新機器（$I \\uparrow$），員工覺得未來加薪有望就先刷信用卡買東西（$S \\downarrow$）。</li>
        <li>兩邊同時動 $\\longrightarrow$ CA 大幅惡化。</li>
      </ul>
    </li>
    <li><details>
      <summary>怎麼看圖？</summary>
      <ul><li>預期未來生產力提高 $A_2 \\uparrow$</li></ul>
      <details>
        <summary>左圖（$S$ vs $I$ 拔河現場的「超額資金需求」）：</summary>
        <ul>
          <li>$S$ 曲線向左平移：
            <ul>
              <li>因為預期未來會變有錢 $\\longrightarrow$ $A_2 \\uparrow$。</li>
              <li>家戶基於財富效果今天就想多花錢 $\\longrightarrow$ $C_1 \\uparrow$。</li>
              <li>導致當期儲蓄減少，整條 $S$ 曲線向左平移至 $S(r_1; A_1, A_2')$。</li>
            </ul>
          </li>
          <li>$I$ 曲線向右平移：
            <ul><li>廠商看到未來生產力提升，預期投資回報變高，現在就急著借錢買機器擴產，導致整條 $I$ 曲線向右平移至 $I(r_1; A_2')$。</li></ul>
          </li>
          <li>開放經濟的結果：
            <ul><li>在固定的世界利率 $r^*$ 之下，國內儲蓄大幅萎縮到了 $S_1'$，但投資需求卻大幅膨脹到了 $I_1'$。</li></ul>
          </li>
          <li>注意！！
            <ul>
              <li>如果是封閉經濟，因為市場上大家都在搶錢：
                <ul>
                  <li>投資需求大增 + 儲蓄供給減少。</li>
                  <li>這會把國內均衡利率從 $r^c$ 一路往上推升到 $r^{c'}$。</li>
                </ul>
              </li>
              <li>至於封閉經濟下的 $S_1$ 和 $I_1$ 數量最終會變多還是變少？
                <ul><li>答案是「不一定」，端看哪條線平移的幅度大！</li></ul>
              </li>
            </ul>
          </li>
        </ul>
      </details>
      <details>
        <summary>右圖（$CA$ 視角）：</summary>
        <ul>
          <li>$CA$ 曲線向左（上）平移：
            <ul>
              <li>因為經常帳 $CA = S - I$：
                <ul>
                  <li>現在 $S$ 變小且 $I$ 變大，這兩股力量都在強力壓縮經常帳的空間。</li>
                  <li>導致整條 $CA$ 曲線往左平移至 $CA(r_1; A_1, A_2')$。</li>
                </ul>
              </li>
            </ul>
          </li>
          <li>結論：
            <ul><li>對應回固定的世界利率 $r^*$，經常帳的數字從原本的 $CA_1$ 往左暴跌到了 $CA_1'$，迎來了經常帳的大幅惡化。
              <ul><li>轉為巨額赤字或順差大幅縮水。</li></ul>
            </li></ul>
          </li>
        </ul>
      </details>
    </details></li>
  </ul>
</details>
<details>
  <summary>注意！！</summary>
  <ul>
    <li>這是 production economy 比 endowment economy <strong>更強</strong>的地方。</li>
    <li>在 endowment economy 中，$A_2 \\uparrow$ 只影響 $S$。</li>
    <li>在 production economy 中，$A_2 \\uparrow$ 同時影響 $S$ 和 $I$ $\\longrightarrow$ CA 惡化程度更大。</li>
  </ul>
</details>
<details>
  <summary>開放 vs 封閉經濟的總整理表</summary>
</details>
<details>
  <summary>ToT Shocks 在生產經濟中</summary>
  <ul>
    <li>Recall：
      <ul><li>Slides 4 說 ToT shocks $\\equiv$ endowment shocks（把 $Q_t$ 換成 $TT_t Q_t$）。</li></ul>
    </li>
    <li>在 production economy 中，這個結果<strong>直接延伸</strong>：
      <ul><li>只要把 $A_t$ 換成 $TT_t A_t$ 即可。</li></ul>
    </li>
    <li>Firms 的利潤變成：
      $$\\Pi_2 = TT_2 A_2 F(I_1) - (1+r_1)I_1$$
    </li>
    <li>FOC 變成：
      $$TT_2 A_2 F'(I_1) = 1 + r_1$$
    </li>
    <li>結論：
      <ul>
        <li><details>
          <summary>Temporary ToT improvement</summary>
          <ul>
            <li>$TT_1 \\uparrow$ $\\longrightarrow$ $S \\uparrow$，$I$ 不變 $\\longrightarrow$ $CA \\uparrow$。</li>
            <li><details>
              <summary>怎麼看圖？</summary>
              <ul><li>當期改善：$TT_1 \\uparrow \\approx A_1 \\uparrow$</li></ul>
              <details>
                <summary>左圖（$S$ vs $I$ 拔河現場）：</summary>
                <ul>
                  <li>$S$ 曲線向右平移：
                    <ul><li>因為當期出口賺爆了 $\\longrightarrow$ 利潤大增。</li>
                    <li>大家想把多賺的錢存一部分起來<br>（Consumption smoothing）。</li></ul>
                  </li>
                  <li>$I$ 曲線穩健：
                    <ul><li>未來的賺錢機會沒變，企業沒理由現在多買機器。</li></ul>
                  </li>
                  <li>封閉經濟的下場：
                    <ul><li>國內資金滿出來了 $\\longrightarrow$ $S$ 右移。
                      <ul><li>導致國內均衡利率從 $r^c$ 被硬生生壓低到 $r^{c'}$。</li></ul>
                    </li></ul>
                  </li>
                  <li>開放經濟的下場：
                    <ul><li>世界利率 $r^*$ 釘死不動。</li>
                    <li>對比會發現，此時國內儲蓄 $S_1'$ 遠大於國內投資 $I_1$。</li></ul>
                  </li>
                </ul>
              </details>
              <details>
                <summary>右圖（$CA$ 視角）：</summary>
                <ul>
                  <li>因為在每一個利率水準下，$S$ 都比以前大，所以代表經常帳的 $CA$ 曲線整條向右平移。</li>
                  <li>對應世界利率 $r^*$，<br>經常帳從原本的 $CA_1$ 往右擴張到 $CA_1'$
                    <ul><li>順差變大！。</li></ul>
                  </li>
                  <li>白話結論：
                    <ul><li>當下意外發財，國內用不完的爛頭寸全拿去借給外國人。
                      <ul><li>$\\longrightarrow CA \\uparrow$。</li></ul>
                    </li></ul>
                  </li>
                </ul>
              </details>
            </details></li>
          </ul>
        </details></li>
        <li><details>
          <summary>Anticipated future ToT improvement</summary>
          <ul>
            <li>$TT_2 \\uparrow$ $\\longrightarrow$ $S \\downarrow$，$I \\uparrow$ $\\longrightarrow$ $CA \\downarrow$。</li>
            <li><details>
              <summary>怎麼看圖？</summary>
              <ul><li>預期未來改善：$TT_2 \\uparrow \\approx A_2 \\uparrow$</li></ul>
              <details>
                <summary>左圖（$S$ vs $I$ 拔河現場）：</summary>
                <ul>
                  <li>超額資金需求出現了！</li>
                  <li>$S$ 曲線向左平移：
                    <ul><li>預期未來會發大財 $\\longrightarrow$ 財富效果。</li>
                    <li>大家今天就想提早敗家，導致當期儲蓄縮水。</li></ul>
                  </li>
                  <li>$I$ 曲線向右平移：
                    <ul><li>企業知道未來投資報酬率很高，今天拼命借錢擴廠。</li></ul>
                  </li>
                  <li>封閉經濟的下場：
                    <ul><li>大家都不存錢 $\\longrightarrow$ 資金供給少。</li>
                    <li>企業又狂借錢 $\\longrightarrow$ 資金需求大。</li>
                    <li>國內均衡利率 $r^c$ 直接往上狂飆到 $r^{c'}$。</li></ul>
                  </li>
                  <li>開放經濟的下場：
                    <ul><li>在便宜的世界利率 $r^*$ 下，國內投資需求 $I_1'$ 遠大於可憐的國內儲蓄 $S_1'$。</li></ul>
                  </li>
                </ul>
              </details>
              <details>
                <summary><strong>右圖（</strong>$CA$<strong> 視角）：</strong></summary>
                <ul>
                  <li>因為在每一個利率水準下，$I$ 變大且 $S$ 變小：
                    <ul><li>$S-I$ 大幅縮水。</li>
                    <li>所以 $CA$ 曲線整條<strong>向左（上）平移</strong>。</li></ul>
                  </li>
                  <li>對應世界利率 $r^*$，經常帳從 $CA_1$ 往左暴跌到 $CA_1'$。
                    <ul><li>甚至可能變成赤字！</li></ul>
                  </li>
                  <li><strong>白話結論</strong>：
                    <ul><li>看好未來，企業與民眾都在狂借錢，國內錢不夠只好向國外瘋狂搬錢。</li>
                    <li>$\\longrightarrow CA \\downarrow$。</li></ul>
                  </li>
                </ul>
              </details>
            </details></li>
          </ul>
        </details></li>
        <li><details>
          <summary>圖型判斷：</summary>
          <ul>
            <li>如果 $S$ 在右邊、$I$ 在左邊 $\\longrightarrow$ 錢太多流出去 $\\longrightarrow CA > 0$。
              <ul><li>順差。</li></ul>
            </li>
            <li>如果 $I$ 在右邊、$S$ 在左邊 $\\longrightarrow$ 錢不夠借進來 $\\longrightarrow CA < 0$。
              <ul><li>赤字。</li></ul>
            </li>
          </ul>
        </details></li>
      </ul>
    </li>
  </ul>
</details>
<details>
  <summary>實證應用：Giant Oil Discoveries</summary>
  <ul>
    <li>來源：Arezki, Ramey &amp; Sheng（QJE 2017）。
      <ul>
        <li>180 國、1970 ~ 2012。</li>
        <li>Giant discovery 定義：$\\geq$ 5 億桶可開採石油。</li>
        <li>中位數 discovery $\\approx$ 年 GDP 的 9%。</li>
        <li>共 371 次 discoveries，涵蓋 64 國。</li>
      </ul>
    </li>
    <li>為什麼等同於 $A_2 \\uparrow$？
      <ul>
        <li>發現油田 $\\neq$ 立刻產油。</li>
        <li>平均開發延遲 4 ~ 6 年。</li>
        <li>因此在發現當下 $\\longrightarrow$ 未來資源增加，但當期產出不變
          <ul><li>$\\longrightarrow$ = anticipated future productivity increase。</li></ul>
        </li>
      </ul>
    </li>
    <li>模型預測 vs 實證結果：
      $$
      \\small
      \\begin{array}{|c|c|c|}
      \\hline
      \\textbf{變數} & \\textbf{模型預測} & \\textbf{資料結果} \\\\
      \\hline
      \\text{Investment} & \\text{發現後 boom} & \\text{發現後約 5 年 boom} \\;\\checkmark \\\\
      \\hline
      \\text{Saving} & \\text{先降後升} & \\text{前 5 年降，之後升} \\;\\checkmark \\\\
      \\hline
      \\text{CA} & \\text{先惡化後改善} & \\text{前 5 年惡化，第 8 年高點} \\;\\checkmark \\\\
      \\hline
      \\text{Output} & \\text{延遲後 boom} & \\text{約第 5 年開始 boom} \\;\\checkmark \\\\
      \\hline
      \\end{array}
      $$
    </li>
    <li>結論：
      <ul>
        <li><strong>Empirical responses are qualitatively consistent with model predictions.</strong></li>
        <li><strong>白話來說：</strong>
          <ul>
            <li>發現大油田的那一天，國家不會立刻變富（要等幾年才能產油）。</li>
            <li>但老闆會立刻砸錢投資（$I \\uparrow$），人民覺得未來有錢會先享受（$S \\downarrow$）。</li>
            <li>結果 CA 先惡化。等到油真正開採出來、收入湧進時，CA 才反轉改善。</li>
            <li>資料完美驗證了這個「先借後還」的跨期故事。</li>
          </ul>
        </li>
      </ul>
    </li>
  </ul>
</details>
</div>
</details>

<details class="toggle-section">
<summary>公式整理</summary>
<div class="toggle-content">
<h3>公式 1：生產函數</h3>
$$Q_t = A_t F(I_{t-1})$$

<h3>公式 2：廠商最適投資條件</h3>
$$A_2 F'(I_1) = 1 + r_1 \\quad \\Leftrightarrow \\quad MPK = 1 + r_1$$

<h3>公式 3：投資曲線</h3>
$$I_1 = I(r_1^{-};\\; A_2^{+})$$

<h3>公式 4：儲蓄曲線</h3>
$$S_1 = S(r_1^{+};\\; A_1^{+},\\; A_2^{-})$$

<h3>公式 5：經常帳曲線</h3>
$$CA_1 = S_1 - I_1 = CA(r_1^{+};\\; A_1^{+},\\; A_2^{-})$$

<h3>公式 6：含 ToT 的投資一階條件</h3>
$$TT_2 A_2 F'(I_1) = 1 + r_1$$
</div>
</details>

<details class="toggle-section">
<summary>三個最重要的觀念</summary>
<div class="toggle-content">
<ul>
  <li><strong>觀念 1：CA = S - I，儲蓄與投資共同決定經常帳</strong>
    <ul>
      <li>在 production economy 中，CA 不只是 households saving 的故事。</li>
      <li>Firms 的投資決策扮演同等重要的角色。</li>
      <li>這就是為什麼 Metzler diagram 需要兩條曲線。</li>
    </ul>
  </li>
  <li><strong>觀念 2：未來生產力的好消息造成「超額資金需求」</strong>
    <ul>
      <li>$A_2 \\uparrow$ 時：
        <ul>
          <li>$S$ 下降（households 提前消費） + $I$ 上升（firms 擴張投資）。</li>
          <li>兩者同方向推動 $CA \\downarrow$ $\\longrightarrow$ 比 endowment economy 的效果更大。</li>
        </ul>
      </li>
      <li>Giant oil discoveries 的實證完美驗證了這個機制。</li>
    </ul>
  </li>
  <li><strong>觀念 3：ToT shocks 在 production economy 中仍等價於 productivity shocks</strong>
    <ul>
      <li>只要把 $A_t$ 換成 $TT_t A_t$，所有結果直接沿用。</li>
      <li>Temporary ToT $\\uparrow$ $\\longrightarrow$ $CA \\uparrow$。</li>
      <li>Anticipated future ToT $\\uparrow$ $\\longrightarrow$ $CA \\downarrow$。</li>
    </ul>
  </li>
</ul>
</div>
</details>
`);
