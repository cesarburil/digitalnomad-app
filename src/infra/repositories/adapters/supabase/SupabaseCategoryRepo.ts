import { Category, CategoryCode } from "@/src/domain/category/Category";
import { ICategoryRepo } from "@/src/domain/category/ICategoryRepo";
import { supabase } from "./supabase";

export class SupabaseCategoryRepo implements ICategoryRepo {
  async findCategories(): Promise<Category[]> {
    const { data, error } = await supabase.from('categories').select('*');

    if (!data) {
      throw new Error("data not available");
    }

    try {
      return data?.map(row => ({
        id: row.id,
        name: row.name,
        description: row.description,
        code: row.code as CategoryCode
      }))
    } catch (error) {
      throw error
    }

  }

}