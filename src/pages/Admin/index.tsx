import AdminSidebar from '@/widgets/admin/AdminSidebar'
import style from './style.module.scss'
import type { AdminProps } from './type'

function Admin({ checkAdmin }: AdminProps) {

  console.log('checkAdmin', checkAdmin)
  return (
    <div className={style.wrapper}>
      <AdminSidebar />

      <div className={style.page}>
        <h1 className={style.title}>Привіт, admin</h1>
        <p className={style.text}>
          Вітаємо в адміністративній панелі! Тут ви маєте доступ до керування користувачами, обробки заявок та налаштувань системи. Будь ласка, оберіть потрібний розділ для роботи.
        </p>
      </div>
    </div>
  )
}

export default Admin