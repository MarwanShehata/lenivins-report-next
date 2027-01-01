"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function RecommendationDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button className="btn" />}>Показать рекомендацию</DialogTrigger>
      <DialogContent
        className="modal-shell"
        showCloseButton={false}
        aria-describedby={undefined}
        style={{ translate: "none", transform: "none", scale: "none" }}
      >
        <div className="modal-body">
          <div className="modal-head">
            <div className="section-num">07</div>
            <DialogTitle id="recTitle">Рекомендация</DialogTitle>
            <DialogClose className="modal-close" aria-label="Закрыть">
              ×
            </DialogClose>
          </div>
          <p className="modal-lede">
            Переходить на собственный отдел продаж — да. Но переходом управляет не средняя загрузка, а вечернее окно
            и дни запусков.
          </p>
          <div className="modal-cols">
            <div>
              <h3>Почему переходить</h3>
              <ul>
                <li>
                  Поток вырос с 92 до 176 тёплых контактов в день (+91 %) и с 9 до 18 горячих заявок. Подрядчик
                  отвечает медленнее, а не хуже считает.
                </li>
                <li>
                  Медиана первого касания 8 ч 40 мин, за 15 минут отвечают 6 %, в 65 % обращений первым отвечает
                  автомат. Это потерянные горячие заявки, которые доходят до оплаты в 43 % случаев.
                </li>
                <li>
                  64 % обращений приходят в 18:30–22:30. Своя команда ставит вечер в центр смены, подрядчик — по
                  остаточному принципу.
                </li>
              </ul>
            </div>
            <div>
              <h3>Как переходить</h3>
              <ul>
                <li>
                  <b>12 человек</b> ядром: 7 смен в день, 49 смен в неделю, 10 на графике 5/2 плюс 20 % резерва.
                </li>
                <li>
                  Не меньше <b>8 человек</b> в окне 18:30–22:30 — иначе окно физически не закрывается.
                </li>
                <li>Сначала горячая линия: 43 % горячих доходят до полной оплаты против 7 % тёплых.</li>
                <li>
                  Подрядчик остаётся слоем на 2 дня запуска: 690 контактов — это 27 смен, постоянным штатом такое не
                  держат.
                </li>
              </ul>
            </div>
          </div>
          <div className="modal-foot">
            <p>
              <b>Что покажет первый месяц:</b> медиана первого касания в окне 18:30–22:30, доля ответов за 15 минут и
              конверсия горячих в оплату. Если медиана не падает ниже 30 минут, дело не в людях, а в регламенте ответа.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
