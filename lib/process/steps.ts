export type ProcessStep = {
  id: string;
  step: string;
  title: string;
  description: string;
  highlighted?: boolean;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "request",
    step: "01",
    title: "Заявка",
    description: "Вы звоните нам или оставляете номер на сайте.",
  },
  {
    id: "estimate",
    step: "02",
    title: "Расчёт",
    description: "По длине, высоте и материалу называем диапазон цен.",
  },
  {
    id: "measure",
    step: "03",
    title: "Замер",
    description: "Бесплатно выезжаем на участок, уточняем размеры и согласуем смету.",
  },
  {
    id: "supply",
    step: "04",
    title: "Комплектация",
    description: "Готовим столбы, секции и крепёж под ваш заказ.",
  },
  {
    id: "install",
    step: "05",
    title: "Монтаж",
    description: "Устанавливаем опоры, собираем каркас и крепим заполнение.",
  },
  {
    id: "done",
    step: "06",
    title: "Приёмка",
    description: "Вместе осматриваем забор. Вы принимаете работу.",
    highlighted: true,
  },
];
