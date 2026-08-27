const apodDateInput = document.getElementById("apod-date-input");
const loadDateBtn = document.getElementById("load-date-btn");
const todayApodBtn = document.getElementById("today-apod-btn");

const apodImage = document.getElementById("apod-image");
const apodTitle = document.getElementById("apod-title");
const apodExplanation = document.getElementById("apod-explanation");
const apodCopyright = document.getElementById("apod-copyright");
const apodDate = document.getElementById("apod-date");
const apodDateDetail = document.getElementById("apod-date-detail");
const apodDateInfo = document.getElementById("apod-date-info");
const apodMediaType = document.getElementById("apod-media-type");

loadDateBtn.addEventListener("click", () => {
    const selectedDate = apodDateInput.value;

    getNasa(selectedDate);
});

todayApodBtn.addEventListener("click", () => {
    const today = new Date().toISOString().split("T")[0];

    apodDateInput.value = today;

    const dateSpan = apodDateInput.nextElementSibling;

    const date = new Date(today);
    const formattedDate = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });

    dateSpan.textContent = formattedDate;

    getNasa(today);
});

const apodDateText = document.querySelector(".date-input-wrapper span");

apodDateInput.addEventListener("change", () => {
    const selectedDate = new Date(apodDateInput.value);

    apodDateText.textContent = selectedDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
});

async function getNasa(date) {
    let myReq = await fetch(
        `https://api.nasa.gov/planetary/apod?api_key=wwf6utZxtth0u9hOIpTY6pex9xSC2e3xE65tYAzn&date=${date}`,
    );

    if (myReq.ok) {
        let myRes = await myReq.json();

        apodImage.src = myRes.url;
        apodTitle.textContent = myRes.title;
        apodExplanation.textContent = myRes.explanation;
        apodCopyright.textContent = myRes.copyright || "NASA";

        const formattedDate = new Date(myRes.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });

        apodDate.textContent = `Astronomy Picture of the Day - ${formattedDate}`;
        apodDateDetail.textContent = formattedDate;
        apodDateInfo.textContent = formattedDate;
        apodMediaType.textContent = myRes.media_type;
    }
}

const viewFullResolution = document.getElementById("view-full-resolution");

viewFullResolution.addEventListener("click", () => {
    window.open(apodImage.src, "_blank");
});

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const selectedSection = link.dataset.section;

        sections.forEach((section) => {
            section.classList.add("hidden");
        });

        const currentSection = document.querySelector(`#${selectedSection}`);

        if (currentSection) {
            currentSection.classList.remove("hidden");
        }

        navLinks.forEach((navLink) => {
            navLink.classList.remove("bg-blue-500/10", "text-blue-400");
            navLink.classList.add("text-slate-300");
        });

        link.classList.remove("text-slate-300");
        link.classList.add("bg-blue-500/10", "text-blue-400");

        if (window.innerWidth < 1024) {
            sidebar.classList.remove("sidebar-open");
        }

        if (selectedSection === "launches") {
            getLaunches();
        }
    });
});

const sidebarToggle = document.getElementById("sidebar-toggle");
const sidebar = document.getElementById("sidebar");

sidebarToggle.addEventListener("click", () => {
    if (sidebar.classList.contains("sidebar-open")) {
        sidebar.classList.remove("sidebar-open");
    } else {
        sidebar.classList.add("sidebar-open");
    }
});

const launches = document.getElementById("launches-grid");
const featuredLaunch = document.getElementById("featured-launch");

async function getLaunches() {
    let myReq = await fetch(
        "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10",
    );

    if (myReq.ok) {
        let myRes = await myReq.json();

        const allLaunches = myRes.results;
        const firstLaunch = allLaunches[0];
        const remainingLaunches = allLaunches.slice(1);

        showFeaturedLaunch(firstLaunch);

        launches.innerHTML = "";

        remainingLaunches.forEach((launch) => {
            const card = createLaunchCard(launch);

            launches.appendChild(card);
        });
    }
}

