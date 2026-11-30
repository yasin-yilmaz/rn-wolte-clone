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
      <Stack.Screen
        name="schedule"
        options={{
          title: "Schedule",
          headerBackButtonDisplayMode: "minimal",
          contentStyle: { backgroundColor: "#fff" },
          presentation: "formSheet",
          sheetCornerRadius: 24,
          sheetGrabberVisible: true,
          sheetAllowedDetents: [0.5],
        }}
      />
    </Stack>
  );
};

export default OrderLayout;
