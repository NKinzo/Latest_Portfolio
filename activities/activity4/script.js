const pageAssetPrefix = window.location.pathname.includes("/pages/")
  ? "../"
  : "";

function resolveAssetPath(path) {
  if (/^(data:|blob:|https?:|\/)/i.test(path)) return path;
  return `${pageAssetPrefix}${path}`;
}

const categoryImages = {
  "Field Machinery": "images/tiller.jpg",
  "Water & Irrigation": "images/water-pump-irrigation.jpg",
  "Power Equipment": "images/portable-generator.jpg",
  "Crop Care": "images/backpack-sprayer.jpg",
  "Harvesting Equipment": "images/combine-harvester-fallback.jpg",
  "Other Farm Equipment": "images/other-farm-equipment.svg",
};
const categoryPhotoSets = {
  "Field Machinery": [
    categoryImages["Field Machinery"],
    "images/power-tiller-field.jpg",
  ],
  "Water & Irrigation": [categoryImages["Water & Irrigation"]],
  "Power Equipment": [categoryImages["Power Equipment"]],
  "Crop Care": [categoryImages["Crop Care"]],
  "Harvesting Equipment": [categoryImages["Harvesting Equipment"]],
  "Other Farm Equipment": [categoryImages["Other Farm Equipment"]],
};

const pickupLocations = {
  "Manolo Fortich, Bukidnon": { lat: 8.3672, lng: 124.8644 },
  "Malaybalay City, Bukidnon": { lat: 8.1575, lng: 125.1278 },
  "Valencia City, Bukidnon": { lat: 7.9064, lng: 125.0942 },
  "Impasug-ong, Bukidnon": { lat: 8.3036, lng: 125.0003 },
};

