import './assets/styles/compiled-css/Welcome.css'

import video_bg from './assets/videos/bg-gta5-cinematic.mp4'

const Welcome = () => {
  return (
    <div className="welcome-main">
      <div className="video-bg">
        <div className="bg-gradient"></div>
        <video
          src={video_bg}
          autoPlay={true}
          loop={true}
          muted={true}
          playsInline={true}
          controls={false}
          disablePictureInPicture={true}
          controlsList="nodownload nofullscreen"
        >
        </video>
      </div>
      <div className="info-main-section">
        <span className="subtitle">Студия веб-разработки</span>
        <span className="title">Новые веб-решения только для вас</span>
        <p className="description-studio">Профессиональные решения в веб-состовляющей.<br/>Стабильная работа при любых нагрузках, индивидуальная оптимизация, никаких шаблонов.</p>
        <div className="btns-main-section">
          <button className="place-order">Оформить заказ</button>
          <button className="link-discord">
            <svg width="31" height="23" viewBox="0 0 31 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M26.26 1.92621C24.2232 1.01339 22.0731 0.365808 19.8644 0C19.5622 0.528905 19.2887 1.07308 19.0452 1.63024C16.6925 1.28319 14.3 1.28319 11.9474 1.63024C11.7037 1.07314 11.4303 0.528969 11.1282 0C8.91809 0.368897 6.76653 1.01802 4.72775 1.93099C0.680249 7.79317 -0.416965 13.5098 0.131642 19.1452C2.50196 20.8596 5.15502 22.1634 7.9755 23C8.61059 22.1638 9.17256 21.2767 9.65545 20.3482C8.73827 20.0128 7.85302 19.5991 7.00995 19.1118C7.23183 18.9542 7.44884 18.7919 7.65853 18.6344C10.1116 19.7637 12.7891 20.3493 15.4999 20.3493C18.2108 20.3493 20.8882 19.7637 23.3414 18.6344C23.5535 18.8039 23.7705 18.9662 23.9899 19.1118C23.1452 19.5999 22.2584 20.0144 21.3396 20.3506C21.8219 21.2787 22.3839 22.165 23.0195 23C25.8424 22.1668 28.4975 20.8636 30.8682 19.1476C31.5119 12.6123 29.7686 6.94822 26.26 1.92621ZM10.3504 15.6794C8.82157 15.6794 7.55856 14.3213 7.55856 12.6505C7.55856 10.9797 8.77768 9.60959 10.3455 9.60959C11.9133 9.60959 13.1665 10.9797 13.1397 12.6505C13.1129 14.3213 11.9084 15.6794 10.3504 15.6794ZM20.6495 15.6794C19.1183 15.6794 17.8602 14.3213 17.8602 12.6505C17.8602 10.9797 19.0793 9.60959 20.6495 9.60959C22.2198 9.60959 23.4633 10.9797 23.4365 12.6505C23.4096 14.3213 22.2076 15.6794 20.6495 15.6794Z" fill="white" fill-opacity="0.6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Welcome