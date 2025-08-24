const questions = {
    html: [
        { q: "What does HTML stand for?", options: ["Hyperlinks and Text Markup Language", "Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinking Text Management Language"], answer: 1 },
        { q: "Choose correct HTML element for largest heading?", options: ["<h6>", "<h1>", "<heading>", "<head>"], answer: 1 },
        { q: "What is the correct HTML element for inserting a line break?", options: ["<break>", "<br>", "<lb>", "<newline>"], answer: 1 },
        { q: "Which tag is used to display a picture in HTML?", options: ["<picture>", "<img>", "<src>", "<image>"], answer: 1 },
        { q: "Which HTML element is used for creating a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
        { q: "Which attribute is used to provide an alternative text for an image?", options: ["title", "alt", "src", "href"], answer: 1 },
        { q: "Which HTML tag is used to define an unordered list?", options: ["<ul>", "<ol>", "<li>", "<list>"], answer: 0 },
        { q: "Which tag is used to define a table row?", options: ["<td>", "<th>", "<tr>", "<row>"], answer: 2 },
        { q: "Which doctype declaration is correct for HTML5?", options: ["<!DOCTYPE html5>", "<!DOCTYPE HTML PUBLIC>", "<!DOCTYPE html>", "<html>"], answer: 2 },
        { q: "Which element is used to play video files in HTML5?", options: ["<video>", "<media>", "<movie>", "<play>"], answer: 0 }
    ],

    css: [
        { q: "What does CSS stand for?", options: ["Colorful Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"], answer: 2 },
        { q: "Which property changes text color?", options: ["color", "text-color", "background-color", "font-color"], answer: 0 },
        { q: "Which CSS property controls the text size?", options: ["font-style", "text-size", "font-size", "size"], answer: 2 },
        { q: "How do you select an element with id 'demo'?", options: [".demo", "#demo", "demo", "*demo"], answer: 1 },
        { q: "Which property is used to change background color?", options: ["color", "bgcolor", "background-color", "background-style"], answer: 2 },
        { q: "Which CSS property makes text bold?", options: ["font-weight", "font-style", "text-bold", "weight"], answer: 0 },
        { q: "Which property is used to align text center?", options: ["align", "text-align", "center", "font-align"], answer: 1 },
        { q: "Which CSS property controls space between elements?", options: ["margin", "spacing", "padding", "border"], answer: 0 },
        { q: "How do you select all p elements inside a div?", options: ["div + p", "div p", "div.p", "p.div"], answer: 1 },
        { q: "Which property is used for rounded corners?", options: ["corner-radius", "border-style", "border-radius", "radius"], answer: 2 }
    ],

    js: [
        { q: "Which company developed JavaScript?", options: ["Google", "Netscape", "Microsoft", "Apple"], answer: 1 },
        { q: "Which symbol is used for comments in JS?", options: ["//", "/* */", "#", "<!-- -->"], answer: 0 },
        { q: "Which keyword is used to declare a variable in JS?", options: ["var", "let", "const", "All of the above"], answer: 3 },
        { q: "Which operator is used to compare both value and type?", options: ["==", "=", "===", "!="], answer: 2 },
        { q: "Which function displays a message in an alert box?", options: ["alert()", "prompt()", "console.log()", "msg()"], answer: 0 },
        { q: "Which method adds an element at the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0 },
        { q: "What is the correct syntax to write 'Hello' in console?", options: ["print('Hello')", "console.print('Hello')", "console.log('Hello')", "log.console('Hello')"], answer: 2 },
        { q: "Which method removes the last element from an array?", options: ["remove()", "shift()", "pop()", "delete()"], answer: 2 },
        { q: "Which statement is used to stop a loop?", options: ["exit", "break", "return", "stop"], answer: 1 },
        { q: "What is the default value of an uninitialized variable in JS?", options: ["null", "undefined", "0", "false"], answer: 1 }
    ]
};

let currentSubject, currentIndex, score, timer, timeLeft, userAnswers = [],
    username;

function startQuiz(subject) {
    username = document.getElementById("username").value.trim();
    if (!username) {
        alert("Please enter your name");
        return;
    }
    currentSubject = subject;
    currentIndex = 0;
    score = 0;
    userAnswers = [];
    document.getElementById("landingPage").classList.add("hidden");
    document.getElementById("quizPage").classList.remove("hidden");
    document.getElementById("subjectTitle").innerText = subject.toUpperCase() + " Quiz";
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 15;
    document.getElementById("timer").innerText = `Time: ${timeLeft}s`;
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = `Time: ${timeLeft}s`;
        if (timeLeft <= 0) nextQuestion();
    }, 1000);

    let q = questions[currentSubject][currentIndex];
    document.getElementById("questionText").innerText = `${currentIndex + 1}. ${q.q}`;
    let optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    q.options.forEach((opt, i) => {
        let btn = document.createElement("button");
        btn.className = "btn btn-outline-primary option-btn";
        btn.innerText = opt;
        btn.onclick = () => selectAnswer(i);
        if (userAnswers[currentIndex] === i) btn.classList.add("active");
        optionsDiv.appendChild(btn);
    });
}

function selectAnswer(i) {
    userAnswers[currentIndex] = i;
    loadQuestion();
}

function nextQuestion() {
    if (currentIndex < questions[currentSubject].length - 1) {
        currentIndex++;
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function prevQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestion();
    }
}

function finishQuiz() {
    clearInterval(timer);
    score = userAnswers.reduce((acc, ans, i) => acc + (ans === questions[currentSubject][i].answer ? 1 : 0), 0);
    let percentage = ((score / questions[currentSubject].length) * 100).toFixed(2);

    document.getElementById("quizPage").classList.add("hidden");
    document.getElementById("resultPage").classList.remove("hidden");
    document.getElementById("scoreText").innerText = `Your Score: ${score}/${questions[currentSubject].length}`;
    document.getElementById("percentageText").innerText = `Percentage: ${percentage}%`;

    let reviewDiv = document.getElementById("answerReview");
    reviewDiv.innerHTML = "";
    questions[currentSubject].forEach((q, i) => {
        let p = document.createElement("p");
        p.innerHTML = `${i+1}. ${q.q} <br> 
      Your Answer: <span class="${userAnswers[i] === q.answer ? 'text-success' : 'text-danger'}">
      ${q.options[userAnswers[i]] || "Not answered"}</span> | 
      Correct: <b>${q.options[q.answer]}</b>`;
        reviewDiv.appendChild(p);
    });

    saveToLeaderboard(username, score);
}

function retryQuiz() {
    startQuiz(currentSubject);
}

function goHome() {
    document.querySelectorAll(".quiz-box").forEach(div => div.classList.add("hidden"));
    document.getElementById("landingPage").classList.remove("hidden");
}

function saveToLeaderboard(name, score) {
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    leaderboard.push({ name, score });
    leaderboard.sort((a, b) => b.score - a.score);
    if (leaderboard.length > 5) leaderboard = leaderboard.slice(0, 5);
    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}

function showLeaderboard() {
    document.querySelectorAll(".quiz-box").forEach(div => div.classList.add("hidden"));
    document.getElementById("leaderboardPage").classList.remove("hidden");

    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    let list = document.getElementById("leaderboardList");
    list.innerHTML = "";
    leaderboard.forEach((entry, i) => {
        let li = document.createElement("li");
        li.className = "list-group-item";
        li.innerText = `${i+1}. ${entry.name} - ${entry.score}`;
        list.appendChild(li);
    });
}