import {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
  } from "react";
  
  import { NewsArticle } from "@/types/news";
  import { getLatestNews } from "@/services/news/news.service";
  
  interface NewsContextType {
    news: NewsArticle[];
    loading: boolean;
    refresh: () => Promise<void>;
  }
  
  const NewsContext = createContext<NewsContextType | null>(null);
  
  export function NewsProvider({
    children,
  }: {
    children: ReactNode;
  }) {
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [loading, setLoading] = useState(true);
  
    async function refresh() {
      try {
        setLoading(true);
  
        const response = await getLatestNews();
  
        setNews(response.results);
      } finally {
        setLoading(false);
      }
    }
  
    useEffect(() => {
      refresh();
    }, []);
  
    return (
      <NewsContext.Provider
        value={{
          news,
          loading,
          refresh,
        }}
      >
        {children}
      </NewsContext.Provider>
    );
  }
  
  export function useNews() {
    const context = useContext(NewsContext);
  
    if (!context) {
      throw new Error(
        "useNews must be used inside NewsProvider"
      );
    }
  
    return context;
  }
  