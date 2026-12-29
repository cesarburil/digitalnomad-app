import Divider from "@/src/components/Divider";
import Screen from "@/src/components/Screen";
import { Text } from "@/src/components/Text";
import { BottomSheetMap } from "@/src/containers/BottomSheetMap";
import CityDetailsHeader from "@/src/containers/CityDetailsHeader";
import CityDetailsInfo from "@/src/containers/CityDetailsInfo";
import CityDetailsMap from "@/src/containers/CityDetailsMap";
import CityDetailsRelatedCities from "@/src/containers/CityDetailsRelatedCities";
import CityDetailsTouristAttractions from "@/src/containers/CityDetailsTouristAttractions";
import { useCityFindById } from "@/src/domain/city/operations/useCityFindById";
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