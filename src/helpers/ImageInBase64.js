const convertToBase64 = async (input) => {
    if (input instanceof File || input instanceof Blob) {
      // File or Blob
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(input);
      });
    } else if (typeof input === "string") {
      // URL
      try {
        const response = await fetch(input);
        const blob = await response.blob();
        return convertToBase64(blob); // Recursively call for Blob
      } catch (error) {
        throw new Error("Failed to fetch image from URL: " + error.message);
      }
    } else {
      throw new Error("Unsupported input type. Must be File, Blob, or URL.");
    }
  };
  
  export default convertToBase64;
  