registerSlide('slide1', `
  <details class="toggle-section">
    <summary>這一章在講什麼？</summary>
    <div class="toggle-content">
      <ul>
        <li>建立你對<strong>國際收支（Balance of Payments）</strong>與<strong>全球失衡（Global Imbalances）</strong>的描述性理解。</li>
        <li>我們還不會建立模型，而是先把「帳要怎麼看、數字代表什麼意義」搞清楚。</li>
        <li>
          <details>
            <summary>具體來說，讀完這一章你要能回答：</summary>
            <ol>
              <li>一國和世界其他國家之間，交易的到底是什麼？規模有多大？</li>
              <li>什麼是貿易順差（trade surplus）和貿易赤字（trade deficit）？
                <ul>
                  <li>它們跟經常帳（current account）是什麼關係？</li>
                </ul>
              </li>
              <li>一國到底是對外的淨債權國（net creditor），還是淨債務國（net debtor）？</li>
              <li>為什麼美國明明是全球最大的外部債務國，卻���能收到正的淨投資所得？</li>
              <li>台灣在全球經常帳版圖中扮演什麼角色？</li>
            </ol>
          </details>
        </li>
      </ul>
      <blockquote>本章性質是敘述<strong>性的（descriptive）</strong>。<br>不需要問「赤字好不好？」或「為什麼會這樣？」<br>那些是後面章節的模型問題。</blockquote>
    </div>
  </details>

  <details class="toggle-section">
    <summary>全球失衡：誰在借錢？誰在存錢？</summary>
    <div class="toggle-content">

      <details class="toggle-section">
        <summary>什麼是 Global Imbalances？</summary>
        <div class="toggle-content">
          <details>
            <summary>「全球失衡」指的是：</summary>
            <ul>
              <li>在國際經濟體系中，有些國家長年經常帳順差、持續對外淨放款。</li>
              <li>有些國家則長年經常帳赤字、持續對外淨借款。</li>
              <li>這不是短期波動，而是可能持續數十年的結構性現象。</li>
            </ul>
          </details>
          <details>
            <summary><strong>白話來說：</strong></summary>
            <ul>
              <li>想像全世界是一個大社區。</li>
              <li>有些住戶每年都存錢（順差國），有些住戶每年都刷信用卡（赤字國）。</li>
              <li>這種現象持續幾十年下來，就形成了巨大的「誰欠誰錢」的格局，這就是全球失衡。</li>
            </ul>
          </details>
        </div>
      </details>

      <details class="toggle-section">
        <summary>1980 ~ 2017 年的全球累積經常帳地圖</summary>
        <div class="toggle-content">
          <ul>
            <li>從全球累積經常帳的地圖可以看出：
              <ul>
                <li><strong>最大的累積赤字國：美國</strong>，累計約 <strong>−11.0 兆美元</strong>。</li>
                <li><strong>主要累積順差國：</strong>
                  <ul>
                    <li>日本（+3.9 兆）。</li>
                    <li>中國（+3.3 兆）。</li>
                    <li>德國（+3.3 兆）。</li>
                    <li>石油與天然氣出口國（OPEC、俄羅斯、挪威）。</li>
                  </ul>
                </li>
                <li><strong>台灣</strong>也名列全球前十大累積順差國。</li>
              </ul>
            </li>
            <li>這張圖不是看「某一年」，而是看<strong>過去幾十年的累積結果</strong>。
              <ul>
                <li>它更像在回答：過去數十年來，誰一直在借錢？誰一直在存錢？</li>
              </ul>
            </li>
            <li><strong>白話來說：</strong>
              <ul>
                <li>如果把每年的收支加總起來，美國就像一個連續刷了幾十年信用卡、累積了 11 兆美元卡債的人。</li>
                <li>而日本、中國、德國就像一直在存錢的鄰居，手上握著大量別人的欠條。</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <details class="toggle-section">
        <summary>一個關鍵的全球會計恆等式</summary>
        <div class="toggle-content">
          <ul>
            <li>$CA_{US} + CA_{ROW} = 0$
              <ul>
                <li>其中 $ROW$ 代表世界其他國家（Rest of the World）。</li>
              </ul>
            </li>
            <li>這個恆等式的意思是：
              <ul>
                <li><strong>全球所有國家的經常帳加總必須為零。</strong></li>
                <li>因為對整個世界來說，沒有「外星人」可以交易。</li>
                <li>某國的赤字，必然是別國的順差。</li>
              </ul>
            </li>
            <li><strong>白話來說：</strong>
              <ul>
                <li>社區裡有人欠錢，就一定有人被欠錢。</li>
                <li>全世界加總起來，借出去的錢和借進來的錢一定相等。</li>
                <li>所以當你看到美國長期赤字，就一定要問：誰在對面長期順差？</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

    </div>
  </details>

  <details class="toggle-section">
    <summary>國際收支的帳務結構</summary>
    <div class="toggle-content">

      <details class="toggle-section">
        <summary>國際收支帳（Balance of Payments）是什麼？</summary>
        <div class="toggle-content">
          <ul>
            <li>在美國，國際交易由經濟分析局（Bureau of Economic Analysis, BEA） 記錄在國際交易帳（International Transactions Accounts, ITA），也就是通常說的國際收支帳（Balance of Payments）。</li>
            <li>它由三個部分組成：
              <ul>
                <li>經常帳（Current Account）</li>
                <li>金融帳（Financial Account）</li>
                <li>資本帳（Capital Account）</li>
              </ul>
            </li>
            <li><strong>白話來說：</strong>
              <ul>
                <li>國際���支帳就像一本「跟外國人做生意的總帳簿」。
                  <ul>
                    <li>經常帳記的是「賣東西、提供服務、收利息、收匯款」這些日常活動。</li>
                    <li>金融帳記的是「買外國股票、外國人來買我們的公債」這些投資活動。</li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <details class="toggle-section">
        <summary>經常帳（Current Account）：</summary>
        <div class="toggle-content">
          <ul>
            <li>經常帳的基本公式：
              $$
              CA = \\underbrace{(\\text{商品出口} - \\text{商品進口}) + (\\text{服務出口} - \\text{服務進口})}_{\\text{貿易餘額（Trade Balance, TB）}} \\\\ +\\; \\underbrace{\\text{淨投資所得（NII）} + \\text{淨雇員報酬}}_{\\text{所得餘額（Income Balance）}}\\\\ +
\\underbrace{\\text{個人匯款} + \\text{政府移轉}}_{\\text{淨經常移轉（Net Unilateral Transfers）}}
              $$
            </li>
            <li>簡化記法：
              $$
              CA = TB + \\text{Income Balance} + \\text{Net Unilateral Transfers}
              $$
            </li>
            <li><strong>白話來說：</strong>
              <ul>
                <li>經常帳就像你的「年度總收支」。</li>
                <li>你賺了多少（出口、海外投資收益、別人匯給你的錢）減去你花了多少（進口、付給外國的利息、你匯給別人的錢），就是經常帳。</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <details class="toggle-section">
        <summary>��常帳的經濟意義</summary>
        <div class="toggle-content">
          <ul>
            <li>經常帳是一個國家<strong>淨借貸（net borrowing / net lending）的指標</strong>：
              <ul>
                <li>$CA > 0$<strong>：順差</strong>
                  <ul>
                    <li>本國所得超過支出 $\\rightarrow$ 對外淨提供資金 $\\rightarrow$ 傾向累積海外淨資產</li>
                  </ul>
                </li>
                <li>$CA < 0$<strong>：赤字</strong>
                  <ul>
                    <li>本國支出超過所得 $\\rightarrow$ 需要外部融資 $\\rightarrow$ 傾向累積對外淨負債</li>
                  </ul>
                </li>
              </ul>
            </li>
            <li><strong>白話來說：</strong>
              <ul>
                <li>經常帳就是在告訴你，這個國家今年整體上是「存錢」還是「借錢」。</li>
                <li>如果是赤字，就代表花得比賺得多，差額只能靠跟外國借。</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <details class="toggle-section">
        <summary>貿易餘額（Trade Balance）</summary>
        <div class="toggle-content">
          <details>
            <summary>定義與拆解：</summary>
            <div>
              $$
              TB = \\underbrace{(\\text{商品出口} - \\text{商品進口})}_{\\text{商品貿易餘額（Goods Balance）}} + \\underbrace{(\\text{服務出口} - \\text{服務進口})}_{\\text{服務貿易餘額（Services Balance）}}
              $$
              <ul>
                <li>$TB > 0$<strong>：</strong>
                  <ul>
                    <li><strong>貿易順差（Trade Surplus��。</strong></li>
                    <li>出口金額大於進口金額。</li>
                  </ul>
                </li>
                <li>$TB < 0$<strong>：</strong>
                  <ul>
                    <li><strong>貿易赤字（Trade Deficit）。</strong></li>
                    <li>進口金額大於出口金額。</li>
                  </ul>
                </li>
                <li>國際貿易商品的例子：
                  <ul>
                    <li>紡織品、石油、汽車、小麥、半導體晶片。</li>
                  </ul>
                </li>
                <li>國際貿易服務的例子：
                  <ul>
                    <li>高等教育（外國學生來念書）、醫療服務、企業顧問、觀光旅遊</li>
                  </ul>
                </li>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>貿易餘額就是「賣貨賺的錢減去買貨花的錢」。</li>
                    <li>如果你出口很多晶片但進口更多石油和消費品，而且進口超過出口，那就是貿易赤字。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>對大多數國家來說，貿易餘額���經常帳中最大的組成項目。</summary>
            <div>
              <ul>
                <li>這一點非常重要。
                  <ul>
                    <li>雖然經常帳有三個組成部分，但對包含美國在內的多數國家來說，TB 的規模遠大於其他兩項，因此 <strong>TB 的變動方向通常主導了 CA 的變動方向</strong>。</li>
                  </ul>
                </li>
              </ul>
              <details>
                <summary>���國的貿易餘額：2020 年實例</summary>
                <div>
                  $$
                  \\begin{array}{|c|c|}\\hline\\textbf{項目} & \\textbf{金額（十億美元）} \\\\\\hline\\text{商品與服務出口} & 2,100 \\\\\\hline\\text{商品與服務進口} & 2,800 \\\\\\hline\\text{貿易餘額（TB）} & -700 \\\\\\hline\\end{array}
                  $$
                  <ul>
                    <li>2020 年美國 GDP 為 20.9 兆美元，因此：
                      $$
                      \\frac{TB}{GDP} = \\frac{-0.7}{20.9} \\approx -0.03 = -3\\%
                      $$
                    </li>
                  </ul>
                </div>
              </details>
            </div>
          </details>
          <details>
            <summary>注意！！</summary>
            <div>
              <ul>
                <li>觀察國際失衡時，我們通常用 $\\frac{TB}{GDP}$、$\\frac{CA}{GDP}$、$\\frac{NIIP}{GDP}$ 這類比率，不是只看絕對金額<strong>。</strong>
                  <ul>
                    <li>這是因為不同國家經濟規模不同，只有標準化後才能跨國、跨年比較。</li>
                  </ul>
                </li>
              </ul>
              <details>
                <summary>Recall：</summary>
                <div>
                  <details>
                    <summary>國內生產毛額（Gross Domestic Product, GDP）</summary>
                    <div>
                      <ul>
                        <li>國際經濟學通常從開放體系的國民所得恆等式（National Income Identity）出發：
                          $$
                          Y = C + I + G + TB
                          $$
                          <ul>
                            <li>$C$：民間消費（Consumption）</li>
                            <li>$I$：國內投資（Investment）</li>
                            <li>$G$：政府支出（Government Purchases）</li>
                            <li>$\\text{TB}$：貿易餘額（在此恆等式中等同於淨出口 $\\text{NX}$）</li>
                          </ul>
                        </li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>貿易餘額（Trade Balance, TB）</summary>
                    <div>
                      <ul>
                        <li>從 GDP 中獨立出來看，單純衡量商品與服務的進出口差額：
                          $$
                          TB = EX - IM
                          $$
                          <ul>
                            <li>$\\text{EX}$：商品與服務出口（Exports）</li>
                            <li>$\\text{IM}$：商品與服務進口 (Imports)</li>
                          </ul>
                        </li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>經常帳（Current Account, CA）</summary>
                    <div>
                      <ul>
                        <li>經常帳是比貿易餘額更廣泛的「流量」概念，除了商品與服務，還加入了跨國的所得與移轉：
                          $$
                          CA = TB + NFI + NUT
                          $$
                          <ul>
                            <li>$\\text{NFI}$：國外淨要素所得（Net Factor Income from abroad）。
                              <ul><li>例如：海外投資孳息、跨國勞工薪資。</li></ul>
                            </li>
                            <li>$\\text{NUT}$：淨單向移轉（Net Unilateral Transfers）
                              <ul><li>例如：國際金援、僑匯。</li></ul>
                            </li>
                          </ul>
                        </li>
                      </ul>
                      <details>
                        <summary>總體恆等式視角：</summary>
                        <div>
                          <ul>
                            <li>在教學上，經常帳也常被轉換成儲蓄與投資的關係。</li>
                            <li>若將國民總儲蓄設為 $S$，則公式為：
                              <ul>
                                <li>$\\text{CA} = S - I$</li>
                                <li>代表當一國的儲蓄大於國內投資時，就會有經常帳盈餘，並將多餘資金輸出國外。</li>
                              </ul>
                            </li>
                          </ul>
                        </div>
                      </details>
                    </div>
                  </details>
                  <details>
                    <summary>國際投資淨部位（Net International Investment Position, NIIP）</summary>
                    <div>
                      <ul>
                        <li>前三個指標都是一段期間內的「流量 （Flow）」，而 NIIP 是累積下來的「存量（Stock）」，代表一國在特定時間點對外資產與負債的淨值。</li>
                        <li>靜態定義（資產負債表視角）：
                          $$
                          NIIP = A - L
                          $$
                        </li>
                        <li>動態定義（與經常帳的連動關係）：
                          $$
                          NIIP_t = NIIP_{t-1} + CA_t + VC_t
                          $$
                          <ul>
                            <li>$\\text{NIIP}_{t-1}$：前一期的國際投資淨部位。</li>
                            <li>$\\text{CA}_t$：當期的經常���餘額。
                              <ul><li>代表財富的實質跨國流動累積。</li></ul>
                            </li>
                            <li>$\\text{VC}_t$：評價變動（Valuation Changes）。
                              <ul><li>包含匯率波動與資產價格漲跌所造成的價值重估。</li></ul>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </div>
                  </details>
                </div>
              </details>
              <ul>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>美國 2020 年的貿易赤字是 7000 億美元，聽起來很大。</li>
                    <li>但把它放在 20.9 兆的 GDP 裡看，大約只佔 3%。不過不能小看這 3%<br>— 連續好幾十年每年 3%，就足以把美國從債權國變成全球最大債務國。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>美國貿易餘額的長期趨勢（1960 ~ 2020）</summary>
            <div>
              <ul>
                <li>美國的���易餘額經歷了以下幾個階段：
                  <ul>
                    <li>1960 年代：小額順差</li>
                    <li>1970~80 年代：逐漸轉為赤字</li>
                    <li>2000 年代：赤字急速擴大</li>
                    <li>2008 年後：金融危機暫時收斂，但赤字持續</li>
                  </ul>
                </li>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>美國不是一直都是赤字的。</li>
                    <li>1960 年代它還有小額順差。</li>
                    <li>但後來幾十年持續「買得比賣得多」，赤字越來越大。</li>
                    <li>金融危機暫時打斷了惡化趨勢，但赤字依然存在。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
        </div>
      </details>

      <details class="toggle-section">
        <summary>所得餘額（Income Balance）</summary>
        <div class="toggle-content">
          <details>
            <summary>定義與拆解：</summary>
            <div>
              $$
              \\scriptsize\\text{Income Balance} = \\underbrace{\\text{NII（淨投資所得）}}_{\\text{股利 + 利息 + 利潤}} + \\underbrace{\\text{Net International Payments to Employees}}_{\\substack{\\text{跨國短期} \\\\ \\text{勞務報酬淨額}}}
              $$
              <ul>
                <li><strong>NII（Net Investment Income）：</strong>
                  <ul>
                    <li>本國居民從海外資產獲得的股利、利息、利潤，減去外國居民從本國資產獲得的股利、利息、利潤。</li>
                  </ul>
                </li>
                <li><strong>淨雇員報酬：</strong> 本國居民臨時赴海外工作的薪資，減去外國人臨時在本國工作的薪資（通常很小）。</li>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>所得餘額就是「你的海外投資幫你賺了多少錢」減去「外國人在你這裡的投資幫他們賺了多少錢」。</li>
                    <li>如果你在海外有很多股票和工廠，它們每年配息、分紅給你，這就是正向的投資所得。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>美國的所得餘額特徵：</summary>
            <div>
              <ul>
                <li>在 2020 年：
                  <ul>
                    <li>淨投資所得（NII）= <strong>+190.9 bn USD</strong>
                      <ul><li>正的！</li></ul>
                    </li>
                    <li>淨雇員報酬 = <strong>−9.3 bn USD</strong>
                      <ul><li>���且負！</li></ul>
                    </li>
                    <li>這個正的 NII 非常值得注意：
                      <ul>
                        <li>美國雖然是全世界最大的外部債務國，但海外投資所得竟然是正的。</li>
                        <li>這就是後面會詳細討論的 <strong>NIIP-NII 悖論</strong>的核心。</li>
                      </ul>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
        </div>
      </details>

      <details class="toggle-section">
        <summary>淨經常移轉（Net Unilateral Transfers）</summary>
        <div class="toggle-content">
          <details>
            <summary>定義與拆解：</summary>
            <div>
              $$
              \\begin{aligned}
&\\text{Net Unilateral Transfers} \\\\
&\\quad = \\text{Personal Remittances} + \\text{Government Transfers}
\\end{aligned}
              $$
              <ul>
                <li>移轉的特徵是沒有對價（no quid pro quo）。
                  <ul>
                    <li>不是買東西、不是投資、不是提供勞務，而是單方向的「送錢」。</li>
                  </ul>
                </li>
              </ul>
              <details>
                <summary>常見例子：</summary>
                <div>
                  <ul>
                    <li><strong>個人匯款（Personal Remittances）：</strong>
                      <ul>
                        <li>移工匯錢回母國。</li>
                        <li>海外親屬匯款。</li>
                      </ul>
                    </li>
                    <li><strong>政府移轉（Government Transfers）：</strong>
                      <ul>
                        <li>政府對外援助。</li>
                        <li>災後援助。</li>
                        <li>軍事援助。</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
              <ul>
                <li>美國多數年份這一項為負，因為美國送出的錢（移民匯款回母國、政府援外）比收到的多。</li>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>這就是「送禮」帳。</li>
                    <li>你匯錢給在外國的親人、政府捐款給受災國，都算在這裡。</li>
                    <li>美國因為有大量移民把薪水匯回母國，所以這一項通常是負的。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>為什麼移轉很重要？</summary>
            <div>
              <ul>
                <li>雖然對美國來說移轉規模不大，但對某些國家卻是經常帳的命脈。</li>
                <li>例如：<strong>尼加拉瓜（Nicaragua）</strong>
                  <ul>
                    <li>2019 年經常移轉高達 GDP 的 14%，幾乎全是海外僑匯。</li>
                    <li>雖然它的貿易餘額是負的（入不敷出），但靠著大量僑匯流入，經常帳反而是正的。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>美國 2020 年經常帳完整分解</summary>
            <div>
              <details>
                <summary>���讀邏輯：</summary>
                <div>
                  <ul>
                    <li>美國有大額 CA 赤字，主因是 TB 赤字。</li>
                    <li>商品逆差很大：
                      <ul><li>美國大量進口手機、電腦、汽車零件等製造品。</li></ul>
                    </li>
                    <li>服務順差不小：
                      <ul><li>美國出口高等教育、研發、醫療、專業顧問等人力資本密集型服務。</li></ul>
                    </li>
                    <li>投資所得為正：
                      <ul><li>這為後面的悖論鋪路。</li></ul>
                    </li>
                    <li>經常移轉為負：
                      <ul><li>主要是移民匯款流出。</li></ul>
                    </li>
                  </ul>
                </div>
              </details>
              <ul>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>美國 2020 年的「國際年度總帳」是虧的，虧了 6472 億美元。</li>
                    <li>主要原因是買太多外國貨（商品逆差 9156 億），雖然靠賣服務和海外投資賺回一些，但不夠填補這個洞。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
        </div>
      </details>

      <details class="toggle-section">
        <summary>TB 與 CA 的關係���是否總是同步？</summary>
        <div class="toggle-content">
          <details>
            <summary>美國：TB 與 CA 亦步亦趨</summary>
            <div>
              <ul>
                <li>從美國 1960 ~ 2020 的數據來看，$\\frac{TB}{GDP}$ 與 $\\frac{CA}{GDP}$ 的走勢高度接近，原因是：
                  <ul>
                    <li>TB 的量體最大，主導 CA 方向。</li>
                    <li>NII 為正、Transfers 為負，兩者部分互相抵銷，讓 CA 更接近 TB。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>跨國比較：82 國散佈圖</summary>
            <div>
              <ul>
                <li>以 2019 年 82 國資料畫出 $\\frac{TB}{GDP}$（橫軸）與 $\\frac{CA}{GDP}$（縱軸）的散佈圖，<strong>多數點落在 45 度線附近</strong>。
                  <ul>
                    <li>這表示大多數國家的經常帳主要也由貿易餘額決定。</li>
                    <li>但有些國家是例外——<strong>TB 和 CA 的正負號甚至可以相反。</strong></li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>2019 年，% of GDP 六國比較案例：</summary>
            <div>
              <p>$\\begin{array}{|c|c|c|c|c|c|}\\hline\\textbf{國家} & \\textbf{CA} & \\textbf{TB} & \\textbf{Income Balance} & \\textbf{Net Transfers} & \\textbf{特徵} \\\\\\hline\\text{阿���廷} & -0.9 & +2.9 & -4.0 & +0.2 & \\text{TB 正但 CA 負（利息太重）} \\\\\\hline\\text{加拿大} & -2.1 & -1.6 & -0.3 & -0.1 & \\text{兩者皆負} \\\\\\hline\\text{中國} & +0.7 & +0.9 & -0.3 & +0.1 & \\text{TB > CA（投資報酬低）} \\\\\\hline\\text{德國} & +7.5 & +5.7 & +3.2 & -1.4 & \\text{CA > TB（投資也大賺）} \\\\\\hline\\text{尼加拉瓜} & +6.0 & -4.3 & -3.7 & +14.0 & \\text{TB 負但 CA 正（靠僑匯）} \\\\\\hline\\text{美國} & -2.2 & -2.7 & +1.1 & -0.7 & \\text{TB 主導 CA} \\\\\\hline\\end{array}$</p>
              <details>
                <summary>一些解讀：</summary>
                <div>
                  <ul>
                    <li><strong>阿根廷：</strong>
                      <ul>
                        <li>貿易有賺錢，TB > 0。</li>
                        <li>但欠了外國太多債，光付利息就把賺的錢吃掉了<br>（Income Balance = −4.0%），所以 CA 反而為負。</li>
                        <li><strong>白話來說：</strong>
                          <ul><li>阿根廷就像一個上班有收入的人，但因為之前欠了太多高利貸，每月薪水都拿去還利息，整體還是入不敷出。</li></ul>
                        </li>
                      </ul>
                    </li>
                    <li><strong>尼加拉瓜：</strong>
                      <ul>
                        <li>貿易入不敷出，TB < 0。</li>
                        <li>但海外移民每年匯回大量的錢<br>（Transfers = +14% GDP），硬是把經常帳撐到正的。</li>
                        <li><strong>白話來說：</strong>
                          <ul><li>尼加拉瓜就像一個店沒有開好的人，但他有很多在國外打工的家人每個月匯錢回來養他，所以整體帳面還是正的。</li></ul>
                        </li>
                      </ul>
                    </li>
                    <li><strong>中國：</strong>
                      <ul>
                        <li>貿易順差，TB > 0。</li>
                        <li>但投資報酬偏低<br>（Income Balance < 0），所以 CA 雖然正，但比 TB 小。</li>
                        <li><strong>白話來說：</strong>
                          <ul><li>中國像一個會賺錢的商人，但把存款都放在低利率的銀行定存，所以「靠錢生錢」的本事不太行。</li></ul>
                        </li>
                      </ul>
                    </li>
                    <li><strong>德國：</strong>
                      <ul>
                        <li>不僅貿易順差大，投資所得也很強（Income Balance = +3.2%）。</li>
                        <li>這是典型的成熟債權國樣貌 — 賣貨賺錢，錢又會生錢。</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
            </div>
          </details>
          <details>
            <summary>中美貿易失衡</summary>
            <div>
              <ul>
                <li>美國商品貿易逆差中，相當大的一塊來自對中國的貿易。</li>
              </ul>
              <details>
                <summary>關鍵時間節點</summary>
                <div>
                  <ul>
                    <li><strong>白話來說：</strong>
                      <ul>
                        <li>中國 2001 年加入 WTO 後，大量廉價商品進入美國市場，美國對中國的貿易逆差快速擴大。</li>
                        <li>到了 2018 年，美國開始加關稅反制，加上疫情影響，這個占比有所回落。</li>
                        <li>但這不代表失衡消失了，可能只是貿易路線轉移到了東南亞等第三地。</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
            </div>
          </details>
        </div>
      </details>

      <details class="toggle-section">
        <summary>淨國際投資部位（NIIP）</summary>
        <div class="toggle-content">
          <details>
            <summary>定義與拆解：</summary>
            <div>
              $$
              NIIP = A - L
              $$
              <ul>
                <li>$A$（Assets）：
                  <ul>
                    <li>本國居民持有的海外資產：
                      <ul><li>海外股票、債券、海外工廠、海外銀行存款等等。</li></ul>
                    </li>
                  </ul>
                </li>
                <li>$L$（Liabilities）：
                  <ul>
                    <li>外國居民持有的本國資產：
                      <ul><li>外國人持有的本國股票、公債、在本國的工廠等。</li></ul>
                    </li>
                  </ul>
                </li>
                <li>
                  <p>$\\begin{array}{|c|c|}
\\hline
\\textbf{狀態} & \\textbf{意義} \\\\ \\hline
\\begin{array}{c} NIIP > 0 \\\\ (A > L) \\end{array} & \\text{淨債權國——你擁有的外國資產比外國人擁有的你的資產多}\\quad \\\\ \\hline
\\begin{array}{c} NIIP < 0 \\\\ (A < L) \\end{array} & \\text{淨債務國——外國人擁有的你的資產比你擁有的外國資產多}\\quad \\\\ \\hline
\\end{array}$</p>
                </li>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>NIIP 就是你的「國際資產負債表的底線」。</li>
                    <li>如果���在海外有價值 100 萬的投資，但外國人在你國內有 150 萬的投資，那你的 NIIP 就是 −50 萬，你是淨債務國。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>經常帳赤字如何影響 NIIP</summary>
            <div>
              <ul>
                <li>如果一國本期 CA 赤字，表示花得比賺得多。缺口必須靠：
                  <ul>
                    <li>賣掉原本持有的海外資產。
                      <ul><li>A 減少。</li></ul>
                    </li>
                    <li>發行更多負債給外國人。
                      <ul><li>L 增加。</li></ul>
                    </li>
                    <li>兩者並行。</li>
                  </ul>
                </li>
                <li>結果就是 $NIIP = A - L$ 下降。</li>
                <li>反之，CA 順差會讓 NIIP 上升。</li>
              </ul>
            </div>
          </details>
        </div>
      </details>

      <details class="toggle-section">
        <summary>流量（Flow）與存量（Stock）</summary>
        <div class="toggle-content">
          <ul>
            <li>CA 是流量，NIIP 是存量
              <ul>
                <li>這是此章節最重要的觀念之一。</li>
                <li>
                  <p>$\\begin{array}{|c|c|c|}\\hline\\textbf{概念} & \\textbf{類型} & \\textbf{比喻} \\\\ \\hline\\text{經常帳 (CA)} & \\text{流量 (Flow)} & \\text{���龍頭的水流速度} \\\\ \\hline\\text{淨國際投資部位 (NIIP)} & \\text{存量 (Stock)} & \\text{水槽���的水位} \\\\ \\hline\\end{array}$</p>
                </li>
                <li>以水槽進行比喻，想像一個水槽：
                  <ul>
                    <li><strong>NIIP</strong> = 水槽裡目前有多少水。</li>
                    <li><strong>CA</strong> = 水流進出的速度。</li>
                  </ul>
                  $$
                  \\footnotesize \\text{如果流入 > 流出：} \\quad CA > 0 \\quad \\Rightarrow \\quad \\text{水位上升} \\quad \\Rightarrow \\quad NIIP \\text{ 改善}
                  $$
                  $$
                  \\footnotesize\\text{如果流出 > 流入：} \\quad CA < 0 \\quad \\Rightarrow \\quad \\text{水位下降} \\quad \\Rightarrow \\quad NIIP \\text{ 惡化}
                  $$
                </li>
              </ul>
            </li>
            <li><strong>白話來說：</strong>
              <ul>
                <li>CA 是「你今年存了多少錢」或「今年借了多少��」（流量）。</li>
                <li>NIIP 是「你到目前為止，手上的淨資產是多少」（存量）。</li>
                <li>每年存一點，總資產就慢慢增加。</li>
                <li>每年借一點，總負債就慢慢堆高。</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <details class="toggle-section">
        <summary>美國：從債權國到債務國</summary>
        <div class="toggle-content">
          <ul>
            <li><strong>白話來說：</strong>
              <ul>
                <li>美國就像一個年輕時有積蓄的人，但從 1980 年代開始每年都超支。</li>
                <li>到了 2020 年，累積的「外債」已經高達年收入的 67%。</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <details class="toggle-section">
        <summary>評價變動（Valuation Changes）</summary>
        <div class="toggle-content">
          <details>
            <summary>為什麼 NIIP 不只受 CA 影響？</summary>
            <div>
              <ul>
                <li>NIIP 是存量，它的市場價值會隨金融市場波動而改變。</li>
                <li>即使本期 CA 為零，如果你持有的海外股票漲價了、或者匯率變動了，NIIP 也會改變。</li>
                <li>完整的 NIIP 變動公式：
                  $$
                  \\Delta NIIP = CA + \\text{Valuation Changes}
                  $$
                </li>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>你的淨資產不只看你今年存了多少錢（CA），還要看你之前買的股票漲了還是跌了（評價變動）。</li>
                    <li>就算你今年花得比賺得多（CA < 0），如果手上的股票大漲，淨資產可能反而增加。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>教科書範例：用數字理解評價變動</summary>
            <div>
              <details>
                <summary>初始狀態</summary>
                <div>
                  <ul>
                    <li>假設某國的國際資產負債如下：
                      <ul>
                        <li><strong>海外資產（A）：</strong>
                          <ul>
                            <li>持有 25 股義大利 Fiat 股票，每股 2 歐元，匯率 2 美元/歐元</li>
                            <li>$$A = 25 \\times 2 \\times 2 = 100 \\text{ 美元}$$</li>
                          </ul>
                        </li>
                        <li><strong>海外負債（L）：</strong>
                          <ul>
                            <li>外國人持有 80 單位美國債券，每單位 1 美元</li>
                            <li>$$L = 80 \\times 1 = 80 \\text{ 美元}$$</li>
                          </ul>
                        </li>
                        <li><strong>NIIP：</strong>
                          $$
                          \\footnotesize NIIP = A - L = 100 - 80 = +20 \\text{ 美元（淨債權國）}
                          $$
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
              <details>
                <summary>情境一：歐元貶值</summary>
                <div>
                  <ul>
                    <li>假設歐元從 2 美元/歐元貶值��� 1 美元/歐元（股價不變）：
                      $$A = 25 \\times 2 \\times 1 = 50 \\text{ 美元}$$
                      $$L = 80 \\text{ 美元（美元計價，不變）}$$
                      $$NIIP = 50 - 80 = -30 \\text{ 美元（變成淨債務國！）}$$
                    </li>
                    <li>注意！！
                      <ul>
                        <li>沒有任何新的交易發生！</li>
                        <li>純粹因為匯率變動，這個國家就從債權國變成了債務國。</li>
                      </ul>
                    </li>
                    <li>白話來說：
                      <ul>
                        <li>你在國外的投資是用歐元計價的。</li>
                        <li>歐元一貶值，你的投資換成台幣就縮水了，但你欠外國的債是用美元算的、沒變。</li>
                        <li>結果你的淨資產��瞬間變負了。</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
              <details>
                <summary>情境二：外國股價上漲</summary>
                <div>
                  <ul>
                    <li>假設匯率維持在 1 美元/歐元，但 Fiat 股價從 2 歐元漲到 7 歐元：
                      $$A = 25 \\times 7 \\times 1 = 175 \\text{ 美元}$$
                      $$L = 80 \\text{ 美元}$$
                      $$NIIP = 175 - 80 = +95 \\text{ 美元（大幅改善！）}$$
                    </li>
                    <li>注意！！
                      <ul>
                        <li>同樣沒有任何新交易。</li>
                        <li>只因為外國股市上漲，NIIP 就從 −30 跳到 +95。</li>
                      </ul>
                    </li>
                    <li>白話來說：
                      <ul>
                        <li>如果你買的外國股票大漲，你的淨資產就會暴增。</li>
                        <li>這跟你今年賺多少錢（CA）完全無關，純粹是「已經持有的東西」漲價了。</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
            </div>
          </details>
          <details>
            <summary>美國的評價變動：量級有多大？</summary>
            <div>
              <ul>
                <li>美國的評價變動在金融全球化之後變得非常劇烈：</li>
              </ul>
              <p>$\\small\\begin{array}{|c|c|c|}\\hline\\textbf{時期} & \\textbf{典型評價變動} & \\textbf{特徵} \\\\ \\hline\\text{2003 年以前} & \\text{約 } \\pm 3\\% \\text{ of GDP} & \\text{相對溫和} \\\\ \\hline\\text{2000--2010} & \\text{多為正值 (valuation gains)} & \\text{美元貶值 + 外國股市表現佳} \\\\ \\hline\\text{2008 年} & -15\\% \\text{ of GDP} & \\text{外國股市暴跌} \\\\ \\hline\\text{2010--2020} & \\text{多為負值 (valuation losses)} & \\text{美股表現優於外國股市} \\\\ \\hline\\end{array}$</p>
            </div>
          </details>
          <details>
            <summary>為什麼評價變動會越來越大？</summary>
            <div>
              <details>
                <summary>原因在於國際資產與負債的總額（gross positions）大幅膨脹。</summary>
                <div>
                  <ul>
                    <li>用一個簡單例子說明：
                      <ul>
                        <li>兩國 NIIP 都是 0，但如果 $A$ 增加 10%：
                          <ul>
                            <li>國家 X 的 NIIP 變成 +0.1 $\\rightarrow$ $\\frac{NIIP}{GDP} = 0.1\\%$<strong>。</strong></li>
                            <li>國家 Y 的 NIIP 變成 +100 $\\rightarrow$ $\\frac{NIIP}{GDP} = 100\\%$<strong>。</strong></li>
                          </ul>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
              <ul>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>即使你的淨資產是零，如果你同時借了 1000 萬又投了 1000 萬，那股市一小波動就會讓你的淨值大幅搖擺。</li>
                    <li>金融全球化讓各國的國際資產負債總額都暴增，所以評價變動的「威力」越來越大。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>GFC 前後的評價變動</summary>
            <div>
              <details>
                <summary>2002 ~ 2007：美國「幸運期」</summary>
                <div>
                  <details>
                    <summary>評價變動：</summary>
                    <div>
                      <ul>
                        <li>美國累積 CA 赤字：<strong>3.9 兆美元</strong>（32% GDP）</li>
                        <li>理論上 NIIP 應該惡化 3.9 兆</li>
                        <li>但實際上 NIIP 反而<strong>改善了 0.08 兆</strong>！</li>
                        <li>意味著 valuation changes = +3.98 兆</li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>Why？</summary>
                    <div>
                      <ul>
                        <li><strong>美元貶值 20%：</strong>
                          <ul><li>美國持有的外幣資產換回美元時價值上升。</li></ul>
                        </li>
                        <li><strong>外國股市大漲：</strong>
                          <ul><li>2002 ~ 2007 外國股市累計報酬 190%，美國只有 90%。</li></ul>
                        </li>
                      </ul>
                    </div>
                  </details>
                  <ul>
                    <li><strong>白話來說：</strong>
                      <ul>
                        <li>美國這段期間等於是靠「運氣」。
                          <ul>
                            <li>美元剛好貶值、外國股市剛好大漲。</li>
                            <li>$\\longrightarrow$ 把經常帳赤字造成的損失全部抵銷掉了。</li>
                          </ul>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
              <details>
                <summary>2008 ~ 2010：好運結束</summary>
                <div>
                  <details>
                    <summary>評價變動：</summary>
                    <div>
                      <ul>
                        <li>2008 年 valuation changes = −15% GDP（外國股市暴跌）</li>
                        <li>2010 年後美股長期優於外國股市 $\\rightarrow$ 美國持有的外國股票漲得不夠，但外國人持有的美國股票漲很多 $\\rightarrow$ valuation losses</li>
                        <li>累計 valuation losses 約 −7.2 兆</li>
                      </ul>
                    </div>
                  </details>
                  <ul>
                    <li><strong>白話來說：</strong>
                      <ul>
                        <li>當美股表現好，對美國 NIIP 反而是壞事。</li>
                        <li>因為外國人持有大量美國股票，<br>美股上漲 = 美國的負債市值上升 = NIIP 惡化。</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
              <details>
                <summary>2010 ~ 2020：美股優於外國股市，評價損失持續</summary>
                <div>
                  <ul>
                    <li>2010 年以後，尤其 COVID-19 疫情期間，美國股市持續優於外國股市。
                      <ul>
                        <li>結果：
                          <ul>
                            <li>外國人持有的美國股權（即美國的負債）升值更快，美國人持有的海外股權（即美國的資產）漲得慢。</li>
                            <li>2010 ~ 2020 累計 valuation losses 約 −7.2 兆美元。</li>
                            <li>COVID-19 期間，美股繼續大幅跑贏全球市場，單獨造成 11.4% of GDP 的評價損失。</li>
                          </ul>
                        </li>
                        <li><strong>白話來說：</strong>
                          <ul>
                            <li>美國自家股市越漲越高，聽起來是好事。</li>
                            <li>但從國際資產負債表的角度看，你的「負債」是外國人持有的美國股票，它們也跟著漲。</li>
                            <li>而且漲得比你在海外的投資還快。結果你的淨資產反而更差了。</li>
                          </ul>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
            </div>
          </details>
          <details>
            <summary>假想 NIIP vs 實際 NIIP</summary>
            <div>
              <ul>
                <li>老師在課堂上建構了一個「假想 NIIP」，只用 CA 累積、不考慮評價變動：
                  $$
                  \\footnotesize\\text{Hypothetical } NIIP_t = NIIP_{1976} + CA_{1977} + CA_{1978} + \\cdots + CA_t
                  $$
                </li>
              </ul>
              <details>
                <summary>把假想 NIIP 與實際 NIIP 疊在一張圖上比較，兩條線的差距就是歷年評價變動的累積效果。</summary>
                <div>
                  <details>
                    <summary>第一階段：2002 年以前 — 兩條線幾乎重疊</summary>
                    <div>
                      <ul>
                        <li>在 2002 年之前，實際 NIIP 與假想 NIIP 沒有顯著差異。</li>
                        <li>這代表早期的評價變動規模很小，NIIP 的變動幾乎完全由 CA 累積決定。</li>
                        <li><strong>白話來說：</strong>
                          <ul><li>在金融全球化還沒那麼深的年代，你的「淨資產」基本上就是「每年存了多少減去花了多少」的加總，金融市場的漲跌不太影響結果。</li></ul>
                        </li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>第二階段：2002 ~ 2007 — 兩條線大幅分離</summary>
                    <div>
                      <ul>
                        <li>從 2002 年開始，假想 NIIP 因為持續累積 CA 赤字而快速下降。
                          <ul>
                            <li>但實際 NIIP 卻反而上升，兩條線之間出現巨大缺口。</li>
                            <li>這就是前面提到的 3.98 兆美元正向評價變動。</li>
                          </ul>
                        </li>
                        <li>如果沒有這波「幸運」的評價收益，美國 2007 年的 NIIP 應該是 <strong>−46% of GDP</strong>，遠比實際的惡化得多。</li>
                        <li><strong>白話來說：</strong>
                          <ul><li>如果純看美國每年的收支狀況，到 2007 年它的對外淨負債應該已經惡化到接近 GDP 的一半。</li>
                          <li>但因為美元貶值和外國股市暴漲，實際數字沒那麼糟 — 美國靠「天時地利」躲過了一劫。</li></ul>
                        </li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>第三階段：GFC 後 — 缺口逐步收窄</summary>
                    <div>
                      <ul>
                        <li>金融危機後，美股表現長期優於外國股市，帶來持續的評價損失。
                          <ul>
                            <li>假想 NIIP 與實際 NIIP 之間的差距不斷縮小。</li>
                            <li>到 2019 年，缺口已經縮至僅 4% of GDP，回到了 2002 年「瘋狂期」之前的水準。</li>
                          </ul>
                        </li>
                        <li><strong>白話來說：</strong>
                          <ul><li>之前靠運氣賺到的評價收益，危機後慢慢又吐回去了。</li></ul>
                        </li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>第四階段：2020 年 — 歷史性的交叉</summary>
                    <div>
                      <ul>
                        <li>COVID-19 期間，美國股市繼續大幅跑贏外國市場，造成 11.4% of GDP 的評價損失。
                          <ul><li>到了 2020 年，假想 NIIP 首次跌到了實際 NIIP 之下。</li></ul>
                        </li>
                        <li>這意味著什麼？
                          <ul>
                            <li>從 1976 到 2020 年，美國在評價變動上的累積淨效果是負的。</li>
                            <li>也就是說，四十多年來匯率和股價的漲漲跌跌加總起來，其實讓美國的對外淨資產「多虧了」而不是「多賺了」。</li>
                          </ul>
                        </li>
                        <li>這個結果挑戰了過去的主流看法。
                          <ul>
                            <li>以前很多人認為美國因為持有高報酬外國資產、負債成本低，所以長期能靠評價變動「白賺」。</li>
                            <li>但到了 2020 年，這個說法不再成立。</li>
                            <li>美國事實上已經承擔了「累積評價損失」。</li>
                          </ul>
                        </li>
                        <li><strong>白話來說：</strong>
                          <ul>
                            <li>以前大家覺得美國有一個「免費的提款機」。
                              <ul>
                                <li>靠匯率和股價波動自動減輕外債壓力。</li>
                                <li>但到了 2020 年，帳算下來，這台提款機不但沒給美國錢，反而還多扣了。</li>
                                <li>過去的好運已經被後來的壞運完全抵銷，甚至還倒虧。</li>
                              </ul>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </div>
                  </details>
                </div>
              </details>
            </div>
          </details>
        </div>
      </details>

      <details class="toggle-section">
        <summary>NIIP-NII 悖論：欠錢卻收利息？</summary>
        <div class="toggle-content">
          <details>
            <summary>悖論是什麼？</summary>
            <div>
              <ul>
                <li>如果你有信用卡卡債，你預期自己要付利息，而不是收利息。
                  <ul><li>但美國的情況卻違反直覺，這就是著名的 NIIP-NII Paradox。</li></ul>
                </li>
                <li>違反直覺：
                  $$
                  NIIP < 0 \\quad \\text{（淨債務國，欠外國很多錢）}
                  $$
                  $$
                  NII > 0 \\quad \\text{（淨投資所得為正，反而從外國收到利息）}
                  $$
                </li>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>美國就像一個欠銀行很多錢的人，但他不但不用付利息，銀行反而每個月還給他錢。</li>
                    <li>這怎麼可能？</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>解釋一：暗物質假說（Dark Matter Hypothesis）</summary>
            <div>
              <details>
                <summary>這個假說認為，<strong>美國的真實海外資產被官方統計低估了</strong>。</summary>
                <div>
                  <ul>
                    <li>原因是美國的海外直接投資包含大量<strong>無形資本（intangible capital）</strong>：
                      <ul>
                        <li>品牌價值。
                          <ul><li>例如，麥當勞的全球品牌。</li></ul>
                        </li>
                        <li>企業管理能力。</li>
                        <li>技術與研發 know-how。</li>
                        <li>商業模式。</li>
                      </ul>
                    </li>
                    <li>這些無形資產的「價值」沒有被正確記錄在國際收支帳上，但它們確實能產生收益，而這些收益則被正確地記錄在 NII 中。</li>
                  </ul>
                </div>
              </details>
              <details>
                <summary>如何計算暗物質有多大？</summary>
                <div>
                  <ul>
                    <li>設「真實 NIIP」為 $TNIIP$，假設投資報酬率 $r = 5\\%$：
                      $$
                      NII = r \\times TNIIP \\quad \\\\ \\Rightarrow  \\quad TNIIP = \\frac{NII}{r} = \\frac{0.1909}{0.05} = 3.8 \\text{ 兆美元}
                      $$
                    </li>
                    <li>也就是說，如果 NII 確實反映了真實資產的報酬，那美國的「真實」NIIP 應該是 +3.8 兆（淨債權國！），而不是官方的 −11.1 兆。
                      $$
                      \\text{Dark Matter} = TNIIP - NIIP \\\\= 3.8 - (-11.1) = 14.9 \\text{ 兆美元}
                      $$
                      <ul>
                        <li>14.9 兆美元的「隱形資產」沒被 BEA 和 IRS 發現，可信度存疑。</li>
                        <li>這個假說有啟發性，但單獨來看解釋力不夠。</li>
                      </ul>
                    </li>
                    <li><strong>白話來說：</strong>
                      <ul>
                        <li>暗物質假說說的是：
                          <ul>
                            <li>美國其實沒有看起來那麼窮，只是很多值錢的東西沒被記到帳上。</li>
                            <li>例如：品牌、技術、���理能力。</li>
                          </ul>
                        </li>
                        <li>但算出來需要 15 兆��元的「隱形資產」才說得通。
                          <ul><li>這數字大到不太合理。</li></ul>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
            </div>
          </details>
          <details>
            <summary>解釋二：報酬率差異假說（Return Differentials / Exorbitant Privilege）</summary>
            <div>
              <ul>
                <li>這個解釋更受主流重視。核心觀點是：
                  <ul>
                    <li>美國的<strong>海外資產</strong>以高風險高報酬資產為主。
                      <ul><li>例如：外國股票、海外直接投資。</li></ul>
                    </li>
                    <li>美國的<strong>對外負債</strong>以低風險低報酬資產為主。
                      <ul><li>例如：美國政府公債、T-bills。</li></ul>
                    </li>
                    <li>這種不對稱被稱為<strong>超凡特權（Exorbitant Privilege���</strong>。
                      <ul><li>或說是「囂張的美元」。</li></ul>
                    </li>
                  </ul>
                </li>
              </ul>
              <details>
                <summary>數學表示：</summary>
                <div>
                  $$
                  NII = r_A \\cdot A - r_L \\cdot L
                  $$
                  <ul>
                    <li>其中：
                      <ul>
                        <li>$r_A$ 是海外資產報酬率。</li>
                        <li>$r_L$ 是對外負債的成本率。</li>
                        <li>只要 $r_A > r_L$，即使 $A < L$（淨負債為負），$NII$ 仍可能為正。</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
              <details>
                <summary>計算驗證：</summary>
                <div>
                  <ul>
                    <li>2020 年數據：
                      <ul>
                        <li>$A = 32.2$ 兆。</li>
                        <li>$L = 46.3$ 兆。</li>
                        <li>$NII = 0.1909$ 兆。</li>
                        <li>$r_L = 0.37\\%$。</li>
                      </ul>
                      $$
                      r_A = \\frac{NII + r_L \\cdot L}{A} = \\frac{0.1909 + 0.0037 \\times 46.3}{32.2} \\approx 1.12\\%
                      $$
                      $$
                      r_A - r_L = 1.12\\% - 0.37\\% = 0.75\\%
                      $$
                    </li>
                    <li>只需要 0.75 個百分點 的利差就能解釋這個悖論，非常合理。</li>
                    <li>進一步修正：
                      <ul>
                        <li>若考慮美國負債中不只有債券、也有約一半是股權（這在 2010 年後更明顯），則 $r_L$ 應是債券與股權報酬的平均：
                          $$
                          r_L = \\frac{1}{2}(r_A + r_B) \\quad \\text{其中 } r_B = 0.37\\%
                          $$
                          $$
                          r_A \\approx 3.06\\%
                          $$
                        </li>
                        <li>代入求解：
                          $$
                          0.1909 = r_A \\times 32.2 - \\frac{r_A + 0.0037}{2} \\times 46.3
                          $$
                        </li>
                        <li>股權相對於政府債券的溢酬約 $3.06\\% - 0.37\\% = 2.69\\%$，這在金融學中是完全合理的股權風險溢酬水準。</li>
                      </ul>
                    </li>
                    <li><strong>白話來說：</strong>
                      <ul>
                        <li>美國雖然欠了很多錢，但它「借得便宜、投得貴」。</li>
                        <li>外國人願意把錢放在利率很低的美國公債（因為安全），而美國自己則拿錢去全世界做高報酬投資。</li>
                        <li>就像你借了利率 2% 的房貸，但拿去投資年報酬 8% 的基金。
                          <ul><li>雖然帳面上有負債，但投資收益大於利息支出。</li></ul>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </details>
            </div>
          </details>
        </div>
      </details>

      <details class="toggle-section">
        <summary>悖論的鏡像：中國的 Flipped Paradox</summary>
        <div class="toggle-content">
          <ul>
            <li>如果世界分成「美國」和「世界其他國家」，美國的悖論必然在其他地方有鏡像。</li>
            <li>正的 NIIP 但負的 NII。</li>
            <li>中國就是最典型的案例：</li>
            <li>中國的情況：
              <ul>
                <li>加入 WTO 前 NIIP 接近零。
                  <ul><li>之後因大量經常帳順差而快速上升</li></ul>
                </li>
                <li>但 NII 在 2001 年後多為負值，約在 −500 億美元左右波動。
                  <ul>
                    <li>原因：
                      <ul><li>中國把儲蓄大量配置在安全的低報酬資產（如美國國債），而其對外負債則多是高報酬的外國直接投資。</li></ul>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li><strong>白話來說：</strong>
              <ul>
                <li>中國就像一個存了很多錢的人，但他只敢放定存（利率很低）。</li>
                <li>同時外國投資者在中國開工廠、做生意（報酬很高）。</li>
                <li>結果雖然中國有淨資產，但「靠錢生錢」的效率很差，投資收益反而是負的。</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <details class="toggle-section">
        <summary>中美對照圖</summary>
        <div class="toggle-content">
          <p>(請參閱課堂講義中的中美 NIIP 與 NII 對照圖)</p>
        </div>
      </details>

      <details class="toggle-section">
        <summary>��灣篇：一個持續性高順差經濟體</summary>
        <div class="toggle-content">
          <details>
            <summary>台灣的國際經濟定位</summary>
            <div>
              <ul>
                <li>台灣是全球極少數連續超過四十年維持經常帳順差的經濟體。</li>
              </ul>
              $$
              \\small
\\begin{array}{|c|c|}
\\hline
\\textbf{指標} & \\textbf{數值} \\\\ \\hline
\\text{連續順差起始年} & \\text{1981 年至今} \\\\ \\hline
\\text{2023 年 CA 順差} & \\text{1053 億美元} \\\\ \\hline
\\text{2023 年 CA/GDP} & 13.9\\% \\\\ \\hline
\\text{全球排名} & \\text{僅次於新加坡 (17\\%)，高於德國 (6.3\\%)、日本 (3.5\\%)} \\\\ \\hline
\\text{NIIP (2023)} & \\text{約 GDP 的 160\\%（正值，大量淨海外資產）} \\\\ \\hline
\\end{array}
              $$
              <ul>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>台灣不是偶爾順差，而是長期、結構性、高比例的順差國。</li>
                    <li>在全球主要經濟體中排名前段班，意味著台灣長期對外淨提供資金，持續累積海外淨資產。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>台灣經常帳的組成結構</summary>
            <div>
              $$
              \\footnotesize CA = \\underbrace{\\text{Goods Balance}}_{\\text{大額順差}} + \\underbrace{\\text{Services Balance}}_{\\text{小幅赤字}} + \\underbrace{\\text{Income Balance}}_{\\text{逐步擴大順差}} + \\underbrace{\\text{Net Transfers}}_{\\text{小幅赤字}}
              $$
            </div>
          </details>
          <details>
            <summary>台灣 2023 年經常帳分解</summary>
            <div>
              <p>(請參閱課堂講義中的台灣 2023 年經常帳分解表)</p>
            </div>
          </details>
          <details>
            <summary>第一支柱：商品順差 — 半導體驅動</summary>
            <div>
              <ul>
                <li>商品順差是台灣外部收入的最大來源，佔 GDP 的 11.2%。</li>
                <li>出口結構：
                  <ul>
                    <li>電子零組件（尤其 IC）：約 43% 的出口。</li>
                    <li>ICT 產品：約 11%。</li>
                    <li>機械：約 8%。</li>
                    <li>基本金屬：約 9%。</li>
                  </ul>
                </li>
                <li>台灣供應全球超過 60% 的晶圓代工產能。</li>
                <li>主要出口市場：
                  <ul>
                    <li>中國/香港 35%。</li>
                    <li>ASEAN 18%。</li>
                    <li>美國 16%。</li>
                    <li>歐洲 9%。</li>
                    <li>日本 7%。</li>
                  </ul>
                </li>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>台灣的經常帳順差，核心就是因為我們賣晶片賣得太好。</li>
                    <li>全世界超過一半的晶片代工都在台灣做，這是其他國家幾乎無法複製的競爭優勢。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>第二支柱：所得餘額 — 錢在生錢</summary>
            <div>
              <ul>
                <li>2023 年所得餘額達到 308 億美元（+4.1% GDP），而且逐年擴大。</li>
                <li>背後原因：
                  <ul>
                    <li>台灣累積了大量海外淨資產。
                      <ul><li>NIIP 約 160% GDP。</li></ul>
                    </li>
                    <li>保險公司、退休基金、銀行持有大量海外債券與股權。</li>
                    <li>2022 ~ 2023 全球利率上升，海外債券利息收入增加。</li>
                    <li>台商在中國與東南亞的海外子公司帶來直接投資收益。</li>
                  </ul>
                </li>
                <li>和美國的 NIIP-NII 悖論不同，台灣的情況更直觀：
                  <ul><li><strong>正的 NIIP </strong>$\\rightarrow$<strong> 正的 NII</strong>，是一個標準的債權國型態。</li></ul>
                </li>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>台灣不只靠賣貨賺錢，也越來越靠「錢生錢」。</li>
                    <li>過去幾十年累積的海外投資，現在每年都在產生穩定的收益。</li>
                    <li>台灣正在從「工廠」���型為「工廠 + 投資人」。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>服務餘額：波動最大的項目</summary>
            <div>
              <ul>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>服務帳是台灣 CA 裡最容易上下翻轉的。</li>
                    <li>2022 年靠航運大賺，2023 年運費回歸正常就轉負了。</li>
                    <li>加上台灣人憋了幾年終於出國玩，旅遊支出大量流出。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>AI 浪潮下的創紀錄順差（2024 ~ 2025）</summary>
            <div>
              <ul>
                <li>驅動因素：
                  <ul>
                    <li>AI 加速器需求爆發，TSMC 與 CoWoS 先進封裝產能滿載。</li>
                    <li>海外客戶提前拉貨（front-loading），規避地緣政治與關稅風險。</li>
                    <li>2025 Q3 商品順差單季高達 498 億美元。</li>
                  </ul>
                </li>
                <li><strong>白話來說：</strong>
                  <ul>
                    <li>AI 浪潮讓全世界都在搶台灣的晶片。</li>
                    <li>不只正常需求增加，客戶還因為怕斷供而提前囤貨。</li>
                    <li>結構性趨勢加上短期搶貨效應，把台灣的順差推上歷史新高。</li>
                  </ul>
                </li>
              </ul>
            </div>
          </details>
          <details>
            <summary>台灣在全球的位置：2023 年 CA/GDP 比較</summary>
            <div>
              <ul>
                <li>台灣在主要經濟體中排名第二，僅次於新加坡。</li>
              </ul>
            </div>
          </details>
        </div>
      </details>

    </div>
  </details>

  <details class="toggle-section">
    <summary>公式整理</summary>
    <div class="toggle-content">
      <h3>公式 1：經常帳拆解</h3>
      $$
      CA = TB + \\text{Income Balance} + \\text{Net Unilateral Transfers}
      $$

      <h3>公式 2：貿易餘額拆解</h3>
      $$
      TB = \\text{Goods Balance} + \\text{Services Balance}
      $$

      <h3>公式 3：所得餘額拆解</h3>
      $$
      \\text{Income Balance} = NII + \\text{Net International Payments to Employees}
      $$

      <h3>公式 4：淨國際投資部位</h3>
      $$
      NIIP = A - L
      $$

      <h3>公式 5：NIIP 變動</h3>
      $$
      \\Delta NIIP = CA + \\text{Valuation Changes}
      $$

      <h3>公式 6：淨投資所得</h3>
      $$
      NII = r_A \\cdot A - r_L \\cdot L
      $$

      <h3>公式 7：暗物質計算</h3>
      $$
      TNIIP = \\frac{NII}{r}, \\quad \\text{Dark Matter} = TNIIP - NIIP
      $$

      <h3>公式 8：假想 NIIP（排除評價變動）</h3>
      $$
      \\text{Hypothetical } NIIP_t = NIIP_{1976} + \\sum_{s=1977}^{t} CA_s
      $$
    </div>
  </details>

  <details class="toggle-section">
    <summary>三個最重要的觀念</summary>
    <div class="toggle-content">
      <ul>
        <li><strong>觀念 1：TB 主導 CA</strong>
          <ul><li>對多數國家（包括美國和台灣），貿易餘額是經常帳中規模最大的項目，因此 TB 的方向通常決定了 CA 的方向。</li></ul>
        </li>
        <li><strong>觀念 2：CA 累積影響 NIIP</strong>
          <ul>
            <li>經常帳是流量，NIIP 是存量。</li>
            <li>長期 CA 赤字會讓 NIIP 惡化，長期 CA 順差會讓 NIIP 改善。</li>
          </ul>
        </li>
        <li><strong>觀念 3：Valuation Changes 可以扭轉 NIIP 變化</strong>
          <ul><li>在金融全球化下，匯率、股價、債券價格的變動可能造成巨大的 NIIP 波動，有時甚至蓋過 CA 的影響。</li></ul>
        </li>
      </ul>
    </div>
  </details>

  <details class="toggle-section">
    <summary>三個國家比較</summary>
    <div class="toggle-content">
      <p>$\\small\\begin{array}{|c|c|c|c|}\\hline\\textbf{特徵} & \\textbf{美國} & \\textbf{中國} & \\textbf{台灣} \\\\ \\hline NIIP & \\text{負（大量淨負債）} & \\text{正（大量淨資產）} & \\text{正（大量淨資產）} \\\\ \\hline NII & \\text{正（悖論！）} & \\text{負 (flipped paradox)} & \\text{正（正常）} \\\\ \\hline CA & \\text{長期赤字} & \\text{長期順差（近年縮小）} & \\text{長期大額順差} \\\\ \\hline\\text{資產結構} & \\text{高風險高報酬} & \\text{低風險低報酬} & \\text{中偏保守} \\\\ \\hline\\text{負債結構} & \\text{低成本（公債）} & \\text{高成本 (FDI)} & \\text{—} \\\\ \\hline\\text{代表意義} & \\text{全球最大消費借款國} & \\text{全球儲蓄但投資效率低} & \\text{出口 + 投資雙引擎順差國} \\\\ \\hline\\end{array}$</p>
    </div>
  </details>
`);
