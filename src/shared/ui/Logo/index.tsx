import style from './logo.module.scss'
import type { LogoType } from './Logo.type'

function Logo({ zIndex }: LogoType) {
  return (
    <a
      href="/"
      className={style.logo}
      style={{ position: 'relative', zIndex: zIndex ?? 22 }}
    >
      <span>EcoBuild</span>
      <span className={style.twoPart}>Systems</span>
    </a >
  )
}

export default Logo