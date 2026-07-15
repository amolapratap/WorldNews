import * as WebBrowser from "expo-web-browser";

export async function openArticle(url: string) {
  try {
    await WebBrowser.openBrowserAsync(url);
  } catch (error) {
    console.log(error);
  }
}
