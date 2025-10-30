import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import React from "react";
import { ThemedView } from "./themed-view";

/**
 * CustomDrawer
 * Props:
 * - visibleScreens?: string[]  (optional) list of route names to show in the drawer
 * - all other props passed from react-navigation drawer
 */
export default function CustomDrawer(Props) {
    const { visibleScreens, ...rest } = Props;

    // If visibleScreens is provided, filter the state.routes so DrawerItemList only
    // renders those entries. This avoids manually hiding each screen.
    let filteredState = rest.state;
    if (visibleScreens && rest.state && Array.isArray(rest.state.routes)) {
        filteredState = {
            ...rest.state,
            routes: rest.state.routes.filter((r) => visibleScreens.includes(r.name)),
        };
    }

    const scheme = useColorScheme() ?? 'light';
    const textColor = Colors[scheme].text;
    const activeTint = Colors[scheme].tint;

    // safe guards
    const routes = (filteredState && filteredState.routes) || [];
    const currentIndex = rest.state?.index ?? 0;

    return (
        <ThemedView style={{ flex: 1 }}>
            <DrawerContentScrollView {...rest}>
                {routes.map((route, idx) => {
                    const descriptor = rest.descriptors?.[route.key] || {};
                    const options = descriptor.options || {};
                    const label = options.drawerLabel ?? options.title ?? route.name;
                    const focused = rest.state?.routes?.[currentIndex]?.key === route.key;

                    return (
                        <DrawerItem
                            key={route.key}
                            label={label}
                            focused={focused}
                            activeTintColor={activeTint}
                            inactiveTintColor={textColor}
                            labelStyle={{ color: focused ? activeTint : textColor }}
                            onPress={() => rest.navigation.navigate(route.name)}
                        />
                    );
                })}
            </DrawerContentScrollView>
        </ThemedView>
    );
}