import { View, Text, StyleSheet } from "react-native";

export default function BookmarkScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>❤️ Bookmarks</Text>
      <Text style={styles.subtitle}>Your saved news will appear here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
  },

  subtitle: {
    marginTop: 10,
    color: "gray",
  },
});