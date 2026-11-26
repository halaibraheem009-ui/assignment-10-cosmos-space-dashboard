
const NASA_KEY = "8Q86JQRGt6d7g9RPBm7669nWtmC7mDCdD6DfjkzL";
const APOD_URL = "https://api.nasa.gov/planetary/apod?api_key=" + NASA_KEY;

const titleEl = document.querySelector("#apod-title");
const explanationEl = document.querySelector("#apod-explanation");
const imageEl = document.querySelector("#apod-image");
const dateEl = document.querySelector("#apod-date");
const dateInfoEl = document.querySelector("#apod-date-info");
const mediaTypeEl = document.querySelector("#apod-media-type");
const copyrightEl = document.querySelector("#apod-copyright");
const dateInput = document.querySelector("#apod-date-input");
const loadBtn = document.querySelector("#load-date-btn");
const todayBtn = document.querySelector("#today-apod-btn");
const dateDetailEl = document.querySelector("#apod-date-detail");
const dateLabel = dateInput.parentElement.querySelector("span");
const fullResBtn = document.querySelector("#apod-image-container button");
let hdUrl = "";

async function getData(url) {
  var res = await fetch(url);
  if (!res.ok) {
    throw new Error("Fail: " + res.status);
  }
  var data = await res.json();
  return data;
}

function showData(data) {
  titleEl.innerHTML = data.title;
  dateDetailEl.innerHTML = '<i class="far fa-calendar mr-2"></i>' + data.date;
  explanationEl.innerHTML = data.explanation;
  imageEl.setAttribute("src", data.url);
  dateEl.innerHTML = "Astronomy Picture of the Day - " + data.date;
  dateInfoEl.innerHTML = data.date;
  mediaTypeEl.innerHTML = data.media_type;
  dateLabel.innerHTML = formatDate(data.date);
  hdUrl = data.hdurl;

  if (data.copyright) {
    copyrightEl.innerHTML = "© " + data.copyright;
  } else {
    copyrightEl.innerHTML = "© NASA";
  }
}

async function loadApod(date) {
  try {
    var url = APOD_URL;
    if (date) {
      url = APOD_URL + "&date=" + date;
    }

    var data = await getData(url);
    showData(data);
  } catch (err) {
    console.log(err);
    titleEl.innerHTML = "Couldn't load the image";
  }
}

function formatDate(dateStr) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

var today = new Date().toLocaleDateString("en-CA");
dateInput.max = today;
dateInput.min = "1995-06-16";
dateInput.value = today;

loadBtn.addEventListener("click", function () {
  loadApod(dateInput.value);
});

todayBtn.addEventListener("click", function () {
  dateInput.value = today;
  loadApod();
});

dateInput.addEventListener("change", function () {
  dateLabel.innerHTML = formatDate(dateInput.value);
});

fullResBtn.addEventListener("click", function () {

  window.open(hdUrl, "_blank");

});

loadApod();

const LAUNCHES_URL = "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10";
const featuredEl = document.querySelector("#featured-launch");
const launchesGridEl = document.querySelector("#launches-grid");
const launchCardHtml = launchesGridEl.firstElementChild.outerHTML;
launchesGridEl.innerHTML = "";
const launchesCountEl = document.querySelector("#launches-count");
const launchesCountMobileEl = document.querySelector("#launches-count-mobile");

function formatLaunchDate(net) {
  if (!net) {
    return "TBD";
  }

  return new Date(net).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function formatLaunchTime(net) {
  if (!net) {
    return "TBD";
  }
  return (
    new Date(net).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    }) + " UTC"
  );
}

function getStatusColor(status) {
  if (status === "Go") {
    return "bg-green-500/90";
  }
  if (status === "TBC") {
    return "bg-yellow-500/90";
  }
  if (status === "TBD") {
    return "bg-blue-500/90";
  }

  return "bg-slate-700";
}

function formatFeaturedDate(net) {
  if (!net) {
    return "TBD";
  }
  return new Date(net).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function formatFeaturedTime(net) {
  if (!net) {
    return "TBD";
  }
  return (
    new Date(net).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    }) + " UTC"
  );
}

function getFeaturedStatusColor(status) {
  if (status === "Go") {
    return "bg-green-500/20 text-green-400";
  }
  if (status === "TBC") {
    return "bg-yellow-500/20 text-yellow-400"
  };
  if (status === "TBD") {
    return "bg-blue-500/20 text-blue-400";
  }
  return "bg-slate-700 text-slate-300";
}

