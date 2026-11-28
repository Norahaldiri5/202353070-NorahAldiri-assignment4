# Assignment 4 — Technical Documentation

**Project:** Personal Portfolio Web Application  
**Author:** Norah Al Diri  
**Student ID:** 202353070  
**Course:** SWE 363 — Web Engineering and Development  
**University:** KFUPM  

## 1. Project Overview

This project represents the final version of a personal portfolio web application developed progressively throughout Assignments 1–4.

Assignment 4 extends the existing portfolio without replacing its original visual identity or removing previously implemented functionality. The final version introduces additional interactive features, functional communication, improved navigation, code refinement, accessibility enhancements, and public deployment.

The application showcases academic projects, technical skills, public GitHub repositories, and contact information through a responsive and interactive interface.

## 2. System Architecture

The application follows a static front-end architecture using HTML5, CSS3, and vanilla JavaScript.

The presentation layer is responsible for displaying content and maintaining the visual design, while JavaScript manages user interactions, application state, validation, and communication with external services.

The application does not require a custom backend, database, authentication system, or build process.

### Architecture Diagram

```text
                    User
                      |
                      v
              Web Browser
                      |
       +--------------+--------------+
       |              |              |
     HTML5           CSS3        JavaScript
   Structure        Styling      Application Logic
                                     |
                   +-----------------+-----------------+
                   |                 |                 |
              localStorage      GitHub REST API     Formspree
             Theme Preference   Repository Data    Form Submission
                                                       |
                                                       v
                                                  Email Inbox
```

GitHub Pages hosts the static application files. External API requests are initiated directly from the user's browser.

### Separation of Concerns

| Layer | File | Responsibility |
| --- | --- | --- |
| Structure | `index.html` | Semantic content, forms, navigation, and interactive controls. |
| Presentation | `css/styles.css` | Layout, themes, responsive design, animations, and visual feedback. |
| Behavior | `js/script.js` | Event handling, state management, API communication, and DOM updates. |
| External Services | GitHub API and Formspree | Repository retrieval and contact message processing. |

## 3. Technology Stack and Design Decisions

| Technology | Technical Purpose | Selection Rationale |
| --- | --- | --- |
| HTML5 | Semantic document structure | Supports accessibility and meaningful content organization. |
| CSS3 | Layout, styling, and responsive design | Provides native styling capabilities without additional dependencies. |
| Vanilla JavaScript | Client-side application logic | Provides direct control over browser APIs and DOM interactions. |
| Fetch API | Asynchronous HTTP communication | Native browser support for external API requests. |
| GitHub REST API | Public repository retrieval | Provides dynamic and relevant professional content. |
| Formspree | Contact form processing | Enables functional message delivery without a custom backend. |
| GitHub Pages | Static website deployment | Suitable for an HTML, CSS, and JavaScript application. |
| Git | Version control | Supports incremental development and traceable changes. |
| Lighthouse | Automated quality evaluation | Measures performance, accessibility, best practices, and SEO. |

The application intentionally avoids unnecessary frameworks and runtime dependencies because its functionality can be implemented using native browser technologies.

## 4. Technical Implementation

### 4.1 Theme Switching and Persistence

The theme toggle switches between light and dark modes by adding or removing the `light-mode` class on the document body.

CSS custom properties define theme-specific colors for backgrounds, cards, headings, text, borders, and interactive elements.

The selected theme is stored in `localStorage` using the key:

```javascript
portfolio-theme
```

When the page loads, JavaScript retrieves the saved preference and applies the corresponding theme.

The theme icon and accessible button label are updated to reflect the available switching action.

This implementation separates theme behavior from visual styling and avoids maintaining duplicate stylesheets.

### 4.2 Project Search, Filtering, and Sorting

The `updateProjects()` function combines three project controls:

- Keyword search.
- Category filtering.
- Alphabetical sorting.

The original project order is preserved in an array created from the existing project cards.

Each update performs the following operations:

1. Reads and normalizes the search input.
2. Retrieves the selected category.
3. Retrieves the selected sorting option.
4. Creates a copy of the original project order.
5. Applies alphabetical sorting when requested.
6. Checks each project against the search and category conditions.
7. Updates the visibility of matching and non-matching cards.
8. Reorders the existing DOM elements.
9. Displays an empty-state message when no projects match.

