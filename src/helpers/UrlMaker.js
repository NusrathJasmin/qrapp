import { baseURL } from "./baseURL";
import Cookies from "js-cookie"; // Moved up

const urlMaker = (image, type) => {
  let fileName;
  let tenant = Cookies.get("tenant");
  // Generate URL based on type
  switch (type) {
    default:
      [, fileName] = image.split(`${type}/`);
      return `${baseURL}/media/media/${tenant}/${type}/${fileName}`;
  }
};

export default urlMaker;
