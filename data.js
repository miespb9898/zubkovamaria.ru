/*
  КАТАЛОГ РАБОТ — реальные картины, распределены по категориям.
  featured: true — эта картина показывается на главной странице
  как представитель своей категории (выбрано мной по одной на категорию).
*/

const PAINTINGS = [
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
    id: "hrustal",
    title: "Хрусталь",
    category: "Новый год",
    medium: "акварель, бумага",
    size: "15 × 21см",
    price: 8000,
    status: "available",
    featured: false,
    image: "images/hrustal.jpeg"
  },
  {
    id: "pordruchki",
    title: "Подруюки",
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
    title: "три собаки",
    category: "Животные",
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
    category: "Цветы и Травы",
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
    category: "Цветы и Травы",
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
    category: "Цветы и Травы",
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
    category: "Цветы и Травы",
    medium: "масляная пастель, бумага",
    size: "30 × 30 см",
    price: 25000,
    status: "available",
    featured: false,
    image: "images/blossom.jpeg"
  },
  {
    id: "cvetenie",
    title: "Цветение",
    category: "Цветы и Травы",
    medium: "масляная пастель, бумага",
    size: "30 × 30 см",
    price: 25000,
    status: "available",
    featured: false,
    image: "images/cvetenie.jpeg"
  },
  {
    id: "Shopot Trav",
    title: "Шёпот Трав",
    category: "Цветы и Травы",
    medium: "масляная пастель, бумага",
    size: "60 × 60 см",
    price: null,
    status: "sold",
    featured: false,
    image: "images/Shopot Trav.jpg"
  },
  {
    id: "I,m crazy!",
    title: "I,m crazy!",
    category: "Животные",
    medium: "масло, холст на подрамнике",
    size: "40 × 40 см",
    price: null,
    status: "sold",
    featured: false,
    image: "images/I,m crazy!.jpg"
  },
  {
    id: "tri inzhira",
    title: "Три инжира",
    category: "Натюрморты",
    medium: "масляная пастель, бумага",
    size: "9 × 14 см",
    price: null,
    status: "sold",
    featured: false,
    image: "images/tri inzhira.jpg"
  },
  {
    id: "buket hrizantem",
    title: "Букет хризантем",
    category: "Натюрморты",
    medium: "масляная пастель, бумага",
    size: "30 × 40 см",
    price: 15000,
    status: "available",
    featured: false,
    image: "images/buket hrizantem.jpg"
  },
  {
    id: "Sad",
    title: "Сад",
    category: "Цветы и травы",
    medium: "масляная пастель, бумага",
    size: "30 × 40 см",
    price: null,
    status: "sold",
    featured: false,
    image: "images/Sad.jpg"
  },
  {
    id: "tainstvenni sad",
    title: "Таинственный сад",
    category: "Цветы и травы",
    medium: "масляная пастель, бумага",
    size: "30 × 40 см",
    price: null,
    status: "sold",
    featured: false,
    image: "images/tainstvenni sad.jpg"
  },
  {
    id: "Ribki",
    title: "Копия А.Матиса - Золотые рыбки",
    category: "Натюрморты",
    medium: "масло,