Project categories are defined using HTML `data-category` attributes.

Sorting uses `localeCompare()` to compare project titles. The original order remains available as a selectable option.

All operations are performed locally without additional network requests.

### 4.3 Skills and Technologies Section

Assignment 4 introduces a dedicated skills section containing four categories:

- Programming Languages.
- Web Development.
- Databases.
- Development Tools.

The section uses semantic headings, article elements, and unordered lists.

CSS Grid organizes the skill cards into two columns on larger screens and one column on smaller screens.

Flexbox allows individual skill tags to wrap according to the available space.

The section reuses the existing theme variables to maintain visual consistency across light and dark modes.

### 4.4 Interactive Project Details

Assignment 4 introduces an interactive project details feature using the native HTML `dialog` element.

Each project card contains a View Details button with a unique `data-project` attribute.

Project information is stored in a JavaScript object named `projectDetails`.

The object contains:

- Project title.
- Course information.
- Project overview.
- Project objective.
- Key features.

When a user selects a project, JavaScript retrieves the corresponding object and updates the shared dialog.

Text content is inserted using `textContent`. Feature list elements are generated using `createElement()`.

The previous feature list is cleared using `replaceChildren()` before the selected project's features are displayed.

The dialog is opened using:

```javascript
projectDialog.showModal();
```

It can be closed using:

- The close button.
- The Escape key.
- A click outside the dialog boundaries.

A single reusable dialog is used for both projects instead of duplicating modal structures.

The native dialog provides modal behavior and keyboard focus management. The background is visually dimmed using the CSS `::backdrop` pseudo-element.

The project card layout uses Flexbox and automatic margins to keep View Details buttons consistently positioned despite differences in content length.

### 4.5 Functional Contact Form

The contact form originally implemented in Assignment 2 performed client-side validation without sending messages.

Assignment 4 extends this functionality by integrating Formspree.

The existing validation rules are preserved:

- The name must not be empty.
- The email address must not be empty and must match the expected email format.
- The message must not be empty.

Input values are trimmed before validation.

If validation fails, field-specific feedback is displayed and the submission is stopped.

If validation succeeds, the application sends an asynchronous POST request to Formspree.

The submission workflow is:

```text
User submits form
        |
        v
Validate input fields
        |
        +--- Invalid ---> Display validation errors
        |
      Valid
        |
        v
Disable submit button
        |
        v
Display loading feedback
        |
        v
Send POST request to Formspree
        |
        +--- Success ---> Display confirmation and reset form
        |
        +--- Failure ---> Display error and preserve input
        |
        v
Restore submit button
```

The implementation uses `async/await` and `try/catch/finally` to manage asynchronous execution and error handling.

The submit button is temporarily disabled to prevent duplicate submissions.

The form is reset only after a successful HTTP response. Input values are preserved when submission fails.

### 4.6 Scroll Progress Indicator

The scroll progress indicator represents the user's position within the document.

The scrollable document height is calculated using:

```javascript
document.documentElement.scrollHeight - window.innerHeight
```

The progress value is calculated by dividing the current vertical scroll position by the scrollable document height.

The result is constrained to a range between 0 and 1.

The indicator is updated using a CSS transform:

```javascript
scrollProgress.style.transform = `scaleX(${progress})`;
```

Using a transform avoids repeatedly changing the element's layout width during scrolling.

Scroll updates are coordinated through `requestAnimationFrame()`.

A pending-update flag prevents multiple animation frame callbacks from being scheduled simultaneously.

The scroll listener is registered with the passive option.

### 4.7 Back-to-Top Button

The back-to-top button improves navigation through the increasingly long portfolio page.

The button is hidden when the vertical scroll position is less than or equal to 300 pixels.

It becomes visible when the user scrolls beyond that threshold.

Selecting the button invokes `window.scrollTo()` to return to the top of the document.

The implementation checks the user's reduced-motion preference when selecting the scrolling behavior.

The button has an accessible label and a visible keyboard focus indicator.

### 4.8 Project Reveal Animation

The project reveal animation uses `IntersectionObserver` to detect when project cards enter the viewport.

When a card becomes sufficiently visible, JavaScript replaces its pending animation class with the visible class.

The observer stops observing that card after the reveal occurs.

This avoids continuous manual viewport calculations during scrolling.

