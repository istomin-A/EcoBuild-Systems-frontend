import { useNavigate } from "react-router-dom";
import FormMain from "@/shared/ui/FormMain"
import { AdminsAPI } from "@/store";
import { useState } from "react";
import style from './style.module.scss'

function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<{ field: string; message: string }>({
    field: "",
    message: "",
  });

  const loginAdmin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!username || !password) {
      setError({
        field: !username ? "username" : "password",
        message: "Заповніть всі поля",
      });
      return;
    }

    try {
      await AdminsAPI.loginAdmin({
        admin_name: username,
        password: password,
      });

      setError({
        field: "ok",
        message: "Вхід успішний. Перенаправлення на адмінку...",
      });

      sessionStorage.setItem("isAdmin", "true");

      setUsername("");
      setPassword("");

      navigate("/admin");

    } catch (err: any) {
      if (err.response) {
        setError({
          field: "error",
          message: err.response.data.message || "Помилка входу",
        });
      } else {
        setError({
          field: "error",
          message: "Помилка сервера",
        });
      }
      console.error("Admin login error:", err);
    }
  };

  return (
    <div className={style.wrapper}>
      <div className={style.adminContainer}>
        <h1 className={style.title}>Увійдіть у систему</h1>

        <FormMain
          username={username}
          password={password}
          error={error}
          setUsername={setUsername}
          setPassword={setPassword}
          handleAddUser={loginAdmin}
          labelUserName={'Введить логін'}
          labelPassword={'Введить пароль'}
          isPassword
        />
      </div>
    </div>
  )
}

export default AdminLogin