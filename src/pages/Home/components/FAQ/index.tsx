import Spoller from '@/shared/ui/Spoller'
import faq from './faq.json'
import style from './faq.module.scss'

function FAQ() {
  return (
    <div className={style.faq}>
      <div className={`${style.wrapper} _container`}>
        <h3 className={style.title}>Відповіді на часті запитання</h3>

        <div className={style.inner}>
          {faq.map(question => (
            <Spoller
              key={question.count}
              title={question.title}
              text={question.text}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default FAQ