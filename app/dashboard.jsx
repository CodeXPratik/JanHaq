import { ThemedView } from "@/components/themed-view";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const NUM_COLUMNS = 3;
const GAP = 12;
const TILE_SIZE = (width - GAP * (NUM_COLUMNS + 1)) / NUM_COLUMNS;

const tiles = [
  { id: "utilities", label: "Utilities", route: "/utility" },
  { id: "finance", label: "Finance", route: "/finance", selected: true },
  { id: "health", label: "Health", route: "/health" },
  { id: "consumer", label: "Consumer Rights", route: "/consumer_rights" },
  { id: "services", label: "Corruption", route: "/corruption" },
  { id: "transport", label: "Transport", route: "/transport" },
  { id: "education", label: "Education", route: "/education" },
  { id: "safety", label: "Safety", route: "/safety" },
  { id: "rti", label: "RTI", route: "/rti" },
  { id: "more1", label: "Legal Aid", route: "/more1" },
  { id: "more2", label: "Cyber Crime", route: "/more2" },
  { id: "viewmarks", label: "Pollution", route: "/viewmarks" },
];

function Tile({ item, onPress }) {
  return (
    <Pressable onPress={() => onPress(item)} style={({ pressed }) => [styles.tileWrap, pressed && styles.pressed]}>
      <View style={[styles.tile, item.selected && styles.tileSelected]}>

        <View style={styles.iconPlaceholder}>
          <Text style={styles.iconText}>🎯</Text>
        </View>

        {/* label */}
        <View style={styles.labelWrap}>
          <Text style={styles.labelText}>{item.label}</Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function Dasboard() {
  const router = useRouter();

  function handlePress(item) {
    
    router.push(item.route);
  }

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={tiles}
        keyExtractor={(i) => i.id}
        numColumns={NUM_COLUMNS}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <Tile item={item} onPress={handlePress} />}
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: GAP },
  tileWrap: { padding: GAP / 2 },
  pressed: { opacity: 0.85 },
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    backgroundColor: "#fff8f0",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  tileSelected: { borderColor: "#ff8b66", borderWidth: 2 },
  iconPlaceholder: { flex: 1, alignItems: "center", justifyContent: "center" },
  iconText: { fontSize: 30 },
  labelWrap: {
    width: "100%",
    backgroundColor: "#ffd",
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: "center",
  },
  labelText: { fontSize: 13, color: "#6b4f3a" },
});
