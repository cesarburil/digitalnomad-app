import { useWindowDimensions } from "react-native";
import MapView from "react-native-maps";
import { City } from "../domain/city/City";
import { BottomSheet, BottomSheetProps } from "../ui/components/BottomSheet";
import { Box } from "../ui/components/Box";
import IconButton from "../ui/components/IconButton";
import useAppTheme from "../ui/theme/useAppTheme";


type BottomSheetMapProps = Omit<BottomSheetProps, "children"> & {
  location: City["location"]
}

export function BottomSheetMap({ location, ...bottomSheetProps }: BottomSheetMapProps) {

  const { borderRadii, spacing } = useAppTheme();

  const { height } = useWindowDimensions();


  return (
    <BottomSheet {...bottomSheetProps} >
      <MapView
        style={{ width: '100%', height: height * 0.6, borderRadius: borderRadii.default }}
        initialRegion={{
          latitude: location?.latitude,
          longitude: location?.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421
        }} />
      <Box position="absolute" top={spacing.s10} right={spacing.s10}>
        <IconButton name="Close" onPress={bottomSheetProps.onPress} />
      </Box>
    </BottomSheet>
  )
}