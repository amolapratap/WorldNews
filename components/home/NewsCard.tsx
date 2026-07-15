import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
  } from "react-native";
  
  import { NewsArticle } from "@/types/news";
  import { Colors } from "@/theme/colors";
  import { Ionicons } from "@expo/vector-icons";
import { formatDate } from "@/utils/formatDate";
import { router } from "expo-router";
  
  interface Props {
    article: NewsArticle;
  }
  
  export default function NewsCard({ article }: Props) {
    return (
      <Pressable 
      style={styles.card}
      onPress={() =>
        router.push({
            pathname: "/news/[id]",
            params: {
                id: article.article_id,
            },
        })
    }

      >
        <Image
          source={{
            uri:
              article.image_url ||
              "https://picsum.photos/300/300",
          }}
          style={styles.image}
        />
  
                <View style={styles.content}>
                <Text
                    numberOfLines={3}
                    style={styles.title}
                >
                    {article.title}
                </Text>
        
                <Text
                    numberOfLines={2}
                    style={styles.description}
                >
                    {article.description}
                </Text>
        
                <View style={styles.footer}>

            <View>

                <Text style={styles.source}>
                    {article.source_name}
                </Text>

                <Text style={styles.time}>
                    {formatDate(article.pubDate)}
                </Text>

            </View>

            <Ionicons
                name="bookmark-outline"
                size={24}
                color="#444"
            />

        </View>
          
        </View>
      </Pressable>
    );
  }
  
  const styles = StyleSheet.create({
    card:{
        flexDirection:"row",
    
        backgroundColor:"#fff",
    
        borderRadius:18,
    
        padding:10,
    
        marginBottom:16,
    
        shadowColor:"#000",
    
        shadowOpacity:0.08,
    
        shadowRadius:8,
    
        shadowOffset:{
            width:0,
            height:4,
        },
    
        elevation:3,
    },
  
    image: {
      width: 110,
      height: 110,
      borderRadius:14,
    },
  
    content: {
      flex: 1,
  
      padding: 12,
  
      justifyContent: "space-between",
    },
  
    title: {
      fontSize: 16,
  
      fontWeight: "700",
  
      color: Colors.black,
    },
  
    description: {
      color: Colors.gray,
  
      fontSize: 13,
  
      marginTop: 5,
    },
  
    source: {
      color: Colors.primary,
  
      fontWeight: "600",
  
      marginTop: 10,
    },

    footer:{
        flexDirection:"row",
    
        justifyContent:"space-between",
    
        alignItems:"center",
    
        marginTop:12,
    },
    
    time:{
        color:"#999",
    
        marginTop:3,
    
        fontSize:12,
    },
  });