function daysUntil(net) {
  if (!net) {
    return "?";
  }
  var diff = new Date(net) - new Date();
  var days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  if (days < 0) {
    return 0;
  }
  return days;
}

function showFeatured(launch) {
  var status = launch.status.abbrev;
  document.querySelector("#featured-name").innerHTML = launch.name;
  document.querySelector("#featured-provider").innerHTML = launch.launch_service_provider.name;
  document.querySelector("#featured-rocket").innerHTML = launch.rocket.configuration.name;
  document.querySelector("#featured-date").innerHTML = formatFeaturedDate(launch.net);
  document.querySelector("#featured-time").innerHTML = formatFeaturedTime(launch.net);
  document.querySelector("#featured-location").innerHTML = launch.pad.location.name;
  document.querySelector("#featured-country").innerHTML = launch.pad.country.name;

  var description = "No description available.";
  if (launch.mission && launch.mission.description) {
    description = launch.mission.description;
  }
  document.querySelector("#featured-description").innerHTML = description;

  var statusEl = document.querySelector("#featured-status");
  statusEl.innerHTML = status;
  statusEl.className =
    "px-4 py-1.5 rounded-full text-sm font-semibold " + getFeaturedStatusColor(status);

  var countdownEl = document.querySelector("#featured-countdown");
  if (launch.net && new Date(launch.net) > new Date()) {
    document.querySelector("#featured-days").innerHTML = daysUntil(launch.net);
    countdownEl.style.display = "";
  } else {
    countdownEl.style.display = "none";
  }

  var imageEl = document.querySelector("#featured-image");
  var iconEl = document.querySelector("#featured-icon");
  if (launch.image && launch.image.image_url) {
    imageEl.setAttribute("src", launch.image.image_url);
    imageEl.setAttribute("alt", launch.name);
    imageEl.classList.remove("hidden");
    iconEl.classList.add("hidden");
  } else {
    imageEl.classList.add("hidden");
    iconEl.classList.remove("hidden");
  }
}

function createLaunchCard(launch) {
  var status = launch.status.abbrev;

  var box = document.createElement("div");
  box.innerHTML = launchCardHtml;
  var card = box.firstElementChild;
  card.querySelector('[data-field = "name"]').innerHTML = launch.name;
  card.querySelector('[data-field ="provider"]').innerHTML = launch.launch_service_provider.name;
  card.querySelector('[data-field="date"]').innerHTML = formatLaunchDate(launch.net);
  card.querySelector('[data-field="time"]').innerHTML = formatLaunchTime(launch.net);
  card.querySelector('[data-field="rocket"]').innerHTML = launch.rocket.configuration.name;
  card.querySelector('[data-field="location"]').innerHTML = launch.pad.location.name;
  var statusEl = card.querySelector('[data-field="status"]');
  statusEl.innerHTML = status;
  statusEl.className =
    "px-3 py-1 text-white backdrop-blur-sm rounded-full text-xs font-semibold " +
    getStatusColor(status);

  var imageEl = card.querySelector('[data-field="image"]');
  var iconEl = card.querySelector('[data-field="icon"]');
  if (launch.image && launch.image.image_url) {
    imageEl.setAttribute("src", launch.image.image_url);
    imageEl.setAttribute("alt", launch.name);
    imageEl.classList.remove("hidden");
    iconEl.classList.add("hidden");
  }

  return card;
}

function showLaunchesGrid(launches) {
  launchesGridEl.innerHTML = "";
  for (var i = 1; i < launches.length; i++) {
    var card = createLaunchCard(launches[i]);
    launchesGridEl.appendChild(card);
  }
}

async function loadLaunches() {
  try {
    var data = await getData(LAUNCHES_URL);
    var launches = data.results;

    showFeatured(launches[0]);
    showLaunchesGrid(launches);
    launchesCountEl.innerHTML = launches.length + " Launches";
    launchesCountMobileEl.innerHTML = launches.length;
  } catch (err) {
    console.log(err);
    launchesGridEl.innerHTML =
      '<p class="text-red-400 col-span-full text-center py-8">Couldn\'t load launches. Please try again later.</p>';
  }
}


loadLaunches();


const PLANETS_URL = "https://solar-system-opendata-proxy.vercel.app/api/planets";

const planetsGridEl = document.querySelector("#planets-grid");
const tbodyEl = document.querySelector("#planet-comparison-tbody");
const planetCardHtml = planetsGridEl.firstElementChild.outerHTML;
const rowHtml = tbodyEl.firstElementChild.outerHTML;
planetsGridEl.innerHTML = "";
tbodyEl.innerHTML = "";
const planetColors = {
  mercury: "#6b7280",
  venus: "#f97316",
  earth: "#3b82f6",
  mars: "#ef4444",
  jupiter: "#fdba74",
  saturn: "#facc15",
  uranus: "#22d3ee",
  neptune: "#2563eb",
};

