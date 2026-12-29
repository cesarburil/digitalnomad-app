import { Repositories } from "@/src/domain/Repositories";
import { InMemoryAuthRepo } from "../inMemory/InMemoryAuthRepo";
import { SupabaseCategoryRepo } from "./SupabaseCategoryRepo";
import { SupabaseCityRepo } from "./SupabaseCityRepo";

export const SupabaseRepository: Repositories = {
  auth: new InMemoryAuthRepo(), //TODO: replace with supabase implementation
  city: new SupabaseCityRepo(),
  category: new SupabaseCategoryRepo(),
}