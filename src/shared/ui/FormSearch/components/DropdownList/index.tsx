import style from './style.module.scss'
import type { DropdownListTypes } from './types'

function DropdownList({ data }: DropdownListTypes) {
  const currentData = data?.data

  if (!currentData) return null

  console.log('currentData', currentData)

  return (
    <div className={style.dropdown}>
      {
        currentData.length > 0 ?
          currentData.map(project => {
            const linkToProject = `/project/${project.id}`

            return (
              <div
                key={project.id}
                className={style.card}
              >
                <img className={style.image} src={project.image} alt={project.name} width="80" height="52" />
                <div className={style.wrapper}>
                  <h5 className={style.title}>
                    <a href={linkToProject} className={style.linkTitle}>{project.name}</a>
                  </h5>
                  <p className={style.text}>{project.description}</p>
                </div>
              </div>
            )
          }) : <div>Збігів немає</div>
      }
    </div>
  )
}

export default DropdownList