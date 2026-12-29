import type { Metadata } from "next";
import Legal from "../Legal";
import { COMPANY } from "../site";

export const metadata: Metadata = { title: "Privacy policy | Magicbot" };

const en = [
  { h: "Who we are", p: [`This policy covers the Magicbot website, bots and platform operated by ${COMPANY.legalEn} (“Magicbot”, “we”) — ${COMPANY.typeEn}. Address: ${COMPANY.addressEn}. Contact: ${COMPANY.email}.`] },
  { h: "What we collect", p: [
    "From customers: your name, phone number, Telegram user details and the messages you send our bots, the service you request, and the documents you choose to upload for that request.",
    "On WhatsApp: your WhatsApp number, the messages and button choices you send to the Magicbot number, and the language you use. We store your number encrypted so we can reply to you.",
    "If you share your location to find the nearest center, it is used once to sort the list and is not stored.",
    "From service centers: business and licence details, location and working hours, staff accounts, and the settings needed to connect the center's bot.",
  ] },
  { h: "Why we use it", p: [
    "To show you suitable service centers, pass your request and documents to the center you choose, keep you updated on its status, and provide support.",
    "We do not sell personal data and we do not use your documents for advertising.",
  ] },
  { h: "Who receives it", p: [
    "The service center you choose receives your request and documents, because it provides the service. The center is responsible for how it handles them in delivering its service.",
    "When you request a service on WhatsApp, we first show you which center will receive your name and WhatsApp number, and we send nothing until you press «I agree, send my request». We record the consent text, its version and the time, for each request.",
    "Service providers that help us run the platform, such as hosting, Telegram, Meta (which delivers WhatsApp messages) and, where enabled, AI providers that process the text or voice of a message to understand what you need. Uploaded documents are not sent to AI providers.",
    "Authorities, when the law requires it.",
  ] },
  { h: "How long we keep it", p: [
    "Request records and documents are kept for as long as needed to complete the request and meet legal obligations, and according to the center's retention settings, then deleted.",
    "WhatsApp messages you send are deleted 7 days after we process them, and records of our replies after 30 days.",
    "For WhatsApp requests: the record of your consent is kept for 24 months after the request is closed, or longer only while a dispute or legal requirement needs it, then deleted or anonymised. Notification records are kept for 90 days. Unsent drafts and expired or refused requests are deleted after 24 hours.",
  ] },
  { h: "Your rights", p: [
    `You can ask to access, correct or delete your personal data, or object to its use, by emailing ${COMPANY.dataEmail}. We reply within 30 days. To delete your data, see magicbot.ae/delete-data. These rights follow UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data.`,
  ] },
  { h: "Security", p: ["Access is limited to authorised staff and secrets are stored encrypted. Each center works in its own account."] },
  { h: "Changes", p: ["We will post any change to this policy on this page with a new date."] },
];

const ar = [
  { h: "من نحن", p: [`تغطي هذه السياسة موقع Magicbot وبوتاته ومنصته التي تديرها ${COMPANY.legalAr}، ${COMPANY.typeAr} («Magicbot»، «نحن»). العنوان: ${COMPANY.addressAr}. للتواصل: ${COMPANY.email}.`] },
  { h: "ما البيانات التي نجمعها", p: [
    "من العملاء: الاسم، ورقم الهاتف، وبيانات حساب تيليجرام والرسائل التي ترسلها إلى بوتاتنا، والخدمة التي تطلبها، والمستندات التي تختار رفعها لهذا الطلب.",
    "على واتساب: رقم واتساب الخاص بك، والرسائل والأزرار التي ترسلها إلى رقم Magicbot، واللغة التي تستخدمها. نحفظ رقمك مشفّراً لنتمكن من الرد عليك.",
    "إذا شاركت موقعك لإيجاد أقرب مركز، يُستخدم مرة واحدة لترتيب القائمة ولا يُحفظ.",
    "من مراكز الخدمات: بيانات النشاط والرخصة، والموقع وساعات العمل، وحسابات الموظفين، والإعدادات اللازمة لربط بوت المركز.",
  ] },
  { h: "لماذا نستخدمها", p: [
    "لنعرض عليك مراكز الخدمات المناسبة، ونوصل طلبك ومستنداتك إلى المركز الذي تختاره، ونطلعك على حالة الطلب، ونقدّم الدعم.",
    "لا نبيع البيانات الشخصية، ولا نستخدم مستنداتك في الإعلانات.",
  ] },
  { h: "من يستلم البيانات", p: [
    "المركز الذي تختاره يستلم طلبك ومستنداتك، لأنه مقدّم الخدمة، وهو المسؤول عن طريقة تعامله معها في أداء خدمته.",
    "عند طلب خدمة عبر واتساب، نعرض عليك أولاً اسم المركز الذي سيستلم اسمك ورقم واتساب الخاص بك، ولا نرسل شيئاً حتى تضغط «أوافق وأرسل طلبي». ونسجّل نص الموافقة وإصدارها ووقتها لكل طلب.",
    "مزوّدو الخدمات الذين يساعدوننا في تشغيل المنصة، مثل الاستضافة وتيليجرام وMeta (التي توصل رسائل واتساب)، ومزوّدو الذكاء الاصطناعي حين يكونون مفعّلين، فيعالجون نص الرسالة أو صوتها لفهم ما تحتاجه. المستندات المرفوعة لا تُرسل إلى مزوّدي الذكاء الاصطناعي.",
    "الجهات الرسمية، حين يُلزمنا القانون بذلك.",
  ] },
  { h: "مدة الحفظ", p: [
    "تُحفظ سجلات الطلبات والمستندات المدة اللازمة لإتمام الطلب والوفاء بالالتزامات القانونية، ووفق إعدادات الحفظ لدى المركز، ثم تُحذف.",
    "رسائل واتساب التي ترسلها تُحذف بعد 7 أيام من معالجتها، وسجلات ردودنا بعد 30 يوماً.",
    "لطلبات واتساب: يُحفظ سجل موافقتك 24 شهراً بعد إغلاق الطلب، ولا يُحفظ أطول من ذلك إلا ما دام نزاع أو التزام قانوني يتطلبه، ثم يُحذف أو تُزال منه البيانات التي تدل عليك. تُحفظ سجلات الإشعارات 90 يوماً. وتُحذف المسودات غير المرسلة والطلبات المنتهية أو المرفوضة بعد 24 ساعة.",
  ] },
  { h: "حقوقك", p: [
    `يمكنك طلب الاطلاع على بياناتك الشخصية أو تصحيحها أو حذفها، أو الاعتراض على استخدامها، بمراسلة ${COMPANY.dataEmail}. نرد خلال 30 يوماً. لحذف بياناتك راجع magicbot.ae/delete-data. هذه الحقوق وفق المرسوم بقانون اتحادي رقم 45 لسنة 2021 بشأن حماية البيانات الشخصية.`,
  ] },
  { h: "الأمان", p: ["الوصول مقصور على الموظفين المخوّلين، والأسرار مخزّنة مشفّرة، ولكل مركز حسابه المستقل."] },
  { h: "التعديلات", p: ["ننشر أي تعديل على هذه السياسة في هذه الصفحة مع تاريخ جديد."] },
];

export default function Page() {
  return <Legal titleEn="Privacy policy" titleAr="سياسة الخصوصية" en={en} ar={ar} />;
}
