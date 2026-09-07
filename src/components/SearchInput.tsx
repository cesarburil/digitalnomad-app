import { useState } from "react";
import { TextInput, TextInputProps } from "react-native";
import useAppTheme from "../theme/useAppTheme";
import { Box, BoxProps } from "./Box";
import IconButton from "./IconButton";

export type SearchInputProps = {} & Pick<TextInputProps, "value" | "onChangeText" | "placeholder" | "placeholderTextColor">


export default function SearchInput({ value, onChangeText, placeholder }: SearchInputProps) {

  const { colors, textVariants } = useAppTheme();

  const [isFocused, setIsFocused] = useState(false);

  function onPressIconButton() {
    if (value!.length > 0) {
      onChangeText?.("")
    }
  }

  return (
    <Box {...boxStyle} borderColor={isFocused ? "greenDark" : "textSecondary"}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.greenDark}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={{
          ...textVariants.defaults,
          width: '100%',
          height: '100%',
          flexShrink: 1,
        }}
        value={value}
        onChangeText={onChangeText} />
      <IconButton name={value!.length > 0 ? "Close" : "Search-outline"} onPress={onPressIconButton} ></IconButton>
    </Box>
  )

}


const boxStyle: BoxProps = {
  padding: "s10",
  flexDirection: "row",
  flex: 1,
  justifyContent: "space-between",
  alignItems: "center",
  borderWidth: 1,
  borderRadius: "rounded",
  paddingLeft: "s20"

}