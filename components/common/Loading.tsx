import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Colors } from "@/theme/colors";

interface Props {
  message?: string;
}

export default function Loading({
  message = "Loading latest news...",
}: Props) {
  return (
    <View style={styles.container}>
      <ActivityIndicator
        size="large"
        color={Colors.primary}
      />

      <Text style={styles.text}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  text: {
    marginTop: 15,
    color: Colors.gray,
    fontSize: 16,
  },
});