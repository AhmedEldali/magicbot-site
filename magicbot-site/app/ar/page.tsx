import type { Metadata } from "next";
import Home from "../Home";

export const metadata: Metadata = {
  title: "ماجيك بوت لاستشارات تقنية المعلومات | Magicbot",
  description: "نساعد الشركات ومراكز الخدمات في الإمارات على أتمتة طلبات عملائها بالذكاء الاصطناعي.",
};

export default function Page() {
  return <Home lang="ar" />;
}
