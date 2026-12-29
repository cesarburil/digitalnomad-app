import { createBox } from '@shopify/restyle';
import React from 'react';
import { Theme } from '../theme/theme';

export const Box = createBox<Theme>();

//Usability: export all props from a Box to a Screen. The type of it.
export type BoxProps = React.ComponentProps<typeof Box>