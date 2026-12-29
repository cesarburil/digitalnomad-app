import { CityPreview } from "@/src/domain/city/City";
import { Link } from "expo-router";
import { ImageBackground, ImageBackgroundProps, Pressable } from "react-native";
import useAppTheme from "../theme/useAppTheme";
import BlackOpacity from "./BlackOpacity";
import { Box } from "./Box";
import { Icon } from "./Icon";
import { Text } from "./Text";

type CityCardProps = {
  cityPreview: CityPreview;
  style?: ImageBackgroundProps["style"]
}

export default function CityCard({ cityPreview, style }: CityCardProps) {

  const { spacing } = useAppTheme();

  return (
    <Link push href={`/(protected)/city-details/${cityPreview.id}`} asChild>
      <Pressable>
        <ImageBackground
          source={typeof cityPreview.coverImage === 'number' ? cityPreview.coverImage : { uri: cityPreview.coverImage }}
          style={[{ width: '100%', height: 200 }, style]} imageStyle={{ borderRadius: spacing.s20 }}>
          <BlackOpacity />
          <Box style={{ flex: 1, justifyContent: "space-between", padding: spacing.s10 }}>
            <Box style={{ alignItems: 'flex-end' }}>
              <Icon name="Favorite-outline" color="mainBackground"></Icon>
            </Box>
            <Box style={{ justifyContent: "flex-end" }}>
              <Text variant="header" color="mainBackground" marginTop="s10" marginLeft="s4">{cityPreview.name}</Text>
              <Text variant="body" color="mainBackground" marginLeft="s4">{cityPreview.country}</Text>
            </Box>
          </Box>
        </ImageBackground>
      </Pressable>
    </Link>
  )
}