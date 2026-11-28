# Norah Al Diri — Personal Portfolio (Assignment 4)

## Project Overview

This project is the final version of my personal portfolio web application developed for SWE 363 — Web Engineering and Development at KFUPM.

The portfolio showcases my academic projects, technical skills, and interests in software engineering and cloud computing. It builds on Assignments 1, 2, and 3 while preserving the original visual identity and extending its functionality, accessibility, usability, and maintainability.

## Live Demo

The portfolio is publicly deployed using GitHub Pages.

[Visit the Live Portfolio](https://norahaldiri5.github.io/202353070-NorahAldiri-assignment4/)

## Features

### Design and User Experience

- Responsive layout for desktop, tablet, and mobile screens.
- Semantic HTML structure.
- Sticky navigation bar with section links.
- Light and dark themes with persistent preferences using localStorage.
- Scroll-triggered project reveal animations.
- Scroll progress indicator.
- Back-to-top button.
- Reduced-motion accessibility support.

### Skills and Projects

- Skills and technologies organized into four categories.
- Featured academic projects: RouterRepair and Academic Copilot.
- Real-time project search by name or keyword.
- Project filtering by category.
- Alphabetical project sorting.
- Interactive project details using a shared modal dialog.
- Keyboard-accessible dialog controls.

### GitHub API Integration

- Dynamic retrieval of public GitHub repositories.
- Displays up to six non-fork repositories.
- Repository names, descriptions, primary languages, and direct links.
- Loading, empty, and error states.
- Retry mechanism when API requests fail.

### Functional Contact Form

- Client-side validation for name, email, and message.
- Actual message submission through Formspree.
- Asynchronous submission using the Fetch API.
- Loading, success, and error feedback.
- Duplicate submission prevention.
- Automatic form reset after successful submission.
- Direct email and GitHub profile links.

### Performance and Code Quality

- Lazy-loaded project images.
- Asynchronous image decoding.
- Efficient DOM updates using DocumentFragment.
- Scroll updates managed through requestAnimationFrame.
- Passive scroll event listener.
- Reusable CSS variables and components.
- Organized and consistently formatted source code.
- SEO-friendly page metadata.

## Development Journey

| Assignment | Main Contributions |
| --- | --- |
| Assignment 1 | Semantic HTML, responsive design, project cards, sticky navigation, and theme switching. |
| Assignment 2 | Persistent theme preferences, live project search, contact form validation, and scroll reveal animations. |
| Assignment 3 | GitHub REST API integration, category filtering, alphabetical sorting, error handling, and lazy loading. |
| Assignment 4 | Skills section, interactive project details, functional contact form, navigation enhancements, code refinement, SEO improvements, and live deployment. |

## Technology Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure and content. |
| CSS3 | Styling, responsive layouts, themes, and animations. |
| Vanilla JavaScript | Interactive features, validation, and API communication. |
| GitHub REST API | Dynamic retrieval of public repositories. |
| Formspree | Contact form submission and email delivery. |
| Git and GitHub | Version control and source code management. |
| GitHub Pages | Public website hosting. |
| Chrome DevTools and Lighthouse | Testing and performance evaluation. |

## Project Structure

```text
202353070-NorahAldiri-assignment4/
├── assets/
│   └── images/
│       ├── academic-copilot.jpg
│       ├── route-repair.jpg
│       ├── moon.png
│       └── sun.png
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── docs/
│   ├── technical-documentation.md
│   └── ai-usage-report.md
├── .gitignore
├── index.html
└── README.md
```

## Setup and Installation

### Prerequisites

- A modern web browser.
- Internet access for GitHub API requests and contact form submissions.
- Git, if cloning the repository.
- Python 3 or the VS Code Live Server extension, if using a local development server.

No package installation, database configuration, or custom backend server is required.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Norahaldiri5/202353070-NorahAldiri-assignment4.git
```

### Step 2: Navigate to the Project Directory

```bash
cd 202353070-NorahAldiri-assignment4
```

### Step 3: Run the Application

Choose one of the following methods.

**Option A — Open directly**

Open `index.html` in a modern web browser.

**Option B — VS Code Live Server**

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension if necessary.
3. Open `index.html`.
4. Click **Go Live**.

**Option C — Python HTTP Server**

Run the following command from the project directory:

```bash
python3 -m http.server 8000
```

Open the following address in your browser:

http://localhost:8000

## Usage Instructions

| Feature | How to Use |
| --- | --- |
| Navigation | Select a section from the navigation bar. |
| Theme Switching | Click the sun or moon icon in the header. The selected theme is saved automatically. |
| Skills | Browse the categorized programming languages, technologies, databases, and development tools. |
| Project Search | Enter a project name or keyword in the search field. |
| Project Filtering | Select a category from the filter dropdown. |
| Project Sorting | Choose the original order, A–Z, or Z–A. |
| Project Details | Click View Details to open additional information about a project. Close the dialog using the close button, Escape key, or by clicking outside it. |
| GitHub Repositories | Browse dynamically loaded repositories and click a repository name to open it on GitHub. |
| API Retry | Click Try again if the GitHub repositories fail to load. |
| Contact Form | Enter a valid name, email address, and message, then click Send Message. |
| Scroll Progress | Follow the progress indicator at the top of the page. |
| Back to Top | Click the upward arrow button to return to the top of the page. |

## Performance and Accessibility

The deployed application was evaluated using Google Lighthouse through Chrome DevTools.

### Lighthouse Results

| Category | iPhone 16 Preview | Nest Hub Max Preview |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

The results were recorded on November 28, 2026, using the publicly deployed version of the portfolio.

These scores reflect the automated audits performed during the recorded test sessions. Results may vary depending on network conditions, browser settings, and device configuration.

### Responsive Design

The application uses CSS Flexbox, Grid, and media queries to adapt its layout to different screen sizes.

Responsive previews were evaluated using Chrome DevTools, including:

- iPhone 16: 393 × 852 pixels.
- Nest Hub Max: 1280 × 800 pixels.

### Accessibility Features

- Semantic HTML elements.
- Descriptive alternative text for project images.
- Associated form labels.
- Accessible names for interactive controls.
- ARIA live regions for dynamic feedback.
- Keyboard-accessible project dialogs.
- Visible focus indicators.
- Reduced-motion support.

## External Services and Limitations

The application uses two external services:

- **GitHub REST API:** Retrieves public repository information without requiring authentication. Requests are subject to GitHub API availability and rate limits.
- **Formspree:** Processes contact form submissions and delivers messages to the configured email address. Submission depends on internet connectivity and service availability.

The portfolio is a static front-end application. It does not require a custom backend, database, or authentication system.

## Documentation

Additional project documentation is available in the following files:

- [Technical Documentation](docs/technical-documentation.md) — Application architecture, implementation details, design decisions, and testing.
- [AI Usage Report](docs/ai-usage-report.md) — AI assistance, code contributions, modifications, and responsible use declaration.

## AI Usage

ChatGPT was used as a development assistant throughout the project to support feature planning, code generation, code review, debugging, accessibility improvements, and documentation.

AI-generated suggestions were reviewed, adapted to the existing application, and tested before integration.

AI-assisted commits include an `Assisted-by` attribution identifying the AI tool and model used.

Detailed AI usage information is provided in the AI Usage Report. Supporting conversation records and artifact evidence are submitted separately through Blackboard.

## Future Improvements

Potential future enhancements include:

- Adding more academic and personal projects.
- Expanding project details into comprehensive case studies.
- Introducing additional professional and technical achievements.
- Expanding automated and cross-browser testing.

## Author

**Norah Al Diri**

- Student ID: 202353070
- Major: Software Engineering
- Concentration: Cloud Computing
- University: King Fahd University of Petroleum and Minerals (KFUPM)
- Course: SWE 363 — Web Engineering and Development
- Assignment: Assignment 4 — Personal Web Application
- GitHub: [Norahaldiri5](https://github.com/Norahaldiri5)

---

© 2026 Norah Al Diri. All rights reserved.