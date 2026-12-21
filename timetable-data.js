/* =========================================================================
   VenkySpace — Central Timetable & Empty Rooms Data (Single Source of Truth)
   Used automatically by BOTH index.html AND academic-resources/timetable.html
   -------------------------------------------------------------------------
   HOW TO FILL WHEN OFFICIAL TIMETABLE RELEASES:
     day     -> "Mon" | "Tue" | "Wed" | "Thu" | "Fri"
     time    -> Must match TIME_SLOTS below, e.g. "09:30 AM - 10:30 AM"
     room    -> e.g. "Room 102", "LT-1", "Physics Lab"
     teacher -> e.g. "Dr. Meenakshi Malhotra"

   Tip: If a subject happens on multiple days (e.g. Mon, Wed, Fri),
   duplicate its line and fill in each day/time/room/teacher.
   ========================================================================= */

window.VENKY_TIMETABLE_DATA = {
  WEEKDAYS: [
    { short: "Mon", full: "Monday" },
    { short: "Tue", full: "Tuesday" },
    { short: "Wed", full: "Wednesday" },
    { short: "Thu", full: "Thursday" },
    { short: "Fri", full: "Friday" },
    { short: "Sat", full: "Saturday" }
  ],

  TIME_SLOTS: [
    "08:45 AM - 09:45 AM",
    "09:45 AM - 10:45 AM",
    "10:45 AM - 11:45 AM",
    "11:45 AM - 12:45 PM",
    "01:05 PM - 02:05 PM",
    "02:05 PM - 03:05 PM",
    "04:05 PM - 05:05 PM"
  ],

  SLOT_MINUTES: [
    [510, 570], [570, 630], [630, 690], [690, 750],
    [750, 810], [810, 870], [870, 930], [930, 990]
  ],

  SEM_NUM_MAP: {
    "Semester I": 1, "Semester II": 2, "Semester III": 3, "Semester IV": 4,
    "Semester V": 5, "Semester VI": 6, "Semester VII": 7, "Semester VIII": 8
  },

  ALL_COLLEGE_ROOMS: [
    "Room 13", "Room 53", "Room 55", "Botany Library", "Room 56", "Room 57", "Chemistry Library", "Bio-Organic Synthesis Research Lab", "Room 59 (Chemistry Instrumentation Library)", "Room 60", "Room 61", "Room 62", "Room 63", "Room 64 (Botany Museum / Herbarium)", 
    "Room 101", "Room 102", "Room 103", "Room 104", "Room 105", "Room 106", "Room 107", "Room 108", "Room 151 (Physics Lab III)", "Room 157 (Zoology lab)", "Room 158", "Room 159", "Room 160 (Zoology Museum)", "Room 161", "Room 162 (Life Sciences Lab 2)", "", 
    "Room 201 (Financial Management Lab)", "Room 202", "Room 203", "Room 204", "Room 205", "Room 206", "Room 207", "Room 208", "Room 216", "Room 219", "Room 251", "Room 252", "Room 255", "Zoology Research Lab", "Room 256", "Room 257", "Room 258", "Room 259 (Electronics Lab)", "Room 261", "Room 262 (Physics Lab)", 
    "Room 301", "Room 302", "Room 303", "Room 304", "Room 307", "Room 321", "",
    "ICT Lab II", "IR Lab", "New ICT Lab",
    "LT-1", "LT-2", "LT-3",
    "Commerce Lab 1", "Computer Lab 2", "Physics Lab", "Seminar Hall"
  ],

  COURSE_ALIAS_MAP: [
    { dept: "Sociology",            degree: "B.A. (Honours) Sociology" },
    { dept: "Economics",            degree: "B.A. (Honours) Economics" },
    { dept: "Political Science",    degree: "B.A. (Honours) Political Science" },
    { dept: "History",              degree: "B.A. (Honours) History" },
    { dept: "English",              degree: "B.A. (Honours) English" },
    { dept: "Hindi",                degree: "B.A. (Honours) Hindi" },
    { dept: "Sanskrit",             degree: "B.A. (Honours) Sanskrit" },
    { dept: "B.A. Programme",       degree: "B.A. (Programme)" },
    { dept: "Commerce (Honours)",   degree: "B.Com. (Honours)" },
    { dept: "Commerce (Programme)", degree: "B.Com. (Programme)" },
    { dept: "Mathematics",          degree: "B.Sc. (Honours) Mathematics" },
    { dept: "Statistics",           degree: "B.Sc. (Honours) Statistics" },
    { dept: "Physics",              degree: "B.Sc. (Honours) Physics" },
    { dept: "Chemistry",            degree: "B.Sc. (Honours) Chemistry" },
    { dept: "Electronics",          degree: "B.Sc. (Honours) Electronics" },
    { dept: "Biochemistry",         degree: "B.Sc. (Honours) Biochemistry" },
    { dept: "Botany",               degree: "B.Sc. (Honours) Botany" },
    { dept: "Zoology",              degree: "B.Sc. (Honours) Zoology" },
    { dept: "Biological Sciences",  degree: "B.Sc. (Honours) Biological Sciences" },
    { dept: "Life Sciences",        degree: "B.Sc. (Programme) Life Science" }
  ],

  /* Paste Even Semester (2, 4, 6) Google Drive PDF links here when available */
  TIMETABLE_LINKS: {
    "Commerce (Honours)": {
      1: { A: "https://drive.google.com/file/d/1K_HzuchMSE74kyHpxYlcFbso52WHIxOh/view?usp=drive_link", B: "https://drive.google.com/file/d/13XE23RnjRix63ncJUsuJQmiz_nEWH5n3/view?usp=drive_link" },
      2: "",
      3: { A: "https://drive.google.com/file/d/1AWGTyhK7NYmbRL6FADO0DwQqmeQTbbGa/view?usp=drive_link", B: "https://drive.google.com/file/d/1XE3bOdxeOOXTHTd-OMTsxMESuqOgyVGf/view?usp=drive_link" },
      4: "",
      5: { A: "https://drive.google.com/file/d/1WdM4GxH69_rfAkRwAGG93nhKSu5n3gyj/view?usp=drive_link", B: "https://drive.google.com/file/d/1PeePieolBru9_NfPV7gWlHvtLO_dRhUs/view?usp=drive_link" },
      6: "",
      7: "https://drive.google.com/file/d/1MTzsdfgQwyxNqOrk2goE-0eji4N1hUCz/view?usp=drivesdk"
    },
    "Commerce (Programme)": {
      1: { A: "https://drive.google.com/file/d/1utdd49gEkqSq1EI2ARa4-cbZQhEaYGNL/view?usp=drive_link", B: "https://drive.google.com/file/d/1JSoBFmZOOxc03cJg3xAXQK0z6fhRyqZK/view?usp=drive_link" },
      2: "",
      3: { A: "https://drive.google.com/file/d/1ahW-Ebm2u_w3spxZch4SI6433ZvH74W/view?usp=drive_link", B: "https://drive.google.com/file/d/1XslSx9o-FklM4feok6gOZ3o-LB_vAm0A/view?usp=drive_link" },
      4: "",
      5: { A: "https://drive.google.com/file/d/1unBGUR0wKqWmub_iEnsWjqhrRyb1NbOB/view?usp=drive_link", B: "https://drive.google.com/file/d/1wJgODyLl7_LYCW-OkqOp7MK-Jcqp6Pch/view?usp=drive_link" },
      6: ""
    },
    "Mathematics": {
      1: { A: "https://drive.google.com/file/d/1BN9muBz_NaRDM9Uczi64trhummDJKthR/view?usp=drive_link", B: "https://drive.google.com/file/d/1ZWAaDrE3jOljxIrpPKotXi77F-nc0Nay/view?usp=drive_link" },
      2: "",
      3: { A: "https://drive.google.com/file/d/1HBWJaZPl2FJ0IAb6Ee1NjaqezL6oFm5b/view?usp=drive_link", B: "https://drive.google.com/file/d/1f4fjCKyHFP4G58zxZO3IJt87lPHMWa0M/view?usp=drive_link" },
      4: "",
      5: { A: "https://drive.google.com/file/d/1ebVBx5qLpZuRq3Iz18xPsWPwOnQDQ-00/view?usp=drive_link", B: "https://drive.google.com/file/d/1zFMVyoHeg_EfOOj0jL1TV-bKw_Sd3ypN/view?usp=drive_link" },
      6: "",
      7: { A: "https://drive.google.com/file/d/1A4dOq7Eo_0m5Dbo26BstDmKyrWsSh1Ps/view?usp=drive_link" }
    },
    "Chemistry": {
      1: { A: "https://drive.google.com/file/d/1VVuL4S7bzt4IHf1RhWfVzvoJyM2J6A73/view?usp=drive_link", B: "https://drive.google.com/file/d/1JJ5EdIHc9lBJIi98dSJjR3i21AIrgTFN/view?usp=drive_link" },
      2: "",
      3: "https://drive.google.com/file/d/1Vhe0U4J2chnWlLoKsZFy0X8EpeIyZWFa/view?usp=drivesdk",
      4: "",
      5: "https://drive.google.com/file/d/1oGH-VSq9LDmfaLaZR48-9vQ7g97_ZTIn/view?usp=drivesdk",
      6: "",
      7: "https://drive.google.com/file/d/1CrQYH4Xtsl6fFFZNtjcSPssDyrmW9n-5/view?usp=drivesdk"
    },
    "Life Sciences": {
      1: { A: "https://drive.google.com/file/d/13EYLLvVVvVZeho5cQd3zUxaGIetPIUQ3/view?usp=drive_link", B: "https://drive.google.com/file/d/1ZUVzkjawO8X29r5lMWAhIjNa55Lc9dDy/view?usp=drive_link" },
      2: "",
      3: { A: "https://drive.google.com/file/d/1bGtQJhWEaJcflW838N6zTfIi9C5OXdEM/view?usp=drive_link", B: "https://drive.google.com/file/d/1zK6J8OKRf0Kr32XRUvKt-yJCWpFp07cc/view?usp=drive_link" },
      4: "",
      5: { A: "https://drive.google.com/file/d/1OSVz0_BFo9MZnf3QfSw099Wsg9OqBfQ6/view?usp=drive_link", B: "https://drive.google.com/file/d/15AXSyecZ9MoGAQA0yydLYcSaQahRrKq5/view?usp=drive_link" },
      6: "",
      7: "https://drive.google.com/file/d/1-eXxCflsIdNokkE2SYnr8UjtZn6eI2Gy/view?usp=drivesdk"
    },
    "Economics": {
      1: "https://drive.google.com/file/d/1MgMm2fJnByGG4RSd1Yr7udn19WTrDQ2P/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1pT2lYIKNQe7PY21kueOZFD-PyEEy97Hk/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1vM05HbAIwNkpT1_i8jRa-xS_Es7XmjAB/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1ft0vzilyRouomjsowUo4qdZYgU0TAicE/view?usp=drivesdk"
    },
    "English": {
      1: "https://drive.google.com/file/d/1ctSm90_XchfDzXQsGTCXFZdU3XL0CFoL/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1UDIv6tFM7n848vgTbC9ZvEDVhFywShtx/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1AzT6Lx8H09IsrMv4dufstu6CZGXlMhX0/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1mmjLVTkP7iHi5UqOoLMOyGVxQHqUydvF/view?usp=drivesdk"
    },
    "History": {
      1: "https://drive.google.com/file/d/1tg9Vfsig3A26UIdnzewZJMrs7u-zkOgd/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1ZdC5bYWZhCVL5G7tEy0BSqajGyG01CNr/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1tWKhijMBSeTmrQwGYPSW45uwXQwBRG7J/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1pgYkzA7Ys7_7pE0mSJ55LaRSrIRK9SRz/view?usp=drivesdk"
    },
    "Political Science": {
      1: "https://drive.google.com/file/d/11e2_maZhGP4iAmU90mCf8qc2ExV8F6eA/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1MvEJJdco2smWacI4JqTh_hsIbRk5G6x9/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1lbKlZR7FlN4kQJCXwrwztYn66uPv2_ak/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1n0H9LERwzhppgySl3PGldR_B9PZQwFPS/view?usp=drivesdk"
    },
    "Sociology": {
      1: "https://drive.google.com/file/d/1l_jYc8u9ummLzm1Bsxb4K_J9GYRS8pV1/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1O3zjZJLxxP-L9fphYla8jtgXbIheziVg/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1Kbtmc0zmAfp9uFQp0ehPlFGrRcn48ofU/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1nx3adYy33IeJa7OiOdggq4alJ5PvBxED/view?usp=drivesdk"
    },
    "Hindi": {
      1: "https://drive.google.com/file/d/1X0eHNKCv6pZsREpQE6Jb66B_FZjORM8n/view?usp=drive_link", 2: "",
      3: "https://drive.google.com/file/d/16c4tYyZVhBV3tj750Y8nxVulf1xvxxqT/view?usp=drive_link", 4: "",
      5: "https://drive.google.com/file/d/10fE3UECPlNZbYgniKVEFT8MrmfFV-lks/view?usp=drive_link", 6: "",
      7: "https://drive.google.com/file/d/1HRKU7MsahyN1FqsuHBKVNiv0--xw-FyX/view?usp=drive_link"
    },
    "Sanskrit": {
      1: "https://drive.google.com/file/d/14z5U-507X6LQrM0Aoffb0Dcyez-mqfGD/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1lmTCiIPU3n-yh4QR_iobVhEbhp_neiVV/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1SrblB5Jh-VwiN7HbZrFirwKDL9vJFHgW/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1NbxGH0quT3HiTNlaq9pkxoERJ3wkG3DF/view?usp=drivesdk"
    },
    "B.A. Programme": { 1: "", 2: "", 3: "", 4: "", 5: "", 6: "" },
    "Statistics": {
      1: "https://drive.google.com/file/d/1Mko-jMoQfvqWkaanBavxdO-nLj2TYeHJ/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1rCFqT-SOTF3SJ8JtgQtuTZgb-ToN3CdB/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1s69Nxi9XLZR4vGSbuaaVifLYORdkZXvN/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/15ZN6ry5aXAGIQX1JT7uZRBTNjDph544o/view?usp=drivesdk"
    },
    "Physics": {
      1: "https://drive.google.com/file/d/1-WKRmXZ5DfFwbXsXefvDVmFJiumFw_wx/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1L846SGZCHJ9uOlyLba42YVSpJIXF1zsX/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1iM58q6FBSC8fQmqMsb4IPcCfBPOaswjD/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1Kxj5oYpbUuATIWWWNg8B25hAvEjWZr3F/view?usp=drivesdk"
    },
    "Electronics": {
      1: "https://drive.google.com/file/d/16EVnnsIDYPaXcB6XOfgB1XVeCxIf12yA/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1mKSEDH45W3EiLZM2x_GzMuyjBOUE0F-O/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1A08KHu0yjJ3XzC9EC5bt0eQLgONnmlt_/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1PyzLSntBpR-BH3A8LQuxfPbZoHnkW9uE/view?usp=drivesdk"
    },
    "Biochemistry": {
      1: "https://drive.google.com/file/d/1pzlhJjjn5Wt_4buH4_Y9LMlgTX7xiy6q/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/18f3KmZMG_kFe1iRE2FidjdphNuSB9uba/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1uPvYCDXDxdy1so8P0WO4YMweobgkVdnk/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1qNPBjdxKMQJE2l1aSYXn04KfaaWo5NYX/view?usp=drivesdk"
    },
    "Botany": {
      1: "https://drive.google.com/file/d/1VgyPlhvVOst7hrKO1dxXi5F_8SQaWpou/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1JCVjMkG5Fs7VawD0qx5TSs6luzGYdeJL/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1SQPDouPJHc0SxnlAdaHVTbuusniw9Nta/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1loUVgQF4FN8S0klQb1EDo6xwdb4gtl_g/view?usp=drivesdk"
    },
    "Zoology": {
      1: "https://drive.google.com/file/d/11fQavnjHH_w-pEeJGHaERI89jhfFY4VQ/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1knceunfBa_IffXKCg4-ESOXBb6vqW-Se/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1QNn48Ax2zQdbAXA0c6XLe3j2sy7M3vf-/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1TY6_tSYF0UD4ramcINnj354btj6IQej5/view?usp=drivesdk"
    },
    "Biological Sciences": {
      1: "https://drive.google.com/file/d/1wJnxDax3Hm73ej9FDv-X-jaDWCRv1vA-/view?usp=drivesdk", 2: "",
      3: "https://drive.google.com/file/d/1gcR7gJLP2ZQ0TBKR0AWHyIH4DwJ4eIGT/view?usp=drivesdk", 4: "",
      5: "https://drive.google.com/file/d/1KgnbXYWhmCPdM75P3CZ7GBT9kJAfJUof/view?usp=drivesdk", 6: "",
      7: "https://drive.google.com/file/d/1tWErB3pxejA0bwtnDbI1wfmWG8e4F4cN/view?usp=drivesdk"
    }
  },

  MASTER_TIMETABLE: [
    /* 1. B.A. (Hons.) Economics */
    { course: "B.A. (Hons.) Economics", semester: 2, type: "DSC", subject: "Introductory Macroeconomics", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Economics", semester: 2, type: "DSC", subject: "Intermediate Statistics for Economics", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Economics", semester: 2, type: "DSC", subject: "Intermediate Mathematical Methods for Economics", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Economics", semester: 4, type: "DSC", subject: "Intermediate Microeconomics II : Market, Government and Welfare", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Economics", semester: 4, type: "DSC", subject: "Intermediate Macroeconomics II : Policy Issues", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Economics", semester: 4, type: "DSC", subject: "Introductory Econometrics", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Economics", semester: 4, type: "DSE", subject: "Public Economics", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Economics", semester: 4, type: "DSE", subject: "Money & Financial Markets", day: "", time: "", room: "", teacher: "" },

    /* 2. B.Com. (Hons.) */
    { course: "B.Com. (Hons.)", semester: 2, type: "DSC", subject: "Corporate Accounting", day: "", time: "", room: "", teacher: "" },
    { course: "B.Com. (Hons.)", semester: 2, type: "DSC", subject: "Company Laws", day: "", time: "", room: "", teacher: "" },
    { course: "B.Com. (Hons.)", semester: 2, type: "DSC", subject: "Human Resource Management", day: "", time: "", room: "", teacher: "" },
    { course: "B.Com. (Hons.)", semester: 4, type: "DSC", subject: "Business Statistics", day: "", time: "", room: "", teacher: "" },
    { course: "B.Com. (Hons.)", semester: 4, type: "DSC", subject: "Cost Accounting", day: "", time: "", room: "", teacher: "" },
    { course: "B.Com. (Hons.)", semester: 4, type: "DSC", subject: "International Business", day: "", time: "", room: "", teacher: "" },
    { course: "B.Com. (Hons.)", semester: 4, type: "DSE", subject: "Investment Management", day: "", time: "", room: "", teacher: "" },

    /* 3. B.Com. (Programme) */
    { course: "B.Com. (Programme)", semester: 2, type: "DSC", subject: "Corporate Accounting", day: "", time: "", room: "", teacher: "" },
    { course: "B.Com. (Programme)", semester: 2, type: "DSC", subject: "Company Law", day: "", time: "", room: "", teacher: "" },
    { course: "B.Com. (Programme)", semester: 2, type: "DSC", subject: "Human Resource Management", day: "", time: "", room: "", teacher: "" },
    { course: "B.Com. (Programme)", semester: 4, type: "DSC", subject: "Entrepreneurship and New Venture Planning", day: "", time: "", room: "", teacher: "" },
    { course: "B.Com. (Programme)", semester: 4, type: "DSC", subject: "Cost Accounting", day: "", time: "", room: "", teacher: "" },
    { course: "B.Com. (Programme)", semester: 4, type: "DSC", subject: "International Business", day: "", time: "", room: "", teacher: "" },

    /* 4. B.Sc. (Hons.) Mathematics */
    { course: "B.Sc. (Hons.) Mathematics", semester: 2, type: "DSC", subject: "Linear Algebra", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Mathematics", semester: 2, type: "DSC", subject: "Calculus", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Mathematics", semester: 2, type: "DSC", subject: "Ordinary Differential Equations", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Mathematics", semester: 4, type: "DSC", subject: "Sequence and Series", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Mathematics", semester: 4, type: "DSC", subject: "Multivariate Calculus", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Mathematics", semester: 4, type: "DSC", subject: "Numerical Analysis", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Mathematics", semester: 4, type: "DSE", subject: "Mathematical Modelling", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Mathematics", semester: 4, type: "DSE", subject: "Mechanics", day: "", time: "", room: "", teacher: "" },

    /* 5. B.Sc. (Hons.) Physics */
    { course: "B.Sc. (Hons.) Physics", semester: 2, type: "DSC", subject: "Mathematical Physics II", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Physics", semester: 2, type: "DSC", subject: "Electricity and Magnetism", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Physics", semester: 2, type: "DSC", subject: "Electrical Circuit Analysis", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Physics", semester: 4, type: "DSC", subject: "Modern Physics", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Physics", semester: 4, type: "DSC", subject: "Thermal Physics", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Physics", semester: 4, type: "DSC", subject: "Analog Electronics", day: "", time: "", room: "", teacher: "" },

    /* 6. B.A. (Hons.) Sociology */
    { course: "B.A. (Hons.) Sociology", semester: 2, type: "DSC", subject: "Sociological Perspectives", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Sociology", semester: 2, type: "DSC", subject: "Social Stratification", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Sociology", semester: 2, type: "DSC", subject: "Families and Intimacies", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Sociology", semester: 4, type: "DSC", subject: "Sociological Thinkers - I", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Sociology", semester: 4, type: "DSC", subject: "Economic Sociology", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Sociology", semester: 4, type: "DSC", subject: "Sociology of Gender", day: "", time: "", room: "", teacher: "" },

    /* 7. B.A. (Hons.) Political Science */
    { course: "B.A. (Hons.) Political Science", semester: 2, type: "DSC", subject: "Introduction to International Relations (IIR)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Political Science", semester: 2, type: "DSC", subject: "Perspectives on Public Administration (PPA)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Political Science", semester: 2, type: "DSC", subject: "Methods and Approaches in Comparative Political Analysis (MACPA)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Political Science", semester: 4, type: "DSC", subject: "Concepts in Comparative Political Analysis (CCPA)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Political Science", semester: 4, type: "DSC", subject: "Global Politics (GP)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Political Science", semester: 4, type: "DSC", subject: "Public Administration in India (PAI)", day: "", time: "", room: "", teacher: "" },

    /* 8. B.A. (Hons.) History */
    { course: "B.A. (Hons.) History", semester: 2, type: "DSC", subject: "History of India-II (C.300 To 750 CE)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) History", semester: 2, type: "DSC", subject: "Social Formations and Cultural Patterns of the Ancient and Medieval World-II", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) History", semester: 2, type: "DSC", subject: "History of the USA : Reconstruction To New Age Politics", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) History", semester: 4, type: "DSC", subject: "History of India-IV (C. 1200 To 1500 CE)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) History", semester: 4, type: "DSC", subject: "Rise of The Modern West - II", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) History", semester: 4, type: "DSC", subject: "History of Modern Japan (c. 1868 To 1950 CE)", day: "", time: "", room: "", teacher: "" },

    /* 9. B.A. (Hons.) English */
    { course: "B.A. (Hons.) English", semester: 2, type: "DSC", subject: "14th to 17th Century", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) English", semester: 2, type: "DSC", subject: "16th and 17th Century Drama", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) English", semester: 2, type: "DSC", subject: "18th Century Literature", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) English", semester: 4, type: "DSC", subject: "American Literature", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) English", semester: 4, type: "DSC", subject: "Indian Writing in English", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) English", semester: 4, type: "DSC", subject: "Indian Writing in English Translation", day: "", time: "", room: "", teacher: "" },

    /* 10. B.A. (Hons.) Hindi */
    { course: "B.A. (Hons.) Hindi", semester: 2, type: "DSC", subject: "हिंदी कविता : सगुण भक्तिकाव्य एवं रीतिकालीन काव्य", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Hindi", semester: 2, type: "DSC", subject: "हिंदी साहित्य का इतिहास (आधुनिक काल)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Hindi", semester: 2, type: "DSC", subject: "हिंदी निबंध एवं अन्य गद्य विधाएँ", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Hindi", semester: 4, type: "DSC", subject: "भारतीय काव्यशास्त्र", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Hindi", semester: 4, type: "DSC", subject: "आधुनिक हिंदी कविता (छायावाद तक)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Hindi", semester: 4, type: "DSC", subject: "हिंदी उपन्यास", day: "", time: "", room: "", teacher: "" },

    /* 11. B.A. (Hons.) Sanskrit */
    { course: "B.A. (Hons.) Sanskrit", semester: 2, type: "DSC", subject: "Classical Sanskrit Literature: Prose", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Sanskrit", semester: 2, type: "DSC", subject: "Sanskrit Epics", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Sanskrit", semester: 2, type: "DSC", subject: "Critical Survey of Śāstric Literature", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Sanskrit", semester: 4, type: "DSC", subject: "Modern Sanskrit Literature", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Sanskrit", semester: 4, type: "DSC", subject: "Sanskrit and World Literature", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Hons.) Sanskrit", semester: 4, type: "DSC", subject: "Indian Epigraphy II", day: "", time: "", room: "", teacher: "" },

    /* 12. B.Sc. (Hons.) Chemistry */
    { course: "B.Sc. (Hons.) Chemistry", semester: 2, type: "DSC", subject: "Chemistry of s- and p-Block Elements", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Chemistry", semester: 2, type: "DSC", subject: "Haloalkanes, haloarenes, Alcohol, Phenols, Ethers, and Epoxide", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Chemistry", semester: 2, type: "DSC", subject: "Thermodynamics and its applications", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Chemistry", semester: 4, type: "DSC", subject: "Coordination Chemistry and Reaction Mechanism", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Chemistry", semester: 4, type: "DSC", subject: "Carbohydrates, Lipids, and Heterocyclic Compounds", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Chemistry", semester: 4, type: "DSC", subject: "Electrochemical cells, chemical kinetics and catalysis", day: "", time: "", room: "", teacher: "" },

    /* 13. B.Sc. (Hons.) Botany */
    { course: "B.Sc. (Hons.) Botany", semester: 2, type: "DSC", subject: "Microbiology and Plant Microbes Interaction", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Botany", semester: 2, type: "DSC", subject: "Plant Resource Utilization", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Botany", semester: 2, type: "DSC", subject: "Plant Systematics", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Botany", semester: 4, type: "DSC", subject: "Mycology and Phytopathology", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Botany", semester: 4, type: "DSC", subject: "Ecology and Conservation", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Botany", semester: 4, type: "DSC", subject: "Dev. Bio. Of Angiosperms: Form, Anatomy & Function", day: "", time: "", room: "", teacher: "" },

    /* 14. B.Sc. (Hons.) Zoology */
    { course: "B.Sc. (Hons.) Zoology", semester: 2, type: "DSC", subject: "Non-chordata : Coelomates", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Zoology", semester: 2, type: "DSC", subject: "Fundamentals of Biomolecules", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Zoology", semester: 2, type: "DSC", subject: "Human Physiology: Control and Coordination Systems", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Zoology", semester: 4, type: "DSC", subject: "Comparative Anatomy of Vertebrates", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Zoology", semester: 4, type: "DSC", subject: "Development Biology", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Zoology", semester: 4, type: "DSC", subject: "Animal Behaviour", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Zoology", semester: 4, type: "DSE", subject: "Cell Growth and Regulation", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Zoology", semester: 4, type: "DSE", subject: "Parasitology", day: "", time: "", room: "", teacher: "" },

    /* 15. B.Sc. (Programme) Life Science */
    { course: "B.Sc. (Programme) Life Science", semester: 2, type: "DSC", subject: "Chemical Bonding and Elements in Biological Systems", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Programme) Life Science", semester: 2, type: "DSC", subject: "Genetics and Molecular Biology", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Programme) Life Science", semester: 2, type: "DSC", subject: "Cell and Developmental Biology of Animals", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Programme) Life Science", semester: 4, type: "DSC", subject: "Ecology and Evolution", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Programme) Life Science", semester: 4, type: "DSC", subject: "Chemistry of Carboxylic Acids & their Derivatives, Amines and Heterocycles", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Programme) Life Science", semester: 4, type: "DSC", subject: "Fundamentals of Human Physiology", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Programme) Life Science", semester: 4, type: "DSE", subject: "Parasitology", day: "", time: "", room: "", teacher: "" },

    /* 16. B.Sc. (Hons.) Statistics */
    { course: "B.Sc. (Hons.) Statistics", semester: 2, type: "DSC", subject: "Theory of Probability Distribution", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Statistics", semester: 2, type: "DSC", subject: "Applied Statistics I", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Statistics", semester: 2, type: "DSC", subject: "Algebra for Statistics", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Statistics", semester: 4, type: "DSC", subject: "Sampling Distributions", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Statistics", semester: 4, type: "DSC", subject: "Total Quality Management", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Statistics", semester: 4, type: "DSC", subject: "Time Series Analysis", day: "", time: "", room: "", teacher: "" },

    /* 17. B.Sc. (Hons.) Electronics */
    { course: "B.Sc. (Hons.) Electronics", semester: 2, type: "DSC", subject: "Basic Instrumentation & Measurement Techniques", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Electronics", semester: 2, type: "DSC", subject: "Digital Electronics", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Electronics", semester: 2, type: "DSC", subject: "Analog Electronics-I", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Electronics", semester: 4, type: "DSC", subject: "Electrical Technology", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Electronics", semester: 4, type: "DSC", subject: "Microprocessor", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Electronics", semester: 4, type: "DSC", subject: "Principal of Communication Systems", day: "", time: "", room: "", teacher: "" },

    /* 18. B.Sc. (Hons.) Biochemistry */
    { course: "B.Sc. (Hons.) Biochemistry", semester: 2, type: "DSC", subject: "Enzymes", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Biochemistry", semester: 2, type: "DSC", subject: "Metabolism of Carbohydrates", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Biochemistry", semester: 2, type: "DSC", subject: "Basic Concepts of Cell Biology", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Biochemistry", semester: 4, type: "DSC", subject: "Metabolism of Amino Acids and Nucleotides", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Biochemistry", semester: 4, type: "DSC", subject: "Hormones: Biochemistry and Function", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Biochemistry", semester: 4, type: "DSC", subject: "Gene Organization, Replication and Repair", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Biochemistry", semester: 4, type: "DSE", subject: "Nutritional Biochemistry", day: "", time: "", room: "", teacher: "" },

    /* 19. B.Sc. (Hons.) Biological Sciences */
    { course: "B.Sc. (Hons.) Biological Sciences", semester: 2, type: "DSC", subject: "Cell Biology", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Biological Sciences", semester: 2, type: "DSC", subject: "Diversity in Life forms- II", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Biological Sciences", semester: 2, type: "DSC", subject: "Chemical Energetics, ionic equilibria and nanomaterials", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Biological Sciences", semester: 4, type: "DSC", subject: "Metabolism and integration", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Biological Sciences", semester: 4, type: "DSC", subject: "Animal Physiology", day: "", time: "", room: "", teacher: "" },
    { course: "B.Sc. (Hons.) Biological Sciences", semester: 4, type: "DSC", subject: "Plant Physiology", day: "", time: "", room: "", teacher: "" },

    /* 20. B.A. (Programme) */
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "Introductory Macroeconomics (Economics)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "Basic Statistics for Economics (Economics Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "16th & 17th Century English Drama (English)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "18th Century Literature (English Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "हिंदी कविता (मध्य काल और आधुनिक काल) (Hindi)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "हिंदी का मौखिक साहित्य और उसकी परंपरा (Hindi Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "History of India: 300 CE to 1200 CE (History)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "Medieval Societies: Global Perspectives (History Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "Indian Government and Politics (Political Science)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "Sanskrit Prose (Sanskrit)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "Sanskrit Drama (Sanskrit Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "Sociology of India (Sociology)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "Elementary Linear Algebra (Mathematics)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 2, type: "DSC", subject: "Statistical Methods (Statistics)", day: "", time: "", room: "", teacher: "" },

    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "Intermediate Macroeconomics I (Economics)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "Basic Econometrics (Economics Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "Indian Writing in English (English)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "Indian Writing in English Translation (English Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "अन्य गद्य विधाएँ (Hindi)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "किसी एक साहित्यकार का अध्ययन : भारतेन्दु हरिश्चन्द्र (Hindi Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "History of India c. 1550 – 1700 (History)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "Cultural Transformations in Early Modern Europe - II (History Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "Comparative Government and Politics (Political Science)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "Dharmashastra Studies (Sanskrit)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "Readings from Vedas (Sanskrit Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "Post-Classical Sociological Thinkers (Sociology)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "Abstract Algebra (Mathematics)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 4, type: "DSC", subject: "Elements of Statistical Inference (Statistics)", day: "", time: "", room: "", teacher: "" },

    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "Indian Growth and Development (Economics)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "Intermediate Macroeconomics II: Policy Issues (Economics Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "Women's Writing (English)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "Literature and Disability (English Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "साहित्य चिंतन (Hindi)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "विमर्श की सामाजिकता और हिंदी साहित्य (Hindi Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "History of India 1858 – 1947 (History)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "History of Europe: 1870 – 1945 (History Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "Perspectives on Public Administration (Political Science)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "Sanskrit Literature: Katha Kavya (Sanskrit)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "Indian Aesthetics (Sanskrit Major)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "Sociological Research - II (Sociology)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "Probability and Statistics (Mathematics)", day: "", time: "", room: "", teacher: "" },
    { course: "B.A. (Programme)", semester: 6, type: "DSC", subject: "Survey Sampling (Statistics)", day: "", time: "", room: "", teacher: "" },

    /* GE Pool */
    { course: "ALL", semester: "ALL", type: "GE", subject: "Molecules of Life", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Biofertilizer", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Atomic Structure and Chemical Bonding", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Business Organisation", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Principles of Microeconomics - I", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Hindi Cinema or Uska Adhyan", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Delhi Through the Ages : The Making of its Early Modern History", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Fundamentals of Calculus", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Mechanics", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Nationalism in India", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Sociology and Everyday Life", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Basic Statistics for Economics", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "GE", subject: "Fitness and Wellness", day: "", time: "", room: "", teacher: "" },

    /* SEC Pool */
    { course: "ALL", semester: "ALL", type: "SEC", subject: "Essential Food Nutrients", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "SEC", subject: "Personality Development and Communication", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "SEC", subject: "Museum and Museology", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "SEC", subject: "Programming using Python", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "SEC", subject: "Political Leadership and Communication", day: "", time: "", room: "", teacher: "" },

    /* VAC Pool */
    { course: "ALL", semester: "ALL", type: "VAC", subject: "Ayurveda and Nutrition", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "VAC", subject: "भारतीय भक्ति परम्परा और मानव मूल्य", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "VAC", subject: "Constitutional Values and Fundamental Duties", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "VAC", subject: "Digital Empowerment", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "VAC", subject: "Ethics and Culture", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "VAC", subject: "Financial Literacy", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "VAC", subject: "The Art of Being Happy", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "VAC", subject: "Vedic Mathematics - I", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "VAC", subject: "Yoga Philosophy and Practice", day: "", time: "", room: "", teacher: "" },

    /* AEC Pool */
    { course: "ALL", semester: "ALL", type: "AEC", subject: "Environmental Science: Theory into Practice - I", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "Environmental Science: Theory into Practice - II", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC: हिंदी भाषा: सम्प्रेषण और संचार (हिंदी क)", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC: हिंदी औपचारिक लेखन (हिंदी ख)", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC: सोशल मीडिया और ब्लॉग लेखन (हिंदी ग)", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC: Hindi D (Special Course)", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC: Hindi E अनिवार्य हिंदी पाठ्यक्रम", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC: Sanskrit A : Advance Neeti Literature in Sanskrit", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC: Sanskrit B : Introductory Upanishad and Geeta", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC: Sanskrit C : Introduction to Sanskrit Language", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC (A): Translation and Interpretation in Tamil", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC (B): Basic Tamil", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC (A): Translation and Interpretation in Telugu", day: "", time: "", room: "", teacher: "" },
    { course: "ALL", semester: "ALL", type: "AEC", subject: "AEC (B): Basic Telugu", day: "", time: "", room: "", teacher: "" }
  ],

  normalizeCourse: function (str) {
    return String(str || '').toLowerCase().replace(/honours/g, 'hons').replace(/programme/g, 'prog').replace(/[^a-z0-9]/g, '');
  },

  resolveMasterCourse: function (rawCourse) {
    if (!rawCourse) return '';
    var target = this.normalizeCourse(rawCourse);
    for (var i = 0; i < this.MASTER_TIMETABLE.length; i++) {
      var c = this.MASTER_TIMETABLE[i].course;
      if (c !== 'ALL' && this.normalizeCourse(c) === target) return c;
    }
    return rawCourse;
  }
};