export type ResultSearchResultType = {
  id: number,
  name: string,
  description: string,
  image: string,
  living_area: number,
  total_area: number,
  price: number
}

export type ResultSearchType = {
  success: boolean,
  query: string,
  data: ResultSearchResultType[]
}