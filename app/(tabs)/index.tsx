import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";
import Header from "@/components/home/Header";
import SearchBar from "@/components/home/SearchBar";
import CategoryList from "@/components/home/CategoryList";
import { Colors } from "@/theme/colors";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <SearchBar />
      <CategoryList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },
});