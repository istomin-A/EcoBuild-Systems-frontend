import { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";
import { UsersAPI } from "@/store";

import Logo from '@/shared/ui/Logo'
import ButtonMain from '@/shared/ui/ButtonMain'
import Burger from '@/shared/ui/Burger'
import style from './header.module.scss'
import { menuItems } from './constants'
import type { MenuItem } from './header.type'
import type { TokenInfo } from '@/processes/auth/AuthWrapper/AuthWrapper.type'

function Header() {
  const [openBurger, setOpenBurger] = useState<boolean>(false)
  const [infoToken, setInfoToken] = useState<TokenInfo>({});
  const navigate = useNavigate();

  const handleNavigation = (path: string) => navigate(path);
  const token = sessionStorage.getItem("token")

  useEffect(() => {
    if (openBurger) {
      document.body.classList.add('_lock');
    } else {
      document.body.classList.remove('_lock');
    }

    return () => document.body.classList.remove('_lock');
  }, [openBurger])

  useEffect(() => {
    const token = sessionStorage.getItem("token");

    if (!token) return;

    UsersAPI.verify(token)
      .then((token) => setInfoToken(token))
      .catch(error => {
        console.error('Verification failed:', error);
      })
  }, [navigate, sessionStorage.getItem("token")])

  const handleClick = (item: MenuItem) => {
    if (item.path) {
      handleNavigation(item.path);
    } else if (item.link) {
      window.location.href = item.link;
    }
  }

  const logout = () => {
    sessionStorage.removeItem('token')
    navigate('/login')
  }

  const loginDashboard = (
    <>
      {
        menuItems.map((item) => (
          item.close && infoToken ?
            <ButtonMain
              link={item.path}
              onClick={() => handleClick(item)}
              key={item.label}
            >{item.icon ? <item.icon className={style.icon} /> : item.label}</ButtonMain>
            : null
        ))
      }
      <ButtonMain onClick={logout}>Вийти</ButtonMain>
    </>
  )

  return (
    <header className={style.header}>
      <div className={`${style.headerWrapper} _container`}>
        <Logo />

        <div className={openBurger ? `${style.menuWrapper} ${style._active}` : style.menuWrapper}>
          <nav className={style.menu}>
            <ul className={style.menuList}>
              <li className={style.menuItem}><a href="/" className={style.menuLink}>Головна</a></li>
              <li className={style.menuItem}><a href="/projects" className={style.menuLink}>Проєкти</a></li>
            </ul>
          </nav>

          <div className={style.buttonEnd}>
            {!token ? (
              menuItems.map((item) => (
                !token && !item.close ?
                  <ButtonMain
                    link={item.path}
                    onClick={() => handleClick(item)}
                    key={item.label}
                  >{item.label}</ButtonMain>
                  : null
              ))
            ) : loginDashboard}
          </div>
        </div>

        <Burger
          openBurger={openBurger}
          openSet={setOpenBurger}
        />
      </div>
    </header>
  )
}

export default Header