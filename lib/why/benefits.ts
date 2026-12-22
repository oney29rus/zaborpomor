export type WhyBenefit = {
  icon: "factory" | "crew" | "estimate" | "soil";
  title: string;
  description: string;
};

export const WHY_BENEFITS: WhyBenefit[] = [
  {
    icon: "factory",
    title: "Своё производство",
    description: "Сами изготавливаем элементы забора и проверяем комплект перед выездом.",
  },
  {
    icon: "crew",
    title: "Свои бригады",
    description: "Наши мастера устанавливают столбы, собирают секции и монтируют ворота.",
  },
  {
    icon: "estimate",
    title: "Цена до начала работ",
    description: "На замере согласуем материалы, объём работ и итоговую стоимость.",
  },
  {
    icon: "soil",
    title: "Учитываем грунт",
    description: "Подбираем длину столбов и шаг между ними под ваш участок и высоту забора.",
  },
];
