import './assets/styles/compiled-css/App.css'
import './assets/styles/rest.css'
import { useEffect, useContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";

import { RootState } from "./reducers/rootReducer.ts";
import { useNotify } from "./components/All/Notify/NotifyProvider.tsx";
import { HamburgerContext } from "./hooks/HamburgerContext.tsx";

import Main from './pages/Main.tsx'
import Services from "./pages/Services.tsx";

import HeaderVisible from "./hooks/HeaderVisible";
import Reloads from "./hooks/Reloads.ts";
import Cookie from "./components/Cookie/Cookie.tsx";
import Auth from "./pages/Auth/Index.tsx";
import Hamburger from "./components/All/Hamburger.tsx";

// fonts
import './assets/fonts/Rothek/stylesheet.css'
import './assets/fonts/Montserrat/stylesheet.css'
import './assets/fonts/AcherusFeral/stylesheet.css'
import './assets/fonts/Monument Extended/stylesheet.css'
import './assets/fonts/MBF-Moonlander/stylesheet.css'

const App = () => {
  const sendNotify = useNotify()
  const sendNotifyReducer = useSelector((state: RootState) => state.sendNotifyReducer)
  const { isVisHamburger, setIsVisHamburger } = useContext(HamburgerContext)

  useEffect(() => {
    if (sendNotifyReducer) {
      sendNotify({ typeNotify: sendNotifyReducer.typeNotify, msg: sendNotifyReducer.msg, duration: sendNotifyReducer.duration, pos: sendNotifyReducer.pos })
    }
  }, [sendNotifyReducer])

  return(
    <>
      <BrowserRouter>
        <Reloads />
        { isVisHamburger && (
          <Hamburger isVisible={isVisHamburger} setIsVisible={setIsVisHamburger} />
        ) }
        <div className="container">
          <HeaderVisible isVisible={isVisHamburger} setIsVisible={setIsVisHamburger} />
          <div className="containers-page">
            <Routes>
              <Route path="/" element={ <Main /> } />
              <Route path="/services" element={ <Services /> } />
              <Route path="/auth" element={ <Auth /> } />
            </Routes>
            <Cookie />
          </div>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App