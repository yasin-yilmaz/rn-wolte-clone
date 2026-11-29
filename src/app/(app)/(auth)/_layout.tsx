import { Stack } from "expo-router";

export const unstable_settings = {
  anchor: "(tabs)",
};

const AuthLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      <Stack.Screen
        name="(modal)/(restaurant)/[id]"
        options={{
          headerShown: false,
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />

      <Stack.Screen
        name="(modal)/locations"
        options={{
          headerShown: false,
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />

      <Stack.Screen
        name="(modal)/filter"
        options={{
          headerShown: false,
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />

      <Stack.Screen
        name="(modal)/map"
        options={{
          headerShown: false,
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />

      <Stack.Screen
        name="(modal)/(menu)/[id]"
        options={{
          headerShown: false,
          presentation: "formSheet",
          title: "",
          headerShadowVisible: false,
          sheetAllowedDetents: [1],
          sheetCornerRadius: 16,
          contentStyle: {
            backgroundColor: "white",
          },
        }}
      />
      <Stack.Screen
        name="order"

        options={{
          headerShown: false,
          presentation: "pageSheet",
          animation: "slide_from_bottom",
          title: "Orders",
        }}
      />
    </Stack>
  );
};

export default AuthLayout;
