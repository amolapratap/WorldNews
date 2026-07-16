import { useEffect, useState } from "react";
import {
  ScrollView,
  FlatList,
  Text,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/home/Header";
import SearchBar from "@/components/home/SearchBar";
import CategoryList from "@/components/home/CategoryList";
import SectionTitle from "@/components/home/SectionTitle";
import HeroNewsCard  from "@/components/home/HeroNewsCard";
import NewsCard  from "@/components/home/NewsCard"
import { useNews } from "@/context/NewsContext";
import Loading from "@/components/common/Loading";
import EmptyState from "@/components/common/EmptyState";

import { getLatestNews } from "@/services/news/news.service";
import { NewsArticle } from "@/types/news";
import { Colors } from "@/theme/colors";




export default function HomeScreen() {

  const { news, loading, refresh } = useNews();
  if (loading && news.length === 0) {
    return <Loading />;
  }


  return (
    <SafeAreaView style={styles.container}>


<FlatList
  data={news}
  keyExtractor={(item) => item.article_id}
  showsVerticalScrollIndicator={false}
  contentContainerStyle={styles.content}
  refreshing={loading}
  onRefresh={refresh}
  ListEmptyComponent={<EmptyState />}
  ListHeaderComponent={
    <>
      <Header />

      <SearchBar />

      <CategoryList />

      <SectionTitle title="🔥 Breaking News" />

      {news.length > 0 && (
        <HeroNewsCard article={news[0]} />
      )}

      <SectionTitle title="📰 Latest News" />
    </>
  }
  renderItem={({ item, index }) => {
    if (index === 0) return null;

    return <NewsCard article={item} />;
  }}
/>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },
  content: {
    paddingBottom: 30,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 15,
  },
});