import './assets/styles/compiled-css/Footer.css'
import {Link} from "react-router-dom";

const Footer = () => {
  return (
    <div className="footer">
      <div className="left-elmnts">
        <span className="name-studio">Patriot studio</span>
        <span className="creator">Сайт разработан студией “patriot studio” (by patriot)</span>
        <span className="author">© PATRIOT STUDIO, 2023-2026</span>
      </div>
      <div className="right-elmnts">
        <ul className="list-links">
          <Link className="link-to-page" to='/services'>Услуги</Link>
          <Link className="link-to-page" to='/auth'>Авторизация / регистрация</Link>
        </ul>
        <span className="warning-rights">All rights reserved. The site was created by PATRIOT STUDIO (patriot4543)</span>
      </div>
    </div>
  )
}

export default Footer