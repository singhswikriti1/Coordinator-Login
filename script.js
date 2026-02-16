// --- 1. Load Coordinators & Active Duty Status ---
const coordinators = [
    { name: "Swikriti Singh", role: "Web Dev Coordinator", status: "online", statusText: "On Campus (Lab 2)", badges: ["<i class='fa-brands fa-js'></i> JS Ninja", "Lead"] },
    { name: "Shanaya Yadav", role: "AI/ML Coordinator", status: "online", statusText: "Online for Doubts", badges: ["<i class='fa-solid fa-brain'></i> AI Pro"] },
    { name: "Tanisha Bisht", role: "Event Management", status: "offline", statusText: "Offline", badges: ["<i class='fa-solid fa-bullhorn'></i> Organizer"] },
    { name: "Saanvi Gupta", role: "Design Head", status: "online", statusText: "On Campus (Library)", badges: ["<i class='fa-solid fa-pen-nib'></i> UI/UX"] }
];

const grid = document.getElementById('coordinator-grid');

coordinators.forEach(coord => {
    const ledClass = coord.status === 'online' ? 'green' : 'grey';
    const card = document.createElement('div');
    card.className = 'profile-card';
    
    // Generate badges HTML
    let badgesHtml = coord.badges.map(b => `<span class="badge">${b}</span>`).join('');

    card.innerHTML = `
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${coord.name}" alt="${coord.name}" style="width: 80px; height: 80px; border-radius: 50%; background: #fff; margin-bottom:10px;">
        <h3>${coord.name}</h3>
        <p style="color: var(--light-pink); font-size: 0.9rem;">${coord.role}</p>
        <div class="status">
            <div class="led ${ledClass}"></div>
            <span>${coord.statusText}</span>
        </div>
        <div class="badges">${badgesHtml}</div>
        <button class="btn" onclick="openBooking('${coord.name}')">Book 15-Min</button>
    `;
    grid.appendChild(card);
});

// --- 2. Mentorship Booking Logic ---
const modal = document.getElementById("booking-modal");
const closeBtn = document.querySelector(".close-btn");

function openBooking(name) {
    modal.style.display = "flex";
}

closeBtn.onclick = function() { modal.style.display = "none"; }
window.onclick = function(event) {
    if (event.target == modal) modal.style.display = "none";
}

function confirmBooking() {
    const date = document.getElementById('book-date').value;
    const time = document.getElementById('book-time').value;
    if(date && time) {
        alert(`Success! 15-minute session booked on ${date} at ${time}. A calendar invite has been sent to the Core.`);
        modal.style.display = "none";
    } else {
        alert("Please select a date and time.");
    }
}

// --- 3. Interest-Driven Matchmaker (Swipe Mode) ---
const projects = [
    { title: "Smart Campus App", tech: "React Native, Node.js", coord: "Aarushi", type: "Project Idea" },
    { title: "Cloud Computing SIG", tech: "AWS, Docker, K8s", coord: "Simran", type: "SIG Group" },
    { title: "ML for Healthcare", tech: "Python, TensorFlow", coord: "Priya", type: "Project Idea" }
];

const stack = document.getElementById('card-stack');
let currentCardIndex = 0;

function loadCards() {
    stack.innerHTML = '';
    projects.forEach((proj, index) => {
        const div = document.createElement('div');
        div.className = 'swipe-card';
        div.style.zIndex = projects.length - index;
        // Scale down background cards slightly for a 3D effect
        if(index > 0) div.style.transform = `scale(${1 - index * 0.05}) translateY(${index * 10}px)`;
        
        div.innerHTML = `
            <span class="badge" style="margin-bottom:15px; display:inline-block;">${proj.type}</span>
            <h3 style="font-size:1.5rem; margin-bottom:10px;">${proj.title}</h3>
            <p><i class="fa-solid fa-code"></i> <strong>Tech Stack:</strong> ${proj.tech}</p>
            <p style="margin-top:10px; font-size:0.9rem; color:#ccc;">Led by: Coordinator ${proj.coord}</p>
        `;
        stack.appendChild(div);
    });
}

function handleSwipe(direction) {
    const cards = document.querySelectorAll('.swipe-card');
    if (cards.length === 0) return;

    const activeCard = cards[0];
    
    // Animate card out
    if(direction === 'right') {
        activeCard.style.transform = 'translateX(200px) rotate(20deg) scale(1.1)';
        activeCard.style.opacity = '0';
        
        // Show notification
        const notif = document.getElementById('watchlist-notification');
        notif.style.display = 'block';
        notif.style.color = 'var(--led-green)';
        notif.style.marginTop = '15px';
        setTimeout(() => notif.style.display = 'none', 2000);

    } else {
        activeCard.style.transform = 'translateX(-200px) rotate(-20deg) scale(1.1)';
        activeCard.style.opacity = '0';
    }

    // Remove card from DOM and array after animation
    setTimeout(() => {
        activeCard.remove();
        projects.shift(); // Remove first element
        
        if(projects.length > 0) {
            loadCards(); // Reload remaining to adjust stacking
        } else {
            stack.innerHTML = `<div class="swipe-card"><h3>No more projects!</h3><p>Check back later.</p></div>`;
        }
    }, 300);
}

// Init Matchmaker
loadCards();

