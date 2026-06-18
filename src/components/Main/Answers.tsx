import './assets/styles/compiled-css/Answers.css'
import { useRef, useState } from "react";
import { handleMouseMove, handleMouseLeave } from "../../modules/hoverEffect.ts";

import NameSection from "./NameSection.tsx";

const Answers = () => {
  const [openedAnswer, setOpenedAnswer] = useState<number | null>(null)
  const answersRef = useRef<{ [key: string]: HTMLDivElement | null }>({})

  const answersConfig = [
    {
      question: 'Чем занимается студия?',
      answer: 'Студия PATRIOT STUDIO занимается веб-разработкой сайтов, а также создает интерфейсы для серверов игры GTA V, используя React, JS, HTML, SASS, CSS. Работаем мы по большей части с Frontend разработкой.'
    },
    {
      question: 'Как происходит оплата?',
      answer: 'С незнакомых заказчиков мы берём предоплату в 50%, после завершения заказа берём остальные 50%. Для знакомых / премиум покупателей оплата происходит после завершения заказа. В первом и втором случае принимается оплата, после отправляется работа'
    },
    {
      question: 'Почему так мало отзывов?',
      answer: 'PATRIOT STUDIO находится в стадии развития. Со временем количество отзывов будет увеличиваться, а студия будет разрастаться. Если вы являетесь заказчиком, то не забудьте оставить отзыв.'
    },
    {
      question: 'Кто занимается разработкой?',
      answer: 'Принимает заказы и занимается разработкой один человек - PATRIOT. Поэтому объём заказа велик - то его выполнение может занять большое количество времени.'
    },
    {
      question: 'Как мне сделать заказ?',
      answer: 'Сделать заказ вы можете на этом сайте, перейдя на страницу “Услуги”. Выбрав определённую услугу, опишите свой тикет и ожидайте обновление статуса заказа. В свободное время мы напишем вам в Discord.'
    },
    {
      question: 'Как мне выложить ресурс?',
      answer: 'Чтобы выложить свой ресурс, вам надо зайти в официальный дискорд студии (https://discord.gg/Ev5JVBE28P) и выложить свой ресурс (желательно на GitHub) в канал #готовые-работы. После обработки ресурса, мы выложим его на сайт.'
    },
  ]

  const handleToggleAnswer = (idx: number) => {
    if (idx === openedAnswer) return setOpenedAnswer(null)
    setOpenedAnswer(idx)
  }

  return (
    <div className="answers-section">
      <NameSection name='Ответы на вопросы' />
      <ul className="list-answers">
        {answersConfig.map((item, idx) => (
          <div
            className={`item-answer ${idx === openedAnswer ? 'opened' : ''}`}
            key={idx}
            onClick={() => handleToggleAnswer(idx)}
            ref={(el) => { answersRef.current[item.question] = el }}
            style={{ transition: 'all 0.3s ease-out' }}
            onMouseMove={(e) => handleMouseMove(e, answersRef, item.question)}
            onMouseLeave={() => handleMouseLeave(item.question, answersRef)}
          >
            <header>
              <span className="question">{item.question}</span>
              <svg width="23" height="20" viewBox="0 0 23 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.0002 16.0003C22.1048 16.0003 23.0002 16.8957 23.0002 18.0003C22.9999 19.1047 22.1046 20.0003 21.0002 20.0003H2.00019C0.895788 20.0003 0.00045836 19.1047 0.00019452 18.0003C0.00019452 16.8957 0.895625 16.0003 2.00019 16.0003H21.0002Z" fill="white"/>
                <path d="M19.5783 0.593089C20.3553 -0.191957 21.6223 -0.198481 22.4074 0.57844C23.1922 1.35542 23.1989 2.62252 22.4221 3.40754L12.9221 13.0072C12.5464 13.3866 12.0341 13.5999 11.5002 13.5999C10.9662 13.5999 10.454 13.3866 10.0783 13.0072L0.578319 3.40754C-0.198522 2.62252 -0.191835 1.35542 0.592968 0.57844C1.37807 -0.198481 2.64511 -0.191957 3.42207 0.593089L11.5002 8.75618L19.5783 0.593089Z" fill="white"/>
              </svg>
            </header>
            <span className="answer">{item.answer}</span>
          </div>
        ))}
      </ul>
    </div>
  )
}

export default Answers