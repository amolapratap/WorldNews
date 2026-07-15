import { View, Text, StyleSheet, Pressable } from "react-native";
import { Colors } from "@/theme/colors";

interface Props {
  title: string;
  showMore?: boolean;
}

export default function SectionTitle({
  title,
  showMore = true,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      {showMore && (
        <Pressable>
          <Text style={styles.more}>See All</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginTop: 10,
    marginBottom: 14,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",

    color: Colors.black,
  },

  more: {
    color: Colors.primary,
    fontWeight: "600",
  },
});