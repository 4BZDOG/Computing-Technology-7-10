# Computing Technology 7–10 (2022): official and trusted links

**Date checked: 10 October 2026.** Every URL below was requested with `curl -sS -L -o /dev/null -w "%{http_code}" --cacert /root/.ccr/ca-bundle.crt -A "Mozilla/5.0"` and returned **HTTP 200** (the final URL after any redirect is given where it differs). Failed requests were retried once or more. Links that could not be checked are listed in section 7 and are **not** used on `topics/resources.html`.

Base site: NSW Curriculum (curriculum.nsw.edu.au). NESA's syllabus text is © NESA, used under NESA's licence for NSW teachers' non-commercial educational use.

The NSW Curriculum site returns HTTP 200 for some unknown paths (a page that shows the site home). Unknown *content* ids return 404, and the pages below were checked by their title as well as their status.

## 1. Syllabus pages (curriculum.nsw.edu.au)

| Title | URL | Observed | Used on the resources page for |
|---|---|---|---|
| Course overview | https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022/overview | 200 | How the course is organised and the requirements for student learning. |
| Course structure and hours | https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022/overview/course | 200 | How the course is set out. |
| Rationale | https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022/rationale | 200 | Why the course is taught. |
| Aim | https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022/aim | 200 | The purpose of the course. |
| Outcomes | https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022/outcomes | 200 | The mainstream (CT5-…) and Life Skills (CTLS-…) outcome codes. |
| Content (all focus areas) | https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022/content | 200 | The focus areas and dot points. |
| Content: Stage 4, Modelling networks and social connections | …/content/stage-4/fa4eb87edb | 200 | Dot points for Years 7–8. |
| Content: Stage 4, Designing for user experience | …/content/stage-4/fa65d7b3f5 | 200 | Dot points for Years 7–8. |
| Content: Stage 4, Analysing data | …/content/stage-4/fa63d698d5 | 200 | Dot points for Years 7–8. |
| Content: Stage 4, Building mechatronic and automated systems | …/content/stage-4/fab473bd04 | 200 | Dot points for Years 7–8. |
| Content: Stage 4, Creating games and simulations | …/content/stage-4/fa4889157d | 200 | Dot points for Years 7–8. |
| Content: Stage 4, Developing apps and web software | …/content/stage-4/fafd862437 | 200 | Dot points for Years 7–8. |
| Content: Stage 5 (index) | …/content/stage-5 | 200 | Stage 5 tags for Years 9–10. |
| Content: Stage 5, each focus area | …/content/stage-5/fa4eb87edb, fa65d7b3f5, fa63d698d5, fab473bd04, fa4889157d, fafd862437 | 200 (all six) | Checked; the Stage 5 pages carry the same dot points. Not linked separately. |
| Content: Life Skills (index) | …/content/life-skills | 200 | Life Skills dot points. |
| Content: Life Skills, each focus area | …/content/life-skills/fa375d41e0, fa727c498b, fa449346a2, fa47328d90, fa31a91bf9, fab17244c1 | 200 (all six) | Checked; titles confirm the six Life Skills focus areas. Not linked separately. |
| Assessment | https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022/assessment | 200 | NESA's assessment materials for the syllabus. |
| Glossary | https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022/glossary | 200 | NESA's definitions of key words. |
| Teaching and learning (index) | https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022/teaching-and-learning | 200 | The index of teaching support for the syllabus. |
| Record of changes | https://curriculum.nsw.edu.au/resources/record-of-changes?syllabus=computing_7_10_2022 | 200 | The change log for this syllabus. |
| NESA website entry | https://www.nsw.gov.au/education-and-training/nesa/curriculum/tas/computing-technology-7-10-2022 | 200 | The NESA page that points to the syllabus. |

Notes on the syllabus pages:

- `https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022` returns 200 and redirects to `/overview`; the page uses `/overview`.
- `…/teaching-and-learning/teaching-advice`, `…/teaching-and-learning/teaching-resources` and `…/teaching-and-learning/record-of-changes` return 200 but show the site's generic "Home" page (the same bytes as an unknown path). They are **not** used. The working equivalents are in section 2.

