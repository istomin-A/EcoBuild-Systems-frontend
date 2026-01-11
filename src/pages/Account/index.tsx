import { useEffect, useState } from 'react';
import style from './account.module.scss'
import type { TokenProps } from '@/pages/Home/home.type'
import { UsersAPI } from '@/store';
import Loading from '@/shared/ui/Loading';
import Error from '@/shared/ui/Error';
import type { GetFavoriteType } from '@/store/users/types';
import ProjectCard from '@/shared/ui/ProjectCard';

function Account({ infoToken }: TokenProps) {
  const [favorite, setFavorite] = useState<GetFavoriteType | null>(null)
  const [loadingFavorite, setLoadingFavorite] = useState<boolean>(true)
  const [errorFavorite, setErrorFavorite] = useState<string | null>(null);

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

  if (loadingFavorite) return <Loading />;
  if (errorFavorite) return <Error>{errorFavorite}</Error>;

  const dataFavorite = favorite?.favorite

  return (
    <div className={style.account}>
      <div className={`${style.wrapper} _container`}>
        <h1 className={style.title}>Ваш username: {infoToken.user?.username}</h1>

        <h2 className={style.subTitle}>Обране</h2>

        <div className={style.inner}>
          {dataFavorite && dataFavorite.length > 0 ? (
            dataFavorite.map(project => (
              <ProjectCard
                key={project.id}
                infoToken={infoToken}
                id={project.id}
                name={project.name}
                description={project.description}
                image={project.image}
                account
                onDeleteFavorite={async (deletedId: number) => {
                  setFavorite(prev => {
                    if (!prev) return prev;
                    return {
                      ...prev,
                      favorite: prev.favorite.filter(p => p.id !== deletedId)
                    };
                  });
                }}
              />
            ))
          ) : (
            'Нема обраних'
          )}
        </div>
      </div>
    </div>
  )
}

export default Account