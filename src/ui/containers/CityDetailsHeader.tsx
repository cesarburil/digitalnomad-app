import { router } from "expo-router";
import { ImageBackground, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { City } from "../../domain/city/City";
import BlackOpacity from "../components/BlackOpacity";
import { Box } from "../components/Box";
import CategoryPill from "../components/CategoryPill";
import { Icon } from "../components/Icon";
import IconButton from "../components/IconButton";

type CityDetailsHeaderProps = Pick<City, "categories" | "coverImage">


export default function CityDetailsHeader({ coverImage, categories }: CityDetailsHeaderProps) {
  const { top } = useSafeAreaInsets();
  return (
    <Box>


      <ImageBackground
        source={typeof coverImage === 'number' ? coverImage : { uri: coverImage }}
        style={{ width: '100%', height: 250 }}
        imageStyle={{ borderBottomLeftRadius: 20, borderBottomRightRadius: 20 }}>

        <BlackOpacity />
        <Box padding="s14" style={{ paddingTop: top }}>
          <Box flexDirection="row" justifyContent="space-between" alignItems="center">
            <IconButton onPress={() => router.back()} name="Chevron-left"></IconButton>
            <Icon name="Favorite-outline" color="white" ></Icon>
          </Box>
        </Box>
      </ImageBackground>

      <ScrollView bounces={false} horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: -18 }}>
        <Box px="s8" g="s8" flexDirection="row" alignItems="center">
          {categories?.map(category => <CategoryPill key={category.id} active category={category}></CategoryPill>)}
        </Box>
      </ScrollView>
    </Box>
  )
}