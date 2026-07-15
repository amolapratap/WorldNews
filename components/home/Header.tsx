import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/theme/colors";

export default function Header() {
  return (
    <>
      <View style={styles.topRow}>
        <Text style={styles.greeting}>👋 Good Morning</Text>

        <Pressable style={styles.notification}>
          <Ionicons
            name="notifications-outline"
            size={26}
            color={Colors.black}
          />

          <View style={styles.badge}>
            <Text style={styles.badgeText}>3</Text>
          </View>
        </Pressable>
      </View>

      <Text style={styles.title}>World News</Text>
    </>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  greeting: {
    fontSize: 18,
    color: Colors.gray,
  },

  title: {
    marginTop: 8,
    marginBottom: 24,

    fontSize: 42,
    fontWeight: "800",

    color: Colors.black,
  },

  notification: {
    position: "relative",
  },

  badge: {
    position: "absolute",
    right: -4,
    top: -3,

    width: 18,
    height: 18,

    borderRadius: 9,

    backgroundColor: "#EF4444",

    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
});