## 2. Teaching and learning (curriculum.nsw.edu.au and nsw.gov.au)

| Title | URL | Observed | Used on the resources page for |
|---|---|---|---|
| Teaching advice (filtered to this syllabus) | https://curriculum.nsw.edu.au/resources/teaching-advice?syllabus=computing_7_10_2022 | 200 | NESA's teaching advice, filtered to Computing Technology 7–10. |
| Teaching resources (filtered to this syllabus) | https://curriculum.nsw.edu.au/resources/teaching-resources?syllabus=computing_7_10_2022 | 200 | Support material NESA lists for this syllabus. |
| Syllabus introduction videos | https://curriculum.nsw.edu.au/resources/syllabus-introduction-videos | 200 | NESA's introduction videos for the syllabus support material. |
| Aboriginal and Torres Strait Islander priorities | https://www.nsw.gov.au/education-and-training/nesa/aboriginal-education/aboriginal-and-torres-strait-islander-priorities | 200 | How the priorities are included in NSW syllabuses and what teachers should consider. |

The unfiltered `…/resources/teaching-advice` and `…/resources/teaching-resources` also return 200. The filtered versions are used because they name this syllabus.

## 3. Aboriginal education and Indigenous cultural and intellectual property

| Title | URL | Observed | Used on the resources page for |
|---|---|---|---|
| Aboriginal Education (NSW Curriculum) | https://curriculum.nsw.edu.au/aboriginal-education | 200 | NESA's Aboriginal education pages and how schools work with local Aboriginal communities. |
| Maiam nayri Wingara (Aboriginal and Torres Strait Islander Data Sovereignty) | https://www.maiamnayriwingara.org/ | 200 | Indigenous data sovereignty, which applies to the data dot points. |

## 4. Safety, privacy and cyber security

| Title | URL | Observed | Used on the resources page for |
|---|---|---|---|
| Your privacy rights (OAIC) | https://www.oaic.gov.au/privacy/your-privacy-rights | 200 | Plain-English summary of privacy rights under the Privacy Act. |
| Australian Privacy Principles (OAIC) | https://www.oaic.gov.au/privacy/australian-privacy-principles | 200 | The rules for handling personal information. |
| Notifiable data breaches (OAIC) | https://www.oaic.gov.au/privacy/notifiable-data-breaches | 200 | When a data breach must be reported. |
| Privacy Act 1988 (Cth) | https://www.legislation.gov.au/C2004A03712/latest/text | 200 | The Act itself. |
| Cybercrime Act 2001 (Cth) | https://www.legislation.gov.au/C2004A00937/latest/text | 200 | The law on unauthorised access to computer data and systems. |
| Copyright Act 1968 (Cth) | https://www.legislation.gov.au/C1968A00063/latest/text | 200 | Copyright in software, images and music. |
| Creative Commons licences | https://creativecommons.org/licenses/ | 200 | What each standard licence allows. |
| Digital devices and online services for students (NSW Department of Education policy PD/2020/0471) | https://education.nsw.gov.au/policy-library/policies/pd-2020-0471 | 200 | The rules on safe, respectful and responsible use in NSW public schools. |
| Privacy (NSW Department of Education) | https://education.nsw.gov.au/rights-and-accountability/privacy | 200 | How the department meets its privacy obligations. |

eSafety Commissioner and the Australian Cyber Security Centre: **not verified**, see section 7.

## 5. Coding and web references

