/* =========================================================================
   VENKYSPACE — 10-YEAR PYQs DATABASE (pyqs-data.js)
   =========================================================================
   HOW TO EDIT LINKS (NO CODING NEEDED):
   1. To add an ALL-IN-ONE merged PDF for a subject:
      Find the subject's `mergedLink` line and replace "INSERT THE LINK HERE"
      with your Google Drive share link.
      Example:
      mergedLink: "https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=drive_link",

   2. To add an INDIVIDUAL year's question paper:
      Find `papers: [...]` under the subject and replace "" or
      "INSERT THE LINK HERE" next to `link:` with your Google Drive link.

   3. Always keep the quotation marks ("...") and the comma at the end!
   ========================================================================= */

/* =========================================================================
   SECTION 1: GENERAL SETTINGS
   ========================================================================= */
const DEFAULT_SUBJECT_BADGE = "Major Core";

// Optional (only needed if you want the website to auto-merge individual
// Google Drive PDFs without creating a mergedLink manually):
const PDF_PROXY_URL = "";
const GDRIVE_API_KEY = "";

const URL_CATEGORY_MAP = {
    "sciences": "Science",
    "commerce-economics": "commerce-economics",
    "commerce": "Commerce",
    "humanities": "Arts"
};

/* =========================================================================
   SECTION 2: SEMESTERS LIST
   ========================================================================= */
const SEMESTERS_LIST = [
    { num: 1, roman: "I",   year: "Year 1", desc: "DSC / Major-Minor, GE, SEC, VAC & AEC" },
    { num: 2, roman: "II",  year: "Year 1", desc: "DSC / Major-Minor, GE, SEC, VAC & AEC" },
    { num: 3, roman: "III", year: "Year 2", desc: "DSC / Major-Minor, GE, SEC, VAC & AEC" },
    { num: 4, roman: "IV",  year: "Year 2", desc: "DSC / Major-Minor, GE, SEC, VAC & AEC" },
    { num: 5, roman: "V",   year: "Year 3", desc: "DSC / Major-Minor, GE, SEC, VAC & AEC" },
    { num: 6, roman: "VI",  year: "Year 3", desc: "DSC / Major-Minor, GE, SEC, VAC & AEC" }
];

/* =========================================================================
   SECTION 3: DEPARTMENTS LIST
   ========================================================================= */
const DEPARTMENTS = [
    { name: "Sociology",                         key: "Sociology",           degree: "B.A. (Honours) Sociology",             stream: "Arts",     icon: "users" },
    { name: "Economics",                         key: "Economics",           degree: "B.A. (Honours) Economics",             stream: "Arts",     icon: "trend" },
    { name: "Political Science",                 key: "Political Science",   degree: "B.A. (Honours) Political Science",     stream: "Arts",     icon: "landmark" },
    { name: "History",                           key: "History",             degree: "B.A. (Honours) History",               stream: "Arts",     icon: "clock" },
    { name: "English",                           key: "English",             degree: "B.A. (Honours) English",               stream: "Arts",     icon: "book" },
    { name: "Hindi",                             key: "Hindi",               degree: "B.A. (Honours) Hindi",                 stream: "Arts",     icon: "pen" },
    { name: "Sanskrit",                          key: "Sanskrit",            degree: "B.A. (Honours) Sanskrit",              stream: "Arts",     icon: "flame" },
    { name: "B.A. Programme",                    key: "B.A. Programme",      degree: "Bachelor of Arts (Programme)",         stream: "Arts",     icon: "cap" },
    { name: "Bachelors of Commerce",             key: "Commerce (Honours)",  degree: "B.Com. (Honours)",                     stream: "Commerce", icon: "briefcase" },
    { name: "Bachelors of Commerce (Programme)", key: "Commerce (Programme)",degree: "B.Com. (Programme)",                   stream: "Commerce", icon: "bars" },
    { name: "Mathematics",                       key: "Mathematics",         degree: "B.Sc. (Honours) Mathematics",          stream: "Science",  icon: "sigma" },
    { name: "Statistics",                        key: "Statistics",          degree: "B.Sc. (Honours) Statistics",           stream: "Science",  icon: "bars" },
    { name: "Physics",                           key: "Physics",             degree: "B.Sc. (Honours) Physics",              stream: "Science",  icon: "atom" },
    { name: "Chemistry",                         key: "Chemistry",           degree: "B.Sc. (Honours) Chemistry",            stream: "Science",  icon: "flask" },
    { name: "Electronics",                       key: "Electronics",         degree: "B.Sc. (Honours) Electronics",          stream: "Science",  icon: "atom" },
    { name: "Biochemistry",                      key: "Biochemistry",        degree: "B.Sc. (Honours) Biochemistry",         stream: "Science",  icon: "flask" },
    { name: "Botany",                            key: "Botany",              degree: "B.Sc. (Honours) Botany",               stream: "Science",  icon: "leaf" },
    { name: "Zoology",                           key: "Zoology",             degree: "B.Sc. (Honours) Zoology",              stream: "Science",  icon: "paw" },
    { name: "Biological Sciences",               key: "Biological Sciences", degree: "B.Sc. (Honours) Biological Sciences",  stream: "Science",  icon: "leaf" },
    { name: "Life Sciences",                     key: "Life Sciences",       degree: "B.Sc. (Programme) Life Sciences",      stream: "Science",  icon: "leaf" }
];

/* =========================================================================
   SECTION 4: CATEGORY CARDS
   ========================================================================= */
const CATEGORY_CARDS_DEFAULT = [
    { id: "dsc", num: "01", badge: "Core Major",        badgeClass: "dsc", title: "Discipline Specific Core (DSC)", sub: "Department Core Major Papers",        foot: "Explore Subjects", icon: "layers" },
    { id: "ge",  num: "02", badge: "Interdisciplinary", badgeClass: "ge",  title: "Generic Elective (GE)",          sub: "Common College-Wide GE Papers",       foot: "Explore Subjects", icon: "globe" },
    { id: "sec", num: "03", badge: "Skill Papers",      badgeClass: "sec", title: "Skill Enhancement Course (SEC)", sub: "Applied Practical Skill Papers",      foot: "Explore Subjects", icon: "star" },
    { id: "vac", num: "04", badge: "Value Courses",     badgeClass: "vac", title: "Value Addition Course (VAC)",    sub: "Ethics, Culture & Wellness Papers",   foot: "Explore Subjects", icon: "heart" },
    { id: "aec", num: "05", badge: "EVS & Languages",   badgeClass: "aec", title: "Ability Enhancement Course (AEC)",sub: "EVS & Compulsory Language Papers",   foot: "Explore Subjects", icon: "shield" }
];

const CATEGORY_CARDS_BA_PROG = [
    { id: "major-minor", num: "01", badge: "Core Combinations", badgeClass: "dsc", title: "Major - Minor Combinations",     sub: "Select Your Major + Minor Pair",      foot: "Select Combination", icon: "layers" },
    { id: "ge",          num: "02", badge: "Interdisciplinary", badgeClass: "ge",  title: "Generic Elective (GE)",          sub: "Common College-Wide GE Papers",       foot: "Explore Subjects",   icon: "globe" },
    { id: "sec",         num: "03", badge: "Skill Papers",      badgeClass: "sec", title: "Skill Enhancement Course (SEC)", sub: "Applied Practical Skill Papers",      foot: "Explore Subjects",   icon: "star" },
    { id: "vac",         num: "04", badge: "Value Courses",     badgeClass: "vac", title: "Value Addition Course (VAC)",    sub: "Ethics, Culture & Wellness Papers",   foot: "Explore Subjects",   icon: "heart" },
    { id: "aec",         num: "05", badge: "EVS & Languages",   badgeClass: "aec", title: "Ability Enhancement Course (AEC)",sub: "EVS & Compulsory Language Papers",   foot: "Explore Subjects",   icon: "shield" }
];

/* =========================================================================
   SECTION 5: COMMON COLLEGE-WIDE PAPERS (GE, SEC, VAC, AEC)
   ========================================================================= */
