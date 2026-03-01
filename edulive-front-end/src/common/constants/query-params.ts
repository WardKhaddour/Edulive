import { ID } from '../types/id.type'

export const SEARCH_BY_CATEGORY = (categoryId: ID) =>
  `/search?category=${categoryId}`
export const SEARCH_BY_NAME = (name:string)=> `/search?q=${name}`