The animation is not initialized when the browser does not support IntersectionObserver or when the user has requested reduced motion.

## 5. External API Integration

### 5.1 GitHub REST API

The `loadGithubRepos()` function retrieves public repository information from the GitHub REST API.

**HTTP Method:** GET

**Endpoint:**

```text
https://api.github.com/users/Norahaldiri5/repos?per_page=100&sort=updated
```

The request uses the GitHub JSON media type through the Accept header.

The implementation:

1. Displays a loading message.
2. Clears previously displayed repository cards.
3. Sends the asynchronous GET request.
4. Checks the HTTP response status.
5. Parses the JSON response.
6. Verifies that the response contains an array.
7. Excludes forked repositories.
8. Selects up to six repositories.
9. Generates repository cards dynamically.
10. Displays the final repository count.

Each repository card contains its name, description, primary programming language, and GitHub link.

Fallback text is displayed when a repository description or primary language is unavailable.

A `DocumentFragment` is used to assemble repository cards before inserting them into the document.

The implementation uses a single repository-list request and does not require additional language requests for each repository.

API failures display a user-friendly error message and a Try again button.

### 5.2 Formspree API

Formspree processes contact form submissions and delivers messages to the configured email address.

**HTTP Method:** POST

**Endpoint:**

```text
https://formspree.io/f/xrpqvezq
```

**Request Headers:**

```text
Content-Type: application/json
Accept: application/json
```

**Request Body Example:**

```json
{
  "name": "Example User",
  "email": "user@example.com",
  "message": "Example portfolio inquiry."
}
```

The request body is serialized using `JSON.stringify()`.

The endpoint is defined in the HTML form action and retrieved through `contactForm.action`, avoiding duplication of the endpoint in JavaScript.

The application checks `response.ok` before displaying a success message.

Formspree is an external managed service. The portfolio does not implement its own email server or backend message-processing infrastructure.

### 5.3 API Comparison

| Property | GitHub REST API | Formspree |
| --- | --- | --- |
| HTTP Method | GET | POST |
| Purpose | Retrieve repository information | Submit contact messages |
| Data Format | JSON response | JSON request |
| Loading Feedback | Repository loading message | Sending message and disabled button |
| Error Handling | Error message and retry button | Error message and preserved form input |
| Authentication | Public unauthenticated request | Public form endpoint |
| Network Dependency | Required | Required |

## 6. Application State Management

The application uses native browser state and DOM properties instead of an external state management library.

| State | Storage or Representation | Persistence |
| --- | --- | --- |
| Theme preference | localStorage | Persistent across page reloads |
| Search keyword | Search input value | Transient |
| Project category | Filter dropdown value | Transient |
| Project sorting | Sort dropdown value | Transient |
| Project visibility | HTML hidden property | Transient |
| Selected project details | Shared dialog content | Transient |
| Repository information | Dynamically generated DOM elements | Retrieved on page load |
| Contact submission | Disabled button and feedback text | Transient |
| Scroll progress | Calculated scroll position | Transient |
| Back-to-top visibility | HTML hidden property | Transient |

Persistent storage is limited to the theme preference. Contact messages are not stored in browser localStorage.

## 7. UI/UX and Responsive Design

The application preserves its original blue-based visual identity while introducing new components that reuse the existing design system.

CSS custom properties provide consistent colors across different sections and themes.

Flexbox is used for navigation, project card layouts, contact links, and skill tags.

CSS Grid is used for skills and dynamically generated GitHub repository cards.

Media queries adapt the layout to smaller screens.

Responsive adjustments include:

- Stacking project cards vertically.
- Displaying skill cards in a single column.
- Adjusting header typography and spacing.
- Allowing navigation links to wrap.
- Reducing dialog padding on smaller screens.
- Adjusting the size and position of the back-to-top button.
- Maintaining readable form controls and content spacing.

User experience is improved through immediate search results, meaningful feedback, interactive project details, persistent theme preferences, and convenient navigation controls.

## 8. Accessibility

The application incorporates accessibility practices through semantic HTML, descriptive labels, keyboard support, and motion preferences.

Implemented accessibility features include:

