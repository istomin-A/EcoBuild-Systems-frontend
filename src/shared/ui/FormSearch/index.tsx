import SearchIcon from '@/shared/images/search.svg?react';
import style from './form.module.scss'
import type { FormSearchTypes } from './types'
import { useState } from 'react';
import DropdownList from './components/DropdownList';


function FormSearch({ search, isErrorSearch, resultSearch }: FormSearchTypes) {
  const [inputValue, setInputValue] = useState<string>('')

  return (
    <>
      <form action="#" className={style.form} onSubmit={(e) => search(e, inputValue)}>
        <input
          required
          type='text'
          value={inputValue}
          onChange={(e) => setInputValue?.(e.target.value)}
          style={
            !isErrorSearch || isErrorSearch.length > 0
              ? {}
              : { border: "1px solid red" }
          }
          className={style.input}
          placeholder="Пошук проєкту"
          minLength={3}
          maxLength={50}
          id="form-search"
          name="form-search"
        />
        <button
          className={style.button}
          type='submit'
        >
          <SearchIcon className={style.icon} />
        </button>
      </form>

      <DropdownList data={resultSearch} />
    </>
  )
}

export default FormSearch