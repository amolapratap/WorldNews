import { View, Text, StyleSheet } from "react-native";
import { Colors } from "@/theme/colors";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>👋 Good Morning</Text>

      <Text style={styles.title}>World News</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  greeting: {
    color: Colors.gray,
    fontSize: 16,
  },

  title: {
    marginTop: 5,
    fontSize: 30,
    fontWeight: "700",
    color: Colors.black,
  },
});