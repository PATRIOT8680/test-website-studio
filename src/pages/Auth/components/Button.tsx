import './assets/styles/compiled-css/Button.css'

interface IButton {
  name: string,
  onClick: () => void
}

const Button = ({ name, onClick }: IButton) => {
  return (
    <button
      className="btn-main"
      type='button'
      onClick={onClick}
    >
      { name }
    </button>
  )
}

export default Button