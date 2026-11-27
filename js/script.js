const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

/* =========================
   Save Theme Preference
========================= */

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
   document.body.classList.add("light-mode");
   themeIcon.src = "assets/images/moon.png";
   themeToggle.setAttribute("aria-label", "Switch to dark mode");
}

themeToggle.addEventListener("click", function () {

   document.body.classList.toggle("light-mode");

   localStorage.setItem(
      "portfolio-theme",
      document.body.classList.contains("light-mode") ? "light" : "dark"
   );


   if (document.body.classList.contains("light-mode")) {

      themeIcon.src = "assets/images/moon.png";

      themeToggle.setAttribute(
         "aria-label",
         "Switch to dark mode"
      );

   }
   else {

      themeIcon.src = "assets/images/sun.png";

      themeToggle.setAttribute(
         "aria-label",
         "Switch to light mode"
      );

   }

});

/* =========================
   Live Project Search
========================= */

const projectSearch = document.getElementById("project-search-input");
const projectCards = document.querySelectorAll(".project-card");
const noProjectsMessage = document.getElementById("no-projects-message");

/* Search, category filter, and sort are combined in one update. */
const projectFilter = document.getElementById("project-filter");
const projectSort = document.getElementById("project-sort");
const projectsContainer = document.querySelector(".projects-container");
const originalProjectOrder = Array.from(projectCards);

function updateProjects() {
   const term = projectSearch.value.trim().toLowerCase();
   const category = projectFilter.value;
   const sort = projectSort.value;
   const ordered = [...originalProjectOrder];
   if (sort === "az" || sort === "za") {
      ordered.sort((a, b) => {
         const left = a.querySelector("h3").textContent.trim();
         const right = b.querySelector("h3").textContent.trim();
         return sort === "az" ? left.localeCompare(right) : right.localeCompare(left);
      });
   }
   let count = 0;
   ordered.forEach(card => {
      const matches = card.textContent.toLowerCase().includes(term) &&
         (category === "all" || card.dataset.category === category);
      card.hidden = !matches;
      if (matches) count++;
      projectsContainer.appendChild(card);
   });
   noProjectsMessage.hidden = count !== 0;
}
projectSearch.addEventListener("input", updateProjects);
projectFilter.addEventListener("change", updateProjects);
projectSort.addEventListener("change", updateProjects);

/* =========================
   External GitHub API (public repositories)
========================= */
const githubRepos = document.getElementById("github-repos");
const githubStatus = document.getElementById("github-status");
const githubRetry = document.getElementById("github-retry");

async function loadGithubRepos() {
   githubStatus.textContent = "Loading repositories...";
   githubRetry.hidden = true;
   githubRepos.replaceChildren();
   try {
      const response = await fetch("https://api.github.com/users/Norahaldiri5/repos?per_page=100&sort=updated", {
         headers: { Accept: "application/vnd.github+json" }
      });
      if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Unexpected API response");
      const repos = data.filter(repo => !repo.fork).slice(0, 6);
      if (!repos.length) {
         githubStatus.textContent = "No public repositories to display yet.";
         return;
      }
      const fragment = document.createDocumentFragment();
      repos.forEach(repo => {
         const article = document.createElement("article");
         article.className = "github-repo";
         const link = document.createElement("a");
         link.href = repo.html_url;
         link.target = "_blank";
         link.rel = "noopener noreferrer";
         link.textContent = repo.name;
         const description = document.createElement("p");
         description.textContent = repo.description || "Public GitHub repository";
         const meta = document.createElement("small");
         meta.textContent = repo.language ? `Language: ${repo.language}` : "Language not specified";
         article.append(link, description, meta);
         fragment.appendChild(article);
      });
      githubRepos.appendChild(fragment);
      githubStatus.textContent = `Showing ${repos.length} public repositories.`;
   } catch (error) {
      console.error("GitHub API error:", error);
      githubStatus.textContent = "Could not load GitHub repositories. Please try again later.";
      githubRetry.hidden = false;
   }
}
githubRetry.addEventListener("click", loadGithubRepos);
loadGithubRepos();

