import './assets/styles/compiled-css/Header.css'
import { Link } from "react-router-dom";
import { useState } from "react";
import { IHamburger } from "./Hamburger.tsx";

import logo_svg from './assets/img/logo.svg'
import hamburger_svg from './assets/img/hamburger.svg'

const Header = ({ isVisible, setIsVisible }: IHamburger) => {
  const [page, setPage] = useState<string>('main')

  return(
    <>
      <header className="header">
        <Link to='/' onClick={()=> setPage('main')}><img src={logo_svg} className="logo"/></Link>
        <ul className="nav-list">
          <Link to='/' className="nav-btn" onClick={()=> setPage('main')}>
            { page === 'main' ? <span>Главная<hr/></span> : <>Главная</> }
          </Link>
          <Link to='/services' className="nav-btn" onClick={()=> setPage('services')}>
            { page === 'services' ? <span>Услуги<hr/></span> : <>Услуги</> }
          </Link>
        </ul>
        <Link
          to='/auth' className="btn-sign_up"
          onClick={()=> setPage('auth')}
        >
          Регистрация
        </Link>
        <div className="burger-menu-block" onClick={() => setIsVisible(!isVisible)}>
          <img src={hamburger_svg} />
        </div>
      </header>
    </>
  )
}

export default Header