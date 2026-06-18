import './assets/styles/compiled-css/ServiceCard.css'
import { useState } from "react";
import { formatedPrice } from "../../modules/formatedPrice.ts";

import ModalOrder from "./ModalOrder.tsx";

export interface IServiceCard {
  keyService: string,
  title: string,
  description: string,
  stack: string[],
  price: number,
}

const ServiceCard = ({ keyService, title, description, stack, price }: IServiceCard) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  return (
    <>
      <div className="service-card">
        <div className="img-container">
          <img className='img-service' src={`assets/img/services/${keyService}.png`} />
        </div>
        <div className="block-info">
          <span className="name">{title}</span>
          <p className="description">{description}</p>
          <ul className="stack-list">
            {stack.map((item, idx) => (
              <span className={`item-stack ${item}`} key={idx}>{item}</span>
            ))}
          </ul>
          <div className="start-price">
            <span className="subtitle">Стартовая цена</span>
            <span className="price">{formatedPrice(price)} ₽</span>
          </div>
          <button className="order-btn" onClick={openModal}>Заказать</button>
        </div>
      </div>
      <ModalOrder
        isOpen={isModalOpen}
        onClose={closeModal}
        selectedService={keyService}
      />
    </>
  )
}

export default ServiceCard