- Semantic header, navigation, main, section, article, and footer elements.
- Structured heading hierarchy.
- Descriptive alternative text for project images.
- Associated labels for form inputs.
- Accessible names for icon-only buttons.
- ARIA labels for skill categories.
- ARIA live regions for dynamic status and validation feedback.
- Keyboard-accessible native modal dialogs.
- Escape-key support for closing project details.
- Visible focus indicators.
- Reduced-motion handling.
- Responsive layouts for different viewport sizes.

The decorative scroll progress indicator is marked with `aria-hidden="true"` because it does not require direct user interaction.

Automated Lighthouse accessibility audits returned a score of 100 in both recorded test sessions.

Automated accessibility results do not replace comprehensive manual accessibility testing.

## 9. Performance Optimization

The application uses several techniques to reduce unnecessary processing and resource loading.

| Technique | Implementation | Benefit |
| --- | --- | --- |
| Lazy Loading | `loading="lazy"` on project images | Defers loading images until they are needed. |
| Asynchronous Image Decoding | `decoding="async"` | Allows image decoding to occur asynchronously. |
| Native Browser Technologies | HTML, CSS, and vanilla JavaScript | Avoids additional framework dependencies. |
| Local Project Operations | Client-side search, filter, and sort | Avoids unnecessary network requests. |
| DocumentFragment | Repository card generation | Batches DOM insertion. |
| Single GitHub API Request | Repository-list endpoint | Reduces unnecessary API calls. |
| IntersectionObserver | Project reveal animation | Avoids continuous manual visibility calculations. |
| requestAnimationFrame | Scroll progress updates | Coordinates updates with browser rendering. |
| Passive Event Listener | Scroll event handling | Avoids unnecessary blocking of scrolling. |
| CSS Transforms | Scroll progress indicator | Avoids layout-width changes during scrolling. |
| CSS Refactoring | Consolidated repeated declarations | Reduces redundant styling rules. |

### 9.1 Lighthouse Evaluation

The publicly deployed application was evaluated using Google Lighthouse through Chrome DevTools on November 28, 2026.

| Category | iPhone 16 Preview | Nest Hub Max Preview |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

An additional Agentic Browsing evaluation returned 2/2 for both recorded device previews.

### 9.2 Recorded Viewport Configurations

| Device Preview | Viewport |
| --- | --- |
| iPhone 16 | 393 × 852 pixels |
| Nest Hub Max | 1280 × 800 pixels |

The results demonstrate strong automated quality scores during the recorded sessions.

Scores may vary depending on network conditions, browser configuration, device capabilities, and Lighthouse settings.

The recorded device previews represent browser emulation rather than testing on physical devices.

### 9.3 Search Engine Optimization

A meta description was added to provide a concise description of the portfolio's content.

Additional SEO-related practices include:

- A descriptive page title.
- Semantic HTML structure.
- Meaningful headings.
- Descriptive image alternative text.
- Accessible navigation links.
- Public deployment through HTTPS.

## 10. Security and Error Handling

### 10.1 Safe DOM Manipulation

Dynamic repository information and project details are inserted using `textContent` and DOM creation methods instead of injecting API-provided HTML.

This reduces the risk of unintended HTML interpretation and DOM-based injection.

### 10.2 Input Validation

The contact form validates required fields and email formatting before submitting data.

Client-side validation improves usability but is not considered a complete security boundary.

Server-side processing is handled by the external Formspree service.

### 10.3 External Links

External GitHub links that open in a new tab use:

```html
rel="noopener noreferrer"
```

This limits access from the newly opened page to the original browsing context.

### 10.4 Network Error Handling

GitHub API requests and Formspree submissions use asynchronous error handling.

The application checks HTTP response status and displays understandable feedback instead of exposing technical error details to visitors.

Technical errors are logged to the browser console for debugging.

### 10.5 Duplicate Submission Prevention

The contact form submit button is disabled while a submission is in progress.

The button is restored in the `finally` block regardless of the request outcome.

### 10.6 External Service Configuration

The GitHub integration uses public repository information without private authentication credentials.

The Formspree endpoint is a public submission URL rather than a private API secret.

The application does not require private database credentials or backend authentication tokens.

Contact form information is transmitted to Formspree for processing and email delivery.

## 11. Code Quality and Maintainability

Assignment 4 includes a dedicated code refinement stage to improve readability and maintainability without removing existing functionality.

### 11.1 HTML Organization

- Semantic elements organize the application into meaningful sections.
- Descriptive IDs and classes identify components.
- Data attributes associate project controls with their corresponding information.
- Comments identify major application sections.
- External service configuration is kept in the relevant HTML element.

