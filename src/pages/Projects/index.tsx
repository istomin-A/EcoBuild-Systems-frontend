import ProjectCard from '@/shared/ui/ProjectCard'
import { ProjectsAPI, UsersAPI } from '@/store'
import Loading from '@/shared/ui/Loading'
import Error from '@/shared/ui/Error'
import style from './projects.module.scss'
import FormSearch from '@/shared/ui/FormSearch'
import type { ProjectsType } from '@/store/projects/type'
import type { TokenProps } from '@/pages/Home/home.type'
import { useEffect, useState } from 'react';
import { SearchAPI } from "@/store";
import RangeSlider from '@/shared/ui/RangeSlider'
import type { ResultSearchType } from '@/store/search/query/type'
import type { GetFavoriteType } from '@/store/users/types'

function Projects({ infoToken }: TokenProps) {

  const [projects, setProjects] = useState<ProjectsType | null>(null)
  const [favorite, setFavorite] = useState<GetFavoriteType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [loadingFavorite, setLoadingFavorite] = useState<boolean>(true)
  const [errorGetProjects, setErrorGetProjects] = useState<string | null>(null);
  const [errorFavorite, setErrorFavorite] = useState<string | null>(null);
  const [resultSearch, setResultSearch] = useState<ResultSearchType | null>(null)
  const [priceRange, setPriceRange] = useState<[number, number]>([100000, 3000000]);
  const [livingAreaRange, setLivingAreaRange] = useState<[number, number]>([20, 200])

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

  const search = async (e: React.FormEvent<HTMLFormElement>, searchWord: string) => {
    e.preventDefault()

    if (!searchWord) {
      setLoading(false);
      return;
    }

    try {
      const data = await SearchAPI.getGoalSearch(searchWord);
      setResultSearch(data);
    } catch (err: any) {
      console.error("Failed to load data:", err);
    } finally {
      setLoading(false);
    }
  }

  const isErrorSearch = undefined

  const filteredProjects = projects?.data
    ? projects.data.filter(project =>
      project.price !== undefined &&
      project.price >= priceRange[0] &&
      project.price <= priceRange[1] &&
      project.living_area !== undefined &&
      project.living_area >= livingAreaRange[0] &&
      project.living_area <= livingAreaRange[1]
    )
    : [];

  return (
    <div className={style.projects}>
      <div className={`${style.wrapper} _container`}>
        <h1 className={style.title}>Обирайте свій майбутній дім</h1>

        <div className={style.inner}>
          <div className={style.filter}>
            <FormSearch
              search={search}
              isErrorSearch={isErrorSearch}
              resultSearch={resultSearch}
            />
            <div>
              <h2 className={style.titleFilter}>Фільтр по ціні</h2>
              <RangeSlider
                values={priceRange}
                min={0}
                max={3000000}
                step={1000}
                unit={'₴'}
                onChange={setPriceRange}
              />
            </div>
            <div>
              <h3 className={style.titleFilter}>Фільтр по жилій площі</h3>
              <RangeSlider
                values={livingAreaRange}
                min={20}
                max={200}
                step={5}
                unit={'м²'}
                onChange={setLivingAreaRange}
              />
            </div>
          </div>

          <div className={style.box}>
            {
              filteredProjects.length > 0 ?
                filteredProjects.map(project => {
                  const favorites = favorite?.favorite
                  const findFavoriteObj = favorites ?
                    favorites.find(item => item.id === project.id) :
                    null

                  return (
                    <ProjectCard
                      key={project.id}
                      infoToken={infoToken}
                      id={project.id}
                      name={project.name}
                      description={project.description}
                      image={project.image}
                      findFavoriteObj={findFavoriteObj}
                    />
                  )
                }) :
                'Нема проєктів'
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Projects