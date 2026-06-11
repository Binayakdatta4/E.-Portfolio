/**
 * Binayak Datta - E-Portfolio Interactive Logic
 */

// --- Project Data ---
const projects = [
  {
    title: "Student Performance Prediction",
    category: "ml",
    tags: ["Machine Learning", "Python", "Scikit-learn"],
    description: "Built end-to-end predictive machine learning models using Scikit-learn and performed detailed exploratory data analysis (EDA) using Pandas and Matplotlib.",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
          </svg>`
  },
  {
    title: "Customer Churn Prediction",
    category: "ml",
    tags: ["Classification", "Scikit-learn", "Pandas"],
    description: "Developed binary classification models and evaluated training/testing performance utilizing multiple algorithms (Logistic Regression, Decision Trees, Random Forests).",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0110.089 20c-2.213 0-4.302-.63-6.089-1.73v-.109A9.03 9.03 0 0110 9.75c2.216 0 4.293.777 5.962 2.102m-9.043 4.195A9.001 9.001 0 0110 14.25c2.213 0 4.3.708 6.022 1.93M12 7.25a3 3 0 11-6 0 3 3 0 016 0zm7.75 2.5a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
          </svg>`
  },
  {
    title: "Image Classification using CNN",
    category: "dl",
    tags: ["Deep Learning", "TensorFlow", "Keras"],
    description: "Designed, trained, and fine-tuned custom Convolutional Neural Networks (CNNs) to accurately categorize objects using TensorFlow and Keras deep learning frameworks.",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
          </svg>`
  },
  {
    title: "Quiz Application",
    category: "other",
    tags: ["Python", "Tkinter", "GUI"],
    description: "Developed an interactive, desktop GUI quiz application incorporating structured scoring systems, custom question banks, and responsive interface elements using Tkinter.",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
          </svg>`
  }
];

// --- Typing Animation Script ---
const stringsToType = ["Machine Learning Engineer.", "Data Science Specialist.", "Python Developer.", "AI Enthusiast."];
let currentStringIdx = 0;
let currentCharIdx = 0;
let isDeleting = false;
let typingDelay = 100;
let erasingDelay = 50;
let newTextDelay = 2000;

const typedTextSpan = document.getElementById("typed-text-element");

function typeEffect() {
  const currentStr = stringsToType[currentStringIdx];
  
  if (isDeleting) {
    typedTextSpan.textContent = currentStr.substring(0, currentCharIdx - 1);
    currentCharIdx--;
    typingDelay = erasingDelay;
  } else {
    typedTextSpan.textContent = currentStr.substring(0, currentCharIdx + 1);
    currentCharIdx++;
    typingDelay = 100;
  }
  
  if (!isDeleting && currentCharIdx === currentStr.length) {
    isDeleting = true;
    typingDelay = newTextDelay; // Wait at full word
  } else if (isDeleting && currentCharIdx === 0) {
    isDeleting = false;
    currentStringIdx = (currentStringIdx + 1) % stringsToType.length;
    typingDelay = 500; // Small delay before typing next word
  }
  
  setTimeout(typeEffect, typingDelay);
}

// --- Active Nav Highlighting on Scroll ---
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a:not(.theme-toggle)");

function highlightNavOnScroll() {
  let scrollPosition = window.scrollY + 100;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

// --- Render Projects ---
const projectsContainer = document.getElementById("projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "all") {
  projectsContainer.innerHTML = "";
  
  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => p.category === filter);
    
  filteredProjects.forEach(p => {
    const card = document.createElement("div");
    card.className = "project-card";
    
    const tagsHTML = p.tags.map(t => `<span class="project-tag">${t}</span>`).join("");
    
    card.innerHTML = `
      <div class="project-banner">
        ${p.icon}
      </div>
      <div class="project-details">
        <div class="project-tags">
          ${tagsHTML}
        </div>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="project-links">
          <a href="#" class="project-link" onclick="event.preventDefault(); alert('${p.title} codebase is local.')">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
            </svg>
            Code
          </a>
          <a href="#" class="project-link" onclick="event.preventDefault(); alert('Demo environment starting...')">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
            Demo
          </a>
        </div>
      </div>
    `;
    projectsContainer.appendChild(card);
  });
}

