import createIconSetFromIcoMoon from "@expo/vector-icons/createIconSetFromIcoMoon";
import { ThemeColors } from "../theme/theme";
import useAppTheme from "../theme/useAppTheme";

const IconFromIcoMoon = createIconSetFromIcoMoon(
  require("../../../assets/icomoon/selection.json"),
  'IcoMoon',
  'icomoon.ttf'
)

export type IconProp = {
  name: IconName;
  color?: ThemeColors;
  size?: number,
}

export type IconName =
  | "Adventure"
  | "Beach"
  | "Chevron-down"
  | "Chevron-left"
  | "Chevron-right"
  | "Chevron-up"
  | "Close"
  | "Culture"
  | "Explore"
  | "Favorite-fill"
  | "Favorite-outline"
  | "Gastronomy"
  | "Group"
  | "History"
  | "Home-fill"
  | "Home-outline"
  | "Luxury"
  | "Nature"
  | "Search-outline"
  | "Shopping"
  | "Star"
  | "Urban"
  | "Person-fill"
  | "Person-outline"
  | "Logout";

export function Icon({ name, color = 'textPrimary', size = 24 }: IconProp) {

  const { colors } = useAppTheme();

  return <IconFromIcoMoon name={name} size={size} color={colors[color]} />
}