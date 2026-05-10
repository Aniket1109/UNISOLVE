// Database of subjects with real online book/notes links
const libraryData = [
    { 
        name: "Digital Logic Design", 
        type: "Standard Textbook", 
        year: "2024", 
        link: "https://profound.puchd.ac.in/syllabi/20230728155938-logic-design-handouts.pdf" 
    },
    { 
        name: "Linear Algebra", 
        type: "MIT Course Notes", 
        year: "2025", 
        link: "https://web.mit.edu/18.06/www/course-info/Life-after-1806.pdf" 
    },
    { 
        name: "Applied Physics", 
        type: "Physics Resource", 
        year: "2023", 
        link: "https://nptel.ac.in/content/storage2/courses/115101011/downloads/mod1.pdf" 
    },
    { 
        name: "Data Structures in C", 
        type: "Online Guide", 
        year: "2024", 
        link: "https://www.programiz.com/dsa" 
    },
    { 
        name: "Discrete Mathematics", 
        type: "Reference Book", 
        year: "2024", 
        link: "https://discrete.openmathbooks.org/pdfs/dmoi-tablet.pdf" 
    }
];

const mentorData = [
    { name: "Rahul (3rd Year)", skill: "Data Structures expert" },
    { name: "Isha (Final Year)", skill: "Placement Guidance" }
];

// Theme Toggle logic
function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const btn = document.getElementById('themeBtn');
    btn.innerText = document.body.classList.contains('light-theme') ? "🌙 Dark Mode" : "☀️ Light Mode";
}

// Function to render subjects in the grid
function renderResources(data) {
    const grid = document.getElementById('mainGrid');
    if (!grid) return; 
    
    grid.innerHTML = data.map(item => `
        <div class="glass-card">
            <span style="color: var(--accent); font-size: 0.8rem; font-weight: bold;">${item.type}</span>
            <h3 style="margin: 10px 0;">${item.name}</h3>
            <p style="font-size: 0.8rem; opacity: 0.6; margin-bottom: 10px;">Release: ${item.year}</p>
            <a href="${item.link}" target="_blank" style="text-decoration: none;">
                <button class="btn-primary">Read Online / Download</button>
            </a>
        </div>
    `).join('');
}

// Search Logic
const searchInput = document.getElementById('subjectSearch');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = libraryData.filter(item => item.name.toLowerCase().includes(term));
        renderResources(filtered);
    });
}

// Post Doubt logic[cite: 1]
function addNewPost() {
    const text = document.getElementById('userDoubt').value;
    const feed = document.getElementById('feedArea');
    if (!text.trim()) return alert("Pehle kuch likh toh do bhai!");

    const post = document.createElement('div');
    post.className = 'glass-card';
    post.style.marginTop = "20px";
    post.innerHTML = `<strong>Student [SAU Portal]</strong> <p style="margin-top: 8px;">${text}</p>`;
    feed.prepend(post);
    document.getElementById('userDoubt').value = "";
}

// Mentors rendering[cite: 1]
function renderMentors() {
    const area = document.getElementById('mentorArea');
    if (!area) return;
    area.innerHTML = mentorData.map(m => `
        <div class="glass-card">
            <h4>${m.name}</h4>
            <p style="font-size: 0.9rem; opacity: 0.7;">${m.skill}</p>
        </div>
    `).join('');
}

// Initializing everything on load
window.onload = () => {
    renderResources(libraryData);
    renderMentors();
};