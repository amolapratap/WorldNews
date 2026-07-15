import { ScrollView, Pressable, Text, StyleSheet } from "react-native";
import { Colors } from "@/theme/colors";

const categories = [
  "World",
  "Technology",
  "Business",
  "Sports",
  "Health",
  "Science",
];

export default function CategoryList() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((item, index) => (
        <Pressable
          key={index}
          style={[
            styles.category,
            index === 1 && styles.activeCategory,
          ]}
        >
          <Text
            style={[
              styles.text,
              index === 1 && styles.activeText,
            ]}
          >
            {item}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 20,
  },

  category: {
    backgroundColor: Colors.white,

    paddingHorizontal: 18,

    paddingVertical: 10,

    borderRadius: 25,

    marginRight: 10,

    borderWidth: 1,

    borderColor: Colors.border,
  },

  activeCategory: {
    backgroundColor: Colors.primary,
  },

  text: {
    color: Colors.text,

    fontWeight: "600",
  },

  activeText: {
    color: Colors.white,
  },
});