import { IServiceCard } from "../../../components/Services/ServiceCard.tsx";

export const services: IServiceCard[] = [
  {
    keyService: 'one-page-react',
    title: 'Одностраничный сайт на React',
    description: 'Сайт-визитка для вашего бизнеса / проекта, который состоит из одной страницы',
    stack: ['react', 'ts', 'sass', 'css'],
    price: 12000,
  },
  {
    keyService: 'one-page-html',
    title: 'Одностраничный сайт на HTML',
    description: 'Сайт-визитка для вашего бизнеса / проекта, который состоит из одной страницы',
    stack: ['html', 'sass', 'css'],
    price: 7000,
  },
  {
    keyService: 'multi-page-react',
    title: 'Многостраничный сайт на React',
    description: 'Сайт, который состоит из нескольких страниц с функционалом',
    stack: ['react', 'ts', 'sass', 'css'],
    price: 45000,
  },
  {
    keyService: 'design-one-page',
    title: 'Дизайн одностраничного сайта',
    description: 'Оформление для вашего одностраничного сайта',
    stack: ['figma'],
    price: 5000,
  },
  {
    keyService: 'design-multi-page',
    title: 'Дизайн многостраничного сайта',
    description: 'Оформление для вашего многостраничного сайта',
    stack: ['figma'],
    price: 10000,
  },
  {
    keyService: 'interface-react',
    title: 'Интерфейс для GTA V на React',
    description: 'Интерфейс для вашего сервера, который базируется на игре GTA V',
    stack: ['react', 'ts', 'sass', 'css'],
    price: 2000,
  },
  {
    keyService: 'interface-html',
    title: 'Интерфейс для GTA V на HTML',
    description: 'Сайт, который состоит из нескольких страниц с функционалом. Дизайн не входит в стоимость',
    stack: ['html', 'sass', 'css'],
    price: 1500,
  },
  {
    keyService: 'design-interface',
    title: 'Дизайн интерфейса для GTA V',
    description: 'Оформление для вашего одностраничного сайта',
    stack: ['figma'],
    price: 1000,
  },
]