function showFeaturedLaunch(launch) {
    const date = new Date(launch.net);

    featuredLaunch.innerHTML = `
        <div
            class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
        >
            <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
            ></div>

            <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                    <div>
                        <div class="flex items-center gap-3 mb-4">
                            <span
                                class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                            >
                                <i class="fas fa-star"></i>
                                Featured Launch
                            </span>

                            <span
                                class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                            >
                                ${launch.status?.abbrev || "TBD"}
                            </span>
                        </div>

                        <h3 class="text-3xl font-bold mb-3 leading-tight">
                            ${launch.name}
                        </h3>

                        <div
                            class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                        >
                            <div class="flex items-center gap-2">
                                <i class="fas fa-building"></i>
                                <span>
                                    ${launch.launch_service_provider?.name || "Unknown"}
                                </span>
                            </div>

                            <div class="flex items-center gap-2">
                                <i class="fas fa-rocket"></i>
                                <span>
                                    ${launch.rocket?.configuration?.full_name || "Unknown"}
                                </span>
                            </div>
                        </div>

                        <div class="grid xl:grid-cols-2 gap-4 mb-6">
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p
                                    class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                                >
                                    <i class="fas fa-calendar"></i>
                                    Launch Date
                                </p>

                                <p class="font-semibold">
                                    ${date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    })}
                                </p>
                            </div>

                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p
                                    class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                                >
                                    <i class="fas fa-clock"></i>
                                    Launch Time
                                </p>

                                <p class="font-semibold">
                                    ${date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC",
    })} UTC
                                </p>
                            </div>

                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p
                                    class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                                >
                                    <i class="fas fa-map-marker-alt"></i>
                                    Location
                                </p>

                                <p class="font-semibold text-sm">
                                    ${launch.pad?.location?.name ||
        launch.pad?.name ||
        "Unknown location"
        }
                                </p>
                            </div>

                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p
                                    class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                                >
                                    <i class="fas fa-globe"></i>
                                    Country
                                </p>

                                <p class="font-semibold">
                                    ${launch.pad?.location?.name || "Unknown"}
                                </p>
                            </div>
                        </div>

                        <p class="text-slate-300 leading-relaxed mb-6">
                            ${launch.mission?.description ||
        "No description available for this launch."
        }
                        </p>
                    </div>

                    <div class="flex flex-col md:flex-row gap-3">
                        <button
                            class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                        >
                            <i class="fas fa-info-circle"></i>
                            View Full Details
                        </button>

                        <div class="icons self-end md:self-center">
                            <button
                                class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                            >
                                <i class="far fa-heart"></i>
                            </button>

                            <button
                                class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                            >
                                <i class="fas fa-bell"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <div class="relative">
                    <div
                        class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                    >
                        ${launch.image?.image_url
            ? `
                                <img
                                    src="${launch.image.image_url}"
                                    alt="${launch.name}"
                                    class="w-full h-full min-h-[400px] object-cover"
                                />
                            `
            : `
                                <div
                                    class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                                >
                                    <i class="fas fa-rocket text-9xl text-slate-700/50"></i>
                                </div>
                            `
        }

                        <div
                            class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createLaunchCard(launch) {
    const card = document.createElement("div");

    card.classList.add(
        "bg-slate-800/50",
        "border",
        "border-slate-700",
        "rounded-2xl",
        "overflow-hidden",
        "hover:border-blue-500/30",
        "transition-all",
        "group",
        "cursor-pointer",
    );

    const imageContainer = document.createElement("div");

    imageContainer.classList.add(
        "relative",
        "h-48",
        "bg-slate-900/50",
        "flex",
        "items-center",
        "justify-center",
    );

    if (launch.image && launch.image.image_url) {
        const image = document.createElement("img");

        image.src = launch.image.image_url;
        image.alt = launch.name;

        image.classList.add("w-full", "h-full", "object-cover");

        imageContainer.appendChild(image);
    } else {
        const icon = document.createElement("i");

        icon.classList.add("fas", "fa-rocket", "text-5xl", "text-slate-700");

        imageContainer.appendChild(icon);
    }

    const statusContainer = document.createElement("div");

    statusContainer.classList.add("absolute", "top-3", "right-3");

    const status = document.createElement("span");

    status.textContent = launch.status?.abbrev || "TBD";

    status.classList.add(
        "px-3",
        "py-1",
        "bg-green-500/90",
        "text-white",
        "backdrop-blur-sm",
        "rounded-full",
        "text-xs",
        "font-semibold",
    );

    statusContainer.appendChild(status);
    imageContainer.appendChild(statusContainer);
    card.appendChild(imageContainer);

    const cardContent = document.createElement("div");

    cardContent.classList.add("p-5");

    const info = document.createElement("div");

    info.classList.add("mb-3");

    const launchName = document.createElement("h4");

    launchName.textContent = launch.name;

    launchName.classList.add(
        "font-bold",
        "text-lg",
        "mb-2",
        "line-clamp-2",
        "group-hover:text-blue-400",
        "transition-colors",
    );

    const company = document.createElement("p");

    company.classList.add(
        "text-sm",
        "text-slate-400",
        "flex",
        "items-center",
        "gap-2",
    );

    company.innerHTML = `
        <i class="fas fa-building text-xs"></i>
        ${launch.launch_service_provider?.name || "Unknown"}
    `;

    info.appendChild(launchName);
    info.appendChild(company);
    cardContent.appendChild(info);

    const details = document.createElement("div");

    details.classList.add("space-y-2", "mb-4");

    const date = new Date(launch.net);

    const dateElement = document.createElement("div");

    dateElement.classList.add("flex", "items-center", "gap-2", "text-sm");

    dateElement.innerHTML = `
        <i class="fas fa-calendar text-slate-500 w-4"></i>
        <span class="text-slate-300">
            ${date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    })}
        </span>
    `;

    const timeElement = document.createElement("div");

    timeElement.classList.add("flex", "items-center", "gap-2", "text-sm");

    timeElement.innerHTML = `
        <i class="fas fa-clock text-slate-500 w-4"></i>
        <span class="text-slate-300">
            ${date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC",
    })} UTC
        </span>
    `;

    const rocketElement = document.createElement("div");

    rocketElement.classList.add("flex", "items-center", "gap-2", "text-sm");

    rocketElement.innerHTML = `
        <i class="fas fa-rocket text-slate-500 w-4"></i>
        <span class="text-slate-300">
            ${launch.rocket?.configuration?.full_name || "Unknown"}
        </span>
    `;

    const locationElement = document.createElement("div");

    locationElement.classList.add("flex", "items-center", "gap-2", "text-sm");

    locationElement.innerHTML = `
        <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
        <span class="text-slate-300 line-clamp-1">
            ${launch.pad?.location?.name ||
        launch.pad?.name ||
        "Unknown location"
        }
        </span>
    `;

    details.appendChild(dateElement);
    details.appendChild(timeElement);
    details.appendChild(rocketElement);
    details.appendChild(locationElement);

    cardContent.appendChild(details);

    const buttons = document.createElement("div");

    buttons.classList.add(
        "flex",
        "items-center",
        "gap-2",
        "pt-4",
        "border-t",
        "border-slate-700",
    );

    const detailsButton = document.createElement("button");

    detailsButton.textContent = "Details";

    detailsButton.classList.add(
        "flex-1",
        "px-4",
        "py-2",
        "bg-slate-700",
        "rounded-lg",
        "hover:bg-slate-600",
        "transition-colors",
        "text-sm",
        "font-semibold",
    );

    const heartButton = document.createElement("button");

    heartButton.classList.add(
        "px-3",
        "py-2",
        "bg-slate-700",
        "rounded-lg",
        "hover:bg-slate-600",
        "transition-colors",
    );

    heartButton.innerHTML = `
        <i class="far fa-heart"></i>
    `;

    buttons.appendChild(detailsButton);
    buttons.appendChild(heartButton);

    cardContent.appendChild(buttons);
    card.appendChild(cardContent);

    return card;
}

const planetCards = document.querySelectorAll(".planet-card");

const planetDetailImage = document.getElementById("planet-detail-image");
const planetDetailName = document.getElementById("planet-detail-name");
const planetDetailDescription = document.getElementById(
    "planet-detail-description",
);

const planetDistance = document.getElementById("planet-distance");
const planetRadius = document.getElementById("planet-radius");
const planetMass = document.getElementById("planet-mass");
const planetDensity = document.getElementById("planet-density");
const planetOrbitalPeriod = document.getElementById("planet-orbital-period");
const planetRotation = document.getElementById("planet-rotation");
const planetMoons = document.getElementById("planet-moons");
const planetGravity = document.getElementById("planet-gravity");

const planetDiscoverer = document.getElementById("planet-discoverer");
const planetDiscoveryDate = document.getElementById("planet-discovery-date");
const planetBodyType = document.getElementById("planet-body-type");
const planetVolume = document.getElementById("planet-volume");

const planetPerihelion = document.getElementById("planet-perihelion");
const planetAphelion = document.getElementById("planet-aphelion");
const planetEccentricity = document.getElementById("planet-eccentricity");
const planetInclination = document.getElementById("planet-inclination");
const planetAxialTilt = document.getElementById("planet-axial-tilt");
const planetAvgTemp = document.getElementById("planet-temp");
const planetEscape = document.getElementById("planet-escape");

const planetFacts = document.querySelectorAll("#planet-facts li span");

let planets = [];

async function getPlanets() {
    let myReq = await fetch(
        "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );

    if (myReq.ok) {
        let myRes = await myReq.json();

        planets = myRes.bodies;

        console.log(planets);
    }
}

getPlanets();

planetCards.forEach((card) => {
    card.addEventListener("click", () => {
        const planet = planets.find((planet) => {
            return planet.englishName.toLowerCase() === card.dataset.planetId;
        });

        planetDetailImage.src = planet.image;
        planetDetailName.textContent = planet.englishName;
        planetDetailDescription.textContent = planet.description;

        planetDistance.textContent = planet.semimajorAxis;
        planetRadius.textContent = planet.meanRadius;

        planetMass.textContent =
            planet.mass.massValue + " × 10^" + planet.mass.massExponent;

        planetDensity.textContent = planet.density;
        planetOrbitalPeriod.textContent = planet.sideralOrbit;
        planetRotation.textContent = planet.sideralRotation;
        planetMoons.textContent = planet.moons ? planet.moons.length : 0;
        planetGravity.textContent = planet.gravity;

        planetDiscoverer.textContent =
            planet.discoveredBy || "Known since antiquity";

        planetDiscoveryDate.textContent =
            planet.discoveryDate || "Ancient";

        planetBodyType.textContent = planet.bodyType;

        planetVolume.textContent = planet.vol
            ? planet.vol.volValue + " × 10^" + planet.vol.volExponent
            : "N/A";

        planetPerihelion.textContent = planet.perihelion;
        planetAphelion.textContent = planet.aphelion;
        planetEccentricity.textContent = planet.eccentricity;
        planetInclination.textContent = planet.inclination;
        planetAxialTilt.textContent = planet.axialTilt;
        planetAvgTemp.textContent = planet.avgTemp || "N/A";
        planetEscape.textContent = planet.escape;

        const facts = {
            Mercury: [
                "Smallest planet in the Solar System",
                "Has no atmosphere to retain heat",
                "Has the largest temperature variation of any planet",
                "Known since ancient times"
            ],

            Venus: [
                "Hottest planet in the Solar System",
                "Atmosphere contains mostly carbon dioxide",
                "Rotates in the opposite direction to most planets",
                "Known since ancient times"
            ],

            Earth: [
                "Only known planet with liquid water",
                "Atmosphere contains 78% nitrogen",
                "Magnetic field protects from solar wind",
                "Formed 4.54 billion years ago"
            ],

            Mars: [
                "Known as the Red Planet",
                "Home to Olympus Mons, the largest volcano in the Solar System",
                "Has two small moons, Phobos and Deimos",
                "Evidence of ancient liquid water on its surface"
            ],

            Jupiter: [
                "Largest planet in the Solar System",
                "Has the Great Red Spot",
                "Mostly composed of hydrogen and helium",
                "Has the shortest day of all planets"
            ],

            Saturn: [
                "Famous for its prominent ring system",
                "Second-largest planet in the Solar System",
                "Less dense than water",
                "Has the most extensive ring system"
            ],

            Uranus: [
                "Rotates on its side",
                "Has a blue-green color due to methane",
                "Has a faint ring system",
                "Known as an ice giant"
            ],

            Neptune: [
                "Farthest known planet from the Sun",
                "Has the strongest winds in the Solar System",
                "Appears blue because of methane in its atmosphere",
                "Known as an ice giant"
            ]
        };

        const currentFacts = facts[planet.englishName];

        planetFacts.forEach((fact, index) => {
            fact.textContent = currentFacts[index];
        });
    });
});