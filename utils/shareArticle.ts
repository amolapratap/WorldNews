import { Share } from "react-native";

export async function shareArticle(
  title: string,
  url: string
) {
  try {
    await Share.share({
      message: `${title}\n\n${url}`,
    });
  } catch (error) {
    console.log(error);
  }
}