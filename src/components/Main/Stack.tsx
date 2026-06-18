import './assets/styles/compiled-css/Stack.css'
import { useState, useRef } from "react";
import { handleMouseMove, handleMouseLeave } from "../../modules/hoverEffect.ts";

import NameSection from "./NameSection.tsx";

const Stack = () => {
  const [hoveredCard, setHoveredCard] = useState<string>('')
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

  const stackConfig = [
    {
      key: 'react', name: 'React JS', side: 'Frontend',
      description: 'JavaScript-библиотека с открытым исходным кодом для разработки пользовательских интерфейсов.'
    },
    {
      key: 'ts', name: 'Typescript', side: 'Front & Back',
      description: 'Язык программирования, позиционирующийся как средство разработки веб-приложений, расширяющее возможности JavaScript.'
    },
    {
      key: 'js', name: 'Javascript', side: 'Front & Back',
      description: 'Язык программирования, который позволяет создавать динамически обновляемый контент, управлять мультимедиа и другое.'
    },
    {
      key: 'html', name: 'HTML', side: 'Frontend',
      description: 'Язык гипертекстовой разметки сайта, помогающий структурировать содержание каждой веб-страницы.'
    },
    {
      key: 'sass', name: 'SASS', side: 'Frontend',
      description: 'Метаязык на основе CSS, предназначенный для увеличения уровня абстракции CSS-кода и упрощения файлов каскадных таблиц стилей.'
    },
    {
      key: 'css', name: 'CSS', side: 'Frontend',
      description: 'Формальный язык декорирования и описания внешнего вида веб-страницы, написанного с использованием языка разметки.'
    },
    {
      key: 'redux', name: 'Redux', side: 'Frontend',
      description: 'Библиотека для JavaScript и TS с открытым исходным кодом, предназначенная для управления состоянием приложения.'
    },
    {
      key: 'mysql', name: 'MySQL', side: 'Database',
      description: 'Реляционная система управления базами данных (СУБД), которая распространяется как свободное программное обеспечение.'
    },
    {
      key: 'nodejs', name: 'Node.JS', side: 'Backend',
      description: 'Платформа с открытым исходным кодом для работы с языком JavaScript, построенная на движке Chrome V8.'
    },
  ]

  return (
    <div className="stack-section">
      <NameSection name='Используемый стек' />
      <ul className="list-cards">
        {stackConfig.map((card, idx) => (
          <div
            key={idx}
            ref={(el) => { cardRefs.current[card.key] = el }}
            className="card-stack"
            style={{ transition: 'all 0.3s ease-out' }}
            onMouseEnter={() => setHoveredCard(card.key)}
            onMouseMove={(e) => handleMouseMove(e, cardRefs, card.key)}
            onMouseLeave={() => {
              handleMouseLeave(card.key, cardRefs)
              setHoveredCard('')
            }}
          >
            {hoveredCard === card.key && (
              <svg className='blur-hovered' width="151" height="151" viewBox="0 0 151 151" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="75.5" cy="75.5" r="75.5" fill="#365FF1" fillOpacity="0.5"/>
              </svg>
            )}
            <header className="header-stack">
              <div className="icon-block" id={card.key}>
                <img src={`assets/img/stack/${card.key}.svg`} />
                <div className="shadow-bg"></div>
              </div>
              <div className="text-block">
                <span className="title">{card.name}</span>
                <span className="subtitle">{card.side}</span>
              </div>
            </header>
            <p className="description">{card.description}</p>
          </div>
        ))}
      </ul>
    </div>
  )
}

export default Stack