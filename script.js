const countries = [
  {
    rank: 1, name: "France", flag: "🇫🇷", region: "Europe", source: "https://www.gov.uk/foreign-travel-advice/france/safety-and-security",
    laws: [
      "Be prepared to prove your identity if requested by police or other authorities.",
      "Covering the face in public is generally prohibited, with limited exceptions.",
      "Drug possession, including cannabis, can lead to fines or imprisonment."
    ],
    norms: [
      "Say “bonjour” before asking a question or entering a small shop.",
      "Keep your voice relatively low in restaurants and on public transport.",
      "Service is usually included, so additional tipping is modest and optional."
    ]
  },
  {
    rank: 2, name: "Spain", flag: "🇪🇸", region: "Europe", source: "https://www.gov.uk/foreign-travel-advice/spain/safety-and-security",
    laws: [
      "Carry valid photo identification and be ready to present it when requested.",
      "Street and beach drinking may be prohibited by municipal rules.",
      "Hotels and vehicle-rental companies are required to record visitor identification details."
    ],
    norms: [
      "Lunch and dinner are commonly served later than in North America.",
      "Greet staff before making a request in a shop, café, or restaurant.",
      "Cover shoulders and knees when entering many churches and religious sites."
    ]
  },
  {
    rank: 3, name: "United States", flag: "🇺🇸", region: "Americas", source: "https://www.gov.uk/foreign-travel-advice/usa/safety-and-security",
    laws: [
      "State and local laws vary significantly, including rules on driving, alcohol, and public conduct.",
      "The minimum age to purchase alcohol is 21 throughout the country.",
      "Cannabis laws differ by state, but federal restrictions still apply at borders, airports, and federal property."
    ],
    norms: [
      "Tipping is commonly expected in table-service restaurants, bars, taxis, and hotels.",
      "Respect personal space and wait in orderly lines.",
      "Friendly small talk with staff and strangers is common in many regions."
    ]
  },
  {
    rank: 4, name: "China", flag: "🇨🇳", region: "Asia", source: "https://www.gov.uk/foreign-travel-advice/china/safety-and-security",
    laws: [
      "Carry your original passport, since a copy may not be accepted by authorities.",
      "Your place of residence must be registered, usually within 24 hours. Hotels typically do this for guests.",
      "Political activity, unapproved religious activity, and photography in sensitive areas may lead to detention."
    ],
    norms: [
      "Avoid public confrontation or behavior that may cause someone embarrassment.",
      "Give and receive important objects with both hands when practical.",
      "Mobile payments are widely used, so arrange an accepted digital payment method before arrival."
    ]
  },
  {
    rank: 5, name: "Türkiye", flag: "🇹🇷", region: "Europe", source: "https://www.gov.uk/foreign-travel-advice/turkey/safety-and-security",
    laws: [
      "Carry photographic identification while traveling.",
      "Insulting the Turkish nation, flag, or state institutions can be prosecuted, including online.",
      "Exporting antiquities or objects that appear historic without authorization is illegal."
    ],
    norms: [
      "Dress modestly and remove your shoes before entering a mosque.",
      "Ask permission before photographing people.",
      "During Ramadan, be considerate around people who are fasting during daylight hours."
    ]
  },
  {
    rank: 6, name: "Italy", flag: "🇮🇹", region: "Europe", source: "https://www.gov.uk/foreign-travel-advice/italy/safety-and-security",
    laws: [
      "Carry valid photo identification.",
      "Validate paper train, bus, or tram tickets before travel when required.",
      "Local rules may prohibit sitting on monument steps, entering fountains, or buying from unlicensed sellers."
    ],
    norms: [
      "Cover shoulders and knees when entering churches.",
      "Greet staff when entering shops, cafés, and restaurants.",
      "Cappuccino is commonly treated as a morning drink, while espresso is often enjoyed quickly at the counter."
    ]
  },
  {
    rank: 7, name: "Mexico", flag: "🇲🇽", region: "Americas", source: "https://www.gov.uk/foreign-travel-advice/mexico/safety-and-security",
    laws: [
      "Authorities may request your original passport and evidence of lawful entry.",
      "Vaping devices may be confiscated and can expose travelers to fines or detention.",
      "Drug offenses carry severe penalties."
    ],
    norms: [
      "Begin interactions with a greeting before asking a question or making a request.",
      "Personal relationships, family, and hospitality are highly valued.",
      "Tipping is customary in restaurants and for many tourism services."
    ]
  },
  {
    rank: 8, name: "United Kingdom", flag: "🇬🇧", region: "Europe", source: "https://www.gov.uk/government/publications/travelling-to-the-uk/travelling-to-the-uk",
    laws: [
      "You must generally be 18 or older to purchase alcohol.",
      "Vehicles drive on the left, and visitors should use licensed taxis or properly booked private-hire vehicles.",
      "Customs allowances apply to alcohol, tobacco, food, cash, and other goods."
    ],
    norms: [
      "Queueing is taken seriously in shops, stations, and public spaces.",
      "Use “please,” “thank you,” and “sorry” frequently.",
      "Check whether a restaurant service charge is already included before adding a tip."
    ]
  },
  {
    rank: 9, name: "Germany", flag: "🇩🇪", region: "Europe", source: "https://www.gov.uk/foreign-travel-advice/germany/safety-and-security",
    laws: [
      "Keep your passport readily accessible in case authorities ask you to produce it.",
      "Some city centers are low-emission zones and require an approved vehicle sticker.",
      "Follow local road, transit, recycling, and environmental-zone rules closely."
    ],
    norms: [
      "Punctuality is strongly valued.",
      "Respect quiet hours in residential buildings, especially at night and on Sundays.",
      "Stay out of bicycle lanes and carry some cash for smaller businesses."
    ]
  },
  {
    rank: 10, name: "Japan", flag: "🇯🇵", region: "Asia", source: "https://www.gov.uk/foreign-travel-advice/japan/safety-and-security",
    laws: [
      "Foreign visitors must carry their passport.",
      "Some medications that are legal elsewhere are prohibited or require advance approval.",
      "Smoke only in designated areas, since street-smoking restrictions are common."
    ],
    norms: [
      "Keep phones silent and avoid voice calls on trains.",
      "Remove shoes whenever signs or hosts indicate that you should.",
      "Do not tip in ordinary restaurants or taxis."
    ]
  },
  {
    rank: 11, name: "Greece", flag: "🇬🇷", region: "Europe", source: "https://www.gov.uk/foreign-travel-advice/greece/safety-and-security",
    laws: [
      "Carry your original passport or other acceptable identification.",
      "Rowdy, offensive, or indecent conduct can lead to arrest, particularly when alcohol is involved.",
      "Validate public-transport tickets and keep receipts for purchases and restaurant bills."
    ],
    norms: [
      "Dress conservatively in churches and monasteries.",
      "Meals often begin late and may continue for a long time.",
      "Avoid displaying an open palm directly toward another person, since it may be considered insulting."
    ]
  },
  {
    rank: 12, name: "Thailand", flag: "🇹🇭", region: "Asia", source: "https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security",
    laws: [
      "Criticizing the monarchy, including through social media, is a serious criminal offense.",
      "Vapes and e-cigarettes are prohibited.",
      "Recreational drones require registration, and drug penalties are extremely severe."
    ],
    norms: [
      "Remove shoes before entering homes and temples.",
      "Do not touch another person's head or point your feet toward people or religious images.",
      "Cover shoulders and knees when visiting temples."
    ]
  },
  {
    rank: 13, name: "Austria", flag: "🇦🇹", region: "Europe", source: "https://www.gov.uk/foreign-travel-advice/austria/safety-and-security",
    laws: [
      "Keep your passport readily accessible.",
      "Public face covering is generally prohibited, subject to limited exemptions.",
      "Validate public-transport tickets and obtain a motorway vignette before using toll roads."
    ],
    norms: [
      "Punctuality and quiet behavior are valued.",
      "Greet staff when entering smaller shops.",
      "Respect residential quiet hours, especially at night and on Sundays."
    ]
  },
  {
    rank: 14, name: "United Arab Emirates", flag: "🇦🇪", region: "Middle East", source: "https://www.gov.uk/foreign-travel-advice/united-arab-emirates/safety-and-security",
    laws: [
      "Swearing, obscene gestures, and insulting online messages can lead to arrest or deportation.",
      "Public kissing and sexual behavior can result in legal action.",
      "Consume alcohol only in legally licensed settings and follow local dress requirements."
    ],
    norms: [
      "Avoid photographing people without permission.",
      "Use your right hand when offering food or objects.",
      "During Ramadan, be discreet about eating, drinking, smoking, and loud entertainment during daylight hours."
    ]
  },
  {
    rank: 15, name: "Saudi Arabia", flag: "🇸🇦", region: "Middle East", source: "https://www.gov.uk/foreign-travel-advice/saudi-arabia/safety-and-security",
    laws: [
      "Alcohol is prohibited.",
      "Public affection, offensive gestures, and criticism of Islam or the government may result in serious penalties.",
      "Photography of government facilities, palaces, military sites, or people without consent is restricted."
    ],
    norms: [
      "Wear loose clothing that covers the elbows and knees.",
      "Respect prayer times and Ramadan practices.",
      "Use the right hand when eating or handing something to another person."
    ]
  },
  {
    rank: 16, name: "Portugal", flag: "🇵🇹", region: "Europe", source: "https://www.gov.uk/foreign-travel-advice/portugal/safety-and-security",
    laws: [
      "Provide photo identification when requested by police.",
      "Gambling is legal only at licensed venues.",
      "Some tourist municipalities fine public nudity, disorderly conduct, street drinking, and similar behavior."
    ],
    norms: [
      "Greet people before asking for assistance.",
      "Dress conservatively when entering churches.",
      "Tipping is appreciated but usually more modest than in the United States."
    ]
  },
  {
    rank: 17, name: "Malaysia", flag: "🇲🇾", region: "Asia", source: "https://www.gov.uk/foreign-travel-advice/malaysia/safety-and-security",
    laws: [
      "Carry your passport.",
      "Drug offenses carry extremely severe penalties, including for transit passengers.",
      "Same-sex sexual acts are illegal under federal law."
    ],
    norms: [
      "Dress modestly, particularly in rural areas, mosques, and government offices.",
      "Remove shoes before entering homes and places of worship.",
      "Use the right hand to give, receive, or eat food."
    ]
  },
  {
    rank: 18, name: "Netherlands", flag: "🇳🇱", region: "Europe", source: "https://www.gov.uk/foreign-travel-advice/netherlands/safety-and-security",
    laws: [
      "Everyone aged 14 or older must be able to show identification.",
      "Cannabis is not freely legal everywhere and is only tolerated under restricted conditions.",
      "Swimming or urinating in Amsterdam's canals can result in fines."
    ],
    norms: [
      "Stay out of bicycle lanes and check carefully before crossing them.",
      "Communication is often direct and is not necessarily intended as rude.",
      "Punctuality is valued, and restaurant tipping is generally modest."
    ]
  },
  {
    rank: 19, name: "Canada", flag: "🇨🇦", region: "Americas", source: "https://www.gov.uk/foreign-travel-advice/canada/safety-and-security",
    laws: [
      "Cannabis laws vary by province, but taking cannabis across the international border is illegal without authorization.",
      "Provincial rules govern alcohol, driving, smoking, and many outdoor activities.",
      "Follow park, wildlife, and fire restrictions when visiting natural areas."
    ],
    norms: [
      "Tipping is customary in restaurants and for many services.",
      "Respect orderly queues and personal space.",
      "In Quebec, beginning with a French greeting is appreciated even if the conversation continues in English."
    ]
  },
  {
    rank: 20, name: "Poland", flag: "🇵🇱", region: "Europe", source: "https://www.gov.uk/foreign-travel-advice/poland/safety-and-security",
    laws: [
      "Carry identification.",
      "Drinking alcohol in public places is generally prohibited.",
      "Jaywalking, traveling with an unvalidated ticket, and photographing marked security sites can lead to fines or legal problems."
    ],
    norms: [
      "Use formal titles until invited to use first names.",
      "Punctuality is appreciated.",
      "Dress respectfully in churches and remain quiet during religious services."
    ]
  }
];

