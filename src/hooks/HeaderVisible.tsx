import { useLocation } from "react-router-dom";
import { IHamburger } from "../components/All/Hamburger.tsx";

import Header from "../components/All/Header";

const HeaderVisible = ({ isVisible, setIsVisible }: IHamburger) => {
  const location = useLocation()
  const ignorePages = ['/404', '/auth']

  if (ignorePages.includes(location.pathname)) return null

  return <Header isVisible={isVisible} setIsVisible={setIsVisible} />
}

export default HeaderVisible