import { supabaseService } from "../supabase/supabaseService";
import { Category } from "../types";
import { useFetchData } from "./useFetchData";


type UseCategoriesReturn = {
  categories?: Category[];
  isLoading: boolean;
  error: unknown;
}

export function useCategories() {

  return useFetchData(() => supabaseService.findCategories())

}



// let cities = [...cityPreviewList];

// if (cityName) {
//   cities = cities.filter((city) =>
//     city.name.toLowerCase().includes(cityName.toLowerCase()),
//   );
// }

// if (categoryId) {
//   cities = cities.filter((city) =>
//     city.categories.some((category) => category.id === categoryId),
//   );
// }
// return { cities };
