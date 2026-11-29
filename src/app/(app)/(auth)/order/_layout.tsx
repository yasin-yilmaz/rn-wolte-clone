import { StyleSheet } from "react-native";

import { Stack } from "expo-router";

const OrderLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Orders",
          headerShown: false,
          contentStyle: { backgroundColor: "#fff" },
        }}
      />
      <Stack.Screen
        name="checkout"
        options={{
          title: "Checkout",
          headerBackButtonDisplayMode: "minimal",
          contentStyle: { backgroundColor: "#fff" },
        }}
      />
    </Stack>
  );
};

export default OrderLayout;

const styles = StyleSheet.create({});
