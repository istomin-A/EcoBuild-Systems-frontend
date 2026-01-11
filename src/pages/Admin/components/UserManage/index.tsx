import AdminSidebar from '@/widgets/admin/AdminSidebar'
import style from './style.module.scss'
import type { UserManageProps } from './type'
import { UsersAPI } from '@/store'
import { useEffect, useState } from 'react'
import type { User } from '@/store/users/types'
import Loading from '@/shared/ui/Loading'
import Error from '@/shared/ui/Error'
import Table from '@/shared/ui/Table'
import Modal from '@/widgets/Modal'
import ButtonAlt from '@/shared/ui/ButtonAlt'
import FormMain from '@/shared/ui/FormMain'

function UserManage({ checkAdmin }: UserManageProps) {

  console.log('checkAdmin', checkAdmin)

  const [users, setUsers] = useState<User[] | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null);
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false)
  const [selectedUser, setSelectedUser] = useState<User | undefined>();
  const [edit, setEdit] = useState<boolean>(false);
  const [editUsername, setEditUsername] = useState<boolean>(false);
  const [editPassword, setEdiPassword] = useState<boolean>(false);
  const [oldUsername, setOldUsername] = useState<string>('')
  const [username, setUsername] = useState<string>('')
  const [errorUsername, setErrorUsername] = useState<{ field: string; message: string }>({
    field: "",
    message: "",
  });
  const [oldPassword, setOldPassword] = useState<string>('')
  const [newPassword, setNewPassword] = useState<string>('')
  const [errorPassword, setErrorPassword] = useState<{ field: string; message: string }>({
    field: "",
    message: "",
  });

  useEffect(() => {
    const getProjects = async () => {
      try {
        const data = await UsersAPI.getUsers();
        setUsers(data);
      } catch (err: any) {
        console.error("Failed to load data:", err);
        setError("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    getProjects();
  }, []);

  if (loading) return <Loading />;
  if (error) return <Error>{error}</Error>;

  const openModal = (data: User) => {
    setEdit(false);
    setEditUsername(false);
    setEdiPassword(false);
    setOldUsername('');
    setOldPassword('')
    setUsername('');
    setNewPassword('')
    setErrorUsername({ field: "", message: "" });
    setErrorPassword({ field: "", message: "" })

    setSelectedUser(data)
    setIsOpenModal(true)
  }

  const openFormUsername = () => {
    setEdiPassword(false)

    setEdit(true)
    setEditUsername(true)
  }

  const openFormPassword = () => {
    setEditUsername(false)

    setEdit(true)
    setEdiPassword(true)
  }

  const changeUsername = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!username) {
      setErrorUsername({
        field: !username ? "username" : "tel",
        message: "Заповніть поле",
      });
      return;
    }

    const trimmedUsername = username.trim().replace(/\s+/g, "");

    // Перевірка довжини username
    if (trimmedUsername.length < 2) {
      setErrorUsername({
        field: "username",
        message: "Ім'я має містити не менше 2 символів",
      });
      return;
    }

    try {
      await UsersAPI.updateUsername(
        String(selectedUser?.user_id),
        oldUsername,
        trimmedUsername
      );

      setErrorUsername({
        field: "ok",
        message: "Iм'я користувача змінено",
      });

      setOldUsername('')
      setUsername('')

      setEdit(false)
      setEditUsername(false)
    } catch (err) {
      console.error("Error creating user:", err);
      setErrorUsername({
        field: 'username field',
        message: "Помилка в оновленні імені",
      });
    }
  };

  const changePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!newPassword) {
      setErrorPassword({
        field: "password",
        message: "Заповніть поле",
      });
      return;
    }

    const trimmedPassword = newPassword.trim().replace(/\s+/g, "");

    // Перевірка довжини username
    if (trimmedPassword.length < 2) {
      setErrorPassword({
        field: "password",
        message: "Пароль має містити не менше 2 символів",
      });
      return;
    }

    try {
      await UsersAPI.updatePassword(
        String(selectedUser?.user_id),
        oldPassword,
        trimmedPassword
      );

      setErrorPassword({
        field: "ok",
        message: "Пароль користувача змінено",
      });

      setOldPassword('')
      setNewPassword('')

      setEdit(false)
      setEdiPassword(false)
    } catch (err) {
      console.error("Error creating user:", err);
      setErrorPassword({
        field: 'password field',
        message: "Помилка в оновленні паролю",
      });
    }
  };

  return (
    <>
      <div className={style.wrapper}>
        <AdminSidebar />

        <div className={style.page}>
          <h1 className={style.title}>Керування користувачами</h1>

          <Table
            users={users}
            openModal={openModal}
          />
        </div>
      </div>

      {isOpenModal && (
        <Modal isOpen={isOpenModal} setIsOpenModal={setIsOpenModal}>
          <h2 className={style.titleModal}>Керування користувачами</h2>

          <div className={style.box}>
            <div className={style.textModal}>Користувач: {selectedUser?.username}</div>
            <div className={style.textModal}>Пароль: {selectedUser?.password}</div>
          </div>

          <div className={style.innerModal}>
            <ButtonAlt onClick={openFormUsername}>Редагувати ім'я</ButtonAlt>
            <ButtonAlt onClick={openFormPassword}>Змінити пароль</ButtonAlt>
          </div>

          <div
            style={edit && editUsername ?
              { display: 'block', padding: '20px' } :
              { display: 'none', padding: '20px' }}
          >
            <FormMain
              username={oldUsername}
              password={username}
              error={errorUsername}
              setUsername={setOldUsername}
              setPassword={setUsername}
              handleAddUser={changeUsername}
              labelUserName={'Введіть старе ім\'\я'}
              labelPassword={'Введіть нове ім\'\я'}
            />
          </div>

          <div
            style={edit && editPassword ?
              { display: 'block', padding: '20px' } :
              { display: 'none', padding: '20px' }}
          >
            <FormMain
              username={oldPassword}
              password={newPassword}
              error={errorPassword}
              setUsername={setOldPassword}
              setPassword={setNewPassword}
              handleAddUser={changePassword}
              labelUserName={'Введіть старий пароль'}
              labelPassword={'Введіть новий пароль'}
            />
          </div>

          {
            errorUsername.field === 'ok' &&
            <div className='_susses'>{errorUsername.message}</div>
          }

          {
            errorUsername.field === 'username field' &&
            <div className='_error'>{errorUsername.message}</div>
          }

          {
            errorPassword.field === 'ok' &&
            <div className='_susses'>{errorPassword.message}</div>
          }

          {
            errorPassword.field === 'password field' &&
            <div className='_error'>{errorPassword.message}</div>
          }
        </Modal>
      )}
    </>
  )
}

export default UserManage