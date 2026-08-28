
const quizQuestions = [
    {
        q: "Which join matches tuples using equal values for all common attributes and keeps one copy of common columns?",
        options: ["Natural join", "Full outer join", "Cartesian product", "Right outer join"],
        answer: 0,
        explanation: "A natural join automatically matches common attributes and removes duplicate copies of those common columns."
    },
    {
        q: "Which SQL clause lets you specify exactly which common columns should be equated?",
        options: ["HAVING", "USING", "GROUP BY", "ORDER BY"],
        answer: 1,
        explanation: "USING lets you explicitly name the columns used for equality in a join."
    },
    {
        q: "What does the ON condition specify in a join?",
        options: ["How rows are sorted", "Which tuples match", "Which users have access", "How indexes are created"],
        answer: 1,
        explanation: "The ON condition contains the predicate that determines whether tuples from the joined relations match."
    },
    {
        q: "Which join preserves all tuples from the left relation?",
        options: ["Left outer join", "Inner join", "Right outer join", "Natural join only"],
        answer: 0,
        explanation: "A left outer join keeps every tuple from the left relation and adds NULLs where no matching tuple exists on the right."
    },
    {
        q: "Which join can preserve unmatched tuples from both relations?",
        options: ["Inner join", "Natural join", "Full outer join", "Left join"],
        answer: 2,
        explanation: "A full outer join preserves unmatched tuples from both sides and uses NULL values for missing attributes."
    },
    {
        q: "Why are outer joins useful?",
        options: ["They avoid loss of unmatched information", "They remove all NULL values", "They create indexes", "They grant privileges"],
        answer: 0,
        explanation: "Outer joins avoid losing unmatched tuples by adding them to the result with NULL values."
    },
    {
        q: "What is a view?",
        options: ["A physical copy of every table", "A virtual relation defined by a query", "An index", "A transaction log"],
        answer: 1,
        explanation: "A view is a virtual relation made visible to users and defined using a query expression."
    },
    {
        q: "Which statement defines a view?",
        options: ["CREATE TABLE", "CREATE INDEX", "CREATE VIEW", "CREATE ROLE"],
        answer: 2,
        explanation: "The CREATE VIEW statement defines a view using a query expression."
    },
    {
        q: "A view definition primarily saves what?",
        options: ["A query expression", "Only a bitmap index", "A transaction", "A password"],
        answer: 0,
        explanation: "A view definition saves the query expression; it does not simply create a new base relation by evaluating the query."
    },
    {
        q: "What is a materialized view?",
        options: ["A view that is physically stored", "A view with no SELECT clause", "A foreign key", "A role"],
        answer: 0,
        explanation: "Some database systems physically store the result of a view. Such a view is called a materialized view."
    },
    {
        q: "What can happen to a materialized view when underlying relations change?",
        options: ["It becomes out of date", "It becomes a primary key", "It is automatically a role", "It loses all attributes"],
        answer: 0,
        explanation: "Updates to underlying relations can make a materialized view stale, so the view must be maintained."
    },
    {
        q: "Which view characteristic supports easier updates in SQL implementations?",
        options: ["Multiple base relations and aggregates", "One base relation and simple attribute selection", "GROUP BY and HAVING", "DISTINCT with expressions"],
        answer: 1,
        explanation: "The chapter describes simple views as having one database relation in FROM, attribute-only SELECT, no aggregates/DISTINCT, and no GROUP BY/HAVING."
    },
    {
        q: "What does COMMIT do?",
        options: ["Undoes a transaction", "Makes transaction updates permanent", "Creates an index", "Deletes a view"],
        answer: 1,
        explanation: "COMMIT makes the updates performed by the transaction permanent."
    },
    {
        q: "What does ROLLBACK do?",
        options: ["Makes updates permanent", "Undoes updates from the transaction", "Creates a role", "Joins relations"],
        answer: 1,
        explanation: "ROLLBACK undoes the updates performed by statements in the transaction."
    },
    {
        q: "An atomic transaction is one that is:",
        options: ["Partially executed only", "Either fully executed or rolled back", "Always read-only", "Always concurrent"],
        answer: 1,
        explanation: "Atomicity means the transaction is treated as a unit: it either completes fully or is rolled back."
    },
    {
        q: "Which constraint prevents an attribute from containing NULL?",
        options: ["UNIQUE", "CHECK", "NOT NULL", "FOREIGN KEY"],
        answer: 2,
        explanation: "NOT NULL requires an attribute to have a non-NULL value."
    },
    {
        q: "Which constraint identifies tuples uniquely in a relation?",
        options: ["PRIMARY KEY", "CHECK", "VIEW", "INDEX only"],
        answer: 0,
        explanation: "A primary key uniquely identifies tuples in a relation."
    },
    {
        q: "Which statement about UNIQUE is correct according to the chapter?",
        options: ["It always forbids NULL", "It specifies a candidate key and candidate-key attributes may be NULL", "It creates a transaction", "It creates a role"],
        answer: 1,
        explanation: "The chapter states that UNIQUE specifies a candidate key and candidate keys may be NULL, unlike primary keys."
    },
    {
        q: "What does a CHECK clause specify?",
        options: ["A predicate that every tuple must satisfy", "A user privilege", "A join type", "An index name"],
        answer: 0,
        explanation: "CHECK specifies a predicate that must be satisfied by every tuple in the relation."
    },
    {
        q: "What does referential integrity ensure?",
        options: ["Every table has an index", "Foreign-key values correspond to values in the referenced relation", "Every user has a role", "Every query has a view"],
        answer: 1,
        explanation: "Referential integrity ensures that foreign-key values appearing in one relation also appear in the referenced relation's corresponding key."
    },
    {
        q: "Which action can propagate deletion to dependent tuples?",
        options: ["ON DELETE CASCADE", "ON DELETE INDEX", "ON DELETE ROLE", "ON DELETE VIEW"],
        answer: 0,
        explanation: "ON DELETE CASCADE specifies cascading behavior when referenced tuples are deleted."
    },
    {
        q: "Which SQL feature can express a condition the database should always satisfy?",
        options: ["Assertion", "Natural join", "Index", "Role"],
        answer: 0,
        explanation: "An assertion is a predicate expressing a condition that the database should always satisfy."
    },
    {
        q: "Which data type represents a date?",
        options: ["DATE", "BLOB", "CLOB", "ROLE"],
        answer: 0,
        explanation: "DATE stores a year, month and day."
    },
    {
        q: "Which data type represents a period of time?",
        options: ["TIME", "INTERVAL", "TIMESTAMP", "CLOB"],
        answer: 1,
        explanation: "INTERVAL represents a period of time and can be added to date/time/timestamp values."
    },
    {
        q: "What does BLOB stand for?",
        options: ["Binary Large Object", "Basic Logical Object Block", "Binary Link Operation", "Base Level Ordered Buffer"],
        answer: 0,
        explanation: "BLOB means Binary Large Object and is used for large binary data."
    },
    {
        q: "Why is an index useful?",
        options: ["It helps locate tuples efficiently without scanning the whole relation", "It replaces every table", "It grants SELECT", "It performs COMMIT"],
        answer: 0,
        explanation: "An index provides a data structure for finding tuples with a specified attribute value efficiently."
    },
    {
        q: "Which statement creates an index?",
        options: ["CREATE INDEX", "CREATE ROLE", "CREATE VIEW", "CREATE ASSERTION"],
        answer: 0,
        explanation: "The CREATE INDEX statement creates an index on an attribute of a relation."
    },
    {
        q: "Which privilege allows reading or querying a relation?",
        options: ["DELETE", "SELECT", "ALTERATION", "DROP"],
        answer: 1,
        explanation: "SELECT gives read access to a relation or the ability to query using a view."
    },
    {
        q: "Which SQL statement confers authorization?",
        options: ["REVOKE", "GRANT", "ROLLBACK", "COMMIT"],
        answer: 1,
        explanation: "GRANT is used to confer privileges to users, PUBLIC, or roles."
    },
    {
        q: "Which SQL statement removes authorization?",
        options: ["GRANT", "CREATE", "REVOKE", "SELECT"],
        answer: 2,
        explanation: "REVOKE is used to remove privileges from users or roles."
    },
    {
        q: "What is a role used for?",
        options: ["Grouping users by database access/update permissions", "Storing binary objects", "Joining tables", "Creating timestamps"],
        answer: 0,
        explanation: "A role distinguishes users according to what they can access or update and lets privileges be assigned to groups."
    },
    {
        q: "What does WITH GRANT OPTION allow?",
        options: ["The recipient can transfer the privilege", "The recipient can delete the database", "The recipient can create any table", "The recipient can bypass all constraints"],
        answer: 0,
        explanation: "WITH GRANT OPTION allows a privilege recipient to grant that privilege to others."
    }
];

