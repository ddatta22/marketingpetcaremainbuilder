import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

// Inside src/lib/get-website.ts (no "use cache" directive)
export async function getWebsiteData(slug: string) {
  if (!slug || typeof slug !== "string") return null;
  const snap = await getDoc(doc(db, "websites", slug.trim().toLowerCase()));
  return snap.exists() ? JSON.parse(JSON.stringify(snap.data())) : null;
}