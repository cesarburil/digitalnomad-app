import { Pressable, PressableProps } from "react-native";
import { Box, BoxProps } from "./Box";
import { Icon, IconName } from "./Icon";
import { Text } from "./Text";

export type PillProps = {
  iconName: IconName,
  label: string,
  active: boolean,
  onPress?: PressableProps["onPress"],
}

export default function Pill({ iconName, label, active, onPress }: PillProps) {
  return (
    <Pressable onPress={onPress}>
      <Box {...boxStyle} borderColor={active ? "transparent" : "greyDark"} py="s8" backgroundColor={active ? "greyLight" : "transparent"}>
        <Icon size={16} name={iconName} color={active ? "textPrimary" : "greyDark"}></Icon>
        <Text variant="text12" color={active ? "black" : "greyDark"}>{label}</Text>
      </Box>
    </Pressable>
  )
}

const boxStyle: BoxProps = {
  flexDirection: "row",
  gap: "s4",
  borderWidth: 1,
  paddingHorizontal: "s10",
  paddingVertical: "s4",
  borderRadius: "rounded",
  borderColor: "greyDark",
  justifyContent: "center",
  alignItems: "center"
}