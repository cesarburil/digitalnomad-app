import { City } from "../../domain/city/City";
import { Box } from "../components/Box";
import { Text } from "../components/Text";

type CityDetailsInfoProps = Pick<City, "name" | "country" | "description">

export default function CityDetailsInfo({ name, country, description }: CityDetailsInfoProps) {
  return (
    <Box padding="s10">
      <Text variant="title28" mb="s2">{name}</Text>
      <Text variant="title22" mb="s24">{country}</Text>
      <Text variant="text12">{description}</Text>
    </Box>
  )
}