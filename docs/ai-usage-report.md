# AI Usage Report — Assignment 4

**Student:** Norah Al Diri  
**Student ID:** 202353070  
**Date:** November 28, 2026  
**Course:** SWE 363 — Web Engineering and Development

## Source and scope

This report records AI assistance for Assignment 4, which extends the Assignment 3 portfolio. The evidence contains the two supplied, unchanged conversation exports: `assignment4_chat.pdf` (123 pages, ChatGPT) and `assignment4_chat2.pdf` (4 pages, Claude). The ChatGPT export identifies the model as `gpt-5.6-luna-wm`; the Claude model is not specified. Additional workflow details are based on my account of the development and presentation process. The exports reference some attachments and generated files without embedding their contents. Missing binaries are not reconstructed or represented as originals.

## Tools Used & Use Cases

**ChatGPT:** Requirements interpretation, repository setup, feature planning, review of HTML/CSS/JavaScript, debugging, Formspree integration, responsive testing guidance, deployment, Lighthouse interpretation, documentation, presentation drafting/comparison and speaking script preparation. I also used ChatGPT to prepare this evidence report and organize the supplied conversation exports.

**Claude:** Presentation only. I provided the presentation brief and actual Lighthouse screenshots. Claude created an initial deck. I also obtained a ChatGPT deck, asked ChatGPT to compare the two and produce a third improved version, then returned that version to Claude for visual redesign. I selected the redesigned eight-slide presentation. Claude was not used to implement the website code.

## Benefits & Challenges

AI helped extend the existing portfolio without replacing its visual identity. Suggestions supported accessible dialogs, reusable project data, asynchronous form submission, navigation controls, and clearer documentation. However, suggestions required review: the initial button layout did not meet my visual preferences; an alleged duplicate CSS hover selector was not present in my actual file and the assistant withdrew the claim; and the first Claude presentation was too crowded for the time limit. Download failures also required alternative approaches for JavaScript formatting and presentation files. I chose whitespace-only JavaScript cleanup instead of changing application behavior.

## Learning Outcomes

I practiced native HTML dialogs, data attributes, DOM updates, CSS Grid and Flexbox, automatic margins, theme variables, Fetch API POST requests, JSON, asynchronous error handling, duplicate submission prevention, scroll calculations, requestAnimationFrame, passive listeners, responsive previews, Lighthouse and GitHub Pages. I learned to compare AI suggestions against actual code and test results, distinguish a static front end from managed external services, and keep presentation content within a strict rubric and time limit.

## Responsible Use & Modifications

I retained the existing Assignment 3 functionality, reviewed suggested changes and integrated features incrementally. I requested revisions when the layout was not suitable and corrected the assistant when its CSS diagnosis did not match my file. The contact form was tested and messages were received. The deployed website opened successfully. Lighthouse recorded 100 in Performance, Accessibility, Best Practices and SEO in both iPhone 16 and Nest Hub Max browser previews. These are automated results, not physical-device or comprehensive cross-browser tests. The evidence does not independently verify every regression test or every commit. AI-assisted commit attribution was requested during development; the actual Git history should be checked before submission.

## Usage Log

