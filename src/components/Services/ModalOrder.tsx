import './assets/styles/compiled-css/ModalOrder.css'
import { useState } from "react";
import { services } from "../../pages/assets/config/services.ts";

import Input from "../../pages/Auth/components/Input.tsx";

interface IModalOrder {
  isOpen: boolean
  onClose: () => void
  selectedService: string
}

const ModalOrder = ({ isOpen, onClose, selectedService }: IModalOrder) => {
  const [selectedServiceKey, setSelectedServiceKey] = useState<string>(selectedService)
  const [openedList, setOpenedList] = useState<boolean>(false)
  const [descriptionOrder, setDescriptionOrder] = useState<string>('')
  const [discord, setDiscord] = useState<string>('')
  const [vk, setVk] = useState<string>('')

  const currentService = services.find(s => s.keyService === selectedServiceKey)
  const filteredServices = services.filter(s => s.keyService !== selectedServiceKey)

  const handleSelectService = (key: string) => {
    setSelectedServiceKey(key)
    setOpenedList(false)
  }

  const handlePlaceOrder = () => {
    if (!descriptionOrder || !discord || !vk) {
      window.App.sendNotifyReducer.sendNotify('err', 'Все поля должны быть заполнены!', 3500, 'top')
      return
    }

    if (descriptionOrder.length < 50) {
      window.App.sendNotifyReducer.sendNotify('warning', 'Опишите заказ более подробно!', 3500, 'top')
      return
    }

    if (discord.length < 2) {
      window.App.sendNotifyReducer.sendNotify('err', 'Неправильный формат Discord - никнейма!', 3500, 'top')
      return
    }

    if (vk.length < 5) {
      window.App.sendNotifyReducer.sendNotify('err', 'Неправильный формат VK - никнейма / ссылки!', 3500, 'top')
      return
    }

    try {
      window.App.sendNotifyReducer.sendNotify('success', 'Вы успешно оформили заказ! Следите за соц.сетями, мы с вами свяжемся', 5000, 'top')
    } catch (e) {
      window.App.sendNotifyReducer.sendNotify('err', `Ошибка при оформлении заказа: ${e}`, 4000, 'top')
    }
  }

  if (!isOpen) return null

  return (
    <form className="modal-order">
      <header className="header-modal">
        <span className="title">Оформление заказа</span>
        <span className="close-btn" onClick={onClose}>X</span>
      </header>
      <div className="select-section">
        <div className="selected-service" onClick={() => setOpenedList(!openedList)}>
          <span className="name">{currentService?.title}</span>
          <svg className={`arrow ${openedList ? 'opened' : ''}`} width="23" height="20" viewBox="0 0 23 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21.0002 16.0003C22.1048 16.0003 23.0002 16.8957 23.0002 18.0003C22.9999 19.1047 22.1046 20.0003 21.0002 20.0003H2.00019C0.895788 20.0003 0.00045836 19.1047 0.00019452 18.0003C0.00019452 16.8957 0.895625 16.0003 2.00019 16.0003H21.0002Z" fill="white"/>
            <path d="M19.5783 0.593089C20.3553 -0.191957 21.6223 -0.198481 22.4074 0.57844C23.1922 1.35542 23.1989 2.62252 22.4221 3.40754L12.9221 13.0072C12.5464 13.3866 12.0341 13.5999 11.5002 13.5999C10.9662 13.5999 10.454 13.3866 10.0783 13.0072L0.578319 3.40754C-0.198522 2.62252 -0.191835 1.35542 0.592968 0.57844C1.37807 -0.198481 2.64511 -0.191957 3.42207 0.593089L11.5002 8.75618L19.5783 0.593089Z" fill="white"/>
          </svg>
        </div>
        { openedList && (
          <ul className="list-services">
            { filteredServices.map((service, idx) => (
              <li
                className="item-service"
                onClick={() => handleSelectService(service.keyService)}
                key={idx}
              >
                {service.title}
              </li>
            )) }
          </ul>
        ) }
      </div>
      <textarea
        rows={7}
        className="description-order"
        placeholder='Напишите подробное описание вашего заказа...'
        value={descriptionOrder}
        onChange={(e) => setDescriptionOrder(e.target.value)}
      />
      <div className="social-links">
        <Input
          type='text'
          value={discord}
          onChange={(e) => setDiscord(e.target.value)}
          placeholder='Ваш Discord'
          maxLength={50}
        />
        <Input
          type='text'
          value={vk}
          onChange={(e) => setVk(e.target.value)}
          placeholder='Ваш VK'
          maxLength={50}
        />
      </div>
      <button
        className="btn-order"
        type='button'
        onClick={handlePlaceOrder}
      >
        Оформить заказ
      </button>
    </form>
  )
}

export default ModalOrder