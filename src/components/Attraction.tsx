import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, { interpolate, interpolateColor, SharedValue, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import theme from "../theme/theme";
import useAppTheme from "../theme/useAppTheme";
import { Box } from "./Box";
import { Icon } from "./Icon";
import { Text } from "./Text";

type AttractionProps = {
  name: string,
  description: string,
}

export default function Attraction({ name, description }: AttractionProps) {


  const [showDescription, setShowDescription] = useState(false);


  const isOpen = useSharedValue(false);
  const progress = useSharedValue(0);

  function handleOpenPress() {
    isOpen.value = !isOpen.value;
    progress.value = withTiming(isOpen.value ? 0 : 1, { duration: 250 })
  }

  return <View style={{
    marginVertical: 5,
  }}>

    <Pressable onPress={handleOpenPress}>

      <AttractionHeader title={name} progress={progress} />
      <AttractionBody description={description} isOpen={isOpen} progress={progress} />

    </Pressable>
  </View>
}

function AttractionHeader({ title, progress }: { title: string, progress: SharedValue<number> }) {
  const { colors, borderRadii } = useAppTheme();


  const iconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{
      rotate: interpolate(progress.value, [0, 1], [0, -180]) + 'deg'
    }]
  }))

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [colors.transparent, colors.greyLight]
    ),
    borderBottomEndRadius: interpolate(
      progress.value,
      [0, 1],
      [borderRadii.default, 0]
    ),
    borderBottomStartRadius: interpolate(
      progress.value,
      [0, 1],
      [borderRadii.default, 0]
    )
  }))


  return (
    <Animated.View style={[styles.header, animatedStyle]}>
      <Box flexShrink={1}>
        <Text variant="title22">{title}</Text>
      </Box>
      <Animated.View style={iconAnimatedStyle}>
        <Icon size={28} name="Chevron-down"> </Icon>
      </Animated.View>
    </Animated.View>)
}

function AttractionBody({ description, isOpen, progress }: {
  description: string,
  isOpen: SharedValue<boolean>,
  progress: SharedValue<number>
}) {



  const { borderRadii } = useAppTheme()

  const height = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(progress.value, [0, 1], [0, 1]),
      height: interpolate(progress.value, [0, 1], [0, height.value]),
      borderTopLeftRadius: interpolate(progress.value, [0, 1], [borderRadii.default, 0]),
      borderTopRightRadius: interpolate(progress.value, [0, 1], [borderRadii.default, 0])

    }
  });


  return (
    <Animated.View style={[animatedStyle, { overflow: "hidden" }]}>
      <View
        style={styles.body}
        onLayout={(e) => { height.value = e.nativeEvent.layout.height }}
      >
        <Text>{description}</Text>
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  header: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 20,
    borderColor: theme.colors.greyLight,
    borderWidth: 1
  },

  body: {
    backgroundColor: theme.colors.greyLight,
    padding: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    position: "absolute",
  }
})