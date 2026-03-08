let currentUser = "";
let currentBookTitle = "";
let libraryBooks = [
    { title: "The First Prophecy", author: "Elder Scribe", content: "The neon glow signaled the beginning of the archives.", comments: [] }
];

// --- AUTH LOGIC ---
function toggleAuth() {
    const lBox = document.getElementById('login-box');
    const sBox = document.getElementById('signup-box');
    lBox.style.display = (lBox.style.display === "none") ? "block" : "none";
    sBox.style.display = (sBox.style.display === "none") ? "block" : "none";
}

function attemptLogin() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    if (!user || !pass) return alert("Credentials required.");

    currentUser = user;
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('main-app').style.display = 'block';
    document.getElementById('user-display').innerText = `Guardian: ${user}`;

    const popup = document.getElementById('welcome-popup');
    popup.style.display = 'flex';
    document.getElementById('welcome-text').innerText = `✨ Welcome, ${user}`;
    renderLibrary();
}

function registerUser() {
    alert("Profile etched! You may now login.");
    toggleAuth();
}

function closePopup() {
    const popup = document.getElementById('welcome-popup');
    popup.style.opacity = "0";
    setTimeout(() => { popup.style.display = 'none'; }, 800);
}

// --- LIBRARY LOGIC ---
function renderLibrary() {
    const grid = document.getElementById('book-grid');
    grid.innerHTML = "";
    libraryBooks.forEach(b => {
        const div = document.createElement('div');
        div.className = 'glass-card';
        div.innerHTML = `<h3>${b.title}</h3><p>By: ${b.author}</p><button onclick="openReader('${b.title}', '${b.author}', \`${b.content}\`)" class="magic-btn">OPEN SCROLL</button>`;
        grid.appendChild(div);
    });
}

function publishBook() {
    const title = document.getElementById('bookTitle').value;
    const content = document.getElementById('bookContent').value;
    if (title && content) {
        libraryBooks.push({ title, author: currentUser, content, comments: [] });
        renderLibrary();
        document.getElementById('bookTitle').value = "";
        document.getElementById('bookContent').value = "";
    }
}

// --- READER & FEEDBACK ---
function openReader(title, author, content) {
    currentBookTitle = title;
    document.getElementById('main-app').style.display = 'none';
    document.getElementById('reading-page').style.display = 'block';
    document.getElementById('read-title').innerText = title;
    document.getElementById('read-author').innerText = `Archived by: ${author}`;
    document.getElementById('read-body').innerText = content;
    
    const book = libraryBooks.find(b => b.title === title);
    renderFeedback(book ? book.comments : []);
    window.scrollTo(0, 0);
}

function submitFeedback() {
    const text = document.getElementById('feedbackText').value;
    if (!text) return alert("Feedback is empty.");

    const book = libraryBooks.find(b => b.title === currentBookTitle);
    if (book) {
        book.comments.push({ user: currentUser || "Guest", text: text });
        document.getElementById('feedbackText').value = "";
        renderFeedback(book.comments);
    }
}

function renderFeedback(comments) {
    const list = document.getElementById('feedback-list');
    list.innerHTML = comments.length ? "" : "<p style='opacity: 0.5;'>No marks left yet.</p>";
    comments.forEach(c => {
        const div = document.createElement('div');
        div.className = 'feedback-item';
        div.innerHTML = `<span class="feedback-user">🖋️ ${c.user}</span><p style="color:#1a1a1a;">${c.text}</p>`;
        list.appendChild(div);
    });
}

function backToHome() {
    document.getElementById('reading-page').style.display = 'none';
    document.getElementById('main-app').style.display = 'block';
}

function summonScrollOfFate() {
    const book = libraryBooks[Math.floor(Math.random() * libraryBooks.length)];
    if (book) openReader(book.title, book.author, book.content);
}