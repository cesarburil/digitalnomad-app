import { CityFilters, supabaseService } from "../supabase/supabaseService";
import { CityPreview } from "../types";
import { useFetchData } from "./useFetchData";


type UseCitiesReturn = {
  cities?: CityPreview[];
  isLoading: boolean;
  error: unknown;
}

export function useCities(filters: CityFilters) {


  return useFetchData(() => supabaseService.findAll(filters), [filters.name, filters.categoryId])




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
