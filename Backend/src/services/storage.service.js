import ImageKit, { toFile } from "@imagekit/nodejs";
import Config from "../config/config.js";

const imagekitInstance = new ImageKit({
  publicKey: Config.IMAGEKIT_PUBLIC_KEY,
  privateKey: Config.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: Config.IMAGEKIT_URL_ENDPOINT,
});

export const uploadImage = async ({ buffer, filename, folder = "Obsidian" }) => {
  try {
    const file = await toFile(buffer, filename);

    const result = await imagekitInstance.files.upload({
      file,
      fileName: filename,
      folder,
    });

    return result;
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
};