const typeBadges = {
  Terrestrial: "bg-orange-500/50 text-orange-200",
  "Gas Giant": "bg-purple-500/50 text-purple-200",
  "Ice Giant": "bg-blue-500/50 text-blue-200",
};

var planetsData = {};
const AU_KM = 149597870.7;
const EARTH_MASS = 5.97237e24;

function formatNumber(n, digits) {
  if (n === null || n === undefined || isNaN(n)) return "N/A";
  return Number(n).toLocaleString("en-US", { maximumFractionDigits: digits });
}

function toMillionKm(km) {
  if (!km) {
    return "N/A";
  }
  return (km / 1000000).toFixed(1) + "M km";
}

function formatMass(mass) {
  if (!mass) {
    return "N/A";
  }
  return mass.massValue + " × 10^" + mass.massExponent + " kg";
}

function formatVolume(vol) {
  if (!vol) {
    return "N/A";
  }
  return vol.volValue + " × 10^" + vol.volExponent + " km³";
}

function countMoons(planet) {
  if (planet.moons) {
    return planet.moons.length;
  }
  return 0;
}

function formatOrbitShort(days) {
  if (!days) {
    return "N/A";
  }
  if (days < 365) {
    return Math.round(days) + " days";
  }

  return (days / 365.25).toFixed(1) + " years";
}

function showPlanet(id) {
  var planet = planetsData[id];
  if (!planet) {
    return;
  }

  var imageEl = document.querySelector("#planet-detail-image");
  imageEl.setAttribute("src", planet.image || "./assets/images/" + id + ".png");
  imageEl.setAttribute("alt", planet.englishName);

  document.querySelector("#planet-detail-name").innerHTML = planet.englishName;
  document.querySelector("#planet-detail-description").innerHTML =
    planet.description || "No description available.";

  document.querySelector("#planet-distance").innerHTML = toMillionKm(planet.semimajorAxis);
  document.querySelector("#planet-radius").innerHTML = planet.meanRadius + " km";
  document.querySelector("#planet-mass").innerHTML = formatMass(planet.mass);
  document.querySelector("#planet-density").innerHTML = planet.density.toFixed(2) + " g/cm³";
  document.querySelector("#planet-orbital-period").innerHTML = planet.sideralOrbit.toFixed(2) + " days";
  document.querySelector("#planet-rotation").innerHTML = planet.sideralRotation.toFixed(2) + " hours";
  document.querySelector("#planet-moons").innerHTML = countMoons(planet);
  document.querySelector("#planet-gravity").innerHTMLt = planet.gravity.toFixed(2) + " m/s²";

  document.querySelector("#planet-discoverer").innerHTMLt =
    planet.discoveredBy || "Known since antiquity";
  document.querySelector("#planet-discovery-date").innerHTML =
    planet.discoveryDate || "Ancient times";
  document.querySelector("#planet-body-type").innerHTML = planet.bodyType || "Planet";
  document.querySelector("#planet-volume").innerHTML = formatVolume(planet.vol);

  document.querySelector("#planet-perihelion").innerHTML = toMillionKm(planet.perihelion);
  document.querySelector("#planet-aphelion").innerHTML = toMillionKm(planet.aphelion);
  document.querySelector("#planet-eccentricity").innerHTML = planet.eccentricity.toFixed(5);
  document.querySelector("#planet-inclination").innerHTML = planet.inclination.toFixed(2) + "°";
  document.querySelector("#planet-axial-tilt").innerHTML = planet.axialTilt.toFixed(2) + "°";

  var temp = "N/A";
  if (planet.avgTemp) {
    temp = Math.round(planet.avgTemp - 273.15) + "°C";
  }
  document.querySelector("#planet-temp").innerHTML = temp;

  var escapeSpeed = "N/A";
  if (planet.escape) {
    escapeSpeed = (planet.escape / 1000).toFixed(2) + " km/s";
  }
  document.querySelector("#planet-escape").innerHTML = escapeSpeed;

  var facts = [
    "Mass: " + formatMass(planet.mass),
    "Surface gravity: " + planet.gravity.toFixed(2) + " m/s²",
    "Density: " + planet.density.toFixed(2) + " g/cm³",
    "Axial tilt: " + planet.axialTilt.toFixed(2) + "°",
  ];

  var factsEl = document.querySelector("#planet-facts");
  factsEl.innerHTML = "";
  facts.forEach(function (fact) {
    var li = document.createElement("li");
    li.className = "flex items-start";
    li.innerHTML =
      '<i class="fas fa-check text-green-400 mt-1 mr-2"></i>' +
      '<span class="text-slate-300"></span>';
    li.querySelector("span").innerHTML = fact;
    factsEl.appendChild(li);
  });
}

