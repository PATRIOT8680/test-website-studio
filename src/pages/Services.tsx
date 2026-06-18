import './assets/styles/compiled-css/Services.css'
import { services } from "./assets/config/services.ts";

import ServiceCard, { IServiceCard } from "../components/Services/ServiceCard.tsx";

const Services = () => {
  return (
    <div className="services-page">
      { services.map((service: IServiceCard, idx: number) => (
        <ServiceCard
          keyService={service.keyService}
          title={service.title}
          description={service.description}
          stack={service.stack}
          price={service.price}
          key={idx}
        />
      )) }
    </div>
  )
}

export default Services