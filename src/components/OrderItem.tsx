import { useRef } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

import * as Haptics from "expo-haptics";

import ReanimatedSwipeable, {
  SwipeableMethods,
} from "react-native-gesture-handler/ReanimatedSwipeable";
import Animated, {
  Easing,
  SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/theme";

import { TCartItem, useCartStore } from "@/hooks/use-cartstore";

type Props = {
  item: TCartItem;
};

const THRESHOLD = 50;

const RightAction = (
  progress: SharedValue<number>,
  drag: SharedValue<number>,
) => {
  const hasReachedThresholdUp = useSharedValue(false);
  const hasReachedThresholdDown = useSharedValue(false);

  useAnimatedReaction(
    () => {
      return drag.value;
    },
    (dragValue) => {
      if (Math.abs(dragValue) > THRESHOLD && hasReachedThresholdUp.value) {
        scheduleOnRN(Haptics.impactAsync, Haptics.ImpactFeedbackStyle.Medium);
        hasReachedThresholdUp.value = true;
        hasReachedThresholdDown.value = false;
      } else if (
        Math.abs(dragValue) < THRESHOLD &&
        !hasReachedThresholdDown.value
      ) {
        scheduleOnRN(Haptics.impactAsync, Haptics.ImpactFeedbackStyle.Medium);
        hasReachedThresholdUp.value = false;
        hasReachedThresholdDown.value = true;
      }
    },
  );

  const iconStyleAnimation = useAnimatedStyle(() => {
    const translateX = drag.value > -THRESHOLD ? drag.value + THRESHOLD : 0;

    return {
      transform: [{ translateX }],
    };
  });

  return (
    <Animated.View style={styles.rightActionContainer}>
      <Animated.View style={[styles.rightActionIcon, iconStyleAnimation]}>
        <Ionicons name="trash" size={24} color="#fff" />
      </Animated.View>
    </Animated.View>
  );
};

const OrderItem = ({ item }: Props) => {
  const removeItem = useCartStore((state) => state.removeItem);

  const reanimatedRef = useRef<SwipeableMethods>(null);
  const heightAnimation = useSharedValue(90);
  const opacityAnimation = useSharedValue(1);

  const animtedStyle = useAnimatedStyle(() => {
    return {
      height: heightAnimation.value,
      opacity: opacityAnimation.value,
    };
  });

  const openHandler = () => {
    // eslint-disable-next-line
    heightAnimation.value = withTiming(0, {
      duration: 300,
      easing: Easing.inOut(Easing.ease),
    });
    // eslint-disable-next-line
    opacityAnimation.value = withTiming(
      0,
      {
        duration: 300,
        easing: Easing.inOut(Easing.ease),
      },
      () => {
        scheduleOnRN(removeItem, item.dish.id);
      },
    );
  };

  return (
    <Animated.View style={animtedStyle}>
      <ReanimatedSwipeable
        ref={reanimatedRef}
        friction={2}
        enableTrackpadTwoFingerGesture
        rightThreshold={50}
        onSwipeableWillOpen={openHandler}
        renderRightActions={RightAction}
      >
        <View style={styles.orderItem}>
          <View style={styles.quantityControl}>
            <Text style={styles.quantityText}>{item.quantity}</Text>
          </View>

          <View style={styles.itemDetails}>
            <Text style={styles.itemTitle}>{item.dish.name}</Text>
            <Text style={styles.itemMeta}>
              {item.quantity} X {item.dish.price.toFixed(2)} $
            </Text>
            <Text style={styles.itemPrice}>
              {(item.dish.price * item.quantity).toFixed(2)}
            </Text>
          </View>
          <Image source={item.dish.image!} style={styles.itemImage} />
        </View>
      </ReanimatedSwipeable>
    </Animated.View>
  );
};

export default OrderItem;

const styles = StyleSheet.create({
  orderItem: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    backgroundColor: "#fff",
  },
  quantityControl: {
    width: 40,
    height: 40,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityText: {
    fontSize: 16,
    fontWeight: "600",
  },
  itemDetails: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  itemImage: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  itemMeta: {
    fontSize: 13,
    color: Colors["muted"],
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors["secondary"],
  },
  rightActionContainer: {
    backgroundColor: "#ff3b30",
    zIndex: 30,
    flex: 1,

    justifyContent: "center",
    alignItems: "flex-end",
  },
  rightActionIcon: {
    width: 50,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
});
