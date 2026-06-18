import './assets/styles/compiled-css/SocialMedia.css'
import { Link } from "react-router-dom";

import MiniTitle from "./MiniTitle.tsx";

const SocialMedia = () => {
  const socialMedia = [
    { name: 'discord', link: 'https://img-webcalypt.ru/storage/memes/104773/20256/EUnCEgCB7eu9xzd0IfOiq3X8R8GtkUbl2MKt2frLrmMhj41mljNffscKNwKv2WG9zVOZwBkgtXMN7OU16giPRVyR57RaSV2pilwEEJ3nEBOKLpm7vVwAxUC97K9cZZBI.jpeg' },
    { name: 'vk', link: 'https://img-webcalypt.ru/storage/memes/104773/20256/EUnCEgCB7eu9xzd0IfOiq3X8R8GtkUbl2MKt2frLrmMhj41mljNffscKNwKv2WG9zVOZwBkgtXMN7OU16giPRVyR57RaSV2pilwEEJ3nEBOKLpm7vVwAxUC97K9cZZBI.jpeg' },
    { name: 'telegram', link: 'https://img-webcalypt.ru/storage/memes/104773/20256/EUnCEgCB7eu9xzd0IfOiq3X8R8GtkUbl2MKt2frLrmMhj41mljNffscKNwKv2WG9zVOZwBkgtXMN7OU16giPRVyR57RaSV2pilwEEJ3nEBOKLpm7vVwAxUC97K9cZZBI.jpeg' },
    { name: 'boosty', link: 'https://img-webcalypt.ru/storage/memes/104773/20256/EUnCEgCB7eu9xzd0IfOiq3X8R8GtkUbl2MKt2frLrmMhj41mljNffscKNwKv2WG9zVOZwBkgtXMN7OU16giPRVyR57RaSV2pilwEEJ3nEBOKLpm7vVwAxUC97K9cZZBI.jpeg' },
  ]

  return (
    <div className="social-media">
      <MiniTitle
        title='Будь в известности'
        subtitle='Читай актуальные посты о нашей WEB студии'
      />
      <ul className="blocks-smedia">
        { socialMedia.map((social, idx) => (
          <Link className={`social ${social.name}`} to={social.link} key={idx}>
            <div className="bg-social"></div>
            <img className='bg-img' src={`assets/img/social-media/bg-${social.name}.png`} />
            <img className="svg-social" src={`assets/img/social-media/${social.name}.svg`} />
          </Link>
        )) }
      </ul>
    </div>
  )
}

export default SocialMedia