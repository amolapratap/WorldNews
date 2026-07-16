import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/theme/colors";

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="newspaper-outline"
        size={60}
        color={Colors.gray}
      />

      <Text style={styles.title}>
        No News Found
      </Text>

      <Text style={styles.subtitle}>
        Pull down to refresh.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 50,
    alignItems: "center",
  },

  title: {
    marginTop: 15,
    fontSize: 20,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 6,
    color: Colors.gray,
  },
});