const grid = document.querySelector("#country-grid");
const searchInput = document.querySelector("#country-search");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const clearSearchButton = document.querySelector("#clear-search");
const dialog = document.querySelector("#country-dialog");
const dialogContent = document.querySelector("#dialog-content");
const dialogClose = document.querySelector(".dialog-close");

let activeRegion = "all";

function countrySearchText(country) {
  return [country.name, country.region, ...country.laws, ...country.norms].join(" ").toLowerCase();
}

function createCountryCard(country) {
  return `
    <article class="country-card" data-country="${country.name}">
      <div class="card-main">
        <div class="card-top">
          <div class="country-identity">
            <span class="flag" aria-hidden="true">${country.flag}</span>
            <div class="country-name">
              <h3>${country.name}</h3>
              <p>${country.region}</p>
            </div>
          </div>
          <span class="rank" aria-label="Rank ${country.rank}">${country.rank}</span>
        </div>
        <div class="card-preview">
          <div class="preview-row">
            <span class="preview-icon law">§</span>
            <p>${country.laws[0]}</p>
          </div>
          <div class="preview-row">
            <span class="preview-icon culture">◎</span>
            <p>${country.norms[0]}</p>
          </div>
        </div>
      </div>
      <div class="card-footer">
        <span>6 essential tips</span>
        <button class="view-guide" type="button" data-open-country="${country.name}" aria-label="View full guide for ${country.name}">
          View guide
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
    </article>
  `;
}

