import { Box, BoxProps } from "./Box";

export default function Divider(props: BoxProps) {
  return (
    <Box {...props}>
      <Box my="s24" height={2} width={"100%"} backgroundColor="greyLight" ></Box>
    </Box>
  )
}