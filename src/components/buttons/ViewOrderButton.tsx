import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Colors } from "@/constants/theme";

import { useCartStore } from "@/hooks/use-cartstore";
import { Restaurant } from "@/data/restaurants";

type Props = {
  restaurant: Restaurant;
};

const ViewOrderButton = ({ restaurant }: Props) => {
  const totalItems = useCartStore((state) => state.totalItems);
  const total = useCartStore((state) => state.total);
  const setSelectedRestaurant = useCartStore(
    (state) => state.setSelectedRestaurant,
  );

  const router = useRouter();
  const insets = useSafeAreaInsets();

  if (totalItems === 0) {
    return null;
  }

  const openOrder = () => {
    setSelectedRestaurant(restaurant);
    router.push("/order");
  };

  return (
    <>
      <LinearGradient
        colors={["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, .7)"]}
        pointerEvents="none"
        style={[
          styles.gradientContainer,
          { paddingBottom: insets.bottom || 16 },
        ]}
      />
      <View
        style={[
          styles.viewOrderContaier,
          { paddingBottom: insets.bottom || 16 },
        ]}
      >
        <TouchableOpacity onPress={openOrder} style={styles.viewOrderBtn}>
          <View style={styles.viewOrderLeft}>
            <View style={styles.itemCountBadge}>
              <Text style={styles.itemCountText}>{totalItems}</Text>
            </View>
            <Text style={styles.viewOrderText}>View Order</Text>
          </View>
          <Text style={styles.viewOrderPrice}>{total.toFixed(2)}</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default ViewOrderButton;

const styles = StyleSheet.create({
  gradientContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    paddingTop: 40,
  },
  viewOrderContaier: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  viewOrderBtn: {
    backgroundColor: Colors["secondary"],
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0px 4px 12px rgba(0, 157, 224, 0.3)",
  },
  viewOrderLeft: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  itemCountBadge: {
    backgroundColor: "#fff",
    width: 28,
    height: 28,
    borderRadius: "100%",

    alignItems: "center",
    justifyContent: "center",
  },
  itemCountText: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors["secondary"],
  },
  viewOrderText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  viewOrderPrice: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
});
