import { useState } from "react";
import { IForm } from "../Index.tsx";

import Input from "../components/Input.tsx";
import Button from "../components/Button.tsx";

const Register = ({ setActiveForm }: IForm) => {
  const [login, setLogin] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [repeatPassword, setRepeatPassword] = useState<string>('')

  const validateLogin = (login: string): boolean => {
    if (!login || login.length < 4) {
      return false;
    }

    return login.length >= 4 && login.length <= 25;
  }

  const validateEmail = (email: string): boolean => {
    if (!email || email.length < 4) {
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)

    return email.length >= 4 && email.length <= 25
  }

  const handleRegister = () => {
    if (login.length < 4) {
      window.App.sendNotifyReducer.sendNotify('err', 'Логин должен содержать не менее 4 символов!', 5000, 'top')
      return
    }

    if (login.length > 25) {
      window.App.sendNotifyReducer.sendNotify('err', 'Логин должен содержать не более 25 символов!', 5000, 'top')
      return
    }

    const latinRegex = /^[A-Za-z0-9]+$/
    if (!latinRegex.test(login)) {
      window.App.sendNotifyReducer.sendNotify('err', 'Логин должен содержать только латиницу!', 5000, 'top')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      window.App.sendNotifyReducer.sendNotify('err', 'Неправильный формат Email!', 4000, 'top')
      return
    }

    if (password.length < 6) {
      window.App.sendNotifyReducer.sendNotify('err', 'Пароль не должен сожержать не менее 6 символов!', 5000, 'top')
      return
    }

    if (password.length > 30) {
      window.App.sendNotifyReducer.sendNotify('err', 'Пароль не должен сожержать более 30 символов!', 5000, 'top')
      return
    }

    if (password.toLocaleLowerCase() !== repeatPassword.toLocaleLowerCase()) {
      window.App.sendNotifyReducer.sendNotify('err', 'Пароли не совпадают!', 4000, 'top')
      return
    }

    try {
      window.App.sendNotifyReducer.sendNotify('success', `${login}, вы успешно зарегистрировались!`, 4000, 'top')
    } catch (e) {
      window.App.sendNotifyReducer.sendNotify('err', `Ошибка при регистрации: ${e}`, 4000, 'top')
    }
  }

  return (
    <form className="form-auth register">
      <header className="header-form">
        <span className="name-form">Регистрация</span>
        <p className="subtitle">Если вы ещё не создали аккаунт на нашем сайте, то зарегистрируйтесь, чтобы получить доступ к закрытому контенту</p>
      </header>
      <div className="inputs-section">
        <Input
          type='text'
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          placeholder='Логин'
          maxLength={30}
          isValid={validateLogin(login)}
        />
        <Input
          type='text'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder='Email'
          maxLength={30}
          isValid={validateEmail(email)}
        />
        <Input
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder='Пароль'
          maxLength={30}
        />
        <Input
          type='password'
          value={repeatPassword}
          onChange={(e) => setRepeatPassword(e.target.value)}
          placeholder='Повторите пароль'
          maxLength={30}
        />
      </div>
      <Button
        name='Зарегистрироваться'
        onClick={handleRegister}
      />
      <div className="section-to-register">
        <span>Есть аккаунт?</span>
        <span className="link" onClick={() => setActiveForm('login')}>Авторизуйтесь</span>
      </div>
    </form>
  )
}

export default Register