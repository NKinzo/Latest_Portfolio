
/* ========================================
   NKINZO ARCHIVE — LEAFLET MAP
======================================== */

// Initial map coordinates: Northern Bukidnon State College
const map = L.map("map").setView([8.36071, 124.86942], 15);
const addedMarkers = [];

// Load OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
}).addTo(map);


// Locations to display
const locations = [
    {
        name: "Northern Bukidnon State College",
        search: "Northern Bukidnon State College, Manolo Fortich, Bukidnon"
    },
    {
        name: "Jollibee Manolo Fortich",
        search: "Jollibee Manolo Fortich, Bukidnon"
    },
    {
        name: "Manolo Fortich Municipal Hall",
        search: "Manolo Fortich Municipal Hall, Bukidnon"
    },
    {
        name: "Manolo Fortich Public Market",
        search: "Manolo Fortich Public Market, Bukidnon"
    },
    {
        name: "Manolo Fortich Fire Station",
        search: "Manolo Fortich Fire Station, Bukidnon"
    },
    {
        name: "Manolo Fortich Municipal Police Station",
        search: "Manolo Fortich Police Station, Bukidnon",
        latitude: 8.3695445,
        longitude: 124.8680586
    },
    {
        name: "Manolo Fortich Centennial Plaza",
        search: "Manolo Fortich Centennial Plaza, Bukidnon"
    },
    {
        name: "Manolo Fortich Central Station",
        search: "Manolo Fortich Central Station, Bukidnon"
    },
    {
        name: "NBSC Guard House",
        search: "Northern Bukidnon State College Guard House, Bukidnon"
    },
    {
        name: "Our Lady of the Immaculate Conception Church",
        search: "Our Lady of the Immaculate Conception Church, Manolo Fortich, Bukidnon",
        latitude: 8.3685484,
        longitude: 124.8658339
    },
    {
        name: "Barangay Action Center",
        search: "Barangay Action Center, Manolo Fortich"
    },
    {
        name: "Manolo Fortich Gymnasium",
        search: "Manolo Fortich Gymnasium",
        latitude: 8.3684760,
        longitude: 124.8667423
    },
    {
        name: "Manolo Fortich Central Elementary School",
        search: "Manolo Fortich Central Elementary School",
        latitude: 8.3693917,
        longitude: 124.8643326
    }
];


// Wait between geocoding requests
function delay(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}


// Search for a location and add its marker
async function addLocation(location) {

    try {
        let latitude;
        let longitude;

        if (
            Number.isFinite(location.latitude) &&
            Number.isFinite(location.longitude)
        ) {
            latitude = location.latitude;
            longitude = location.longitude;
        } else {
            const query = encodeURIComponent(location.search);

            const url =
                `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${query}&limit=1`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Location search failed");
            }

            const results = await response.json();

            if (results.length === 0) {
                console.warn("Location not found:", location.name);
                return;
            }

            latitude = Number(results[0].lat);
            longitude = Number(results[0].lon);
        }

        // Create the map marker
        const marker = L.marker([latitude, longitude]).addTo(map);
        addedMarkers.push(marker);

        // Add information when the marker is clicked
        marker.bindPopup(`
            <div class="map-popup">
                <strong>${location.name}</strong>
                <p>Manolo Fortich, Bukidnon</p>
            </div>
        `);

        console.log("Marker added:", location.name);

    } catch (error) {
        console.error("Could not add:", location.name, error);
    }
}


// Load locations one at a time
async function loadLocations() {

    for (const location of locations) {
        await addLocation(location);
        await delay(1100);
    }

    // Automatically zoom out to show every successful marker
    if (addedMarkers.length > 0) {
        const markerGroup = L.featureGroup(addedMarkers);

        map.fitBounds(markerGroup.getBounds().pad(0.15));
    }

    console.log(
        `Map loading completed: ${addedMarkers.length} markers added.`
    );
}


// Start loading locations after the map and Leaflet are ready
loadLocations();