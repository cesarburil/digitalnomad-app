import React, { PropsWithChildren } from "react";
import { Box, BoxProps } from "./Box";

export default function Screen({ children, ...boxProps }: PropsWithChildren & BoxProps & { scrollable?: boolean }) {
  return <>
    <Box {...boxProps} flex={1} backgroundColor="mainBackground">{children}</Box>
  </>
}