import React, { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ImageSource,
  ScrollView,
  ScrollViewInstance,
  SectionList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Link, useLocalSearchParams, useRouter } from "expo-router";

import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

import { Ionicons } from "@expo/vector-icons";

import { Colors } from "@/constants/theme";

import ViewOrderButton from "@/components/buttons/ViewOrderButton";
import MenuItem from "@/components/MenuItem";
import RestaurantDetailHeader from "@/components/RestaurantDetailHeader";
import { useMenu } from "@/hooks/useMenu";
import { useRestaurant } from "@/hooks/useRestaurants";
import { Dish } from "@/data/restaurant_menu";

const { width: windowWidth } = Dimensions.get("window");
const IMAGE_HEIGHT = 300;
const STICKY_THRESHOLD_START = 260;
const STICKY_THRESHOLD_END = 320;

const AnimatedSectionList = Animated.createAnimatedComponent(SectionList<Dish>);

const RestaurantDetailModal = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [activeCategory, setActiveCategory] = useState(0);

  const sectionListRef = useRef<SectionList>(null);
  const categoryScrollRef = useRef<ScrollViewInstance>(null);

  const scrollOffset = useSharedValue(0);

  const insets = useSafeAreaInsets();

  const categoryTabWidth = 100;

  const { data: restaurant, isLoading: isRestaurantLoading } =
    useRestaurant(id);

  const { data: menu = [], isLoading: isMenuLoading } = useMenu(id);

  const sections = menu.map((category) => ({
    title: category.category,
    subtitle: category.subtitle,
    data: category.dishes,
  }));

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollOffset.value = event.contentOffset.y;
    },
  });

  const parallaxStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollOffset.value,
      [-100, 0],
      [1.5, 1],
      Extrapolation.CLAMP,
    );

    const translateY = interpolate(
      scrollOffset.value,
      [0, 400],
      [0, -150],
      Extrapolation.CLAMP,
    );

    return {
      transform: [{ scale }, { translateY }],
    };
  });

  const overlayStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, 120],
      [0, 1],
      Extrapolation.CLAMP,
    );

    return {
      opacity,
    };
  });

  const stickyTabsStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [STICKY_THRESHOLD_START, STICKY_THRESHOLD_END],
      [0, 1],
      Extrapolation.CLAMP,
    );

    return {
      opacity,
    };
  });

  const selectCategoryHandler = (index: number) => {
    setActiveCategory(index);
    if (sectionListRef.current) {
      sectionListRef.current.scrollToLocation({
        sectionIndex: index,
        itemIndex: 0,
        animated: true,
        viewOffset: insets.top + 100,
      });
      scrollCategoryTabIntoView(index);
    }
  };

  const scrollCategoryTabIntoView = (index: number) => {
    if (categoryScrollRef.current) {
      categoryScrollRef.current.scrollTo({
        x: index * categoryTabWidth - windowWidth / 2 + categoryTabWidth / 2,
        animated: true,
      });
    }
  };

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: any) => {
      if (viewableItems.length > 0) {
        const firstVisibleSection = viewableItems[0].section;
        const sectionIndex = sections.findIndex(
          (s) => s.title === firstVisibleSection.title,
        );
        if (sectionIndex !== -1 && sectionIndex !== activeCategory) {
          setActiveCategory(sectionIndex);
          scrollCategoryTabIntoView(sectionIndex);
        }
      }
    },
    [sections, activeCategory],
  );

  if (!id) {
    return router.push("/(app)/(tabs)/(restaurants)/");
  }

  if (isRestaurantLoading || isMenuLoading)
    return (
      <View>
        <ActivityIndicator size="large" color={Colors["secondary"]} />
      </View>
    );

  if (!restaurant)
    return (
      <View>
        <Text>Restaurant not found</Text>
        <Link href="/(app)/(tabs)/(restaurants)/">asd</Link>
      </View>
    );

  return (
    <View style={styles.container}>
      <Animated.Image
        resizeMode={"cover"}
        source={restaurant.image as ImageSource}
        style={[styles.bgImage, parallaxStyle]}
      />

      <Animated.View style={[styles.whiteOverlay, overlayStyle]} />

      <View style={{ zIndex: 10 }}>
        <RestaurantDetailHeader scrollOffset={scrollOffset} />
      </View>

      <Animated.View
        style={[
          styles.stickyTabsOverlay,
          stickyTabsStyle,
          { top: insets.top + 64 },
        ]}
      >
        <View style={styles.categoryTabsContainer}>
          <ScrollView
            horizontal
            ref={categoryScrollRef}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryTabs}
          >
            {menu.map((category, index) => (
              <TouchableOpacity
                key={`stciky-${index}`}
                style={[
                  styles.categoryTab,
                  activeCategory === index && styles.categoryTabActive,
                ]}
                onPress={() => selectCategoryHandler(index)}
              >
                <Text
                  style={[
                    styles.categoryTabText,
                    activeCategory === index && styles.categoryTabTextActive,
                  ]}
                >
                  {category.category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Animated.View>

      <AnimatedSectionList
        ref={sectionListRef}
        sections={sections}

        onScroll={scrollHandler}
        scrollEventThrottle={16}
        stickySectionHeadersEnabled={false}

        onViewableItemsChanged={onViewableItemsChanged}

        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <MenuItem dish={item} />}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.subtitle && (
              <Text style={styles.sectionSubtitle}>{section.subtitle}</Text>
            )}
          </View>
        )}
        ListHeaderComponent={
          <>
            <View style={styles.imageSpacer} />
            <View style={styles.whiteContentContainer}>
              <Svg
                height={30}
                width={windowWidth}
                viewBox={`0 0 ${windowWidth} 30`}
                style={{ position: "absolute", top: -29, left: 0 }}
              >
                <Path
                  d={`M 0,30 Q ${windowWidth / 2},0 ${windowWidth},30 L ${windowWidth},30 L 0,30 Z`}
                  fill="#ffff"
                />
              </Svg>
              <View style={styles.logoContainer}>
                <Image source={restaurant.image!} style={styles.logo} />
              </View>

              {/* RESTAURANT INFO */}
              <View style={styles.restaurantInfo}>
                <Text style={styles.restaurantName}>{restaurant.name}</Text>
                <View style={styles.infoRow}>
                  <Ionicons name="star-outline" size={16} color="#666" />
                  <Text style={styles.infoText}>{restaurant.rating}</Text>
                  <Text style={styles.infoDot}>•</Text>
                  <Text style={styles.infoText}>Open until 21:30</Text>
                  <Text style={styles.infoDot}>•</Text>
                  <Text style={styles.infoText}>
                    Min. order {restaurant.minOrder.toFixed(2)} €
                  </Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="bicycle-outline" size={16} color="#666" />
                  <Text style={styles.infoText}>
                    {restaurant.deliveryFee.toFixed(2)} €
                  </Text>
                  <Text style={styles.infoDot}>•</Text>
                  <TouchableOpacity>
                    <Text style={styles.moreLink}>More</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* DELIOVERY INFO */}
              <View style={styles.deliveryInfo}>
                <TouchableOpacity style={styles.deliveryButton}>
                  <Ionicons name="bicycle" size={16} color="#009de0" />
                  <Text style={styles.deliveryText}>
                    Delivery {restaurant.deliveryTime}
                  </Text>
                  <Ionicons name="chevron-down" size={16} color="#009de0" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconButtonSmall}>
                  <Ionicons name="people-outline" size={20} color="#009de0" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconButtonSmall}>
                  <Ionicons
                    name="share-social-outline"
                    size={20}
                    color="#009de0"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </>
        }
        showsVerticalScrollIndicator={false}
      />
      <ViewOrderButton restaurant={restaurant} />
    </View>
  );
};

