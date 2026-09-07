import { supabaseService } from "../supabase/supabaseService";
import { City } from "../types";
import { useFetchData } from "./useFetchData";

type CityDetailsReturn = {
  city?: City;
  isLoading: boolean;
  error: unknown;
}

export default function useCityDetails(id: string) {

  return useFetchData(() => supabaseService.findById(id), [])
}