// --- Filter Handler ---
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// --- Theme Toggler (Dark/Light) ---
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const sunIcon = document.getElementById("sun-icon");
const moonIcon = document.getElementById("moon-icon");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  
  if (theme === "light") {
    sunIcon.style.display = "none";
    moonIcon.style.display = "block";
  } else {
    sunIcon.style.display = "block";
    moonIcon.style.display = "none";
  }
}

themeToggleBtn.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(newTheme);
});

// --- Customizer Settings (Accent Colors) ---
const customizerToggleBtn = document.getElementById("customizer-toggle-btn");
const settingsPanel = document.getElementById("settings-panel");
const accentDots = document.querySelectorAll(".accent-dot");

customizerToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  settingsPanel.classList.toggle("active");
});

document.addEventListener("click", (e) => {
  if (!settingsPanel.contains(e.target) && e.target !== customizerToggleBtn) {
    settingsPanel.classList.remove("active");
  }
});

function applyAccent(color, rgb) {
  document.documentElement.style.setProperty("--accent-color", color);
  document.documentElement.style.setProperty("--accent-color-rgb", rgb);
  localStorage.setItem("portfolio-accent", color);
  localStorage.setItem("portfolio-accent-rgb", rgb);
}

accentDots.forEach(dot => {
  dot.addEventListener("click", () => {
    accentDots.forEach(d => d.classList.remove("active"));
    dot.classList.add("active");
    const color = dot.dataset.color;
    const rgb = dot.dataset.rgb;
    applyAccent(color, rgb);
  });
});

// --- Scroll Reveal Animations ---
const revealElements = document.querySelectorAll(".reveal-on-scroll, .timeline-item");
const skillProgressBars = document.querySelectorAll(".skill-progress-bar");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
    }
  });
}, { threshold: 0.15 });

const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      bar.style.width = bar.dataset.width;
    }
  });
}, { threshold: 0.1 });

// --- Contact Form local mock inbox mechanism ---
const contactForm = document.getElementById("portfolio-contact-form");
const formStatusMsg = document.getElementById("form-status-msg");

function getMessages() {
  return JSON.parse(localStorage.getItem("portfolio-inbox") || "[]");
}

function saveMessage(message) {
  const messages = getMessages();
  messages.unshift(message);
  localStorage.setItem("portfolio-inbox", JSON.stringify(messages));
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const name = document.getElementById("form-name").value;
  const email = document.getElementById("form-email").value;
  const messageText = document.getElementById("form-message").value;
  
  const newMsg = {
    id: Date.now(),
    name,
    email,
    message: messageText,
    date: new Date().toLocaleString()
  };
  
  try {
    saveMessage(newMsg);
    
    // Status feedback animation
    formStatusMsg.textContent = "Thank you! Your message has been sent successfully.";
    formStatusMsg.className = "form-status success";
    
    // Reset inputs
    contactForm.reset();
    
    // Refresh inbox list if modal open
    loadInboxMessages();
    
  } catch (err) {
    formStatusMsg.textContent = "An error occurred. Please try again.";
    formStatusMsg.className = "form-status error";
  }
  
  // Fade status message after 5 seconds
  setTimeout(() => {
    formStatusMsg.style.opacity = "0";
    setTimeout(() => {
      formStatusMsg.textContent = "";
      formStatusMsg.className = "form-status";
      formStatusMsg.style.opacity = "";
    }, 300);
  }, 5000);
});

// --- Message Inbox Dialog Modal Logic ---
const openInboxBtn = document.getElementById("open-inbox-btn");
const closeInboxBtn = document.getElementById("close-inbox-btn");
const inboxModalOverlay = document.getElementById("inbox-modal-overlay");
const inboxMessagesList = document.getElementById("inbox-messages-list");

