import { Link } from "react-router-dom"
import './assets/styles/compiled-css/Hamburger.css'

export interface IHamburger {
  isVisible: boolean;
  setIsVisible: (value: boolean) => void
}

const Hamburger = ({ isVisible, setIsVisible }: IHamburger) => {
  if (!isVisible) return null

  return(
    <>
      <div className={`hamburger ${isVisible ? 'ham-visible' : ''}`}>
        <span className="title">Patriot Studio</span>
        <ul className="list-nav">
          <Link to='/' onClick={() => setIsVisible(false)}>Главная</Link>
          <Link to='/services' onClick={() => setIsVisible(false)}>Услуги</Link>
          <Link className='to-auth-btn' to='/auth' onClick={() => setIsVisible(false)}>Авторизация</Link>
        </ul>
        <span className="closed" onClick={() => setIsVisible(false)}>↩ Вернуться</span>
      </div>
    </>
  )
}

export default Hamburger