const tools = [
  {
    id: 1,
    name: "Rotary Tiller",
    category: "Field Machinery",
    dailyRate: 300,
    photos: [
      "images/tiller.jpg",
      "images/power-tiller-field.jpg",
      "images/tiller-farm.jpg",
    ],
    description:
      "A walk-behind rotary tiller for loosening and preparing soil in small plots and garden beds.",
    condition:
      "Starts and runs. Blades show light wear; check them before use.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "",
  },
  {
    id: 2,
    name: "Mini Power Tiller",
    category: "Field Machinery",
    dailyRate: 250,
    photos: ["images/power-tiller-field.jpg", "images/tiller-farm.jpg"],
    description:
      "A compact power tiller suited to narrow plots and routine soil preparation.",
    condition:
      "Used, with surface wear on the frame. Controls and blades are present.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 3,
    name: "Large Power Tiller",
    category: "Field Machinery",
    dailyRate: 500,
    photos: ["images/tiller-farm.jpg", "images/tiller-second-view.jpg"],
    description:
      "A larger power tiller for preparing wider fields and heavier soil.",
    condition:
      "Engine starts and tines are fitted. Clean soil from the blades after use.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 4,
    name: "Gasoline Water Pump",
    category: "Water & Irrigation",
    dailyRate: 200,
    photos: ["images/water-pump-irrigation.jpg", "images/water-pump-engine.jpg"],
    description:
      "A gasoline-powered pump for moving water to small fields, gardens, or drainage areas.",
    condition:
      "Pump and hose connections are included. Check the fuel and prime the pump before use.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 5,
    name: "Diesel Water Pump",
    category: "Water & Irrigation",
    dailyRate: 250,
    photos: ["images/water-pump-engine.jpg", "images/irrigation-pump-set.jpg"],
    description:
      "A diesel water pump for irrigation and transferring water over longer work periods.",
    condition:
      "Engine shows normal use marks. Inspect the intake and outlet hoses before starting.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 6,
    name: "Submersible Water Pump",
    category: "Water & Irrigation",
    dailyRate: 200,
    photos: ["images/submersible-pump.jpg", "images/water-pump-irrigation.jpg"],
    description:
      "A submersible pump for drawing water from wells, tanks, or flooded areas.",
    condition:
      "Cable and pump body are included. Check the power cable and seals before submerging.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 7,
    name: "Portable Generator",
    category: "Power Equipment",
    dailyRate: 350,
    photos: ["images/portable-generator.jpg", "images/gasoline-generators.jpg"],
    description:
      "A portable generator for temporary power at a farm, work site, or outdoor location.",
    condition:
      "Starts and produces power. Check the oil level and outlets before connecting equipment.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 8,
    name: "Compact Generator",
    category: "Power Equipment",
    dailyRate: 200,
    photos: ["images/compact-generator.jpg", "images/portable-generator.jpg"],
    description:
      "A compact generator for powering a few small tools or lights away from a mains supply.",
    condition:
      "Used with minor casing marks. Keep vents clear and test the outlets before use.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 9,
    name: "Diesel Generator",
    category: "Power Equipment",
    dailyRate: 600,
    photos: ["images/diesel-generator.jpg", "images/gasoline-generators.jpg"],
    description:
      "A diesel generator for supplying power to farm equipment during longer jobs.",
    condition:
      "Frame shows signs of use. Check fuel, oil, and grounding before operation.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 10,
    name: "Backpack Power Sprayer",
    category: "Crop Care",
    dailyRate: 100,
    photos: ["images/backpack-sprayer.jpg", "images/knapsack-sprayer.jpg"],
    description:
      "A backpack sprayer for applying water or crop treatments across small fields and garden rows.",
    condition: "Clean tank and working pump; straps are in good condition.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "",
  },
  {
    id: 11,
    name: "Compact Agricultural Tiller",
    category: "Field Machinery",
    dailyRate: 250,
    photos: ["images/compact-tiller.jpg", "images/tiller.jpg"],
    description:
      "A compact agricultural tiller for turning soil and preparing planting beds.",
    condition:
      "Used machine with visible paint wear. Check the tines and fasteners before use.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "",
  },
  {
    id: 12,
    name: "Irrigation Pump Set",
    category: "Water & Irrigation",
    dailyRate: 300,
    photos: [
      "images/irrigation-pump-set.jpg",
      "images/water-pump-irrigation.jpg",
      "images/water-pump-engine.jpg",
    ],
    description:
      "An irrigation pump set for moving water from a source to crop rows or storage tanks.",
    condition:
      "Pump set is shown with its drive and connections. Inspect hoses and fittings before operation.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "",
  },
  {
    id: 13,
    name: "Gasoline Generator Set",
    category: "Power Equipment",
    dailyRate: 400,
    photos: [
      "images/gasoline-generators.jpg",
      "images/portable-generator.jpg",
      "images/compact-generator.jpg",
    ],
    description:
      "A gasoline generator set for temporary farm power and operating small electric equipment.",
    condition:
      "Shows ordinary handling marks. Check the fuel, oil, and power outlets before use.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "",
  },
  {
    id: 14,
    name: "Knapsack Sprayer",
    category: "Crop Care",
    dailyRate: 100,
    photos: ["images/knapsack-sprayer.jpg", "images/backpack-sprayer.jpg"],
    description:
      "A manual knapsack sprayer for applying crop treatments to plants and garden rows.",
    condition:
      "Tank and straps are present. Check the hose, seals, and nozzle for leaks before filling.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "",
  },
];
// Reads a saved list from localStorage, or an empty list if nothing is saved yet.
function loadList(key) {
  const saved = localStorage.getItem(key);
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

// Saves a list to localStorage as text.
function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

// Tools added through the Lend page, combined with the sample tools above.
const legacyCategoryMap = {
  Tillers: "Field Machinery",
  "Water Pumps": "Water & Irrigation",
  Generators: "Power Equipment",
  Sprayers: "Crop Care",
  Harvesters: "Harvesting Equipment",
};
const lentTools = loadList("lentTools").map(function (tool) {
  return {
    ...tool,
    category: legacyCategoryMap[tool.category] || tool.category,
  };
});
const allTools = tools.concat(lentTools);

// Every rental inquiry submitted so far.
const rentalInquiries = loadList("rentalInquiries");

const toolGrid = document.getElementById("tool-grid");
const searchInput = document.getElementById("search-input");
const rateInput = document.getElementById("rate-input");
const rateError = document.getElementById("rate-error");
const categoryButtons = document.querySelectorAll(".category-filter button");
const requestedCategory = new URLSearchParams(window.location.search).get("category");
let activeCategory = Array.from(categoryButtons).some(function (button) {
  return button.dataset.category === requestedCategory;
})
  ? requestedCategory
  : "All";

function selectCategory(category) {
  activeCategory = category;
  showTools();
}

function showTools() {
  const keyword = searchInput.value.toLowerCase().trim();
  const rateText = rateInput.value.trim();
  const maxRate = Number(rateText);
  const invalidRate =
    rateText !== "" && (!Number.isFinite(maxRate) || maxRate <= 0);
  rateError.hidden = !invalidRate;
  rateInput.classList.toggle("invalid", invalidRate);
  for (const button of categoryButtons) {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  }
  let cards = "";
  for (const tool of allTools) {
    const inCategory =
      activeCategory === "All" || tool.category === activeCategory;
    const hasKeyword = tool.name.toLowerCase().includes(keyword);
    const withinBudget =
      rateText === "" || invalidRate || tool.dailyRate <= maxRate;
    if (inCategory && hasKeyword && withinBudget) {
      cards += `<article class="tool-card">
            <a class="card-link" href="pages/detail.html?id=${encodeURIComponent(tool.id)}">
            <img src="${escapeHtml(resolveAssetPath(tool.photos[0]))}" alt="${escapeHtml(tool.name)}">
            <h2>${escapeHtml(tool.name)}</h2>
            <p>₱${tool.dailyRate} / day</p>
            </a>
            </article>`;
    }
  }
  if (cards === "") cards = '<p class="empty-state">No equipment found</p>';
  toolGrid.innerHTML = cards;
}
if (toolGrid) {
  showTools();
}

const mainPhoto = document.getElementById("main-photo");
const thumbList = document.getElementById("thumb-list");
let currentTool = null;

function selectPhoto(photoSrc, clickedBtn) {
  mainPhoto.src = photoSrc;
  for (const btn of document.querySelectorAll(".thumb")) {
    btn.classList.remove("active");
    btn.setAttribute("aria-pressed", "false");
  }
  clickedBtn.classList.add("active");
  clickedBtn.setAttribute("aria-pressed", "true");
}
function showToolDetail() {
  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const toolInfo = document.getElementById("tool-info");
  currentTool = null;
  for (const tool of allTools) {
    if (tool.id === id) currentTool = tool;
  }
  if (currentTool === null) {
    document.getElementById("tool-name").textContent = "Tool not found";
    mainPhoto.hidden = true;
    toolInfo.hidden = true;
    return;
  }
  document.title = `${currentTool.name} | AniLend`;
  document.getElementById("tool-name").textContent = currentTool.name;
  document.getElementById("tool-category").textContent = currentTool.category;
  document.getElementById("tool-rate").textContent =
    `₱${currentTool.dailyRate} / day`;

  const notes = (currentTool.condition || "").trim();
  document.getElementById("tool-condition").textContent =
    notes === "" ? "No condition notes provided" : notes;
  const description = (currentTool.description || "").trim();
  document.getElementById("tool-description").textContent =
    description === "" ? "No tool description provided" : description;
  const municipality = (currentTool.municipality || "Bukidnon").trim();
  const street = (currentTool.streetAddress || "").trim();
  document.getElementById("tool-pickup").textContent =
    street === "" ? municipality : `${street}, ${municipality}`;

  const coords = pickupLocations[municipality] || {
    lat: 8.1575,
    lng: 125.1278,
  };
  const offset = 0.02;
  const bbox = `${coords.lng - offset},${coords.lat - offset},${coords.lng + offset},${coords.lat + offset}`;
  const pickupMap = document.getElementById("pickup-map");
  pickupMap.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${coords.lat},${coords.lng}`;
  pickupMap.title = `Pickup location map for ${municipality}`;
  mainPhoto.src = resolveAssetPath(currentTool.photos[0]);
  mainPhoto.alt = currentTool.name;
  thumbList.innerHTML = "";
  thumbList.hidden = true;
  if (!Array.isArray(currentTool.photos) || currentTool.photos.length <= 1) {
    return;
  }
  thumbList.hidden = false;
  for (let i = 0; i < currentTool.photos.length; i++) {
    const src = currentTool.photos[i];
    const button = document.createElement("button");
    button.type = "button";
    button.className = `thumb${i === 0 ? " active" : ""}`;
    button.setAttribute("aria-pressed", String(i === 0));
    button.setAttribute("aria-label", `${currentTool.name}, photo ${i + 1}`);
    const image = document.createElement("img");
    image.src = resolveAssetPath(src);
    image.alt = `${currentTool.name} view ${i + 1}`;
    button.appendChild(image);
    button.addEventListener("click", function () {
      selectPhoto(resolveAssetPath(src), button);
    });
    thumbList.appendChild(button);
  }
}


const inquiryStartDate = document.getElementById("inquiry-start-date");
const inquiryEndDate = document.getElementById("inquiry-end-date");
const inquiryDescription = document.getElementById("inquiry-description");
const inquiryConfirmation = document.getElementById("inquiry-confirmation");
const inquiryStartDateError = document.getElementById(
  "inquiry-start-date-error",
);
const inquiryEndDateError = document.getElementById("inquiry-end-date-error");
const rentalEstimate = document.getElementById("rental-estimate");

function getLocalDateString(date) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}

function getRentalDays(startDate, endDate) {
  const startTime = Date.parse(`${startDate}T00:00:00Z`);
  const endTime = Date.parse(`${endDate}T00:00:00Z`);
  if (
    !Number.isFinite(startTime) ||
    !Number.isFinite(endTime) ||
    endTime < startTime
  ) {
    return 0;
  }
  return Math.floor((endTime - startTime) / 86400000) + 1;
}

if (inquiryStartDate && inquiryEndDate) {
  const today = getLocalDateString(new Date());
  inquiryStartDate.min = today;
  inquiryEndDate.min = today;

  inquiryStartDate.addEventListener("input", function () {
    inquiryEndDate.min = inquiryStartDate.value || today;
    inquiryStartDate.classList.remove("invalid");
    inquiryStartDateError.hidden = true;
    updateRentalEstimate();
  });
  inquiryEndDate.addEventListener("input", function () {
    inquiryEndDate.classList.remove("invalid");
    inquiryEndDateError.hidden = true;
    updateRentalEstimate();
  });
}

function updateRentalEstimate() {
  if (!rentalEstimate || !currentTool) return;
  const startDate = inquiryStartDate.value;
  const endDate = inquiryEndDate.value;
  const rentalDays = getRentalDays(startDate, endDate);
  if (rentalDays === 0) {
    rentalEstimate.textContent =
      "Choose a valid rental start and end date to see the estimate.";
    return;
  }
  const estimatedTotal = rentalDays * currentTool.dailyRate;
  rentalEstimate.textContent =
    `${rentalDays} day${rentalDays === 1 ? "" : "s"} × ` +
    `₱${currentTool.dailyRate.toLocaleString("en-PH")} per day = ` +
    `₱${estimatedTotal.toLocaleString("en-PH")} estimated total. ` +
    "Payment is not handled on AniLend.";
}

function submitInquiry() {
  if (!currentTool) return;
  const startDate = inquiryStartDate.value;
  const endDate = inquiryEndDate.value;
  const description = inquiryDescription.value.trim();

  const today = getLocalDateString(new Date());
  const startDateIsInvalid = startDate === "" || startDate < today;
  const endDateIsInvalid =
    endDate === "" || startDate === "" || endDate < startDate;
  inquiryStartDate.classList.toggle("invalid", startDateIsInvalid);
  inquiryEndDate.classList.toggle("invalid", endDateIsInvalid);
  inquiryDescription.classList.toggle("invalid", description === "");
  inquiryStartDateError.hidden = !startDateIsInvalid;
  inquiryEndDateError.hidden = !endDateIsInvalid;

  if (startDateIsInvalid || endDateIsInvalid || description === "") {
    inquiryConfirmation.hidden = true;
    return;
  }

  const durationDays = getRentalDays(startDate, endDate);
  const estimatedTotal = durationDays * currentTool.dailyRate;
  const inquiry = {
    tool: currentTool.name,
    toolId: currentTool.id,
    startDate: startDate,
    endDate: endDate,
    durationDays: durationDays,
    dailyRate: currentTool.dailyRate,
    estimatedTotal: estimatedTotal,
    description: description,
    status: "pending",
  };
  try {
    saveList("rentalInquiries", rentalInquiries.concat(inquiry));
  } catch (error) {
    inquiryConfirmation.textContent =
      "Could not save the request in this browser. Check available storage and try again.";
    inquiryConfirmation.classList.add("error-text");
    inquiryConfirmation.hidden = false;
    return;
  }
  rentalInquiries.push(inquiry);

  inquiryStartDate.value = "";
  inquiryEndDate.value = "";
  inquiryEndDate.min = inquiryStartDate.min;
  inquiryDescription.value = "";
  inquiryStartDateError.hidden = true;
  inquiryEndDateError.hidden = true;
  inquiryStartDate.classList.remove("invalid");
  inquiryEndDate.classList.remove("invalid");
  inquiryDescription.classList.remove("invalid");
  updateRentalEstimate();

  inquiryConfirmation.textContent =
    `Request saved in this browser for ${currentTool.name}, ` +
    `${startDate} to ${endDate} (${durationDays} days). Estimated total: ` +
    `₱${estimatedTotal.toLocaleString("en-PH")}.`;
  inquiryConfirmation.classList.remove("error-text");
  inquiryConfirmation.hidden = false;
}

if (mainPhoto) showToolDetail();


const listingName = document.getElementById("listing-name");
const listingCategory = document.getElementById("listing-category");
const listingRate = document.getElementById("listing-rate");
const listingRateError = document.getElementById("listing-rate-error");
const listingMunicipality = document.getElementById("listing-municipality");
const listingCondition = document.getElementById("listing-condition");
const listingDescription = document.getElementById("listing-description");
const listingPhotos = document.getElementById("listing-photos");
const listingConfirmation = document.getElementById("listing-confirmation");
const listingPhotosError = document.getElementById("listing-photos-error");
const listingPhotoPreview = document.getElementById("listing-photo-preview");
const listingPhotoSlotLabels = [
  "Cover photo",
  "Photo 2",
  "Photo 3",
  "Photo 4",
  "Photo 5",
];

function renderListingPhotoSlots(files) {
  listingPhotoPreview.replaceChildren();
  for (let i = 0; i < listingPhotoSlotLabels.length; i++) {
    const slot = document.createElement("div");
    slot.className = `listing-photo-slot${i === 0 ? " listing-photo-cover" : ""}`;
    if (files[i]) {
      const image = document.createElement("img");
      const objectUrl = URL.createObjectURL(files[i]);
      image.src = objectUrl;
      image.alt = `Preview of ${files[i].name}`;
      image.addEventListener(
        "load",
        function () {
          URL.revokeObjectURL(objectUrl);
        },
        { once: true },
      );
      image.addEventListener(
        "error",
        function () {
          URL.revokeObjectURL(objectUrl);
        },
        { once: true },
      );
      slot.appendChild(image);
    } else {
      const label = document.createElement("span");
      label.textContent = listingPhotoSlotLabels[i];
      slot.appendChild(label);
    }
    listingPhotoPreview.appendChild(slot);
  }
}

function getListingPhotoError(files) {
  if (files.length > 5) return "Choose no more than 5 photos.";
  if (
    files.some(function (file) {
      return !file.type.startsWith("image/");
    })
  ) {
    return "Choose image files only.";
  }
  return "";
}

function compressPhoto(file, maxBytes) {
  return new Promise(function (resolve, reject) {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = function () {
      URL.revokeObjectURL(objectUrl);
      if (!image.naturalWidth || !image.naturalHeight) {
        reject(new Error("A photo could not be opened. Please choose it again."));
        return;
      }

      const maxDimension = 1600;
      const initialScale = Math.min(
        1,
        maxDimension / Math.max(image.naturalWidth, image.naturalHeight),
      );
      let width = Math.max(1, Math.round(image.naturalWidth * initialScale));
      let height = Math.max(1, Math.round(image.naturalHeight * initialScale));
      let quality = 0.82;
      const canvas = document.createElement("canvas");

      function encodePhoto() {
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("Could not prepare a photo. Please try another image."));
          return;
        }
        context.fillStyle = "#fff";
        context.fillRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);
        canvas.toBlob(
          function (blob) {
            if (!blob) {
              reject(new Error("Could not compress a photo. Please try another image."));
              return;
            }
            if (blob.size <= maxBytes) {
              resolve(blob);
              return;
            }
            if (quality > 0.52) {
              quality = Math.max(0.52, quality - 0.1);
            } else if (Math.max(width, height) > 320) {
              width = Math.max(1, Math.round(width * 0.8));
              height = Math.max(1, Math.round(height * 0.8));
              quality = 0.82;
            } else {
              reject(
                new Error(
                  "A photo could not be compressed enough. Please choose a smaller image.",
                ),
              );
              return;
            }
            encodePhoto();
          },
          "image/jpeg",
          quality,
        );
      }

      encodePhoto();
    };

    image.onerror = function () {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("A photo could not be opened. Please choose it again."));
    };
    image.src = objectUrl;
  });
}

function readPhotos(files, onAllDone, onError) {
  if (files.length === 0) {
    onAllDone([]);
    return;
  }
  const maxBytesPerPhoto = Math.floor((3 * 1024 * 1024) / files.length);
  Promise.all(
    Array.from(files).map(function (file) {
      return compressPhoto(file, maxBytesPerPhoto);
    }),
  )
    .then(function (compressedPhotos) {
      return Promise.all(
        compressedPhotos.map(function (photo) {
          return new Promise(function (resolve, reject) {
            const reader = new FileReader();
            reader.onload = function () {
              resolve(reader.result);
            };
            reader.onerror = function () {
              reject(
                new Error("A compressed photo could not be read. Please try again."),
              );
            };
            reader.readAsDataURL(photo);
          });
        }),
      );
    })
    .then(onAllDone)
    .catch(function (error) {
      onError(error.message);
    });
}

function previewListingPhotos() {
  const files = Array.from(listingPhotos.files);
  const photoError = getListingPhotoError(files);
  const invalidFiles = photoError !== "";
  listingPhotos.classList.toggle("invalid", invalidFiles);
  listingPhotosError.textContent = photoError;
  listingPhotosError.hidden = !invalidFiles;
  renderListingPhotoSlots(invalidFiles ? [] : files);
}

function submitListing() {
  const name = listingName.value.trim();
  const category = listingCategory.value;
  const rateText = listingRate.value.trim();
  const municipality = listingMunicipality.value;

  const rateNum = Number(rateText);
  const rateBlank = rateText === "";
  const rateNonPositive =
    !rateBlank && (!Number.isFinite(rateNum) || rateNum <= 0);
  const photoError = getListingPhotoError(Array.from(listingPhotos.files));
  const photosInvalid = photoError !== "";

  listingName.classList.toggle("invalid", name === "");
  listingCategory.classList.toggle("invalid", category === "");
  listingRate.classList.toggle("invalid", rateBlank || rateNonPositive);
  listingMunicipality.classList.toggle("invalid", municipality === "");
  listingRateError.hidden = !rateNonPositive;
  listingPhotos.classList.toggle("invalid", photosInvalid);
  listingPhotosError.textContent = photoError;
  listingPhotosError.hidden = !photosInvalid;

  if (
    name === "" ||
    category === "" ||
    rateBlank ||
    rateNonPositive ||
    municipality === "" ||
    photosInvalid
  ) {
    listingConfirmation.hidden = true;
    return;
  }

  listingConfirmation.classList.remove("error-text");
  readPhotos(
    listingPhotos.files,
    function (photoUrls) {
      const newTool = {
        id: Date.now(),
        name: name,
        category: category,
        dailyRate: rateNum,
        photos:
          photoUrls.length > 0 ? photoUrls : categoryPhotoSets[category],
        description: listingDescription.value.trim(),
        condition: listingCondition.value.trim(),
        municipality: municipality,
        streetAddress: "",
      };

      try {
        saveList("lentTools", lentTools.concat(newTool));
      } catch (error) {
        listingConfirmation.textContent =
          "Could not save this listing in the browser. Check available storage and try again.";
        listingConfirmation.classList.add("error-text");
        listingConfirmation.hidden = false;
        return;
      }
      lentTools.push(newTool);

      listingName.value = "";
      listingCategory.value = "";
      listingRate.value = "";
      listingMunicipality.value = "";
      listingDescription.value = "";
      listingCondition.value = "";
      listingPhotos.value = "";
      previewListingPhotos();

      listingConfirmation.textContent = `${name} was added to the catalog.`;
      listingConfirmation.hidden = false;
    },
    function (message) {
      listingConfirmation.textContent = message;
      listingConfirmation.classList.add("error-text");
      listingConfirmation.hidden = false;
    },
  );
}

if (listingPhotos) {
  renderListingPhotoSlots([]);
  listingPhotos.addEventListener("change", previewListingPhotos);
}
const listingForm = document.getElementById("listing-form");

if (listingForm) {
  listingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    submitListing();
  });
}
if (listingForm) {
  for (const field of [
    listingName,
    listingCategory,
    listingRate,
    listingMunicipality,
  ]) {
    field.addEventListener("input", function () {
      field.classList.remove("invalid");
      if (field === listingRate) listingRateError.hidden = true;
    });
    field.addEventListener("change", function () {
      field.classList.remove("invalid");
    });
  }
}

const inquiriesList = document.getElementById("inquiries-list");
const inquiriesHistoryList = document.getElementById("inquiries-history-list");
const inquiriesMessage = document.getElementById("inquiries-message");

function getInquiryStatus(inquiry) {
  const allowedStatuses = ["pending", "accepted", "declined", "completed"];
  return allowedStatuses.includes(inquiry.status) ? inquiry.status : "pending";
}

function formatInquiryDate(date) {
  if (!date) return "Date not provided";
  const parsedDate = new Date(`${date}T00:00:00`);
  return Number.isNaN(parsedDate.getTime())
    ? date
    : parsedDate.toLocaleDateString();
}

function renderInquiry(inquiry, index) {
  const status = getInquiryStatus(inquiry);
  const startDate = inquiry.startDate || inquiry.date || "";
  const endDate = inquiry.endDate || inquiry.date || startDate;
  const durationDays =
    Number.isInteger(inquiry.durationDays) && inquiry.durationDays > 0
      ? inquiry.durationDays
      : getRentalDays(startDate, endDate);
  const dateRange =
    startDate === endDate
      ? formatInquiryDate(startDate)
      : `${formatInquiryDate(startDate)} to ${formatInquiryDate(endDate)}`;
  const estimate = Number.isFinite(inquiry.estimatedTotal)
    ? `<p>Estimated total: ₱${inquiry.estimatedTotal.toLocaleString("en-PH")}</p>`
    : "";
  const statusLabels = {
    pending: "Pending",
    accepted: "Accepted",
    declined: "Declined",
    completed: "Returned",
  };
  let actions = "";
  if (status === "pending") {
    actions = `
      <div class="inquiry-actions">
        <button type="button" data-inquiry-index="${index}" data-inquiry-status="accepted">Accept</button>
        <button type="button" class="secondary-button"
          data-inquiry-index="${index}" data-inquiry-status="declined">Decline</button>
      </div>`;
  } else if (status === "accepted") {
    actions = `
      <div class="inquiry-actions">
        <button type="button" data-inquiry-index="${index}" data-inquiry-status="completed">Mark as returned</button>
      </div>`;
  }

  return `
    <article class="inquiry-item">
      <div class="inquiry-heading">
        <h4>${escapeHtml(inquiry.tool || "Tool request")}</h4>
        <span class="inquiry-status status-${status}">${statusLabels[status]}</span>
      </div>
      <p>Requested for ${escapeHtml(dateRange)} (${durationDays} day${durationDays === 1 ? "" : "s"})</p>
      ${estimate}
      <p>${escapeHtml(inquiry.description || "No request details provided.")}</p>
      ${actions}
    </article>`;
}

function showInquiries() {
  const activeItems = [];
  const historyItems = [];
  for (let i = 0; i < rentalInquiries.length; i++) {
    const status = getInquiryStatus(rentalInquiries[i]);
    const item = renderInquiry(rentalInquiries[i], i);
    if (status === "pending" || status === "accepted") {
      activeItems.push(item);
    } else {
      historyItems.push(item);
    }
  }

  if (rentalInquiries.length === 0) {
    inquiriesList.innerHTML = "<p>No rental inquiries yet.</p>";
  } else {
    inquiriesList.innerHTML =
      activeItems.join("") || "<p>No active rental requests.</p>";
  }
  inquiriesHistoryList.innerHTML =
    historyItems.join("") || "<p>No declined or returned requests yet.</p>";
}

if (inquiriesList) {
  showInquiries();
  inquiriesList.addEventListener("click", function (event) {
    const button = event.target.closest("[data-inquiry-index]");
    if (!button || !inquiriesList.contains(button)) return;
    updateInquiryStatus(
      Number(button.dataset.inquiryIndex),
      button.dataset.inquiryStatus,
    );
  });
}

function updateInquiryStatus(index, newStatus) {
  const inquiry = rentalInquiries[index];
  if (!inquiry) return;
  const currentStatus = getInquiryStatus(inquiry);
  const allowedTransitions = {
    pending: ["accepted", "declined"],
    accepted: ["completed"],
  };
  if (
    !allowedTransitions[currentStatus] ||
    !allowedTransitions[currentStatus].includes(newStatus)
  ) {
    inquiriesMessage.textContent = "This request can no longer be updated.";
    inquiriesMessage.classList.add("error-text");
    inquiriesMessage.hidden = false;
    return;
  }

  const updatedInquiries = rentalInquiries.slice();
  updatedInquiries[index] = { ...inquiry, status: newStatus };
  try {
    saveList("rentalInquiries", updatedInquiries);
  } catch (error) {
    inquiriesMessage.textContent =
      "Could not update this request in the browser. Check available storage and try again.";
    inquiriesMessage.classList.add("error-text");
    inquiriesMessage.hidden = false;
    return;
  }

  rentalInquiries[index] = updatedInquiries[index];
  showInquiries();
  const statusMessages = {
    accepted: "Request accepted.",
    declined: "Request declined.",
    completed: "Request marked as returned.",
  };
  inquiriesMessage.textContent = `${statusMessages[newStatus]} This local demo does not notify the borrower.`;
  inquiriesMessage.classList.remove("error-text");
  inquiriesMessage.hidden = false;
}
