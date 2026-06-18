import './assets/styles/compiled-css/Index.css'
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import Login from "./forms/Login.tsx";
import Register from "./forms/Register.tsx";
import Recovery from "./forms/Recovery.tsx";

export interface IForm {
  setActiveForm: (form: string) => void
}

const Auth = () => {
  const [activeForm, setActiveForm] = useState<string>('login')

  const getCurrentForm = () => {
    switch (activeForm) {
      case 'login':
        return <Login setActiveForm={setActiveForm} />
      case 'register':
        return <Register setActiveForm={setActiveForm} />
      case 'recovery':
        return <Recovery />
    }
  }

  useEffect(() => {
    document.querySelector('.containers-page')?.classList.add('auth-mode')

    return () => {
      document.querySelector('.containers-page')?.classList.remove('auth-mode')
    }
  }, [])

  return (
    <div className="auth-page">
      {getCurrentForm()}
      <Link to='/' className='back-to-main'>↩  Вернуться на главную</Link>
      <img
        className='bg-img-auth'
        src={`assets/img/auth/${activeForm}.png`}
        key={activeForm}
      />
    </div>
  )
}

export default Auth