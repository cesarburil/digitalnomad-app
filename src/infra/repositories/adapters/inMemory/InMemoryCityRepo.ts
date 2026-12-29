import { City, CityPreview } from "@/src/domain/city/City";
import { CityFindAllFilters, ICityRepo } from "@/src/domain/city/ICityRepo";
import { cities } from "@/src/infra/repositories/adapters/inMemory/data/cities";

export class InMemoryCityRepo implements ICityRepo {

  async findRelatedCities(cityId: string): Promise<CityPreview[]> {
    const city = cities.find((city) => city.id === cityId)
    return cities.filter((c) => city?.relatedCitiesIds.includes(c.id))
  }

  async findById(id: string): Promise<City> {
    const city = cities.find(city => city.id === id);
    if (city) {
      return city
    }
    throw new Error("City not found");
  }

  async getRelatedCities(cityId: string): Promise<CityPreview[]> {
    const city = cities.find((city) => city.id === cityId)
    return cities.filter((c) => city?.relatedCitiesIds.includes(c.id))
  }

  async findAll({ name, categoryId }: CityFindAllFilters): Promise<CityPreview[]> {


    let cityPreviewList = [...cities];

    if (name) {
      cityPreviewList = cities.filter((city) =>
        city.name.toLowerCase().includes(name.toLowerCase()),
      );
    }

    if (categoryId) {
      cityPreviewList = cities.filter((city) =>
        city.categories.some((category) => category.id === categoryId),
      );
    }


    return cityPreviewList;
  }

}



