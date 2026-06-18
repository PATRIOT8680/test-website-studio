import './assets/styles/compiled-css/Index.css'
import {useEffect, useState} from "react";

import cookie_svg from './assets/img/cookie.svg'

const Cookie = () => {
  const [isVisible, setIsVisible] = useState<boolean>(true)

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent")
    if (consent === 'accepted') setIsVisible(false)
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted')
    setIsVisible(false)
  }

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'rejected')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="cookie">
      <img src={cookie_svg} className="cookie-icon"/>
      <div className="info">
        <span className="title">Мы используем cookie в вашем браузере</span>
        <p className="description">Наш сайт использует файлы cookie для работы и сохранения ваших настроек.<br/>В них хранятся только технические данные, которые помогают сайту быстрее загружаться и запоминать ваши предпочтения. Эти данные остаются в вашем браузере и не передаются третьим лицам.</p>
      </div>
      <div className="btns-action">
        <button className="accept" onClick={handleAccept}>Принять</button>
        <button className="reject" onClick={handleReject}>Отклонить</button>
      </div>
    </div>
  )
}

export default Cookie