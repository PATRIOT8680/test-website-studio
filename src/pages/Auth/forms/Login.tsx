import { useState } from "react";
import { IForm } from "../Index.tsx";

import Input from "../components/Input.tsx";
import Button from "../components/Button.tsx";

const Login = ({ setActiveForm }: IForm) => {
  const [login, setLogin] = useState<string>('')
  const [password, setPassword] = useState<string>('')

  const validateLogin = (login: string): boolean => {
    if (!login || login.length < 4) {
      return false
    }

    if (login.includes('@')) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(login)
    }

    return login.length >= 4 && login.length <= 25
  }

  const handleAuth = () => {
    if (!login || !password) {
      window.App.sendNotifyReducer.sendNotify('err', 'Поля ввода не могут быть пустыми!', 3000, 'top')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (login.includes('@') && !emailRegex.test(login)) {
      window.App.sendNotifyReducer.sendNotify('err', 'Некорректный email', 3000, 'top')
      return
    }

    if (login.length < 4) {
      window.App.sendNotifyReducer.sendNotify('err', 'Логин должен содержать не менее 4 символов!', 3500, 'top')
      return
    }

    if (login.length > 25) {
      window.App.sendNotifyReducer.sendNotify('err', 'Логин должен содержать не более 25 символов!', 3500, 'top')
      return
    }

    if (password.length < 6) {
      window.App.sendNotifyReducer.sendNotify('err', 'Пароль должен сожержать не менее 6 символов!', 3500, 'top')
      return
    }

    if (password.length > 30) {
      window.App.sendNotifyReducer.sendNotify('err', 'Пароль должен сожержать более 30 символов!', 3500, 'top')
      return
    }

    try {
      window.App.sendNotifyReducer.sendNotify('success', 'Успешная авторизация!', 3000, 'top')
    } catch (e) {
      console.error(`[AUTH] Ошибка авторизации: ${e}`)
    }
  }

  return (
    <form className="form-auth login">
      <header className="header-form">
        <span className="name-form">Авторизация</span>
        <p className="subtitle">Войдите в существующий аккаунт, чтобы получить доступ к закрытому контенту</p>
      </header>
      <div className="inputs-section">
        <Input
          type='text'
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          placeholder='Логин / Email'
          maxLength={30}
          isValid={validateLogin(login)}
        />
        <Input
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder='Пароль'
          maxLength={30}
        />
      </div>
      <Button
        name='Авторизоваться'
        onClick={handleAuth}
      />
      <div className="section-to-register">
        <span>Нет аккаунта?</span>
        <span className="link" onClick={() => setActiveForm('register')}>Зарегистрируйтесь</span>
      </div>
    </form>
  )
}

export default Login