import { ScrollView, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { City } from "../domain/city/City";
import { useGetRelatedCities } from "../domain/city/operations/useGetRelatedCities";
import { Box } from "../ui/components/Box";
import CityCard from "../ui/components/CityCard";
import { Text } from "../ui/components/Text";
import useAppTheme from "../ui/theme/useAppTheme";

type Props = Pick<City, "id">

export default function CityDetailsRelatedCities({ id }: Props) {

  const { data } = useGetRelatedCities(id);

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