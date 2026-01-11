import ButtonMain from '@/shared/ui/ButtonMain'
import ProjectCard from '@/shared/ui/ProjectCard'
import { ProjectsAPI, UsersAPI } from '@/store'
import Loading from '@/shared/ui/Loading'
import Error from '@/shared/ui/Error'
import type { ProjectsType } from '@/store/projects/type'
import style from './projects.module.scss'
import { useEffect, useState } from 'react';
import type { TokenProps } from '../../home.type'
import type { GetFavoriteType } from '@/store/users/types'

function Projects({ infoToken }: TokenProps) {
  const [projects, setProjects] = useState<ProjectsType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [errorGetProjects, setErrorGetProjects] = useState<string | null>(null);
  const [favorite, setFavorite] = useState<GetFavoriteType | null>(null)
  const [errorFavorite, setErrorFavorite] = useState<string | null>(null);
  const [loadingFavorite, setLoadingFavorite] = useState<boolean>(true)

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

  useEffect(() => {
    const getFavorite = async () => {
      const userId = infoToken?.user?.user_id;
      if (!userId) return;

      setLoadingFavorite(true);
      try {
        const data = await UsersAPI.getFavorite(String(userId));
        setFavorite(data);
        setErrorFavorite(null);
      } catch (err: any) {
        console.error("Failed to load favorite:", err);
        setErrorFavorite("Failed to load favorite");
      } finally {
        setLoadingFavorite(false);
      }
    };

    getFavorite();
  }, [infoToken]);

  if (loading || loadingFavorite) return <Loading />;
  if (errorGetProjects || errorFavorite) return <Error>{errorGetProjects}</Error>;

  const currentProjectsData = projects?.data.slice(0, 6)

  return (
    <div className={style.projects}>
      <div className={`${style.wrapper} _container`}>
        <div className={style.inner}>
          <h3 className={style.title}>Обирайте свій майбутній дім</h3>
          <ButtonMain link={'/projects'}>
            Всі проєкти
          </ButtonMain>
        </div>

        <div className={style.box}>
          {currentProjectsData?.map(project => {
            const favorites = favorite?.favorite
            const findFavoriteObj = favorites ?
              favorites.find(item => item.id === project.id) :
              null

            return (
              <ProjectCard
                key={project.name}
                id={project.id}
                name={project.name}
                description={project.description}
                image={project.image}
                findFavoriteObj={findFavoriteObj}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Projects