### 11.2 CSS Organization

- CSS custom properties centralize theme colors.
- Styling rules are organized into logical sections.
- Repeated project card and button declarations were consolidated.
- Unnecessary blank lines were removed.
- Formatting and indentation were made more consistent.
- Responsive and accessibility-related styling was refined.
- Contact form feedback distinguishes submission outcomes.

### 11.3 JavaScript Organization

JavaScript is divided into functional sections covering:

- Theme persistence.
- Project search, filtering, and sorting.
- GitHub API integration.
- Contact form validation and submission.
- Project reveal animation.
- Interactive project details.
- Navigation enhancements.

Descriptive variable and function names improve readability.

Reusable functions such as `updateProjects()`, `loadGithubRepos()`, and `updateScrollUI()` separate major application responsibilities.

Unnecessary blank lines were removed without changing the existing JavaScript logic.

### 11.4 Reusability

The application uses shared components and reusable logic where appropriate.

Examples include:

- A single project details dialog for multiple projects.
- A shared function for search, filtering, and sorting.
- Centralized CSS theme variables.
- Reusable project and skill card styling.
- A shared repository-loading function for initial loading and retry operations.

### 11.5 Version Control

Development was performed incrementally using Git and GitHub.

Assignment 4 began with the completed Assignment 3 portfolio.

Separate commits were used for major features and improvements, including:

- Skills and technologies section.
- Interactive project details.
- Functional contact form.
- Scroll progress indicator and back-to-top button.
- Navigation and SEO improvements.
- CSS refactoring.
- JavaScript formatting improvements.
- Documentation updates.

Descriptive commit messages provide traceability throughout the development process.

AI-assisted changes are identified through commit attribution and supporting AI usage documentation.

## 12. Testing and Verification

Testing was performed incrementally during development to verify new functionality and reduce the risk of breaking existing features.

### 12.1 Recorded Functional Testing

| Feature | Verification | Status |
| --- | --- | --- |
| Skills Section | Section layout and navigation were reviewed during development. | Completed |
| Project Details | Project dialogs were tested after implementation. | Passed |
| Project Button Alignment | Button positioning was refined and visually verified. | Passed |
| Contact Form | Valid messages were submitted through Formspree. | Passed |
| Email Delivery | Submitted messages were received at the configured email address. | Passed |
| Live Deployment | The GitHub Pages URL was opened successfully. | Passed |
| Responsive Preview | iPhone 16 and Nest Hub Max previews were reviewed. | Completed |
| Lighthouse | Four main audit categories returned scores of 100. | Passed |

### 12.2 Regression Testing Checklist

The following checklist identifies additional verification steps for the final application.

- [x] Confirm that the selected theme persists after refreshing.
- [x] Confirm that keyword search returns the expected projects.
- [x] Confirm that unmatched searches display the empty-state message.
- [x] Confirm that category filtering works with keyword search.
- [x] Confirm that alphabetical sorting works in both directions.
- [x] Confirm that original project order can be restored.
- [x] Confirm that GitHub repository links open correctly.
- [x] Simulate GitHub API failure and verify retry behavior.
- [x] Confirm that empty contact form fields display validation errors.
- [x] Confirm that invalid email addresses are rejected.
- [x] Simulate contact submission failure and verify that input is preserved.
- [x] Confirm that the scroll progress indicator updates during scrolling.
- [x] Confirm that the back-to-top button appears and operates correctly.
- [x] Confirm that all navigation links reach their corresponding sections.
- [x] Confirm keyboard navigation and reduced-motion behavior.

### 12.3 Browser Compatibility

The application uses modern web standards and native browser APIs.

| Environment | Verification Status |
| --- | --- |
| Google Chrome | Development and deployment testing performed. |
| Chrome DevTools — iPhone 16 | Responsive preview and Lighthouse results recorded. |
| Chrome DevTools — Nest Hub Max | Responsive preview and Lighthouse results recorded. |
| Safari | Additional manual verification recommended. |
| Firefox | Additional manual verification recommended. |

Browser emulation does not establish full compatibility with physical devices or different browser engines.

## 13. Deployment

The application is publicly deployed using GitHub Pages.

**Repository:**

https://github.com/Norahaldiri5/202353070-NorahAldiri-assignment4

