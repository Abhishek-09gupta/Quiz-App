// ===========================
//  DevQuiz — questions.js
// ===========================

const QUESTIONS = [
  {
    q: "Which programming language is known as the 'mother of all languages'?",
    opts: ["C", "FORTRAN", "COBOL", "Assembly"],
    ans: 0,
    exp: "C influenced nearly every modern programming language and is the foundation for C++, Java, and Python."
  },
  {
    q: "What does HTML stand for?",
    opts: ["HyperText Markup Language", "HyperText Machine Language", "HyperTransfer Markup Language", "High-level Text Markup Language"],
    ans: 0,
    exp: "HTML stands for HyperText Markup Language — the standard language for creating web pages."
  },
  {
    q: "Which data structure operates on a LIFO (Last In, First Out) principle?",
    opts: ["Queue", "Stack", "Linked List", "Heap"],
    ans: 1,
    exp: "A Stack follows LIFO — the last element pushed is the first one popped, like a stack of plates."
  },
  {
    q: "What is the time complexity of binary search?",
    opts: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
    ans: 2,
    exp: "Binary search halves the search space each step, giving O(log n) time complexity."
  },
  {
    q: "Which HTTP method is used to update a resource partially?",
    opts: ["PUT", "POST", "PATCH", "DELETE"],
    ans: 2,
    exp: "PATCH is for partial updates; PUT replaces the entire resource."
  },
  {
    q: "In CSS, which property controls the stacking order of elements?",
    opts: ["position", "display", "z-index", "overflow"],
    ans: 2,
    exp: "z-index determines which element appears on top when elements overlap."
  },
  {
    q: "What does SQL stand for?",
    opts: ["Structured Query Language", "Simple Query Language", "Sequential Query Logic", "Standard Query Layer"],
    ans: 0,
    exp: "SQL — Structured Query Language — is used to manage and query relational databases."
  },
  {
    q: "Which sorting algorithm has the best average-case time complexity?",
    opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"],
    ans: 2,
    exp: "Quick Sort averages O(n log n), optimal among general comparison-based sorting algorithms."
  },
  {
    q: "What is a REST API?",
    opts: ["A database protocol", "An architectural style for web services", "A JavaScript framework", "A CSS methodology"],
    ans: 1,
    exp: "REST (Representational State Transfer) is an architectural style for designing web services using HTTP."
  },
  {
    q: "Which keyword declares a constant in JavaScript?",
    opts: ["var", "let", "const", "static"],
    ans: 2,
    exp: "const declares a block-scoped constant in JavaScript that cannot be reassigned after declaration."
  },
  {
    q: "What does JSON stand for?",
    opts: ["Java Syntax Object Notation", "JavaScript Object Notation", "Just Serialized Object Network", "Joint Structured Object Name"],
    ans: 1,
    exp: "JSON — JavaScript Object Notation — is a lightweight, human-readable data interchange format."
  },
  {
    q: "Which Git command creates and switches to a new branch?",
    opts: ["git branch", "git checkout", "git checkout -b", "git switch"],
    ans: 2,
    exp: "'git checkout -b branch-name' creates and immediately switches to a new branch in one command."
  },
  {
    q: "In React, which hook manages local component state?",
    opts: ["useEffect", "useContext", "useRef", "useState"],
    ans: 3,
    exp: "useState is the primary React hook for adding and managing local state in functional components."
  },
  {
    q: "Which is NOT a valid HTTP status code category?",
    opts: ["2xx Success", "4xx Client Error", "6xx Server Warning", "5xx Server Error"],
    ans: 2,
    exp: "HTTP status codes only go up to 5xx. There is no 6xx category defined in the HTTP specification."
  },
  {
    q: "What is the main purpose of Docker in software development?",
    opts: ["Version control", "Containerizing apps for consistent environments", "Database management", "Load balancing"],
    ans: 1,
    exp: "Docker packages applications and their dependencies into containers so they run identically across any environment."
  }
];
