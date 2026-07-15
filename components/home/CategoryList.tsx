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
      paddingVertical: 10,
      paddingRight: 20,
      alignItems: "center", // ⭐ Prevent stretching
    },
  
    category: {
      paddingHorizontal: 18,
      height: 42,
      borderRadius: 21,
  
      justifyContent: "center",
      alignItems: "center",
  
      marginRight: 10,
  
      backgroundColor: Colors.white,
  
      borderWidth: 1,
      borderColor: Colors.border,
  
      alignSelf: "flex-start", // ⭐ Important
    },
  
    activeCategory: {
      backgroundColor: Colors.primary,
      borderColor: Colors.primary,
    },
  
    text: {
      fontSize: 15,
      fontWeight: "600",
      color: Colors.text,
    },
  
    activeText: {
      color: "#fff",
    },
  });