let currentQuestion = 0;
let selectedAnswers = Array(quizQuestions.length).fill(null);
let score = 0;

const quizArea = document.getElementById("quizArea");
const scorePill = document.getElementById("scorePill");
const quizProgress = document.getElementById("quizProgress");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const quizResult = document.getElementById("quizResult");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const reattemptBtn = document.getElementById("reattemptBtn");

function renderQuestion() {
    const item = quizQuestions[currentQuestion];
    const selected = selectedAnswers[currentQuestion];

    quizArea.innerHTML = `
        <div class="question-meta">
            Question ${currentQuestion + 1} of ${quizQuestions.length}
        </div>

        <h4 class="question-title">${item.q}</h4>

        <div class="options">
            ${item.options.map((option, index) => `
                <button
                    type="button"
                    class="option ${selected === index ? "selected" : ""}"
                    data-index="${index}"
                >
                    ${String.fromCharCode(65 + index)}. ${option}
                </button>
            `).join("")}
        </div>

        ${selected !== null ? `
            <div class="explanation">
                <strong>
                    ${selected === item.answer
                        ? "Correct."
                        : `Incorrect. Correct answer: ${String.fromCharCode(65 + item.answer)}. ${item.options[item.answer]}`}
                </strong>
                <div>${item.explanation}</div>
            </div>
        ` : ""}
    `;

    document.querySelectorAll(".option").forEach(button => {
        button.addEventListener("click", () => {
            if (selectedAnswers[currentQuestion] !== null) return;

            const chosen = Number(button.dataset.index);
            selectedAnswers[currentQuestion] = chosen;

            if (chosen === item.answer) {
                score++;
            }

            renderQuestion();
        });
    });

    prevBtn.disabled = currentQuestion === 0;
    nextBtn.textContent =
        currentQuestion === quizQuestions.length - 1
            ? "Finish Quiz"
            : "Next";

    scorePill.textContent = `${score} / ${quizQuestions.length}`;
    quizProgress.style.width =
        `${((currentQuestion + (selected !== null ? 1 : 0)) / quizQuestions.length) * 100}%`;
}

