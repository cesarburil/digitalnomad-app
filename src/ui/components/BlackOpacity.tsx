import useAppTheme from "../theme/useAppTheme";
import { Box } from "./Box";

export default function BlackOpacity() {

  const { colors } = useAppTheme()

  return (

    <Box style={{ width: '100%', height: '100%', position: 'absolute', opacity: 0.5, borderRadius: 20, backgroundColor: colors.greenDark }}></Box>
  )
}