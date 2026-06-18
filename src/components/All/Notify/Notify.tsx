import { FC, useRef, useState, useEffect } from 'react'
import { TypeNotify, TypePos } from '../../../actions/notify.ts'
import './assets/styles/compiled-css/Notify.css'

interface INotification {
  id: string,
  typeNotify: TypeNotify,
  msg: string,
  dispatch: React.Dispatch<{ type: "REMOVE_NOTIFY"; id: string }>,
  duration: number,
  pos: TypePos
}

const Notify: FC<INotification> = ({ id, typeNotify, msg, dispatch, duration }) => {
  const [exit, setExit] = useState<boolean>(false)
  const exitTimeout = useRef<number | undefined>(undefined)
  const timer = useRef<number | undefined>(undefined)
  const remainingTime = useRef<number>(duration)
  const startTime = useRef<number>(Date.now())

  useEffect(() => {
    if (!msg) return
    handleStartTimer()

    return () => {
      if (timer.current) clearTimeout(timer.current)
      if (exitTimeout.current) clearTimeout(exitTimeout.current)
    }
  }, [msg])

  const handleStartTimer = () => {
    startTime.current = Date.now()
    
    clearTimeout(timer.current)
    clearTimeout(exitTimeout.current)
    
    timer.current = setTimeout(() => {
      handleCloseNotify()
    }, remainingTime.current)
  }

  const handleStopTimer = () => {
    clearTimeout(timer.current)
    clearTimeout(exitTimeout.current)

    const elapsed = Date.now() - startTime.current
    remainingTime.current = remainingTime.current - elapsed
  }

  const handleCloseNotify = () => {
    setExit(true)
    exitTimeout.current = setTimeout(() => {
      dispatch({ type: 'REMOVE_NOTIFY', id })
    }, 500)
  }

  if (!msg) return null

  return(
    <>
      <div
        className={`notify-item ${exit ? 'exit' : ''}`}
        id={typeNotify}
        onClick={handleCloseNotify}
        onMouseEnter={handleStopTimer}
        onMouseLeave={handleStartTimer}
      >
        <div className="block-notify">
          <div className="left-line"></div>
          <span className="text">{msg}</span>
        </div>
      </div>
    </>
  )
}

export default Notify