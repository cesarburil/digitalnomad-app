import { useCityFindById } from "@/src/domain/city/operations/useCityFindById";
import Divider from "@/src/ui/components/Divider";
import Screen from "@/src/ui/components/Screen";
import { Text } from "@/src/ui/components/Text";
import { BottomSheetMap } from "@/src/ui/containers/BottomSheetMap";
import CityDetailsHeader from "@/src/ui/containers/CityDetailsHeader";
import CityDetailsInfo from "@/src/ui/containers/CityDetailsInfo";
import CityDetailsMap from "@/src/ui/containers/CityDetailsMap";
import CityDetailsRelatedCities from "@/src/ui/containers/CityDetailsRelatedCities";
import CityDetailsTouristAttractions from "@/src/ui/containers/CityDetailsTouristAttractions";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView } from "react-native";
import { useSharedValue } from "react-native-reanimated";

export default function CityDetailsScreen() {

  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: city } = useCityFindById(id);

  const bottomSheetIsOpen = useSharedValue(false);
  function toggleBottomSheet() {
    bottomSheetIsOpen.value = !bottomSheetIsOpen.value
  }

  const router = useRouter();

  if (!city) {
    return (
      <Screen flex={1} alignItems="center" justifyContent="center">
        <Text>City not found</Text>
      </Screen>
    )
  }

  return (<>
    <ScrollView >
      <Screen>
        <CityDetailsHeader

          categories={city?.categories}
          coverImage={city?.coverImage}
        />

        <Screen>
          <CityDetailsInfo name={city?.name} country={city?.country} description={city?.description}></CityDetailsInfo>

          <Divider />

          <CityDetailsTouristAttractions touristAttractions={city?.touristAttractions} />

          <Divider />

          <Pressable onPress={toggleBottomSheet}>
            <CityDetailsMap location={city?.location} />
          </Pressable>

          <Divider />

          <CityDetailsRelatedCities id={city?.id} />

        </Screen>
      </Screen>

    </ScrollView>
    <BottomSheetMap location={city?.location} isOpen={bottomSheetIsOpen} onPress={toggleBottomSheet}></BottomSheetMap></>
  )
}