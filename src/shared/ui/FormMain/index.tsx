import ButtonMain from '@/shared/ui/ButtonMain'
import style from './formMain.module.scss'
import type { FormMainProps } from './formmain.type'

function FormMain({
  error,
  setUsername,
  setPassword,
  username,
  password,
  handleAddUser,
  labelUserName,
  labelPassword,
  isPassword
}: FormMainProps) {
  return (
    <form className={style.form} onSubmit={(e) => handleAddUser?.(e)}>
      <input
        type="text"
        value={username ?? ''}
        onChange={(e) => setUsername?.(e.target.value)}
        style={
          error?.field === "username" ?
            { border: "2px solid red" } :
            {}
        }
        className={style.input}
        placeholder={labelUserName}
        minLength={3}
        maxLength={50}
        id="form-main-login"
        name="form-main-login"
      />
      {
        error?.field === "username"
          ? <div className={style.error}>{error.message}</div>
          : null
      }
      <input
        type={isPassword ? 'password' : 'text'}
        value={password ?? ''}
        onChange={(e) => setPassword?.(e.target.value)}
        style={
          error?.field === "password" || error?.field === "tel" ?
            { border: "2px solid red" } :
            {}
        }
        className={style.input}
        placeholder={labelPassword}
        minLength={3}
        maxLength={50}
        id="form-main-password"
        name="form-main-password"
      />
      {
        error?.field === "password" || error?.field === "tel"
          ? <div className={style.error}>{error.message}</div>
          : null
      }
      <ButtonMain className={style.formButton} type='submit'>
        Надіслати
      </ButtonMain>
    </form>
  )
}

export default FormMain