| Title | URL | Observed | Used on the resources page for |
|---|---|---|---|
| Learn web development (MDN) | https://developer.mozilla.org/en-US/docs/Learn_web_development | 200 | A beginner course in HTML, CSS and JavaScript. |
| Structuring content with HTML (MDN) | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content | 200 | HTML elements and page structure. |
| CSS styling basics (MDN) | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics | 200 | Styling a page with CSS. |
| Dynamic scripting with JavaScript (MDN) | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting | 200 | Making a page respond to the user. |
| The Python Tutorial (docs.python.org) | https://docs.python.org/3/tutorial/ | 200 | The official beginner tutorial for Python. |
| micro:bit (micro:bit Educational Foundation) | https://www.microbit.org/ | 200 | A small programmable board for physical computing. |
| Scratch (MIT) | https://scratch.mit.edu/ | 200 | Block-based coding for games, animations and stories. |
| WCAG 2 Overview (W3C WAI) | https://www.w3.org/WAI/standards-guidelines/wcag/ | 200 | The accessibility standard. |
| Introduction to Web Accessibility (W3C WAI) | https://www.w3.org/WAI/fundamentals/accessibility-intro/ | 200 | Why accessible design matters. |
| Web Standards (W3C) | https://www.w3.org/standards/ | 200 | A high-level introduction to web standards. |

## 6. Life Skills and other course pages on this site

Not external links. The resources page links to these internal pages: `topics/toolkit.html`, `topics/project-guide.html`, `topics/glossary.html` and the six focus-area pages (`modelling-networks`, `user-experience`, `analysing-data`, `mechatronics`, `games-simulations`, `apps-web`).

## 7. Checked but not used

| Organisation / page | Result | Reason |
|---|---|---|
| eSafety Commissioner (https://www.esafety.gov.au/ and its young-people and educator pages) | Not reached. The bare domain returns 301 to www, then the www host returned 000 (connection closed or HTTP/2 INTERNAL_ERROR) on every attempt, over HTTP/2 and HTTP/1.1, with several user agents, at several times. | Cannot verify with a 200. Re-check before adding. |
| Australian Cyber Security Centre (https://www.cyber.gov.au/ and its protect-yourself and Essential Eight pages) | Not reached, same pattern as eSafety (000, empty reply). | Cannot verify with a 200. Re-check before adding. |
| AIATSIS (https://aiatsis.gov.au/, and the ethics code page) | 403, a Cloudflare "Just a moment…" bot challenge that curl cannot pass. | Cannot verify with a 200. |
| Scamwatch (https://www.scamwatch.gov.au/ and its pages) | 403, an Akamai "Access Denied" page. | Cannot verify with a 200. |
| ACCC scams pages (https://www.accc.gov.au/) | 403. | Cannot verify with a 200. |
| Moneysmart scams page | Redirects to a banking-scams page; the requested URL returned 403. | Not used. |
| Syllabus teaching-advice and teaching-resources pages without the `?syllabus=` filter | 200, but they show the site's generic "Home" page. | Not the syllabus content; the filtered versions are used. |
| NSW Department of Education cyber-safety pages (`/technology/cyber-safety`, `/technology/cyber-safety/…`) | 200 after redirect, but they lead to a staff sign-in page (ADFS). | Not public. |
| NSW Department of Education `/teaching-and-learning/technology-for-learning/cyber-safety`, `/student-wellbeing`, `/policy-library/policies/students-use-of-digital-devices-and-online-services` | 404 or redirect. | Not found at these paths. |
| education.gov.au, acma.gov.au, infrastructure.gov.au | 000 at the time of checking. | Not needed. |
| OAIC: privacy guidance for young people (`/privacy/privacy-guidance-for-young-people`) | 404. | Not found. |

## Added 10 October 2026 (second pass)

| Title | URL | Observed | Used on the resources page for |
|---|---|---|---|
| Kids Helpline | https://kidshelpline.com.au/ | 200 (title "Kids Helpline | Phone Counselling Service | 1800 55 1800") | Where a young person can get free support if something online worries them. |

Not verifiable from the build environment, so deliberately left out: eSafety Commissioner (esafety.gov.au) and the Australian Cyber Security Centre (cyber.gov.au) time out or return no reply on every request (curl over HTTP/1.1 and HTTP/2, and a headless browser); Scamwatch and AIATSIS return 403 to automated requests. Add them by hand after opening each page in a normal browser.