export default RestaurantDetailModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors["background"],
  },
  bgImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    width: windowWidth,
    height: IMAGE_HEIGHT,
  },
  sectionHeader: {
    padding: 16,
    backgroundColor: Colors["background"],
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: Colors["muted"],
  },
  imageSpacer: {
    height: IMAGE_HEIGHT - 60,
  },
  whiteContentContainer: {
    backgroundColor: Colors["background"],
    marginTop: -30,
    paddingTop: 30,
    overflow: "visible",
  },
  logoContainer: {
    alignItems: "center",
    marginTop: -80,
    paddingBottom: 16,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: Colors["background"],
    borderWidth: 3,
    borderColor: Colors["background"],
    boxShadow: "0 4px 10px 2px rgba(0, 0, 0, .3)",
  },
  restaurantInfo: {
    paddingHorizontal: 16,
    alignItems: "center",
    marginBottom: 16,
  },
  restaurantName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000",
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: "#666",
  },
  infoDot: {
    fontSize: 14,
    color: "#999",
  },
  moreLink: {
    fontSize: 14,
    color: Colors.secondary,
    fontWeight: "600",
  },
  deliveryInfo: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 8,
  },
  deliveryButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0f9ff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 6,
  },
  deliveryText: {
    fontSize: 14,
    color: Colors.secondary,
    fontWeight: "600",
  },
  iconButtonSmall: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#f0f9ff",
    alignItems: "center",
    justifyContent: "center",
  },
  whiteOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    width: windowWidth,
    height: IMAGE_HEIGHT,
    backgroundColor: Colors["background"],
  },
  stickyTabsOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: "#fff",
  },
  categoryTabsContainer: {
    boxShadow: "0px 4px 2px -2px rgba(0, 0, 0, 0.1)",
  },
  categoryTabs: {
    paddingTop: 12,
    paddingHorizontal: 16,
    gap: 20,
  },
  categoryTab: {
    paddingBottom: 12,
  },
  categoryTabActive: {
    borderBottomWidth: 3,
    borderBottomColor: Colors["secondary"],
  },
  categoryTabText: {
    fontSize: 15,
    color: Colors["muted"],
    fontWeight: "500",
  },
  categoryTabTextActive: {
    color: Colors["secondary"],
    fontWeight: "600",
  },
});
