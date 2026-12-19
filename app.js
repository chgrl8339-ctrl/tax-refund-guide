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
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      meUrl: "https://m.me/61596826095438",
      title: "2027 оны Татварын тайлан ба Буцаан олголт (12/31-ээс өмнө шалгах)",
      sub: "БНСУ-д хувиараа хөдөлмөр эрхэлдэг болон фриланс (3.3%) орлоготой гадаад иргэдэд зориулсан мэдээлэл",
      tabs: ["1. 10 сек шалгалт · 12/31", "2. Шалгуулах хүсэлт (Мессенжер)"],
      diagTitle: "🔍 Таны орлогын хэлбэр аль нь вэ? (10 сек шалгалт)",
      qType: "1) Таны орлого аль ангилалд багтах вэ?",
      vOpts: [
        { id: "free", label: "Фриланс / 3.3% суутгалтай гэрээт ажил" },
        { id: "biz", label: "Хувиараа бизнес эрхлэгч" },
        { id: "both", label: "Үндсэн ажил + нэмэлт фриланс орлоготой" },
        { id: "past", label: "Өмнөх 1–5 жилд татварын буцаан олголт авч байгаагүй" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ 3.3% татвар суутгуулсан бол буцаан олголт авах магадлал өндөр", d: "Сар бүр цалин·ажлын хөлснөөс 3.3% суутгуулсан бол 2027 оны 5-р сард Нэгдсэн орлогын татварын тайлан гаргаж илүү төлсөн татвараа буцаан авах боломжтой. 12/31-ээс өмнө урьдчилан шалгуулах нь зүйтэй." },
        biz: { ok: true, t: "📒 12/31-ээс өмнө зарлага, баримтаа цэгцлэх шаардлагатай", d: "Хувиараа бизнес эрхлэгч нь 12-р сарын 31-ний дотор ажлын зардал болон хөнгөлөлтийн баримтаа шалгаж бэлдвэл 2027 оны 5-р сарын татварын дарамт багасна." },
        both: { ok: true, t: "⚠️ 2-р сарын жилийн тооцооноос гадна 5-р сард нэгтгэж мэдүүлнэ", d: "Үндсэн ажлын цалин дээр нэмэлтээр 3.3% фриланс эсвэл бусад орлого олсон бол 5-р сард бүх орлогоо нэгтгэн тайлагнана. 12/31-ээс өмнө орлогын нийт дүнгээ урьдчилан шалгаарай." },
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
      visaNoteTitle: "ℹ️ F-2-7, F-2-R, F-2-99, F-5 зэрэг виз сунгалтад татварын баримт чухал",
      visaNoteBody: "Виз сунгах болон байнгын оршин суух эрх (F-5) хүсэхэд Орлогын хэмжээний тодорхойлолт болон Татварын өргүй тодорхойлолт шаарддаг тул орлого·татвараа зөв цэгцлэх нь чухал.",
      footerTitle: "DAON 행정사 (다온행정사)",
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
        { id: "free", label: "Freelancer / 3.3% withholding income" },
        { id: "biz", label: "Sole proprietor / Self-employed" },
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
      visaNoteTitle: "ℹ️ Tax records matter for F-2-7, F-2-R, F-2-99, F-5 & other visas",
      visaNoteBody: "Visa extensions and F-5 permanent residency require official Income Certificates and Tax Clearance Certificates.",
      footerTitle: "DAON Visa & Immigration Korea",
      footerDesc: "Korea Visa, Immigration & Administrative Law Consultation",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Visit Facebook Page →"
    },
    ko: {
      badge: "📘 다온행정사 (DAON 행정사)",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      meUrl: "https://m.me/61596826095438",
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
      visaNoteTitle: "ℹ️ F-2-7·F-2-R·F-2-99·F-5 등 비자 연장 시 소득·납세 서류 필수",
      visaNoteBody: "체류자격 변경·연장 시 '소득금액증명원'과 '납세증명서(국세완납증명)'가 중요합니다. 무신고나 세금 체납은 비자 심사에 불이익이 될 수 있습니다.",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "한국 비자·체류·행정 법률 상담",
      footerPhones: "📞 한국: 010-7501-1345 / 010-8676-3388 · 몽골: 7255-1345 / 7212-0021",
      footerBtn: "페이스북 페이지 보기 →"
    },
    vi: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      meUrl: "https://m.me/61596826095438",
      title: "Kiểm tra Thuế & Hoàn thuế 2027 (Trước ngày 31/12/2026)",
      sub: "Thông tin kiểm tra thu nhập cuối năm cho người làm tự do (3.3%) và hộ kinh doanh tại Hàn Quốc",
      tabs: ["1. Kiểm tra 10s · 31/12", "2. Đăng ký tra cứu (Messenger)"],
      diagTitle: "🔍 Kiểm tra loại thu nhập của bạn (10 giây)",
      qType: "1) Thu nhập của bạn thuộc nhóm nào?",
      vOpts: [
        { id: "free", label: "Làm tự do / Khấu trừ thuế 3.3%" },
        { id: "biz", label: "Chủ hộ kinh doanh cá thể" },
        { id: "both", label: "Lương chính thức + thu nhập tự do 3.3%" },
        { id: "past", label: "Chưa từng kiểm tra hoàn thuế trong 1–5 năm qua" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ Khả năng cao được hoàn thuế nếu đã khấu trừ 3.3%", d: "Nếu bạn đã bị khấu trừ 3.3% tiền công, bạn có thể khai thuế thu nhập tổng hợp vào tháng 5/2027 để nhận lại phần thuế nộp dư. Hãy kiểm tra trước 31/12." },
        biz: { ok: true, t: "📒 Cần sắp xếp hóa đơn chi phí trước ngày 31/12", d: "Hộ kinh doanh cá thể nên tổng hợp hóa đơn chi phí và các khoản giảm trừ trước 31/12 để giảm gánh nặng thuế vào tháng 5/2027." },
        both: { ok: true, t: "⚠️ Phải gộp chung thu nhập để khai báo vào tháng 5", d: "Nếu vừa có lương công ty vừa có thu nhập 3.3%, bạn cần khai báo gộp tất cả thu nhập vào tháng 5. Hãy kiểm tra tổng thu nhập trước 31/12." },
        past: { ok: true, t: "💰 Có thể tra cứu hoàn thuế bù cho 5 năm gần nhất", d: "Hãy kiểm tra xem bạn còn khoản tiền hoàn thuế nào chưa nhận trong 5 năm qua hay không." }
      },
      s1Title: "📋 4 việc cần kiểm tra trước 31/12/2026",
      s1List: [
        { t: "1) Kiểm tra lịch sử thu nhập tự do (3.3%) & thu nhập khác", b: "Xác nhận toàn bộ các khoản thu nhập bị khấu trừ 3.3% trong năm đã được ghi nhận chính xác." },
        { t: "2) Chuẩn bị cho kỳ khai thuế tháng 5/2027", b: "Sắp xếp hóa đơn chi phí kinh doanh và chứng từ giảm trừ trước ngày 31/12." },
        { t: "3) Kiểm tra khả năng được hoàn thuế", b: "Kiểm tra trước xem bạn có khoản thuế nộp dư có thể được hoàn lại hay không." },
        { t: "4) Rà soát hoàn thuế các năm trước (tối đa 5 năm)", b: "Kiểm tra lại xem trong 5 năm qua có khoản hoàn thuế nào bị bỏ sót không." }
      ],
      goFormBtn: "📩 Đăng ký kiểm tra hoàn thuế qua Messenger →",
      formTitle: "📩 Đăng ký kiểm tra hoàn thuế",
      formDesc: "Điền thông tin bên dưới và nhấn nút, nội dung sẽ được sao chép và mở Facebook Messenger tự động.",
      fName: "Họ và tên (Tiếng Anh theo thẻ ARC)",
      fNamePh: "VD: NGUYEN VAN AN",
      fBirth: "Số thẻ cư trú người nước ngoài (ARC)",
      fBirthPh: "VD: 900101-5123456",
      fPhone: "Số điện thoại",
      fPhonePh: "VD: 010-1234-5678",
      fType: "Loại thu nhập",
      fNote: "Ghi chú thêm (không bắt buộc)",
      fNotePh: "VD: Muốn kiểm tra hoàn thuế 3.3% năm 2024–2026",
      submitBtn: "📩 Gửi qua Messenger →",
      errReq: "Vui lòng nhập họ tên và số điện thoại.",
      copiedOk: "✅ Đã sao chép thông tin! Hãy dán (Paste) vào Messenger và gửi.",
      visaNoteTitle: "ℹ️ Hồ sơ thuế rất quan trọng khi gia hạn visa F-2-7, F-2-R, F-2-99, F-5, v.v.",
      visaNoteBody: "Khi gia hạn hoặc chuyển đổi sang visa F-5, Cục xuất nhập cảnh yêu cầu Giấy xác nhận thu nhập và Giấy xác nhận hoàn thành nghĩa vụ thuế.",
      footerTitle: "Văn phòng hành chính DAON",
      footerDesc: "Tư vấn Visa, Cư trú & Pháp lý hành chính Hàn Quốc",
      footerPhones: "📞 Hàn Quốc: 010-7501-1345 / 010-8676-3388 · Mông Cổ: 7255-1345 / 7212-0021",
      footerBtn: "Xem trang Facebook →"
    },
    ru: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      meUrl: "https://m.me/61596826095438",
      title: "Проверка налогов и возврата на 2027 год (до 31.12.2026)",
      sub: "Информация для фрилансеров (3.3%) и индивидуальных предпринимателей в Корее",
      tabs: ["1. Тест 10 сек · 31.12", "2. Заявка (Messenger)"],
      diagTitle: "🔍 Проверка вашего типа дохода (10 секунд)",
      qType: "1) Какой тип дохода относится к вам?",
      vOpts: [
        { id: "free", label: "Фрилансер / удержание налога 3.3%" },
        { id: "biz", label: "Индивидуальный предприниматель (ИП)" },
        { id: "both", label: "Основная работа + дополнительный доход 3.3%" },
        { id: "past", label: "Не проверял возврат налогов за последние 1–5 лет" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ Высокая вероятность возврата при удержании 3.3%", d: "Если с ваших выплат удерживали 3.3%, в мае 2027 года можно подать общую декларацию и вернуть переплаченный налог. Проверьте до 31 декабря." },
        biz: { ok: true, t: "📒 Подготовьте расходы и вычеты до 31 декабря", d: "Предпринимателям важно собрать чеки и документы по расходам до 31.12, чтобы снизить налоговую нагрузку в мае 2027 года." },
        both: { ok: true, t: "⚠️ В мае необходимо объединить все доходы", d: "Если есть и зарплата, и фриланс-доход 3.3%, в мае нужно подать общую декларацию. Проверьте общую сумму доходов до 31 декабря." },
        past: { ok: true, t: "💰 Можно проверить невостребованный возврат за 5 лет", d: "Проверьте, не осталось ли переплаченных налогов или невостребованных возвратов за последние 5 лет." }
      },
      s1Title: "📋 4 шага, которые нужно проверить до 31.12.2026",
      s1List: [
        { t: "1) Проверить начисления фриланс-дохода (3.3%) и прочих доходов", b: "Убедитесь, что все выплаты с удержанием 3.3% за год учтены правильно." },
        { t: "2) Подготовиться к майской налоговой декларации 2027 года", b: "Систематизируйте чеки, деловые расходы и документы на вычеты до 31 декабря." },
        { t: "3) Проверить возможность возврата налога", b: "Узнайте заранее, есть ли у вас сумма переплаты к возврату." },
        { t: "4) Проверить возврат за прошлые годы (до 5 лет)", b: "Уточните, не осталось ли неполученных возвратов за последние 5 лет." }
      ],
      goFormBtn: "📩 Подать заявку на проверку в Messenger →",
      formTitle: "📩 Заявка на проверку возврата налога",
      formDesc: "Заполните данные ниже и нажмите кнопку — текст скопируется и откроется Facebook Messenger.",
      fName: "ФИО (латиницей, как в карте ARC)",
      fNamePh: "Напр.: IVANOV IVAN",
      fBirth: "Номер карты иностранца (ARC)",
      fBirthPh: "Напр.: 900101-5123456",
      fPhone: "Телефон",
      fPhonePh: "Напр.: 010-1234-5678",
      fType: "Тип дохода",
      fNote: "Примечание (необязательно)",
      fNotePh: "Напр.: Хочу проверить возврат 3.3% за 2024–2026 гг.",
      submitBtn: "📩 Отправить в Messenger →",
      errReq: "Пожалуйста, укажите имя и номер телефона.",
      copiedOk: "✅ Данные скопированы! Вставьте текст в открывшемся окне Messenger и отправьте.",
      visaNoteTitle: "ℹ️ Налоговые справки важны для продления виз F-2-7, F-2-R, F-2-99, F-5 и др.",
      visaNoteBody: "Для продления визы и получения ПМЖ (F-5) требуются официальные справки о доходах и отсутствии налоговой задолженности.",
      footerTitle: "Административный офис DAON",
      footerDesc: "Консультации по визам, пребыванию и административному праву в Корее",
      footerPhones: "📞 Корея: 010-7501-1345 / 010-8676-3388 · Монголия: 7255-1345 / 7212-0021",
      footerBtn: "Перейти на страницу Facebook →"
    },
    my: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      meUrl: "https://m.me/61596826095438",
      title: "၂၀၂၇ ဝင်ငွေခွန်နှင့် အခွန်ပြန်အမ်းငွေ စစ်ဆေးရန် (၁၂/၃၁ မတိုင်မီ)",
      sub: "ကိုရီးယားရှိ Freelancer (3.3%) နှင့် ကိုယ်ပိုင်လုပ်ငန်းရှင်များအတွက် နှစ်ကုန်အခွန်စစ်ဆေးရေး လမ်းညွှန်",
      tabs: ["၁. ၁၀ စက္ကန့် စစ်ဆေး", "၂. Messenger ဖြင့် လျှောက်ရန်"],
      diagTitle: "🔍 သင်၏ ဝင်ငွေအမျိုးအစား စစ်ဆေးရန် (၁၀ စက္ကန့်)",
      qType: "၁) သင်သည် မည်သည့်ဝင်ငွေအမျိုးအစားတွင် ပါဝင်သနည်း?",
      vOpts: [
        { id: "free", label: "Freelancer / ၃.၃% အခွန်ဖြတ်တောက်ခံရသူ" },
        { id: "biz", label: "ကိုယ်ပိုင်လုပ်ငန်းရှင်" },
        { id: "both", label: "ပုံမှန်လစာ + အပို Freelancer ဝင်ငွေ ရှိသူ" },
        { id: "past", label: "လွန်ခဲ့သော ၁–၅ နှစ်အတွင်း အခွန်ပြန်အမ်းငွေ မစစ်ဆေးဖူးသူ" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ ၃.၃% ဖြတ်တောက်ခံရပါက အခွန်ပြန်ရနိုင်ခြေ များပါသည်", d: "လစဉ်လုပ်ခမှ ၃.၃% အခွန်ဖြတ်တောက်ခံရပါက ၂၀၂၇ မေလတွင် ဝင်ငွေခွန်စာရင်းတင်သွင်းပြီး ပိုပေးထားသောအခွန်ကို ပြန်လည်တောင်းခံနိုင်ပါသည်။ ၁၂/၃၁ မတိုင်မီ ကြိုတင်စစ်ဆေးပါ။" },
        biz: { ok: true, t: "📒 ၁၂/၃၁ မတိုင်မီ ကုန်ကျစရိတ်ပြေစာများ စုစည်းထားရန် လိုအပ်ပါသည်", d: "ကိုယ်ပိုင်လုပ်ငန်းရှင်များသည် ၁၂/၃၁ မတိုင်မီ လုပ်ငန်းကုန်ကျစရိတ်နှင့် အခွန်လျှော့ချခွင့်စာရွက်စာတမ်းများကို ပြင်ဆင်ထားသင့်ပါသည်။" },
        both: { ok: true, t: "⚠️ မေလတွင် ဝင်ငွေအားလုံးကို ပေါင်းစည်းတင်ပြရပါမည်", d: "ပုံမှန်လစာနှင့် ၃.၃% ဝင်ငွေ နှစ်မျိုးလုံးရှိပါက မေလတွင် ပေါင်းစည်းစာရင်းတင်ရပါမည်။ ၁၂/၃၁ မတိုင်မီ စုစုပေါင်းဝင်ငွေကို စစ်ဆေးပါ။" },
        past: { ok: true, t: "💰 လွန်ခဲ့သော ၅ နှစ်စာ ပြန်အမ်းငွေများကို စစ်ဆေးနိုင်ပါသည်", d: "ပြီးခဲ့သည့် ၅ နှစ်အတွင်း မထုတ်ယူရသေးသော အခွန်ပြန်အမ်းငွေ ရှိမရှိ ပြန်လည်စစ်ဆေးကြည့်ပါ။" }
      },
      s1Title: "📋 ၂၀၂၆.၁၂.၃၁ မတိုင်မီ စစ်ဆေးရမည့် အချက် ၄ ချက်",
      s1List: [
        { t: "၁) Freelancer (၃.၃%) နှင့် အခြားဝင်ငွေ မှတ်တမ်းများ စစ်ဆေးခြင်း", b: "တစ်နှစ်တာအတွင်း ၃.၃% ဖြတ်တောက်ခံရသော ဝင်ငွေစာရင်းများ မှန်ကန်မှုရှိမရှိ စစ်ဆေးပါ။" },
        { t: "၂) ၂၀၂၇ မေလ ဝင်ငွေခွန်တင်သွင်းရန် ပြင်ဆင်ခြင်း", b: "လုပ်ငန်းကုန်ကျစရိတ် ပြေစာများနှင့် အခွန်လျှော့ချခွင့် အထောက်အထားများကို ၁၂/၃၁ မတိုင်မီ စုစည်းပါ။" },
        { t: "၃) အခွန်ပြန်အမ်းငွေ ရရှိနိုင်ခြေ စစ်ဆေးခြင်း", b: "သင့်အတွက် အခွန်ပြန်အမ်းငွေ ရရှိနိုင်မည့် ပမာဏ ရှိမရှိ ကြိုတင်စစ်ဆေးပါ။" },
        { t: "၄) ယခင်နှစ်များ (၅ နှစ်အထိ) ပြန်အမ်းငွေ စစ်ဆေးခြင်း", b: "လွန်ခဲ့သော ၅ နှစ်အတွင်း ကျန်ရှိနေသော အခွန်ပြန်အမ်းငွေ ရှိမရှိ ထပ်မံစစ်ဆေးပါ။" }
      ],
      goFormBtn: "📩 Messenger ဖြင့် စစ်ဆေးရန် လျှောက်ထားမည် →",
      formTitle: "📩 အခွန်ပြန်အမ်းငွေ စစ်ဆေးရန် လျှောက်လွှာ",
      formDesc: "အောက်ပါအချက်အလက်များကို ဖြည့်ပြီး ခလုတ်နှိပ်ပါက Facebook Messenger သို့ တိုက်ရိုက်ရောက်ရှိပါမည်။",
      fName: "အမည် (ARC ကတ်ပါ အင်္ဂလိပ်အမည်)",
      fNamePh: "ဥပမာ - KYAW ZIN",
      fBirth: "နိုင်ငံခြားသား မှတ်ပုံတင်နံပါတ် (ARC)",
      fBirthPh: "ဥပမာ - 900101-5123456",
      fPhone: "ဖုန်းနံပါတ်",
      fPhonePh: "ဥပမာ - 010-1234-5678",
      fType: "ဝင်ငွေအမျိုးအစား",
      fNote: "မှတ်ချက် (ရွေးချယ်နိုင်သည်)",
      fNotePh: "ဥပမာ - ၂၀၂၄–၂၀၂၆ ၃.၃% ပြန်အမ်းငွေ စစ်ဆေးလိုပါသည်",
      submitBtn: "📩 Messenger ဖြင့် ပို့မည် →",
      errReq: "အမည်နှင့် ဖုန်းနံပါတ် ထည့်သွင်းပါ။",
      copiedOk: "✅ အချက်အလက် ကူးယူပြီးပါပြီ! Messenger တွင် Paste လုပ်၍ ပို့ပါ။",
      visaNoteTitle: "ℹ️ F-2-7, F-2-R, F-2-99, F-5 စသည့် ဗီဇာသက်တမ်းတိုးရာတွင် အခွန်စာရွက်စာတမ်း အရေးကြီးပါသည်",
      visaNoteBody: "ဗီဇာသက်တမ်းတိုးခြင်းနှင့် F-5 အမြဲတမ်းနေထိုင်ခွင့် လျှောက်ထားရာတွင် တရားဝင် ဝင်ငွေထောက်ခံစာနှင့် အခွန်ကင်းရှင်းကြောင်း ထောက်ခံစာများ လိုအပ်ပါသည်။",
      footerTitle: "DAON အုပ်ချုပ်ရေးဝန်ဆောင်မှုရုံး",
      footerDesc: "ကိုရီးယား ဗီဇာ၊ နေထိုင်ခွင့်နှင့် အုပ်ချုပ်ရေးဥပဒေ အကြံပေးဝန်ဆောင်မှု",
      footerPhones: "📞 ကိုရီးယား: 010-7501-1345 / 010-8676-3388 · မွန်ဂို: 7255-1345 / 7212-0021",
      footerBtn: "Facebook စာမျက်နှာသို့ သွားရန် →"
    },
    bn: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      meUrl: "https://m.me/61596826095438",
      title: "২০২৭ আয়কর ও ট্যাক্স রিফান্ড চেকলিস্ট (৩১ ডিসেম্বরের আগে)",
      sub: "কোরিয়ায় ফ্রিল্যান্সার (৩.৩%) ও ক্ষুদ্র ব্যবসায়ীদের জন্য বছর শেষের কর ও রিফান্ড তথ্য",
      tabs: ["১. ১০ সেকেন্ড চেক", "২. আবেদন (Messenger)"],
      diagTitle: "🔍 আপনার আয়ের ধরন যাচাই করুন (১০ সেকেন্ড)",
      qType: "১) আপনার আয় কোন ধরনের?",
      vOpts: [
        { id: "free", label: "ফ্রিল্যান্সার / ৩.৩% কর কর্তনকৃত আয়" },
        { id: "biz", label: "স্ব-নিয়োজিত / ব্যক্তিগত ব্যবসায়ী" },
        { id: "both", label: "নিয়মিত চাকরি + অতিরিক্ত ফ্রিল্যান্স আয়" },
        { id: "past", label: "গত ১–৫ বছরে ট্যাক্স রিফান্ড যাচাই করেননি" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ ৩.৩% কর কাটা হয়ে থাকলে রিফান্ড পাওয়ার সম্ভাবনা বেশি", d: "বেতন বা পারিশ্রমিক থেকে ৩.৩% কাটা হয়ে থাকলে ২০২৭ সালের মে মাসে আয়কর রিটার্ন জমা দিয়ে অতিরিক্ত কর ফেরত পেতে পারেন। ৩১ ডিসেম্বরের আগেই যাচাই করুন।" },
        biz: { ok: true, t: "📒 ৩১ ডিসেম্বরের আগে খরচ ও রসিদ গুছিয়ে রাখুন", d: "ব্যবসায়ীদের মে ২০২৭-এর কর চাপ কমাতে ৩১ ডিসেম্বরের আগেই ব্যবসার খরচ ও কর ছাড়ের কাগজপত্র গুছিয়ে রাখা জরুরি।" },
        both: { ok: true, t: "⚠️ মে মাসে সব আয় একত্রে ঘোষণা করতে হবে", d: "চাকরির পাশাপাশি ৩.৩% ফ্রিল্যান্স আয় থাকলে মে মাসে উভয় আয় মিলিয়ে রিটার্ন দিতে হবে। ৩১ ডিসেম্বরের আগেই মোট আয় যাচাই করুন।" },
        past: { ok: true, t: "💰 বিগত ৫ বছরের বকেয়া রিফান্ড যাচাই করা সম্ভব", d: "গত ৫ বছরে কোনো অতিরিক্ত কর কাটা থাকলে বা রিফান্ড না নিয়ে থাকলে তা এখন যাচাই করে নিতে পারেন।" }
      },
      s1Title: "📋 ৩১ ডিসেম্বর ২০২৬-এর আগে যাচাইযোগ্য ৪টি বিষয়",
      s1List: [
        { t: "১) ফ্রিল্যান্স (৩.৩%) ও অন্যান্য আয়ের হিসাব যাচাই", b: "সারা বছরে ৩.৩% হারে কাটা সব আয়ের তথ্য সঠিকভাবে নথিভুক্ত হয়েছে কি না তা দেখুন।" },
        { t: "২) ২০২৭ সালের মে মাসের আয়কর রিটার্নের প্রস্তুতি", b: "ব্যবসার খরচ, রসিদ ও কর ছাড়ের নথিপত্র ৩১ ডিসেম্বরের আগে গুছিয়ে নিন।" },
        { t: "৩) ট্যাক্স রিফান্ড পাওয়ার যোগ্যতা যাচাই", b: "বছর শেষের আগেই আপনার সম্ভাব্য রিফান্ডের পরিমাণ যাচাই করে নিন।" },
        { t: "৪) পূর্ববর্তী বছরগুলোর রিফান্ড পর্যালোচনা (সর্বোচ্চ ৫ বছর)", b: "গত ৫ বছরে কোনো অদাবিকৃত ট্যাক্স রিফান্ড বাকি আছে কি না তা যাচাই করুন।" }
      ],
      goFormBtn: "📩 Messenger-এ রিফান্ড চেকের আবেদন করুন →",
      formTitle: "📩 ট্যাক্স রিফান্ড চেকের আবেদন ফর্ম",
      formDesc: "নিচের তথ্য পূরণ করে বাটনে ক্লিক করলে তথ্য কপি হয়ে Facebook Messenger খুলে যাবে।",
      fName: "পূর্ণ নাম (ARC কার্ড অনুযায়ী ইংরেজিতে)",
      fNamePh: "যেমন: RAHMAN KARIM",
      fBirth: "বিদেশী নিবন্ধন নম্বর (ARC)",
      fBirthPh: "যেমন: 900101-5123456",
      fPhone: "ফোন নম্বর",
      fPhonePh: "যেমন: 010-1234-5678",
      fType: "আয়ের ধরন",
      fNote: "অতিরিক্ত তথ্য (ঐচ্ছিক)",
      fNotePh: "যেমন: ২০২৪–২০২৬ সালের ৩.৩% রিফান্ড যাচাই করতে চাই",
      submitBtn: "📩 Messenger-এ পাঠান →",
      errReq: "দয়া করে আপনার নাম এবং ফোন নম্বর লিখুন।",
      copiedOk: "✅ তথ্য কপি হয়েছে! Messenger খুললে Paste করে পাঠিয়ে দিন।",
      visaNoteTitle: "ℹ️ F-2-7, F-2-R, F-2-99, F-5 ইত্যাদি ভিসা নবায়নে আয়কর সনদ অত্যন্ত গুরুত্বপূর্ণ",
      visaNoteBody: "ভিসা নবায়ন ও স্থায়ী বসবাসের (F-5) আবেদনে সরকারি আয় সনদ ও কর পরিশোধের সনদ প্রয়োজন হয়।",
      footerTitle: "DAON প্রশাসনিক পরামর্শ কেন্দ্র",
      footerDesc: "কোরিয়া ভিসা, অভিবাসন ও প্রশাসনিক আইন পরামর্শ",
      footerPhones: "📞 কোরিয়া: 010-7501-1345 / 010-8676-3388 · মঙ্গোলিয়া: 7255-1345 / 7212-0021",
      footerBtn: "Facebook পেজ দেখুন →"
    },
    uz: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      meUrl: "https://m.me/61596826095438",
      title: "2027-yil Soliq va Qaytarim Tekshiruvi (31-dekabrgacha)",
      sub: "Koreyadagi frilanser (3.3%) va tadbirkorlar uchun yil oxiri soliq ma’lumoti",
      tabs: ["1. 10 soniyalik tekshiruv", "2. Ariza (Messenger)"],
      diagTitle: "🔍 Daromad turingizni tekshiring (10 soniya)",
      qType: "1) Daromadingiz qaysi turga kiradi?",
      vOpts: [
        { id: "free", label: "Frilanser / 3.3% soliq ushlab qolinadigan daromad" },
        { id: "biz", label: "Yakka tartibdagi tadbirkor" },
        { id: "both", label: "Asosiy ish + qo‘shimcha 3.3% frilanser daromadi" },
        { id: "past", label: "So‘nggi 1–5 yilda soliq qaytarimini tekshirmaganman" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ 3.3% ushlab qolingan bo‘lsa, soliq qaytarimi olish ehtimoli yuqori", d: "Agar to‘lovlardan 3.3% ushlab qolingan bo‘lsa, 2027-yil may oyida deklaratsiya topshirib ortiqcha soliqni qaytarib olishingiz mumkin. 31-dekabrgacha tekshirib ko‘ring." },
        biz: { ok: true, t: "📒 31-dekabrgacha xarajat cheklarini tartibga soling", d: "Tadbirkorlar 2027-yil may oyidagi soliq yukini kamaytirish uchun 31-dekabrgacha biznes xarajatlari va imtiyoz hujjatlarini yig‘ishlari kerak." },
        both: { ok: true, t: "⚠️ May oyida barcha daromadlar birga topshiriladi", d: "Ham oylik maosh, ham 3.3% frilanser daromadingiz bo‘lsa, may oyida barchasini jamlab deklaratsiya topshirish kerak. 31-dekabrgacha umumiy daromadni tekshiring." },
        past: { ok: true, t: "💰 O‘tgan 5 yillik soliq qaytarimini tekshirish mumkin", d: "So‘nggi 5 yil ichida olinmay qolgan soliq qaytarimlari bor-yo‘qligini tekshirib ko‘ring." }
      },
      s1Title: "📋 2026-yil 31-dekabrgacha tekshirish kerak bo‘lgan 4 narsa",
      s1List: [
        { t: "1) Frilanser (3.3%) va boshqa daromadlar tarixini tekshirish", b: "Yil davomida 3.3% ushlab qolingan barcha to‘lovlar to‘g‘ri qayd etilganini tekshiring." },
        { t: "2) 2027-yil may oyi deklaratsiyasiga tayyorgarlik", b: "Biznes xarajatlari va soliq chegirmasi hujjatlarini 31-dekabrgacha tayyorlang." },
        { t: "3) Soliq qaytarimi olish imkoniyatini tekshirish", b: "Yil oxirigacha sizda qaytarib olinadigan soliq summasi bor-yo‘qligini aniqlang." },
        { t: "4) O‘tgan yillar qaytarimini ko‘zdan kechirish (5 yilgacha)", b: "So‘nggi 5 yil ichida qolib ketgan soliq qaytarimi mavjudligini tekshiring." }
      ],
      goFormBtn: "📩 Messenger orqali tekshirtirish →",
      formTitle: "📩 Soliq qaytarimini tekshirish arizasi",
      formDesc: "Quyidagi ma’lumotlarni to‘ldirib tugmani bosing — matn nusxalanadi va Facebook Messenger ochiladi.",
      fName: "Ism-sharif (ARC kartadagi inglizcha ism)",
      fNamePh: "Masalan: ALIYEV AZIZ",
      fBirth: "Chet ellik ro‘yxatga olish raqami (ARC)",
      fBirthPh: "Masalan: 900101-5123456",
      fPhone: "Telefon raqami",
      fPhonePh: "Masalan: 010-1234-5678",
      fType: "Daromad turi",
      fNote: "Qo‘shimcha izoh (ixtiyoriy)",
      fNotePh: "Masalan: 2024–2026 yillar 3.3% qaytarimini tekshirtirmoqchiman",
      submitBtn: "📩 Messenger orqali yuborish →",
      errReq: "Iltimos, ism va telefon raqamingizni kiriting.",
      copiedOk: "✅ Ma’lumot nusxalandi! Messenger ochilganda joylashtirib (Paste) yuboring.",
      visaNoteTitle: "ℹ️ F-2-7, F-2-R, F-2-99, F-5 va boshqa vizalarni uzaytirishda soliq hujjatlari muhim",
      visaNoteBody: "Viza muddatini uzaytirish va F-5 doimiy yashash huquqini olishda rasmiy daromad va soliqdan qarzdorlik yo‘qligi haqidagi ma’lumotnomalar talab qilinadi.",
      footerTitle: "DAON ma’muriy maslahat markazi",
      footerDesc: "Koreya vizasi, migratsiya va ma’muriy huquq bo‘yicha maslahat",
      footerPhones: "📞 Koreya: 010-7501-1345 / 010-8676-3388 · Mo‘g‘uliston: 7255-1345 / 7212-0021",
      footerBtn: "Facebook sahifasiga o‘tish →"
    },
    ur: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      meUrl: "https://m.me/61596826095438",
      title: "2027 ٹیکس اور ریفنڈ چیک لسٹ (31 دسمبر 2026 سے پہلے)",
      sub: "کوریا میں فری لانسرز (3.3%) اور ذاتی کاروباری افراد کے لیے سال کے آخر کی رہنمائی",
      tabs: ["1. 10 سیکنڈ چیک", "2. درخواست (Messenger)"],
      diagTitle: "🔍 اپنی آمدنی کی قسم چیک کریں (10 سیکنڈ)",
      qType: "1) آپ کی آمدنی کس قسم کی ہے؟",
      vOpts: [
        { id: "free", label: "فری لانسر / 3.3% ٹیکس کٹوتی والی آمدنی" },
        { id: "biz", label: "ذاتی کاروبار / سیلف ایمپلائیڈ" },
        { id: "both", label: "مستقل ملازمت + اضافی فری لانس آمدنی" },
        { id: "past", label: "گزشتہ 1 سے 5 سالوں میں ٹیکس ریفنڈ چیک نہیں کیا" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ اگر 3.3% ٹیکس کٹا ہے تو ریفنڈ ملنے کا قوی امکان ہے", d: "اگر آپ کے معاوضے سے 3.3% ٹیکس کٹا ہے تو مئی 2027 میں انکم ٹیکس ریٹرن جمع کرا کے اضافی ٹیکس واپس حاصل کیا جا سکتا ہے۔ 31 دسمبر سے پہلے چیک کروائیں۔" },
        biz: { ok: true, t: "📒 31 دسمبر سے پہلے اخراجات کی رسیدیں جمع کر لیں", d: "ذاتی کاروبار کرنے والے افراد مئی 2027 کے ٹیکس بوجھ کو کم کرنے کے لیے 31 دسمبر سے پہلے کاروباری اخراجات اور کٹوتیوں کے کاغذات ترتیب دیں۔" },
        both: { ok: true, t: "⚠️ مئی میں تمام آمدنی ملا کر جمع کرانا ضروری ہے", d: "اگر تنخواہ اور 3.3% فری لانس آمدنی دونوں ہیں تو مئی میں سب کو ملا کر ٹیکس فائل کرنا ہوگا۔ 31 دسمبر سے پہلے کل آمدنی چیک کریں۔" },
        past: { ok: true, t: "💰 گزشتہ 5 سالوں کا بقایا ریفنڈ چیک کیا جا سکتا ہے", d: "یہ چیک کریں کہ گزشتہ 5 سالوں میں کوئی غیر وصول شدہ ٹیکس ریفنڈ باقی تو نہیں ہے۔" }
      },
      s1Title: "📋 31 دسمبر 2026 سے پہلے چیک کرنے کی 4 اہم باتیں",
      s1List: [
        { t: "1) فری لانس (3.3%) اور دیگر آمدنی کا ریکارڈ چیک کریں", b: "تصدیق کریں کہ سال بھر میں 3.3% کٹوتی والی تمام ادائیگیاں درست درج ہیں۔" },
        { t: "2) مئی 2027 کے انکم ٹیکس ریٹرن کی تیاری کریں", b: "کاروباری اخراجات کی رسیدیں اور ٹیکس چھوٹ کے کاغذات 31 دسمبر سے پہلے مکمل کریں۔" },
        { t: "3) ٹیکس ریفنڈ کی اہلیت چیک کریں", b: "سال ختم ہونے سے پہلے معلوم کریں کہ آیا آپ کو ٹیکس ریفنڈ مل سکتا ہے۔" },
        { t: "4) پچھلے سالوں کا ریفنڈ چیک کریں (5 سال تک)", b: "گزشتہ 5 سالوں میں رہ جانے والا کوئی بھی ٹیکس ریفنڈ ضرور چیک کروائیں۔" }
      ],
      goFormBtn: "📩 میسنجر کے ذریعے ٹیکس ریفنڈ چیک کی درخواست کریں →",
      formTitle: "📩 ٹیکس ریفنڈ چیک درخواست فارم",
      formDesc: "نیچے دی گئی معلومات پُر کریں اور بٹن دبائیں، معلومات کاپی ہو کر Facebook Messenger کھل جائے گا۔",
      fName: "پورا نام (ARC کارڈ کے مطابق انگریزی میں)",
      fNamePh: "مثال: ALI KHAN",
      fBirth: "غیر ملکی رجسٹریشن نمبر (ARC)",
      fBirthPh: "مثال: 900101-5123456",
      fPhone: "فون نمبر",
      fPhonePh: "مثال: 010-1234-5678",
      fType: "آمدنی کی قسم",
      fNote: "اضافی نوٹ (اختیاری)",
      fNotePh: "مثال: 2024–2026 کے 3.3% ریفنڈ کی جانچ کروانی ہے",
      submitBtn: "📩 میسنجر پر بھیجیں →",
      errReq: "براہ کرم اپنا نام اور فون نمبر درج کریں۔",
      copiedOk: "✅ معلومات کاپی ہو گئیں! میسنجر کھلنے پر پیسٹ کر کے بھیج دیں۔",
      visaNoteTitle: "ℹ️ F-2-7, F-2-R, F-2-99, F-5 وغیرہ ویزا کی توسیع کے لیے ٹیکس ریکارڈ اہم ہے",
      visaNoteBody: "ویزا توسیع اور مستقل رہائش (F-5) کی درخواست کے لیے سرکاری آمدنی سرٹیفکیٹ اور ٹیکس کلیئرنس سرٹیفکیٹ درکار ہوتے ہیں۔",
      footerTitle: "DAON انتظامی مشاورتی مرکز",
      footerDesc: "کوریا ویزا، امیگریشن اور انتظامی قانون کی مشاورت",
      footerPhones: "📞 کوریا: 010-7501-1345 / 010-8676-3388 · منگولیا: 7255-1345 / 7212-0021",
      footerBtn: "فیس بک پیج دیکھیں →"
    }
  };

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

  var TAP_HINT = {"mn":"👇 Дарж дэлгэрэнгүй шалгана уу","ko":"👇 항목을 눌러서 확인하세요","en":"👇 Tap each tab to check","vi":"👇 Chạm từng mục để xem","ru":"👇 Нажмите на раздел, чтобы проверить","my":"👇 အသေးစိတ် ကြည့်ရန် နှိပ်ပါ","bn":"👇 দেখতে প্রতিটি ট্যাবে ট্যাপ করুন","uz":"👇 Tekshirish uchun boʻlimga bosing","ur":"👇 دیکھنے کے لیے ہر ٹیب پر ٹیپ کریں","th":"👇 แตะแต่ละหัวข้อเพื่อตรวจสอบ","km":"👇 ចុចលើផ្នែកនីមួយៗដើម្បីពិនិត្យ","tl":"👇 Pindutin ang bawat tab para tingnan"};
  function render() {
    root.setAttribute("dir", state.lang === "ur" ? "rtl" : "ltr");
    var t = T[state.lang] || T.mn;
    var html = "";
    html += '<div class="topbar">';
    html += '<a class="fb-badge" href="' + esc(t.badgeUrl) + '" target="_blank" rel="noopener">' + esc(t.badge) + '</a>';
    html += '<div class="lang-hint">Tap a flag to change language 👇</div>';
    html += '<div class="lang-switch">';
    LANGS.forEach(function (l) {
      html += '<button class="lang-btn' + (state.lang === l.code ? " active" : "") + '" data-lang="' + l.code + '">' + esc(l.label) + '</button>';
    });
    html += '</div></div>';

    html += '<div class="hero">';
    html += '<h1>' + esc(t.title) + '</h1>';
    html += '<p>' + esc(t.sub) + '</p>';
    html += '</div>';

    html += '<div class="tap-hint">' + (TAP_HINT[state.lang] || TAP_HINT.en) + '</div>';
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
          "• 성명(ARC): " + name,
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