function deleteMessage(id) {
  let messages = getMessages();
  messages = messages.filter(m => m.id !== id);
  localStorage.setItem("portfolio-inbox", JSON.stringify(messages));
  loadInboxMessages();
}

// Expose delete globally to execute from onclick handler
window.deleteMsg = function(id) {
  if (confirm("Are you sure you want to delete this message?")) {
    deleteMessage(id);
  }
};

function loadInboxMessages() {
  const messages = getMessages();
  if (messages.length === 0) {
    inboxMessagesList.innerHTML = `<div class="no-messages">No messages submitted yet. Test the contact form above!</div>`;
    return;
  }
  
  inboxMessagesList.innerHTML = messages.map(msg => `
    <div class="message-item">
      <button class="msg-delete" onclick="deleteMsg(${msg.id})" title="Delete Message">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width: 16px; height: 16px;">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
      </button>
      <div class="msg-meta">
        <span class="msg-sender">${msg.name}</span>
        <span class="msg-email">${msg.email}</span>
      </div>
      <div class="msg-meta">
        <span>${msg.date}</span>
      </div>
      <div class="msg-content">${msg.message}</div>
    </div>
  `).join("");
}

openInboxBtn.addEventListener("click", () => {
  loadInboxMessages();
  inboxModalOverlay.classList.add("active");
  settingsPanel.classList.remove("active"); // Hide settings panel when opening modal
});

closeInboxBtn.addEventListener("click", () => {
  inboxModalOverlay.classList.remove("active");
});

inboxModalOverlay.addEventListener("click", (e) => {
  if (e.target === inboxModalOverlay) {
    inboxModalOverlay.classList.remove("active");
  }
});

// --- Mobile Navigation Menu Toggle ---
const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const navLinksMenu = document.getElementById("nav-links-menu");

mobileMenuToggle.addEventListener("click", () => {
  // Toggle basic dropdown for links on mobile
  if (navLinksMenu.style.display === "flex") {
    navLinksMenu.style.display = "";
  } else {
    navLinksMenu.style.display = "flex";
    navLinksMenu.style.flexDirection = "column";
    navLinksMenu.style.position = "absolute";
    navLinksMenu.style.top = "70px";
    navLinksMenu.style.left = "0";
    navLinksMenu.style.width = "100%";
    navLinksMenu.style.background = "var(--nav-bg)";
    navLinksMenu.style.padding = "2rem";
    navLinksMenu.style.borderBottom = "1px solid var(--card-border)";
  }
});

// Reset style on window resize
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navLinksMenu.style.display = "";
    navLinksMenu.style.flexDirection = "";
    navLinksMenu.style.position = "";
    navLinksMenu.style.top = "";
    navLinksMenu.style.left = "";
    navLinksMenu.style.width = "";
    navLinksMenu.style.background = "";
    navLinksMenu.style.padding = "";
    navLinksMenu.style.borderBottom = "";
  }
});

// --- Initialize App ---
document.addEventListener("DOMContentLoaded", () => {
  // 1. Restore Theme preferences
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);
  
  // 2. Restore Accent preferences
  const savedAccent = localStorage.getItem("portfolio-accent");
  const savedAccentRgb = localStorage.getItem("portfolio-accent-rgb");
  if (savedAccent && savedAccentRgb) {
    applyAccent(savedAccent, savedAccentRgb);
    
    // Highlight correct dot
    accentDots.forEach(dot => {
      if (dot.dataset.color === savedAccent) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }
  
  // 3. Render projects
  renderProjects("all");
  
  // 4. Start typing animation
  if (typedTextSpan) {
    setTimeout(typeEffect, 200);
  }
  
  // 5. Connect Scroll observers
  revealElements.forEach(el => revealObserver.observe(el));
  skillProgressBars.forEach(bar => skillsObserver.observe(bar));
  
  // 6. Connect scroll navigation highlight
  window.addEventListener("scroll", highlightNavOnScroll);
});
