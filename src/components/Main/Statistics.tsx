import './assets/styles/compiled-css/Statistics.css'

const Statistics = () => {
  return (
    <div className="statistics-block">
      <div className="info-stat">
        <div className="text-column">
          <span className="title">60+</span>
          <span className="subtitle">Участников дискорд</span>
        </div>
        <div className="text-column">
          <span className="title">Десятки</span>
          <span className="subtitle">Отзывов о нашей работе</span>
        </div>
        <div className="text-column">
          <span className="title">Десятки</span>
          <span className="subtitle">выполненых заказов</span>
        </div>
      </div>

      <svg width="1920" height="330" viewBox="0 0 1920 330" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1920 0H0V330H133.5H1920V269L133.5 330L1920 239V0Z" fill="#5182FF" />
      </svg>
    </div>
  )
}

export default Statistics