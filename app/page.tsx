import { FlowCharts } from "@/components/report/flow-charts";
import { FunnelBlock } from "@/components/report/funnel";
import { KpiCards } from "@/components/report/kpi-cards";
import { PeriodToggle } from "@/components/report/period-toggle";
import { RecommendationDialog } from "@/components/report/recommendation-dialog";
import { ReportProvider } from "@/components/report/report-state";
import { ScenarioBlock } from "@/components/report/scenario";

export default function Page() {
  return (
    <ReportProvider>
      <a className="skip" href="#kpi">
        К содержанию
      </a>

      <header className="masthead">
        <div className="mast-meta">
          <span>LENIVIN.AI · тестовое задание</span>
          <span>Задача №1 · интерактивный отчёт</span>
        </div>
        <h1>
          Своя команда продаж:
          <br />
          <em>сколько людей</em> и <em>когда</em> переходить
        </h1>
        <p className="lede">
          NovaSkill продаёт онлайн-программы через вебинары. Входящий поток июнь–август 2026: CRM, телефония,
          платформа курса. Вопрос один — тянуть ли дальше подрядчика или собирать свой отдел, и на сколько человек.
        </p>

        <div className="verdict">
          <div className="verdict-label">Решение</div>
          <p>
            Переходить — да, но не всей командой сразу: ядро из <b>12 человек</b> с вечерней сменой, подрядчик
            остаётся слоем на дни запусков.
          </p>
          <RecommendationDialog />
        </div>
      </header>

      <div className="toolbar">
        <div className="toolbar-label">Период</div>
        <PeriodToggle />
        <div className="toolbar-note">Меняет показатели, воронку и выделение на графике.</div>
      </div>

      <main>
        <section className="section" id="kpi" aria-labelledby="kpi-h">
          <div className="section-head">
            <div className="section-num">01</div>
            <h2 id="kpi-h">Что происходит с потоком</h2>
            <p className="section-note">
              В день, в среднем за месяц. Поток вырос почти вдвое за три месяца, отдел работает без выходных.
            </p>
          </div>

          <KpiCards />

          <div className="speed-strip">
            <div className="speed-item">
              <div className="speed-label">Медиана первого касания</div>
              <div className="speed-value accent">8 ч 40 мин</div>
            </div>
            <div className="speed-item">
              <div className="speed-label">Ответ за 15 минут</div>
              <div className="speed-value">6 %</div>
            </div>
            <div className="speed-item">
              <div className="speed-label">Ответ за 3 рабочих часа</div>
              <div className="speed-value">34 %</div>
            </div>
            <div className="speed-item">
              <div className="speed-label">Сначала отвечает только автомат</div>
              <div className="speed-value">65 %</div>
            </div>
          </div>
          <p className="caption">
            Скорость обработки в документе дана за весь период, поэтому переключатель периода её не меняет. Рост
            потока при этом почти двукратный — и терпит его именно скорость ответа.
          </p>
        </section>

        <section className="section" aria-labelledby="flow-h">
          <div className="section-head">
            <div className="section-num">02</div>
            <h2 id="flow-h">Поток: июнь → август</h2>
            <p className="section-note">
              Два графика с разными шкалами: тёплые контакты и горячие заявки растут вместе, но горячих в десять раз
              меньше.
            </p>
          </div>

          <FlowCharts />

          <div className="launch-band">
            <div className="launch-fig">
              <span>420</span>контактов в день запуска, в среднем
            </div>
            <div className="launch-fig">
              <span>690</span>контактов в пиковый день
            </div>
            <div className="launch-fig">
              <span>86</span>горячих заявок в пиковый день
            </div>
            <div className="launch-fig">
              <span>2 дня</span>длится пиковая нагрузка запуска
            </div>
          </div>
          <p className="caption">
            Пиковый день запуска — это 690 контактов против 176 в обычный августовский день: почти четырёхкратная
            нагрузка на два дня. Именно она, а не средний месяц, определяет, нужен ли подрядчик на подхвате.
          </p>
        </section>

        <section className="section" aria-labelledby="when-h">
          <div className="section-head">
            <div className="section-num">03</div>
            <h2 id="when-h">Когда приходит поток</h2>
            <p className="section-note">
              Главная причина, по которой средняя загрузка не спасает: нагрузка стоит неровно.
            </p>
          </div>

          <div className="when-grid">
            <div className="when-main">
              <div className="band" aria-hidden="true">
                <div className="band-evening">
                  <span>64 %</span>
                  <small>18:30–22:30</small>
                </div>
                <div className="band-rest">
                  <span>36 %</span>
                  <small>остальной день</small>
                </div>
              </div>
              <div className="band-scale">
                <span>18:30</span>
                <span>22:30</span>
              </div>
              <p className="caption">
                Почти две трети всех обращений приходят в четырёхчасовое окно вечером, когда большинство людей как
                раз освобождается. Это окно и есть узкое место.
              </p>
            </div>
            <div className="when-side">
              <div className="side-fig">
                <div className="side-value">4 ч</div>
                <div className="side-label">
                  окно, в которое нужно уложить 64 % работы — это 30,7 полезных часа в день
                </div>
              </div>
              <div className="side-fig">
                <div className="side-value">8 человек</div>
                <div className="side-label">
                  минимум в смене, чтобы окно 18:30–22:30 закрывалось без очереди (30,7 ч ÷ 4 ч)
                </div>
              </div>
              <div className="side-fig">
                <div className="side-value">7 дней</div>
                <div className="side-label">в неделю работает отдел, включая выходные и праздники</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="funnel-h">
          <div className="section-head">
            <div className="section-num">04</div>
            <h2 id="funnel-h">Воронка</h2>
            <p className="section-note">
              На 100 обращений выбранного типа. Горячая заявка доходит до денег в шесть раз чаще тёплого контакта.
            </p>
          </div>

          <FunnelBlock />
        </section>

        <section className="section" aria-labelledby="team-h">
          <div className="section-head">
            <div className="section-num">05</div>
            <h2 id="team-h">Что сейчас делает подрядчик</h2>
            <p className="section-note">
              Людей достаточно, а ответа нет. Это разные проблемы, и лечатся они по-разному.
            </p>
          </div>

          <div className="team-grid">
            <div className="team-nums">
              <div className="num-row">
                <span>Менеджеров в штате подрядчика</span>
                <b>12</b>
              </div>
              <div className="num-row">
                <span>В среднем в смене</span>
                <b>9,2</b>
              </div>
              <div className="num-row">
                <span>Попыток звонка на менеджера в день</span>
                <b>96</b>
              </div>
              <div className="num-row">
                <span>Сообщений на менеджера в день</span>
                <b>118</b>
              </div>
              <div className="num-row">
                <span>Телефон, включая гудки</span>
                <b>128 мин</b>
              </div>
              <div className="num-row">
                <span>Зафиксированная активность</span>
                <b>6,2 ч</b>
              </div>
            </div>
            <div className="team-read">
              <div className="read-block">
                <div className="read-label">Мощность есть</div>
                <p>
                  9,2 человека в смене по 7 полезных часов дают 64 часа в день против 48 часов потребности. По
                  среднему дню подрядчик не перегружен.
                </p>
              </div>
              <div className="read-block">
                <div className="read-label">Скорости нет</div>
                <p>
                  При этом медиана первого касания — 8 ч 40 мин, за 15 минут отвечают 6 %, а в 65 % обращений первым
                  отвечает автомат. Люди заняты, но не в те четыре часа, когда приходит поток.
                </p>
              </div>
              <div className="read-block read-accent">
                <div className="read-label">Вывод по блоку</div>
                <p>
                  Докупать людей в подрядчика бессмысленно: проблема в форме смены и в дисциплине первого ответа, а
                  это управляется только своим отделом.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-last" aria-labelledby="staff-h">
          <div className="section-head">
            <div className="section-num">06</div>
            <h2 id="staff-h">Расчёт штата</h2>
            <p className="section-note">
              Три цифры, каждая считается из предыдущей. Ниже можно двинуть смену и увидеть, где начинается дефицит.
            </p>
          </div>

          <div className="chain">
            <div className="chain-step">
              <div className="chain-label">Потребность в сменах</div>
              <div className="chain-value">7</div>
              <div className="chain-math">48 ч полезной работы ÷ 7 ч на менеджера за смену = 6,86 → 7 смен в день</div>
            </div>
            <div className="chain-arrow" aria-hidden="true">
              →
            </div>
            <div className="chain-step">
              <div className="chain-label">Базовый штат, график 5/2</div>
              <div className="chain-value">10</div>
              <div className="chain-math">7 смен × 7 дней = 49 смен в неделю ÷ 5 = 9,8 → 10 человек</div>
            </div>
            <div className="chain-arrow" aria-hidden="true">
              →
            </div>
            <div className="chain-step">
              <div className="chain-label">Штат с резервом</div>
              <div className="chain-value accent">12</div>
              <div className="chain-math">
                10 × 1,2: отпуска 28 дней и болезни ≈ 10 % года, пики запусков ещё 10–15 %
              </div>
            </div>
          </div>
          <p className="caption">
            При графике 6/1 (шесть смен в неделю) база падает до 9 человек, и тот же резерв даёт 11. Берём 12: это
            закрывает оба графика и первые пики без переработок. В пиковый день запуска 690 контактов дают около 188
            часов работы, то есть 27 смен — такое не держит никакой постоянный штат, поэтому подрядчик остаётся на
            подхвате.
          </p>

          <ScenarioBlock />
        </section>
      </main>

      <footer className="foot">
        <div className="foot-col">
          <h3>Источники</h3>
          <p>
            Все цифры взяты из задания: поток и горячие заявки, окно 18:30–22:30, показатели подрядчика, скорость
            обработки, воронка, допущения по часам. Внешние источники не использовались.
          </p>
        </div>
        <div className="foot-col">
          <h3>Допущения</h3>
          <p>
            48 часов полезной работы в день, 7 полезных часов на менеджера за смену, отдел 7 дней в неделю, сотрудник
            6 смен в неделю, резерв 20 % на отпуска, болезни и пики. Показатели округлены для чтения, расчёт в тексте
            рядом с каждой цифрой.
          </p>
        </div>
        <div className="foot-col">
          <h3>Что дальше</h3>
          <p>
            Следующий шаг — стоимость часа своего менеджера против подрядчика и план найма на 8 недель. В это задание
            финансовая модель не входила.
          </p>
        </div>
      </footer>
    </ReportProvider>
  );
}
