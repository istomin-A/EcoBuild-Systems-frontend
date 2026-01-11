import ButtonMain from '@/shared/ui/ButtonMain'
import style from './intro.module.scss'

import introImage from '@/shared/images/intro.jpg'
import groupEllipseSVG from '@/shared/images/group-ellipse.svg'

function Intro() {
  return (
    <div className={style.intro}>
      <div className={`${style.wrapper} _container`}>
        <div className={style.inner}>
          <h2 className={style.supTitle}>Найкращий вибір</h2>
          <h1 className={style.title}>Ласкаво просимо до EcoBuild Systems</h1>
          <p className={style.text}>
            Ласкаво просимо до EcoBuild Systems, найкращого вибору
            для всіх ваших будівельних та ремонтних потреб.
            Маючи багаторічний досвід та прагнення досконалості, ми забезпечуємо високоякісні,
            своєчасні та бюджетні результати, адаптовані до вашого бачення.
            Якщо ви хочете співпрацювати з найкращим генеральним підрядником у Харкові,
            запишіться до нас сьогодні!
          </p>
          <div>
            <ButtonMain link='tel:+380997649159'>+380 (99) 764-91-59</ButtonMain>
          </div>
        </div>
        <div className={style.innerImg}>
          <img className={style.image} src={introImage} alt="intro image" width="650" height="490" />
        </div>
      </div>
      <img className={style.svgBg} src={groupEllipseSVG} alt="" width="640" height="640" />
    </div>
  )
}

export default Intro