function renderCountries() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = countries.filter(country => {
    const matchesRegion = activeRegion === "all" || country.region === activeRegion;
    const matchesSearch = !query || countrySearchText(country).includes(query);
    return matchesRegion && matchesSearch;
  });

  grid.innerHTML = filtered.map(createCountryCard).join("");
  resultsCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "country" : "countries"}`;
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

function openCountryDialog(countryName) {
  const country = countries.find(item => item.name === countryName);
  if (!country) return;

  dialogContent.innerHTML = `
    <div class="dialog-hero" data-flag="${country.flag}">
      <span class="dialog-rank">Destination ${String(country.rank).padStart(2, "0")}</span>
      <div class="dialog-title-row">
        <span class="flag" aria-hidden="true">${country.flag}</span>
        <div>
          <h2 id="dialog-title">${country.name}</h2>
          <p>${country.region} · Visitor essentials</p>
        </div>
      </div>
    </div>
    <div class="dialog-body">
      <p class="dialog-intro">Review these practical highlights before your trip. Rules can vary locally and may change without notice.</p>
      <section class="guidance-section" aria-labelledby="laws-${country.rank}">
        <div class="guidance-heading"><span class="law">§</span><h3 id="laws-${country.rank}">Important laws</h3></div>
        <ul class="guidance-list">${country.laws.map(law => `<li>${law}</li>`).join("")}</ul>
      </section>
      <section class="guidance-section" aria-labelledby="norms-${country.rank}">
        <div class="guidance-heading"><span class="culture">◎</span><h3 id="norms-${country.rank}">Cultural norms</h3></div>
        <ul class="guidance-list">${country.norms.map(norm => `<li>${norm}</li>`).join("")}</ul>
      </section>
      <div class="verify-box">
        <p>Requirements can change. Verify current guidance through official sources before departure.</p>
        <a class="verify-link" href="${country.source}" target="_blank" rel="noopener noreferrer">Check travel advice ↗</a>
      </div>
    </div>
  `;

  dialog.showModal();
  document.body.classList.add("dialog-open");
}

searchInput.addEventListener("input", renderCountries);

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeRegion = button.dataset.region;
    filterButtons.forEach(item => item.classList.toggle("active", item === button));
    renderCountries();
  });
});

clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  activeRegion = "all";
  filterButtons.forEach(button => button.classList.toggle("active", button.dataset.region === "all"));
  renderCountries();
  searchInput.focus();
});

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-open-country]");
  if (button) openCountryDialog(button.dataset.openCountry);
});

dialogClose.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  const rect = dialog.getBoundingClientRect();
  const isOutside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (isOutside) dialog.close();
});
dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

document.addEventListener("keydown", event => {
  if (event.key === "/" && document.activeElement !== searchInput && !dialog.open) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderCountries();
