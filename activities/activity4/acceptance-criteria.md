# Acceptance Criteria

<!--
Acceptance criteria tell you when a user story is DONE. Each one must be testable: pass or fail.
Write 2–3 criteria for every user story using this format:

Given [a situation], when [the user does something], then [this should happen].

Tips:
- Number them under their story: AC1.1 and AC1.2 belong to US1.
- Describe what the user SEES, not how the code works.
- Include at least one "what if it goes wrong" case per story (empty input, no results).
- Avoid vague words like "fast," "nice," or "easy." Could a classmate test it and agree it passed?

Example:
## US1: View today's menu
- AC1.1: Given I open the App page, when it loads, then I see each dish with its name, photo and price.
- AC1.2: Given no dishes are added yet, when I open the menu, then I see "No dishes today yet."

AC - Acceptance Criteria
-->

### Feature: Catalog Browsing

US1: As a small-scale farmer, I want to filter farming tools by category so that I can view only the type of equipment I need.
- AC1.1: Given I am in the catalog, when I select a category, then only tools in that category are shown.
- AC1.2: Given no tools match the selected category, when the catalog updates, then it shows "No equipment found."
- AC1.3: Given I use the filtered catalog at 360px wide, when I view the tools, then there is no horizontal scrolling.

US2: As a small-scale farmer, I want to search farming tools by keyword so that I can locate a specific tool by name.
- AC2.1: Given I enter a tool keyword, when the catalog updates, then matching tools are shown.
- AC2.2: Given no tools match my keyword, when the catalog updates, then it shows "No equipment found."
- AC2.3: Given I clear the search, when the catalog updates, then matching tools reappear under the other active filters.

US3: As a small-scale farmer, I want to filter farming tools by maximum daily rental rate so that I can find equipment within my budget.
- AC3.1: Given I enter a positive maximum rate, when the catalog updates, then tools at or below that daily rate are shown.
- AC3.2: Given I enter zero or a negative rate, when the catalog updates, then an error appears and the invalid rate is not applied.

### Feature: Tool Details

US4: As a small-scale farmer, I want to view a distinct real photo for each sample tool and select thumbnails when more photos are available so that I can recognize equipment before renting.
- AC4.1: Given I view the sample catalog, when tool cards load, then each sample tool has a different relevant real photo.
- AC4.2: Given a tool has multiple photos, when I select a thumbnail, then it becomes the main photo; a one-photo tool has no empty thumbnails.

US5: As a small-scale farmer, I want to view a tool's condition description so that I can check its working state before renting.
- AC5.1: Given I open a tool's details, when the page loads, then I see its condition notes.
- AC5.2: Given no condition notes were entered, when the details load, then I see "No condition notes provided."

US6: As a small-scale farmer, I want to view a tool's pickup location card with a map pin so that I can verify where to collect the equipment.
- AC6.1: Given I open a tool's details, when the pickup card loads, then it shows the pickup location and a map pin.
- AC6.2: Given I view details on a desktop or 360px screen, when the page loads, then equipment details appear left of pickup/request on desktop and the page has no horizontal scrolling on mobile.

### Feature: Equipment Rental

US7: As a small-scale farmer, I want to submit a rental inquiry for a date range and see an estimated total so that I can plan how long I need the tool and what it may cost.
- AC7.1: Given I choose valid dates, when I view the estimate and submit, then both dates count and the confirmation shows the range and estimated total.
- AC7.2: Given dates or request details are missing or invalid, when I submit, then an error appears and the inquiry is not saved.

US8: As a small-scale farmer, I want to add an idle tool with details and optional photos so it appears in the demo catalog.
- AC8.1: Given I enter valid required listing details, when I submit, then the listing appears in this browser's catalog with its description and pickup location.
- AC8.2: Given a required detail is missing or the rate is not positive, when I submit, then an error appears and the listing is not saved.
- AC8.3: Given I add up to five photos, when they are prepared for a listing, then they appear in order and are compressed to fit within 3 MB total; more than five photos or an unreadable image shows an error, and no-photo listings use a category image.
- AC8.4: Given I list equipment such as a tractor, when I choose Field Machinery, then the listing appears under that catalog category.
- AC8.5: Given my equipment does not fit another category, when I select Other Farm Equipment and submit a valid listing, then it appears under that catalog category with its entered name.

US9: As a tool owner, I want to manage rental inquiries so that I can track requests through acceptance, decline, and return of the tool.
- AC9.1: Given I open the Rental Inquiries page with requests, when I review them, then I see each tool, date range, and status; pending requests offer Accept/Decline and accepted requests offer Mark as returned.
- AC9.2: Given no requests exist, when I open the Rental Inquiries page, then I see "No rental inquiries yet."
- AC9.3: Given I accept, decline, or mark a request returned, when saved, then accepted requests stay active, declined/returned requests move to history, and statuses persist after reload. A save error keeps the old status.
