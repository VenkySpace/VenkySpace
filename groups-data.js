/* =========================================================================
   VENKYSPACE — CAMPUS WHATSAPP GROUPS DATABASE (groups-data.js)
   =========================================================================
   HOW TO ADD OR UPDATE A GROUP (NO CODING NEEDED):
   1. Copy any line inside WA_GROUPS below and paste it as a new line.
   2. Change `title`, `sub`, `category` ("GE", "SEC", "VAC", or "AEC"),
      and paste the WhatsApp invite URL in `link`.
   3. If you don't have the link yet, write "INSERT THE LINK HERE" —
      the card will safely show "Coming Soon".
   4. Group numbers (#01, #02...) and category counts update AUTOMATICALLY!
   ========================================================================= */

const GROUP_BADGES = {
    GE:  { label: "GE Elective", badgeClass: "badge-ge" },
    SEC: { label: "SEC Skill",   badgeClass: "badge-sec" },
    VAC: { label: "VAC Value",   badgeClass: "badge-vac" },
    AEC: { label: "AEC Ability", badgeClass: "badge-aec" }
};

const WA_GROUPS = [
    // 1. GE — GENERIC ELECTIVES
    { category: "GE",  title: "GE Business Organisation Sem 1",        sub: "Department of Commerce • Semester 1",              link: "https://chat.whatsapp.com/FZdKNSpn3jSCRRX9TrFxID?mode=gi_t" },
    { category: "GE",  title: "GE BO Sem 1 (Batch 2026-27)",           sub: "Business Organisation Study Group",                link: "https://chat.whatsapp.com/K9ftIuEjStNJ6z7RbuFucj?mode=gi_t" },
    { category: "GE",  title: "Museum & Museology",                    sub: "Department of History • Interdisciplinary Group",  link: "https://chat.whatsapp.com/LB70hygTrqWAN5RLLwIGwo?s=sw&p=a&mlu=4" },

    // 2. SEC — SKILL ENHANCEMENT COURSES
    { category: "SEC", title: "Creative Writing (Section A)",          sub: "Department of English • Practical Workshop",       link: "https://chat.whatsapp.com/EcuNh11mRxHD0cazHKaFM2?mode=gi_t" },
    { category: "SEC", title: "Creative Writing (Section B)",          sub: "Department of English • Workshop Group",           link: "https://chat.whatsapp.com/BT8jNxtqospIg2pQmq2BsE?s=sw&p=a&mlu=0&ilr=0" },
    { category: "SEC", title: "Creative Writing (Section C)",          sub: "Department of English • Practical Group",          link: "https://chat.whatsapp.com/IFCx8IR3D2K9IR58XC9w8f" },
    { category: "SEC", title: "Personality Dev & Comm. (Sec A)",       sub: "Communication & Professional Skills",              link: "https://chat.whatsapp.com/LH1vD4j7yOc0coAnJrQoN2?s=sh&p=a&ilr=4" },
    { category: "SEC", title: "Personality Dev & Comm. (Sec B)",       sub: "Communication & Professional Skills",              link: "https://chat.whatsapp.com/JQ5ywX7aXJf4iF7i8dr9iT?s=cl&p=a&mlu=4&ilr=4" },
    { category: "SEC", title: "Personality Dev & Comm. (Sec C)",       sub: "Communication & Professional Skills",              link: "https://chat.whatsapp.com/LT2658RC01P1UeDNhhtxX8?s=sw&p=a&mlu=0&ilr=4" },
    { category: "SEC", title: "Advance Spreadsheet Tools",             sub: "Excel & Data Analysis Lab Group",                  link: "https://chat.whatsapp.com/BptXrgeJKVw2UNPXrL0ajI?s=sh&p=a&mlu=4&ilr=4" },
    { category: "SEC", title: "Basic IT Tools",                        sub: "Information Technology Computer Practice",         link: "https://chat.whatsapp.com/FxuIl23IfDUJkXnK8TPfKe?s=sw&p=a&ilr=0" },
    { category: "SEC", title: "Digital Marketing",                     sub: "Department of Commerce • Practical Workshops",     link: "https://chat.whatsapp.com/KZ394wWJQtz4CKupKkwtqT?s=sw&p=a&mlu=4" },
    { category: "SEC", title: "Essentials of Python",                  sub: "Programming Basics & Problem Solving",             link: "https://chat.whatsapp.com/GsLFIjadDBYEyOjdgsUWad" },
    { category: "SEC", title: "Programming Using Python",              sub: "Computer Science Lab Batch",                       link: "https://chat.whatsapp.com/DqRZ6RYDk4r8JeFJiIKNiY?s=sw&p=a&ilr=0" },
    { category: "SEC", title: "Green Belt Development",                sub: "Environmental Botany Practical Group",             link: "https://chat.whatsapp.com/IZuzTQaqZcDC2LpKVCrzuu" },
    { category: "SEC", title: "Political Leadership & Communication",  sub: "Department of Political Science Group",            link: "https://chat.whatsapp.com/ICNogUJsHjz4WZoIA5dIbD?s=sh&p=a&ilr=1" },
    { category: "SEC", title: "Rachnatmak Lekhan",                     sub: "Department of Hindi • Creative Writing Circle",    link: "https://chat.whatsapp.com/CJkELaaGWQp9Fk322Lh4BG?s=cl&p=a&ilr=4" },
    { category: "SEC", title: "Vedic Maths-I",                         sub: "Department of Mathematics • Speed Math Lab",       link: "https://chat.whatsapp.com/EmC2dn3KjqRKYCgWXyQ0Fu?s=sh&p=a&ilr=0" },
    { category: "SEC", title: "Yoga in Practice (Sem 1)",              sub: "Physical Education & Wellness",                    link: "https://chat.whatsapp.com/Jxsub6je7YTEOu9egsiNHW?s=sw&p=a&mlu=4" },
    { category: "SEC", title: "Yoga In Practice",                      sub: "Practical Yoga & Asana Sessions",                  link: "https://chat.whatsapp.com/Jxsub6je7YTEOu9egsiNHW?s=sw&p=a&mlu=4" },

    // 3. VAC — VALUE ADDITION COURSES
    { category: "VAC", title: "Financial Literacy (Sem 1 Sec B)",      sub: "Personal Finance & Tax Essentials",                link: "https://chat.whatsapp.com/KbwJg10RaEn2ODqjsmlGP4?mode=gi_t" },
    { category: "VAC", title: "Ayurveda (Section A)",                  sub: "Ayurvedic Nutrition & Holistic Health",            link: "https://chat.whatsapp.com/JCYTR5JEQO174tmNPzR0xl" },
    { category: "VAC", title: "Const. Values & Duties (Sec A)",        sub: "Ethics, Constitution & Citizen Rights",            link: "https://chat.whatsapp.com/CSHrMtNLq9VFfhZGkeMBOp?s=sw&p=a&mlu=4" },
    { category: "VAC", title: "Const. Values & Duties (Sec B)",        sub: "Ethics, Constitution & Citizen Rights",            link: "https://chat.whatsapp.com/HbjniIKxeYALvz8nMjjHJ1?s=sw&p=a&mlu=0&ilr=4" },
    { category: "VAC", title: "Essentials Food Nutrients",             sub: "Biochemistry & Clinical Nutrition Basics",         link: "https://chat.whatsapp.com/J2eZ99fCasv1GVCKqS2TyI?s=sw&p=a&mlu=4" },
    { category: "VAC", title: "Fitness & Wellness 2026-27",            sub: "Sports Council & Health Community",                link: "https://chat.whatsapp.com/GuOsvBvX5u183UMjvaqeW1?s=sw&p=i&mlu=4&amv=2" },
    { category: "VAC", title: "Healthy & Sust. Food Choices",          sub: "Sustainable Living & Food Science Group",          link: "https://chat.whatsapp.com/JajQficmkeV09Lhyc8bMyc" },

    // 4. AEC — ABILITY ENHANCEMENT COURSES
    { category: "AEC", title: "EVS Sociology 2026-2030",               sub: "Environmental Science Compulsory Module",          link: "https://chat.whatsapp.com/DB9NwqLSRQUKk2oN0zmJ8U?mode=gi_t" },
    { category: "AEC", title: "Hindi (Section B)",                     sub: "Department of Hindi • Language Communication",     link: "https://chat.whatsapp.com/JsEVZRZeeH053QmhRGwrki?s=sw&p=a&mlu=4&ilr=4" }

    // TEMPLATE TO ADD A NEW GROUP:
    // ,{ category: "SEC", title: "Group Name", sub: "Department • Description", link: "INSERT THE LINK HERE" }
];