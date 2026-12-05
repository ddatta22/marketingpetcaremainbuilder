import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

function serializeFirestoreData<T>(data: T): T {
  return JSON.parse(JSON.stringify(data));
}

export async function getWebsiteData(slug: string) {
  "use cache";

  if (!slug || typeof slug !== "string") return null;

  const cleanSlug = slug.trim().toLowerCase();

  // Register the exact tag that publishWebsiteUpdatesAction expires
  cacheTag(`website-${cleanSlug}`);
  cacheLife("max"); // Stays cached until you hit "Publish Updates"

  const snap = await getDoc(doc(db, "websites", cleanSlug));
  if (!snap.exists()) return null;

  const data = serializeFirestoreData(snap.data());

  // Also tag by custom domain if present, so purging either tag clears this entry
  if (data?.customDomain) {
    const cleanDomain = data.customDomain
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .replace(/\/$/, "")
      .trim()
      .toLowerCase();

    cacheTag(`website-${cleanDomain}`);
  }

  return data;
}