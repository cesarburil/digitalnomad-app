import Attraction from "../components/Attraction";
import { Box } from "../components/Box";
import { City } from "../domain/city/City";

type AttractionsProps = Pick<City, "touristAttractions">

export default function CityDetailsTouristAttractions({ touristAttractions }: AttractionsProps) {
  return (
    <Box padding="s10">
      {
        touristAttractions?.map(attraction =>
          <Attraction
            key={attraction.id}
            name={attraction.name}
            description={attraction.description} />
        )}
    </Box>
  )
}

