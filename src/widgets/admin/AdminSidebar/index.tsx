import { useNavigate } from "react-router-dom";
import style from './style.module.scss'
import ButtonAlt from '@/shared/ui/ButtonAlt'

function AdminSidebar() {

  const navigate = useNavigate();

  const logOut = () => {
    sessionStorage.removeItem('isAdmin')
    navigate('/admin/login');
  }

  return (
    <div className={style.wrapper}>
      <ButtonAlt link={'/admin'}>Головна</ButtonAlt>
      <ButtonAlt link={'/admin/user-request'}>Заявки</ButtonAlt>
      <ButtonAlt link={'/admin/users'}>Користувачі</ButtonAlt>
      <ButtonAlt onClick={logOut}>Вихід</ButtonAlt>
    </div>
  )
}

export default AdminSidebar