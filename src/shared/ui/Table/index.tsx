import style from './style.module.scss'
import type { TableProps } from './type'
import { formatDate } from '@/shared/utils/formateDate'

function Table({
  users,
  usersRequests,
  openModal
}: TableProps) {
  return (
    <table className={style.tableWrapper}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Ідентифікатор користувача</th>
          <th>Ім'я користувача</th>
          <th>
            {
              users?.length ?
                'Пароль' :
                usersRequests?.length ?
                  'Номер телефону' :
                  null
            }
          </th>
          <th>Дата реєстрації</th>
        </tr>
      </thead>
      <tbody>
        {users?.length ? (
          users.map(user => (
            <tr
              key={user.id}
              onClick={() => openModal(user)}
            >
              <td>{user.id}</td>
              <td>{user.user_id}</td>
              <td>{user.username}</td>
              <td>{user.password}</td>
              <td>{formatDate(user.date_reg)}</td>
            </tr>
          ))
        ) : usersRequests?.length ?
          (
            usersRequests.map(userRequest => (
              <tr
                key={userRequest.id}
                onClick={() => openModal(userRequest)}
              >
                <td>{userRequest.id}</td>
                <td>{userRequest.user_id}</td>
                <td>{userRequest.name}</td>
                <td>{userRequest.tel}</td>
                <td>{formatDate(userRequest.date_zayavki ?? '')}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5}>Немає даних</td>
            </tr>
          )}
      </tbody>
    </table>
  )
}

export default Table