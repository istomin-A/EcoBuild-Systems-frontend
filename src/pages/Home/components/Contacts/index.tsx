import { useState } from 'react';
import { UserRequestsAPI } from '@/store'
import type { TokenProps } from '../../home.type'
import FormMain from '@/shared/ui/FormMain'
import style from './contacts.module.scss'

function Contacts({ infoToken }: TokenProps) {
  const [username, setUsername] = useState<string>("");
  const [tel, setTel] = useState<string>("");
  const [error, setError] = useState<{ field: string; message: string }>({
    field: "",
    message: "",
  });

  const userId = infoToken.user?.user_id

  const handleAddUserRequests = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!username || !tel) {
      setError({
        field: !username ? "username" : "tel",
        message: "Заповніть поле",
      });
      return;
    }

    const trimmedUsername = username.trim().replace(/\s+/g, "");
    const trimmedTel = tel.trim().replace(/\s+/g, "");

    // Перевірка довжини username
    if (trimmedUsername.length < 2) {
      setError({
        field: "username",
        message: "Ім'я має містити не менше 2 символів",
      });
      return;
    }

    // Перевірка довжини tel
    if (trimmedTel.length < 8) {
      setError({
        field: "tel",
        message: "Номер телефону має містити не менше 8 символів",
      });
      return;
    }

    // Перевірка username - лише букви
    const lettersOnlyRegex = /^[a-zA-Zа-яА-ЯёЁїЇіІєЄґҐ]+$/;
    if (!lettersOnlyRegex.test(trimmedUsername)) {
      setError({
        field: "username",
        message: "Ім'я може містити тільки літери",
      });
      return;
    }

    // Перевірка tel - лише цифри
    const numbersOnlyRegex = /^\d+$/;
    if (!numbersOnlyRegex.test(trimmedTel)) {
      setError({
        field: "tel",
        message: "Номер телефону може містити тільки цифри",
      });
      return;
    }

    try {
      await UserRequestsAPI.userRequests({
        user_id: String(userId),
        name: trimmedUsername,
        tel: trimmedTel,
      });

      setError({
        field: "ok",
        message: "Ви успішно зареєструвалися. Увійдіть. Перенаправлення...",
      });

      setUsername("");
      setTel("");
    } catch (err) {
      console.error("Error creating user:", err);
    }
  };

  return (
    <div className={style.contacts}>
      <div className={`${style.wrapper} _container`}>
        <h3 className={style.title}>Залиште заявку на прорахунок і з вами звяжеться наш спеціаліст</h3>
        <div className={style.inner}>
          <FormMain
            username={username}
            password={tel}
            error={error}
            setUsername={setUsername}
            setPassword={setTel}
            handleAddUser={handleAddUserRequests}
            labelUserName={'Введить ім\'\я'}
            labelPassword={'Введить номер телефону'}
          />
        </div>
      </div>
    </div>
  )
}

export default Contacts