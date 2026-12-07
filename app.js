(function () {
  var LANGS = [
    { code: "mn", label: "🇲🇳 Монгол" },
    { code: "en", label: "🇺🇸 English" },
    { code: "ko", label: "🇰🇷 한국어" },
    { code: "vi", label: "🇻🇳 Tiếng Việt" },
    { code: "ru", label: "🇷🇺 Русский" },
    { code: "my", label: "🇲🇲 မြန်မာ" },
    { code: "bn", label: "🇧🇩 বাংলা" },
    { code: "uz", label: "🇺🇿 Oʻzbekcha" },
    { code: "ur", label: "🇵🇰 اردو" }
  ];

  var T = {
    mn: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      meUrl: "https://m.me/MonKoreaLaw",
      title: "2027 оны Татварын тайлан ба Буцаан олголт (12/31-ээс өмнө шалгах)",
      sub: "БНСУ-д хувиараа хөдөлмөр эрхэлдэг болон фриланс (3.3%) орлоготой гадаад иргэдэд зориулсан мэдээлэл",
      tabs: ["1. 10 сек шалгалт · 12/31", "2. Шалгуулах хүсэлт (Мессенжер)"],
      diagTitle: "🔍 Таны орлогын хэлбэр аль нь вэ? (10 сек шалгалт)",
      qType: "1) Таны орлого аль ангилалд багтах вэ?",
      vOpts: [
        { id: "free", label: "Фриланс / 3.3% суутгалтай гэрээт ажил (사업소득)" },
        { id: "biz", label: "Хувиараа бизнес эрхлэгч (개인사업자)" },
        { id: "both", label: "Үндсэн ажил + нэмэлт фриланс орлоготой" },
        { id: "past", label: "Өмнөх 1–5 жилд татварын буцаан олголт авч байгаагүй" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ 3.3% татвар суутгуулсан бол буцаан олголт авах магадлал өндөр", d: "Сар бүр цалин·ажлын хөлснөөс 3.3% суутгуулсан бол 2027 оны 5-р сард Нэгдсэн орлогын татварын тайлан гаргаж илүү төлсөн татвараа буцаан авах боломжтой. 12/31-ээс өмнө урьдчилан шалгуулах нь зүйтэй." },
        biz: { ok: true, t: "📒 12/31-ээс өмнө зарлага, баримтаа цэгцлэх шаардлагатай", d: "Хувиараа бизнес эрхлэгч нь 12-р сарын 31-ний дотор ажлын зардал болон хөнгөлөлтийн баримтаа шалгаж бэлдвэл 2027 оны 5-р сарын татварын дарамт багасна." },
        both: { ok: true, t: "⚠️ 2-р сарын жилийн тооцоо (연말정산)-аас гадна 5-р сард нэгтгэж мэдүүлнэ", d: "Үндсэн ажлын цалин дээр нэмэлтээр 3.3% фриланс эсвэл бусад орлого олсон бол 5-р сард бүх орлогоо нэгтгэн тайлагнана. 12/31-ээс өмнө орлогын нийт дүнгээ урьдчилан шалгаарай." },
        past: { ok: true, t: "💰 Өнгөрсөн 5 жилийн буцаан олголтыг нөхөж шалгах боломжтой", d: "Сүүлийн 5 жилийн хугацаанд татвараа илүү төлсөн эсвэл 5-р сарын тайлангаа гаргаагүй бол өмнөх жилүүдийн буцаан олголт авах боломжийг нягталж шалгуулаарай." }
      },
      s1Title: "📋 2026.12.31-нээс өмнө заавал шалгах 4 зүйл",
      s1List: [
        { t: "1) Фриланс болон бусад орлогын мэдээллээ шалгах", b: "Жилийн турш 3.3% суутгуулсан бүх ажлын хөлс болон орлогын мэдээлэл зөв бүртгэгдсэн эсэхийг шалгана." },
        { t: "2) Орлогын албан татварын тайлан гаргах бэлтгэл хангах", b: "2027 оны 5-р сарын тайланд орох ажлын зардал, түрээс, утас, хандив, хадгаламжийн баримтыг 12/31-ээс өмнө цэгцэлнэ." },
        { t: "3) Татварын буцаан олголт авах боломжтой эсэхийг шалгах", b: "Танд татварын буцаан олголтын боломжит дүн байгаа эсэхийг урьдчилан шалгуулж мэдэж аваарай." },
        { t: "4) Өмнөх жилүүдийн буцаан олголтыг нягтлах (5 жил хүртэл)", b: "Өнгөрсөн 5 жилд аваагүй үлдсэн татварын буцаан олголт байгаа эсэхийг давхар нягтална." }
      ],
      goFormBtn: "📩 Татварын буцаан олголт шалгуулах хүсэлт илгээх →",
      formTitle: "📩 Татварын буцаан олголт шалгуулах хүсэлт",
      formDesc: "Доорх мэдээллийг бөглөөд товчийг дарахад таны мэдээлэл хуулагдаж, шууд манай Facebook Мессенжер рүү шилжинэ.",
      fName: "Овог нэр (Англиар — ARC дээрх нэр)",
      fNamePh: "Ж: BATBAYAR BOLD",
      fBirth: "Гадаадын иргэний бүртгэлийн дугаар (ARC)",
      fBirthPh: "Ж: 900101-5123456",
      fPhone: "Холбоо барих утас",
      fPhonePh: "Ж: 010-1234-5678",
      fType: "Орлогын хэлбэр",
      fNote: "Нэмэлт тэмдэглэл (сонголтоор)",
      fNotePh: "Ж: 2024–2026 оны 3.3% буцаан олголт шалгуулъя",
      submitBtn: "📩 Мессенжерээр хүсэлт илгээх →",
      errReq: "Овог нэр болон утасны дугаараа заавал оруулна уу.",
      copiedOk: "✅ Мэдээлэл амжилттай хуулагдлаа! Нээгдэх Мессенжер цонхонд Paste (буулгах) хийгээд илгээнэ үү.",
      visaNoteTitle: "ℹ️ F-2-7, F-5 виз сунгалтад татварын баримт чухал",
      visaNoteBody: "Виз сунгах болон байнгын оршин суух эрх (F-5) хүсэхэд 'Орлогын хэмжээний тодорхойлолт' (소득금액증명원) болон 'Татварын өргүй тодорхойлолт' (납세증명서) шаарддаг тул орлого·татвараа зөв цэгцлэх нь чухал.",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "БНСУ-ын виз, цагаачлал болон захиргааны эрх зүйн зөвлөгөө",
      footerPhones: "📞 Солонгос: 010-7501-1345 / 010-8676-3388 · Монгол: 7255-1345 / 7212-0021",
      footerBtn: "Facebook хуудас руу орох →"
    },
    en: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      meUrl: "https://m.me/61596826095438",
      title: "2027 Income Tax & Refund Checklist (Before Dec 31, 2026)",
      sub: "Year-end tax & refund check guide for freelancers (3.3%) and sole proprietors in Korea",
      tabs: ["1. 10-Sec Check · Dec 31", "2. Request Check (Messenger)"],
      diagTitle: "🔍 Check Your Income Type (10-Sec Self-Check)",
      qType: "1) Which income type applies to you?",
      vOpts: [
        { id: "free", label: "Freelancer / 3.3% withholding income (사업소득)" },
        { id: "biz", label: "Sole proprietor / Self-employed (개인사업자)" },
        { id: "both", label: "Regular job + extra freelance income" },
        { id: "past", label: "Haven't checked tax refunds for the past 1–5 years" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ High chance of tax refund if 3.3% was withheld", d: "If 3.3% was withheld from your pay, you can file Comprehensive Income Tax in May 2027 to claim back overpaid tax. Check your eligibility before Dec 31." },
        biz: { ok: true, t: "📒 Organize expenses & deductions before Dec 31", d: "Sole proprietors should gather business receipts and complete eligible tax-deductible items before Dec 31 to reduce May 2027 tax." },
        both: { ok: true, t: "⚠️ Combined filing in May (in addition to Feb year-end settlement)", d: "If you have both salary and 3.3% freelance income, both must be combined in the May tax filing. Review your total income before Dec 31." },
        past: { ok: true, t: "💰 You can check unclaimed refunds from the past 5 years", d: "Review whether any unclaimed tax refunds remain from the past 5 years." }
      },
      s1Title: "📋 4 Things to Check Before Dec 31, 2026",
      s1List: [
        { t: "1) Check freelance & other income records", b: "Verify that all 3.3% withholding payments and other income records are accurate." },
        { t: "2) Prepare for May 2027 income tax filing", b: "Organize business expenses, receipts, and deduction records before Dec 31." },
        { t: "3) Check if you are eligible for a tax refund", b: "Check your potential refund amount before year-end." },
        { t: "4) Review previous years' unclaimed refunds (up to 5 years)", b: "Check whether any unclaimed tax refunds remain from the past 5 years." }
      ],
      goFormBtn: "📩 Request Tax Refund Check via Messenger →",
      formTitle: "📩 Tax Refund Check Request",
      formDesc: "Fill in your details below and tap Send. Your request will be copied and our Facebook Messenger will open automatically.",
      fName: "Full Name (English as on ARC)",
      fNamePh: "e.g., JOHN DOE",
      fBirth: "Alien Registration Card (ARC) Number",
      fBirthPh: "e.g., 900101-5123456",
      fPhone: "Phone Number",
      fPhonePh: "e.g., 010-1234-5678",
      fType: "Income Type",
      fNote: "Additional Notes (Optional)",
      fNotePh: "e.g., Want to check 3.3% refund for 2024–2026",
      submitBtn: "📩 Send Request via Messenger →",
      errReq: "Please enter your name and phone number.",
      copiedOk: "✅ Details copied! When Messenger opens, simply paste and send.",
      visaNoteTitle: "ℹ️ Tax records matter for F-2-7 & F-5 visas",
      visaNoteBody: "Visa extensions and F-5 permanent residency require official Income Certificates (소득금액증명원) and Tax Clearance (납세증명서).",
      footerTitle: "다온행정사 · DAON Visa & Immigration Korea",
      footerDesc: "Korea Visa, Immigration & Administrative Law Consultation",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Visit Facebook Page →"
    },
    ko: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      meUrl: "https://m.me/MonKoreaLaw",
      title: "2027년 종합소득세·세금 환급 12월 31일 전 필수 점검",
      sub: "한국 내 프리랜서(3.3%)·개인사업자 외국인을 위한 연말 소득·환급 점검 안내",
      tabs: ["1. 10초 자가진단 · 12/31", "2. 환급 조회 신청 (메신저)"],
      diagTitle: "🔍 내 소득 유형 확인 (10초 자가진단)",
      qType: "1) 어떤 소득 형태에 해당하시나요?",
      vOpts: [
        { id: "free", label: "프리랜서 / 3.3% 원천징수 소득 (사업소득)" },
        { id: "biz", label: "개인사업자 / 자영업자" },
        { id: "both", label: "직장인 + 추가 프리랜서 소득 겸업" },
        { id: "past", label: "지난 1~5년간 세금 환급을 확인한 적 없음" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ 3.3%를 떼고 받았다면 5월 신고 시 환급 가능성이 높아요", d: "매월 급여·수당에서 3.3%를 원천징수했다면 2027년 5월 종합소득세 신고를 통해 기납부세액을 돌려받을 수 있습니다. 12/31 전에 미리 점검하세요." },
        biz: { ok: true, t: "📒 12월 31일 전 경비·공제 증빙 정리가 핵심입니다", d: "개인사업자는 12/31까지 사업 관련 지출과 공제 항목을 챙겨야 내년 5월 세 부담을 줄일 수 있습니다." },
        both: { ok: true, t: "⚠️ 2월 연말정산 외에 5월 종합소득세 합산 신고 대상입니다", d: "근로소득과 3.3% 프리랜서 소득이 함께 있다면 5월에 모든 소득을 합산 신고해야 합니다. 12/31 전에 총소득을 점검해 두세요." },
        past: { ok: true, t: "💰 지난 5년 치 미수령 환급금 확인 가능", d: "최근 5년 내 더 낸 세금이나 찾아가지 않은 환급금이 있는지 함께 점검해 보세요." }
      },
      s1Title: "📋 2026년 12월 31일 전 반드시 확인할 4가지",
      s1List: [
        { t: "1) 프리랜서 및 기타소득 내역 확인", b: "올 한 해 3.3% 원천징수된 소득 내역이 빠짐없이 신고됐는지 확인하세요." },
        { t: "2) 2027년 5월 종합소득세 신고 준비", b: "사업 경비 영수증, 공제 항목을 12/31 마감 전에 정리하세요." },
        { t: "3) 세금 환급 가능 여부 확인", b: "세금 환급 가능 여부와 예상 환급액을 미리 확인해 보세요." },
        { t: "4) 이전 연도(최대 5년) 환급 가능 여부 점검", b: "과거 연도에 놓친 환급금이 남아 있는지 함께 확인해 두면 좋습니다." }
      ],
      goFormBtn: "📩 세금 환급 조회 신청하기 (메신저 연동) →",
      formTitle: "📩 세금 환급 조회 신청서",
      formDesc: "아래 인적사항을 입력하고 버튼을 누르면 신청 내용이 자동 복사되며 페이스북 메신저로 바로 연결됩니다.",
      fName: "성명 (외국인등록증 영문 이름)",
      fNamePh: "예: BATBAYAR BOLD",
      fBirth: "외국인등록번호",
      fBirthPh: "예: 900101-5123456",
      fPhone: "연락처",
      fPhonePh: "예: 010-1234-5678",
      fType: "소득 유형",
      fNote: "문의 내용 (선택)",
      fNotePh: "예: 최근 3년간 3.3% 환급 조회 요청",
      submitBtn: "📩 메신저로 바로 신청하기 →",
      errReq: "성명과 연락처를 꼭 입력해 주세요.",
      copiedOk: "✅ 신청 내용이 복사되었습니다! 메신저 창이 열리면 붙여넣기 후 전송해 주세요.",
      visaNoteTitle: "ℹ️ F-2-7·F-5 비자 연장 시 소득·납세 서류 필수",
      visaNoteBody: "체류자격 변경·연장 시 '소득금액증명원'과 '납세증명서(국세완납증명)'가 중요합니다. 무신고나 세금 체납은 비자 심사에 불이익이 될 수 있습니다.",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "한국 비자·체류·행정 법률 상담",
      footerPhones: "📞 한국: 010-7501-1345 / 010-8676-3388 · 몽골: 7255-1345 / 7212-0021",
      footerBtn: "페이스북 페이지 보기 →"
    }
  };

  // Other 6 languages inherit the clean structure with localized headings/labels
  var EXTRA = {
    vi: {
      title: "Kiểm tra Thuế & Hoàn thuế 2027 (Trước ngày 31/12/2026)",
      sub: "Thông tin kiểm tra thu nhập cuối năm cho người làm tự do (3.3%) và hộ kinh doanh tại Hàn Quốc",
      tabs: ["1. Kiểm tra 10s · 31/12", "2. Đăng ký tra cứu (Messenger)"],
      goFormBtn: "📩 Đăng ký kiểm tra hoàn thuế qua Messenger →",
      formTitle: "📩 Đăng ký kiểm tra hoàn thuế",
      formDesc: "Điền thông tin bên dưới và nhấn nút, nội dung sẽ được sao chép và mở Facebook Messenger tự động.",
      fName: "Họ và tên", fBirth: "Số thẻ cư trú người nước ngoài (ARC)", fPhone: "Số điện thoại", fType: "Loại thu nhập", fNote: "Ghi chú thêm",
      submitBtn: "📩 Gửi qua Messenger →",
      errReq: "Vui lòng nhập họ tên và số điện thoại.",
      copiedOk: "✅ Đã sao chép thông tin! Hãy dán (Paste) vào Messenger và gửi."
    },
    ru: {
      title: "Проверка налогов и возврата на 2027 год (до 31.12.2026)",
      sub: "Информация для фрилансеров (3.3%) и ИП в Корее перед концом года",
      tabs: ["1. Тест 10 сек · 31.12", "2. Заявка (Messenger)"],
      goFormBtn: "📩 Подать заявку в Messenger →",
      formTitle: "📩 Заявка на проверку возврата налога",
      formDesc: "Заполните данные ниже и нажмите кнопку — текст скопируется и откроется Facebook Messenger.",
      fName: "ФИО", fBirth: "Номер карты иностранца (ARC)", fPhone: "Телефон", fType: "Тип дохода", fNote: "Примечание",
      submitBtn: "📩 Отправить в Messenger →",
      errReq: "Пожалуйста, укажите имя и номер телефона.",
      copiedOk: "✅ Данные скопированы! Вставьте текст в открывшемся окне Messenger и отправьте."
    },
    my: {
      title: "၂၀၂၇ ဝင်ငွေခွန်နှင့် အခွန်ပြန်အမ်းငွေ စစ်ဆေးရန် (၁၂/၃၁ မတိုင်မီ)",
      sub: "ကိုရီးယားရှိ Freelancer (3.3%) နှင့် ကိုယ်ပိုင်လုပ်ငန်းရှင်များအတွက် လမ်းညွှန်",
      tabs: ["၁. ၁၀ စက္ကန့် စစ်ဆေး", "၂. Messenger ဖြင့် လျှောက်ရန်"],
      goFormBtn: "📩 Messenger ဖြင့် စစ်ဆေးရန် လျှောက်ထားမည် →",
      formTitle: "📩 အခွန်ပြန်အမ်းငွေ စစ်ဆေးရန် လျှောက်လွှာ",
      formDesc: "အောက်ပါအချက်အလက်များကို ဖြည့်ပြီး ခလုတ်နှိပ်ပါက Facebook Messenger သို့ တိုက်ရိုက်ရောက်ရှိပါမည်။",
      fName: "အမည်", fBirth: "နိုင်ငံခြားသား မှတ်ပုံတင်နံပါတ် (ARC)", fPhone: "ဖုန်းနံပါတ်", fType: "ဝင်ငွေအမျိုးအစား", fNote: "မှတ်ချက်",
      submitBtn: "📩 Messenger ဖြင့် ပို့မည် →",
      errReq: "အမည်နှင့် ဖုန်းနံပါတ် ထည့်သွင်းပါ။",
      copiedOk: "✅ အချက်အလက် ကူးယူပြီးပါပြီ! Messenger တွင် Paste လုပ်၍ ပို့ပါ။"
    },
    bn: {
      title: "২০২৭ আয়কর ও ট্যাক্স রিফান্ড চেকলিস্ট (৩১ ডিসেম্বরের আগে)",
      sub: "কোরিয়ায় ফ্রিল্যান্সার (৩.৩%) ও ক্ষুদ্র ব্যবসায়ীদের জন্য বছর শেষের কর ও রিফান্ড তথ্য",
      tabs: ["১. ১০ সেকেন্ড চেক", "২. আবেদন (Messenger)"],
      goFormBtn: "📩 Messenger-এ রিফান্ড চেকের আবেদন করুন →",
      formTitle: "📩 ট্যাক্স রিফান্ড চেকের আবেদন ফর্ম",
      formDesc: "নিচের তথ্য পূরণ করে বাটনে ক্লিক করলে তথ্য কপি হয়ে Facebook Messenger খুলে যাবে।",
      fName: "পূর্ণ নাম", fBirth: "বিদেশী নিবন্ধন নম্বর (ARC)", fPhone: "ফোন নম্বর", fType: "আয়ের ধরন", fNote: "অতিরিক্ত তথ্য",
      submitBtn: "📩 Messenger-এ পাঠান →",
      errReq: "দয়া করে আপনার নাম এবং ফোন নম্বর লিখুন।",
      copiedOk: "✅ তথ্য কপি হয়েছে! Messenger খুললে Paste করে পাঠিয়ে দিন।"
    },
    uz: {
      title: "2027-yil Soliq va Qaytarim Tekshiruvi (31-dekabrgacha)",
      sub: "Koreyadagi frilanser (3.3%) va tadbirkorlar uchun yil oxiri soliq ma’lumoti",
      tabs: ["1. 10 soniyalik tekshiruv", "2. Ariza (Messenger)"],
      goFormBtn: "📩 Messenger orqali tekshirtirish →",
      formTitle: "📩 Soliq qaytarimini tekshirish arizasi",
      formDesc: "Quyidagi ma’lumotlarni to‘ldirib tugmani bosing — matn nusxalanadi va Facebook Messenger ochiladi.",
      fName: "Ism-sharif", fBirth: "Chet ellik ro‘yxatga olish raqami (ARC)", fPhone: "Telefon raqami", fType: "Daromad turi", fNote: "Qo‘shimcha izoh",
      submitBtn: "📩 Messenger orqali yuborish →",
      errReq: "Iltimos, ism va telefon raqamingizni kiriting.",
      copiedOk: "✅ Ma’lumot nusxalandi! Messenger ochilganda joylashtirib (Paste) yuboring."
    },
    ur: {
      title: "2027 ٹیکس اور ریفنڈ چیک لسٹ (31 دسمبر 2026 سے پہلے)",
      sub: "کوریا میں فری لانسرز (3.3%) اور ذاتی کاروباری افراد کے لیے سال کے آخر کی رہنمائی",
      tabs: ["1. 10 سیکنڈ چیک", "2. درخواست (Messenger)"],
      goFormBtn: "📩 میسنجر کے ذریعے ٹیکس ریفنڈ چیک کی درخواست کریں →",
      formTitle: "📩 ٹیکس ریفنڈ چیک درخواست فارم",
      formDesc: "نیچے دی گئی معلومات پُر کریں اور بٹن دبائیں، معلومات کاپی ہو کر Facebook Messenger کھل جائے گا۔",
      fName: "پورا نام", fBirth: "غیر ملکی رجسٹریشن نمبر (ARC)", fPhone: "فون نمبر", fType: "آمدنی کی قسم", fNote: "اضافی نوٹ",
      submitBtn: "📩 میسنجر پر بھیجیں →",
      errReq: "براہ کرم اپنا نام اور فون نمبر درج کریں۔",
      copiedOk: "✅ معلومات کاپی ہو گئیں! میسنجر کھلنے پر پیسٹ کر کے بھیج دیں۔"
    }
  };
  Object.keys(EXTRA).forEach(function (k) {
    T[k] = Object.assign({}, T.en, EXTRA[k]);
    T[k].badge = "📘 Солонгос улсын хууль дүрэм";
    T[k].badgeUrl = "https://www.facebook.com/MonKoreaLaw";
    T[k].meUrl = "https://m.me/MonKoreaLaw";
  });

  var state = {
    lang: window.DEFAULT_LANG || "mn",
    tab: 0,
    vtype: "free",
    fName: "",
    fBirth: "",
    fPhone: "",
    fNote: "",
    msgStatus: "",
    lastPayload: ""
  };
  var root = document.getElementById("app");
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function render() {
    root.setAttribute("dir", state.lang === "ur" ? "rtl" : "ltr");
    var t = T[state.lang] || T.mn;
    var html = "";
    html += '<div class="topbar">';
    html += '<a class="fb-badge" href="' + esc(t.badgeUrl) + '" target="_blank" rel="noopener">' + esc(t.badge) + '</a>';
    html += '<div class="lang-switch">';
    LANGS.forEach(function (l) {
      html += '<button class="lang-btn' + (state.lang === l.code ? " active" : "") + '" data-lang="' + l.code + '">' + esc(l.label) + '</button>';
    });
    html += '</div></div>';

    html += '<div class="hero">';
    html += '<h1>' + esc(t.title) + '</h1>';
    html += '<p>' + esc(t.sub) + '</p>';
    html += '</div>';

    html += '<div class="tabs">';
    t.tabs.forEach(function (tb, idx) {
      html += '<button class="tab-btn' + (state.tab === idx ? " active" : "") + '" data-tab="' + idx + '">' + esc(tb) + '</button>';
    });
    html += '</div>';

    if (state.tab === 0) {
      html += '<div class="card"><h2>' + esc(t.diagTitle) + '</h2>';
      html += '<div class="q-group"><div class="q-label">' + esc(t.qType) + '</div><div class="opt-row">';
      t.vOpts.forEach(function (o) {
        html += '<button class="opt-btn' + (state.vtype === o.id ? " active" : "") + '" data-vtype="' + o.id + '">' + esc(o.label) + '</button>';
      });
      html += '</div></div>';

      var res = t.diagRes[state.vtype];
      html += '<div class="result-box ' + (res.ok ? "ok" : "warn") + '">';
      html += '<div style="font-weight:800;font-size:16px;margin-bottom:6px;">' + esc(res.t) + '</div>';
      html += '<div style="font-size:14px;">' + esc(res.d) + '</div>';
      html += '</div></div>';

      html += '<div class="card"><h2>' + esc(t.s1Title) + '</h2>';
      t.s1List.forEach(function (it) {
        html += '<div style="border:1px solid #dce6f5;border-radius:12px;padding:12px;margin-bottom:10px;background:#fbfdff;">';
        html += '<div style="font-weight:800;font-size:15px;color:#0b57d0;margin-bottom:4px;">' + esc(it.t) + '</div>';
        html += '<div style="font-size:13.5px;white-space:pre-line;color:#334760;">' + esc(it.b) + '</div>';
        html += '</div>';
      });
      html += '<button id="goFormBtn" style="width:100%;padding:14px 16px;border:none;border-radius:12px;background:#0b57d0;color:#fff;font-size:15px;font-weight:800;cursor:pointer;margin-top:4px;">' + esc(t.goFormBtn) + '</button>';
      html += '</div>';
    }

    if (state.tab === 1) {
      html += '<div class="card"><h2>' + esc(t.formTitle) + '</h2>';
      html += '<p style="font-size:13.5px;color:#4a5d75;margin-top:0;margin-bottom:14px;">' + esc(t.formDesc) + '</p>';

      var inpStyle = 'width:100%;box-sizing:border-box;padding:11px 12px;border:1.5px solid #cbd8ec;border-radius:10px;font-size:14px;margin-top:5px;margin-bottom:12px;';
      var lblStyle = 'font-weight:700;font-size:13.5px;color:#1b3b70;display:block;';

      html += '<label style="' + lblStyle + '">' + esc(t.fName) + ' *<input id="inpName" type="text" value="' + esc(state.fName) + '" placeholder="' + esc(t.fNamePh) + '" style="' + inpStyle + '" /></label>';
      html += '<label style="' + lblStyle + '">' + esc(t.fBirth) + ' *<input id="inpBirth" type="text" value="' + esc(state.fBirth) + '" placeholder="' + esc(t.fBirthPh) + '" style="' + inpStyle + '" /></label>';
      html += '<label style="' + lblStyle + '">' + esc(t.fPhone) + ' *<input id="inpPhone" type="tel" value="' + esc(state.fPhone) + '" placeholder="' + esc(t.fPhonePh) + '" style="' + inpStyle + '" /></label>';

      html += '<div style="' + lblStyle + 'margin-bottom:6px;">' + esc(t.fType) + '</div>';
      html += '<div class="opt-row" style="margin-bottom:12px;">';
      t.vOpts.forEach(function (o) {
        html += '<button class="opt-btn' + (state.vtype === o.id ? " active" : "") + '" data-vtype="' + o.id + '">' + esc(o.label) + '</button>';
      });
      html += '</div>';

      html += '<label style="' + lblStyle + '">' + esc(t.fNote) + '<textarea id="inpNote" rows="2" placeholder="' + esc(t.fNotePh) + '" style="' + inpStyle + '">' + esc(state.fNote) + '</textarea></label>';

      html += '<button id="submitBtn" style="width:100%;padding:14px 16px;border:none;border-radius:12px;background:#0b57d0;color:#fff;font-size:15.5px;font-weight:800;cursor:pointer;">' + esc(t.submitBtn) + '</button>';

      if (state.msgStatus) {
        var isErr = state.msgStatus === t.errReq;
        html += '<div class="result-box ' + (isErr ? "warn" : "ok") + '" style="margin-top:12px;">';
        html += '<div style="font-weight:700;font-size:13.5px;">' + esc(state.msgStatus) + '</div>';
        if (state.lastPayload && !isErr) {
          html += '<pre style="white-space:pre-wrap;font-size:12.5px;margin:8px 0 0;padding:8px;background:#fff;border-radius:8px;border:1px solid #d0e2d5;">' + esc(state.lastPayload) + '</pre>';
        }
        html += '</div>';
      }

      html += '<div style="border:1px solid #f4c7c3;border-radius:12px;padding:12px;margin-top:14px;background:#fff8f7;">';
      html += '<div style="font-weight:800;font-size:14px;color:#c5221f;margin-bottom:4px;">' + esc(t.visaNoteTitle) + '</div>';
      html += '<div style="font-size:13px;color:#334760;">' + esc(t.visaNoteBody) + '</div>';
      html += '</div>';
      html += '</div>';
    }

    html += '<div class="card" style="background:#162235;color:#fff;margin-top:14px;">';
    html += '<div style="font-weight:800;font-size:16px;margin-bottom:6px;">' + esc(t.footerTitle) + '</div>';
    html += '<div style="font-size:13.5px;opacity:0.9;margin-bottom:8px;">' + esc(t.footerDesc) + '</div>';
    html += '<div style="font-size:13.5px;font-weight:700;color:#9cc2ff;margin-bottom:10px;">' + esc(t.footerPhones) + '</div>';
    html += '<a href="' + esc(t.badgeUrl) + '" target="_blank" rel="noopener" style="display:inline-block;background:#2575fc;color:#fff;text-decoration:none;padding:9px 14px;border-radius:10px;font-weight:700;font-size:13px;">' + esc(t.footerBtn) + '</a>';
    html += '</div>';

    root.innerHTML = html;

    root.querySelectorAll("[data-lang]").forEach(function (b) {
      b.onclick = function () { state.lang = b.getAttribute("data-lang"); state.msgStatus = ""; render(); };
    });
    root.querySelectorAll("[data-tab]").forEach(function (b) {
      b.onclick = function () { state.tab = parseInt(b.getAttribute("data-tab"), 10); render(); };
    });
    root.querySelectorAll("[data-vtype]").forEach(function (b) {
      b.onclick = function () { state.vtype = b.getAttribute("data-vtype"); render(); };
    });

    var goBtn = document.getElementById("goFormBtn");
    if (goBtn) {
      goBtn.onclick = function () { state.tab = 1; render(); window.scrollTo(0, 0); };
    }

    var iName = document.getElementById("inpName");
    var iBirth = document.getElementById("inpBirth");
    var iPhone = document.getElementById("inpPhone");
    var iNote = document.getElementById("inpNote");
    if (iName) iName.oninput = function () { state.fName = iName.value; };
    if (iBirth) iBirth.oninput = function () { state.fBirth = iBirth.value; };
    if (iPhone) iPhone.oninput = function () { state.fPhone = iPhone.value; };
    if (iNote) iNote.oninput = function () { state.fNote = iNote.value; };

    var subBtn = document.getElementById("submitBtn");
    if (subBtn) {
      subBtn.onclick = function () {
        var name = (state.fName || "").trim();
        var phone = (state.fPhone || "").trim();
        if (!name || !phone) {
          state.msgStatus = t.errReq;
          render();
          return;
        }
        var typeLabel = (t.vOpts.find(function (o) { return o.id === state.vtype; }) || t.vOpts[0]).label;
        var payload = [
          "💰 [2027 세금 환급 조회 신청]",
          "• 성명: " + name,
          "• 외국인등록번호: " + ((state.fBirth || "").trim() || "-"),
          "• 연락처: " + phone,
          "• 소득유형: " + typeLabel,
          "• 메모: " + ((state.fNote || "").trim() || "-")
        ].join("\n");

        state.lastPayload = payload;
        state.msgStatus = t.copiedOk;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(payload).catch(function () {});
        }
        var url = t.meUrl + "?text=" + encodeURIComponent(payload);
        window.open(url, "_blank", "noopener");
        render();
      };
    }
  }

  render();
})();
