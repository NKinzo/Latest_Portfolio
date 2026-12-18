# AI Log

<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

## Entry 1: 29/11/2026 — Homepage and catalog
- **User story:** US1-US3: Browse and filter tools
- **AI used:** Claude for the homepage outline; Gemini for the catalog loop.
- **What I asked:** Help plan the homepage and add category, keyword, and price filters.
- **What the AI suggested:** Separate the page header and main content. Gemini showed a simple loop that checks category and keyword before displaying a tool.
- **What I did:** I moved the homepage sections into `<main>`, kept my catalog page named `app.html`, and used the loop I could explain instead of the callback-heavy version. I chose one maximum-price field, not separate minimum and maximum fields.
- **How I tested it:** I checked category filtering, matching and non-matching searches, maximum-price results, empty results, invalid prices, and the 360px catalog layout.
- **What I learned:** A loop checks tools one at a time, and an `if` decides whether to show each one.

## Entry 2: 04/12/2026 — Tool details and pickup
- **User story:** US4-US6: View photos, condition, and pickup location
- **AI used:** Claude, with Gemini's thumbnail and styling suggestions.
- **What I asked:** Help build a tool detail page with photos, condition notes, and a pickup map.
- **What the AI suggested:** Store photos with each tool, let thumbnails change the main image, show a message when condition notes are missing, and embed a map.
- **What I did:** I kept the shared `script.js`, used a photo list for each tool, and kept the photo/condition information in the left column and pickup/request information in the right column. I also checked an invalid tool ID instead of letting it show the wrong tool.
- **How I tested it:** I clicked thumbnails, checked the no-condition message and invalid-ID message, and viewed the page at desktop and 360px widths.
- **What I learned:** A list can hold several photos for one tool, and clicking a thumbnail can change which photo is shown.

## Entry 3: 07/12/2026 — Lend form and inquiries
- **User story:** US7-US9: List tools and manage rental requests
- **AI used:** Gemini and Claude.
- **What I asked:** Help separate the Lend page from the catalog, accept tool listings, and show rental inquiries.
- **What the AI suggested:** Use form fields for listing details and save listings and inquiries in browser storage so they can be used across the pages.
- **What I did:** I kept tool photos optional, chose category and municipality dropdowns, and rejected accounts and online payment because they need services this front-end demo does not have.
- **How I tested it:** I checked required listing fields, photo uploads and their order, a saved listing in the catalog, a rental inquiry on the Lend page, and the no-inquiries message.
- **What I learned:** Browser storage keeps this demo's listings and inquiries in the same browser.

## Entry 4: 09/12/2026 — Scope and next changes
- **User story:** US4, US7, US9: Tool photos, rental dates, and inquiry actions
- **AI used:** Gemini and Claude for project-scope discussion.
- **What I asked:** Whether real photos, a date range, and actions for rental inquiries fit the project, and whether payment and chat were necessary.
- **What the AI suggested:** Keep payment and chat as future work; make the rental dates and inquiry status part of the current demo.
- **What I did:** I chose distinct real photos for the sample tools, start and end dates with an estimated total, and Accept, Decline, and Mark as returned actions. I kept estimates local and did not add payment, chat, or notifications.
- **How I tested it:** I checked that tool photos load, that dates count inclusively, and that each inquiry action changes the displayed status.
- **What I learned:** Counting both the first and last rental date gives the number of days in the request.

## Entry 5: 09/12/2026 — Final changes with Copilot
- **User story:** US4, US6-US9: Photo gallery, rental flow, and project organization
- **AI used:** Copilot SDK in VS Code.
- **What I asked:** Make the user stories and criteria match, show more than one sample photo on a detail page, move the detail and Lend pages into a folder, check the rental flow, and format the README to the project template.
- **What the AI suggested:** Keep each story identical in both documents, add a second credited photo to one sample tool, and update page paths after moving the files.
- **What I did:** I asked for the story/criteria comparison, added a second tiller photo to the Large Power Tiller example, and moved `detail.html` and `lend.html` into `pages/`. I kept the rest of the pages at the project root.
- **How I tested it:** I checked all nine story IDs and matching wording, opened the catalog and both pages, switched the second photo, submitted a sample listing, checked image loading, and ran `git diff --check`.
- **What I learned:** When a file moves into a folder, its links to images, styles, scripts, and other pages need updated paths.