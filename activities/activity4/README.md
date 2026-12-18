# AniLend

AniLend helps farmers in Bukidnon find and share farming equipment locally.

## Problem

Farmers may need tools such as tillers, water pumps, generators, and sprayers for short periods, making it costly to buy equipment they use only occasionally. Meanwhile, farmers who own these tools may leave them idle between uses and need a convenient way to offer them to other local farmers.

## Target Users

Farmers who need equipment for short-term use or want to lend out equipment they own.

## Solution

AniLend lets farmers browse and filter equipment by category, keyword, and daily rate; view photos, condition, and pickup locations; and submit rental inquiries for a date range with an estimated total. Farmers can also list equipment with photos, a daily rate, details, and a pickup municipality, including items that do not fit an existing category under Other Farm Equipment. Listings and inquiries are stored in the current browser; the demo has no accounts or backend.

## Main Feature

Farmers find and request equipment to rent, while also listing their own equipment and managing the rental inquiries they receive.

## Pages

- Homepage (`index.html`): Introduces AniLend and links to equipment categories.
- App page (`app.html`): Shows the catalog with search, category, and daily-rate filters.
- Tool details (`pages/detail.html`): Shows tool photos, condition, pickup location, and a date-range rental request with an estimate.
- Lend (`pages/lend.html`): Lets owners add equipment with photos, details, a pickup municipality, and an Other Farm Equipment category for items that do not fit elsewhere.
- Rental Inquiries (`pages/inquiries.html`): Lets owners review, accept, decline, and mark requests as returned.

## Team

- John Paul E. Cedenio – Project lead and primary developer
- Jhian Ryll Cutin – Project team member

## Live Link

[Open AniLend](https://johnpaulgit.github.io/final-project-cedenio-cutin/index.html)

## Run locally

Open `index.html` in a browser. Listings and rental inquiries are stored in that
browser's local storage, so this demo does not sync data between devices or
browsers. Uploaded photos are stored locally in the same browser.

## Scope and limitations

AniLend is a front-end demonstration, not a live rental service. Borrower
requests and owner status changes are stored only in the current browser; the
prototype has no accounts, backend, or cross-device synchronization. Accepting,
declining, or marking a request as returned does not contact or notify the
borrower. Date ranges and rental totals are estimates only: AniLend does not
check equipment availability, process payments, or provide chat or
notifications. A real service would need secure server-side data, identity,
communication, and payment integrations.

## Tool photo credits

These sample tool photos are distributed under their listed licenses. The local
copies are resized versions for the interface:

- "Rotary Tiller." by DakilAuctioneers, via [Flickr](https://www.flickr.com/photos/29694550@N06/21599205722), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "Power Tiller = 耕うん機" by JIRCAS, via [Flickr](https://www.flickr.com/photos/148158860@N03/36660971136), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "Powerful axial pump lifting water from the irrigation canal" by water.alternatives, via [Flickr](https://www.flickr.com/photos/143925215@N04/37275843605), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "The tiller adds a dash of colour to the scene" by shankar s., via [Flickr](https://www.flickr.com/photos/77742560@N06/46049999882), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "These Cattle Egrets are waiting for small animals which may be unearthed by the tiller" by shankar s., via [Flickr](https://www.flickr.com/photos/77742560@N06/31160822547), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "20111209-NRCS-LSC-0158" by USDAgov, via [Flickr](https://www.flickr.com/photos/41284017@N08/6502420167), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "submersible pump~hydropower plant" by hydropower plant spare parts, via [Flickr](https://www.flickr.com/photos/155465643@N06/24705789557), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "Propane Generator - Champion 3800-Watt Dual Fuel RV Ready Portable Generator" by QuietHut, via [Flickr](https://www.flickr.com/photos/154900222@N05/46397191342), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "Honda EU7000IS Inverter Generator" by QuietHut, via [Flickr](https://www.flickr.com/photos/154900222@N05/40229947292), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "Diesel generators at ATR" by Idaho National Laboratory, via [Flickr](https://www.flickr.com/photos/30369883@N03/9193594289), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "1960. Backpack sprayer used to treat blister rust with Actidione. Control spray test at Oregon State University, Corvallis, Oregon." by USDA Forest Service, via [Flickr](https://www.flickr.com/photos/151887236@N05/46216108454), [Public Domain Mark 1.0](https://creativecommons.org/publicdomain/mark/1.0/).
- "Agricultural tiller at Feeringbury Manor, Feering Essex England 1" by Acabashi, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Agricultural_tiller_at_Feeringbury_Manor,_Feering_Essex_England_1.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- "Agricultural irrigation pump set with borewell, Vrindavan, Uttar Pradesh, India" by Gannu03, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Agricultural_irrigation_pump_set_with_borewell,_Vrindavan,_Uttar_Pradesh,_India.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- "Gasoline-powered portable generators (5884715763)" by the National Institute of Standards and Technology, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gasoline-powered_portable_generators_(5884715763).jpg), public domain.
- "Knapsack sprayer" by Safapalanadan94, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Knapsack_sprayer.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- "Combine Harvester at Corston Field Farm" by Maurice Pullin, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Combine_Harvester_at_Corston_Field_Farm_-_geograph.org.uk_-_956405.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/).

User-uploaded listing photos are supplied by the listing owner.
