import { Category } from "./Category";

export interface ICategoryRepo {
  findCategories(): Promise<Category[]>
}