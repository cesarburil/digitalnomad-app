import { useTheme } from "@shopify/restyle";
import { Theme } from "./theme";

export default function useAppTheme() {
  return useTheme<Theme>();
}
