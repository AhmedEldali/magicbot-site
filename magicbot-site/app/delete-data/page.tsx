import type { Metadata } from "next";
import Legal from "../Legal";
import { COMPANY } from "../site";

export const metadata: Metadata = { title: "Delete your data | Magicbot" };

const en = [
  { h: "How to ask", p: [
    `Email ${COMPANY.dataEmail} with the WhatsApp number or Telegram username you used with Magicbot, the request number if you have one, and whether you want all your data deleted or only one request.`,
    "We may ask you to confirm from the same WhatsApp number or Telegram account, so we know the request is yours.",
  ] },
  { h: "When it is done", p: [
    "We delete your data within 30 days of confirming your request, and we tell you when it is done.",
  ] },
  { h: "What we delete", p: [
    "Your messages, your contact details, your request records and the documents Magicbot holds for you.",
  ] },
  { h: "What we may keep", p: [
    "If the law or an open dispute requires it, we keep only the smallest record needed, such as the record of your consent to send a request to a center, until that requirement ends. Then we delete it or remove what identifies you. We tell you what we kept and why.",
  ] },
  { h: "Service centers", p: [
    "A center you sent a request to holds its own copy so it can deliver the service. We pass your deletion request to that center, and the center deletes its copy under its own obligations.",
  ] },
  { h: "Cancelling a request", p: [
    "On WhatsApp, you can cancel a request from «My requests» until the center starts working on it. Cancelling stops the request; it does not delete your data. To delete your data, use the steps above.",
  ] },
];

const ar = [
  { h: "كيف تطلب الحذف", p: [
    `راسل ${COMPANY.dataEmail} واذكر رقم واتساب أو اسم مستخدم تيليجرام الذي استخدمته مع Magicbot، ورقم الطلب إن وُجد، وهل تريد حذف كل بياناتك أم طلباً واحداً فقط.`,
    "قد نطلب منك التأكيد من رقم واتساب نفسه أو حساب تيليجرام نفسه، لنتأكد أن الطلب منك.",
  ] },
  { h: "متى يتم الحذف", p: [
    "نحذف بياناتك خلال 30 يوماً من تأكيد طلبك، ونبلغك عند الانتهاء.",
  ] },
  { h: "ما الذي نحذفه", p: [
    "رسائلك، وبيانات التواصل معك، وسجلات طلباتك، والمستندات التي تحتفظ بها Magicbot لك.",
  ] },
  { h: "ما قد نحتفظ به", p: [
    "إذا ألزمنا القانون أو نزاع قائم بذلك، نحتفظ بأقل سجل لازم فقط، مثل سجل موافقتك على إرسال طلب إلى مركز، حتى ينتهي هذا الالتزام. بعدها نحذفه أو نزيل منه ما يدل عليك. ونبلغك بما احتفظنا به وسببه.",
  ] },
  { h: "مراكز الخدمات", p: [
    "المركز الذي أرسلت إليه طلباً يحتفظ بنسخته ليقدّم لك الخدمة. نوصل طلب الحذف إلى ذلك المركز، والمركز يحذف نسخته وفق التزاماته.",
  ] },
  { h: "إلغاء الطلب", p: [
    "على واتساب، يمكنك إلغاء طلبك من «طلباتي» ما دام المركز لم يبدأ العمل عليه. الإلغاء يوقف الطلب ولا يحذف بياناتك. لحذف بياناتك اتبع الخطوات أعلاه.",
  ] },
];

export default function Page() {
  return <Legal titleEn="Delete your data" titleAr="حذف بياناتك" en={en} ar={ar} />;
}