**Live Application:**

https://norahaldiri5.github.io/202353070-NorahAldiri-assignment4/

### Deployment Configuration

| Setting | Value |
| --- | --- |
| Hosting Platform | GitHub Pages |
| Deployment Source | Deploy from a branch |
| Branch | main |
| Directory | / (root) |
| Entry Point | index.html |

The application uses relative paths for local CSS, JavaScript, and image resources.

No build command or package installation is required.

GitHub Pages publishes the static files from the configured branch.

Internet connectivity remains necessary for the external GitHub and Formspree services.

### Presentation Files

The presentation slides and demo video are available in the `presentation/` folder. They are also submitted separately through Blackboard as required.

## 14. Technical Challenges and Solutions

| Challenge | Implemented Solution |
| --- | --- |
| Maintaining the existing visual identity | Reused existing CSS variables and design patterns. |
| Adding multiple project detail views without duplication | Implemented one shared native dialog populated dynamically. |
| Unequal project description lengths | Used Flexbox and automatic margins to align project detail buttons. |
| Sending contact messages without a custom backend | Integrated Formspree using asynchronous POST requests. |
| Preventing repeated form submissions | Disabled the submit button while a request was pending. |
| Handling external API failures | Added loading states, error feedback, and GitHub retry functionality. |
| Supporting navigation through a longer page | Added a scroll progress indicator and back-to-top button. |
| Avoiding excessive scroll-related updates | Used requestAnimationFrame and a pending-update flag. |
| Maintaining responsive navigation after adding sections | Refined mobile navigation styling to allow wrapping. |
| Managing accumulated CSS rules | Consolidated repeated declarations and improved formatting. |
| Improving JavaScript readability | Removed unnecessary blank lines while preserving functionality. |

These solutions were selected to extend the existing application without introducing unnecessary architectural complexity.

## 15. Known Limitations and Future Improvements

### Current Limitations

- GitHub repository information requires internet connectivity and is subject to API rate limits.
- Contact message delivery depends on Formspree availability and service restrictions.
- The application does not include a custom backend, database, or authentication system.
- Featured project details are maintained manually in the source code.
- Theme persistence depends on browser localStorage availability.
- Scroll progress is updated on scroll and resize events; dynamic content changes may temporarily affect its accuracy until the next update.
- Comprehensive physical-device and cross-browser testing has not yet been documented.
- Automated Lighthouse results do not guarantee complete accessibility or security.

### Future Improvements

- Expand the portfolio with additional academic and personal projects.
- Develop more detailed project case studies.
- Introduce automated functional and regression tests.
- Expand cross-browser and physical-device testing.
- Improve resilience when browser storage is unavailable.
- Automatically update scroll progress when dynamic content changes.
- Introduce additional contact form abuse-prevention measures if required.
- Add further professional achievements and certifications.

## 16. AI Integration

ChatGPT was used as a development assistant to support planning, implementation, debugging, code refinement, and technical documentation. AI assistance was also used to support presentation planning, slide content refinement, speaker script preparation, and video editing workflow.

AI assistance contributed to:

- Identifying suitable portfolio enhancements.
- Developing and refining the skills section.
- Implementing interactive project details.
- Reviewing project card and button alignment.
- Integrating Formspree with the existing contact form.
- Developing navigation enhancements.
- Reviewing CSS organization and maintainability.
- Removing unnecessary JavaScript whitespace.
- Preparing project documentation.

AI suggestions were evaluated against the existing application structure and project requirements.

Accepted changes were integrated incrementally and reviewed through development testing.

Detailed AI usage records, artifact evidence, and the responsible use declaration are provided separately in the AI Usage Report and supporting evidence submission.

[View AI Usage Report](ai-usage-report.md)

## 17. Conclusion

Assignment 4 transforms the previous portfolio into a publicly deployed and more complete personal web application.

The final implementation combines responsive design, persistent themes, dynamic repository retrieval, interactive project details, functional contact communication, and improved navigation.

The application preserves its lightweight front-end architecture while incorporating additional functionality and maintainability improvements.

The recorded Lighthouse results demonstrate strong automated performance, accessibility, best practices, and SEO outcomes.

The project reflects progressive development across all four assignments and the practical application of web engineering concepts.

---

© 2026 Norah Al Diri. All rights reserved.