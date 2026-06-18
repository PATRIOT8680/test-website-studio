import './assets/styles/compiled-css/MiniTitle.css'

interface IMiniTitle {
  title: string,
  subtitle: string
}

const MiniTitle = ({ title, subtitle }: IMiniTitle) => {
  return (
    <div className="mini-title">
      <span className="title">{ title }</span>
      <span className="subtitle">{ subtitle }</span>
    </div>
  )
}

export default MiniTitle