| ID | Tool | Date | Purpose | Files affected | Changes / verification | Evidence path |
|---|---|---|---|---|---|---|
| A01 | ChatGPT | 2026-11-28 | Requirements and Repository | Project-wide; Git | Reviewed requirements and reused Assignment 3; repository push confirmed in the export. | `artifacts/A01_Requirements_and_Repository/` (pp. 1–14) |
| A02 | ChatGPT | 2026-11-28 | Skills Section | index.html; css/styles.css | Reviewed supplied code; added labels, theme-aware hover/focus and reduced-motion rules; requested responsive preview guidance. | `artifacts/A02_Skills_Section/` (pp. 15–27) |
| A03 | ChatGPT | 2026-11-28 | Project Details | index.html; css/styles.css; js/script.js | Reviewed supplied dialog code; suggested element guards and replaceChildren; preserved project categories in final HTML. | `artifacts/A03_Project_Details/` (pp. 28–38) |
| A04 | ChatGPT | 2026-11-28 | Project Button Layout | index.html; css/styles.css | Moved buttons inside cards after content; initial full-width layout was revised to centered aligned buttons in the broader development conversation; student confirmed testing. | `artifacts/A04_Project_Button_Layout/` (pp. 38–51) |
| A05 | ChatGPT | 2026-11-28 | Formspree Contact Form | index.html; js/script.js; css/styles.css | Reviewed endpoint, field names and required attributes; student reported success and receipt of messages. Existing validation retained. | `artifacts/A05_Formspree_Contact_Form/` (pp. 52–62) |
| A06 | ChatGPT | 2026-11-28 | Navigation Enhancements | index.html; css/styles.css; js/script.js | Reviewed progress indicator and back-to-top code; corrected script placement after button markup; reduced-motion behavior discussed. | `artifacts/A06_Navigation_Enhancements/` (pp. 62–77) |
| A07 | ChatGPT | 2026-11-28 | HTML Review and SEO | index.html | Reviewed markup, metadata and GitHub navigation link; student integrated description and navigation changes. | `artifacts/A07_HTML_Review_and_SEO/` (pp. 78–92) |
| A08 | ChatGPT | 2026-11-28 | CSS Review | css/styles.css | Suggested cleanup; duplicate hover-selector claim was challenged by student and withdrawn after screenshot review. Do not treat that claim as a confirmed defect. | `artifacts/A08_CSS_Review/` (pp. 93–96) |
| A09 | ChatGPT | 2026-11-28 | JavaScript Formatting | js/script.js | Whitespace cleanup only; student stated one blank line was retained between sections. Functional refactoring was not adopted. | `artifacts/A09_JavaScript_Formatting/` (pp. 95–100) |
| A10 | ChatGPT | 2026-11-28 | Deployment and Lighthouse | GitHub Pages; documentation | Deployment from main/root confirmed; Lighthouse scores of 100 in four categories recorded in browser previews. No physical-device or cross-browser claim. | `artifacts/A10_Deployment_and_Lighthouse/` (pp. 96–100) |
| A11 | ChatGPT | 2026-11-28 | README | README.md | Drafted/reviewed final feature list, setup, usage and results; flagged Markdown escaping and service wording. | `artifacts/A11_README/` (pp. 100–111) |
| A12 | ChatGPT | 2026-11-28 | Technical Documentation | docs/technical-documentation.md | Reviewed architecture, limitations, Markdown formatting and checklist; advised marking only tests actually performed. | `artifacts/A12_Technical_Documentation/` (pp. 111–115) |
| A13 | Claude | 2026-11-28 | Claude Initial Presentation | Presentation draft | Initial deck produced with 13 presented slides and one hidden backup; student found it too crowded. Original binary not supplied. | `artifacts/A13_Claude_Initial_Presentation/` (pp. 1–2) |
| A14 | ChatGPT | 2026-11-28 | ChatGPT Presentation Comparison | Presentation drafts | Compared Claude and ChatGPT decks; recommended shorter ChatGPT deck as base and requested combined visual improvements. Third deck binary not supplied. | `artifacts/A14_ChatGPT_Presentation_Comparison/` (pp. 115–118) |
| A15 | Claude | 2026-11-28 | Claude Presentation Redesign | Final presentation PPTX | Student requested less text and better design; Claude produced eight slides with notes and actual Lighthouse images; student selected this version. | `artifacts/A15_Claude_Presentation_Redesign/` (pp. 2–4) |
| A16 | ChatGPT | 2026-11-28 | Presentation Review and Script | Presentation; speaking script | Reviewed redesigned deck and drafted English speaking script; planned timing 6:55. Recording not verified. | `artifacts/A16_Presentation_Review_and_Script/` (pp. 118–123) |

## Evidence Notes

Each artifact folder contains an extracted text excerpt, original PDF pages, and `SOURCE_REFERENCE.txt`. Extracted text includes surrounding user messages and may contain PDF line-wrap or Arabic extraction artifacts; the original PDF is authoritative. The available initial ChatGPT deck and selected Claude redesign are included as PowerPoint files. The initial Claude deck and intermediate combined ChatGPT deck are referenced in the conversations but their original binaries were not supplied; add them if available. The full prompt in the Claude export is collapsed as a pasted attachment. No missing content has been invented. The evidence package itself was assembled with ChatGPT assistance.

## AI Usage Declaration

**Name:** Norah Al Diri  
**Student ID:** 202353070  
**Date:** November 28, 2026

I declare that I have disclosed my AI assistance for this assignment and that I understand and can explain the code I submit. I am responsible for reviewing, testing and verifying the final application, documentation and presentation. I understand that undeclared AI use or a false declaration may be treated as plagiarism under applicable university regulations.

*Review and confirm this declaration before submission. Add any missing original conversations or artifacts, including any additional AI assistance used after these exports were created.*