function finishQuiz() {
    const percentage = Math.round((score / quizQuestions.length) * 100);

    let message = "Review the sections and try again.";
    if (percentage >= 85) {
        message = "Excellent preparation. You have a strong grasp of Chapter 4.";
    } else if (percentage >= 65) {
        message = "Good work. Review the missed concepts once more.";
    }

    resultTitle.textContent = `${score} / ${quizQuestions.length} — ${percentage}%`;
    resultText.textContent = message;

    quizResult.classList.remove("hidden");
    quizArea.classList.add("hidden");
    prevBtn.classList.add("hidden");
    nextBtn.classList.add("hidden");

    quizProgress.style.width = "100%";
}

function resetQuiz() {
    currentQuestion = 0;
    selectedAnswers = Array(quizQuestions.length).fill(null);
    score = 0;

    quizResult.classList.add("hidden");
    quizArea.classList.remove("hidden");
    prevBtn.classList.remove("hidden");
    nextBtn.classList.remove("hidden");

    renderQuestion();
}

prevBtn.addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
});

nextBtn.addEventListener("click", () => {
    if (selectedAnswers[currentQuestion] === null) {
        alert("Please select an answer first.");
        return;
    }

    if (currentQuestion === quizQuestions.length - 1) {
        finishQuiz();
        return;
    }

    currentQuestion++;
    renderQuestion();
});

reattemptBtn.addEventListener("click", resetQuiz);


/* ================================
   SIDEBAR / MOBILE MENU
================================ */

const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const overlay = document.getElementById("overlay");

function closeMenu() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
}

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("show");
});

overlay.addEventListener("click", closeMenu);

document.querySelectorAll(".sidebar a").forEach(link => {
    link.addEventListener("click", closeMenu);
});


/* ================================
   ACTIVE SECTION
================================ */

const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll("#chapterNav a");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            navLinks.forEach(link => {
                link.classList.remove("active");

                if (link.getAttribute("href") === `#${entry.target.id}`) {
                    link.classList.add("active");
                }
            });
        });
    },
    {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0
    }
);

sections.forEach(section => observer.observe(section));


/* ================================
   READING PROGRESS
================================ */

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

function updateProgress() {
    const scrollTop = window.scrollY;
    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const percentage =
        documentHeight <= 0
            ? 0
            : Math.min(100, Math.round((scrollTop / documentHeight) * 100));

    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);


/* ================================
   SEARCH
================================ */

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    sections.forEach(section => {
        const text = section.textContent.toLowerCase();

        if (!query || text.includes(query)) {
            section.classList.remove("search-hidden");
        } else {
            section.classList.add("search-hidden");
        }
    });
});


/* ================================
   INITIALIZE
================================ */

renderQuestion();
updateProgress();
