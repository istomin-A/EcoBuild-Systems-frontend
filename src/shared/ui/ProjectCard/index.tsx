import ButtonMain from '@/shared/ui/ButtonMain'
import { ProjectsAPI, UsersAPI } from '@/store'
import style from './projectCard.module.scss'
import { useState } from 'react'
import type { TokenInfo } from '@/processes/auth/AuthWrapper/AuthWrapper.type'
import type { InfoProjects } from '@/store/projects/type'

type ProjectCardProps = {
  infoToken?: TokenInfo;
  id: number | undefined;
  name: string;
  description: string;
  image: string;
  findFavoriteObj?: InfoProjects | null;
  account?: boolean;
  onDeleteFavorite?: (deletedId: number) => void;
};

function ProjectCard({
  infoToken,
  id,
  name,
  description,
  image,
  findFavoriteObj,
  account,
  onDeleteFavorite
}: ProjectCardProps) {
  const [isFavorite, setIsFavorite] = useState<boolean>(false)
  const [errorGetProjects, setErrorGetProjects] = useState<string | null>(null);

  const addFavorite = (e: React.MouseEvent<HTMLButtonElement>) => {
    const id = e.currentTarget.id;
    const handle = async () => {
      try {
        const data = await ProjectsAPI.getProject(Number(id));
        await UsersAPI.updateFavorite(
          infoToken?.user?.user_id ?? '',
          data.data
        );
        setIsFavorite(true);

      } catch (err: any) {
        console.error("Failed to add to favorite:", err);
        setErrorGetProjects("Failed to load data");
      }
    };
    handle();
  };

  const deleteFavorite = (e: React.MouseEvent<HTMLButtonElement>) => {
    const projectId = Number(e.currentTarget.id);
    const userId = infoToken?.user?.user_id;
    if (!userId) {
      console.error("user_id не знайдено");
      return;
    }
    const handle = async () => {
      try {
        await UsersAPI.deleteFavorite(userId, projectId);
        if (onDeleteFavorite) onDeleteFavorite(projectId);
      } catch (err: any) {
        console.error("Failed to delete from favorite:", err);
      }
    };
    handle();
  };

  const linkToProject = `/project/${id}`

  return (
    <div className={style.card}>
      <a href={linkToProject} className={style.imageWrapper}>
        <img className={style.image} src={image} alt={name} width="370" height="240" />
      </a>
      <a href={linkToProject}><h4 className={style.title}>{name}</h4></a>
      <p className={style.descrition}>{description}</p>
      {!account ? (
        <ButtonMain
          style={{
            pointerEvents: findFavoriteObj?.id === id || (errorGetProjects === null && isFavorite) ? "none" : "auto",
            backgroundColor: findFavoriteObj?.id === id || (errorGetProjects === null && isFavorite) ? "#858585" : "#B9926B"
          }}
          id={String(id) ?? '0'}
          onClick={addFavorite}>
          {
            !findFavoriteObj ?
              errorGetProjects === null && isFavorite ?
                'В обраному' :
                'Додати в обране'
              : 'В обраному'
          }
        </ButtonMain>
      ) : (
        <ButtonMain
          id={String(id) ?? '0'}
          onClick={deleteFavorite}>
          Видалити з обраного
        </ButtonMain>
      )}
      <ButtonMain link={linkToProject}>
        Детальніше
      </ButtonMain>
    </div>
  )
}

export default ProjectCard