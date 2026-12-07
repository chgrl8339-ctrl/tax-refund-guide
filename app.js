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
      title: "2027 оны Татварын тайлан ба Буцаан олголт (12/31-ээс өмнө шалгах)",
      sub: "БНСУ-д хувиараа хөдөлмөр эрхэлдэг болон фриланс (3.3%) орлоготой гадаад иргэдэд зориулсан Hometax-аар өөрөө шалгах албан ёсны гарын авлага",
      tabs: ["1. 10 сек шалгалт · 12/31", "2. Hometax шалгах 5 алхам", "3. Виз ба Анхаарах зүйлс"],
      diagTitle: "🔍 Таны орлогын хэлбэр аль нь вэ? (10 сек шалгалт)",
      qType: "1) Таны орлого аль ангилалд багтах вэ?",
      vOpts: [
        { id: "free", label: "Фриланс / 3.3% суутгалтай гэрээт ажил (사업소득)" },
        { id: "biz", label: "Хувиараа бизнес эрхлэгч (개인사업자)" },
        { id: "both", label: "Үндсэн ажил + нэмэлт фриланс орлоготой" },
        { id: "past", label: "Өмнөх 1–5 жилд татварын буцаан олголт авч байгаагүй" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ 3.3% татвар суутгуулсан бол буцаан олголт авах магадлал өндөр", d: "Сар бүр цалин·ажлын хөлснөөс 3.3% (орлогын татвар 3% + орон нутгийн татвар 0.3%) суутгуулсан бол 2027 оны 5-р сард Нэгдсэн орлогын татварын тайлан (종합소득세 신고) гаргаж илүү төлсөн татвараа буцаан авах боломжтой. 12/31-ээс өмнө Hometax-аас суутгалын баримтаа шалгаарай." },
        biz: { ok: true, t: "📒 12/31-ээс өмнө зарлага, баримтаа цэгцлэх шаардлагатай", d: "Хувиараа бизнес эрхлэгч нь 12-р сарын 31-ний дотор ажлын зардал (татвар төлөгчийн баримт, карт, бэлэн мөнгөний баримт) болон хөнгөлөлтийн хадгаламжийг (노란우산공제 г.м) шалгаж бэлдвэл 2027 оны 5-р сарын татварын дарамт багасна." },
        both: { ok: true, t: "⚠️ 2-р сарын жилийн тооцоо (연말정산)-аас гадна 5-р сард нэгтгэж мэдүүлнэ", d: "Үндсэн ажлын цалин дээр нэмэлтээр 3.3% фриланс эсвэл бусад орлого олсон бол 5-р сард бүх орлогоо нэгтгэн тайлагнана. 12/31-ээс өмнө орлогын нийт дүнгээ урьдчилан харах нь чухал." },
        past: { ok: true, t: "💰 Өнгөрсөн 5 жилийн буцаан олголтыг нөхөж шалгах боломжтой (경정청구)", d: "Сүүлийн 5 жилийн хугацаанд татвараа илүү төлсөн эсвэл 5-р сарын тайлангаа гаргаагүй бол Hometax-ийн '국세환급금 찾기' болон '경정청구' цэсээр үнэ төлбөргүй өөрөө шалгаж болно." }
      },
      s1Title: "📋 2026.12.31-нээс өмнө заавал шалгах 4 зүйл",
      s1List: [
        { t: "1) Фриланс болон бусад орлогын мэдээллээ шалгах", b: "Жилийн турш 3.3% суутгуулсан бүх ажлын хөлс Hometax дээр зөв бүртгэгдсэн эсэхийг '지급명세서' (төлбөрийн мэдэгдэл) цэсээс шалгана." },
        { t: "2) Орлогын албан татварын тайлан гаргах бэлтгэл хангах", b: "2027 оны 5-р сарын тайланд орох ажлын зардал, түрээс, утас, хандив, тэтгэврийн хадгаламжийн баримтыг 12/31-ээс өмнө цэгцэлнэ." },
        { t: "3) Татварын буцаан олголт авах боломжтой эсэхийг шалгах", b: "БНСУ-ын Татварын албаны албан ёсны Hometax (hometax.go.kr) болон Sontax апп дээр татварын буцаан олголт үүссэн эсэхийг өөрөө үнэгүй шалгана." },
        { t: "4) Өмнөх жилүүдийн буцаан олголтыг нягтлах (5 жил хүртэл)", b: "Өнгөрсөн 5 жилд аваагүй үлдсэн татварын буцаан олголт (미수령 환급금) байгаа эсэхийг нэг дор шалгаж данс руугаа шууд авах боломжтой." }
      ],
      s2Title: "💻 Hometax / Sontax-аар өөрөө үнэгүй шалгах 5 алхам",
      s2Steps: [
        { t: "Алхам 1 · Албан ёсны сайт эсвэл апп руу орох", b: "Компьютерээр hometax.go.kr эсвэл утсан дээр '손택스 (Sontax)' апп татаж нээнэ." },
        { t: "Алхам 2 · Хялбар нэвтрэлтээр орох (간편인증)", b: "KakaoTalk, Naver, Toss, PASS зэрэг хялбар баталгаажуулалтаар өөрийн нэр дээр нэвтэрнэ." },
        { t: "Алхам 3 · My홈택с → 지급명세서 (Орлогын мэдээлэл)", b: "Миний 3.3% фриланс болон цалингийн орлогыг компаниуд бүртгэсэн эсэхийг шалгана." },
        { t: "Алхам 4 · 국세환급금 찾기 (Татварын буцаан олголт хайх)", b: "Одоо авах боломжтой бэлэн татварын буцаан олголт байгаа эсэхийг нэр, регистрээр шууд шалгана." },
        { t: "Алхам 5 · 2027 оны 5-р сарын тайлан ба 126 утас", b: "Асуух зүйл гарвал БНСУ-ын Татварын албаны албан ёсны 126 дугаарт (гадаад хэлний зөвлөгөөтэй) хандана." }
      ],
      s3Title: "⚠️ Виз сунгалт ба Залилангаас сэргийлэх",
      s3Cards: [
        { t: "1) F-2-7, F-5 виз сунгалтад татварын баримт маш чухал", b: "Виз сунгах болон байнгын оршин суух эрх (F-5) хүсэхэд 'Орлогын хэмжээний тодорхойлолт' (소득금액증명원) болон 'Татварын өргүй тодорхойлолт' (납세증명서) шаарддаг. Тайлан орхигдуулах эсвэл татварын өртэй байвал визэнд сөргөөр нөлөөлнө." },
        { t: "2) 'Буцаан олголт шалгаж өгнө' гэх хувийн зар, өндөр шимтгэлээс болгоомжил", b: "Албан ёсны татварын мэргэжилтэн (세무사) биш хувь хүн бусдын татварын мэдээллийг шалгах·мэдүүлэх нь хуулиар хязгаарлагддаг. Hometax дээр өөрөө 100% үнэ төлбөргүй шалгах боломжтой тул хувийн нууцлал болон мөнгөө хамгаалаарай." }
      ],
      sourceNote: "Эх сурвалж: БНСУ-ын Үндэсний татварын алба (hometax.go.kr) · Татварын зөвлөгөө 126",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "БНСУ-ын виз, цагаачлал болон захиргааны эрх зүйн зөвлөгөө",
      footerPhones: "📞 Солонгос: 010-7501-1345 / 010-8676-3388 · Монгол: 7255-1345 / 7212-0021",
      footerBtn: "Facebook хуудас руу орох →"
    },
    en: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "2027 Income Tax & Refund Checklist (Before Dec 31, 2026)",
      sub: "Official Hometax self-check guide for freelancers (3.3%) and sole proprietors in Korea",
      tabs: ["1. 10-Sec Check · Dec 31", "2. Hometax 5-Step Check", "3. Visa & Scam Alerts"],
      diagTitle: "🔍 Check Your Income Type (10-Sec Self-Check)",
      qType: "1) Which income type applies to you?",
      vOpts: [
        { id: "free", label: "Freelancer / 3.3% withholding income (사업소득)" },
        { id: "biz", label: "Sole proprietor / Self-employed (개인사업자)" },
        { id: "both", label: "Regular job + extra freelance income" },
        { id: "past", label: "Haven't checked tax refunds for the past 1–5 years" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ High chance of tax refund if 3.3% was withheld", d: "If 3.3% was withheld from your pay, you can file Comprehensive Income Tax in May 2027 to claim back overpaid tax. Check your withholding statements on Hometax before Dec 31." },
        biz: { ok: true, t: "📒 Organize expenses & deductions before Dec 31", d: "Sole proprietors should gather business receipts and complete eligible tax-deductible contributions before Dec 31 to reduce May 2027 tax." },
        both: { ok: true, t: "⚠️ Combined filing in May (in addition to Feb year-end settlement)", d: "If you have both salary and 3.3% freelance income, both must be combined in the May tax filing. Review your total income before Dec 31." },
        past: { ok: true, t: "💰 You can claim unclaimed refunds from the past 5 years", d: "Use Hometax's '국세환급금 찾기' (Find Tax Refund) or '경정청구' (Amended Return) to check past 5 years for free." }
      },
      s1Title: "📋 4 Things to Check Before Dec 31, 2026",
      s1List: [
        { t: "1) Check freelance & other income records", b: "Verify that all 3.3% withholding payments are properly reported under MyHometax '지급명세서'." },
        { t: "2) Prepare for May 2027 income tax filing", b: "Organize business expenses, receipts, and deduction records before the year ends on Dec 31." },
        { t: "3) Check if you are eligible for a tax refund", b: "Log in to the official National Tax Service Hometax (hometax.go.kr) or Sontax app to check for free." },
        { t: "4) Review previous years' unclaimed refunds (up to 5 years)", b: "Check whether any unclaimed tax refunds remain from the past 5 years." }
      ],
      s2Title: "💻 How to Check Yourself on Hometax / Sontax (Free)",
      s2Steps: [
        { t: "Step 1 · Open hometax.go.kr or Sontax (손택스) app", b: "Use the official National Tax Service website or mobile app." },
        { t: "Step 2 · Sign in with Easy Auth (간편인증)", b: "Log in using KakaoTalk, Naver, Toss, or PASS." },
        { t: "Step 3 · My홈택스 → 지급명세서 (Payment Statements)", b: "Confirm all your 3.3% freelance and salary records." },
        { t: "Step 4 · 국세환급금 찾기 (Find National Tax Refund)", b: "Check immediately if any refund is waiting for you." },
        { t: "Step 5 · Official Tax Helpline 126", b: "For tax questions, call the National Tax Service helpline at 126." }
      ],
      s3Title: "⚠️ Visa Extensions & Scam Prevention",
      s3Cards: [
        { t: "1) Tax records matter for F-2-7 & F-5 visas", b: "Visa extensions and F-5 permanent residency require official Income Certificates (소득금액증명원) and Tax Clearance (납세증명서). Unpaid taxes or missing filings can hurt your visa." },
        { t: "2) Beware of unofficial refund ads & high fees", b: "Only licensed tax accountants (세무사) may legally act as tax agents. You can check your refund on Hometax 100% free yourself—protect your personal info." }
      ],
      sourceNote: "Source: National Tax Service Hometax (hometax.go.kr) · Tax Helpline 126",
      footerTitle: "다온행정사 · DAON Visa & Immigration Korea",
      footerDesc: "Korea Visa, Immigration & Administrative Law Consultation",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Visit Facebook Page →"
    },
    ko: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      title: "2027년 종합소득세·세금 환급 12월 31일 전 필수 점검 가이드",
      sub: "한국 내 프리랜서(3.3%)·개인사업자 외국인을 위한 홈택스 직접 확인 안내",
      tabs: ["1. 10초 자가진단 · 12/31", "2. 홈택스 직접 조회 5단계", "3. 비자 영향 · 사기 주의"],
      diagTitle: "🔍 내 소득 유형 확인 (10초 자가진단)",
      qType: "1) 어떤 소득 형태에 해당하시나요?",
      vOpts: [
        { id: "free", label: "프리랜서 / 3.3% 원천징수 소득 (사업소득)" },
        { id: "biz", label: "개인사업자 / 자영업자" },
        { id: "both", label: "직장인 + 추가 프리랜서 소득 겸업" },
        { id: "past", label: "지난 1~5년간 세금 환급을 확인한 적 없음" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ 3.3%를 떼고 받았다면 5월 신고 시 환급 가능성이 높아요", d: "매월 급여·수당에서 3.3%를 원천징수했다면 2027년 5월 종합소득세 신고를 통해 기납부세액을 돌려받을 수 있습니다. 12/31 전에 홈택스에서 지급명세서를 미리 확인하세요." },
        biz: { ok: true, t: "📒 12월 31일 전 경비·공제 증빙 정리가 핵심입니다", d: "개인사업자는 12/31까지 사업 관련 지출(세금계산서·카드·현금영수증)과 노란우산공제 등 공제 항목을 챙겨야 내년 5월 세 부담을 줄일 수 있습니다." },
        both: { ok: true, t: "⚠️ 2월 연말정산 외에 5월 종합소득세 합산 신고 대상입니다", d: "근로소득과 3.3% 프리랜서 소득이 함께 있다면 5월에 모든 소득을 합산 신고해야 합니다. 12/31 전에 총소득을 점검해 두세요." },
        past: { ok: true, t: "💰 지난 5년 치 미수령 환급금·경정청구 조회 가능", d: "최근 5년 내 더 낸 세금이나 찾아가지 않은 환급금이 있다면 홈택스 '국세환급금 찾기'와 '경정청구'로 본인이 직접 무료 조회·신청할 수 있습니다." }
      },
      s1Title: "📋 2026년 12월 31일 전 반드시 확인할 4가지",
      s1List: [
        { t: "1) 프리랜서 및 기타소득 내역 확인", b: "올 한 해 3.3% 원천징수된 소득이 홈택스 '지급명세서'에 빠짐없이 신고됐는지 확인하세요." },
        { t: "2) 2027년 5월 종합소득세 신고 준비", b: "사업 경비 영수증, 공제 항목(연금저축·노란우산공제 등)을 12/31 마감 전에 정리하세요." },
        { t: "3) 세금 환급 가능 여부 직접 조회", b: "국세청 공식 홈택스(hometax.go.kr) 또는 손택스 앱에서 환급 대상 여부를 무료로 확인할 수 있습니다." },
        { t: "4) 이전 연도(최대 5년) 미수령 환급금 점검", b: "과거 연도에 놓친 환급금이 남아 있는지 함께 조회해 두면 좋습니다." }
      ],
      s2Title: "💻 홈택스·손택스로 본인이 직접 무료 조회하는 5단계",
      s2Steps: [
        { t: "1단계 · 공식 홈택스(hometax.go.kr) 또는 손택스 앱 접속", b: "국세청 공식 사이트 또는 모바일 앱을 엽니다." },
        { t: "2단계 · 간편인증 로그인", b: "카카오톡, 네이버, 토스, PASS 등 본인 명의 간편인증으로 로그인합니다." },
        { t: "3단계 · My홈택스 → 지급명세서 등 제출내역 확인", b: "회사·거래처에서 신고한 나의 연간 소득과 원천징수 세액을 확인합니다." },
        { t: "4단계 · 조회/발급 → 국세환급금 찾기", b: "현재 찾아가지 않은 환급금이 있는지 바로 조회할 수 있습니다." },
        { t: "5단계 · 문의는 국세청 공식 상담센터 126", b: "세금 신고·환급 관련 문의는 국세상담센터(126)에서 안내받을 수 있습니다." }
      ],
      s3Title: "⚠️ 비자 연장 영향 & 비공식 대행 주의",
      s3Cards: [
        { t: "1) F-2-7·F-5 비자 연장 시 소득·납세 서류 필수", b: "체류자격 변경·연장 시 '소득금액증명원'과 '납세증명서(국세완납증명)'가 중요합니다. 무신고나 세금 체납은 비자 심사에 불이익이 될 수 있습니다." },
        { t: "2) '환급금 조회해 준다'는 비공식 광고·수수료 주의", b: "세무사 자격 없이 타인의 세금 환급 조회·신고를 대행하는 것은 법적 제한이 있으며, 과도한 수수료나 개인정보 유출 위험이 있습니다. 홈택스에서 본인이 직접 무료로 확인하세요." }
      ],
      sourceNote: "출처: 국세청 홈택스 (hometax.go.kr) · 국세상담센터 126",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "한국 비자·체류·행정 법률 상담",
      footerPhones: "📞 한국: 010-7501-1345 / 010-8676-3388 · 몽골: 7255-1345 / 7212-0021",
      footerBtn: "페이스북 페이지 보기 →"
    },
    vi: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      title: "Kiểm tra Thuế & Hoàn thuế 2027 (Trước ngày 31/12/2026)",
      sub: "Hướng dẫn tự kiểm tra miễn phí trên Hometax cho người làm tự do (3.3%) và hộ kinh doanh tại Hàn Quốc",
      tabs: ["1. Kiểm tra 10s · 31/12", "2. 5 bước tra Hometax", "3. Visa & Cảnh báo"],
      diagTitle: "🔍 Kiểm tra loại thu nhập của bạn",
      qType: "1) Thu nhập của bạn thuộc nhóm nào?",
      vOpts: [
        { id: "free", label: "Làm tự do / Khấu trừ 3.3% (프리랜서)" },
        { id: "biz", label: "Hộ kinh doanh cá thể (개인사업자)" },
        { id: "both", label: "Lương chính thức + thu nhập tự do 3.3%" },
        { id: "past", label: "Chưa kiểm tra hoàn thuế trong 1–5 năm qua" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ Khả năng cao được hoàn thuế nếu đã khấu trừ 3.3%", d: "Nếu đã bị khấu trừ 3.3%, bạn có thể khai thuế thu nhập tổng hợp vào tháng 5/2027 để nhận lại phần nộp dư. Hãy kiểm tra trên Hometax trước 31/12." },
        biz: { ok: true, t: "📒 Sắp xếp hóa đơn chi phí trước ngày 31/12", d: "Hộ kinh doanh nên tổng hợp hóa đơn chi phí hợp lệ trước 31/12 để giảm thuế vào tháng 5/2027." },
        both: { ok: true, t: "⚠️ Phải khai gộp cả hai nguồn thu nhập vào tháng 5", d: "Cần cộng gộp thu nhập lương và thu nhập 3.3% vào kỳ khai thuế tháng 5." },
        past: { ok: true, t: "💰 Có thể tra cứu hoàn thuế chưa nhận trong 5 năm qua", d: "Kiểm tra miễn phí tại mục '국세환급금 찾기' trên Hometax." }
      },
      s1Title: "📋 4 việc cần kiểm tra trước 31/12/2026",
      s1List: [
        { t: "1) Kiểm tra thu nhập làm tự do 3.3%", b: "Xem mục '지급명세서' trên Hometax để đảm bảo thu nhập được ghi nhận đúng." },
        { t: "2) Chuẩn bị hồ sơ khai thuế tháng 5/2027", b: "Tổng hợp hóa đơn chi phí và các khoản khấu trừ trước 31/12." },
        { t: "3) Tự kiểm tra khả năng hoàn thuế", b: "Tra cứu miễn phí trực tiếp trên Hometax (hometax.go.kr) hoặc ứng dụng Sontax." },
        { t: "4) Rà soát hoàn thuế các năm trước (tối đa 5 năm)", b: "Kiểm tra xem có khoản tiền hoàn thuế nào chưa nhận từ các năm trước không." }
      ],
      s2Title: "💻 5 bước tự tra cứu miễn phí trên Hometax / Sontax",
      s2Steps: [
        { t: "Bước 1 · Mở hometax.go.kr hoặc ứng dụng 손택스 (Sontax)", b: "Truy cập cổng thông tin chính thức của Tổng cục Thuế Hàn Quốc." },
        { t: "Bước 2 · Đăng nhập bằng 간편인증", b: "Dùng KakaoTalk, Naver, Toss hoặc PASS." },
        { t: "Bước 3 · My홈택스 → 지급명세서", b: "Kiểm tra lịch sử thu nhập và số thuế đã khấu trừ." },
        { t: "Bước 4 · 국세환급금 찾기", b: "Kiểm tra ngay xem bạn có khoản hoàn thuế nào chưa nhận không." },
        { t: "Bước 5 · Tổng đài thuế chính thức 126", b: "Gọi 126 nếu cần giải đáp về thuế." }
      ],
      s3Title: "⚠️ Ảnh hưởng Visa & Phòng tránh lừa đảo",
      s3Cards: [
        { t: "1) Hồ sơ thuế rất quan trọng khi gia hạn F-2-7, F-5", b: "Cục Xuất nhập cảnh yêu cầu giấy chứng nhận thu nhập (소득금액증명원) và giấy hoàn thành nghĩa vụ thuế (납세증명서)." },
        { t: "2) Cảnh giác quảng cáo tra hoàn thuế thu phí cao", b: "Bạn có thể tự kiểm tra 100% miễn phí trên Hometax. Tránh cung cấp thông tin cá nhân cho dịch vụ không chính thức." }
      ],
      sourceNote: "Nguồn: Tổng cục Thuế Hàn Quốc Hometax (hometax.go.kr) · 126",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "Tư vấn Visa, Cư trú & Pháp lý Hành chính Hàn Quốc",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Xem trang Facebook →"
    },
    ru: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      title: "Проверка налогов и возврата на 2027 год (до 31.12.2026)",
      sub: "Официальная инструкция по самостоятельной проверке в Hometax для фрилансеров (3.3%) и ИП в Корее",
      tabs: ["1. Тест 10 сек · 31.12", "2. 5 шагов в Hometax", "3. Виза и безопасность"],
      diagTitle: "🔍 Проверьте ваш тип дохода",
      qType: "1) Какой у вас источник дохода?",
      vOpts: [
        { id: "free", label: "Фриланс / удержание 3.3% (사업소득)" },
        { id: "biz", label: "Индивидуальный предприниматель (개인사업자)" },
        { id: "both", label: "Основная работа + фриланс 3.3%" },
        { id: "past", label: "Не проверял возврат налогов за последние 1–5 лет" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ Высокий шанс возврата налога при удержании 3.3%", d: "Подайте декларацию в мае 2027 года, чтобы вернуть переплаченный налог. Проверьте справки в Hometax до 31 декабря." },
        biz: { ok: true, t: "📒 Подготовьте чеки и расходы до 31 декабря", d: "ИП следует собрать подтверждающие расходы до 31.12 для снижения налоговой базы в мае." },
        both: { ok: true, t: "⚠️ Необходимо объединить доходы в майской декларации", d: "Зарплата и доход фрилансера 3.3% подаются вместе в мае." },
        past: { ok: true, t: "💰 Можно проверить возврат за прошлые 5 лет", d: "Бесплатная проверка доступна в Hometax в разделе '국세환급금 찾기'." }
      },
      s1Title: "📋 4 пункта проверки до 31 декабря 2026",
      s1List: [
        { t: "1) Проверить доходы фрилансера (3.3%)", b: "Убедитесь, что все выплаты отражены в Hometax в разделе '지급명세서'." },
        { t: "2) Подготовиться к майской декларации 2027 года", b: "Соберите документы о расходах и вычетах до 31.12." },
        { t: "3) Проверить право на возврат налога", b: "Проверьте бесплатно через официальный Hometax (hometax.go.kr) или приложение Sontax." },
        { t: "4) Проверить невостребованный возврат за 5 лет", b: "Убедитесь, что за прошлые 5 лет не осталось неполученных возвратов." }
      ],
      s2Title: "💻 5 шагов самостоятельной проверки в Hometax",
      s2Steps: [
        { t: "Шаг 1 · Откройте hometax.go.kr или приложение 손택스", b: "Официальный портал Налоговой службы Кореи." },
        { t: "Шаг 2 · Вход через 간편인증", b: "Через KakaoTalk, Naver, Toss или PASS." },
        { t: "Шаг 3 · My홈택스 → 지급명세서", b: "Проверьте все зарегистрированные выплаты 3.3%." },
        { t: "Шаг 4 · 국세환급금 찾기", b: "Проверьте наличие готовых сумм к возврату." },
        { t: "Шаг 5 · Горячая линия 126", b: "Консультация Налоговой службы Кореи по телефону 126." }
      ],
      s3Title: "⚠️ Влияние на визу и защита от мошенников",
      s3Cards: [
        { t: "1) Налоговые справки важны для виз F-2-7 и F-5", b: "При продлении визы требуются справка о доходах (소득금액증명원) и справка об отсутствии долгов (납세증명서)." },
        { t: "2) Остерегайтесь неофициальных посредников", b: "Вы можете проверить возврат в Hometax 100% бесплатно сами." }
      ],
      sourceNote: "Источник: Налоговая служба Кореи Hometax (hometax.go.kr) · 126",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "Визы, миграция и административные консультации в Корее",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Перейти на Facebook →"
    },
    my: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      title: "၂၀၂၇ ဝင်ငွေခွန်နှင့် အခွန်ပြန်အမ်းငွေ စစ်ဆေးရန် (၁၂/၃၁ မတိုင်မီ)",
      sub: "ကိုရီးယားရှိ Freelancer (3.3%) နှင့် ကိုယ်ပိုင်လုပ်ငန်းရှင်များအတွက် Hometax ကိုယ်တိုင်စစ်ဆေးနည်း",
      tabs: ["၁. ၁၀ စက္ကန့် စစ်ဆေး", "၂. Hometax ၅ ဆင့်", "၃. ဗီဇာနှင့် သတိပြုရန်"],
      diagTitle: "🔍 သင့်ဝင်ငွေ အမျိုးအစား စစ်ဆေးပါ",
      qType: "၁) သင့်ဝင်ငွေ အမျိုးအစားကို ရွေးပါ",
      vOpts: [
        { id: "free", label: "Freelancer / 3.3% ဖြတ်တောက်ဝင်ငွေ" },
        { id: "biz", label: "ကိုယ်ပိုင်လုပ်ငန်းရှင် (개인사업자)" },
        { id: "both", label: "လစာ + Freelancer 3.3% နှစ်မျိုးလုံး" },
        { id: "past", label: "လွန်ခဲ့သော ၁–၅ နှစ် အခွန်ပြန်အမ်းငွေ မစစ်ရသေး" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ 3.3% ဖြတ်ထားပါက မေလတွင် ပြန်အမ်းငွေ ရနိုင်ခြေများ", d: "ဒီဇင်ဘာ ၃၁ မတိုင်မီ Hometax တွင် ဝင်ငွေမှတ်တမ်း စစ်ဆေးပါ။" },
        biz: { ok: true, t: "📒 ဒီဇင်ဘာ ၃၁ မတိုင်မီ ကုန်ကျစရိတ်ပြေစာများ စုစည်းပါ", d: "မေလ အခွန်လျှော့ချနိုင်ရန် ပြေစာများကို ၁၂/၃၁ မတိုင်မီ ပြင်ဆင်ပါ။" },
        both: { ok: true, t: "⚠️ မေလတွင် ဝင်ငွေနှစ်ခုလုံး ပေါင်းစည်းတင်ပြရမည်", d: "လစာနှင့် 3.3% ဝင်ငွေကို မေလတွင် ပေါင်းစည်းတင်ပြရပါမည်။" },
        past: { ok: true, t: "💰 လွန်ခဲ့သော ၅ နှစ်စာ ပြန်အမ်းငွေ စစ်ဆေးနိုင်", d: "Hometax ရှိ '국세환급금 찾기' တွင် အခမဲ့ စစ်ဆေးနိုင်ပါသည်။" }
      },
      s1Title: "📋 ၂၀၂၆ ဒီဇင်ဘာ ၃၁ မတိုင်မီ စစ်ဆေးရမည့် ၄ ချက်",
      s1List: [
        { t: "၁) Freelancer 3.3% ဝင်ငွေစာရင်း စစ်ဆေးခြင်း", b: "Hometax '지급명세서' တွင် ဝင်ငွေမှတ်တမ်း ပြည့်စုံမှု ရှိမရှိ စစ်ပါ။" },
        { t: "၂) ၂၀၂၇ မေလ အခွန်တင်ပြရန် ပြင်ဆင်ခြင်း", b: "၁၂/၃၁ မတိုင်မီ ကုန်ကျစရိတ်နှင့် လျှော့ပေါ့ခွင့်စာရွက်စာတမ်းများ စုဆောင်းပါ။" },
        { t: "၃) အခွန်ပြန်အမ်းငွေ ရှိမရှိ ကိုယ်တိုင်စစ်ဆေးခြင်း", b: "hometax.go.kr သို့မဟုတ် Sontax အက်ပ်တွင် အခမဲ့ စစ်ဆေးပါ။" },
        { t: "၄) ယခင် ၅ နှစ်အတွင်း မထုတ်ရသေးသော ပြန်အမ်းငွေ စစ်ဆေးခြင်း", b: "ကျန်ရှိနေသော ပြန်အမ်းငွေများကို စစ်ဆေးပါ။" }
      ],
      s2Title: "💻 Hometax တွင် ကိုယ်တိုင်စစ်ဆေးနည်း ၅ ဆင့်",
      s2Steps: [
        { t: "အဆင့် ၁ · hometax.go.kr သို့မဟုတ် 손택스 (Sontax)", b: "တရားဝင် အခွန်ဌာန ဝက်ဘ်ဆိုက်/အက်ပ်ကို ဖွင့်ပါ။" },
        { t: "အဆင့် ၂ · 간편인증 ဖြင့် ဝင်ရောက်ပါ", b: "KakaoTalk, Naver, Toss သို့မဟုတ် PASS ဖြင့် ဝင်ပါ။" },
        { t: "အဆင့် ၃ · My홈택스 → 지급명세서", b: "3.3% ဝင်ငွေမှတ်တမ်းများကို စစ်ဆေးပါ။" },
        { t: "အဆင့် ၄ · 국세환급금 찾기", b: "ပြန်အမ်းငွေ ရှိမရှိ ချက်ချင်း စစ်ဆေးပါ။" },
        { t: "အဆင့် ၅ · အခွန်ဌာန ဖုန်း 126", b: "မေးမြန်းလိုပါက 126 သို့ ဆက်သွယ်ပါ။" }
      ],
      s3Title: "⚠️ ဗီဇာသက်တမ်းတိုးနှင့် သတိပြုရန်",
      s3Cards: [
        { t: "၁) F-2-7, F-5 ဗီဇာအတွက် အခွန်စာရွက်စာတမ်း အရေးကြီး", b: "ဝင်ငွေသက်သေခံလွှာ (소득금액증명원) နှင့် အခွန်ကြွေးမရှိကြောင်း (납세증명서) လိုအပ်ပါသည်။" },
        { t: "၂) အခကြေးငွေယူ စစ်ပေးမည်ဟူသော ကြော်ငြာများ သတိပြုပါ", b: "Hometax တွင် ကိုယ်တိုင် ၁၀၀% အခမဲ့ စစ်ဆေးနိုင်ပါသည်။" }
      ],
      sourceNote: "ရင်းမြစ်: National Tax Service Hometax (hometax.go.kr) · 126",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "ကိုရီးယား ဗီဇာ၊ နေထိုင်ခွင့်နှင့် အုပ်ချုပ်ရေး ဥပဒေ အကြံပေး",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Facebook စာမျက်နှာသို့ →"
    },
    bn: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      title: "২০২৭ আয়কর ও ট্যাক্স রিফান্ড চেকলিস্ট (৩১ ডিসেম্বরের আগে)",
      sub: "কোরিয়ায় ফ্রিল্যান্সার (৩.৩%) ও ক্ষুদ্র ব্যবসায়ীদের জন্য Hometax-এ নিজে যাচাই করার গাইড",
      tabs: ["১. ১০ সেকেন্ড চেক", "২. Hometax ৫ ধাপ", "৩. ভিসা ও সতর্কতা"],
      diagTitle: "🔍 আপনার আয়ের ধরন যাচাই করুন",
      qType: "১) আপনার আয়ের ধরন কোনটি?",
      vOpts: [
        { id: "free", label: "ফ্রিল্যান্সার / ৩.৩% ট্যাক্স কর্তন আয়" },
        { id: "biz", label: "একক ব্যবসায়ী (개인사업자)" },
        { id: "both", label: "চাকরি + অতিরিক্ত ফ্রিল্যান্স আয়" },
        { id: "past", label: "গত ১–৫ বছরে ট্যাক্স রিফান্ড চেক করিনি" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ ৩.৩% কাটা হয়ে থাকলে মে মাসে রিফান্ড পাওয়ার সম্ভাবনা বেশি", d: "৩১ ডিসেম্বরের আগে Hometax-এ আপনার আয়ের বিবরণী যাচাই করুন।" },
        biz: { ok: true, t: "📒 ৩১ ডিসেম্বরের আগে খরচের রসিদ গুছিয়ে রাখুন", d: "মে ২০২৭-এর ট্যাক্স কমাতে ৩১ ডিসেম্বরের আগে খরচের প্রমাণপত্র সংরক্ষণ করুন।" },
        both: { ok: true, t: "⚠️ মে মাসে বেতন ও ফ্রিল্যান্স আয় একসাথে দাখিল করতে হবে", d: "দুই আয় একত্রিত করে মে মাসে ট্যাক্স রিটার্ন দিতে হবে।" },
        past: { ok: true, t: "💰 গত ৫ বছরের বকেয়া রিফান্ড চেক করা যাবে", d: "Hometax-এর '국세환급금 찾기'-তে বিনামূল্যে যাচাই করুন।" }
      },
      s1Title: "📋 ২০২৬ সালের ৩১ ডিসেম্বরের আগে ৪টি জরুরি কাজ",
      s1List: [
        { t: "১) ফ্রিল্যান্স ৩.৩% আয়ের তথ্য যাচাই", b: "Hometax-এর '지급명세서'-তে সব আয় সঠিকভাবে নথিভুক্ত আছে কিনা দেখুন।" },
        { t: "২) ২০২৭ সালের মে মাসের ট্যাক্স রিটার্নের প্রস্তুতি", b: "৩১ ডিসেম্বরের আগে খরচের রসিদ ও ছাড়ের কাগজপত্র গুছিয়ে রাখুন।" },
        { t: "৩) ট্যাক্স রিফান্ড আছে কিনা নিজেই যাচাই", b: "hometax.go.kr বা Sontax অ্যাপে বিনামূল্যে দেখুন।" },
        { t: "৪) পূর্ববর্তী ৫ বছরের রিফান্ড যাচাই", b: "আগের কোনো বছরে না তোলা রিফান্ড বাকি আছে কিনা পরীক্ষা করুন।" }
      ],
      s2Title: "💻 Hometax / Sontax-এ বিনামূল্যে দেখার ৫ ধাপ",
      s2Steps: [
        { t: "ধাপ ১ · hometax.go.kr বা 손택스 (Sontax) খুলুন", b: "কোরিয়ার জাতীয় রাজস্ব বোর্ডের অফিসিয়াল সাইট/অ্যাপ।" },
        { t: "ধাপ ২ · 간편인증 দিয়ে লগইন", b: "KakaoTalk, Naver, Toss বা PASS ব্যবহার করুন।" },
        { t: "ধাপ ৩ · My홈택스 → 지급명세서", b: "আপনার ৩.৩% আয়ের হিসাব দেখুন।" },
        { t: "ধাপ ৪ · 국세환급금 찾기", b: "কোনো রিফান্ড অপেক্ষমাণ আছে কিনা সাথে সাথে দেখুন।" },
        { t: "ধাপ ৫ · ট্যাক্স হেল্পলাইন 126", b: "প্রশ্ন থাকলে 126 নম্বরে কল করুন।" }
      ],
      s3Title: "⚠️ ভিসা নবায়ন ও প্রতারণা থেকে সতর্কতা",
      s3Cards: [
        { t: "১) F-2-7 ও F-5 ভিসার জন্য ট্যাক্স কাগজপত্র জরুরি", b: "ভিসা নবায়নে আয় সনদ (소득금액증명원) ও ট্যাক্স ক্লিয়ারেন্স (납세증명서) লাগে।" },
        { t: "২) ফি নিয়ে রিফান্ড চেক করার বিজ্ঞাপন থেকে সাবধান", b: "Hometax-এ নিজেই ১০০% বিনামূল্যে চেক করা যায়।" }
      ],
      sourceNote: "সূত্র: National Tax Service Hometax (hometax.go.kr) · 126",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "কোরিয়া ভিসা, ইমিগ্রেশন ও প্রশাসনিক আইন পরামর্শ",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Facebook পেজে যান →"
    },
    uz: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      title: "2027-yil Soliq va Qaytarim Tekshiruvi (31-dekabrgacha)",
      sub: "Koreyadagi frilanser (3.3%) va yakka tartibdagi tadbirkorlar uchun Hometax orqali o‘zi tekshirish qo‘llanmasi",
      tabs: ["1. 10 soniyalik tekshiruv", "2. Hometax 5 qadam", "3. Viza va ogohlantirish"],
      diagTitle: "🔍 Daromad turingizni tekshiring",
      qType: "1) Daromadingiz qaysi turga kiradi?",
      vOpts: [
        { id: "free", label: "Frilanser / 3.3% ushlab qolinadigan daromad" },
        { id: "biz", label: "Yakka tartibdagi tadbirkor (개인사업자)" },
        { id: "both", label: "Asosiy ish + qo‘shimcha frilanser 3.3%" },
        { id: "past", label: "So‘nggi 1–5 yilda soliq qaytarimini tekshirmaganman" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ 3.3% ushlab qolingan bo‘lsa, may oyida soliq qaytarimi olish ehtimoli yuqori", d: "31-dekabrgacha Hometax orqali to‘lov ma’lumotnomalarini tekshiring." },
        biz: { ok: true, t: "📒 31-dekabrgacha xarajat cheklarini jamlang", d: "May oyidagi soliqni kamaytirish uchun yil oxirigacha hujjatlarni tartibga soling." },
        both: { ok: true, t: "⚠️ May oyida barcha daromadlar birga topshiriladi", d: "Oylik maosh va 3.3% daromad may oyida umumlashtiriladi." },
        past: { ok: true, t: "💰 Oxirgi 5 yillik qaytarimlarni tekshirish mumkin", d: "Hometax'dagi '국세환급금 찾기' bo‘limida bepul tekshiring." }
      },
      s1Title: "📋 2026-yil 31-dekabrgacha tekshiriladigan 4 narsa",
      s1List: [
        { t: "1) Frilanser 3.3% daromadlarini tekshirish", b: "Hometax '지급명세서' bo‘limida barcha to‘lovlar kiritilganini tekshiring." },
        { t: "2) 2027-yil may oyidagi hisobotga tayyorgarlik", b: "31-dekabrgacha xarajat cheklari va chegirma hujjatlarini tayyorlang." },
        { t: "3) Soliq qaytarimi bor-yo‘qligini o‘zi tekshirish", b: "hometax.go.kr yoki Sontax ilovasida bepul tekshiring." },
        { t: "4) Oldingi 5 yillik olinmagan qaytarimlarni ko‘rish", b: "Avvalgi yillardan qolib ketgan qaytarimlar borligini tekshiring." }
      ],
      s2Title: "💻 Hometax / Sontax orqali bepul tekshirish (5 qadam)",
      s2Steps: [
        { t: "1-qadam · hometax.go.kr yoki 손택스 (Sontax) ni oching", b: "Koreya Soliq xizmatining rasmiy portali." },
        { t: "2-qadam · 간편인증 orqali kiring", b: "KakaoTalk, Naver, Toss yoki PASS orqali tizimga kiring." },
        { t: "3-qadam · My홈택스 → 지급명세서", b: "3.3% daromadlaringiz ro‘yxatini tekshiring." },
        { t: "4-qadam · 국세환급금 찾기", b: "Tayyor soliq qaytarimi bor-yo‘qligini darhol ko‘ring." },
        { t: "5-qadam · Soliq ishonch telefoni 126", b: "Savollar bo‘lsa 126 raqamiga qo‘ng‘iroq qiling." }
      ],
      s3Title: "⚠️ Viza uzaytirish va firibgarlikdan ehtiyot bo‘ling",
      s3Cards: [
        { t: "1) F-2-7 va F-5 vizalari uchun soliq hujjatlari muhim", b: "Viza uzaytirishda daromad guvohnomasi (소득금액증명원) va qarzdorlik yo‘qligi (납세증명서) talab qilinadi." },
        { t: "2) Katta foiz evaziga qaytarim tekshirib beruvchi e’lonlardan saqlaning", b: "Hometax'da o‘zingiz 100% bepul tekshirishingiz mumkin." }
      ],
      sourceNote: "Manba: National Tax Service Hometax (hometax.go.kr) · 126",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "Koreya viza, immigratsiya va ma’muriy huquq maslahati",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Facebook sahifasiga o‘tish →"
    },
    ur: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      title: "2027 ٹیکس اور ریفنڈ چیک لسٹ (31 دسمبر 2026 سے پہلے)",
      sub: "کوریا میں فری لانسرز (3.3%) اور ذاتی کاروباری افراد کے لیے Hometax پر خود چیک کرنے کی رہنمائی",
      tabs: ["1. 10 سیکنڈ چیک", "2. Hometax 5 مراحل", "3. ویزا اور احتیاط"],
      diagTitle: "🔍 اپنی آمدنی کی قسم چیک کریں",
      qType: "1) آپ کی آمدنی کس قسم میں آتی ہے؟",
      vOpts: [
        { id: "free", label: "فری لانسر / 3.3% کٹوتی والی آمدنی" },
        { id: "biz", label: "ذاتی کاروبار (개인사업자)" },
        { id: "both", label: "ملازمت + اضافی فری لانس 3.3%" },
        { id: "past", label: "گزشتہ 1–5 سالوں میں ٹیکس ریفنڈ چیک نہیں کیا" }
      ],
      diagRes: {
        free: { ok: true, t: "✅ اگر 3.3% کٹوتی ہوئی ہے تو مئی میں ریفنڈ ملنے کا امکان زیادہ ہے", d: "31 دسمبر سے پہلے Hometax پر اپنی آمدنی کی تفصیلات چیک کریں۔" },
        biz: { ok: true, t: "📒 31 دسمبر سے پہلے اخراجات کی رسیدیں جمع کریں", d: "مئی 2027 کے ٹیکس کو کم کرنے کے لیے سال ختم ہونے سے پہلے رسیدیں محفوظ کریں۔" },
        both: { ok: true, t: "⚠️ مئی میں دونوں آمدنیاں ملا کر جمع کرانی ہوں گی", d: "تنخواہ اور 3.3% آمدنی مئی میں اکٹھی رپورٹ کی جاتی ہے۔" },
        past: { ok: true, t: "💰 گزشتہ 5 سالوں کا بقایا ریفنڈ چیک کیا جا سکتا ہے", d: "Hometax کے '국세환급금 찾기' میں مفت چیک کریں۔" }
      },
      s1Title: "📋 31 دسمبر 2026 سے پہلے چیک کرنے کے 4 نکات",
      s1List: [
        { t: "1) فری لانس 3.3% آمدنی کی جانچ", b: "Hometax کے '지급명세서' میں تمام ادائیگیاں چیک کریں۔" },
        { t: "2) مئی 2027 کے ٹیکس گوشوارے کی تیاری", b: "31 دسمبر سے پہلے اخراجات اور کٹوتیوں کے کاغذات تیار کریں۔" },
        { t: "3) ٹیکس ریفنڈ کی خود جانچ", b: "hometax.go.kr یا Sontax ایپ پر مفت چیک کریں۔" },
        { t: "4) پچھلے 5 سالوں کے غیر وصول شدہ ریفنڈ کی جانچ", b: "چیک کریں کہ آیا پچھلے سالوں کا کوئی ریفنڈ باقی ہے۔" }
      ],
      s2Title: "💻 Hometax / Sontax پر مفت چیک کرنے کے 5 مراحل",
      s2Steps: [
        { t: "مرحلہ 1 · hometax.go.kr یا 손택스 (Sontax) کھولیں", b: "کوریا کے نیشنل ٹیکس سروس کا سرکاری پورٹل۔" },
        { t: "مرحلہ 2 · 간편인증 سے لاگ ان کریں", b: "KakaoTalk, Naver, Toss یا PASS استعمال کریں۔" },
        { t: "مرحلہ 3 · My홈택스 → 지급명세서", b: "اپنی 3.3% آمدنی کا ریکارڈ چیک کریں۔" },
        { t: "مرحلہ 4 · 국세환급금 찾기", b: "فوری چیک کریں کہ کوئی ریفنڈ موجود ہے یا نہیں۔" },
        { t: "مرحلہ 5 · سرکاری ٹیکس ہیلپ لائن 126", b: "کسی بھی سوال کے لیے 126 پر کال کریں۔" }
      ],
      s3Title: "⚠️ ویزا توسیع اور دھوکہ دہی سے بچاؤ",
      s3Cards: [
        { t: "1) F-2-7 اور F-5 ویزا کے لیے ٹیکس دستاویزات اہم ہیں", b: "ویزا توسیع کے لیے آمدنی سرٹیفکیٹ (소득금액증명원) اور ٹیکس کلیئرنس (납세증명서) ضروری ہے۔" },
        { t: "2) فیس لے کر ریفنڈ چیک کرنے والے اشتہارات سے ہوشیار رہیں", b: "آپ Hometax پر خود 100% مفت چیک کر سکتے ہیں۔" }
      ],
      sourceNote: "ماخذ: National Tax Service Hometax (hometax.go.kr) · 126",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "کوریا ویزا، رہائش اور انتظامی قانونی مشاورت",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Facebook صفحہ دیکھیں →"
    }
  };

  var state = { lang: window.DEFAULT_LANG || "mn", tab: 0, vtype: "free" };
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
      html += '</div>';
    }

    if (state.tab === 1) {
      html += '<div class="card"><h2>' + esc(t.s2Title) + '</h2>';
      t.s2Steps.forEach(function (st) {
        html += '<div style="border:1px solid #dce6f5;border-radius:12px;padding:12px;margin-bottom:10px;background:#fbfdff;">';
        html += '<div style="font-weight:800;font-size:15px;color:#0b57d0;margin-bottom:4px;">' + esc(st.t) + '</div>';
        html += '<div style="font-size:13.5px;white-space:pre-line;color:#334760;">' + esc(st.b) + '</div>';
        html += '</div>';
      });
      html += '<div style="background:#f4f8ff;border-radius:10px;padding:10px 12px;font-size:13px;font-weight:700;color:#1b3b70;">' + esc(t.sourceNote) + '</div>';
      html += '</div>';
    }

    if (state.tab === 2) {
      html += '<div class="card"><h2>' + esc(t.s3Title) + '</h2>';
      t.s3Cards.forEach(function (c) {
        html += '<div style="border:1px solid #f4c7c3;border-radius:12px;padding:12px;margin-bottom:10px;background:#fff8f7;">';
        html += '<div style="font-weight:800;font-size:15px;color:#c5221f;margin-bottom:4px;">' + esc(c.t) + '</div>';
        html += '<div style="font-size:13.5px;white-space:pre-line;color:#334760;">' + esc(c.b) + '</div>';
        html += '</div>';
      });
      html += '<div style="background:#f4f8ff;border-radius:10px;padding:10px 12px;font-size:13px;font-weight:700;color:#1b3b70;">' + esc(t.sourceNote) + '</div>';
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
      b.onclick = function () { state.lang = b.getAttribute("data-lang"); render(); };
    });
    root.querySelectorAll("[data-tab]").forEach(function (b) {
      b.onclick = function () { state.tab = parseInt(b.getAttribute("data-tab"), 10); render(); };
    });
    root.querySelectorAll("[data-vtype]").forEach(function (b) {
      b.onclick = function () { state.vtype = b.getAttribute("data-vtype"); render(); };
    });
  }

  render();
})();
