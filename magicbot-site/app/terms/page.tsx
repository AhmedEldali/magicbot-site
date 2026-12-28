import type { Metadata } from "next";
import Legal from "../Legal";
import { COMPANY } from "../site";

export const metadata: Metadata = { title: "Terms of use | Magicbot" };

const en = [
  { h: "About these terms", p: [`These terms apply to the Magicbot website, bots and platform provided by ${COMPANY.legalEn} (“Magicbot”). By using them you accept these terms.`] },
  { h: "Our role", p: [
    "Magicbot is a technology platform. It connects customers with independent service centers and helps them manage and track requests.",
    "The service center you choose provides the service, sets its own fees and is responsible for carrying it out. Magicbot does not provide government services and does not guarantee the decision of any government authority.",
  ] },
  { h: "Customers", p: [
    "Give accurate information and upload only documents that are yours or that you are authorised to share.",
    "Fees for a service are agreed with and paid to the center, unless we tell you otherwise in writing.",
  ] },
  { h: "Service centers", p: [
    "Centers must hold a valid licence, provide accurate details, handle customers' data lawfully and deliver the services they list.",
    "Platform fees, if any, are set out in the center's agreement with Magicbot. We may suspend a center that breaks these terms or its agreement.",
  ] },
  { h: "Acceptable use", p: ["Do not misuse the platform, send unlawful content, try to access other users' data, or disrupt the service."] },
  { h: "Liability", p: [
    "We work to keep the platform available and accurate but cannot promise it will always be uninterrupted. To the extent the law allows, Magicbot is not liable for the services provided by centers or for indirect losses.",
  ] },
  { h: "Law", p: ["These terms are governed by the laws of the United Arab Emirates as applied in the Emirate of Abu Dhabi, and disputes go to the courts of Abu Dhabi."] },
  { h: "Contact", p: [`Questions about these terms: ${COMPANY.email}.`] },
];

const ar = [
  { h: "عن هذه الشروط", p: [`تنطبق هذه الشروط على موقع Magicbot وبوتاته ومنصته التي تقدّمها ${COMPANY.legalAr} («Magicbot»). باستخدامك لها فإنك توافق على هذه الشروط.`] },
  { h: "دورنا", p: [
    "Magicbot منصة تقنية تربط العملاء بمراكز خدمات مستقلة، وتساعدهم في إدارة الطلبات ومتابعتها.",
    "المركز الذي تختاره هو مقدّم الخدمة، وهو من يحدّد رسومه ويتحمّل مسؤولية تنفيذها. Magicbot لا تقدّم خدمات حكومية، ولا تضمن قرار أي جهة حكومية.",
  ] },
  { h: "العملاء", p: [
    "قدّم بيانات صحيحة، ولا ترفع إلا مستندات تخصّك أو مخوّلاً بمشاركتها.",
    "رسوم الخدمة يُتّفق عليها مع المركز وتُدفع له، ما لم نبلغك كتابياً بغير ذلك.",
  ] },
  { h: "مراكز الخدمات", p: [
    "يجب أن يحمل المركز رخصة سارية، وأن يقدّم بيانات صحيحة، وأن يتعامل مع بيانات العملاء وفق القانون، وأن يقدّم الخدمات التي يعرضها.",
    "رسوم المنصة، إن وُجدت، محدّدة في اتفاق المركز مع Magicbot. ويحق لنا إيقاف أي مركز يخالف هذه الشروط أو اتفاقه.",
  ] },
  { h: "الاستخدام المقبول", p: ["لا تسئ استخدام المنصة، ولا ترسل محتوى مخالفاً للقانون، ولا تحاول الوصول إلى بيانات مستخدمين آخرين، ولا تعطّل الخدمة."] },
  { h: "المسؤولية", p: [
    "نعمل على أن تبقى المنصة متاحة ودقيقة، لكن لا نضمن أن تعمل دون انقطاع دائماً. وفي الحدود التي يسمح بها القانون، لا تتحمّل Magicbot مسؤولية الخدمات التي تقدّمها المراكز، ولا الخسائر غير المباشرة.",
  ] },
  { h: "القانون", p: ["تخضع هذه الشروط لقوانين دولة الإمارات العربية المتحدة كما تُطبَّق في إمارة أبوظبي، وتختص محاكم أبوظبي بالنزاعات."] },
  { h: "التواصل", p: [`لأي سؤال عن هذه الشروط: ${COMPANY.email}.`] },
];

export default function Page() {
  return <Legal titleEn="Terms of use" titleAr="شروط الاستخدام" en={en} ar={ar} />;
}
