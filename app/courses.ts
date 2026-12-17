export const groups = [
  "Undergraduate",
  "Postgraduate",
  "Diploma",
  "PG Diploma",
];
export const registration = 1000;
function course(
  group: number,
  name: string,
  fee: number,
  path = "",
  eligible = group % 2 ? "Graduation" : "Class 12",
  exam = group < 2 ? 3000 : 2000,
) {
  const years = [3, 2, 1, 1][group];
  return {
    group,
    name,
    fee,
    path,
    eligible,
    exam,
    years,
    total: (fee + exam) * years + registration,
  };
}
export const courses = [
  course(0, "BA", 10000),
  course(0, "BBA", 18000),
  course(0, "BCA", 20000),
  ...[
    "MA English",
    "MA Political Science",
    "MA Journalism and Mass Communication",
    "MA Education",
    "MA Public Administration",
    "M.Com",
  ].map((n) => course(1, n, 14000)),
  course(1, "M.Sc Mathematics", 24000, "", "Graduation in a relevant field"),
  ...["MCA", "MBA HR", "MBA Marketing", "MBA Operations", "MBA Finance"].map(
    (n) => course(1, n, 30000),
  ),
  course(2, "Business Administration", 16000, "BBA"),
  course(2, "Computer Application (DCA)", 20000, "BCA", "Class 12", 3000),
  course(2, "Arts & Humanities", 12000, "BA"),
  course(2, "Journalism and Mass Communication", 12000, "BJMC"),
  course(2, "Commerce & Business Studies", 12000, "B.Com"),
  course(
    2,
    "Basic Science (PCB / PCM / ZBC)",
    18000,
    "B.Sc (PCB / PCM / ZBC)",
    "Class 12 Science",
  ),
  course(3, "Economics", 16000, "MA Economics"),
  course(
    3,
    "Administration and Public Policy",
    16000,
    "MA Public Administration",
  ),
  course(3, "English Literature and Linguistic Studies", 16000, "MA English"),
  course(3, "Historical Studies", 16000, "MA History"),
  course(3, "Political Studies", 16000, "MA Political Science"),
  course(3, "Sociological Studies", 16000, "MA Sociology"),
  course(3, "Accounts and Finance", 18000, "M.Com"),
  course(3, "Business Management", 24000, "MBA"),
  course(
    3,
    "Science (Mathematics / Physics / Chemistry)",
    24000,
    "M.Sc in the same field",
    "Graduation in a relevant field",
  ),
  course(3, "Computer Applications (PGDCA)", 21000, "MCA", "Graduation", 3000),
  course(3, "Journalism and Mass Communication", 16000, "MA JMC"),
  course(3, "Education", 16000, "MA Education"),
];
export const curriculum = [
  "Management Information System,Problem Solving Using C,Mathematics I,Financial Accounting,English Communication,Fundamentals of Computer System and Office Automation,Problem Solving Using C Lab",
  "System Analysis & Design,C++ & Data Structure,Ordinary Differential Equations,Fundamentals of Electronics,Creative Writing,Logical Reasoning,C++ & Data Structure Lab",
  "Computer Organization,Operating System,Integral Calculus,Personality Development,Environmental Education,Computer Based Numerical Methods,Operating System Lab",
  "Analysis and Design of Algorithms,Object Oriented Programming with Java,Matrix Theory,Database Management System,Basic Knowledge of English Grammar,Understanding India,Object Oriented Programming with Java Lab",
  "Software Engineering,Computer Networks,Theory of Computation,Perspective of Physics,Basic Abstract & Linear Algebra,Software Engineering Lab",
  "IoT & Cloud Computing,Machine Learning Using Python,Discrete Mathematics,Concepts of Physics,Machine Learning Using Python Lab,Internship",
];
export const money = (n: number) => "₹" + n.toLocaleString("en-IN");