const COMMON_CATEGORY_PAPERS = {

    // -----------------------------------------------------------------
    // GENERIC ELECTIVE (GE) — Common for whole college
    // -----------------------------------------------------------------
    ge: [
        {
            title: "English Language Through Literature I",
            code: "GE • English",
            tag: "English",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1nBr2skMEWKLg4F0cJvqKdkbdCLtBCPap/view?usp=drive_link" },
                { session: "Nov / Dec 2026 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1RUggp_DbtU3_EasNgln4s9wj9kNVDtWi/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/170GoBsftqlJ13zG-GSv_Z0yew_108Qox/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1O2ETofywo429udpsBV0KoWb096s0a5VS/view?usp=drive_link" },
                { session: "Aug 2023 (Regular)", link: "https://drive.google.com/file/d/1boOHcEKKtBx2rvBTYfP6NgzTXEk2tuam/view?usp=drive_link" },
                { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/1EOGy-PRBACHMJL5IFqba-TN_SsyD0cQP/view?usp=drive_link" }
            ]
        },
        {
            title: "Molecules of Life",
            code: "GE • Biochemistry",
            tag: "Biochemistry",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1C9EWppgY68QqJdW1BSaDlxONCLi5w7ZE/view?usp=drive_link" },
                { session: "Nov / Dec 2026 (Regular)", link: "https://drive.google.com/file/d/1GOQVdCIIF8SVfDiQ79c3ge5yZhi_PYL5/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1uzDTjnZnycRDK5XUfHWPbBPdfVXZFCCJ/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1alb0bW2aIANnEN37fvikBg1j7STKrLjE/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1nYj-6YQV8telKYBUiPY02dJnFrxr0H-k/view?usp=drive_link" }
            ]
        },
        {
            title: "Biofertilizer",
            code: "GE • Botany",
            tag: "Botany",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1xsymyHA6i1ulbDBswAaHJZvp3pofmU6W/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1IeDSI16WWpTgjpSYKCukIJnn-N6utBPL/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/12IoTYruHGPiZQ89xGur0jer1KsveAP49/view?usp=drive_link" }
            ]
        },
        {
            title: "Atomic Structure and Chemical Bonding",
            code: "GE • Chemistry",
            tag: "Chemistry",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1nOHT27EDmw71WD5bOGM2cCpH5_YCx1uh/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1FpaNt78Bdwl9ED4XxB7RqakaViW1uJTq/view?usp=drive_link" }
            ]
        },
        {
            title: "Business Organisation",
            code: "GE • Commerce",
            tag: "Commerce",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1Cd20PgKSQz4UnSDEZYSg9ZVAmusMGAQJ/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/144Ss0Ntfi1-ZTZan0WY0J3ANbR7sDSbW/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/16T_FWoZ_v2UzW1Qy2_SwEN1vQ47b2jgM/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1f56WxgQp_vnFIpBd7hKva3Af7WZIylzk/view?usp=drive_link" },
                { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1G8-Aaus7UPnr5i1dcR42TQcLfafHfxhJ/view?usp=drive_link" }
            ]
        },
        {
            title: "Principles of Microeconomics - I",
            code: "GE • Economics",
            tag: "Economics",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/12us9L9H554G1pa3cduitY0ZA8Lt1COOk/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/14GcFuYVBgwWeIFDo3RFN41V0Zah7TjBj/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1HKLwGuXSjhaNjhaatEKBE1Z6BxtOVYMs/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1ztxx41vuA9CS5xiAQjz4W_h7A_1hYcI0/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1zTttWdwJoiM7BWnDJHX4BUTAU8QC1qpa/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Wu8Vq9F0eXNts209SERp8jKn6kn9OT1T/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1U_8Y4cFOJZIRnL-1UYpxKQtaNy1HFhey/view?usp=drive_link" }
            ]
        },
        {
            title: "Hindi Cinema or Uska Adhyan",
            code: "GE • Hindi",
            tag: "Hindi",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1VGBzffDEVp7-r8BVwwK00BeqmtNXrd1F/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1aRuaBW1_UR_GiVLwwaxIgangkuH3Ra-g/view?usp=drive_link" }
            ]
        },
        {
            title: "Delhi Through the Ages : The Making of its Early Modern History",
            code: "GE • History",
            tag: "History",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1GIqoCsH6M5EZsNQcHrEm-4qvRZB30Tl9/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1TenpanO9rteTLbssdxMbK8wiorhVDlPY/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1kuszhhqLJFckIlCQkhpvzZOa5zRVrh8E/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1NQZImUHi2hiUUxCOzgNMMMJHcht2My9W/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1nbkloibtZ8gMCgIA13hn3XbLA31dU_Ux/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1aw14gQQAZLNxETlQHjHckGZOtDgQwq0N/view?usp=drive_link" },
                { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1em1yfX3W9sQcq7BNaHFJeTcy-HVv3tBH/view?usp=drive_link" }
            ]
        },
        {
            title: "Fundamentals of Calculus",
            code: "GE • Mathematics",
            tag: "Mathematics",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1L-c1TchO4uygwKEAEcMU7FFDOnW9Hq0n/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1jdOHwKgoEwFqob8cRx0Y5IVSngTkBBbD/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1Ak9L48tyJ_KlxafEUabeYGmJ5XDIgGBP/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1Jn5uuADUXk1URso_r5eKwsQXIpgOB_pP/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Wf-llVEvqU0k79Gbcr7IYeLEmMy1H6Jy/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1hsxyC9TK9FXz9FN1gbdJx7MNnMSxGMfP/view?usp=drive_link" },
                { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1K_CqZt5v-YyzLvfOi72SbqSHM1PV2KvC/view?usp=drive_link" },
                { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1kTcxfxv6cyHyNRjPiqCytINUFXkIsZrF/view?usp=drive_link" }
            ]
        },
        {
            title: "Mechanics",
            code: "GE • Physics",
            tag: "Physics",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1jcV6zCByZVZ5-UfN1U6cjQVXVv-aQLT7/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1tcRTUpoWy5wdpTgVyx2zzn8_uy6OrJcr/view?usp=drive_link" }
            ]
        },
        {
            title: "Nationalism in India",
            code: "GE • Political Science",
            tag: "Political Science",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/11Lqs6ynGWfkB7bjyoHlR2Sb47JD6j_eL/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1OdZ2ViRkTlqdmz-zAaNw3O_rHND6I_aH/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1G472kM5ZYmqV0BBBPCS9PRAqgNLIOhZw/view?usp=drive_link" }
            ]
        },
        {
            title: "Sociology and Everyday Life",
            code: "GE • Sociology",
            tag: "Sociology",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1EZIsA-k_sGDRPdWhl-l-F5D7E2SYJpvG/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1qXvbm7xciAg5Mn7vDHA0ILa0RzSC3fy0/view?usp=drive_link" }
            ]
        },
        {
            title: "Basic Statistics for Economics",
            code: "GE • Statistics",
            tag: "Statistics",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1mgKmYOhDiACnt8AFZXiYuzgPrK88a66P/view?usp=drive_link" }
            ]
        },
        {
            title: "Fitness and Wellness",
            code: "GE • Physical Education",
            tag: "Physical Education",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1r8TUSrc6Gce1eRoJLhJlYvkj1a24MTox/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1Yn6-cqmfaPg0j9Bb0BuvK29ieZSFTlvM/view?usp=drive_link" }
            ]
        }
    ],

    // -----------------------------------------------------------------
    // SKILL ENHANCEMENT COURSE (SEC)
    // -----------------------------------------------------------------
    sec: [
        {
            title: "Essential Food Nutrients",
            code: "SEC • Biochemistry",
            tag: "Biochemistry",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/186e4BsE2xTMdNbczqndg-Jjsw7FQ8lAh/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/19Pb8OaniGkaM2Tj0P-mDRTnwqwoS7Qen/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1-b1uK7Mbd8WyDmLQP8AbwyUXYI57lAb8/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1oVYKGvhKm1pofKbBUcW3VcQuIKAgHgbm/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/12ugQei2BKdO8h06MQ4A5fOtKlhKTdkQe/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1u7s_T8nB7x7pR8MRmMbkh8Ok4tH9_6tO/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1pQQbdaEX4Ar1wrHCkxh07UG3Xo4XOf8s/view?usp=drive_link" }
            ]
        },
        {
            title: "Personality Development and Communication",
            code: "SEC • English",
            tag: "English",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1AGlbDZqoGKTwSfQJTxfg1Cr2T71Uxgjf/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/124bkiSt67Ey1y4dXqEykXYechNvVA3_d/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/19K6J6OvJB-B8PrFPRmiVzG9utJA2zc4P/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Tp4HipS1irwuGPQuJQHsg7R4pN3Ph2V1/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/17kKR618t1Rr-Re1WfKDnX6ww442VUDda/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1AQmdr9Lzk7JkzBMopMaaZuNQaS1BjjoO/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1i7vhgsHeM-QWD5JF4FqYyl_9rmfdLAeu/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1i7vhgsHeM-QWD5JF4FqYyl_9rmfdLAeu/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1kG79wL7shsHmnU0pw7uS14IH4HXa-yI8/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/16_Fsy-CDv8A-h6AzPuIAlv8S-Kww8Qc_/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1CiabSPqLmn86UOn2H1UxNzuhrzHuuJce/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1yOcN4IZVV6kxyhvGpLs5dgLWOHQqsDBV/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1fJ2ya9CCIr1ULpU1Xix1S88eWoH0ll1u/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1F2bsL-N1BdqOLWTp5jIEWGTTwPHsb4_K/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1zhTPozWDXTJ6Op-lT4uSCB7G_qD9Or3T/view?usp=drive_link" },
                { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/1_LJ7bWp8Zu6Ta-AHN-LFOuKQGS3_DA9b/view?usp=drive_link" },
                { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/12Dys5pUYB3JkxOtbnyj2Jww6CtQzAfG0/view?usp=drive_link" }
            ]
        },
        {
            title: "Museum and Museology",
            code: "SEC • History",
            tag: "History",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/10-yMHwm8-eNLAad4BZV2g_fa4Ug9e_Qi/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1zyaGDDvNk_rkc5DzeawFZN04QwDWZxzN/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1x76YTTAudDP1mOTMoeq4m2F_9U5laKcl/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1SonDA861crMgOhTvw7IMJ6OPWiqpWCw0/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1TFuoGn3j-0dNK7C3PZIDUy9_TDby9hqO/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1-8U0hOPn9DQHEb32x2Da4IKyJg_Aye4v/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1F6C_vXfz3mPP1-p_9Offlho4h5mkiijY/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1JuUbvtJOPwTZvoCHhB3Z_qEoHTgaYl9I/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1HowrujQ3AyFMQpydo6ePnDvre8169Z1t/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1F0l92e9tyhoFJBjapwNo20CI3TzT6t6E/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/169NhX6LkKx_k0WEpcYNI4_gGR9_CV_O1/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1NCxphKQ0y8CQ4nboDrSbrB-wadm1N339/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1ezZhj6AgHVrsTTCLH9l8Dz-4DJg-kOEp/view?usp=drive_link" }
            ]
        },
        {
            title: "Programming using Python",
            code: "SEC • Electronics",
            tag: "Electronics",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1-t1FEG9CPb1Kx_f_92qO_W3EsJV6SQhI/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1561kTaOwoNea3dlhlK8zioMgVCTyd6I1/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1IVGVoxW_O47gkYo6Ai1gu_FQGKreR8g0/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/14VO4qmSoITJl8-iZ4h3iF4t34erQW0p1/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1H8skYGEVCgGVckV1eQng81End_3OWcaN/view?usp=drive_link" }
            ]
        },
        {
            title: "Political Leadership and Communication",
            code: "SEC • Political Science",
            tag: "Political Science",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1ILp5g2t6zMtYqeHFl-ip8YCCtivqMKIP/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1jkIocWuDoIdJmFqhOBYXWX5mvjRdglb7/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1eDKaRqWpIxlccIye_IFeLL2K8sySXw1n/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/12eCe4z8oZST3DV95dx0KR-MYwcG1fDuh/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1vpTG0W_UDBXrFT6HOh-cqA1SpMXUNb8Z/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1OCVP6MxKpBV87GFjyG5BI1hQimizA49D/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1JiCy2aaktF3dLQ_ADoQALUsdR3UmW-iI/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1sYY_tEEg2gwHwSJPcbihMMat1h-CoWH1/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1CFVyUBH5cB4fkTd8iKZzzaGHGAV48Rv_/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1n6AhD0M1Sr_XG57-ApBYg3kl0codK7O6/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1IKmcOuCiZbxHs8o4gGeVZGJ51yJihL9D/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/19SZDo_pUP1Wu8mRVQpz35pEhuSHp3w0i/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1586_rhx83UzzYVThwtkOpu1lzsHufE5r/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1eBO-WoJt_W9iqCs4Le8Il7fWpGF5oED7/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1c1LtzZ1tFNuWSfvJwnzlidK-A0G6fjSl/view?usp=drive_link" }
            ]
        }
    ],

    // -----------------------------------------------------------------
    // VALUE ADDITION COURSE (VAC)
    // -----------------------------------------------------------------
    vac: [
        {
            title: "Ayurveda and Nutrition",
            code: "VAC • Ayurveda",
            tag: "Ayurveda",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1SZF3dSxjgI3cKPL_3P4yXznBH3Gz6kjZ/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1UWVuQdzhVXWcRdPhK-_VL3JbkhHFYBZq/view?usp=drive_link" },
                { session: "July 2023 (Regular)", link: "https://drive.google.com/file/d/1TqGJhiwfOJJr4WIb2PJfEtHathx99cqg/view?usp=drive_link" },
                { session: "July 2023 (Regular)", link: "https://drive.google.com/file/d/1OEmVRAKzA1Ts4rWIw68ERLSSfGYfemV5/view?usp=drive_link" },
                { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/1Dutx4Nwfd6Ng1shmNi_foP-bWPVHj58X/view?usp=drive_link" },
                { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/1Po3cMwWzsS3fHVPd3_5zcmocNLf5klKB/view?usp=drive_link" },
                { session: "Date Unknown", link: "https://drive.google.com/file/d/1QtsyAJ7JGN6UheUBmlsfLlLCABomOXyA/view?usp=drive_link" },
                { session: "Date Unknown (Regular)", link: "https://drive.google.com/file/d/1pxp-S3uPA0t-aveia6A9_uAgaUvOIIWi/view?usp=drive_link" }
            ]
        },
        {
            title: "भारतीय भक्ति परम्परा और मानव मूल्य",
            code: "VAC • Values",
            tag: "Values",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/17J7_-n7hab5xwbnlvMUBdVK8-JbImslK/view?usp=drive_link" },
                { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/1F_spA9SsaIbzeuAQSfI3NyxDS5b-crQ4/view?usp=drive_link" },
                { session: "Date Unknown", link: "https://drive.google.com/file/d/15MJafAUTPEAnnXDaeIqWh-pZxNDuShuf/view?usp=drive_link" },
                { session: "Date Unknown", link: "https://drive.google.com/file/d/1UZg7P-fTAWg3pvsnjEbyMkW4Zj8QU1Su/view?usp=drive_link" }
            ]
        },
        {
            title: "Constitutional Values and Fundamental Duties",
            code: "VAC • Civics",
            tag: "Civics",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1jcH7UIRGd4_nwDlVKCV0G-fEszSn3FiJ/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1JsiJjS2Is9MaBwnfJJfLqKBNfIzDuXQb/view?usp=drive_link" },
                { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/1EldT--7u4OlYBHFHEkrPvre0Y00JzFIw/view?usp=drive_link" },
                { session: "Date Unknown", link: "https://drive.google.com/file/d/12LT8_JiOPolFjdW4kC1QdH7zW8RfnZI8/view?usp=drive_link" },
                { session: "Date Unknown", link: "https://drive.google.com/file/d/1Anw510YJ9M23xoJxrKPGVdOus863auWK/view?usp=drive_link" },
                { session: "Date Unknown", link: "https://drive.google.com/file/d/1UQia6ySeMMkP9EM3Ngtn8rNzcExJsd_9/view?usp=drive_link" },
                { session: "March 2023", link: "https://drive.google.com/file/d/1jHV3yofQuRy9V0rAsu0WaFjfiNbTYIsq/view?usp=drive_link" }
            ]
        },
        {
            title: "Digital Empowerment",
            code: "VAC • Digital Literacy",
            tag: "Digital Literacy",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/12FAIU0RbF78Pmah1UOtboPfUrovwN0wx/view?usp=drive_link" },
                { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/1VJ_8qj8bsi2pIfR9sdHs4lpy-2WY2G4q/view?usp=drive_link" }
            ]
        },
        {
            title: "Ethics and Culture",
            code: "VAC • Philosophy",
            tag: "Philosophy",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/137nIyiOIDLRnXoPfrI5-8pa_r_4ozDqz/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1F_ScS2Xe0JdUzY40ec8ET2XBV34iD819/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1fU-lIyeHyY_nRJdHzW5gwjBDVPQbPU-y/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1LD4TesyxVB3JHCuGqTkAvvNXqM2MPGSz/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/18_nj53e5ed5nU6mLchbvQBsuftvfI02t/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1wYmK4QE-uz02O2D9z6aMlNj-mIq2CskK/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1ZpHVBu7kq9IP4NfktMpxtU11APfluyeQ/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1-Uk4cext2UvSqo9zUaA5P3hNBsirUC80/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1gyjohWgH5radu4aMu5VgrayeqHxKKLY4/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/135Z_1ROInUZ8WGkSlYx6sbCkbZcUrjnX/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1XFqa2MmzChQMY8L309UEFiGaALdGbjqR/view?usp=drive_link" },
                { session: "July 2023 (Regular)", link: "https://drive.google.com/file/d/1hWuHyM6_0XfFSyTY-oY4BkdDGcc83b4m/view?usp=drive_link" },
                { session: "July 2023 (Regular)", link: "https://drive.google.com/file/d/19SzHpkAOWpLtARysYKvz9Wjq7EFx2XoL/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1q_S6N7BkxCHKy0F3sVzhZS--cQo7mbQd/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1E7FWqtTJ8HvajEvJ5cGluCITslMsmUcr/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]
        },
        {
            title: "Financial Literacy",
            code: "VAC • Finance",
            tag: "Finance",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Wc_FoYfZLTMOdJtlvxBFaHSQ0S2NhV4W/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1PyGWRNMJDgp8iDY9xPijYW9qVGrKGemT/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1V9SXyS49I97gDDBNvGSS-5HhoGsX7rWB/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/12YFDxqIjIsAtOh3Bl9k4T-17VDNGAuGZ/view?usp=drive_link" },
                { session: "July 2023 (Regular)", link: "https://drive.google.com/file/d/1gzt2fUNJdHK3WlcVNJRKTPF2LGX0gOZy/view?usp=drive_link" },
                { session: "July 2023 (Regular)", link: "https://drive.google.com/file/d/15gdRqqZfCBzWlc00JvHOYIWqnUn1U6zA/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1DNKReWt3UrX3raXoCpqinuKwx0F7E0RZ/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1F6gDaTis_KuIPAAx_oJMY637AUIFg0UA/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1lDnAQdF3P_TZ2lo9GtKguI6LFzTlNyqX/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }
            ]
        },
        {
            title: "The Art of Being Happy",
            code: "VAC • Well-being",
            tag: "Well-being",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1LB6H6wW7yqSy3rbCke54O2tUn8PEn9Bx/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1zwvcQflD6MZ_F5PI_Y1a9aWuzVVVIiZa/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1c_TilwZcKLcPzyfIGBzEDcWiVdgdfxKh/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1TpbAZPFAhupV11FCMsbMIMONrRPlBQe8/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1zPjvLC0UKa2RlRsJ3VzpFCw1rsIXvIev/view?usp=drive_link" }
            ]
        },
        {
            title: "Vedic Mathematics - I",
            code: "VAC • Mathematics",
            tag: "Mathematics",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1QgymYe2HxjnEtXgCwVWg2p1XGjKJbmqv/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/15y5vs9K5YDkc8Y5a5Xp-2C8B79IYyYfF/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1QgymYe2HxjnEtXgCwVWg2p1XGjKJbmqv/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1BzNWdTe8hh7zH9TBwq0qNlMeTk_SoZz7/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1Pm83QWO-icHM5yC2fJf4AkXIuv4y9IJH/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/14sI6wZm9bwDh3_4GhdpbJ8M7dXp8LO7s/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1mAz3ls8xEbQIf0yabIvDS8MPsPc0piDR/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1-7upY6VY6Ddqx48Nm_7Sli_3LuecFFD7/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1GIxUTn0Xjco-FMNRoidT3OmuPz3wXkLb/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/19i2r6zVisV722SNRltxvoH_SlwiR06q1/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1YzpNpbef43LgWLRSgnn5fIbmJyZvOReO/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1YzpNpbef43LgWLRSgnn5fIbmJyZvOReO/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/19o91OiCGVEQPzO4BcIfUqevObITAfyZS/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1y99inJT7wvjwBNj_rkWd4NXeb9AtRDvK/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1wvkKMaJwPA_ZmKalPO5Me6UkPIdTkmEn/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/10b4eeP_5tJBGbaErTECcM5HMnmeGmUdF/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1Rg1rT65SAX8ZGwKh5ZJ7fQN2jxSkuvVH/view?usp=drive_link" }
            ]
        },
        {
            title: "Yoga Philosophy and Practice",
            code: "VAC • Yoga",
            tag: "Yoga",
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1YfgN5SZY5j_HwdwHJgnR8s5pfpo90dtK/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/10Dt-zsgwH9qmLDvX-xZu-AyOrdZVDZC3/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1rJBp2-AkkjvDEfcWGoAjue1gqaTVFeIf/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1tQIuR6VZ8lhUXV_RPk4ihXoMoRTd5BXO/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1gnILW_Gq0SxhjUBRUFow3mOcL3ROZMMX/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1WXcFD0QAm6aMgvn5MVwDRip7QDwFnTil/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1RKI2dRFd7mimZ4_slP5WGMpG-Yspnd2f/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1FkjhbCf5iqNCs5M8dF_RMw8nn4vr_OHP/view?usp=drive_link" },
                { session: "July 2023 (Regular)", link: "https://drive.google.com/file/d/14dX6GvfsBBgpDvaBGcMPmTxQoc-1qFOK/view?usp=drive_link" },
                { session: "July 2023 (Regular)", link: "https://drive.google.com/file/d/1iQIM3e5i2oITvSgz4sJVsyXCsvsmDdiV/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/12A5LGJ2G-WygrgL_ygxiaUYbYx1shTuq/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1vyJJMBUshsrDuNk56FIo7cq9IFU4wpT0/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1FXFgrionmZ-oZdN21yWw952taitLJqaQ/view?usp=drive_link" }
            ]
        }
    ],

    // -----------------------------------------------------------------
    // ABILITY ENHANCEMENT COURSE (AEC: EVS + Indian Languages)
    // -----------------------------------------------------------------
    aec: [
        {
            title: "Environmental Science: Theory into Practice - I",
            code: "AEC • EVS Track (Year 1)",
            tag: "Compulsory UGCF",
            sems: [1, 2],
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1F7hlYz3FRgNBKvimyMRb5w4ZjHRL_a7D/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1iT6Qy3kdm14dBtuEQlZkbUvXA2LogpbD/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/10b8OrsYxe5TY6_ZJqJAn7YnTQnwiGPPc/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/169zH-CvEd-mR8q4610Hb09jNok1mo8Nx/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1tv_mFGvSSJaagA_J_g36TkO-CuY9P1Wl/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1b9A0NqPrh1QqqhuiHQBSqbbej_jGr0aW/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1aH6jNk39E0DEPfbuI2-FIhLetr2142_K/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1Si7Gkok_prvZFJFpwEV3WBRks_Zj8RTC/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1wnZCUxNUUzJIASFOFUK21ZjnCqs9oDd_/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/10lkjpFUf4sRDdIUZjBgC8z5C07xH1C1m/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1k9FB6iyGN7guleVgst1BjA4dj1DfN2-t/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1WcR2qJOmLyLq0V30qTVcjpptHBJ0uVYW/view?usp=drive_link" },
                { session: "Aug 2023", link: "https://drive.google.com/file/d/1kHpaa4o8vzNtEmEi57wj9rW0ufMKuXut/view?usp=drive_link" },
                { session: "Aug 2023", link: "https://drive.google.com/file/d/1FjvOW8LQgwCnUrTTj62BlywrzTgnRnfS/view?usp=drive_link" },
                { session: "March 2023", link: "https://drive.google.com/file/d/12X1SOQwzqdOVT0lvh1J2fFOm4-KjB_yG/view?usp=drive_link" },
                { session: "March 2023", link: "https://drive.google.com/file/d/11JxO95YgtJOfTCWVDEJneQ93rFK3iNrT/view?usp=drive_link" },
                { session: "May / June 2022", link: "https://drive.google.com/file/d/1lZTc2zKA3flJC4ybVv4R9XJXBNYpFRv2/view?usp=drive_link" },
                { session: "May / June 2022", link: "https://drive.google.com/file/d/1jHDLLgXpRlue0014hWKXhBK1jL8wFb82/view?usp=drive_link" },
                { session: "May / June 2021", link: "https://drive.google.com/file/d/15zViOH2rMNlUGREI0nCX4ZSThGSbSD-p/view?usp=drive_link" },
                { session: "May / June 2021", link: "https://drive.google.com/file/d/1GSa_Z4qNnGOMAx5Ow-_6V-YFXRAOhLzc/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1DPAvavgoroYwjt2kd7XKAQzQOqtRoWGj/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1jqp6v_Iz4_cUzY2VefX9xViJN16_ybEx/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1ECFLnOCHt3Ims_U0UyXgn8t33op2AN8l/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1FFJdHWFEVsPDI4UOMzhGcgqJY5nsSojv/view?usp=drive_link" }
            ]
        },
        {
            title: "Environmental Science: Theory into Practice - II",
            code: "AEC • EVS Track (Year 2)",
            tag: "Compulsory UGCF",
            sems: [3, 4],
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1wVF2_nxSCLDNqvHjLqJghWos8XTP5z2q/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1tg4oTL2DAp7E14J7ows9-l4OVBlqG1hZ/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/11CU-_fVU-pPt2fddxLgffn5rP9AFfy4M/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/15qXdyhIJEy6He_ccQs2y6u9gZBl0vXaX/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1D2JOveahVBTyOekgtOSraOTTZFgE2qrJ/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1s52luXJ0y9xqkpDyexBxgXbFZ5Hys4sG/view?usp=drive_link" }
            ]
        },
        {
            title: "AEC: हिंदी भाषा: सम्प्रेषण और संचार (हिंदी क)",
            code: "Studied Hindi up to Class 12",
            tag: "Hindi",
            sems: [1, 2, 3, 4],
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/16ssqjspS5-fRECYJe2APkSFxg7pDrs-1/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]
        },
        {
            title: "AEC: हिंदी औपचारिक लेखन (हिंदी ख)",
            code: "Studied Hindi up to Class 10",
            tag: "Hindi",
            sems: [1, 2, 3, 4],
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Vxgj4lxF0Mb9DhkXpqYa58JVUCdY2fgf/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/143ajyovy7VKdcJGI2eE6x6BBibpJgogG/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]
        },
        {
            title: "AEC: सोशल मीडिया और ब्लॉग लेखन (हिंदी ग)",
            code: "Studied Hindi up to Class 8",
            tag: "Hindi",
            sems: [1, 2, 3, 4],
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]
        },
        {
            title: "AEC: Hindi D (Special Course)",
            code: "International Students Course",
            tag: "Hindi",
            sems: [1, 2, 3, 4],
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]
        },
        {
            title: "AEC: Hindi E अनिवार्य हिंदी पाठ्यक्रम",
            code: "Not studied Hindi up to Class 8",
            tag: "Hindi",
            sems: [1, 2, 3, 4],
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1aYBLSklLlPZocRVWrBgY93s_Gk6FD73W/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1R2p05Xu4Pl3ZsR-LcTTEiwY-efIcBEVo/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1-UFJ9GQsnIlT5MWiJx-pt8pj6Newp8XF/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }
            ]
        },
        {
            title: "AEC: Sanskrit A : Advance Neeti Literature in Sanskrit",
            code: "Studied Sanskrit up to Class 12",
            tag: "Sanskrit",
            sems: [1, 2, 3, 4],
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1sli2Akp_bWn7uCH-zF_8QS_6r8IOGb6z/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]
        },
        {
            title: "AEC: Sanskrit B : Introductory Upanishad and Geeta",
            code: "Studied Sanskrit up to Class 10",
            tag: "Sanskrit",
            sems: [1, 2, 3, 4],
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]
        },
        {
            title: "AEC: Sanskrit C : Introduction to Sanskrit Language",
            code: "Studied Sanskrit up to Class 8 / Beginners",
            tag: "Sanskrit",
            sems: [1, 2, 3, 4],
            mergedLink: "INSERT THE LINK HERE",
            papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]
        },
        { title: "AEC (A): Translation and Interpretation in Tamil", code: "Studied up to Class 8 & above", tag: "Tamil", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "AEC (B): Basic Tamil", code: "Beginners Track", tag: "Tamil", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "AEC (A): Translation and Interpretation in Telugu", code: "Studied up to Class 8 & above", tag: "Telugu", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "AEC (B): Basic Telugu", code: "Beginners Track", tag: "Telugu", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Assamese (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Bengali (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Bodo (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Dogri (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Gujarati (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Kannada (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Kashmiri (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Konkani (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Malayalam (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Manipuri (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Marathi (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Maithili (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Nepali (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Odia (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Punjabi (Level 1 / 2 / 3)", code: "Allocated according to prior study", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Santali (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Sindhi (Translation & Interpretation / Basic)", code: "Offered across cluster colleges", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
        { title: "Urdu (Urdu A / Urdu B / Urdu C)", code: "Allocated according to prior study", tag: "Cluster Language", sems: [1, 2, 3, 4], mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
    ]
};

/* =========================================================================
   SECTION 6: B.A. PROGRAMME — MAJOR & MINOR COMBINATIONS
   ========================================================================= */
const BA_PROGRAMME_COMBOS = [
    { num: "01", title: "Tamil + Political Science",     major: "Tamil",             minor: "Political Science" },
    { num: "02", title: "Tamil + History",               major: "Tamil",             minor: "History" },
    { num: "03", title: "Telugu + Political Science",    major: "Telugu",            minor: "Political Science" },
    { num: "04", title: "Telugu + History",              major: "Telugu",            minor: "History" },
    { num: "05", title: "Hindi + Sociology",             major: "Hindi",             minor: "Sociology" },
    { num: "06", title: "Sanskrit + History",            major: "Sanskrit",          minor: "History" },
    { num: "07", title: "English + Economics",           major: "English",           minor: "Economics" },
    { num: "08", title: "History + Political Science",   major: "History",           minor: "Political Science" },
    { num: "09", title: "Political Science + History",   major: "Political Science", minor: "History" },
    { num: "10", title: "Economics + Mathematics",       major: "Economics",         minor: "Mathematics" },
    { num: "11", title: "Economics + Statistics",        major: "Economics",         minor: "Statistics" }
];

const BA_PROG_DISCIPLINE_PAPERS = {
    "Economics": {
        1: [
            { title: "Introductory Microeconomics", code: "DSC 1 • Economics", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1qFN6mlSz8Kx2ujXbhiFgVNHd_ifqxCLN/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1n5APz0ctmO7XPwwtJ-eXDGEe3RK3oEX8/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1zkXCfe3P8md39GdVg3IXS6vqMAv9Z9Ly/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1b9plICV3vhC2JIZrqz3NulNrtVo_BwX3/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1KpzMIUV9Ay9Tt0Qr5xh5uEYZHIBfmzBH/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/11zAQGmkcEYhauQVca3J6fjcrIRN8Zqzr/view?usp=drive_link" }
            ]},
            { title: "Basic Mathematics for Economic Analysis", code: "DSC 2 • Economics (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1nvLFhLP4nspK7LvHGBofopDPCkSzoCnl/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1ZS1M9oBTWOMbbobaTfB-7RTrOIT82g8L/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1ZS1M9oBTWOMbbobaTfB-7RTrOIT82g8L/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1VnCum3imqPkR6zIBR1_W9SfYU4E2A0Qn/view?usp=drive_link" }
            ]}
        ],
        2: [
            { title: "Introductory Macroeconomics", code: "DSC 3 • Economics", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1lO58atMK1RH7iLdrWj1scCjboHYRLDjG/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1C-SObQu7ngYsnZivw6GtCAey6ifKHIJS/view?usp=drive_link" }
            ]},
            { title: "Basic Statistics for Economics", code: "DSC 4 • Economics (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/19MZX0klhvNisG-nexsb41ySeWcOs2Xqd/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        3: [
            { title: "Intermediate Microeconomics I: Behavioural Foundations of Market Interactions", code: "DSC 5 • Economics", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1A_kfT5i1-Q_nZKeZziaw2qGeA8SIg_C0/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Ttt9P9WWXgT630lOTYWF1zOFl8DZIdwI/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1kLgi-82SjZk6-2INA7HQwLJnV8XEEgwV/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/11kkrt5v3_eRkUtmzoAi0_8fQw9RzmQzv/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1lM-MR-9stzsjea5UXSh3pLbG6kNBGysd/view?usp=drive_link" }
            ]},
            { title: "Optimization Methods for Economic Analysis", code: "DSC 6 • Economics (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1f75c_ovX-tOFjdFGhYoKHvt7THAd7TNc/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1RqWkpXWDLe-bEs3WOqq43G02YIGqwpJl/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        4: [
            { title: "Intermediate Macroeconomics I: Foundations of Aggregate Income Determination", code: "DSC 7 • Economics", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1sIqADYkESdHSlP1yniCGGfG9EBH5mlAa/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/19TbbOyA4EAAVWch1XtGKzkVjBSttF6dc/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Basic Econometrics", code: "DSC 8 • Economics (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1wcvrmd5avoj9wIiXU-eT7vdKnGpAoGro/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        5: [
            { title: "Introductory Development Economics", code: "DSC 10 • Economics", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1CA6021358ynBjIkoNSwhILlB6Jle0DX4/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1aBgmZzKSkpjGs_yWSfEYaRUl9zwLsL55/view?usp=drive_link" }
            ]},
            { title: "Intermediate Microeconomics II: Market, Government and Welfare", code: "DSC 9 • Economics (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/121PP8_tP4EVLwLSKvrr6bjKpovItrcbU/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        6: [
            { title: "Indian Growth and Development", code: "DSC 12 • Economics", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Intermediate Macroeconomics II: Policy Issues", code: "DSC 11 • Economics (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ]
    },
    "English": {
        1: [
            { title: "Introduction to Literary Studies", code: "DSC 1 • English", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/10awrpa67iMWEw8KzNTG6qr7AzYycjGWi/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/100Kg7rFNs5ad-1-Jp8Khpp82tuMeOSvV/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1F2eJxMPV_czwiMVRfNbZFItXek3ZHIWT/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1WF7LDOermpXGQ5XMM1C8GBvB6X279yDo/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1Ao0RgMur7kSd-nIZVI5FD2frbVviSCWP/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1NeEgFDtZHLbilbPFt5pI05q6bWPsa0zp/view?usp=drive_link" }
            ]},
            { title: "Indian Classical Literature", code: "DSC 2 • English (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Mtaw0YvTabNpWiySy8Oj3SY-HydrklJn/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1M-dZxFLIbgMZXauGS737pEUWQB-AUdzh/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1b8Q7i1Wpk2LDC3GLs4ko-XtKWF4Ynq4a/view?usp=drive_link" }
            ]}
        ],
        2: [
            { title: "16th & 17th Century English Drama", code: "DSC 3 • English", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1ZQYEXhoQVSNaGJx80yv8motpBQCqblIT/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1Q8L8msC7Cw71JN-0xaFGvXR6StZ9fOtR/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "18th Century Literature", code: "DSC 4 • English (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        3: [
            { title: "Romantic Literature", code: "DSC 5 • English", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1s8o6VAMIDzROg-kFaoowMzHAbWd5W8oG/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1tBKcfAHFLb5BMhxvpY9Ky4SRKGxhxtAa/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1VU7AMre0vzXj3VsxMBIJYV_RpSMHqWel/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1hVDc7ugWuzFuvl8LgYVqTyrPsgdZ1GTC/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1kt59oLDBWW9MGRFRH1U50fCNH8OiRCyo/view?usp=drive_link" }
            ]},
            { title: "Victorian Literature", code: "DSC 6 • English (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1-pNHXpnkNf8bbcHd58vi_hDTcT6KNR3v/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1wfUs-vnzWY6pzS1L9A3bMv5Zn-0uyeI4/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1rHdPoU-hbDBFhBFpyg2Myg_faa0f0CiK/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1ZpL4_hiEMhBUWUgplGy7r1oznbysAxLz/view?usp=drive_link" }
            ]}
        ],
        4: [
            { title: "Indian Writing in English", code: "DSC 7 • English", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Indian Writing in English Translation", code: "DSC 8 • English (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        5: [
            { title: "Twentieth Century Novel", code: "DSC 9 • English", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Twentieth Century Poetry and Drama", code: "DSC 10 • English (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        6: [
            { title: "Women's Writing", code: "DSC 11 • English", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Literature and Disability", code: "DSC 12 • English (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] }
        ]
    },
    "Hindi": {
        1: [
            { title: "हिंदी भाषा और साहित्य का इतिहास", code: "DSC 1 • Hindi", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1uYP89xjnN-UKr-vbJJP_vbJRj61RGuZp/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1tCPGMV5kO7ghDf6AvYiZ8Qgnp1sUmOca/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1JOA0qighZ6jfr64-9ZyW7TrSBlit94tQ/view?usp=drive_link" },
                { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1N5ycOMyrxkp6rnobPvba2rBzJxJPg2_z/view?usp=drive_link" },
                { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1HjS5xE8VosyxcWf6Ba3sQV8kgh3w-qUp/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1v6ZGabx7is9VhqUOoKe8I0hjHQMZGNBC/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1fQpu36gIYeybZi1VMkkTSvmByAyzzOmv/view?usp=drive_link" }
            ]},
            { title: "हिंदी सिनेमा और उसका अध्ययन", code: "DSC 2 • Hindi (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        2: [
            { title: "हिंदी कविता (मध्य काल और आधुनिक काल)", code: "DSC 3 • Hindi", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1T3tJctOoix8JuRcilH4BOf43-EmYgLcG/view?usp=drive_link" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "हिंदी का मौखिक साहित्य और उसकी परंपरा", code: "DSC 4 • Hindi (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        3: [
            { title: "हिंदी कथा साहित्य", code: "DSC 5 • Hindi", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1G3SG1izt585FsRaXYBDtRF0MF-lJ6GJC/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1NLWelevz4NEK6CgpZwlEUnlja9OWNR9X/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1mHUD6YlYbSeTJoQ7FSrrbYS4q0po1wmU/view?usp=drive_link" },
                { session: "Nov / Dec 2021 (New Course)", link: "https://drive.google.com/file/d/1mpy7qsGaljBbfgX3lnvgvhdsbhKTag8m/view?usp=drive_link" },
                { session: "Nov / Dec 2021 (New Course)", link: "https://drive.google.com/file/d/1yevhF1E-uF9Iaq7o2xVRW5T8BEaDb02E/view?usp=drive_link" },
                { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1XqA8C4tOzx3_-4Xqd2mpGazkGqFtPLHL/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/184--An8peCBI9xCxIo-vmz1rVWPpg3WI/view?usp=drive_link" }
            ]},
            { title: "जनपदीय साहित्य (लोकनाट्य विशेष)", code: "DSC 6 • Hindi (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        4: [
            { title: "अन्य गद्य विधाएँ", code: "DSC 7 • Hindi", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/15m_5ZxF6HRdWOFE3_BVs-h_vgWguXr3f/view?usp=drive_link" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "किसी एक साहित्यकार का अध्ययन : भारतेन्दु हरिश्चन्द्र", code: "DSC 8 • Hindi (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        5: [
            { title: "हिंदी भाषा का व्यावहारिक व्याकरण", code: "DSC 9 • Hindi", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1_pWxI5YYnU_1pd0rUmUQrwLBHyut4qsG/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1dF7bGqgbU7lBOOPvSPapFuI1Vm-tj5-5/view?usp=drive_link" },
                { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1lbSgtUOG_hidYcGd5iMJngpe3xoQpbNf/view?usp=drive_link" },
                { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1KwYOOdYysm6qMWxNorQyNInhnrC3DP3h/view?usp=drive_link" },
                { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1kna3IF4N4T4uSkFkgR0NGKTtlKp0fNGW/view?usp=drive_link" }
            ]},
            { title: "राजभाषा और राष्ट्रभाषा के रूप में हिंदी", code: "DSC 10 • Hindi (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        6: [
            { title: "साहित्य चिंतन", code: "DSC 11 • Hindi", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "विमर्श की सामाजिकता और हिंदी साहित्य", code: "DSC 12 • Hindi (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] }
        ]
    },
    "History": {
        1: [
            { title: "History of India from Earliest Times up to c. 300 CE", code: "DSC 1 • History", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1_xblHjAex78CWU7WnVsh9yJc51Yg0ekR/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1YhHJPqgmq33xcSdJLkFcj1c329Sr8taF/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1EKq1jjwKT_UCqtcX9YaQUvAofcZaglMJ/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1dPkX09gbQmOdq4IPqKWB1KC7qZUuwQBh/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1ZBMKnUJ1KYjD5z5m2jIRtGlGsynfFumf/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/12zMNWlYvBhYZm48cQqnZxiGIxbJucbE1/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1FEzdj-rAL0LfhE0o_zNgCTtZSEBS-oQT/view?usp=drive_link" },
                { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/11-o4T-Yer4ZWdQQ9ZgyoE8JYatR8gjZv/view?usp=drive_link" },
                { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1TiWQkryOeqkOPCeRS8GD-NMllh5FitEF/view?usp=drive_link" }
            ]},
            { title: "Ancient Societies", code: "DSC 2 • History (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2026 (Regular)", link: "https://drive.google.com/file/d/1xF5hwvBv3pqh2Q9DB0QVnG-WEGOZynoX/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1PN-Lv1Vjiuzb8SBhgs19nobU8rTebgbv/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1_216igkcp2-_U10s2K1V3F5IPXd5SBMu/view?usp=drive_link" }
            ]}
        ],
        2: [
            { title: "History of India: 300 CE to 1200 CE", code: "DSC 3 • History", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1BlNt6UvfZpwr7aEH22N6wcluggwfD6NH/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1Gkktixq07Q9vZkHhzaJeJzTNhTlFmivL/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Medieval Societies: Global Perspectives", code: "DSC 4 • History (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1AMUwz7ONjCL2BUmmsdYOKyoaYCyrlPCM/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        3: [
            { title: "History of India, 1200 – 1550", code: "DSC 5 • History", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1n4SVCgD-c5UPhvK8tfPRbAXQCeY4xG7R/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1P-lMzMkTP5o91rex-84FbhqNGjSUMdc7/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1UjxIU4uJxcPQrg1zNiDUsbkljtHI2LJ7/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/13oa-PQK1qKu3XIkgLyAAp-AfTx32i0WB/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1s7kdw_n9w-xp8xx7vq6m6UpEIp7gQcgk/view?usp=drive_link" },
                { session: "Nov / Dec 2022 (New Course)", link: "https://drive.google.com/file/d/1m7SCZ6hlJA7dUckZbCl1xd1KdBv3rn3Y/view?usp=drive_link" },
                { session: "Nov / Dec 2021 (New course)", link: "https://drive.google.com/file/d/1E1f6Zxx5Ygh3SNkz2wQDHfaVLnxC-KRB/view?usp=drive_link" }
            ]},
            { title: "Cultural Transformations in Early Modern Europe – I", code: "DSC 6 • History (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/13XGJ2Y4whheQWB31QXQoucB52In64Rn4/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        4: [
            { title: "History of India c. 1550 – 1700", code: "DSC 7 • History", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1auYImr-ioTE5lQRrUMLk3VxaHJtfFsl3/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1Bv6zOkY4FOayoGj5W1PGdPLema0G6dig/view?usp=drive_link" },
                { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Cultural Transformations in Early Modern Europe - II", code: "DSC 8 • History (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1QnlwrWnTBKOeTSGSqzkWnlj5SB3d-gOW/view?usp=drive_link" },
                { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        5: [
            { title: "History of India 1700 – 1857", code: "DSC 9 • History", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1b1hiu8DgHuzL1T0e8QJkYAS_BtpW1CeT/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1BlVzxuuu_LONq_HVXQMiGD1BIsIhxPzD/view?usp=drive_link" }
            ]},
            { title: "History of Europe: 1789 – 1870", code: "DSC 10 • History (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1mseRBb-OakBs0c4Y6fAHfjOLGH4rGPu8/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        6: [
            { title: "History of India 1858 – 1947", code: "DSC 11 • History", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "History of Europe: 1870 – 1945", code: "DSC 12 • History (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] }
        ]
    },
    "Mathematics": {
        1: [{ title: "Topics in Calculus", code: "DSC 1 • Mathematics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [
            { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1uNEBDAHFSDvuiCm1ctjYH4_EaNeWqK0r/view?usp=drive_link" },
            { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/13UYOYWxbJRfZ2EchVprTAJyMgdkNUC6X/view?usp=drive_link" },
            { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1Fh3ugI825Jy3G09yfQ1t5aZ7Vh_8VZur/view?usp=drive_link" }
        ]}],
        2: [{ title: "Elementary Linear Algebra", code: "DSC 2 • Mathematics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [
            { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1bI4vfo9LHJoJXRurB3Q_7OsECXBExE5R/view?usp=drive_link" },
            { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1ZtRqS-hhbuxwcD4tJibrY3hF8fGPvHzp/view?usp=drive_link" },
            { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
        ]}],
        3: [{ title: "Differential Equations", code: "DSC 3 • Mathematics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [
            { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1wZ3SNQ05SZeKO6-vE53pUXATizX0sXT4/view?usp=drive_link" },
            { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" },
            { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }
        ]}],
        4: [{ title: "Abstract Algebra", code: "DSC 4 • Mathematics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [
            { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1zGJS5gIWAqT6z7-IWcdONth_7xaIbJ_o/view?usp=drive_link" },
            { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1dGswyzGVA8NaBdcF15feKBD7RsQD9nwW/view?usp=drive_link" },
            { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
        ]}],
        5: [{ title: "Elements of Real Analysis", code: "DSC 5 • Mathematics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] }],
        6: [{ title: "Probability and Statistics", code: "DSC 6 • Mathematics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] }]
    },
    "Political Science": {
        1: [
            { title: "Introduction to Political Theory", code: "DSC 1 • Political Science", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Nlj0zwKFJnCOozmLluiDhch3uNMRHfSF/view?usp=drive_link" },
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/15ek2bm6PAsXfwsrRkBNDsj8_g5sW_qo2/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/18Zew8QNq2_ud599Cos1Cl6hhs6Dbwe3T/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1yQ9zOdjwEW2QozndKYFVQUbULI2XvDWk/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1mdyzUNxW36WA1VYwFnA8zCV9okWBYOL7/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/12MwH8PzjIK1bs1Toh9GR0WRehImbmE-I/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1tetBcxj0GGSpnT8qdHofT-dwuIaPx7u4/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1RYJMpnUfnGEoUaQQ4P2PNOV29PJ0OK_p/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1BQZbDNKn6wEuIX0_-7nganlO-GKpJ9XL/view?usp=drive_link" }
            ]},
            { title: "Public Administration in India", code: "DSC 2 • Political Science (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1fE9cEqFX5Npte242_RTYGepKIRcur6ap/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1IcKVcWSkyjpZkPnM8RMhaSoOFKX4VEch/view?usp=drive_link" },
                { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/11-0lpcagYhdCs-DxYGwh0_P92qQqlGGA/view?usp=drive_link" },
                { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/14JAEGWPOiDj1_iQuvsuAwQHTzojZuCd-/view?usp=drive_link" }
            ]}
        ],
        2: [{ title: "Indian Government and Politics", code: "DSC 2 • Political Science (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [
            { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1h0FhIhtfI7Dw11vlhP74jzjc3ZIX8Cmq/view?usp=drive_link" },
            { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" },
            { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }
        ]}],
        3: [{ title: "Ancient and Medieval Indian Political Thought", code: "DSC 3 • Political Science (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [
            { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1ndcwWrpHCRrN41cGTfnlStfps8iaxNTO/view?usp=drive_link" },
            { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/17p7Op3y77PkZ7O4BFjxtoYNcdNlUtsPk/view?usp=drive_link" },
            { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1R9GqgScegVNyW9UGOkHj-mk3GGrZUtLg/view?usp=drive_link" },
            { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1okOhgGhOxbXUMkef4QVkELdelFt7uH_5/view?usp=drive_link" },
            { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/17hFph_tHVS_uUbmOkpBt--fIaOwKRdIZ/view?usp=drive_link" },
            { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1h7wPZaJhFaXwajNALPKrMPj7xq0V9W3n/view?usp=drive_link" }
        ]}],
        4: [{ title: "Comparative Government and Politics", code: "DSC 4 • Political Science (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [
            { session: "Date Unknown", link: "https://drive.google.com/file/d/1f-Ce3ZZt99QLmmVjfGDNqUwNXg_nyNbZ/view?usp=drive_link" },
            { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
            { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" }
        ]}],
        5: [{ title: "Introduction to International Relations", code: "DSC 5 • Political Science (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [
            { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/10ilEcMSNHPEcYWJlCq2XDoMtPa-DD7ss/view?usp=drive_link" },
            { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1w1YW6hOe9XcWy6ib8uUuJDNbevP6GCUy/view?usp=drive_link" }
        ]}],
        6: [{ title: "Perspectives on Public Administration", code: "DSC 6 • Political Science (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] }]
    },
    "Sanskrit": {
        1: [
            { title: "Sanskrit Grammar", code: "DSC 1 • Sanskrit", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Gf0-zFxkHn5zhc8xOulpQ59lIqJlv_4y/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1toqF3ANV-K3iRmnaXMc0J7js6g0Bd6hi/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Sanskrit Poetry", code: "DSC 2 • Sanskrit (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1i6bRIL3V_0Gh8SzJaIrIkpYc8uCr1zi0/view?usp=drive_link" }
            ]}
        ],
        2: [
            { title: "Sanskrit Prose", code: "DSC 3 • Sanskrit", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/18ZJZDrDFBbEe591JEPMYlDlYmM5-NNEw/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1rTVgcSA8fe3xZk4ZRxvmiUbTaPt8dy-2/view?usp=drive_link" },
                { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1wS7w73uUws9dJoryETJa6KBYwa5tbyUF/view?usp=drive_link" }
            ]},
            { title: "Sanskrit Drama", code: "DSC 4 • Sanskrit (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        3: [
            { title: "Sanskrit Theatre", code: "DSC 5 • Sanskrit", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1OgTHteLM_vpsqiTJ8f5t3EEvzhTJsnuI/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1EeLQE5eQUdtD_XeQPcgTVOMBYD5lpww0/view?usp=drive_link" },
                { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1JMP9P-UqnKxllS1U5PLDoy3PzllmlB-A/view?usp=drive_link" }
            ]},
            { title: "Gita and Upanishad", code: "DSC 6 • Sanskrit (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        4: [
            { title: "Dharmashastra Studies", code: "DSC 7 • Sanskrit", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1wZMwizp2UdBv3GnXDtwWLTKgrJGM7WCj/view?usp=drive_link" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Readings from Vedas", code: "DSC 8 • Sanskrit (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        5: [
            { title: "Indian Epigraphy & Paleography", code: "DSC 9 • Sanskrit", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/13Lw7KW1Xot-RyckjkMalepOGTdUj_r1g/view?usp=drive_link" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Basic Elements of Indian Philosophy", code: "DSC 10 • Sanskrit (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        6: [
            { title: "Sanskrit Literature: Katha Kavya", code: "DSC 11 • Sanskrit", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Indian Aesthetics", code: "DSC 12 • Sanskrit (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] }
        ]
    },
    "Sociology": {
        1: [{ title: "An Invitation to Sociology", code: "DSC 1 • Sociology (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [
            { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/18tkXbFQ2BjxulLQDxLboYweV-Y6C6YVx/view?usp=drive_link" },
            { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1PbLlEPj6GZz8AlXqhej5fEumsibEVOhy/view?usp=drive_link" },
            { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1V3nmRtgLB6qTQRaHupO36aQbztz2rX0T/view?usp=drive_link" }
        ]}],
        2: [{ title: "Sociology of India", code: "DSC 2 • Sociology (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1T3tJctOoix8JuRcilH4BOf43-EmYgLcG/view?usp=drive_link" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }],
        3: [{ title: "Classical Sociological Thinkers", code: "DSC 3 • Sociology (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [
            { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1XkiPNntIs8yoHRYQPGqLrxtpz4E9tIos/view?usp=drive_link" },
            { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1vKzmi0zIikrVthapQBI3D9UOlrUxRIsr/view?usp=drive_link" },
            { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1vKzmi0zIikrVthapQBI3D9UOlrUxRIsr/view?usp=drive_link" },
            { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1hJhQ9N3njXVJ-KZUVODe3eXqw9KByHfA/view?usp=drive_link" },
            { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1YgkTaSmEyIw9Iqt3VpGcDLzmCWxuO2Yk/view?usp=drive_link" }
        ]}],
        4: [{ title: "Post-Classical Sociological Thinkers", code: "DSC 4 • Sociology (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1_ENdxLpyHziLGWrktZbytNpL9iSd0FAR/view?usp=drive_link" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }],
        5: [{ title: "Sociological Research - I", code: "DSC 5 • Sociology (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] }],
        6: [{ title: "Sociological Research - II", code: "DSC 6 • Sociology (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] }]
    },
    "Statistics": {
        1: [{ title: "Descriptive Statistics and Probability Theory", code: "DSC 1 • Statistics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] }],
        2: [{ title: "Statistical Methods", code: "DSC 2 • Statistics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }],
        3: [{ title: "Elements of Sampling Distributions", code: "DSC 3 • Statistics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] }],
        4: [{ title: "Elements of Statistical Inference", code: "DSC 4 • Statistics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }],
        5: [{ title: "Introduction to Design of Experiments", code: "DSC 5 • Statistics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] }],
        6: [{ title: "Survey Sampling", code: "DSC 6 • Statistics (Minor)", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] }]
    },
    "Tamil": {
        1: [
            { title: "An Introduction of Tamil Language", code: "DSC 1 • Tamil", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "History of Tamil Language", code: "DSC 2 • Tamil (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        2: [
            { title: "An Introduction of Tamil Literature", code: "DSC 3 • Tamil", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "History of Tamil Literature (Ancient)", code: "DSC 4 • Tamil (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        3: [
            { title: "Study of Tamil Novels", code: "DSC 5 • Tamil", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "History of Tamil Literature (Medieval - Later Epic, Puranas and Prabbandas)", code: "DSC 6 • Tamil (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        4: [
            { title: "Study of Tamil Short Stories", code: "DSC 7 • Tamil", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Cultural Behaviour of Tamils", code: "DSC 8 • Tamil (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        5: [
            { title: "Study of Selected Texts: Modern Tamil Poetry", code: "DSC 9 • Tamil", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Study of Selected Texts: Classical Tamil Poetry", code: "DSC 10 • Tamil (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        6: [
            { title: "Study of Selected Plays - Tamil", code: "DSC 11 • Tamil", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Study of Important Author - Tamil", code: "DSC 12 • Tamil (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] }
        ]
    },
    "Telugu": {
        1: [
            { title: "Study of Literary Texts: Telugu Short Stories", code: "DSC 1 • Telugu", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "A Progressive Grammar of the Telugu Language", code: "DSC 2 • Telugu (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        2: [
            { title: "History of Telugu Language", code: "DSC 3 • Telugu", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Telugu Novel", code: "DSC 4 • Telugu (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        3: [
            { title: "History of Telugu Literature (Up to 15th Century)", code: "DSC 5 • Telugu", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Telugu Drama", code: "DSC 6 • Telugu (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        4: [
            { title: "History of Telugu Literature (16th to 18th Century)", code: "DSC 7 • Telugu", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Telugu Travelogues", code: "DSC 8 • Telugu (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        5: [
            { title: "Literary Criticism in Telugu", code: "DSC 9 • Telugu", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Study of Telugu Folklore", code: "DSC 10 • Telugu (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        6: [
            { title: "Social and Cultural History of Telugu People", code: "DSC 11 • Telugu", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] },
            { title: "Telugu Literature and Other Arts", code: "DSC 12 • Telugu (Major)", majorOnly: true, mergedLink: "INSERT THE LINK HERE", papers: [{ session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }] }
        ]
    }
};

/* =========================================================================
   SECTION 7: DEPARTMENT CORE (DSC / DSE) PAPERS
   ========================================================================= */
const DEPARTMENT_PAPERS = {

    // -----------------------------------------------------------------
    // 1. ECONOMICS (B.A. Honours)
    // -----------------------------------------------------------------
    "Economics": {
        1: [
            {
                title: "Introductory Microeconomics",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Dec / Jan 2026 (NEP 2020)", link: "https://drive.google.com/file/d/1t3iwC7Z0jDLipsq-1SfJFRpVBhAsLq02/view?usp=drive_link" },
                    { session: "Dec / Jan 2025 (NEP 2020)", link: "https://drive.google.com/file/d/1mv-vDsypgt_0_QjC5WNS0BB2QtHBPDgh/view?usp=drive_link" },
                    { session: "Dec / Jan 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1JCMIiggtlWFgWeIYU5IRXwqIejfucTfJ/view?usp=drive_link" },
                    { session: "Feb / Mar 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1h7Zv19WQxh23TS2gdDSvihB2k7PKJJpD/view?usp=drive_link" },
                    { session: "March 2021 - OBE (CBCS)", link: "https://drive.google.com/file/d/1NOiRkx-XVisU6d1WAZCLZM7jCy3_NRnb/view?usp=drive_link" },
                    { session: "December 2020 - OBE (CBCS)", link: "https://drive.google.com/file/d/1-9QX7hcNZ26yC9-4fXsRYsEtzcZlPRVm/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (CBCS)", link: "https://drive.google.com/file/d/1hYvvHKyPMy81SRMkUwi_X3_X6L1oQVJm/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (CBCS)", link: "https://drive.google.com/file/d/1AQ0Mten6t_jKYd-ig9iiRG7f60W0TIxQ/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (CBCS)", link: "https://drive.google.com/file/d/16R2oLWcFjYCEeB_Hzm4dfw0klY1pjpB-/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (CBCS)", link: "https://drive.google.com/file/d/1R0PZCr59eaQvLuDJ6-7TSFF_oL2QWcbL/view?usp=drive_link" },
                    { session: "Nov / Dec 2017 (CBCS)", link: "https://drive.google.com/file/d/1DfjEjmrxzlOqePiN3SxLOgFGigeF5Y74/view?usp=drive_link" }
                ]
            },
            {
                title: "Introductory Mathematical Methods for Economics",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Dec / Jan 2025 (NEP 2020)", link: "https://drive.google.com/file/d/1Nw8dgInfDtqqwvVf3ZkMsrxRcxj6XuKh/view?usp=drive_link" },
                    { session: "Dec / Jan 2025 (NEP 2020)", link: "https://drive.google.com/file/d/1zjCiKtRw7-zMxWt9hh9tpJUUExdUTrIJ/view?usp=drive_link" },
                    { session: "Feb / Mar 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1O6eb5JsGTZGcml9xfZ-R-ZwH-mwQk79Y/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (CBCS)", link: "https://drive.google.com/file/d/1PFIBvlr7P2X3rnz49hhFAC8lt4T9nOHG/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (CBCS)", link: "https://drive.google.com/file/d/1qu0z-VDQcZZ9LZ0fqVCnwy1FOUQvFjN4/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (CBCS)", link: "https://drive.google.com/file/d/1aJWODre7vMXgs6nnS7Eco8XYR_5alPpm/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (CBCS)", link: "https://drive.google.com/file/d/1byRfdjk-5CPmYZLxFI8wG6_JIsys_rg_/view?usp=drive_link" }
                ]
            },
            {
                title: "Introductory Statistics for Economics",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (NEP 2020)", link: "https://drive.google.com/file/d/103XlCleDoyCaUSOZ3D34dzgz5W6CR6ZZ/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1zrn-qBAoQGprLn5Pl0w2pt6YeJ-Hh1MQ/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (NEP 2020)", link: "https://drive.google.com/file/d/1RsoaSTRfJJrf1odqCQ4xGB5avPoileDs/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (CBCS)", link: "https://drive.google.com/file/d/1LxOKeKtk5UG4HOhKQjfvRChLVsEQUtuJ/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "Introductory Macroeconomics",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1ZViGiRDIyf9R7SxoDcZm5hWUnalCVMQJ/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1WstiOyC02CgGLpDxOXSnXKRnq8w27dLb/view?usp=drive_link" },
                    { session: "May / June 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1Zj2eigelrNRWXgxf9p35dXOBuDZ3fnXe/view?usp=drive_link" },
                    { session: "Aug 2021 - OBE", link: "https://drive.google.com/file/d/1U0XclMjPzloxZHWlFbxpS9jqaXY0wGQ6/view?usp=drive_link" }
                ]
            },
            {
                title: "Intermediate Statistics for Economics",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1vgDSA1lAwl-zTr5p7irmMyJRJEnEwGtH/view?usp=drive_link" }
                ]
            },
            {
                title: "Intermediate Mathematical Methods for Economics",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1JqFaMI5R9KpwKz-OdqzL00CoRQmj1Cie/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1Es4VvNlEYQVKfQzFzbbvLcjEvRTAFLMI/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1hA4vPQ-LDWSvkqZGobO-jpL_69U9zsaj/view?usp=drive_link" },
                    { session: "May / June 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1JtjZHClx2Y-pqFH92tmdarn36Wb2686P/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Intermediate Microeconomics I : Behavioral Foundations of Market Interactions",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Dec / Jan 2026 (NEP 2020)", link: "https://drive.google.com/file/d/1ovGJ4MBupsNzLpBklG8PHcY6P49Pwvlo/view?usp=drive_link" },
                    { session: "Dec / Jan 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1lGHWBxZ5c-0Sp-pJ2599-lbphUhhkdv5/view?usp=drive_link" },
                    { session: "Dec / Jan 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1XNKdcC8YNJ7MPShRbP3bPAbeBt52qaTo/view?usp=drive_link" },
                    { session: "Dec / Jan 2023 (CBCS)", link: "https://drive.google.com/file/d/1-4ZNqxXimEkpN6T8FIjsHyOfrydO0VCk/view?usp=drive_link" },
                    { session: "Dec / Jan 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1PBIznlh393-G86WSxTM-V0b3N-vYZfke/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 - OBE", link: "https://drive.google.com/file/d/1FvwWYApjW3-pCxSaa-SKvB9uRbahi_Hc/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (CBCS)", link: "https://drive.google.com/file/d/1WYcL1aY5jS9VtPsVleGEqXEiUgYh5shr/view?usp=drive_link" }
                ]
            },
            {
                title: "Intermediate Macroeconomics I : Foundations of Aggregate Income Determination",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Dec / Jan 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1XNKdcC8YNJ7MPShRbP3bPAbeBt52qaTo/view?usp=drive_link" },
                    { session: "Dec / Jan 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1lGHWBxZ5c-0Sp-pJ2599-lbphUhhkdv5/view?usp=drive_link" },
                    { session: "Dec / Jan 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1PBIznlh393-G86WSxTM-V0b3N-vYZfke/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1ovGJ4MBupsNzLpBklG8PHcY6P49Pwvlo/view?usp=drive_link" },
                    { session: "Dec / Jan 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1-4ZNqxXimEkpN6T8FIjsHyOfrydO0VCk/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 - OBE", link: "https://drive.google.com/file/d/1FvwWYApjW3-pCxSaa-SKvB9uRbahi_Hc/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (CBCS)", link: "https://drive.google.com/file/d/1WYcL1aY5jS9VtPsVleGEqXEiUgYh5shr/view?usp=drive_link" }
                ]
            },
            {
                title: "Advance Mathematical Methods for Economics",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Dec / Jan 2025 (NEP 2020)", link: "https://drive.google.com/file/d/1fXm4waOqkwhVGE93uE7E1-TqLR7yjcuu/view?usp=drive_link" },
                    { session: "Dec / Jan 2025 (NEP 2020)", link: "https://drive.google.com/file/d/1AiVqqEmybCrmoMfoVBtG0SSbwRU_W4PK/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (NEP 2020)", link: "https://drive.google.com/file/d/13VfOGasMBpAz4EyJKk6vnGH0EuCAPF7_/view?usp=drive_link" }
                ]
            }
        ],
        4: [
            {
                title: "Intermediate Microeconomics II : Market, Government and Welfare",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2025 (NEP 2020)", link: "https://drive.google.com/file/d/1rLrUTe1HlwjoMNG9_xik2FDYRVWBuUFk/view?usp=drive_link" },
                    { session: "May / June 2021 - OBE", link: "https://drive.google.com/file/d/1VngzN5ZS7USurPyXiX0guLN3EiT8vTcW/view?usp=drive_link" }
                ]
            },
            {
                title: "Intermediate Macroeconomics II : Policy Issues",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1IpCefGt52ZYYmuogdHb2NJp9RfZJWSq0/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1zPnKuJOyM24L1w2E_OVolVIIzxyd2mJE/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/19VkfI7ordBVKrGcj8tnbetyIeea8yt-S/view?usp=drive_link" },
                    { session: "May / June 2022 (CBCS)", link: "https://drive.google.com/file/d/1WOvzCJZeRBSdHOJOapyAJahNQBYqjc26/view?usp=drive_link" },
                    { session: "May / June 2021 - OBE", link: "https://drive.google.com/file/d/1uaYL_WG5TSq_F5sEl8sqSVVfmJV2Eg7s/view?usp=drive_link" }
                ]
            },
            {
                title: "Introductory Econometrics",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (NEP 2020)", link: "https://drive.google.com/file/d/1ikeyzOf1CSweSx1ShEYK_oxZ22pNdtQN/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1Wd7VrtvU4XD4-kVqUxJ-Tc9RvsYgfZZo/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1q4YvPmJXC0gOBBP5cfl0WHZGaaRHqe0G/view?usp=drive_link" },
                    { session: "May / June 2021 - OBE", link: "https://drive.google.com/file/d/1KR0ItiGgwA0OZm_SFr8I4mW7s0zr__Bk/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1gwm-HuFZf7JUUYnqjXGjjKZulmEkS8rs/view?usp=drive_link" },
                    { session: "May / June 2022 (CBCS)", link: "https://drive.google.com/file/d/1KeM-1t5TrBzwyDrhA2DxndtXTM_mv-zf/view?usp=drive_link" }
                ]
            },
            {
                title: "Public Economics",
                code: "DSE • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "March 2021 - OBE", link: "https://drive.google.com/file/d/17haxSwnqxM5T9x_JIkPxoKCdJYnJtJW1/view?usp=drive_link" },
                    { session: "March 2021 - OBE", link: "https://drive.google.com/file/d/1c5DfCZbR9DVf5BySA3q8DRyCpiyBuCNl/view?usp=drive_link" }
                ]
            },
            {
                title: "Money & Financial Markets",
                code: "DSE • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "March 2021 - OBE", link: "https://drive.google.com/file/d/1J6Srt2k0vDEV62oS8PLdQ2zJQnU5btMl/view?usp=drive_link" },
                    { session: "March 2021 - OBE", link: "https://drive.google.com/file/d/1oPduLUZwZE7yOe94F_4u3U5onVirED7b/view?usp=drive_link" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 2. COMMERCE (HONOURS) (B.Com. Honours)
    // -----------------------------------------------------------------
    "Commerce (Honours)": {
        1: [
            {
                title: "Management Principles and Applications",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1_yC1Et8wfcHEZkyCmBWZkcugMSRG98fZ/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1PGne2_QcYEuVZ9JM2rK82rA9jIiXEJxY/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1_uRqc1_VKxPnLvjGpcMySjvxhm6uxApn/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1ioPy0NgdSuLI47bMeE0a9Zjlu9MqeLx-/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1DgBqDiGoN91YwV1ftuOjDnNSKjdApH4h/view?usp=drive_link" }
                ]
            },
            {
                title: "Business Law",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1l2Dz4btx0vqghDZ65PbdgMm-d21MH1uh/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/16y2wDZcR7f366186jB39aXMf8gnEoPyn/view?usp=drive_link" }
                ]
            },
            {
                title: "Financial Accounting",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (NEP 2020)", link: "https://drive.google.com/file/d/1XRpZdAqeMKnMr5bKY3GpOR5iXnwXPIkS/view?usp=drive_link" },
                    { session: "March 2021 - OBE (CBCS)", link: "https://drive.google.com/file/d/10KvWiOnAHw5y3pajIOON4QUguAbt1Iqw/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (CBCS)", link: "https://drive.google.com/file/d/18pRKBYgDJ-39EpHu_Z3unZ9mv-Sj8iLB/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (CBCS)", link: "https://drive.google.com/file/d/1JJPLV7s5OZIBksVWVai4YShT54JDfSxL/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (CBCS)", link: "https://drive.google.com/file/d/1e8yloXgFUdhzOt7u1bsfThvXsSVwmRJq/view?usp=drive_link" },
                    { session: "Nov / Dec 2017 (CBCS)", link: "https://drive.google.com/file/d/1TCq2Cn36uVsfehNb4of0nm1m40UJKvgc/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "Corporate Accounting",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (NEP 2020)", link: "https://drive.google.com/file/d/1IuGshmm1OiV850tthBTa5y53qpp1GZdw/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1_nnO68LKtrLf3HYXWfSLDKOAr_t0_PVv/view?usp=drive_link" }
                ]
            },
            {
                title: "Company Laws",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (NEP 2020)", link: "https://drive.google.com/file/d/1jqlmjh1qULEy8NJlFRj8XVHZ2Lqjr32V/view?usp=drive_link" },
                    { session: "May / June 2025 (NEP 2020)", link: "https://drive.google.com/file/d/1JGqujUrPvTaXYlqXFQTxKCjbzBRahCVo/view?usp=drive_link" }
                ]
            },
            {
                title: "Human Resource Management",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1mvo9FPLDkW7IHB3uV2P0deK2ozq6FjNJ/view?usp=drive_link" },
                    { session: "May / June 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1xMj9bZNXLK5fCTAZmPRpl8uqxPzy36hF/view?usp=drive_link" },
                    { session: "May / June 2022 (CBCS)", link: "https://drive.google.com/file/d/1qU3MnvqWf-G4uagfVTZS92nlroyPc-v-/view?usp=drive_link" },
                    { session: "May / June 2021 - OBE", link: "https://drive.google.com/file/d/1vJnjDa5Y_QZ3PatzW33VplFYfSVm2aQC/view?usp=drive_link" },
                    { session: "May / June 2020 - OBE", link: "https://drive.google.com/file/d/1EqST6dyK3C7Xe8sKGORE0O_icPhEDZUM/view?usp=drive_link" },
                    { session: "May / June 2019 (CBCS)", link: "https://drive.google.com/file/d/1SvW8Q30cljBYeiyJ-FSZmaIQnmrDZV-W/view?usp=drive_link" },
                    { session: "May / June 2018 (CBCS)", link: "https://drive.google.com/file/d/19_pKVkFghjZNZl6QuRNGfNehSmSQ9Z_7/view?usp=drive_link" },
                    { session: "May / June 2017 (CBCS)", link: "https://drive.google.com/file/d/1kO3wqdlXE7iHTvNu7jnsCHCyox48gtiF/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Business Mathematics",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1DV893wRRSlVmzHfVyCu7om6HHJgPuMaA/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1Hgvj_3UjYWYBLVUBuaIUdgUHhoFZrX3V/view?usp=drive_link" }
                ]
            },
            {
                title: "Financial Management",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1atbnfJ_VGRKLENgPTNb9he7Fzjre95oc/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1W67rbGDOK2QCc0tnCOyFt3VdEKkx4zZF/view?usp=drive_link" }
                ]
            },
            {
                title: "Principles of Marketing",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1wfEXP4UBXM9CDADl0ZvfQAQBtaw1FEeZ/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1o6OvXBYYLtBHmSSkP8Oji1VpxiJAoeTS/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1nMsESse7f52FH2leWMk3H3PILVxhfgC4/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1dvzIxJ0S3QPSogALd2AOYWixbcSQXZfj/view?usp=drive_link" }
                ]
            },
            {
                title: "Organizational Behavior",
                code: "DSE • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1lHPW-PKKofRrq5w2P1sqGAp-lFqxxHGN/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }
                ]
            }
        ],
        4: [
            {
                title: "Business Statistics",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (NEP 2020)", link: "https://drive.google.com/file/d/1EqPljfsJ5lY2gMyJIMaNHeZz3nuldNqI/view?usp=drive_link" },
                    { session: "May / June 2025 (NEP 2020)", link: "https://drive.google.com/file/d/1E08568IhlZ7DL6QTJ3on0S0HSBGI-L_A/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1V0mvbw6kihdFIcG59XislXh8iA7wO8GW/view?usp=drive_link" }
                ]
            },
            {
                title: "Cost Accounting",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (NEP 2020)", link: "https://drive.google.com/file/d/1C9p4X8b8-z8HBODSW_qUcNX5XKC-Xlga/view?usp=drive_link" },
                    { session: "May / June 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1g-SrFgJU3Qh9ngoBSi09YIKOXBXTRrep/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/1addQzv-Xpc_XfcoUj-jxG9_MhuKm47Pb/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/10XEgAXminrFvrPyhRHsQO-YYMFV-U34E/view?usp=drive_link" },
                    { session: "May / June 2023 (NEP 2020)", link: "https://drive.google.com/file/d/18xLnIclvg6dv7ZpXc26uOpnfCLfPVZPZ/view?usp=drive_link" }
                ]
            },
            {
                title: "International Business",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (NEP 2020)", link: "https://drive.google.com/file/d/15OuPaLwgWdk9OGeJcrLdQIq_1hsP448e/view?usp=drive_link" },
                    { session: "May / June 2025 (NEP 2020)", link: "https://drive.google.com/file/d/1uMiU_MhXhEMedmSvwNgFVJ72zsS9_bmd/view?usp=drive_link" },
                    { session: "May / June 2024 (NEP 2020)", link: "https://drive.google.com/file/d/11GPzi4392gp4PESRjWgE_oEkB2PZk8ly/view?usp=drive_link" },
                    { session: "May / June 2023 (NEP 2020)", link: "https://drive.google.com/file/d/1Y68hIEddy8XgCdbe7qOMaBI9zJ4FbR3b/view?usp=drive_link" },
                    { session: "May / June 2022 (CBCS)", link: "https://drive.google.com/file/d/13qvOnA4pO14ARJf-DuV2DgmmxSuV4o1e/view?usp=drive_link" }
                ]
            },
            {
                title: "Investment Management",
                code: "DSE • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (NEP 2020)", link: "https://drive.google.com/file/d/1mxVVwUBb_QaSXJxnjla_1SsEcmKfUGmm/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1479Qrf9DLYjMGoyn6ZGh0Dm9lB7YOV7I/view?usp=drive_link" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 3. MATHEMATICS (B.Sc. Honours)
    // -----------------------------------------------------------------
    "Mathematics": {
        1: [
            {
                title: "Algebra",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1nJ0JP6b5j4wvEDzhsqFT_ATXvgSVMbEI/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1YqbFLiJtcFux5N5_Tmb2knvJKSYR_8sW/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/13DSsxzNewpOWNMR4wr9CG7nmDegI2d0H/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1349m-jPuEiBGcXAfDRhS4JaBXXIXenYD/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1wd_LU8kCj9LZpoQBiTjFQbCKPvmvo6Ev/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1O9wSJ2cpW3w-ZjH9xoRgUGOeefal0EQj/view?usp=drive_link" }
                ]
            },
            {
                title: "Elementary Real Analysis",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1mJduZ0UbvaBsjZAF7DaCVTGRVPEU3TUu/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1-8LA1O9sam26Qq93_bdg90P-LMWR7mI0/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1JSKWyWnL9gVD_ynwEI7cqxVjA6zZa_YP/view?usp=drive_link" }
                ]
            },
            {
                title: "Probability & Statistics",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1uNQwqdwRFIwcnlmHmtIPYExHIWH6lce7/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1kpdf8-Ii7t04l3CnRXDgox7xmQkoDTBg/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1ML1y8ETRgv6vOc2uvcdJd-4nAVhQ0LAf/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1M2cAa5Gzn-cPUQyTV46DiQRB-ot9l-tU/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "Linear Algebra",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/18m_tCiYUxHqOWK5JaHyabx1bFgetW0UQ/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1hgq15YExl5QbIDTUCLjbXZC9Qlu-i9cc/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1GubzC65u3aalBP9VwRppycIjgk_lA5VL/view?usp=drive_link" }
                ]
            },
            {
                title: "Calculus",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1GS57hnZpwEBRUcuWPLlgNMtNM1VjIwRS/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1XxQUVuw-cIB0uDHr9I6RccBREl7OI4nG/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1KV6Je7xQNBj6bqJ8nZH6xrIQ2ACGnrB9/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1oNLQlBj5nL0UCqxdt0HWhhcX_D95E4Ko/view?usp=drive_link" },
                    { session: "May / June 2018 (Regular)", link: "https://drive.google.com/file/d/16k3e3slfJM-J4Bw_XvZ9c8MlUmom0jen/view?usp=drive_link" }
                ]
            },
            {
                title: "Ordinary Differential Equations",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/12K5WbOz3b8O_tAmpKCOKMsOYrbQYf9z_/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1w0lOmh9oTQTbpjYm0dsdTDccwsre2m7X/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/16J-Y7UkBEI-lep_gMI2PvEOu1YcZNjm2/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Group Theory",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1S_hfg0iED6RaAiG-sbm8YLdYcqjLmOBP/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1B90G0iCZ7nmQLy19EgRiaPuTaOhpQV2t/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1AYfjjyMnZsfSitBFL6pADt7hlzKxd_4n/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1nILCiFQWaJw2hG_jkuv9AVsh2Y9D1uFI/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/14tMdBwu-LWicuA4KW4PbyJCegG4rFFEB/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1AMZI0AaoPzJDJRBC9WaUVcnjsHA5BgaA/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1znfbatuXUOib99cN27tjFSyTIl2wZOBn/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1Opf9_9QeQTsxPFI7pVgaSrYhVH7VzQ1R/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1twjJ17vr_AHAbw6dwUjpaXugpUvDvxrQ/view?usp=drive_link" }
                ]
            },
            {
                title: "Riemann Integration",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1EUwgVmIDFJ1BmxKf0vx_Zve18Aq7s_e2/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1XVr4AhP2oJHxjH0GDN0DJzi2984w8OMy/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1HqDuqpEUITv-vPTli-SUSv9Rsuz86TQT/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1FfzH-2QgPNM1FJTZQRk6MM2ylm4b0zxR/view?usp=drive_link" }
                ]
            },
            {
                title: "Discrete Mathematics",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1OYUO2qKhK8beE5i4jho_r9lGTrQjjMEg/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1cjK8iNdpTV7mbpnjV1-tdXAAjAzGCuqn/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/12QNwU79P9nS3FduNDfV3naM1MPQyfaYn/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1-R2G5_OQAWprjECoHz5Nw5rB5cRar2ka/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/18xB2m1lJ7OMykiOxDovfYUtml8EWcOaY/view?usp=drive_link" }
                ]
            },
            {
                title: "Mathematical Python",
                code: "DSE • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1QIVeJBHiIvecK5ZepFQSP0gc9p_vU5Zi/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1bTmWvmA20W0fNNduP9Av7dEGd3CBaCTx/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/13AYZt4hnZ71_CIct6GLUap4fNcyd4ED9/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1K734UuyLzq3Wu6VPb293Y-brCp6JvxnT/view?usp=drive_link" }
                ]
            },
            {
                title: "Number Theory",
                code: "DSE • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1FyROlyba192f32GE-A3Y9S2UJSJHfU39/view?usp=drive_link" }
                ]
            }
        ],
        4: [
            {
                title: "Sequence and Series",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1gS29HEEoE8Ybxkn2QN_ZeO1TcNwqe8L2/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1HNNttHmmpfh8trcQJfO1R8vlcZCecICU/view?usp=drive_link" }
                ]
            },
            {
                title: "Multivariate Calculus",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1enxcRc7N98QPEFIc9MjehvqCJtA4OLoA/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1BIVs9bTbrmYX12q-Dy3zkFGdSsv4djWt/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1K7pNFdH6MxFstqXw09JdR0fED1gqxm-v/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1Vx4wOcoMYFdBO-YkEUx6dXNaEDZncKAo/view?usp=drive_link" },
                    { session: "May / June 2018 (Regular)", link: "https://drive.google.com/file/d/1BS2BvIwMXcEnwHaadFN3Cpyjynvx1DmC/view?usp=drive_link" }
                ]
            },
            {
                title: "Numerical Analysis",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/14-aTTmKJ7NMzWYXRCIlWb7LL4RyeZJgl/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/191FO_JfkY_UrjGcjWqh_0HFJe4IRhRoy/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1SgtUUqmVm5UQLVqMAz2P2PWg9byKE2XF/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1PwObwSBagFSgaoK5vrBUCYxXFtWtU8sl/view?usp=drive_link" }
                ]
            },
            {
                title: "Mathematical Modelling",
                code: "DSE • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1ahF4ubmEpPTNjQ_K7VPjn-IzPhMY1BlS/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1290ZUiBfwjGiwZT5di9uhtNosp0QqYGA/view?usp=drive_link" }
                ]
            },
            {
                title: "Mechanics",
                code: "DSE • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                    { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 4. PHYSICS (B.Sc. Honours)
    // -----------------------------------------------------------------
    "Physics": {
        1: [
            {
                title: "Mathematical Physics I",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/16r_ZZvPr-gYZJbHFOgv9XfVIdSoIoPP2/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1ZcL57gSVWQVgUKf9veoaqkVt9X1DH4Ed/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1vQmzhCJAv9MDPu40HiIWFfFuNSC9JJWD/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1DMA1LrcXnESdJWrvgoARlIDZl2M9QaW_/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1Tl5CG-fm68kToqstR0exEu3shrUzsY8-/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1FRxaYtscum7QC_JZibymlgsksiyvbiRT/view?usp=drive_link" }
                ]
            },
            {
                title: "Mechanics",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1qQ6GQLr_CPeAvzMv92jgGGTQ61PvZiaf/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1vsRQ6NxPhmGJydtFx8JXj_d3pOdNGRhn/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1YDdE2eI5qw15ou_R0ayKSE5l_hWvuwld/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1RTcDgFNrI_dCtulNWohekoLN70PBb1ki/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1H8VP1i9umaHJ1sOiIFItT_uuh1bnTmvm/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1TsoZlKAVi0bTC_xt5fyeauaC-uv19cOd/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1xiXDEUHczLcW8cpbBiWgo-fYGE5AXLb6/view?usp=drive_link" }
                ]
            },
            {
                title: "Waves and Oscillations",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1eB3u4Vr8HfGmEr8xRcDch3r1E9KD23e9/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1ESOshzu-fTY4_-GgTqr4xaWXJL9IAGMn/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/15KA_X-UdzpjqcNQ7RglwSlrf7ypzo7Av/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }
                ]
            }
        ],
        2: [
            {
                title: "Mathematical Physics II",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1hsnM3kLhPsEdudnqvBptQfhVY8GGO2bw/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/18l9gaJ-xWfu4Cv3l5FzzSrNGlvy3PXNi/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1VuZNJqyRbv3PqBNAHTXqz1UZs3d598MJ/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/15eaZbfeNijYhb_b-gSHgw0r9jqDEjE9b/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/12P0C1jBkU8BgUt0o2cr3xfPPEpDyGKv3/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1JHECnHSmCfD_r5veBkL6jqe5NSjcKriA/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/10gfTX7iVObenpzPLLzJ73OfPx14DuoxV/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1JC3gWYhk9wKoPSgkr8aLnTAm9MvgFr1X/view?usp=drive_link" }
                ]
            },
            {
                title: "Electricity and Magnetism",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1zJegMDJIBLVSr4azjayLAk-0vupNS9Je/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1opXh89bqxOSFVB1bjiJHBMpeUPl-Z8fz/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/16HyeXG0eaeTRdbk9tdPdrc19WMO6qfSE/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1P8Wyy3Uxin8S60tNO_8BpPvphNMg5p5k/view?usp=drive_link" }
                ]
            },
            {
                title: "Electrical Circuit Analysis",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1lQOZhqMCuKbOwjspxpW1IZZDs5OZMXEJ/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1WuoemZU_JFsQwoYl6tXIueRPsbnf7VSr/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1keGooprzFqxxJ8Uoi84_2lgJLFQwV1Wu/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Mathematical Physics III",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1VzfAttXZ1jXs7ggKvutiAR4AgsjIVnCh/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1ckAWEOkBg1-qprf3ufEfWEG8cKuwEOKm/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1EASU_GgvxtBaRy0IZqxHPK2f3iBsDRJN/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/14m-TPVtQ1gS-kcgpLzrcnE2zSdJpprMk/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1JrufAGxnJSDCV3iJhIRhGmLAuD-1YZw7/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/10kHOkCRb8fJ3oeTVte1XAcJPELlrTZ-Z/view?usp=drive_link" }
                ]
            },
            {
                title: "Digital Electronics",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }]
            },
            {
                title: "Light and Matter",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/14ht1_P-jXgDoNAHHJXHNCbgxtZ497PFB/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1AvRJjiyCawc50sp-uH4OGGWiKmwBvPTK/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1OaBgONFIATiR0ZNo_i-0UEFKXP5emam9/view?usp=drive_link" }
                ]
            }
        ],
        4: [
            {
                title: "Modern Physics",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1-GP3Wh9o8_l0Ki9aC8CRbmchG62iY1dZ/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/12ZWCyYeV-UyQ5dsNcce0k06di34i620v/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/189DgYkFSFPQ9JhDEc_x5xeN0S6KNQc1R/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/14l07kXozd0H2GR4VWSTJlYFhNS9d2IBL/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/10b9Sv6trQeTPEMLYdQvJazYSgKYM5LQL/view?usp=drive_link" }
                ]
            },
            {
                title: "Thermal Physics",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1P_0WunmF8WUieIDFW4eqVjS6F9qDaJE-/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1vD4n3iSbShynP4n4g-MrieQYpR93OeL_/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1F19EHjxkDHhfS7GYEWVoiDK7f9A73YaZ/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1B2dFUtjEdXnpFqEb2i2gibrw6_w3O-fU/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1ZM2I6i6YzObsy3v2k4evec22qOVhVOqv/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/10kHOkCRb8fJ3oeTVte1XAcJPELlrTZ-Z/view?usp=drive_link" }
                ]
            },
            {
                title: "Analog Electronics",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1ie6s9TyNkz156-4C3_Tu2Qbk5QB4S0GY/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1Tk_aNOj_vZ_5dxbfL1s-lO-4BMhMkYQN/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1bag5tL2fq5M2HZ6qk9bBi3nvxaWu8K95/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1oqTumPvOcEMP3VZURgAS5zX296ZN1sLG/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1cMUcMY4-w5JtQpWLlJyNXtNx-vMYYF0m/view?usp=drive_link" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 5. SOCIOLOGY (B.A. Honours)
    // -----------------------------------------------------------------
    "Sociology": {
        1: [
            {
                title: "Introduction to Sociology",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Master Question Bank with High Priority Topics", link: "https://drive.google.com/file/d/1Yvs_yHmyLPd-b1OlzIEdjSqd3WFVetS4/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1GXQWNsulTi39LD5TF4nC9CrNoZMrOkZr/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1ZqTZ-DrDAJKddKZm3yLCSiZlva7tu_O9/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1XL6eQkC3s-mqn9lBuuI6oeTWF3Qryuif/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1s9V2yMPKKz3kbBA3en_J-qhJoZLuobxY/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1VQ-1eZN9a56Nbpo1v-e2pmZcDW0HrHyH/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1T1XWQYk1OJT1eQoZaAa932H-3bzmJE92/view?usp=drive_link" },
                    { session: "Date UNKNOWN", link: "https://drive.google.com/file/d/1-gvkEPaIRoqGEhxgyM0WXVF8MQRbxq8s/view?usp=drive_link" },
                    { session: "Date UNKNOWN", link: "https://drive.google.com/file/d/1-gvkEPaIRoqGEhxgyM0WXVF8MQRbxq8s/view?usp=drive_link" }
                ]
            },
            {
                title: "Sociology of India-I",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1-NzlsgQu8OCjZdVIQ_K3R5GbnkeF1myC/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1W5iGEweAC1mo7NJ2-BcUjF6rciAAIkhE/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1dHtFnh2dU-EyRBX5DRUsjPQO78uX01zY/view?usp=drive_link" }
                ]
            },
            {
                title: "Sociological Research Methods",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1tW-MbSK2qPeg-ARpiuMjBJzuFmyw8Mba/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1AvofkqLuq8RT0FfAfi6JL3DJtBVgJxRY/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1JFIJKKDuR1xZtDKnAnRK8Fb1GlMUp_0k/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (CBCS : Be Cautious)", link: "https://drive.google.com/file/d/1KJj2CpXU5lBowbHzUUPGC1lIQMQftDr0/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "Sociological Perspectives",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1TH5pCzrDYGifiBZPZ_f3ilYsnGlPY7Lh/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1QVPRiN8LFRrGfnDR9VIvPXGgcIyT7VW7/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1WzqKkc-UYy4b4XPquoE2CPNpOWoqSv5B/view?usp=drive_link" }
                ]
            },
            {
                title: "Social Stratification",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1GhhBRGwScmnj5nMvhpw0mZlLEUAru5a3/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Ywhhv1mVlTWG6SWm1VoV4u_K0uB1XHLB/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1X0xuvOK_TKCKzuklrAapBwEndvCR0Vdz/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1gsygRvW-D5-dUeH_aRfXLJDLqfgwolSw/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1YKc4-T9AG56ZO4BtZ95NY-a2bHGoApJm/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1IwHENBecZjUljy5nraci8V5OEu83j_yu/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1vBm-bzG8bzwPPKVYS6DN5mbr3BQ6nqos/view?usp=drive_link" }
                ]
            },
            {
                title: "Families and Intimacies",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1XTUCkX7AzrbF_pGxBa67Qby3nXFFd1QO/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1w8eyifhRMF21lzkIm8Kg6XQroyN0pXUM/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1p5JrwWiOf0uhcEBDzN_qRgeLox8Tuvho/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Sociology of India-II",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1tZ2yjgEdZOy1sOcE7JXmeQwiovRZmyVM/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1LACfGwOQ0gazVvu_KXnHH_Bq_X3-r7Hw/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1veF6brx91bIRsqiHJLf_ryJxSzmOhUua/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1D_eK4f5ZQ9nry7BDCuADU3r6L5s92_1Z/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1WFSL6X99LtnLkRTyzlQ9DOa2Fshsbj8A/view?usp=drive_link" }
                ]
            },
            {
                title: "Political Sociology",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/112g_GX32jlUNOgt3pcnnmNYUcCisxcOz/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1CZ-NbZEtoVl_VIg8xbEbtMcysyi8ExdB/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1FN1MAOUeq7NXokuBHH_78o2UwkUUJdx4/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/17zBO6ru1ab5S2_b_A0FAcw2zS_aVgXab/view?usp=drive_link" }
                ]
            },
            {
                title: "Sociology of Religion",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/17EtuhzF0dlfWB5fxs_mK-J7A4RXS6hgS/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1WI-5FOVphVqFeuNy6u_cLNwu9UCKjomk/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1fNsabZUk20Hg4yZwOYMGEE9fPNTyuvnV/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1hCTqqKsMRLXRcr385wuGtINBzMvUD2_t/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1WyUJ-cwjLjcB_vzRjhz2SdXfLgt10Mr1/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/17LTr-XzlAta7wixcJ26HFj2HXAlnwHXf/view?usp=drive_link" }
                ]
            }
        ],
        4: [
            {
                title: "Sociological Thinkers -I",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1JLDgG8Iy1OoN6JyQj4G3Gqt3Xxn4pRO5/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1nJpRgGgmYGS3Sxo_K_sdkkbiiH_sepM3/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1bF4NoJUXZQG9dQR8fF7CmdkqHYZb4zBE/view?usp=drive_link" },
                    { session: "May / June 2020 (Regular)", link: "https://drive.google.com/file/d/1AXDKNNTN1Ovw8ffZjnIqpWAfjT1T2Iim/view?usp=drive_link" },
                    { session: "May / June 2018 (Regular)", link: "https://drive.google.com/file/d/1ZmhV-D9V3qqNCgpJUD0ivaLK0OaOLmVQ/view?usp=drive_link" }
                ]
            },
            {
                title: "Economic Sociology",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1817yNHrsSQZe9Mg3jlD--CazcrfGQOco/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1QEhjDXfuA92kUT9czSHMOLeLSY2JV4bp/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1r-WXCVIV1djoXBd9bHNdApS5cGsdNVCv/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1f01rGO-iTMujnuDHftpYx2MJGUi422es/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1VuZbL1NR3nTxu9W4AlSztg97wKC8A90u/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1HKNk10zOvJNkr8vcXfXZBfT8BtK5cxm7/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1U02NwWqLE1tuDvnvAF_7b68jCNMn9WX3/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1aZrV2dCtsgVjXkHBuz9hcLSkduSJTgda/view?usp=drive_link" }
                ]
            },
            {
                title: "Sociology of Gender",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1fVDR95xSeygMj5477EgBTHK59J0kRY-I/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1JKE8rFLWh1FbfseTFe0qc85MBmH2X3O-/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1ToAEhYrfdkwQNYPNbtynKXfSCUjkyjYE/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1hCTqqKsMRLXRcr385wuGtINBzMvUD2_t/view?usp=drive_link" },
                    { session: "May / June 2020 (Regular)", link: "https://drive.google.com/file/d/16WWY_-xZj74V582lyTDonsdnQPBxVGZR/view?usp=drive_link" },
                    { session: "May / June 2018 (Regular)", link: "https://drive.google.com/file/d/1vpSyK9joZcEkIcd4tvY1OEepPoy6mQsL/view?usp=drive_link" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 6. POLITICAL SCIENCE (B.A. Honours)
    // -----------------------------------------------------------------
    "Political Science": {
        1: [
            {
                title: "Understanding Political Theory (UPT)",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/12n53rWaYQmqUtk221GMcT4SjuauUhH6U/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1G_GPlpmPBon27ctp-54feWwUBB6_hQQ9/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1rVhwpk5zWIZbNIsCMuZXrqAQ5j0LsjfL/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1mLMF-P8kc9id-13eqhV0JFrZdMnoXeHB/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1NHGpd5spWPW_dFGmpslL0rfbdIn7Qtg5/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1cKQHPbt5hIKtPCbIVn5NOZfe1-J4rim5/view?usp=drive_link" }
                ]
            },
            {
                title: "Ideas and Institutions in Political Theory (IIIPT)",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2026 (Regular)", link: "https://drive.google.com/file/d/10IMP7YaOCid6ENmL8XK1pWRySBgowFXw/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/19vY9xG2fspQ7uEx7dBnrtvjwJxVaVbdC/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1c-SSPKlNO0PcrjqbnEFU_H-l6mxpGXI_/view?usp=drive_link" }
                ]
            },
            {
                title: "Colonialism and Nationalism in India (CNI)",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/17v0VagYs7qq7wq5CCqcSDYVX-1cdWRWw/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1Vv_owEAe6Jpte56db8GWrd4qa55qzA1e/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1o4p3Gp7oZXsQRYp07thNa_RpYlxIJepW/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1gGijy_FLwl31rQuxLtoabPTBO8lOSkp2/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "Introduction to International Relations (IIR)",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2026 (Regular)", link: "https://drive.google.com/file/d/1CbMMnqd2lEhZcCppfD7n0aVNLOZglkg6/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1L06Z5d44xAFm98zODkgXuC7H3QaaFQVO/view?usp=drive_link" }
                ]
            },
            {
                title: "Perspectives on Public Administration (PPA)",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1Np6JWGXgp-y4Hdr6xYT5-4i-lc78inV6/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1ceAwtZNEikuQuTa7maxq1WzU2LxIGs2M/view?usp=drive_link" },
                    { session: "May / June 2020 (Regular)", link: "https://drive.google.com/file/d/1_a-DKilTdESco_qICS_VU67KCpcwKiap/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1h7Y1mWDZ8wvrJCHE2CwMxGs9YLA61DGX/view?usp=drive_link" }
                ]
            },
            {
                title: "Methods and Approaches in Comparative Political Analysis (MACPA)",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1l0Fokw6oullDVn1VTHPC9fixxOXWjnjH/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1Do7mK-h4492CVUQLleWLW5Ti8pJDdoPn/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1ynLNHHYPpGfa3uC_RN70Li72mKal3cnI/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Political Theory: Concepts & Debates (PTCD)",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2026 (Regular)", link: "https://drive.google.com/file/d/1oTWIodTIoj_fyCf14QYe2XnuYMoIIFNG/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1XmngxLCboq5is3cS38F4W5YhiAEMtrn6/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1NdcnrTQsdfM5dnNU0AGQO26UXJYyJTpn/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1BvopflAayzQsK66fCmV4NEBAkUWOZgUD/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1OdgARZqEPqKkxEBpH1Y2c5pqV2ByaUST/view?usp=drive_link" }
                ]
            },
            {
                title: "Ancient and Medieval Indian Political Thought (AMIPT)",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1zsckjBuqYSzEe8Sd0ccKun5_zHE3K4_b/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1iDTK5FOUPMl1vZbE5z1GxK90cvb24zpO/view?usp=drive_link" }
                ]
            },
            {
                title: "Constitutional Government and Democracy in India (CGDI)",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1vBgti6vYUPF-qfGH9X8QHdCJ_gLznLiv/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1XL4sKge1TIRwyy_LWUeTF_3hz2h02Ig1/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1BuhJc2huq5igghC8pxtkEm0ttjMr67W3/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1QL1_l916AKbeiSmbZTjKVJskvAYC2A6D/view?usp=drive_link" }
                ]
            }
        ],
        4: [
            {
                title: "Concepts in Comparative Political Analysis (CCPA)",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1QFKEpOk-hQ76BjQ5nfNd-EKsAUYhRFMq/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1RaDSXpev_eqrV4lIQD3IhpKOAKndfkAX/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1QHiuDB8_sdueW4uI0T-0PoFQxqXIj0Ir/view?usp=drive_link" }
                ]
            },
            {
                title: "Global Politics (GP)",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1nrOAQjiB8qSG1rIi43Pxq_ate9MdLBVv/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1d6YHGiWCrshZnEEcucRlYs2Wt4iepbXT/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/15DwncEaqnP-m8dr4jvftxwsi4Piz70cb/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1SxYRBFKQkPhUBDn6NMh7gpuPrd0KRsve/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1suu65rFy3uqgPlAgt2fL6rz32TZIE6RW/view?usp=drive_link" },
                    { session: "May / June 2020 (Regular)", link: "https://drive.google.com/file/d/1XPZ2q4tMWqDbyowwB9vXGjWcomYVOilT/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1WFM1qQM9my-NJZB67NgIud4hjWXnhmbb/view?usp=drive_link" }
                ]
            },
            {
                title: "Public Administration in India (PAI)",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1DQ8wwZ6wt9kO5yS3SBEvPCSd1fhPUX5v/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1mmDhHn_g6Ki11RN3W0ChZUWII6MQReJW/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Vl-YrR3_nbvlLEH4pjbXdEiqqVa2DN2o/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1G_GPlpmPBon27ctp-54feWwUBB6_hQQ9/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1rGunacSEocrxvBYEWVBKsc0RKrWh1CHo/view?usp=drive_link" },
                    { session: "May / June 2020 (Regular)", link: "https://drive.google.com/file/d/1VSyd1UPnmSgORW1Y9U93XpiQwbG0PHti/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1-8bUvuJx1Ufq296oghreNz3d06KKQxFz/view?usp=drive_link" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 7. HISTORY (B.A. Honours)
    // -----------------------------------------------------------------
    "History": {
        1: [
            {
                title: "History of India-I (From The Beginning to 4th Century BCE)",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/12l0Vq3kNl2LhDUsXy5DEiqyEeRnDseMx/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/18tVDokd2vIIsAeJ4bG4bnpL-0onXYCyL/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1hUXdzdclnAEmsX6tkiIprRupw6RNdBvl/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1HgcC4lbH0T1fVHz3dM4NHDUKSpbxr6pH/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1_nravZmb9nqsBdzJWSk-5Tmfh-Ujji4A/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1Z5z_3RbMB04p7-fQvNvCM79U4PgJnEBD/view?usp=drive_link" }
                ]
            },
            {
                title: "Social Formations and Cultural Patterns of the Ancient World-I",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/19ix60WeYrRusZSRNXth-8_-qSljjtjpZ/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1r3NR5F6Ww79K9cPWK-e7SD7cS7TClH4m/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1ubJM_FJqPzLYFMlSOto2hR9Hrbxpy3Cp/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1lVIyq5K7J5vInsykeisX66JdJJTvOrBa/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1tItW0PfejO-c2Z8O6Rk8Afxdr3Jxu_PD/view?usp=drive_link" }
                ]
            },
            {
                title: "History of USA : Independence To Civil War",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1uIr38tQ1qWvU5ofsoDsoH7zmiFAFP4SE/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1HpCbgQgXOLHbvORtm5vcdMDatL5sjHtk/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1Ee0Q3keREGCGR0XWxTvd4yqnztEgMlZS/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1I88jzMIhPfkkJb5t3KYWv26OJNBI3Fq3/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "History of India-II (C.300 To 750 CE)",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1rXClYcby-6RkSrFra0EV4WM3PaS2l8DB/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1kQVpPEvxqgvXu9UT1QuGzdPMQA4nOTbe/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1koTY04exxjaIyY6roDAefWc2qenoQANU/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/19MKuYD89lY8YwM5r51naYuAsCZW1d6Rt/view?usp=drive_link" }
                ]
            },
            {
                title: "Social Formations and Cultural Patterns of the Ancient and Medieval World-II",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1nC68XV6-pkLgt-l1HSI-A-KAcxNojJXz/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1G43EBut815fUW2VpBo1yUgTQhHiZ4aBA/view?usp=drive_link" }
                ]
            },
            {
                title: "History of the USA : Reconstruction To New Age Politics",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1kuLW_H_6NZM9oS-Pb8WT9E6kry4N-mgn/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1YjGLsfLxYCbUyaPujbAEasNw41y7eBzB/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1ZjhIWUdRbemUw3cU349HpPhwUYjfCTa2/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1p6wYPoXTzDiVz-ZcCHJ9dglqSe6Nn1MW/view?usp=drive_link" },
                    { session: "May / June 2020 (Regular)", link: "https://drive.google.com/file/d/1JI-MTIqAz_oy2kC5BzUKX0BT45uzX6Ae/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "History of India-III (750 CE to 1206 CE)",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1Gh9O6D3_3hZGXdD7lB33evKyIh6qPmXr/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1FNpHUFMVz7ThvmSC6mkkUucseBABGSTC/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1BXIv47dYvdDEYY3Q5yIyznQSWkDgZlVV/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1QUSq7ptWlCw_cOOkfLA1WK3ukXkUMxhv/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1RVKPB1_kB90GnitNCInFwYuvNNYLVDrd/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1QZ_cTSrEg97_RuH7bqCDNyTJP0fsHNcp/view?usp=drive_link" }
                ]
            },
            {
                title: "Rise of the Modern West-I",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1XTp12kwhckKgocnfR3lJ2ne_jfADRHGk/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1i4MUm_ifM1CBQUth87kq-CZJsmZDLf9O/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1I5fNrAnumO0tvfmB4qEFsOVt8GEyrxMM/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1tUfpVcv65QKw26Xv7VxGQHUyghfUm-_u/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1DWARN-F26-T9o5TYhNEw40eCCKXA-VBC/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" },
                    { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
                ]
            },
            {
                title: "History of Modern China (1840-1950s)",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1nDPeYVUQ9GCoISkqC5R-rGP2ZXAgvaxF/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1iafQx2hd8LOvAKkvjxkYaahGbyt0GQld/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/11Jm3w9bqWQteB2ph_9bXOg33XWpt56RL/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1VKWCYbQ5uDTR6O2NgvTkqB4JnL1BrrOH/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" },
                    { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" },
                    { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
                ]
            }
        ],
        4: [
            {
                title: "History of India-IV (C. 1200 To 1500 CE)",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1mNxjP3OCz1QUp489REnER7NO_Ybn0I8Z/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1jYTrJfyLUJXhB8HH41W5e0q5Unpv6EGN/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/19TvVEo2b90XY3cY4-9T8VKGUqlazXFjr/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/11FSyZsNI46ebgOD0r8h5yPFkat3elGh3/view?usp=drive_link" },
                    { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" },
                    { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" },
                    { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
                ]
            },
            {
                title: "Rise of The Modern West -II",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1jSC6wTvZCe_sx73WnGM2tgyn6_PXpUH4/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1v7M_kXNKpTxRdBN8XxUHP-ebp9NNpBu6/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1OCkt__mtx2vScGnDwk6XCAMc55SLLlbT/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1H_fMyrtKzJLVbT5eOvbq-QCOVWjPj-PD/view?usp=drive_link" },
                    { session: "May / June 2020 (Regular)", link: "https://drive.google.com/file/d/1B-k0QciKLbUKJQ45Ws1SBIebEa_a6W2R/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1MxO_oxp4Knko65eWBitovVlcgzUfPr1L/view?usp=drive_link" },
                    { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
                ]
            },
            {
                title: "History of Modern Japan (c. 1868 To 1950 CE)",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Bqf1qOOfMTvUrYynMMFpeBH_vkDZsrpN/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1f2s2-erJ_-Nt9iHsopFFipns8dyLAj9Z/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1F9QGvW0sGNHbLhRwe_dzpbEgsyWGPfGL/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1c39xU2zpNwwTlVBNRUx_sYZOmil4pQdZ/view?usp=drive_link" },
                    { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" },
                    { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" },
                    { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 8. ENGLISH (B.A. Honours)
    // -----------------------------------------------------------------
    "English": {
        1: [
            {
                title: "Introduction to Literary Studies",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1S2SiWsj14KTSDZxgscvVWDeO7765RIF6/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/10U68E8lHmFQr_SnCm8g7FSyHFPnK2HSi/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1rQeeGhtV9e2WC3lPz7O6GxB2z2q1w2Qs/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1boifOyzMozWo8XLtQtg7L8odbMSE4FxS/view?usp=drive_link" }
                ]
            },
            {
                title: "European Classical Literature",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1WvfzDERk7MRrP702ts7wrvvvMl0AePkE/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1OV84T2W61joA-_8ExF1H5x7Yx19ovBV-/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1GF1Sy6ez7Rf8_bKq4q8omA0FkeoO80XV/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1qN162NqFKHcrqk60jyRppW1eLuX1DW0Y/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1gqSaLZl5D-_GY7W_-9ukEKz3JUyKuUQW/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1lyRnajDlg_JX4pEQAq8Df3ZPDRLLsrg3/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1Nve8YgNHq3eBHby5Z7RCFtuBzsVmu-QR/view?usp=drive_link" }
                ]
            },
            {
                title: "Indian Classical Literature",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1ZpB1qk0TlneuUCd7g7eVpuJJQej4rp1a/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1UZh9Wk9yrIwYGcmfvs1XEYi-SwdQg1Sw/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/18ozbnZEVDXfMvmymFa-6EuDzdiFidTiz/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1jUsy5LScX7zMGyk7xegeRacU243-q5Fw/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1bq7Nrtrw_KeVR4agtZGcMatescvbib74/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/19dvDoX7ApTJYVJT3_1O727EnfD8NWq90/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1UvGVpULbndzfPQQ5iSjfat10ZzZFqCyV/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1c59VgtUxzzwZJTasx4auGNQWkKZqE5ed/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1j8cPdRwKIXhhnIAKbexi5pu88Ola8pVs/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "14th to 17th Century",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1RoCT_TbnLVndUn-P54GY6oL08FbCffcd/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1wQlpDxcwXu34gM6cPXq3qzOqQopmX4_S/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1abX361eMGZ2fV7smt3wW3a14PhWaeiiT/view?usp=drive_link" }
                ]
            },
            {
                title: "16th and 17th Century Drama",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/17hLwVCMy0tDZ8hAiZ3l83IVhv5NNSDX4/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1nPepRaWqFdnjXjhWM-Myfns18-X5-0hP/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1oWqJCURikVSgpqzJbcCei2RLWdg4I1b_/view?usp=drive_link" }
                ]
            },
            {
                title: "18th Century Literature",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1zTbi1MhI_gv0BPgHLsIJjVXJcM7JXXhC/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1FsUumxKMm6Bsis4bJhj9O_mbyyD1Cme-/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/15F4lxEXMx4emLy5xSwSPK_CsmVXUzeAd/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Romantic Literature",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/10fjXb2Y0y_rF4sCjNdiMbWlnLTofnZjr/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1b-Wc0zJouwZjc98M2TgtX6sLr3qNBUPY/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1ZcvJB4ZaJBMkMSzQioYTJ9wYS5YJHBjr/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1SGk9pts_1kcr7iVmh2W31o0ehqsUWw_3/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1y57ytllg4rvj_eOyAERfiba01JF78eMm/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1tGLl7qnMFUWrCp4X9P9-izu6XbhfSR_N/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1hLwetOW0PArLOwxb_K-7vaQU-ilXzKw3/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1x16l7ShOZkbJMijBKqYMF_jP2z0DgcbT/view?usp=drive_link" }
                ]
            },
            {
                title: "Victorian Literature",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1zs3uN7IBXw8lXrQvYVJ6uTUn0KmyjkaR/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/18FMAFy8syvO1klx_x1x2vbsP0y93_LoS/view?usp=drive_link" }
                ]
            },
            {
                title: "Literary Criticism",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1emygfU-MMIPJLT9wFhup6-mdRbmgwyiN/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/15QHMUVzTjzf8sDKYVT7IyK67EH8cyQ3U/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1H56iccvtPD3-ZdWJvSBCeWmy0TP725yw/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1uYXudewOJ6a3geD9Q9cycMDC86zHkWgr/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1zN1mZuA4SF4dIa2qn2oSCHniojgut7Vj/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1jIxvA9CoqdS_v_xz6s7zNmJXNgsEDZqp/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/112ANzNsTN8Ufct5NTS-sPVO6NK5QS4gx/view?usp=drive_link" }
                ]
            }
        ],
        4: [
            {
                title: "American Literature",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1clvpEZ1cHeClrrO2cOWVNSF1Loqm4Xy4/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1s07nxMOJs1vGKY-bx8EYw6f5Wo9gf1ij/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1hnJ46_OEgZiPpQM_JbsjIvOEJVk8eFhU/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1M0sbpDNOZK4ogrpApVVmzJzby68dt5co/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1whOiZ6lTxCDqguf3MZyReJY19u_n3kNn/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1DFr-gigQtf4-Nuw0h4NNvbnCn3FlCFka/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1NNrnSDtEv0W3S_IId-VWXxzs2MbeFoDZ/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1eWFbt2rldPQnWNBGSDBvQkpQogf5bIzF/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/11bUucGcYDnEBTE8B9qcDcf182S4iUSKo/view?usp=drive_link" }
                ]
            },
            {
                title: "Indian Writing in English",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1NBYhh_TO7hTHmDH9x4FgAwXqqrsPSkF5/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1BxQ0Q2SXApBiT9dDCdn-U1sCgmudkA1D/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1C6r31dNJNSsmAVJFROabZnDcOOfKlkcl/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1bHbhQsqE_gw8FrHmnsnYWGP922wQix0m/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1vpS7tN13DtiBCYkc_jGhtgqnlvbvuhtO/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1qUtqtSX-Q3IzaKQjoYJRCW66KW0k7ZT0/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Sg6NJyiJuJBtuDJ2Wr-EDUTYI7JfAgsi/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1DF629waynfrDednBmcJvxAdrad9MMqg5/view?usp=drive_link" }
                ]
            },
            {
                title: "Indian Writing in English Translation",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1nEqB5bAt_FbL2iwCgz9R_9m7Vdd9Us1j/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/17I3O2m0HJqzkWd_RtA1ujCLMQS8-DNpt/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1RfQaGRg1kmssAx0WA-dHIZRa43TWu_7p/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1tTRQ8A9xuTYercTbbELtW67DFxlEJaAX/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1pvuYq3kDsbuoKzqZ3eoiLVobcqKIZDY6/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1hju5QEjOE8u00yrkWs9jC6AnkBpkW4rC/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1iZ84-tSgg-PgOYQP-bT2FxcGQ2O8okxi/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1q1H5tRHpIc9KWp_VZhRtowz7I3HoJpg1/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1GhbrHHw130YzMesfVGG5CqYjhVygMbpA/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1GuhVIz-ECayVCf_HDZ0GhOBDgy1isFN2/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/16F-KRzopmBHRBm3CJyb_nL7EPsJWrIJ0/view?usp=drive_link" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 9. HINDI (B.A. Honours)
    // -----------------------------------------------------------------
    "Hindi": {
        1: [
            {
                title: "हिंदी कविता : आदिकाल एवं निर्गुण भक्तिकाव्य",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1VuQmK9DUfkFTyHbwmxizZxIaPUZWIGT8/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/14E460NJDTdKH59Gda0haakEtUtBupE4I/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1phoCyOqyIhyBkmyKo64BPv47kqUZa-90/view?usp=drive_link" }
                ]
            },
            {
                title: "हिंदी साहित्य का इतिहास (आदिकाल एवं मध्यकाल)",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/15aXS8Roko9j7eO3tlQwEb-AmYOKWWwJi/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1otfH6eydmUhAwWzvzAeOueUfTRj4g0RX/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/10q8ZrIJuvYO_MRiA2MbMCYwTqGcNhhBG/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1LsWuODfJ934bbsRhAP3SrDiPsIbNVTsW/view?usp=drive_link" }
                ]
            },
            {
                title: "हिंदी कहानी",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1I5Td1J3XCxQlNK8IvwZOlIwefTRwj8_C/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/12sml167GZNy0RTA7K8p--oC7lbjPOgYs/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1O8Jqob1ux5zfI_5KzgHzgkv9CkRBDuxh/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1qlfMjJMuo5Ej1DQVGGBstg9M0E3wopYH/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "हिंदी कविता : सगुण भक्तिकाव्य एवं रीतिकालीन काव्य",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1lP-jbz_MfwU8UGyipCMUM-SkosvnbfbU/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1D9li6fq5io5oY-yXi442P-OpGDLsBWF7/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1DVVjqs_-hOL-RvBPKAP9Ph3olR3VLRsS/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1VeesiQj8S1tVTaCJMwwIRkPJm6L9zaHX/view?usp=drive_link" }
                ]
            },
            {
                title: "हिंदी साहित्य का इतिहास (आधुनिक काल)",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1-4XTU4xQjIQGDFw1rRXSbmbpZKUsaBYI/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/16-AAPmXZftWaQV_wFalS-QlHVvApVFPO/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1EPigEvgqHRi33IIlXpCUfS65uRmiygaG/view?usp=drive_link" },
                    { session: "August 2020 (Regular)", link: "https://drive.google.com/file/d/1JIaTOBY-EB7Oo1EuCHz-_BnqpSAfmgtY/view?usp=drive_link" }
                ]
            },
            {
                title: "हिंदी निबंध एवं अन्य गद्य विधाएँ",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1oiZ5mFmrwJLXVzrkq3I5qFWQIA6xvOac/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1yJPTjTyzOQQF1sNRVKetO_twpAnLqpaZ/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1bMVjHx-NhgDrOt1xJfIPlK1auWmyc5Za/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1K-1PKVUCmqNqE8lN2CDMmz9tyl5nie7S/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1geL_niFcPhUzQacu49gv7J_VvV7BsRoe/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1NnnAtBVr9fhipQ2rFLPLD_BV2QA889A-/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1vK4ICcoSpcsF-wzFBzdDCoo7Wm1rPk9a/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1PLnZiVIByiTdqFH7Npg2WdKAWL_KVNLz/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "भारतीय साहित्य",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1qH_m9d9yNgiUVVN1wNtZAPasy-82hPLO/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1NTQ3CUeaWF-xyQzsBREnNGzyb-2lvpQ6/view?usp=drive_link" }
                ]
            },
            {
                title: "हिंदी नाटक एवं एकांकी",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1z0sWH0aklPs--GtCmcmywiuclnig7JvB/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1IcUGj50FJVF1BeZzREJ_9dl8ep6mnbXg/view?usp=drive_link" }
                ]
            },
            {
                title: "सामान्य भाषा विज्ञान",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1wfZ9TrdFrxO1oT98YsVGUZPeo5sTs3Ek/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1L5qXeKyyqjjca36UU53UOVxPELxJ7eVB/view?usp=drive_link" }
                ]
            }
        ],
        4: [
            {
                title: "भारतीय काव्यशास्त्र",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1iykMYfx0UdRtzlwo0KX8oSyvc57LHTqC/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1c4jzNAY2L7GIeunzw4YYpPNmhEaV7J58/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Nr3W5D-BRlCeM-qsvpGeX3LSgIEP8r9l/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Dkk0I1Dr78z-_AUOLrtaAXAFTi5O_D5c/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1Qg7QIz5g3kSMOGQYMVfeohXh6JcK0xOH/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1A2C02NeLZ7K2_yegkPOmbcV4nAx3mQ3l/view?usp=drive_link" }
                ]
            },
            {
                title: "आधुनिक हिंदी कविता (छायावाद तक)",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1Av2kQbsk0v8BEsOL6K2NTuHoaO-cQbRs/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1WHCBgJNWz_M617eSe9tHgz9v0v2_oBcE/view?usp=drive_link" },
                    { session: "May / June 2018 (Regular)", link: "https://drive.google.com/file/d/1-vbOe3RCcvuR9HzLEcDUk0a4VzY7iIE0/view?usp=drive_link" }
                ]
            },
            {
                title: "हिंदी उपन्यास",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1RjLJNg2VoP0UKSfAM8Cr7qMHBH59zcbo/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1kzd8iTObcOBXUl15ja0UlWBy6e-kMRb0/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1jvf6-xq2bSunC_OIHgG3cSV0rDo5xeJG/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1xdrEIV81eap688DPRDIE8J6K0rJfiLy9/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1k7FWkUQdFv4CiCKP7wEKS6DF4R0mLPZd/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/117nJRtRnp9l4jguf78Qpo3U5weY1X4-f/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1FDUIzjADMRJ3zoQwT78wejq0vQn8RDX_/view?usp=drive_link" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 10. SANSKRIT (B.A. Honours)
    // -----------------------------------------------------------------
    "Sanskrit": {
        1: [
            {
                title: "Applied Sanskrit",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Ufc2nZtwp6BCwR0YnECV8WkYlWFhpDt4/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1cH8vVTaVLg2ogm5qq5J24z5IoDGPcfTF/view?usp=drive_link" }
                ]
            },
            {
                title: "Classical Sanskrit Poetry",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1ZuE1GlnA1pD_2LSIb14HaWvEFATpRg_8/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1x-avURjGINPEBhcEUH9V5CXuDqzZX0kE/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1h26ooyBRM6j9WmhfSeSczfu3uVTpDoj2/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1o-p4V_NyLfldWCnE1Xzs4k_-_rjJlxxL/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1mq0w5HgLGvaXpPqB7_JxvT5t7BAZO8IV/view?usp=drive_link" }
                ]
            },
            {
                title: "Indian Social Institutions and Polity",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1tb_RrU_O95Fp5HM9c9hdpiZrNQoDVY_V/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1sqgv5Z8uCGdTAPLoQML_8u_qIzBHuGTX/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1_ny5xzx0LkATxVEhT2jkuLqdz_yzOMir/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/131d1WVXSzATnaFqvKuxO3UyMsRXDpw8R/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1wZ1Ubga93u72M04RCIy3ecW3d7ZgJFfl/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "Classical Sanskrit Literature: Prose",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1urQTk-gQKPAVvDhaFmk0Fm_JDitZB1g3/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1-BVuyLu2E0iPt11AWl8dwZm9b84myZbn/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/11cuLb9hjywIbkkYaePmjQwCN8GiPSVo4/view?usp=drive_link" },
                    { session: "Aug 2023 (Regular)", link: "https://drive.google.com/file/d/1j9BE2oBBXassXa_ADUNKcSlPE9GuxVst/view?usp=drive_link" }
                ]
            },
            {
                title: "Sanskrit Epics",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1xPcYe0Ge8qMWBiXJhSJfCCyvZpRj3Ge8/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1Ig8J49zsqNpgUZIqTJ_m4f0olrPZb4Tw/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1XVCwgy_Rd6TDmgg4imgbDc1FHjaJTe1S/view?usp=drive_link" },
                    { session: "Aug 2023 (Regular)", link: "https://drive.google.com/file/d/1W6RuBJW_QlALy1LJBkQLiiw0Jhjs6GPb/view?usp=drive_link" }
                ]
            },
            {
                title: "Critical Survey of Śāstric Literature",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1939oKSM8irkPhqxy1yKlrWcD_YmfS7Ub/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1qU57ondpByw1XiKczHwLhBs6X48upBtI/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/148A_uJPLIZG7_WIJicoDmOHUgj59zUPk/view?usp=drive_link" },
                    { session: "Aug 2023 (Regular)", link: "https://drive.google.com/file/d/1n1D8ChYve2u8DyXKelP1Y307yYVLBz3f/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Classical Sanskrit Literature: Drama",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1riLiL9NGpn5TNXAMI2DBihZcSFzZJZvu/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1_vjmcWdrmPLrVrC0OANxoJN37oD-76Sp/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1Eombg9qX2ptITH6ifhJ5Qedb3E8VTeMm/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1w6SHtWqTIJOsbQzb7gbbKkI7KkSbLMnq/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1o_tJ5L40yD-U-u19PCZdFr5k1VuFTwNv/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/16r76GDD9xTqfjmM5hXizn4C5RooepKJQ/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1TL1LGlQJ5Q_DPbWVg_DwAI1BjZl7NtBq/view?usp=drive_link" }
                ]
            },
            {
                title: "Sanskrit Linguistics",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [{ session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1qRO7HbiDXVBIw63JtZ0aP5XLPc82-oqA/view?usp=drive_link" }]
            },
            {
                title: "Indian Epigraphy I",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }]
            }
        ],
        4: [
            {
                title: "Modern Sanskrit Literature",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1oaSXFwKdQZUR1HkV_MHqe6hRJPuojmq_/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/12-9SGai4exlLZGwbx6W6txGkJGip30pQ/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1MYodh50Q_nNMl5_IwZey2iD3tIamtZ_F/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1009Pozqd7UlM0MdHy5w8IOO5twRtIAGz/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1_bML6x948wIssBvx9IQfw-DMYHFcRceC/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1Ox5DxEydvsvbRDReaZNhWbwdX5qqaDS8/view?usp=drive_link" }
                ]
            },
            {
                title: "Sanskrit and World Literature",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1ib6ko4u-ahDQXxhgfPreH4c2wUK-BXkM/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1xQA_C7UYF6oZbbvA5ZqbYWYDP8N9BLUo/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1cuP3QNJikTqeps-Kk6AVYm3wAfF8ewxa/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1NUu3RkVLSu_rmXd1fsqnWLRX8wgMxDq1/view?usp=drive_link" }
                ]
            },
            {
                title: "Indian Epigraphy II",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1xCj-1AB3LjbslvefC4dUQ9cPhfpG7qHq/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1Sw590He_a24Snw5L9F_eyueYqGsmrDSI/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1t3F8i_QYEL8tZUyOMRjKbt_Mnni52EYu/view?usp=drive_link" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 11. COMMERCE (PROGRAMME) (B.Com. Programme)
    // -----------------------------------------------------------------
    "Commerce (Programme)": {
        1: [
            {
                title: "Business Organization & Management",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/146G_wOHn-uKRHJ3aR1SeKSQSjg9TrsQB/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1kaid6P-tAsjTWMjW_ebsG2aULKD0_Ukw/view?usp=drive_link" },
                    { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/1fWIBxcDj6K6kNqvyV2jmSscNAdc5pYiE/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/10pb0QQW9UsBdhVvVrn6UxnxgCayPwdn8/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/11mI31a3D_WO1B0LldoyQYj3Ruebvq22n/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/1bK7P3ijWBFXIyJ19oYPnYQGx4LkMuCZh/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1PhFOf9dJRzaUPnVGvFnuCeNRUyCLesZv/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/13a5MGqgDWaPxq_6t5h3nUXA86yX98KH4/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1wi4D7a2B-gnQ-muKAjWkgwUJ0yYX2h4s/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1c-lelXNXpAUl5iJC0l84dT0mcLDog6L3/view?usp=drive_link" }
                ]
            },
            {
                title: "Business Law",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1NoEKLS3JnbpXYsg2nn0pRIrZEFuj7ajk/view?usp=drive_link" },
                    { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/1d5UWBipFiznhRpWSi3CcVJyL_28TBiuU/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1wtqm-g7SGhuG6QsUzfCUafXBr0Qm5Fkc/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1SuIPosGMxvj_1xqHnIQ7hQouHmIKxQnO/view?usp=drive_link" }
                ]
            },
            {
                title: "Financial Accounting",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1yXVGTJiT085qm_C1BYuVfSt3uqZQs8UC/view?usp=drive_link" },
                    { session: "March 2023 (Regular)", link: "https://drive.google.com/file/d/1JXUzG9YvE3FaIeMKTtmYqxeL6ndKN_5p/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1I7eFKC_x2rSZkvq_MXPjETtK_E_nijpx/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1q0ijoRTU79ArrGRdD0ToYG_JwyRWEheR/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1fAirzd5NTIrVsezheG4wKDFSH7QMg-fT/view?usp=drive_link" },
                    { session: "Nov / Dec 2022 (Regular)", link: "https://drive.google.com/file/d/13c_bnZ2geto7AkCc2EGuhTSHau9tbSqZ/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1jISyNYe0_d7dsL-lAX1sVkV2LMyja_6K/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1KzZVz47LtpCZ227Q8QJP_rTDkn5VAy9e/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1Qa1sQpKwavLdtUDAu3kjBeZ_ka_eVlgx/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1jqiJKVZc5nEpb1RS8S0gqroIy2zlRfpV/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "Corporate Accounting",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1QW9LTw9edfEt0aX2zaHPMwDumOCvyuGq/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1MiHk-Wepp2_fXMFi1FIYv9kAcvpZapSF/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1emWz_ml6MRUvKM4re8muVrp7m6Mm-Ae3/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1Yt9RotyNbSOPyMSz_kSZOE-S69iF2Flm/view?usp=drive_link" }
                ]
            },
            {
                title: "Company Law",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1f8kTck2ohy1XKcTk_37UgLtKI8syTK4U/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1wY02zcpVbCey3fCkscsNvw37ok99gr2c/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1-bOQQpQle93g3LRFm8QrGqrLwB3-Xsn3/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1_Z10xsO8Cna55tHeUTRRZgMRZKQoSauN/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1pJW2JJNLpN16DmbVTQaeGSf6mg65z4_9/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1kgAf2UcHfBlUD7KN0WdXQyJvwi4dRhea/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1l7wBX6Q1w8STg03eN3jbKikpeIhJ78_N/view?usp=drive_link" },
                    { session: "May / June 2020 (Regular)", link: "https://drive.google.com/file/d/13VfFvZvSoOr2Cb6y3iIC-NnWhOwzr10M/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1WNPdqcn2CHdAJ6DI26vOHu5kICbOXgrJ/view?usp=drive_link" },
                    { session: "May / June 2018 (Regular)", link: "https://drive.google.com/file/d/18A85ipkJ-xl2oddjZfykocwAVNbbiK9c/view?usp=drive_link" }
                ]
            },
            {
                title: "Human Resource Management",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/18N8wjyrELzjSKekbkRN5oHyr-w59vTre/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1pxsdxxh4aGpSh3td55vuBm3GEw3exPaP/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1e-rn1L49r118p0ZElNJvZ8EgTFiNg0IF/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1hQz9w38dgJjjQ8cE11iNNA4mgtFUfpNx/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1nnBoBas07Q12XEWtXIAds58GWZHAxY38/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1Nf0L8QUKdL8WUoXMxq53w_dRRuxMynLa/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1XF1WQS3Z2kRZSZ4cJWfzQXYc9Ro_e5yQ/view?usp=drive_link" },
                    { session: "May / June 2018 (Regular)", link: "https://drive.google.com/file/d/1CUq48BSM1yKk0TobSopraCUFJjrj1q45/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Business Statistics",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1RxWPxA43M2k_bVmre0FiRDJqqqqHJP0A/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1Er5s-9vFxVHX6eSgf6WSCJ0RVHwUSayQ/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1prUl1kFrHAs5TgxTUZN0zMw5UGdiaWLy/view?usp=drive_link" }
                ]
            },
            { title: "Financial Management", code: "DSC 8 • Core", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] },
            {
                title: "Principles of Marketing",
                code: "DSC • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Rip0cyVB6s-GD8WTt9TbShkQjDRU2Pap/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1GVOdzWvDlA60Xg8wjhnit2vDI-iEeeYT/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/17M5de3wt4zeY7xfedep1c0ecBq9bZT2W/view?usp=drive_link" }
                ]
            }
        ],
        4: [
            {
                title: "Entrepreneurship and New Venture Planning",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1fvHV4qvWcNYgq6-i3-kOio-C_Kas-BSn/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/11XjkCnbNNxWoufo6sZrPhZA0PrB9Nl65/view?usp=drive_link" }
                ]
            },
            {
                title: "Cost Accounting",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1Gs6LkJQnhKU9_lR1yFwy4ybMbxbPQbcq/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1aPzxctZLe2B4v1m8X629QoHuIFcJqkY0/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1hZ0Sv8dy8lLg0k31bCZ64tbh0sLiseyY/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1hGgJmdVoa5jqC0voxgM0_4B4_xYqWm9-/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1s-gclCUbPF_DJjEWXDQ7_Mea6R3bNIUH/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1tc9HTZPAY_Zgwss9H8TCWKe2nue6qLJ7/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1xIeKMw2fCIQP2-lKmjqnkAVXquJX6DdS/view?usp=drive_link" }
                ]
            },
            {
                title: "International Business",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1sxL2a9GYXpUcBaPRrQYMcOhf2UMBh08c/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1bYhw7MLPIq6VhDFcB8zBNGZuCqPkg8fF/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1kOTYAnHWbM65nwtO6rutu3xmAT5hNg8d/view?usp=drive_link" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 12. CHEMISTRY (B.Sc. Honours)
    // -----------------------------------------------------------------
    "Chemistry": {
        1: [
            {
                title: "Atomic Structure and Chemical Bonding (Inorganic)",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/163mi2JVmxNIQP166WeFwEuoJ6qd-Sm4t/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1OQeL1ytOFLgUl6jsnN5ZAJnaBG9rfHZk/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1gBcHmXrT-Lqm9ElVHfancg1x0gwlBiyI/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1dk7c89uXZm-46JIerbq4KGWIBsD8Mnqx/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1RUd4lsf-56CqrFeKt6M7tD_XZm9jl8I-/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1BHc_5GESeIlnERWXC6xa7kvsdKOCEamg/view?usp=drive_link" }
                ]
            },
            {
                title: "Basic concepts and Aliphatic Hydrocarbons (Organic)",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1HovrNNVzIj73lFgew9RkF4jRWObt8xyx/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1Z746uWf0dGM3wvRSKikfqOVbFuObx3Pc/view?usp=drive_link" }
                ]
            },
            {
                title: "Gases and Liquids (Physical)",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1GUXkZysejY-BKsfl0cOI0ybuWbzI5q8u/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1siFQHUtSV24pgTf5c1V5aiKkA5JAqP18/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1jb29FKy3mmnOxZUK3KnPsncEjmmBfLKv/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1ftCVgVhjkY6buWgGqcxKA_Ubf0JWmsjx/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "Chemistry of s- and p-Block Elements",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1K3XS93YP3nx6YlOJEPgwvnUzLJW74fDV/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1Ul1HEhS0JV2ojGir-UTdcp0w4Vut2yDN/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1CD--b5ol8nLCjMUIYr6lU2Cm6Tgs27Mv/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1mxok_QrlMtHHu7YNf2GNMi5EsWhAS54W/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1MpEPKniQ6hNb4XDjU6xX0cbwElu2dllP/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1nToBT7-M0x-_-wFQVDOB3L8A4LpCU-W7/view?usp=drive_link" },
                    { session: "May / June 2018 (Regular)", link: "https://drive.google.com/file/d/1b_zu6ojwvFfl7VF9n3YTCE-YDOAQWLKY/view?usp=drive_link" }
                ]
            },
            {
                title: "Haloalkanes, haloarenes, Alcohol, Phenols, Ethers, and Epoxide",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1aQzaFe9IRI2KkHgTwp1sA0FZmz7byHis/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1z1Vb46R6xtTUWftK7aup9yXdBINrOUdq/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1WbCEGG3_IrmMAS0veSawli7mB7pQbRHI/view?usp=drive_link" }
                ]
            },
            {
                title: "Thermodynamics and its applications",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1bUP3kcqrHyzeuMMD1w2ngFVrqhuJyMzC/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1-4ohDcCbpZ2kRo3UWiOBD9tUAEro2aXL/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Chemistry of d- and f- Elements & Quantitative Inorganic Analysis (Inorganic)",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [{ session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1mZFTWdmyj2DFEfxVPHcFa9y3FRAbqCh0/view?usp=drive_link" }]
            },
            {
                title: "Nitro compounds, Nitriles, IsoNitriles and Diazonium salts (Organic)",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/10S88EmPdx6ItbcyoRhOD9_-w2sUFYUZa/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1T-lUqPh1F1FHh7Ai3tSUk_PX_Co47z6X/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1YVc4DubNKWGvdGjg2yNjzBlhox6dt_m_/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1iEWnMO-2_E0Ct4Wjj-UDTbIdBxVE8Y4H/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1JVxyg-Ixujk-KZDdIWdA0E62oI5OQ3gZ/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1aF9pdtVokWC13GyT2NzjEPqRYylYO0K_/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1S4FvngQ06Pe6tFEfdAo3GQW_2TCtPzHC/view?usp=drive_link" }
                ]
            },
            {
                title: "Chemical equilibrium, ionic equilibrium, conductance and solid state",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/12VqrtMbytKis-haqv96XX_RCOJOqKeOf/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1K8dd_f8Z_4dGY_W2uOSswdXigFK3h4i6/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1L62mlDc7BLO6WRfU4dDn13gxAd0v6ED_/view?usp=drive_link" }
                ]
            }
        ],
        4: [
            {
                title: "Coordination Chemistry and Reaction Mechanism",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1q29C5UMe6dp7xue3H0frgFh-ghyluGRn/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1cudnIdspoXXD0Dbg-Yyo0sa5mXBUxDb8/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Dzts8HFrI4vPn33pPGehx5mDs1q20U_J/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/17y1Oil-Ube2xoGU3SWCAG_OdMxIAMz5t/view?usp=drive_link" }
                ]
            },
            {
                title: "Carbohydrates, Lipids, and Heterocyclic Compounds",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1pGv3FAP_P8icx1bjkb6POCj0Ft4KpCua/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1BMfeF36ZFr7jsy853mnF2kbgEyiYPTMb/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/11orW-_W_3ygcd1x8cUycwryaE9cAPSsN/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Yw3qFE_12gcHUGM6H7k-mkzHHBzRJ76X/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1My1Yq1bB6ll6osCzK6rbdT6fuKyul2s3/view?usp=drive_link" }
                ]
            },
            {
                title: "Electrochemical cells, chemical kinetics and catalysis",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1VQSubSREbqFM_W87KYUp-z_q_agFdcsz/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1cudnIdspoXXD0Dbg-Yyo0sa5mXBUxDb8/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1TbEO_9pZ2sKBKlzmYbjw6ErnEOUCgtYX/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1t7d3rfN6dwFnlPBTjuKChxdckapXd33S/view?usp=drive_link" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 13. BOTANY (B.Sc. Honours)
    // -----------------------------------------------------------------
    "Botany": {
        1: [
            {
                title: "Plant Diversity and Evolution",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1K83fI8iKjhao7GF7saFToJWxtfAOtb-Y/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1ePuHA8HUu2Sm-BIVFT-64tFynZDbLN4F/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1JBS6ACIzpfv21wL7DjT-3kkFqOiZ6zdi/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1sjdKuepuK3eyy9JZXjlGpo_pxI2pa6fn/view?usp=drive_link" }
                ]
            },
            {
                title: "Cell Biology",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1185QdiQ4co85Feh_dHtauMUHmwAIYkFA/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1nYKiv5aKK743nGXx7pO7K35ZxuDAQ2Z6/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1IKdqBOzbkHRBdAwOlSBUGuEfCxpfpI3H/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1itAA_jJ5qH0fhLcaInc_O_oaIMnwcAg7/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1Wz6k0IWP2cDhUoV2kumJ8qQqlyWw3R85/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1pQA5RYx9PGtEPyvZDrnvntGyzoU2-phh/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1Cr_s7qS-_nX1U7rg5ovS4pcANxLPBS3z/view?usp=drive_link" }
                ]
            },
            {
                title: "Basic Laboratory and Field Skills in Plant Biology",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1vGZfVfj-Gr5-PVhoWJ0-ICuTqatc1FCB/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1OJrqqpq1mvhlyVexPbvsoYBNG3-ct0yd/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1iNJiQyyAQeWh2LBkJ1MhqAe6Sdc1aTb7/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "Microbiology and Plant Microbes Interaction",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1QE0VHegKxIhwFdrnznw98O0NsQP3IdmD/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1_9mAf80FY0Mmb2J0jjaluHGi8YGJGMmg/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1bVx_sWBcC7u7UCyUK-wJbzmAEkuz9STV/view?usp=drive_link" }
                ]
            },
            {
                title: "Plant Resource Utilization",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/18IkVe5uAzrKUCfu2U7HEmv8W27B3FlqW/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1j4dXc_R0vg1nnUQLxhwg4MXA7zoaxASO/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/12QFkjcDetQADq2Rb8GvzzkI820vYWWbG/view?usp=drive_link" }
                ]
            },
            {
                title: "Plant Systematics",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/16Ype-lITETnnynLB8t-uDd-CXYYQezEU/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1cFtje3TYerRkPhZeO7Ze3fWbTOfLdodS/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1Ezge09MNJWB2rbiw486xncI09UtpXQWS/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1ZhPnSA3tKVE-dvp7uJJqe1CvESWlKS8f/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1oXjsOqolNXJkhpxIkERYzpZQ3S4UDQ_c/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Bryophytes, Pteridophytes and Gymnosperms",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1h4LRI3U6s9NmK7EweP5mUcMoi4Uq_3uJ/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1toTLnwNEqh9mAwfD0rEiLqFefGUyJYrp/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1NU72lTzhmB8ULcRvyFNj1S64bTFax8q8/view?usp=drive_link" }
                ]
            },
            {
                title: "Phycology",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1rHoRh-M-vX-Tcm9A_w3voVoKm8cvsdZs/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/16vqSk9VcIsIHCHp_o5FeK7M9aB0xYzVj/view?usp=drive_link" }
                ]
            },
            {
                title: "Genetics and Plant Breeding",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1ecLRPXwZcYP7L1s-FHfnFM03sNFDcEuQ/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/16sOlqiziM6SMc_wfLTx_XnCyhTXBMklD/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1TJYRewnaXZxw7E9NQRltFvHMgnluPwQ8/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1ct9onRHEHdx9AY8e50OKJlzpR3-wU6bb/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1nHd-so7VtOjpYQcYLAfgoXCwvOzamZIL/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1jXjs5iRg2BNvbGF5zJKW6rwiP3NVpaxP/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/19ROskdE6qP-P1NbYRc70Tf6HPzZMRVpx/view?usp=drive_link" }
                ]
            }
        ],
        4: [
            {
                title: "Mycology and Phytopathology",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1r2nrWZgrboO2G1NNNn_7lM0EeCuJ_Edh/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1_OxGnpm4vCf_wgZoP_1-PcfH8dRo-wmk/view?usp=drive_link" }
                ]
            },
            {
                title: "Ecology and Conservation",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1kpFRFkJp33jN4VOY4pnhB4ZSXIXlUnz_/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1YiqNvErod353hhEvsmfXb3umXSzOuCns/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1cvU7K6gwvY_GL-PHKWfiGMPKHfJS6yot/view?usp=drive_link" }
                ]
            },
            {
                title: "Dev. Bio. Of Angiosperms: Form, Anatomy & Function",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1BrSO3zw12QYLNLy7qocQm02AicE5c17O/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1d_sPEAi-_e9uCxp0iwKR5uM-RPXOvWlz/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1ses7YvnG53bJFy7GoTgLH0P-P6T2cb4I/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1hmpdahOSwAGzxo2xq496iw2wwTpUZ2ne/view?usp=drive_link" },
                    { session: "May / June 2020 (Regular)", link: "https://drive.google.com/file/d/14dCv9zuKBdjASuTMME8vly5Y1IrVVQWm/view?usp=drive_link" },
                    { session: "May / June 2019 (Regular)", link: "https://drive.google.com/file/d/1eV_BFalOKrvAFjPGm2pwBPUxPkXa4eLY/view?usp=drive_link" },
                    { session: "May / June 2018 (Regular)", link: "https://drive.google.com/file/d/118NKzcpv6ZLtxD9Tg9sFLcu5oh7_88ms/view?usp=drive_link" }
                ]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 14. ZOOLOGY (B.Sc. Honours)
    // -----------------------------------------------------------------
    "Zoology": {
        1: [
            {
                title: "Non-Chordates I: Protists to Pseudocoelomates",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1frpmVPuROb87j_s3-FxjLPYgPr7Wtzlq/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/18L72iR1LEmzppabtz9BrzTJ8qpsFK6JT/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1bPQIyL_61RjVONOHIhDbP_yEvIithjT9/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1vFTT7sC8JEI5NL1nPYFB-zkhGy1dwWAN/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/170VsDslreX68-OBe_tYD0eNzDG-Yct6P/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1JuU9aJGRc4P5Q-VSYc947ueSUor9LfgL/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1SUheqDtI6Y7tLkgOGPToZ4rp_zDfcjZ7/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1O294fNfeNwQt_k9Tpbzzd1bxSCWePBpm/view?usp=drive_link" }
                ]
            },
            {
                title: "Biology of Cell: Structure and Function",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1PAqMF7cGO2nwy9liidgER42tlg7B6bLf/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1RwoWQMQnh86X4zuri2sNIPEqj7o4sMWq/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1_RbjkYd52-hYKjhz-QBCAEJZMjVRAol3/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1RtAQ-8jvd79tVpZ1EqD5Q6JsCKHTN4qv/view?usp=drive_link" }
                ]
            },
            {
                title: "Concepts of Ecology",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1f1qwt-PV9Okk69eeeUJ2TMVO1Ei2txMD/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1M8XYFZuOJo7-lwFAU5WjE3KhiiFBZfNP/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1YxCBxKQA1OBp-w6CsTLPcYzdud8hA79m/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1vdfR8ACo2hKquWeU0J9U2HsG1WSGITfp/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1pnRsNSbTYduMNRk5qh2n1hufZWdEVtRy/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "Non-chordata : Coelomates",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1CEQaTkTOjCbQnm7QEy_8N-NJfJrLwYyA/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1584PFgUs_Qt1TH03Mzu46Nz7AkAjmQ5_/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1bZL54jlj9bmQRZlvE1e9glEgI1PTCWyG/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1VydaDI42Bq2YOqLoTkVugRKXAmtHImbz/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1ptBOiJhjd1YIztXHDEUhEcJVyjUXWZ5e/view?usp=drive_link" }
                ]
            },
            {
                title: "Fundamentals of Biomolecules",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1Z-neRIVrl9gfE507WYZv_FNwkbgXjAxu/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/10ljISpTSyB-KpspHo50MBxEwnss8JBNd/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1-jvCAIHafLf0fM4ca3PTDdp1HE0kHtPi/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1XeDft0dAmo0bLuvHEPLmW1LsGmS5FChL/view?usp=drive_link" }
                ]
            },
            {
                title: "Human Physiology: Control and Coordination Systems",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1AS6PH6VAmGZKuPN5Xr30ppZYjHRm6Ed7/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/15Ll8t_g-1Q_u568CgAI_vY3ggK3c7-Un/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1cLgc2eED6s0Z_SGxS13mCZSuPg2_WH3C/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1k-9NdcoOVTDJEft300WOYhnccsQ6QzGC/view?usp=drive_link" },
                    { session: "May / June 2021 (Regular)", link: "https://drive.google.com/file/d/1FH0yB8z6iMjG2HVFHhwFAwwBTYBmbD2T/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/13e5ZIT2lr5LnWQMq2z1NjtmSfs_xG01R/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1FHmed_MvL6XrhxT-H0rk5Dg9F-X44faC/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/1ZHt0kJRpipncp43LWmwUVOkQtqfJOSaZ/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            {
                title: "Diversity of Chordata",
                code: "DSC 7 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1D8smFq3iz-0b5Qi1F_s7UkQqqsYVzpgn/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1iBMhslBx3NCfW8Y0YjJv37M3IdcVdG32/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1XriHnxqobGAF_wOvkYxpZ-JjcCW-u-o5/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1orTdepT-oRB82NWpcpNm2yFIGwvg6B87/view?usp=drive_link" },
                    { session: "Nov / Dec 2021 (Regular)", link: "https://drive.google.com/file/d/1BAn7hNk07d7g1SUPZVCvwlJ02ouxfut5/view?usp=drive_link" },
                    { session: "Nov / Dec 2020 (Regular)", link: "https://drive.google.com/file/d/1MEukU6ol2JaiO-TjhbO35dPcyFJEItc2/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/1IJpSt28RFHYdEg3C2jR_v1Qalw4z6CJc/view?usp=drive_link" },
                    { session: "Nov / Dec 2018 (Regular)", link: "https://drive.google.com/file/d/19XUUIzcbwGYh3mW84UxMVbx9k1pqGpT3/view?usp=drive_link" }
                ]
            },
            {
                title: "Biochemistry : Metabolic Processes",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Pre 2022 (Regular)", link: "https://drive.google.com/file/d/1UHViLeCgA-CMHpOO_2PlXBeAA75LeK5m/view?usp=drive_link" },
                    { session: "Pre 2022 (Regular)", link: "https://drive.google.com/file/d/1vl1ZfV7FJ8Kcs-tfzkrkfOwUOE_jo9gb/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1f6iZhD10WVE7kloWgMnF4eMGTpbouPGZ/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1qzazh_ac4NTN1eIxSLwsCPOZ-09-6lOG/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1QpPyV22LmLLYzzwRvMw_wWM1I4KIxjbz/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1euneTo7bz5xKUOExi4mkHzfYTqCe_XI8/view?usp=drive_link" },
                    { session: "Nov / Dec 2019 (Regular)", link: "https://drive.google.com/file/d/10QXUqF435SLWZjqQN4QGMF57xhbjqSm7/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1aPetAa6gGrJ9mogyXOG6_ow-8kTVUEm3/view?usp=drive_link" }
                ]
            },
            {
                title: "Human Physiology: Life Sustaining Systems",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1OA4RLI2UhtrRSmJ1D0NPt8nOVuYZZeQe/view?usp=drive_link" },
                    { session: "Pre 2022 (Regular)", link: "https://drive.google.com/file/d/1vl1ZfV7FJ8Kcs-tfzkrkfOwUOE_jo9gb/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1zzWIo02UWKkjP3wn8JbTHgAMCmvQNbSj/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/121-vQHGhR8LCj8dEcaqNmkwMRfGTAy9s/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1IsT9yWVLOAq3FOffcHMYVknqoyYsXbXs/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1ShqD9WTc1Dkd7k68qy1vFBbkHMT0b4-D/view?usp=drive_link" }
                ]
            },
            { title: "Wildlife Conservation & Management", code: "DSE • Elective", tag: "Elective", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }] }
        ],
        4: [
            {
                title: "Comparative Anatomy of Vertebrates",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1iQRlbzcqBGSI_s3aFAFOoWAIhiY5CQSM/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1WOxrW2G9ig0IdOpTPIfpq8OK8H7E8cy_/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1xe9vfLtt4KQ4A3jF2ZupHtjoWhPypDtA/view?usp=drive_link" },
                    { session: "May / June 2023 (Regular)", link: "https://drive.google.com/file/d/1fBs0yw82wiKIeLzP6QFh4DiF4LLmBcS3/view?usp=drive_link" },
                    { session: "May / June 2022 (Regular)", link: "https://drive.google.com/file/d/1MlJNRNEz_AT2WYgj-rCh_bcC6noa8L5d/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/10JpjXJRhyDGIap-8SIEcjjcWaIpBjqvg/view?usp=drive_link" }
                ]
            },
            {
                title: "Development Biology",
                code: "DSC 11 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1nmaT2zDIE2H2veKBljDci4FeYQnuFJ2A/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1O-y7SWUimCJGtQIdflVDBT58dYoeJB5q/view?usp=drive_link" },
                    { session: "May / June 2019", link: "https://drive.google.com/file/d/1qOu3DC6o5dmY5guN0GNn9Uo5x1-T4A8v/view?usp=drive_link" },
                    { session: "May / June 2018", link: "https://drive.google.com/file/d/1oybGxE92CQfo1IWFK3yDGAUA569cRWza/view?usp=drive_link" },
                    { session: "May / June 2017", link: "https://drive.google.com/file/d/1LUrqroquwA2mRjcv2x8q5yXMmoCkibs0/view?usp=drive_link" },
                    { session: "May / June 2022", link: "https://drive.google.com/file/d/1GXzzaV6rZa-n_xevcjcifLAhYfmzMoYl/view?usp=drive_link" },
                    { session: "May / June 2021", link: "https://drive.google.com/file/d/1kdW542kuNjfO5agWqL4dXCZBMlbNj25D/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1pvpZ4AOiqTKP76AbeCLFR-jxk2Rel6ul/view?usp=drive_link" },
                    { session: "Aug 2020 (Regular)", link: "https://drive.google.com/file/d/1Iidrrg3yImu2XF2-btLwAGeDMMhNfqiW/view?usp=drive_link" }
                ]
            },
            {
                title: "Animal Behaviour",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1GHxfL0d8fr5ICrScvkk5ub1k4jDTdrri/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/17LtPDjoUzb_QmyRMk1AivqnV8G6NQADp/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1YDk4knLf3rowaZpXUiV-_Q_d7j_hujfJ/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/12F3N9kI14na3NspR58Um3gklKLR9Y4vR/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1SUrY7VQ4_DRS1t7KO1a-nmcQUJQu6CYj/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1inSi6-oJPayuT8PaQb286zi_SrT_f_pl/view?usp=drive_link" },
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1PDTn7Guwb4-WgWKkcg7oolsXRXX8zzMY/view?usp=drive_link" }
                ]
            },
            {
                title: "Cell Growth and Regulation",
                code: "DSE 4 • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1oHAXgNy5ovHRx4KykJF0rBr6A8kdD_Yl/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1JV6efYs4W7uVgCZp-kvi5ka2yl3otRmP/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1aWwPD13YrJFsyZAmFy-xIUPB5LWEX_nF/view?usp=drive_link" }
                ]
            },
            {
                title: "Parasitology",
                code: "DSE 5 • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1FI0XHkYsJyjzEzJ3SAghQKWL173A0ZmP/view?usp=drive_link" },
                    { session: "May / June 2025 (Regular)", link: "https://drive.google.com/file/d/1kgjbN9kCiFrL7RoFV-QVOg_z0c56AbC4/view?usp=drive_link" },
                    { session: "May / June 2024 (Regular)", link: "https://drive.google.com/file/d/1eLX4-el8yOz2FrJndnabDwLFeiGJ1FSm/view?usp=drive_link" }
                ]
            },
            {
                title: "Ichthyology",
                code: "DSE 13 • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [{ session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1QI76_BW6eONX7XBuXVn3TTaLiY0X4vm9/view?usp=drive_link" }]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 15. LIFE SCIENCES (B.Sc. Programme)
    // -----------------------------------------------------------------
    "Life Sciences": {
        1: [
            {
                title: "Diversity of Animals",
                code: "DSC 1 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Date Unknown", link: "https://drive.google.com/file/d/1V6ARLDwjbH4GkRcBaMFsnH-r5SLIAfl3/view?usp=drive_link" },
                    { session: "Date Unknown", link: "https://drive.google.com/file/d/1SahHJTsD9g_aoc7OlySgkfA4LmvYyjuu/view?usp=drive_link" },
                    { session: "Date Unknown", link: "https://drive.google.com/file/d/1410Te7mwvfr7TC_29H4dfoNxIvBSvKkW/view?usp=drive_link" },
                    { session: "Date Unknown", link: "https://drive.google.com/file/d/1Fe0HAwA07o-2VNNbBFG86aeUEQrCwPKH/view?usp=drive_link" },
                    { session: "Date Unknown", link: "https://drive.google.com/file/d/1do1-yZuCNfj4ONJRbnm6zEXsjWUFdhFn/view?usp=drive_link" }
                ]
            },
            {
                title: "Basic Concepts of Organic Chemistry",
                code: "DSC 2 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [{ session: "Date Unknown", link: "https://drive.google.com/file/d/1hoFvqsJpb2kfuvmITjrBYej1sCJX3P-K/view?usp=drive_link" }]
            },
            {
                title: "Plant Diversity and Systematics",
                code: "DSC 3 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Nmr18_cZVoAJIHpGUFF9b3Ul6vMnM0iF/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1bF0XPInLhvGvG_dEQD-EMksFddlhuyUk/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/10-StLvoRH2vXJOupcdCp7IqzWxZpcwFI/view?usp=drive_link" },
                    { session: "Date Unknown", link: "https://drive.google.com/file/d/1cN6tO2XvstzZc3_li2YBHe4iZk3DEuEv/view?usp=drive_link" }
                ]
            }
        ],
        2: [
            {
                title: "Chemical Bonding and Elements in Biological Systems",
                code: "DSC 4 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1oEniwLT-PDxN9YetsDHKgJGTJiIIlj-f/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1MnzWJ2ZEVsNpw0fXI4Z_bfpPU5aXYixe/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/12BqCmyRfihzWswwArzZFSJo1-USIY3aj/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1IsNDJ6K4tsG-7AcVo5UGEesRFElLO1Vz/view?usp=drive_link" }
                ]
            },
            {
                title: "Genetics and Molecular Biology",
                code: "DSC 5 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1vREW-290SDSXVVZHjtF4KK8kaF5Mt6BM/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1yFGl0jNiKcBrGUSEeoi21H_5kb7_Cfcf/view?usp=drive_link" }
                ]
            },
            {
                title: "Cell and Developmental Biology of Animals",
                code: "DSC 6 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1kv6YYN_jg_T1IRzRmrJIDnM-bf3l1Mao/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1RGfsZq7ODwlWYLUDvV-8A7OMmxXM_FMx/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1yku3KuPPXzIMtKSKc-imljxMi_xYbadc/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/10P9ZMUXkz3G9UELqMgdepq19lY6vINdW/view?usp=drive_link" }
                ]
            }
        ],
        3: [
            { title: "Chemical Energetics and Equilibria", code: "DSC 7 • Core", mergedLink: "INSERT THE LINK HERE", papers: [] },
            {
                title: "Plant Cell and Developmental Biology",
                code: "DSC 8 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1B4Dgi0wdJ-knjsf2f9me0pbAoZLxGZsr/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1OgHG0oBa-eplWJg5qIEPVWRnGmw10wyR/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1fbw9p2rJoI919bGrZRxUu1aSEhNdoVwF/view?usp=drive_link" }
                ]
            },
            {
                title: "Biochemistry: Basic concepts of Metabolism",
                code: "DSC 9 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1PtaHq_g75z1T_kzqK71p9ExTqxPxZ9iR/view?usp=drive_link" },
                    { session: "Nov / Dec 2023 (Regular)", link: "https://drive.google.com/file/d/1utPZCzPvdU_4eVi9zPPBmn4sEwCW0OVN/view?usp=drive_link" }
                ]
            },
            {
                title: "Wildlife Conservation & Management",
                code: "DSE • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [{ session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/1PtaHq_g75z1T_kzqK71p9ExTqxPxZ9iR/view?usp=drive_link" }]
            }
        ],
        4: [
            {
                title: "Ecology and Evolution",
                code: "DSC 10 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1oHAXgNy5ovHRx4KykJF0rBr6A8kdD_Yl/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1_VfFdXXWP1vAVSB3vKBTbp3PVxASGIAS/view?usp=drive_link" }
                ]
            },
            { title: "Chemistry of Carboxylic Acids & their Derivatives, Amines and Heterocycles", code: "DSC 11 • Core", mergedLink: "INSERT THE LINK HERE", papers: [] },
            {
                title: "Fundamentals of Human Physiology",
                code: "DSC 12 • Core",
                mergedLink: "INSERT THE LINK HERE",
                papers: [
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1qaRMZQgVaHDlzyidvvh1rZvwEJOkz2aR/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1eEtOjSI9CD6byUxcsoPB0iKATbkMmFeI/view?usp=drive_link" },
                    { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Ag_4LvnR_X2oGXSTMHSBGfzCTUELC1yl/view?usp=drive_link" }
                ]
            },
            {
                title: "Parasitology",
                code: "DSE 1 • Elective",
                tag: "Elective",
                mergedLink: "INSERT THE LINK HERE",
                papers: [{ session: "May / June 2026 (Regular)", link: "https://drive.google.com/file/d/1FI0XHkYsJyjzEzJ3SAghQKWL173A0ZmP/view?usp=drive_link" }]
            }
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 16. STATISTICS (B.Sc. Honours)
    // -----------------------------------------------------------------
    "Statistics": {
        1: [
            { title: "Descriptive Statistics", code: "DSC 1 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2017", link: "https://drive.google.com/file/d/1YeO5AKk2-WwWGHAN1dU-LUrgjMZPjELR/view?usp=drive_link" },
                { session: "Nov / Dec 2016", link: "https://drive.google.com/file/d/1emwBdQrqo4esjHeW8PTYL2IqfcXYG4N7/view?usp=drive_link" }
            ]},
            { title: "Introduction to Probability", code: "DSC 2 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Calculus", code: "DSC 3 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2017", link: "https://drive.google.com/file/d/1VQL7-8heQvWM6G7JqVWFPANWMtNpp506/view?usp=drive_link" },
                { session: "Nov / Dec 2017", link: "https://drive.google.com/file/d/1VQL7-8heQvWM6G7JqVWFPANWMtNpp506/view?usp=drive_link" },
                { session: "Nov / Dec 2016", link: "https://drive.google.com/file/d/1vInqSEVKq-Lz-VwM8wGwffi1bloKJQt4/view?usp=drive_link" },
                { session: "Nov / Dec 2016", link: "https://drive.google.com/file/d/1BOKuINY1XAxnzm2roozaa3IpHNJFjaGV/view?usp=drive_link" },
                { session: "Nov / Dec 2014", link: "https://drive.google.com/file/d/13EGhl8Ih-mFma0C31FN8yXktPxWL5SFS/view?usp=drive_link" },
                { session: "Nov / Dec 2013", link: "https://drive.google.com/file/d/1RAxxG0HdkuF8dsJnrBcW8cXXJoZ0EDim/view?usp=drive_link" },
                { session: "Nov / Dec 2012", link: "https://drive.google.com/file/d/1rsHD_LY4DIKR61zNoi84CDaFJhAGK_tp/view?usp=drive_link" }
            ]}
        ],
        2: [
            { title: "Theory of Probability Distribution", code: "DSC 4 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Applied Statistics I", code: "DSC 5 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Algebra for Statistics", code: "DSC 6 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        3: [
            { title: "Sample Surveys", code: "DSC 7 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Advanced Probability Distributions", code: "DSC 8 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Mathematical Analysis", code: "DSC 9 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        4: [
            { title: "Sampling Distributions", code: "DSC 10 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Total Quality Management", code: "DSC 11 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Time Series Analysis", code: "DSC 12 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 17. ELECTRONICS (B.Sc. Honours)
    // -----------------------------------------------------------------
    "Electronics": {
        1: [
            { title: "Programming Fundamentals Using Python", code: "DSC 1 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1FTdgfBotZtHuH-r3T5nNmIcZnhTVLapa/view?usp=drive_link" }
            ]},
            { title: "Circuit Theory and Network Analysis", code: "DSC 2 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1BbCXgGusLxCAVOCZasEer8eMwRYEX9na/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1ipTS9X84nFC27RWEv6LEX4ABlDUtXx2f/view?usp=drive_link" },
                { session: "Nov / Dec 2019", link: "https://drive.google.com/file/d/1mGot4F7fmGyXbs52St2qxjFoD2OBn1Pq/view?usp=drive_link" },
                { session: "Nov / Dec 2018", link: "https://drive.google.com/file/d/1QA67CJNK-eSXNO9NA9QTuX9rmn_3M48F/view?usp=drive_link" },
                { session: "Nov / Dec 2017", link: "https://drive.google.com/file/d/1r2ntsO0B9J1p0KLqtw3dcNCWaKJ6SC0E/view?usp=drive_link" },
                { session: "Nov / Dec 2017", link: "https://drive.google.com/file/d/12_pfvAaGPjoh4sB6J1JFe25EJDNRcS0w/view?usp=drive_link" },
                { session: "Nov / Dec 2015", link: "https://drive.google.com/file/d/1INO3qefrNszdr73MVQleF389WW3mJnbN/view?usp=drive_link" }
            ]},
            { title: "Semiconductor Devices", code: "DSC 3 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1OMCjyK-sT91-PZlXV0XbUXZNSEGBD0wR/view?usp=drive_link" },
                { session: "Nov / Dec 2024", link: "https://drive.google.com/file/d/1C582ihmli8Kd63VUqd4EENuUoW1sHl98/view?usp=drive_link" },
                { session: "Nov / Dec 2022", link: "https://drive.google.com/file/d/1TG_4EhczK2-tjC31EwioreAavlJrJa-x/view?usp=drive_link" }
            ]}
        ],
        2: [
            { title: "Basic Instrumentation & Measurement Techniques", code: "DSC 4 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Digital Electronics", code: "DSC 5 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Analog Electronics-I", code: "DSC 6 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        3: [
            { title: "Engineering Mathematics", code: "DSC 7 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Analog Electronics II", code: "DSC 8 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Signal and Systems", code: "DSC 9 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        4: [
            { title: "Electrical Technology", code: "DSC 10 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Microprocessor", code: "DSC 11 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Principal of Communication Systems", code: "DSC 12 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 18. BIOCHEMISTRY (B.Sc. Honours)
    // -----------------------------------------------------------------
    "Biochemistry": {
        1: [
            { title: "Biomolecules", code: "DSC 1 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1dyj0K5Dx8BqbPxbHnWblfqjZVEv_RAQ2/view?usp=drive_link" },
                { session: "Nov / Dec 2024 (Regular)", link: "https://drive.google.com/file/d/16-9_IpaBW50BnUOy57oF1pzgKRZDfMEw/view?usp=drive_link" }
            ]},
            { title: "Proteins", code: "DSC 2 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Biochemical Techniques", code: "DSC 3 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Ge6YZHSoVxQiS5MhSQ1NeSl7L0DjuH0h/view?usp=drive_link" }
            ]}
        ],
        2: [
            { title: "Enzymes", code: "DSC 4 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Metabolism of Carbohydrates", code: "DSC 5 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Basic Concepts of Cell Biology", code: "DSC 6 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        3: [
            { title: "Metabolism of Lipids", code: "DSC 7 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Bioenergetics", code: "DSC 8 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Membrane Biology", code: "DSC 9 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        4: [
            { title: "Metabolism of Amino Acids and Nucleotides", code: "DSC 10 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Hormones: Biochemistry and Function", code: "DSC 11 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Gene Organization, Replication and Repair", code: "DSC 12 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Nutritional Biochemistry", code: "DSE • Elective", tag: "Elective", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        5: [], 6: []
    },

    // -----------------------------------------------------------------
    // 19. BIOLOGICAL SCIENCES (B.Sc. Honours)
    // -----------------------------------------------------------------
    "Biological Sciences": {
        1: [
            { title: "Basic Concepts of Biomolecules", code: "DSC 1 • Core", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1kasfodFCUr7b66vKImMVzyomUwJnf_0U/view?usp=drive_link" }] },
            { title: "Photobiology", code: "DSC 2 • Core", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/1Lo9vtZ45_tTsLGvmbWUibhiRTBhr__N_/view?usp=drive_link" }] },
            { title: "Diversity of Life Forms I", code: "DSC 3 • Core", mergedLink: "INSERT THE LINK HERE", papers: [{ session: "Nov / Dec 2025 (Regular)", link: "https://drive.google.com/file/d/17b0vsMzuWKsMz5s4ICSUvXXJVVJpNeEK/view?usp=drive_link" }] }
        ],
        2: [
            { title: "Cell Biology", code: "DSC 4 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Diversity in Life forms- II", code: "DSC 5 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Chemical Energetics, ionic equilibria and nanomaterials", code: "DSC 6 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        3: [
            { title: "Physics for Biologists", code: "DSC 7 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Protein Structure and Enzymology", code: "DSC 8 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Functional Ecology", code: "DSC 9 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "Nov / Dec 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2024 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2022 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "Nov / Dec 2021 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "Nov / Dec 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        4: [
            { title: "Metabolism and integration", code: "DSC 10 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Animal Physiology", code: "DSC 11 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]},
            { title: "Plant Physiology", code: "DSC 12 • Core", mergedLink: "INSERT THE LINK HERE", papers: [
                { session: "May / June 2026 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2025 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2024 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2023 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2022 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2021 (Regular)", link: "INSERT THE LINK HERE" },
                { session: "May / June 2020 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2019 (Regular)", link: "INSERT THE LINK HERE" }, { session: "May / June 2018 (Regular)", link: "INSERT THE LINK HERE" }
            ]}
        ],
        5: [], 6: []
    }
};