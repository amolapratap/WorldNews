import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/theme/colors";

export default function SearchBar() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search"
        size={20}
        color={Colors.gray}
      />

      <TextInput
        placeholder="Search news..."
        placeholderTextColor={Colors.gray}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 52,

    backgroundColor: Colors.white,

    borderRadius: 14,

    paddingHorizontal: 15,

    flexDirection: "row",

    alignItems: "center",

    marginBottom: 25,

    borderWidth: 1,

    borderColor: Colors.border,
  },

  input: {
    flex: 1,

    marginLeft: 10,

    fontSize: 16,

    color: Colors.text,
  },
});