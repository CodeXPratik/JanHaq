import { Drawer } from "expo-router/drawer";
import React from "react";
import CustomDrawer from "@/components/custom-drawer";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

// list of screens to show in the drawer (controls visibility)
const VISIBLE_SCREENS = [
  { name: "home", label: "JanHaq" },
  { name: "dashboard", label: "Dashboard" },
  { name: "settings", label: "Settings" },
];

export default function DrawerLayout() {
  // derive header background and text colors from theme using useColorScheme
  const scheme = useColorScheme() ?? "light";
  const headerBackground = Colors[scheme].background;
  const headerTint = Colors[scheme].tint;

  return (
    <Drawer
      drawerContent={(props) => (
        <CustomDrawer {...props} visibleScreens={VISIBLE_SCREENS.map((s) => s.name)} />
      )}
      screenOptions={{
        headerTitleAlign: "center",
        headerStyle: { backgroundColor: headerBackground },
        headerTintColor: headerTint,
      }}
    >
      {/* Register screens so routing still works; the custom drawer controls visibility */}
      <Drawer.Screen name="home" options={{ title: "JanHaq" }} />
      <Drawer.Screen name="dashboard" options={{ title: "Dashboard" }} />
      <Drawer.Screen name="settings" options={{ title: "Settings" }} />

      {/* keep +not-found hidden */}
      <Drawer.Screen
        name="+not-found"
        options={{
          drawerItemStyle: { display: "none" },
        }}
      />
    </Drawer>
  );
}
