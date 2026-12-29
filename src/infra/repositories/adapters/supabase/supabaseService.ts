
import { Category, CategoryCode } from "@/src/domain/category/Category";
import { ICategoryRepo } from "@/src/domain/category/ICategoryRepo";
import { City, CityPreview } from "@/src/domain/city/City";
import { ICityRepo } from "@/src/domain/city/ICityRepo";
import { supabase } from "./supabase";

const storageURL = process.env.EXPO_PUBLIC_SUPABASE_STORAGE_URL;

export type CityFilters = {
  name?: string;
  categoryId?: string | null;
}

async function findCategories(): Promise<Category[]> {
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


async function findRelatedCities(city_id: string): Promise<CityPreview[]> {

  const { data } = await supabase.from("related_cities").select('*').eq("source_city_id", city_id);

  const cities = data;

  if (!cities) {
    throw new Error("No cities found")
  }

  try {
    return cities.map(row => ({
      id: row.id,
      name: row.name,
      country: row.country,
      coverImage: `${storageURL}/${row.cover_image}`,
    }))
  } catch (error) {
    throw error
  }

}

async function findById(id: string): Promise<City> {

  const { data } = await supabase.from('cities_with_full_info').select('*').eq("id", id).single();

  const city = data;

  if (!city) {
    throw new Error("City not found");
  }


  try {
    return {
      id: city.id,
      name: city.name,
      country: city.country,
      coverImage: `${storageURL}/${city.cover_image}`,
      description: city.description,
      touristAttractions: city.tourist_attractions,
      location: {
        latitude: city.latitude,
        longitude: city.longitude
      },
      categories: city.categories,
      relatedCitiesIds: ['']
    }
  } catch (error) {
    throw error
  }

}


async function findAll(filters: CityFilters): Promise<CityPreview[]> {

  let cities;

  if (filters.categoryId != null) {
    const { data } = await supabase.from('cities_with_categories').select('id,name,country,cover_image').ilike("name", `%${filters.name}%`).eq("category_id", `${filters.categoryId}`);

    cities = data;

  }
  else {

    const { data } = await supabase.from('cities').select('id,name,country,cover_image').ilike("name", `%${filters.name}%`);

    cities = data;
  }
  if (!cities) {
    throw new Error("data not available");
  }

  try {
    return cities?.map(row => ({
      id: row.id,
      name: row.name,
      country: row.country,
      coverImage: `${storageURL}/${row.cover_image}`
    }) as CityPreview)
  } catch (error) {
    throw error
  }

}


export const supabaseCityRepo: ICityRepo = { findAll, findById, findRelatedCities }
export const supabaseCategoryRepo: ICategoryRepo = { findCategories }
