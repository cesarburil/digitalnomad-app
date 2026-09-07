import { ScrollView, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Box } from "../components/Box";
import CityCard from "../components/CityCard";
import { Text } from "../components/Text";
import { useRelatedCities } from "../data/useRelatedCities";
import useAppTheme from "../theme/useAppTheme";
import { City } from "../types";

type Props = Pick<City, "id">

export default function CityDetailsRelatedCities({ id }: Props) {

  const { data } = useRelatedCities(id);

  const { spacing } = useAppTheme();

  const { bottom } = useSafeAreaInsets();

  const { width } = useWindowDimensions();


  return (
    <Box style={{ paddingBottom: bottom }}>
      <Text variant="title22" m="s10">Veja também</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{
        gap: spacing.s10,
        paddingHorizontal: spacing.s10
      }}>
        {data?.map(city => <CityCard key={city.id} cityPreview={city} style={{ width: width * 0.7 }}></CityCard>)}
      </ScrollView>
    </Box>
  )
}