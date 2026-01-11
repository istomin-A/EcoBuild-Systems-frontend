import style from './spoller.module.scss'
import type { SpollerType } from './type'

function Spoller({
  title,
  text
}: SpollerType) {
  return (
    <details className={style.spoller}>
      <summary className={style.wrapperButton}>
        <span className={style.button}>{title}</span>
      </summary>
      <div className={style.wrapperContent}>
        <div className={style.content}>
          {text}
        </div>
      </div>
    </details>
  )
}

export default Spoller