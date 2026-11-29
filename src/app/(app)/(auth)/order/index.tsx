import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useRouter } from "expo-router";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/theme";

import CheckoutButton from "@/components/buttons/CheckoutButton";
import OrderItem from "@/components/OrderItem";
import { RecommendedDish } from "@/components/RecommendedDish";
import { useCartStore } from "@/hooks/use-cartstore";
import { usePopularDishes } from "@/hooks/useMenu";

const OrderScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const items = useCartStore((state) => state.items);
  const selectedRestaurant = useCartStore((state) => state.selectedRestaurant);

  const { data: recommendedDishes = [] } = usePopularDishes("rest_001");

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <View style={styles.info}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.dismiss()}
          >
            <Ionicons name="chevron-down" size={24} />
          </TouchableOpacity>
          <View style={styles.infoTextContainer}>
            <Text style={styles.infoTitle} numberOfLines={1}>
              {selectedRestaurant?.name || ""}
            </Text>
            <Text style={styles.infoSubtitle} numberOfLines={1}>
              Your Order
            </Text>
          </View>
        </View>
      </View>

      {/* ITEMS */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Order Items</Text>
            <TouchableOpacity onPress={() => router.dismiss()}>
              <Text style={styles.addMoreBtn}>+ Add More</Text>
            </TouchableOpacity>
          </View>
          {items.map((item) => (
            <OrderItem key={item.dish.id} item={item} />
          ))}
        </View>
        {/* RECOMMENDED DISHES */}
        {recommendedDishes.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recommended For You</Text>
            </View>
            <View style={styles.recommendedGrid}>
              {recommendedDishes.map((dish) => (
                <RecommendedDish key={dish.id} dish={dish} />
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      {/* CHECKOUT BUTTON */}
      <CheckoutButton />
    </View>
  );
};

export default OrderScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
  },
  info: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoTextContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingRight: 40,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 2,
  },
  infoSubtitle: {
    fontSize: 13,
    color: Colors["muted"],
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
    // backgroundColor: "#fff",
  },
  scrollContent: {
    paddingBottom: 16,
  },
  section: {
    paddingTop: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  addMoreBtn: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors["secondary"],
  },
  recommendedGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingHorizontal: 16,
  },
});
