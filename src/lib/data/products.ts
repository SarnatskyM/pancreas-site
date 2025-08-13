import type { Product } from '../types';

export const products: Product[] = [
  // Зерновые / крупы
  { name: 'Овсяная крупа', cat: 'allowed', note: 'Разваренная, на воде или напополам с молоком в ремиссии', phase: 'both' },
  { name: 'Рис белый', cat: 'allowed', note: 'Разваренный, без масла в обострении', phase: 'both' },
  { name: 'Гречка', cat: 'allowed', note: 'Хорошо разваренная, без обжарки', phase: 'both' },
  { name: 'Манка', cat: 'allowed', note: 'На воде/разбавленном молоке', phase: 'both' },
  { name: 'Пшено', cat: 'limited', note: 'Может раздражать, лучше в ремиссии и хорошо разваренным', phase: 'remission' },
  { name: 'Перловка', cat: 'limited', note: 'Грубая клетчатка, осторожно', phase: 'remission' },
  { name: 'Цельнозерновой хлеб', cat: 'limited', note: 'Только подсушенный, небольшими порциями', phase: 'remission' },
  { name: 'Пшеничный хлеб свежий', cat: 'forbidden', note: 'Свежая выпечка усиливает секрецию', phase: 'both' },
  { name: 'Сдоба, слойки', cat: 'forbidden', note: 'Жир и сахар, дрожжи', phase: 'both' },

  // Супы
  { name: 'Суп-пюре овощной', cat: 'allowed', note: 'Без жарки, на вторичном бульоне или воде', phase: 'both' },
  { name: 'Куриный суп на вторичном бульоне', cat: 'allowed', note: 'Без кожи, без пассеровки', phase: 'both' },
  { name: 'Борщ/Щи на жирном бульоне', cat: 'forbidden', note: 'Жир, кислоты, зажарка', phase: 'both' },

  // Мясо и птица
  { name: 'Куриная грудка', cat: 'allowed', note: 'Варка/пар, без кожи', phase: 'both' },
  { name: 'Индейка (филе)', cat: 'allowed', note: 'Отварная/запечённая без корочки', phase: 'both' },
  { name: 'Телятина/говядина постная', cat: 'allowed', note: 'Отварная, паровые котлеты', phase: 'both' },
  { name: 'Кролик', cat: 'allowed', note: 'Нежирные куски, тушение без обжарки', phase: 'both' },
  { name: 'Свинина жирная', cat: 'forbidden', note: 'Жир стимулирует секрецию', phase: 'both' },
  { name: 'Колбасы/сосиски', cat: 'forbidden', note: 'Жир, специи, добавки', phase: 'both' },
  { name: 'Копчёности', cat: 'forbidden', note: 'Копчение и специи', phase: 'both' },

  // Рыба и морепродукты
  { name: 'Треска', cat: 'allowed', note: 'Нежирная, варка/пар', phase: 'both' },
  { name: 'Минтай/хек', cat: 'allowed', note: 'Нежирная, щадящие способы', phase: 'both' },
  { name: 'Лосось/семга', cat: 'limited', note: 'Жирновата, редко и в ремиссии, маленькими порциями', phase: 'remission' },
  { name: 'Сельдь, скумбрия (солёная/копчёная)', cat: 'forbidden', note: 'Жир/соль/копчение', phase: 'both' },
  { name: 'Консервы рыбные', cat: 'forbidden', note: 'Маринады, специи, жир', phase: 'both' },

  // Молочные
  { name: 'Творог 0–5%', cat: 'allowed', note: 'Свежий, некислый, можно запеканки', phase: 'both' },
  { name: 'Кефир 1%', cat: 'allowed', note: 'Небольшими порциями, лучше в ремиссии', phase: 'remission' },
  { name: 'Йогурт натуральный без сахара', cat: 'limited', note: 'Следить за переносимостью', phase: 'remission' },
  { name: 'Молоко цельное', cat: 'limited', note: 'Часто плохо переносится, разбавлять/добавлять в каши', phase: 'remission' },
  { name: 'Сыры жирные/плавленые', cat: 'forbidden', note: 'Жир и добавки', phase: 'both' },
  { name: 'Сливки, сметана жирная', cat: 'forbidden', note: 'Высокая жирность', phase: 'both' },

  // Яйца
  { name: 'Омлет паровой из белков', cat: 'allowed', note: 'Желток ограниченно', phase: 'both' },
  { name: 'Яйца вкрутую/жареные', cat: 'forbidden', note: 'Тяжёлые для поджелудочной', phase: 'both' },

  // Овощи (термически обработанные – приоритет)
  { name: 'Картофель', cat: 'allowed', note: 'Варка/запекание без корочки, пюре', phase: 'both' },
  { name: 'Морковь', cat: 'allowed', note: 'Варка/пюре', phase: 'both' },
  { name: 'Кабачок', cat: 'allowed', note: 'Тушёный/на пару', phase: 'both' },
  { name: 'Цветная капуста', cat: 'allowed', note: 'Отварная, пюре', phase: 'both' },
  { name: 'Тыква', cat: 'allowed', note: 'Тушёная/запечённая', phase: 'both' },
  { name: 'Свекла варёная', cat: 'limited', note: 'Мягко, без уксуса', phase: 'remission' },
  { name: 'Белокочанная капуста', cat: 'limited', note: 'Может вызывать газообразование, лучше пюре и в ремиссии', phase: 'remission' },
  { name: 'Брокколи', cat: 'limited', note: 'Осторожно с грубой клетчаткой', phase: 'remission' },
  { name: 'Огурцы свежие', cat: 'limited', note: 'Только без кожуры и семян, смотреть переносимость', phase: 'remission' },
  { name: 'Помидоры свежие', cat: 'limited', note: 'Без кожуры/семян, кислинка может раздражать', phase: 'remission' },
  { name: 'Лук/чеснок (сырой)', cat: 'forbidden', note: 'Раздражающие вещества', phase: 'both' },
  { name: 'Грибы', cat: 'forbidden', note: 'Грубая клетчатка, экстрактивные вещества', phase: 'both' },

  // Фрукты/ягоды
  { name: 'Яблоки печёные (сладкие сорта)', cat: 'allowed', note: 'Без кожуры', phase: 'both' },
  { name: 'Банан спелый', cat: 'allowed', note: '½–1 шт. в день, переносимость', phase: 'remission' },
  { name: 'Груша (спелая, без кожуры)', cat: 'limited', note: 'Только в ремиссии', phase: 'remission' },
  { name: 'Сухофрукты (без кожуры, вымоченные)', cat: 'limited', note: 'Компоты/пюре, следить за переносимостью', phase: 'remission' },
  { name: 'Цитрусовые, кислые ягоды', cat: 'forbidden', note: 'Кислоты раздражают', phase: 'both' },
  { name: 'Виноград, финики', cat: 'forbidden', note: 'Много сахаров и клетчатки', phase: 'both' },

  // Жиры
  { name: 'Масло сливочное 82%', cat: 'limited', note: 'До 10–15 г/сут, добавлять в готовое блюдо', phase: 'remission' },
  { name: 'Масло растительное рафинированное', cat: 'limited', note: 'Небольшими порциями, не жарить', phase: 'remission' },
  { name: 'Сало, кулинарные жиры', cat: 'forbidden', note: 'Высокая нагрузка на железу', phase: 'both' },

  // Напитки
  { name: 'Чай некрепкий', cat: 'allowed', note: 'Без сахара/лимона', phase: 'both' },
  { name: 'Кисель/компот из сладких фруктов', cat: 'allowed', note: 'Без кислоты', phase: 'both' },
  { name: 'Отвар шиповника некрепкий', cat: 'limited', note: 'Кислотность индивидуально', phase: 'remission' },
  { name: 'Кофе, какао, крепкий чай', cat: 'forbidden', note: 'Стимулируют секрецию', phase: 'both' },
  { name: 'Газировка/энергетики', cat: 'forbidden', note: 'Газ, кислоты, сахар', phase: 'both' },
  { name: 'Алкоголь', cat: 'forbidden', note: 'Категорически нельзя', phase: 'both' },

  // Сладости
  { name: 'Печенье галетное/сухари', cat: 'allowed', note: 'Без шоколада и кремов', phase: 'both' },
  { name: 'Зефир/мармелад (без шоколада)', cat: 'limited', note: 'Редко и понемногу', phase: 'remission' },
  { name: 'Шоколад, конфеты, торты', cat: 'forbidden', note: 'Жир и сахар', phase: 'both' },

  // Соусы/добавки
  { name: 'Соус белый домашний (без жарки)', cat: 'limited', note: 'На воде/бульоне, без острых специй', phase: 'remission' },
  { name: 'Кетчуп, майонез, острые соусы', cat: 'forbidden', note: 'Кислоты, жир, специи', phase: 'both' },
  { name: 'Специи мягкие (укроп, петрушка)', cat: 'limited', note: 'Немного, свежие мелко', phase: 'remission' },

  // Прочее
  { name: 'Протёртые каши‑пюре (готовые)', cat: 'allowed', note: 'Без сахара и добавок', phase: 'both' },
  { name: 'Орехи', cat: 'forbidden', note: 'Жир и грубая клетчатка, риск обострения', phase: 'both' },
  { name: 'Фастфуд', cat: 'forbidden', note: 'Жир, жарка, соусы', phase: 'both' }
];