/* =========================
   Contact Form Validation and Submission
========================= */
const contactForm = document.getElementById("contact-form");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async function (event) {
   event.preventDefault();

   if (submitButton.disabled) return;

   const name = document.getElementById("name").value.trim();
   const email = document.getElementById("email").value.trim();
   const message = document.getElementById("message").value.trim();

   const nameError = document.getElementById("name-error");
   const emailError = document.getElementById("email-error");
   const messageError = document.getElementById("message-error");
   const formFeedback = document.getElementById("form-feedback");

   // Clear previous messages
   nameError.textContent = "";
   emailError.textContent = "";
   messageError.textContent = "";
   formFeedback.textContent = "";
   formFeedback.classList.remove("success", "error");

   let isValid = true;

   // Name validation
   if (name === "") {
      nameError.textContent = "Please enter your name.";
      isValid = false;
   }

   // Email validation
   if (email === "") {
      emailError.textContent = "Please enter your email.";
      isValid = false;
   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
   }

   // Message validation
   if (message === "") {
      messageError.textContent = "Please enter your message.";
      isValid = false;
   }

   if (!isValid) return;

   // Prevent duplicate submissions
   submitButton.disabled = true;
   submitButton.textContent = "Sending...";
   formFeedback.textContent = "Sending your message...";

   // Send message using Formspree
   try {
      const response = await fetch(contactForm.action, {
         method: "POST",
         headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
         },
         body: JSON.stringify({ name, email, message })
      });

      if (!response.ok) {
         throw new Error("Message submission failed");
      }

      formFeedback.textContent = "Your message has been sent successfully!";
      formFeedback.classList.add("success");
      contactForm.reset();
   } catch (error) {
      console.error("Contact form error:", error);
      formFeedback.textContent = "Unable to send your message. Please try again.";
      formFeedback.classList.add("error");
   } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send Message";
   }
});

/* =========================
   Project Reveal Animation
========================= */

if ("IntersectionObserver" in window &&
   !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

   const revealObserver = new IntersectionObserver(
      function (entries, observer) {
         entries.forEach(function (entry) {
            if (entry.isIntersecting) {
               entry.target.classList.remove("reveal-pending");
               entry.target.classList.add("reveal-visible");
               observer.unobserve(entry.target);
            }
         });
      },
      { threshold: 0.15 }
   );

   projectCards.forEach(function (card) {
      card.classList.add("reveal-pending");
      revealObserver.observe(card);
   });
}

/* =========================
   Interactive Project Details
========================= */

const projectDetails = {
   routerrepair: {
      title: "RouterRepair: Network Detective",
      course: "ICS 343 — Fundamentals of Computer Networks",
      overview:
         "An interactive network-learning experience designed for introductory networking students.",
      objective:
         "Help students understand networking concepts through practical and engaging troubleshooting challenges.",
      features: [
         "Interactive network troubleshooting",
         "Realistic networking scenarios",
         "Step-by-step problem-solving",
         "Beginner-friendly learning experience"
      ]
   },

   copilot: {
      title: "Academic Copilot",
      course: "SWE 216 — Software Requirements Engineering",
      overview:
         "An AI-driven academic platform designed to support students throughout their learning journey.",
      objective:
         "Create a more personalized and efficient academic experience through intelligent learning tools.",
      features: [
         "Intelligent learning tools",
         "Academic analytics",
         "Automated content generation",
         "KFUPM system integration"
      ]
   }
};

const projectDialog = document.getElementById("project-dialog");
const dialogClose = document.getElementById("dialog-close");
const detailsButtons = document.querySelectorAll(".project-details-button");

if (projectDialog && dialogClose) {
   detailsButtons.forEach(function (button) {
      button.addEventListener("click", function () {
         const project = projectDetails[button.dataset.project];

         if (!project) {
            return;
         }

         document.getElementById("dialog-title").textContent = project.title;
         document.getElementById("dialog-course").textContent = project.course;
         document.getElementById("dialog-overview").textContent = project.overview;
         document.getElementById("dialog-objective").textContent = project.objective;

         const featuresList = document.getElementById("dialog-features");
         featuresList.replaceChildren();

         project.features.forEach(function (feature) {
            const item = document.createElement("li");
            item.textContent = feature;
            featuresList.appendChild(item);
         });

         projectDialog.showModal();
      });
   });

   dialogClose.addEventListener("click", function () {
      projectDialog.close();
   });

   projectDialog.addEventListener("click", function (event) {
      const rect = projectDialog.getBoundingClientRect();

      const clickedOutside =
         event.clientX < rect.left ||
         event.clientX > rect.right ||
         event.clientY < rect.top ||
         event.clientY > rect.bottom;

      if (clickedOutside) {
         projectDialog.close();
      }
   });
}
/* =========================
   Navigation Enhancements
========================= */
const scrollProgress = document.getElementById("scroll-progress");
const backToTop = document.getElementById("back-to-top");

function updateScrollUI() {
   const scrollTop = window.scrollY;
   const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

   const progress = scrollableHeight > 0
      ? Math.min(1, Math.max(0, scrollTop / scrollableHeight))
      : 0;

   scrollProgress.style.transform = `scaleX(${progress})`;
   backToTop.hidden = scrollTop <= 300;
}

let scrollUpdatePending = false;

function scheduleScrollUpdate() {
   if (scrollUpdatePending) return;

   scrollUpdatePending = true;

   requestAnimationFrame(function () {
      updateScrollUI();
      scrollUpdatePending = false;
   });
}

window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate);

backToTop.addEventListener("click", function () {
   const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
   ).matches;

   window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth"
   });
});

updateScrollUI();