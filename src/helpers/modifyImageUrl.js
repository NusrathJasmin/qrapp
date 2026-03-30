import convertToBase64 from "./ImageInBase64";
import Cookies from "js-cookie";

export const modifyImageURL = async (url) => {
    try {
      const tenant = Cookies.get("tenant") || "abaci_edur";
      const secondMediaIndex =
        url.indexOf("media", url.indexOf("media") + 1) + "media".length;
  
      // Modifying the URL by appending tenant
      const newUrl = url.slice(0, secondMediaIndex) + "/" + tenant + url.slice(secondMediaIndex);
  
      // Convert to Base64
      const base64Result = await convertToBase64(newUrl);
  
      // Return the Base64 string directly
      return base64Result;
    } catch (error) {
      console.error("Failed to modify logo URL:", error.message);
      return null; // Return null in case of an error
    }
  };