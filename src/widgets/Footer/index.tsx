import Logo from '@/shared/ui/Logo'
import style from './footer.module.scss'

function Footer() {
  return (
    <footer className={style.footer}>
      <div className={`${style.footerTop} _container`}>
        <div className={style.footerWrapper}>
          <div className={style.footerInner}>
            <div>
              <Logo zIndex='10' />
            </div>
            <p className={`${style.footerText} ${style.footerTextWidht}`}>
              У компанії «EcoBuild Systems» ми розуміємо важливість пошуку надійного партнера для ваших будівельних проектів.
            </p>
          </div>
          <div className={style.footerInner}>
            <h4 className={style.footerTitle}>Меню</h4>
            <nav className={style.footerMenu}>
              <ul className={style.footerList}>
                <li className={style.footerItem}><a href="/" className={style.footerLink}>Головна</a></li>
                <li className={style.footerItem}><a href="/projects" className={style.footerLink}>Проєкти</a></li>
              </ul>
            </nav>
          </div>
          <div className={style.footerInner}>
            <h4 className={style.footerTitle}>Контактна інформація</h4>
            <address className={style.footerMenu}>
              <ul className={style.footerList}>
                <li className={style.footerText}>м. Харків</li>
                <li className={style.footerItem}><a href="mailto:ivankolecnik19@gmail.com" className={style.footerLink}>ivankolecnik19@gmail.com</a></li>
                <li className={style.footerItem}><a href="tel:+380997649159" className={style.footerLink}>+380 (99) 764-91-59</a></li>
              </ul>
            </address>
          </div>
        </div>
      </div>
      <div className={`${style.footerBottom} _container`}>
        <p className={style.footerText}>© Авторське право 2025 EcoBuild Systems, усі права захищено.</p>
      </div>
    </footer>
  )
}

export default Footer