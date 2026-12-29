import { Pressable, PressableProps } from "react-native";
import useAppTheme from "../theme/useAppTheme";
import { Box } from "./Box";
import { Icon, IconName } from "./Icon";

export type IconButtonProps = {
  name: IconName,
  onPress: PressableProps["onPress"]
};


export default function IconButton({ name, onPress }: IconButtonProps) {

  const { boxShadows } = useAppTheme();

  return (
    <Pressable onPress={onPress}>
      <Box
        width={50}
        height={50}
        backgroundColor="greenDark"
        justifyContent="center"
        alignItems="center"
        borderRadius="rounded"
        style={{ boxShadow: boxShadows.glow }}>


        <Icon name={name} color="white"></Icon>
      </Box>
    </Pressable>
  )

} 