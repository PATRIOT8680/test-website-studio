import './assets/styles/compiled-css/NameSection.css'

const NameSection = ({ name }: { name: string }) => {
  return (
    <header className="name-section">
      <span className="text">{ name }</span>
      <div className="bg-rectangle"></div>
    </header>
  )
}

export default NameSection