import { useParams } from 'react-router-dom'
import style from './style.module.scss'
import { ProjectsAPI } from '@/store'
import Loading from '@/shared/ui/Loading'
import Error from '@/shared/ui/Error'
import { useEffect, useState } from 'react'
import type { ProjectsType } from '@/store/projects/type'
import type { TokenProps } from '../Home/home.type'
import Slider from '@/shared/ui/Slider';
import imagesOne from '@/shared/images/projects/comfort-home-xl.jpg'
import imagesTwo from '@/shared/images/projects/compact.jpg'
import imagesThree from '@/shared/images/projects/country-house-mini.jpg'
import FAQ from '../Home/components/FAQ'
import Contacts from '../Home/components/Contacts'

function Project({ infoToken }: TokenProps) {
  const [projects, setProjects] = useState<ProjectsType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [errorGetProjects, setErrorGetProjects] = useState<string | null>(null);

  const { id } = useParams()

  useEffect(() => {
    const getProjects = async () => {
      try {
        const data = await ProjectsAPI.getProjects();
        setProjects(data);
      } catch (err: any) {
        console.error("Failed to load data:", err);
        setErrorGetProjects("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    getProjects();
  }, []);

  if (loading) return <Loading />;
  if (errorGetProjects) return <Error>{errorGetProjects}</Error>;

  const project = projects !== null ? projects.data.find(project => project.id === Number(id)) : null

  if (!project) return <div>Проект не найден</div>

  const images = [imagesOne, imagesTwo, imagesThree]

  return (
    <>
      <div className={style.project}>
        <div className={`${style.wrapper} _container`}>
          <h1 className={style.title}>{project.name}</h1>
          <Slider images={images} />
          <div className={style.price}>Ціна: {project.price}₴</div>
          <div className={style.inner}>
            <div className={style.text}>Загальна площа: {project.total_area}</div>
            <div className={style.text}>Житлова площа: {project.living_area}</div>
          </div>
          <p className={style.text}>Опис: <br></br><br></br>{project.description}</p>
          <br />
          <p>Якщо у вас виникли питання щодо проекту або термінів виконання, наші менеджери з радістю нададуть всю необхідну інформацію. Для цього заповніть форму нижче</p>
        </div>
      </div>

      <Contacts infoToken={infoToken} />
      <FAQ />
    </>
  )
}

export default Project