function createPlanetCard(planet) {
  var id = planet.englishName.toLowerCase();
  var color = planetColors[id] || "#3b82f6";

  var box = document.createElement("div");
  box.innerHTML = planetCardHtml;
  var card = box.firstElementChild;

  card.dataset.planetId = id;
  card.style.setProperty("--planet-color", color);

  var imageEl = card.querySelector("img");
  imageEl.setAttribute("src", planet.image || "./assets/images/" + id + ".png");
  imageEl.setAttribute("alt", planet.englishName);
  card.querySelector("h4").textContent = planet.englishName;
  card.querySelector("p").textContent = (planet.semimajorAxis / AU_KM).toFixed(2) + " AU";

  card.onmouseover = function () {
    card.style.borderColor = color + "80";
  };
  card.onmouseout = function () {
    card.style.borderColor = "#334155";
  };

  card.onclick = function () {
    showPlanet(id);
  };

  return card;
}

function createPlanetRow(planet) {
  var id = planet.englishName.toLowerCase();

  var box = document.createElement("tbody");
  box.innerHTML = rowHtml;
  var row = box.firstElementChild;


  var cells = row.querySelectorAll("td");

  cells[0].querySelector("div div").style.backgroundColor = planetColors[id] || "#3b82f6";
  cells[0].querySelector("span").innerHTML = planet.englishName;
  cells[1].innerHTML = (planet.semimajorAxis / AU_KM).toFixed(2);
  cells[2].innerHTML = formatNumber(planet.meanRadius * 2, 0);
  cells[4].innerHTML = formatOrbitShort(planet.sideralOrbit);
  cells[5].innerHTML = countMoons(planet);

  var massText = "N/A";
  if (planet.mass) {
    var kg = planet.mass.massValue * Math.pow(10, planet.mass.massExponent);
    massText = (kg / EARTH_MASS).toFixed(3);
  }
  cells[3].innerHTML = massText;

  var typeEl = cells[6].querySelector("span");
  typeEl.innerHTML = planet.type || "Planet";
  typeEl.className =
    "px-2 py-1 rounded text-xs " + (typeBadges[planet.type] || "bg-slate-700 text-slate-300");

  return row;
}

function showPlanetsGrid(planets) {
  planetsGridEl.innerHTML = "";
  for (var i = 0; i < planets.length; i++) {
    planetsGridEl.appendChild(createPlanetCard(planets[i]));
  }
}

function showComparisonTable(planets) {
  tbodyEl.innerHTML = "";
  for (var i = 0; i < planets.length; i++) {
    tbodyEl.appendChild(createPlanetRow(planets[i]));
  }
}


async function loadPlanets() {
  try {
    var data = await getData(PLANETS_URL);


    var allBodies = data;
    if (!Array.isArray(data)) {
      allBodies = data.bodies || data.planets || Object.values(data).find(Array.isArray);
    }


    var planets = allBodies.filter(function (body) {
      return body.isPlanet;
    });
    console.log("planets: ", planets);


    for (var i = 0; i < planets.length; i++) {
      var planet = planets[i];
      planetsData[planet.englishName.toLowerCase()] = planet;
    }

    showPlanetsGrid(planets);
    showComparisonTable(planets);
    showPlanet("earth");
  } catch (err) {
    console.log(err);
    document.querySelector("#planet-detail-description").textContent =
      "Couldn't load planet data. Please try again later.";
  }
}

loadPlanets();



const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");
for (let i = 0; i < navLinks.length; i++) {
  let link = navLinks[i];

  link.addEventListener("click", function (e) {

    var target = link.dataset.section;
    for (var j = 0; j < sections.length; j++) {
      if (sections[j].dataset.section === target) {
        sections[j].classList.remove("hidden");
      } else {
        sections[j].classList.add("hidden");
      }
    }

    for (var k = 0; k < navLinks.length; k++) {
      navLinks[k].classList.remove("bg-blue-500/10", "text-blue-400");
      navLinks[k].classList.add("text-slate-300", "hover:bg-slate-800");
    }

    link.classList.add("bg-blue-500/10", "text-blue-400");
    link.classList.remove("text-slate-300", "hover:bg-slate-800");
  });
}










