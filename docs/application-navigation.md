# Application navigation

Application opens at `#/courses?application`. Both Home and Learn link to this address, and the older `#/application` bookmark resolves there. The breadcrumb leads back to Learn.

## Choosing a course

The directory asks what the learner wants to do in English. Work & study contains English Tests, Jobs & Interviews, Presentations & Public Speaking, and Academic & Research Writing. Reading & expression contains Writing, Reading & Understanding, and Ideas & Expression. Each choice has one local course illustration, a title, and a short description of the work the learner can do. Both groups fit side by side on a wide screen and stack on a phone. The seven goals have no prescribed order.

Web rows link straight to their courses. The iPhone build bundles the seven illustrations and presents the same courses as a locked preview. A single availability message explains where they can be taken. Opening a course deep link on iPhone returns to this preview.

## Inside a course

- English Tests describes the skills and setting of IELTS and TOEIC before the learner selects one. Each exam loads on selection. IELTS keeps its Study and Practice modes and separate Academic and General Training material.
- Jobs & Interviews opens the next curriculum lesson and names it. The curriculum, résumé, cover letter, story bank, and mock interview also have individual entries. Career preferences sit inside a disclosure.
- Presentations, Academic Writing, and Ideas open the part containing the learner’s next lesson. Lesson outlines and practical tools share the desktop view. On a phone, a shortcut above the outline focuses the tools heading. Each lesson uses the course’s existing Study or Practice routes.
- Writing opens a prompt or resumes a draft. My Writing opens saved work. Prompt categories are available in a disclosure. Reading offers a first or resumed reading, saved words, three shelves, and illustrated stories.
- The shared shell owns the breadcrumb. Each parent is a link and the current location is plain text. On a phone the shell shows the nearest parent and the current location.
- On desktop, My Course can return to a saved Application route. Academic lesson numbers belong to their course when the sidebar and Progress describe the last visit.

## Visual and interaction details

Use the original WebP artwork in `public/assets/application/` with a reserved 3:2 space. Titles use Newsreader with sans-serif fallbacks for supported scripts. Body text uses Hanken Grotesk and available system fonts. Fine rules separate choices. A blue filled action starts or resumes the primary activity. Whole-row links, native disclosure controls, and visible keyboard focus support touch and keyboard navigation.

Before changing a course entry, follow it from Learn to a real lesson, practice task, or saved-work screen and return by its parent. Check keyboard activation, narrow layouts, and the locked preview in the packaged iPhone app.
