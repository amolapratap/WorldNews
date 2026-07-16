import { Image } from "expo-image";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { NewsArticle } from "@/types/news";

interface Props {
  article: NewsArticle;
}

export default function HeroNewsCard({
  article,
}: Props) {
  return (
    <Pressable style={styles.card}>
      <Image
        source={
          article.image_url ??
          "https://picsum.photos/800/600"
        }
        style={styles.image}
        contentFit="cover"
        transition={300}
      />

      <View style={styles.overlay}>
        <Text style={styles.category}>
          {article.category?.[0] ?? "News"}
        </Text>

        <Text
          numberOfLines={2}
          style={styles.title}
        >
          {article.title}
        </Text>

        <Text style={styles.source}>
          {article.source_name}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
  },

  image: {
    height: 220,

    justifyContent: "flex-end",
  },

  imageRadius: {
    borderRadius: 22,
  },

  overlay: {
    padding: 18,

    backgroundColor: "rgba(0,0,0,0.35)",

    borderBottomLeftRadius: 22,

    borderBottomRightRadius: 22,
  },

  category: {
    color: "#fff",

    fontSize: 13,

    textTransform: "capitalize",

    marginBottom: 6,
  },

  title: {
    color: "#fff",

    fontWeight: "700",

    fontSize: 21,
  },

  source: {
    color: "#fff",

    marginTop: 10,

    opacity: 0.8,
  },

  card:{
    borderRadius:22,

    overflow:"hidden",

    marginBottom:24,

    backgroundColor:"#fff",
},
});