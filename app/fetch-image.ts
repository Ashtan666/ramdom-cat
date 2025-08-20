"use server";

import { CAT_API_KEY } from "./env";

interface Image {
  url: string;
}

export async function fetchImage(): Promise<Image> {
  const res = await fetch("https://api.thecatapi.com/v1/images/search", {
    headers: { "x-api-key": CAT_API_KEY },
  });
  const images: unknown = await res.json();
  console.log("fetchImage: 画像情報を取得しました", images);
  if (!isImageArray(images)) {
    throw new Error("取得したデータが正しくありません");
  }
  if (!images[0]) {
    throw new Error("データがありません");
  }
  return images[0];
}

function isImageArray(value: unknown): value is Image[] {
  // valueが配列であること
  if (!Array.isArray(value)) {
    return false;
  }
  // 配列の要素全てがImage型であること
  if (!value.every(isImage)) {
    return false;
  }
  return true;
}

function isImage(value: unknown): value is Image {
  if (typeof value !== "object" || value == null) {
    return false;
  }
  //valueにurlフィールドがあること
  if (!("url" in value)) {
    return false;
  }
  // urlフィールドが文字列であること
  if (typeof (value as Image).url !== "string") {
    return false;
  }
  return true;
}
