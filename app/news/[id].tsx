import { SafeAreaView } from "react-native-safe-area-context";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { useNews } from "@/context/NewsContext";
import { Colors } from "@/theme/colors";
import { formatDate } from "@/utils/formatDate";
import { openArticle } from "@/utils/openArticle";
import { shareArticle } from "@/utils/shareArticle";

export default function NewsDetails() {
  const { id } = useLocalSearchParams();

  const { news } = useNews();

  const article = news.find(
    (item) => item.article_id === id
  );

  if (!article) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Article not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <Image
          source={{
            uri:
              article.image_url ??
              "https://picsum.photos/800/500",
          }}
          style={styles.image}
        />

        <Pressable
          style={styles.back}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={26}
            color="white"
          />
        </Pressable>

        <View style={styles.content}>

          <Text style={styles.category}>
            {article.category?.[0]}
          </Text>

          <Text style={styles.title}>
            {article.title}
          </Text>

          <Text style={styles.meta}>
            {article.source_name} •{" "}
            {formatDate(article.pubDate)}
          </Text>

          <Text style={styles.description}>
            {article.description ??
              "No description available."}
          </Text>

        </View>

        <Pressable
  style={styles.actionButton}
  onPress={() => openArticle(article.link)}
>
  <Ionicons
    name="globe-outline"
    size={22}
    color="#fff"
  />

  <Text style={styles.actionText}>
    Read Full Article
  </Text>
</Pressable>

<Pressable
  style={styles.secondaryButton}
  onPress={() =>
    shareArticle(article.title, article.link)
  }
>
  <Ionicons
    name="share-social-outline"
    size={22}
    color={Colors.primary}
  />

  <Text style={styles.secondaryText}>
    Share Article
  </Text>
</Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}





const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
    },
  
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
  
    image: {
      width: "100%",
      height: 280,
    },
  
    back: {
      position: "absolute",
      top: 55,
      left: 20,
  
      width: 42,
      height: 42,
  
      borderRadius: 21,
  
      backgroundColor: "rgba(0,0,0,.45)",
  
      justifyContent: "center",
      alignItems: "center",
    },
  
    content: {
      padding: 20,
    },
  
    category: {
      color: Colors.primary,
  
      fontWeight: "700",
  
      textTransform: "capitalize",
    },
  
    title: {
      fontSize: 30,
  
      fontWeight: "800",
  
      marginTop: 10,
    },
  
    meta: {
      color: Colors.gray,
  
      marginTop: 10,
    },
  
    description: {
      marginTop: 22,
  
      lineHeight: 28,
  
      fontSize: 17,
    },

    actionButton: {
        marginTop: 30,
      
        backgroundColor: Colors.primary,
      
        borderRadius: 14,
      
        height: 54,
      
        flexDirection: "row",
      
        justifyContent: "center",
      
        alignItems: "center",
      },
      
      actionText: {
        color: "#fff",
      
        marginLeft: 10,
      
        fontWeight: "700",
      
        fontSize: 16,
      },

      secondaryButton: {
        marginTop: 15,
      
        borderRadius: 14,
      
        borderWidth: 1,
      
        borderColor: Colors.primary,
      
        height: 54,
      
        justifyContent: "center",
      
        alignItems: "center",
      
        flexDirection: "row",
      },
      
      secondaryText: {
        color: Colors.primary,
      
        marginLeft: 10,
      
        fontWeight: "700",
      },

  });