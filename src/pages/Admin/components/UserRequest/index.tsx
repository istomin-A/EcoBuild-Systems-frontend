import AdminSidebar from '@/widgets/admin/AdminSidebar'
import style from './style.module.scss'
import type { UserRequestProps } from './type'
import { UserRequestsAPI } from '@/store'
import type { userRequestsType } from '@/store/userRequests/types'
import Loading from '@/shared/ui/Loading'
import { useEffect, useState } from 'react'
import Error from '@/shared/ui/Error'
import Table from '@/shared/ui/Table'
import Modal from '@/widgets/Modal'
import ButtonAlt from '@/shared/ui/ButtonAlt'

function UserRequest({ checkAdmin }: UserRequestProps) {

  console.log('checkAdmin', checkAdmin)

  const [usersRequests, setUsersRequests] = useState<userRequestsType[] | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false)
  const [selectedGoal, setSelectedGoal] = useState<userRequestsType | undefined>()
  const [filterName, setFilterName] = useState<string>("")
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc") // по умолчанию новые сверху

  useEffect(() => {
    const getRequests = async () => {
      try {
        const data = await UserRequestsAPI.getUsersRequests()
        setUsersRequests(data)
      } catch (err: any) {
        console.error("Failed to load data:", err)
        setError("Failed to load data")
      } finally {
        setLoading(false)
      }
    }

    getRequests()
  }, [])

  if (loading) return <Loading />
  if (error) return <Error>{error}</Error>

  const openModal = (data: userRequestsType) => {
    setSelectedGoal(data)
    setIsOpenModal(true)
  }

  const deleteRequest = async () => {
    if (!selectedGoal) return

    try {
      await UserRequestsAPI.deleteUsersRequests(String(selectedGoal.id))

      // обновляем локальный список без запроса к бэку
      setUsersRequests(prev =>
        prev ? prev.filter(item => item.id !== selectedGoal.id) : prev
      )

      setIsOpenModal(false)
    } catch (error) {
      console.error("Ошибка при удалении:", error)
    }
  }

  const filteredRequests = usersRequests
    ?.filter(r =>
      r.name.toLowerCase().includes(filterName.toLowerCase())
    )
    .sort((a, b) => {
      const dateA = new Date(a.date_zayavki ?? 0).getTime()
      const dateB = new Date(b.date_zayavki ?? 0).getTime()
      return sortOrder === "desc" ? dateB - dateA : dateA - dateB
    })

  return (
    <>
      <div className={style.wrapper}>
        <AdminSidebar />

        <div className={style.page}>
          <h1 className={style.title}>Керування заявками</h1>

          <div className={style.filters}>
            <input
              type="text"
              placeholder="Фільтрувати по імені"
              value={filterName}
              onChange={e => setFilterName(e.target.value)}
              className={style.inputFilter}
            />

            <select
              value={sortOrder}
              onChange={e => setSortOrder(e.target.value as "asc" | "desc")}
              className={style.selectSort}
            >
              <option value="desc">Нові зверху</option>
              <option value="asc">Старі зверху</option>
            </select>
          </div>

          <Table
            usersRequests={filteredRequests}
            openModal={openModal}
          />
        </div>
      </div>

      {isOpenModal && (
        <Modal isOpen={isOpenModal} setIsOpenModal={setIsOpenModal}>
          <h2 className={style.titleModal}>Керування заявками</h2>

          <div className={style.wrapperModal}>
            <span>Ім'я: {selectedGoal?.name}</span>
            <span>Номер телефону: {selectedGoal?.tel}</span>
          </div>
          <div className={style.innerModal}>
            <ButtonAlt onClick={deleteRequest}>
              Видалити заявку
            </ButtonAlt>
          </div>
        </Modal>
      )}
    </>
  )
}

export default UserRequest
