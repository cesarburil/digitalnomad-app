import { Repositories } from "@/src/domain/Repositories";
import { SupabaseCategoryRepo } from "./SupabaseCategoryRepo";
import { SupabaseCityRepo } from "./SupabaseCityRepo";

export const SupabaseRepository: Repositories = {
  city: new SupabaseCityRepo(),
  category: new SupabaseCategoryRepo(),
}