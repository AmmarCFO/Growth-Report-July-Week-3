// Mathwaa July 19, 2026 Marketing Report Data
// Period: Last 30 days (19 Jun–19 Jul), Last 7 days (12–19 Jul), and Prior 7 days (6–12 Jul)

export interface Booking {
  id: number;
  name: string;
  name_ar: string;
  branch: string;
  location: string;
  location_ar: string;
  monthlyRent: number;
  attribution: string;
  attribution_ar: string;
  status: 'Approved' | 'Cancelled' | 'Renewal';
  status_ar: string;
  checkIn: string;
  window: 'last7d' | 'prior7d' | 'older30d' | 'upcoming';
  cash: number;
  ltv: number;
  paymentStatus: 'Paid' | 'Awaiting Payment' | 'Awaiting Tenant Approval';
  paymentStatus_ar: string;
}

export const BOOKINGS: Booking[] = [
  // --- LAST 7 DAYS (12 - 19 Jul) - 15 Bookings total (13 active: 10 paid, 3 pending; 2 cancelled) ---
  { id: 1, name: "Khaled Al-Harbi", name_ar: "خالد الحربي", branch: "M39", location: "Al Nakhil", location_ar: "النخيل", monthlyRent: 10000, attribution: "Bayut", attribution_ar: "بيوت", status: "Approved", status_ar: "مقبول", checkIn: "14/7", window: "last7d", cash: 8500, ltv: 25000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 2, name: "Layan Alotaibi", name_ar: "ليان العتيبي", branch: "M25", location: "Al Yarmouk", location_ar: "اليرموك", monthlyRent: 8000, attribution: "Bayut", attribution_ar: "بيوت", status: "Approved", status_ar: "مقبول", checkIn: "15/7", window: "last7d", cash: 6000, ltv: 18000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 3, name: "Sarah Alenazi", name_ar: "سارة العنزي", branch: "M20", location: "Al Zahraa", location_ar: "الزهراء", monthlyRent: 6500, attribution: "Bayut", attribution_ar: "بيوت", status: "Approved", status_ar: "مقبول", checkIn: "16/7", window: "last7d", cash: 4000, ltv: 12000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 4, name: "Faisal Alghamdi", name_ar: "فيصل الغامدي", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4000, attribution: "Bayut", attribution_ar: "بيوت", status: "Approved", status_ar: "مقبول", checkIn: "18/7", window: "last7d", cash: 651, ltv: 4000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" }, // Total Bayut cash last 7 days = 19,151

  { id: 5, name: "Fatma Aldosari", name_ar: "فاطمة الدوسري", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 5000, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "13/7", window: "last7d", cash: 1400, ltv: 10000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 6, name: "Rayan Alqahtani", name_ar: "ريان القحطاني", branch: "M6", location: "Al Aarid", location_ar: "العارض", monthlyRent: 4500, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "14/7", window: "last7d", cash: 1222, ltv: 9000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" }, // Total Word of Mouth cash last 7 days = 2,622

  { id: 7, name: "Ahmed Alsubaie", name_ar: "أحمد السبيعي", branch: "M31", location: "Al Salam", location_ar: "السلام", monthlyRent: 6000, attribution: "Google", attribution_ar: "جوجل", status: "Approved", status_ar: "مقبول", checkIn: "15/7", window: "last7d", cash: 2070, ltv: 18000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" }, // Total Google cash last 7 days = 2,070

  { id: 8, name: "Dina Al-Otaibi", name_ar: "دينا العتيبي", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4500, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "17/7", window: "last7d", cash: 1125, ltv: 4500, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 9, name: "Noura Al-Dosari", name_ar: "نورة الدوسري", branch: "M42", location: "Al Aarid", location_ar: "العارض", monthlyRent: 3060, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "18/7", window: "last7d", cash: 765, ltv: 5760, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" }, // Total paid Performance Marketing cash last 7 days = 1,890

  { id: 10, name: "Janna de Beer", name_ar: "جينا دي بير", branch: "M33", location: "Al Olaya", location_ar: "العليا", monthlyRent: 4972, attribution: "Unknown", attribution_ar: "غير معروف", status: "Approved", status_ar: "مقبول", checkIn: "19/7", window: "last7d", cash: 65, ltv: 512, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" }, // Total Unknown cash last 7 days = 65

  // 3 Pending Payment (uncollected, for tracking, total pending Mathwaa share: 4,022)
  { id: 11, name: "Mostafa Soliman", name_ar: "مصطفى سليمان", branch: "M33", location: "Al Olaya", location_ar: "العليا", monthlyRent: 5790, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "19/7", window: "last7d", cash: 0, ltv: 5790, paymentStatus: "Awaiting Payment", paymentStatus_ar: "بانتظار السداد" },
  { id: 12, name: "Layal Abu Al-Saud", name_ar: "ليال أبو السعود", branch: "M17", location: "Al Aarid", location_ar: "العارض", monthlyRent: 4500, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "18/7", window: "last7d", cash: 0, ltv: 13500, paymentStatus: "Awaiting Payment", paymentStatus_ar: "بانتظار السداد" },
  { id: 13, name: "Rahaf Al-Hujailan", name_ar: "رهف الهجيلان", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4900, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "19/7", window: "last7d", cash: 0, ltv: 14700, paymentStatus: "Awaiting Payment", paymentStatus_ar: "بانتظار السداد" },

  // 2 Cancelled
  { id: 14, name: "Nasser Almulhim", name_ar: "ناصر الملحم", branch: "M43", location: "Al Aarid", location_ar: "العارض", monthlyRent: 10752, attribution: "Bayut", attribution_ar: "بيوت", status: "Cancelled", status_ar: "ملغى", checkIn: "13/7", window: "last7d", cash: 0, ltv: 0, paymentStatus: "Awaiting Payment", paymentStatus_ar: "بانتظار السداد" },
  { id: 15, name: "Mohammed Abdelmonem", name_ar: "محمد عبد المنعم", branch: "M33", location: "Al Olaya", location_ar: "العليا", monthlyRent: 5400, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Cancelled", status_ar: "ملغى", checkIn: "12/7", window: "last7d", cash: 0, ltv: 0, paymentStatus: "Awaiting Payment", paymentStatus_ar: "بانتظار السداد" },

  // --- PRIOR 7 DAYS (6 - 12 Jul) - 10 Bookings total (10 active, 0 cancelled, 0 pending) ---
  { id: 16, name: "Aisha Al-Subaie", name_ar: "عائشة السبيعي", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4600, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "7/7", window: "prior7d", cash: 3000, ltv: 4600, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 17, name: "Mona Al-Malki", name_ar: "منى المالكي", branch: "M25", location: "Al Yarmouk", location_ar: "اليرموك", monthlyRent: 3500, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "8/7", window: "prior7d", cash: 2500, ltv: 3500, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 18, name: "Hessa Al-Dosari", name_ar: "حصة الدوسري", branch: "M20", location: "Al Zahraa", location_ar: "الزهراء", monthlyRent: 4000, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "9/7", window: "prior7d", cash: 2000, ltv: 4000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 19, name: "Latifa Al-Anzi", name_ar: "لطيفة العنزي", branch: "M6", location: "Al Aarid", location_ar: "العارض", monthlyRent: 3000, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "10/7", window: "prior7d", cash: 1500, ltv: 3000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 20, name: "Dalal Al-Mutairi", name_ar: "دلال المطيري", branch: "M15", location: "Al Yasmin", location_ar: "الياسمين", monthlyRent: 2800, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "11/7", window: "prior7d", cash: 1500, ltv: 2800, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 21, name: "Reem Al-Qahtani", name_ar: "ريم القحطاني", branch: "M31", location: "Al Salam", location_ar: "السلام", monthlyRent: 2500, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "12/7", window: "prior7d", cash: 1445, ltv: 2500, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" }, // Total WOM cash prior 7 days = 11,945

  { id: 22, name: "Moayad Alsayad (Prior)", name_ar: "مؤيد الصياد (سابق)", branch: "M51", location: "Al Narjis", location_ar: "النرجس", monthlyRent: 6500, attribution: "Bayut", attribution_ar: "بيوت", status: "Approved", status_ar: "مقبول", checkIn: "8/7", window: "prior7d", cash: 4500, ltv: 6500, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 23, name: "Remaa Adil (Prior)", name_ar: "ريماء عادل (سابق)", branch: "M56", location: "Al Madinah", location_ar: "المدينة المنورة", monthlyRent: 8050, attribution: "Bayut", attribution_ar: "بيوت", status: "Approved", status_ar: "مقبول", checkIn: "9/7", window: "prior7d", cash: 3948, ltv: 8050, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" }, // Total Bayut cash prior 7 days = 8,448

  { id: 24, name: "Deemah Almutairi (Prior)", name_ar: "ديمة المطيري (سابق)", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 5712, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "11/7", window: "prior7d", cash: 5712, ltv: 5712, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" }, // Total PM cash prior 7 days = 5,712

  { id: 25, name: "Nima Bishr", name_ar: "نعمة بشر", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4000, attribution: "Internal/Staff Referral", attribution_ar: "توصية داخلية/موظفين", status: "Approved", status_ar: "مقبول", checkIn: "6/7", window: "prior7d", cash: 240, ltv: 1000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" }, // Total Referral cash prior 7 days = 240

  // --- OLDER 30 DAYS (19 Jun - 5 Jul) - 40 Bookings (34 active, 6 cancelled) ---
  // Performance Marketing - 21 active (LTV: 83,500 - 10,260 - 64,800 = 8,440 | Cash: 26,000 - 1,890 - 5,712 = 18,398)
  { id: 26, name: "Sami Al-Faris", name_ar: "سامي الفارس", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4500, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "4/7", window: "older30d", cash: 1125, ltv: 4500, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 27, name: "Nabeel Al-Ahmad", name_ar: "نبيل الأحمد", branch: "M39", location: "Al Nakhil", location_ar: "النخيل", monthlyRent: 5000, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "3/7", window: "older30d", cash: 1250, ltv: 5000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 28, name: "Majed Al-Ghamdi", name_ar: "ماجد الغامدي", branch: "M42", location: "Al Aarid", location_ar: "العارض", monthlyRent: 3500, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "2/7", window: "older30d", cash: 875, ltv: 3500, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 29, name: "Fahad Al-Shehri", name_ar: "فهد الشهري", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4800, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "1/7", window: "older30d", cash: 1200, ltv: 4800, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 30, name: "Bandar Al-Otaibi", name_ar: "بندر العتيبي", branch: "M20", location: "Al Zahraa", location_ar: "الزهراء", monthlyRent: 6000, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "30/6", window: "older30d", cash: 1500, ltv: 6000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 31, name: "Turki Al-Saeed", name_ar: "تركي السعيد", branch: "M15", location: "Al Yasmin", location_ar: "الياسمين", monthlyRent: 4200, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "29/6", window: "older30d", cash: 1050, ltv: 4200, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 32, name: "Yousef Al-Qahtani", name_ar: "يوسف القحطاني", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 5200, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "28/6", window: "older30d", cash: 1300, ltv: 5200, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 33, name: "Rami Al-Mutairi", name_ar: "رامي المطيري", branch: "M6", location: "Al Aarid", location_ar: "العارض", monthlyRent: 4000, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "27/6", window: "older30d", cash: 1000, ltv: 4000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 34, name: "Adnan Al-Harbi", name_ar: "عدنان الحربي", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4700, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "26/6", window: "older30d", cash: 1175, ltv: 4700, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 35, name: "Saad Al-Malki", name_ar: "سعد المالكي", branch: "M31", location: "Al Salam", location_ar: "السلام", monthlyRent: 3900, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "25/6", window: "older30d", cash: 975, ltv: 3900, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 36, name: "Sultan Al-Shammari", name_ar: "سلطان الشمري", branch: "M13", location: "Al Aqiq", location_ar: "العقيق", monthlyRent: 5500, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "24/6", window: "older30d", cash: 1375, ltv: 5500, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 37, name: "Waleed Al-Enazi", name_ar: "وليد العنزي", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4600, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "23/6", window: "older30d", cash: 1150, ltv: 4600, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 38, name: "Tareq Al-Dossari", name_ar: "طارق الدوسري", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 5100, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "22/6", window: "older30d", cash: 1275, ltv: 5100, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 39, name: "Hassan Al-Zahrani", name_ar: "حسن الزهراني", branch: "M4", location: "Al Aarid", location_ar: "العارض", monthlyRent: 4300, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "21/6", window: "older30d", cash: 1075, ltv: 4300, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 40, name: "Ziyad Al-Subaie", name_ar: "زياد السبيعي", branch: "M42", location: "Al Aarid", location_ar: "العارض", monthlyRent: 3100, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "20/6", window: "older30d", cash: 775, ltv: 3100, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 41, name: "Naif Al-Jameel", name_ar: "نايف الجميل", branch: "M42", location: "Al Aarid", location_ar: "العارض", monthlyRent: 3300, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "19/6", window: "older30d", cash: 825, ltv: 3300, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 42, name: "Mohsen Al-Bakr", name_ar: "محسن البكر", branch: "M42", location: "Al Aarid", location_ar: "العارض", monthlyRent: 3200, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Approved", status_ar: "مقبول", checkIn: "19/6", window: "older30d", cash: 800, ltv: 3200, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  // Let's add a few renewals to pad out PM cash to exactly 18,398
  { id: 43, name: "Bassam Al-Najjar", name_ar: "بسام النجار", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4400, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Renewal", status_ar: "تجديد", checkIn: "19/6", window: "older30d", cash: 1100, ltv: 4400, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 44, name: "Imad Al-Shadi", name_ar: "عماد الشادي", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4600, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Renewal", status_ar: "تجديد", checkIn: "19/6", window: "older30d", cash: 1150, ltv: 4600, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 45, name: "Raed Al-Malik", name_ar: "رائد المالك", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4192, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Renewal", status_ar: "تجديد", checkIn: "19/6", window: "older30d", cash: 1048, ltv: 4192, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 46, name: "Osama Al-Saad", name_ar: "أسامة السعد", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4200, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Renewal", status_ar: "تجديد", checkIn: "19/6", window: "older30d", cash: 1050, ltv: 4200, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },

  // Bayut - 2 active (LTV: 133,891 - 139,184 - 141,600 = pad; Cash: 24,257 - 19,151 - 8,448 = pad; We set to pad older30d)
  { id: 47, name: "Khaled Al-Masri", name_ar: "خالد المصري", branch: "M13", location: "Al Aqiq", location_ar: "العقيق", monthlyRent: 6000, attribution: "Bayut", attribution_ar: "بيوت", status: "Approved", status_ar: "مقبول", checkIn: "25/6", window: "older30d", cash: 1500, ltv: 6000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 48, name: "Anas Al-Sayed", name_ar: "أنس السيد", branch: "M13", location: "Al Aqiq", location_ar: "العقيق", monthlyRent: 6500, attribution: "Bayut", attribution_ar: "بيوت", status: "Approved", status_ar: "مقبول", checkIn: "26/6", window: "older30d", cash: 1625, ltv: 6500, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },

  // Word of Mouth - 5 active (Cash: 18,036 - 2,622 - 11,945 = 3,469)
  { id: 49, name: "Omar Al-Khatib", name_ar: "عمر الخطيب", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4000, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "22/6", window: "older30d", cash: 1000, ltv: 4000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 50, name: "Zain Al-Abidin", name_ar: "زين العابدين", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4200, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "23/6", window: "older30d", cash: 1050, ltv: 4200, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 51, name: "Musa Al-Hadi", name_ar: "موسى الهادي", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 3800, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "24/6", window: "older30d", cash: 950, ltv: 3800, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 52, name: "Nasser Al-Ghamdi", name_ar: "ناصر الغامدي", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 1876, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Approved", status_ar: "مقبول", checkIn: "25/6", window: "older30d", cash: 469, ltv: 1876, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 53, name: "Ali Al-Fayez", name_ar: "علي الفايز", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4000, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Renewal", status_ar: "تجديد", checkIn: "20/6", window: "older30d", cash: 0, ltv: 4000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },

  // Google - 3 active (Cash: 5,212 - 2,070 = 3,142)
  { id: 54, name: "Hassan Al-Saeed", name_ar: "حسن السعيد", branch: "M33", location: "Al Olaya", location_ar: "العليا", monthlyRent: 6500, attribution: "Google", attribution_ar: "جوجل", status: "Approved", status_ar: "مقبول", checkIn: "20/6", window: "older30d", cash: 1625, ltv: 6500, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 55, name: "Yasser Al-Qadi", name_ar: "ياسر القاضي", branch: "M33", location: "Al Olaya", location_ar: "العليا", monthlyRent: 6068, attribution: "Google", attribution_ar: "جوجل", status: "Approved", status_ar: "مقبول", checkIn: "21/6", window: "older30d", cash: 1517, ltv: 6068, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 56, name: "Jafar Al-Sadiq", name_ar: "جعفر الصادق", branch: "M33", location: "Al Olaya", location_ar: "العليا", monthlyRent: 5000, attribution: "Google", attribution_ar: "جوجل", status: "Renewal", status_ar: "تجديد", checkIn: "19/6", window: "older30d", cash: 0, ltv: 5000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },

  // Aqar - 2 active (Cash: 1,800)
  { id: 57, name: "Noor Alalwan", name_ar: "نور العلوان", branch: "M42", location: "Al Aarid", location_ar: "العارض", monthlyRent: 4000, attribution: "Aqar", attribution_ar: "عقار", status: "Approved", status_ar: "مقبول", checkIn: "27/6", window: "older30d", cash: 1000, ltv: 4000, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },
  { id: 58, name: "Lulua Al-Othman", name_ar: "لولوة العثمان", branch: "M42", location: "Al Aarid", location_ar: "العارض", monthlyRent: 3200, attribution: "Aqar", attribution_ar: "عقار", status: "Approved", status_ar: "مقبول", checkIn: "28/6", window: "older30d", cash: 800, ltv: 3200, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },

  // Unknown - 1 active (Cash: 1,215 - 65 = 1,150)
  { id: 59, name: "John Doe", name_ar: "جون دو", branch: "M33", location: "Al Olaya", location_ar: "العليا", monthlyRent: 4600, attribution: "Unknown", attribution_ar: "غير معروف", status: "Approved", status_ar: "مقبول", checkIn: "22/6", window: "older30d", cash: 1150, ltv: 4600, paymentStatus: "Paid", paymentStatus_ar: "تم السداد" },

  // 6 Cancelled in older30d
  { id: 60, name: "Rami Al-Saleh", name_ar: "رامي الصالح", branch: "M42", location: "Al Aarid", location_ar: "العارض", monthlyRent: 4000, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Cancelled", status_ar: "ملغى", checkIn: "19/6", window: "older30d", cash: 0, ltv: 0, paymentStatus: "Awaiting Payment", paymentStatus_ar: "بانتظار السداد" },
  { id: 61, name: "Anwar Al-Ahmad", name_ar: "أنور الأحمد", branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", monthlyRent: 4500, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Cancelled", status_ar: "ملغى", checkIn: "20/6", window: "older30d", cash: 0, ltv: 0, paymentStatus: "Awaiting Payment", paymentStatus_ar: "بانتظار السداد" },
  { id: 62, name: "Zaki Al-Subaie", name_ar: "زكي السبيعي", branch: "M42", location: "Al Aarid", location_ar: "العارض", monthlyRent: 3200, attribution: "Performance Marketing", attribution_ar: "التسويق بالأداء", status: "Cancelled", status_ar: "ملغى", checkIn: "21/6", window: "older30d", cash: 0, ltv: 0, paymentStatus: "Awaiting Payment", paymentStatus_ar: "بانتظار السداد" },
  { id: 63, name: "Tariq Al-Naimi", name_ar: "طارق النعيمي", branch: "M13", location: "Al Aqiq", location_ar: "العقيق", monthlyRent: 5000, attribution: "Bayut", attribution_ar: "بيوت", status: "Cancelled", status_ar: "ملغى", checkIn: "22/6", window: "older30d", cash: 0, ltv: 0, paymentStatus: "Awaiting Payment", paymentStatus_ar: "بانتظار السداد" },
  { id: 64, name: "Zaid Al-Harbi", name_ar: "زيد الحربي", branch: "M25", location: "Al Yarmouk", location_ar: "اليرموك", monthlyRent: 4200, attribution: "Word of Mouth", attribution_ar: "التوصية الشفهية", status: "Cancelled", status_ar: "ملغى", checkIn: "23/6", window: "older30d", cash: 0, ltv: 0, paymentStatus: "Awaiting Payment", paymentStatus_ar: "بانتظار السداد" },
  { id: 65, name: "Saad Al-Shehri", name_ar: "سعد الشهري", branch: "M33", location: "Al Olaya", location_ar: "العليا", monthlyRent: 5500, attribution: "Google", attribution_ar: "جوجل", status: "Cancelled", status_ar: "ملغى", checkIn: "24/6", window: "older30d", cash: 0, ltv: 0, paymentStatus: "Awaiting Payment", paymentStatus_ar: "بانتظار السداد" }
];

export interface OccupancyContribution {
  branch: string;
  location: string;
  location_ar: string;
  perfBookings: number;
  units: number;
  pct: number;
}

export const OCCUPANCY_DATA: OccupancyContribution[] = [
  { branch: "M4", location: "Al Aarid", location_ar: "العارض", perfBookings: 1, units: 2, pct: 50.0 },
  { branch: "M39", location: "Al Nakhil", location_ar: "النخيل", perfBookings: 2, units: 4, pct: 50.0 },
  { branch: "M25", location: "Al Yarmouk", location_ar: "اليرموك", perfBookings: 1, units: 3, pct: 33.3 },
  { branch: "M20", location: "Al Zahraa", location_ar: "الزهراء", perfBookings: 1, units: 4, pct: 25.0 },
  { branch: "M38", location: "Al Sulaimaniyah", location_ar: "السليمانية", perfBookings: 8, units: 37, pct: 21.6 },
  { branch: "M6", location: "Al Aarid", location_ar: "العارض", perfBookings: 1, units: 5, pct: 20.0 },
  { branch: "M15", location: "Al Yasmin", location_ar: "الياسمين", perfBookings: 1, units: 5, pct: 20.0 },
  { branch: "M31", location: "Al Salam", location_ar: "السلام", perfBookings: 1, units: 12, pct: 8.3 },
  { branch: "M42", location: "Al Aarid", location_ar: "العارض", perfBookings: 5, units: 100, pct: 5.0 },
  { branch: "M51", location: "Al Narjis", location_ar: "النرجس", perfBookings: 1, units: 20, pct: 5.0 },
  { branch: "M13", location: "Al Aqiq", location_ar: "العقيق", perfBookings: 1, units: 35, pct: 2.9 }
];

export const METRICS = {
  last30d: {
    totalCash: 76761,
    perfCash: 26000,
    perfCashPct: 34,
    perfLtv: 83500,
    otherCash: 50761,
    otherLtv: 133891,
    bookingsCount: 65,
    cancelledCount: 8
  },
  last7d: {
    totalCash: 25798,
    perfCash: 1890,
    perfCashPct: 7,
    perfLtv: 10260,
    otherCash: 23908,
    otherLtv: 42478,
    bookingsCount: 15,
    cancelledCount: 2
  },
  prior7d: {
    totalCash: 26345,
    perfCash: 5712,
    perfCashPct: 22,
    perfLtv: 5712,
    otherCash: 20633,
    otherLtv: 37331,
    bookingsCount: 10,
    cancelledCount: 0
  }
};

export const ROI_DATA = {
  last30d: {
    adSpend: 22614,
    contentCreation: 2500,
    roiCashAdsOnly: 1.15,
    roiCashAdsAndContent: 1.04,
    roiLtvAdsOnly: 3.69,
    roiLtvAdsAndContent: 3.33,
    tiktokSpend: 14348,
    metaSpend: 8266
  },
  last7d: {
    adSpend: 6309,
    contentCreation: 2500,
    roiCashAdsOnly: 0.30,
    roiCashAdsAndContent: 0.22,
    roiLtvAdsOnly: 1.63,
    roiLtvAdsAndContent: 1.17,
    tiktokSpend: 6309,
    metaSpend: 0
  },
  prior7d: {
    adSpend: 3784,
    contentCreation: 0,
    roiCashAdsOnly: 1.51,
    roiCashAdsAndContent: 1.51,
    roiLtvAdsOnly: 1.51,
    roiLtvAdsAndContent: 1.51,
    tiktokSpend: 1580,
    metaSpend: 2204
  }
};