// --- 4. AI Driven Roadmap Architect ---
function generateRoadmap() {
    const input = document.getElementById('ai-input').value;
    const outputDiv = document.getElementById('roadmap-output');
    
    if(!input) {
        alert("Please enter a target (e.g., DevOps in 2 years).");
        return;
    }

    outputDiv.classList.remove('hidden');
    outputDiv.innerHTML = `<p><i class="fa-solid fa-spinner fa-spin"></i> AI is analyzing the curriculum and industry trends for "${input}"...</p>`;

    // Simulate AI response delay
    setTimeout(() => {
        outputDiv.innerHTML = `
            <div class="timeline-item">
                <h4>Phase 1: Foundations (Months 1-3)</h4>
                <p>Master Linux administration, bash scripting, and networking fundamentals. Start using Git heavily.</p>
            </div>
            <div class="timeline-item">
                <h4>Phase 2: CI/CD & Containers (Months 4-8)</h4>
                <p>Learn Docker to containerize applications. Set up basic CI/CD pipelines using GitHub Actions or Jenkins.</p>
            </div>
            <div class="timeline-item">
                <h4>Phase 3: Orchestration & Cloud (Months 9-15)</h4>
                <p>Dive into Kubernetes (K8s) and pick a primary cloud provider (AWS/GCP). Learn Terraform for Infrastructure as Code.</p>
            </div>
            <div class="timeline-item">
                <h4>Phase 4: Capstone Execution (Months 16-24)</h4>
                <p>Build an automated, highly available microservices architecture. Connect with IEEE alumni for mock interviews.</p>
            </div>
        `;
    }, 1500);
}
// 1. Countdown Logic
const hackathonDate = new Date("February 20, 2026 09:00:00").getTime();
setInterval(function() {
    const now = new Date().getTime();
    const distance = hackathonDate - now;
    document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
    document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
    document.getElementById("mins").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
    document.getElementById("secs").innerText = Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0');
}, 1000);

// --- 2. Bounty Board Logic (With Reporting Modal) ---
let bounties = [
    { id: 1, title: "UI Designer", desc: "Redesign Tech Week posters using Figma.", postedBy: "Simran", deadline: "72 Hours", claimedBy: null },
    { id: 2, title: "React Bug Fix", desc: "Fix mobile carousel overflow issue on the main site.", postedBy: "Aarushi", deadline: "24 Hours", claimedBy: null },
    { id: 3, title: "Content Writer", desc: "Draft email newsletter for the WIEgnite hackathon.", postedBy: "Tanisha", deadline: "48 Hours", claimedBy: null }
];

let currentBountyIndex = null;
const bountyModal = document.getElementById("bounty-modal");
const closeBountyBtn = document.querySelector(".close-bounty-btn");

function renderBounties() {
    const bountyGrid = document.getElementById('bounty-grid');
    bountyGrid.innerHTML = ''; 
    
    bounties.forEach((bounty, index) => {
        const bCard = document.createElement('div');
        bCard.className = `bounty-card ${bounty.claimedBy ? 'claimed' : ''}`;
        
        bCard.innerHTML = `
            <div class="bounty-header">
                <h3 style="margin-bottom: 10px;">${bounty.title}</h3>
                <span class="badge ${bounty.claimedBy ? 'badge-grey' : 'badge-pink'}">
                    <i class="fa-regular fa-clock"></i> ${bounty.deadline}
                </span>
            </div>
            <p class="bounty-desc" style="margin-bottom: 15px; font-size: 0.9rem;">${bounty.desc}</p>
            <p class="bounty-meta" style="color: var(--light-pink); font-size: 0.8rem; margin-bottom: 15px;">
                <i class="fa-solid fa-user-pen"></i> Posted by: ${bounty.postedBy}
            </p>
            
            ${bounty.claimedBy 
                ? `<button class="btn btn-disabled" disabled style="width: 100%; opacity: 0.7; cursor: not-allowed;"><i class="fa-solid fa-check-double"></i> Claimed by ${bounty.claimedBy}</button>`
                : `<button class="btn btn-outline" onclick="openBountyModal(${index})" style="width: 100%; background: transparent; border: 2px solid var(--primary-pink); color: white;"><i class="fa-solid fa-hand-sparkles"></i> Claim Task</button>`
            }
        `;
        bountyGrid.appendChild(bCard);
    });
}

function openBountyModal(index) {
    currentBountyIndex = index;
    const bounty = bounties[index];
    
    // Populate modal data
    document.getElementById("modal-bounty-title").innerText = bounty.title;
    document.getElementById("modal-bounty-desc").innerText = bounty.desc;
    document.getElementById("modal-bounty-deadline").innerText = bounty.deadline;
    document.getElementById("modal-bounty-coord").innerText = bounty.postedBy;
    
    // Reset inputs
    document.getElementById("claimer-name").value = "";
    document.getElementById("claimer-plan").value = "";
    
    bountyModal.style.display = "flex";
}

// Handle Mission Acceptance
document.getElementById("confirm-claim-btn").onclick = function() {
    const name = document.getElementById("claimer-name").value.trim();
    
    if (!name) {
        alert("Hold up! We need your name to assign the bounty.");
        return;
    }
    
    // Update state
    bounties[currentBountyIndex].claimedBy = name;
    alert(`Mission Accepted, ${name}! Your reporting timeline starts now. Ensure you submit your work to Coordinator ${bounties[currentBountyIndex].postedBy} before the deadline.`);
    
    bountyModal.style.display = "none";
    renderBounties(); // Refresh the grid to show it as claimed
};

// Modal Close Triggers
closeBountyBtn.onclick = function() { bountyModal.style.display = "none"; }
window.addEventListener('click', function(event) {
    if (event.target == bountyModal) bountyModal.style.display = "none";
});

// Initial Render on page load
renderBounties();

// 3. Idea Drop
function submitIdea() {
    const text = document.getElementById("anon-idea").value;
    if (text.trim() === "") return alert("Please write something!");
    alert("Swoosh! Your idea has been dropped anonymously to the Cores.");
    document.getElementById("anon-idea").value = "";
}
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}
