import './assets/styles/compiled-css/UsefulInfo.css'

import MiniTitle from "./MiniTitle.tsx";

import to_link from './assets/img/to-link.svg'
import {Link} from "react-router-dom";

const UsefulInfo = () => {
  const blocksInfo = [
    {
      key: 'makingOrder',
      title: 'Оформление заказа',
      subtitle: 'Посмотрите пост в группе ВКонтакте, в котором рассказывается, как правильно оформить заказ в нашей студии',
      link: 'https://i.ytimg.com/vi/aWMOID12Xt0/maxresdefault.jpg'
    },
    {
      key: 'customerReviews',
      title: 'Отзывы заказчиков',
      subtitle: 'В нашем официальном Discord канале можно просмотреть отзывы, которые оставили реальные покупатели',
      link: 'https://ir.ozone.ru/s3/multimedia-o/6623232252.jpg'
    }
  ]

  return (
    <div className="useful-info">
      <MiniTitle
        title='Полезная информация'
        subtitle='Вы можете перейти к оформлению заказа и посмотреть, как правильно оформить заказ'
      />
      <ul className="list-useful">
        { blocksInfo.map((item, idx) => (
          <li className="item-useful" key={idx}>
            <img className='avatar' src={`./assets/img/useful-info/${item.key}.png`} />
            <div className="text-block">
              <span className="title">{item.title}</span>
              <span className="subtitle">{item.subtitle}</span>
            </div>
            <Link className="btn-to-link" to={item.link}>
              <img src={to_link} />
            </Link>
          </li>
        )) }
      </ul>
    </div>
  )
}

export default UsefulInfo