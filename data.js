/*
  КАТАЛОГ РАБОТ — реальные картины, распределены по категориям.
  featured: true — эта картина показывается на главной странице
  как представитель своей категории (выбрано мной по одной на категорию).
*/

const PAINTINGS = [
  {
    id: "nechniu obyatya",
    title: "Нежные объятья",
    category: "Животные",
    medium: "масляная пастель, бумага",
    size: "30 × 40см, (в раме 42 × 52см)",
    price: 35000,
    status: "available",
    featured: false,
    image: "images/nechniu obyatya.jpeg"
  },
  {
    id: "dohodniu dom",
    title: "Доходный дом Викторовой",
    category: "Петербург",
    medium: "масляная пастель, крафт",
    size: "20 × 30см",
    price: 8000,
    status: "available",
    featured: false,
    image: "images/dohodniu dom.jpeg"
  },
  {
    id: "Tufli",
    title: "Её блестящие туфельки",
    category: "Новогодняя серия",
    medium: "мерцающая акварель, бумага",
    size: "14 × 25см",
    price: 7000,
    status: "available",
    featured: false,
    image: "images/Tufli.jpeg"
  },
  {
    id: "Teatr",
    title: "Александринский театр",
    category: "Новогодняя серия",
    medium: "мерцающая акварель, бумага",
    size: "15 × 21см",
    price: 10000,
    status: "available",
    featured: false,
    image: "images/Teatr.jpeg"
  },
  {
    id: "hrustal",
    title: "Хрусталь",
    category: "Новогодняя серия",
    medium: "акварель, бумага",
    size: "15 × 21см",
    price: 8000,
    status: "available",
    featured: false,
    image: "images/hrustal.jpeg"
  },
  {
    id: "pordruchki",
    title: "Подружки",
    category: "Животные",
    medium: "масляная пастель, бумага",
    size: "20 × 30см",
    price: null,
    status: "sold",
    featured: false,
    image: "images/pordruchki.jpeg"
  },
  {
    id: "tri dogs",
    title: "Три собачки",
    category: "Новогодняя серия",
    medium: "акварель, бумага",
    size: "14 × 25см",
    price: 8000,
    status: "available",
    featured: false,
    image: "images/tri dogs.jpeg"
  },
  {
    id: "pole c m l m.",
    title: "Поле с маками лютиками и маргаритками",
    category: "Цветы и травы",
    medium: "масло, холст на подрамнике",
    size: "80 × 100 см",
    price: null,
    status: "sold",
    featured: false,
    image: "images/pole c m l m.jpeg"
  },
  {
    id: "2 woman",
    title: "Две Женщины",
    category: "Женщины",
    medium: "масляная пастель, кофе. бумага",
    size: "15 × 21 см",
    price: null,
    status: "sold",
    featured: false,
    image: "images/2 woman.jpeg"
  },
  {
    id: "woman sid",
    title: "Женщина сидящая",
    category: "Женщины",
    medium: "масляная пастель, кофе, бумага",
    size: "15 × 21 см",
    price: null,
    status: "sold",
    featured: false,
    image: "images/woman sid.jpeg"
  },
  {
    id: "sunflower",
    title: "Подсолнух",
    category: "Цветы и травы",
    medium: "масляная пастель, лен на подрамнике",
    size: "45 × 20 см",
    price: 17000,
    status: "available",
    featured: false,
    image: "images/sunflower.jpeg"
  },
  {
    id: "beskrainee pole",
    title: "Бескрайнее поле",
    category: "Цветы и травы",
    medium: "масляная пастель, бумага",
    size: "60 × 80 см",
    price: 50000,
    status: "available",
    featured: false,
    image: "images/beskrainee pole.jpeg"
  },
  {
    id: "blossom",
    title: "Blossom",
    category: "Цветы и травы",
    medium: "масляная пастель, бумага",
    size: "30 × 30 см",
    price: 25000,
    status: "available",
    featured: false,
    image: "images/blossom.jpeg



