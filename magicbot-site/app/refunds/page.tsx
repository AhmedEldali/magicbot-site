import type { Metadata } from "next";
import Legal from "../Legal";
import { COMPANY } from "../site";

export const metadata: Metadata = { title: "Refunds & complaints | Magicbot" };

const en = [
  { h: "Payments to service centers", p: [
    "Customers pay the service center directly for its services. Refunds of those fees, and of any government fees, are handled by the center under its own policy. We will help you reach the center if you need to.",
  ] },
  { h: "Payments to Magicbot", p: [
    "Businesses and centers that pay Magicbot for consultancy or platform fees can ask for a refund of a duplicate or wrong charge within 30 days of the charge. Approved refunds go back to the original payment method within 14 working days.",
    "Fees for work already delivered, or for a billing period already used, are not refundable unless the written agreement says otherwise.",
  ] },
  { h: "Complaints", p: [
    `Email ${COMPANY.email} with your name, phone number, the request number if you have one, and what happened. We confirm receipt within 2 working days and aim to resolve it within 10 working days.`,
    "If the complaint is about a center's service, we pass it to the center and follow up until you receive an answer.",
  ] },
];

const ar = [
  { h: "المدفوعات لمراكز الخدمات", p: [
    "يدفع العميل للمركز مباشرة مقابل خدماته. واسترداد هذه الرسوم، وأي رسوم حكومية، يتولّاه المركز وفق سياسته. ونساعدك في الوصول إلى المركز إن احتجت.",
  ] },
  { h: "المدفوعات لـ Magicbot", p: [
    "يحق للشركات والمراكز التي تدفع لـ Magicbot رسوم استشارات أو رسوم المنصة طلب استرداد أي مبلغ مكرّر أو خاطئ خلال 30 يوماً من تاريخه. ويُعاد المبلغ المقبول إلى وسيلة الدفع الأصلية خلال 14 يوم عمل.",
    "رسوم العمل الذي سُلّم، أو فترة الفوترة التي استُخدمت، لا تُسترد ما لم ينص الاتفاق المكتوب على غير ذلك.",
  ] },
  { h: "الشكاوى", p: [
    `راسل ${COMPANY.email} واذكر اسمك ورقم هاتفك ورقم الطلب إن وُجد وما حدث. نؤكد الاستلام خلال يومي عمل، ونسعى لحل الشكوى خلال 10 أيام عمل.`,
    "إذا كانت الشكوى عن خدمة مركز، نحيلها إلى المركز ونتابعها حتى يصلك رد.",
  ] },
];

export default function Page() {
  return <Legal titleEn="Refunds & complaints" titleAr="الاسترداد والشكاوى" en={en} ar={ar} />;
}
