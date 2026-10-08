(function () {

  const productInfo = {

    "motors-pumps": {
      number: "01",
      title: "Motors & Pumps",
      eyebrow: "POWER • WATER • PERFORMANCE",
      intro: "Reliable solutions for water movement, pressure boosting and everyday pumping requirements.",
      advantages: [
        "Suitable for domestic, agricultural and commercial water applications",
        "Different pump and motor types can be selected according to the application",
        "Correct sizing helps match the equipment to the required water movement"
      ],
      consideration: "Motor and pump selection should be matched to the application, required head and flow requirement.",
      brands: ["Kirloskar", "Crompton", "Suguna", "ELGI"]
    },

    "plumbing": {
      number: "02",
      title: "Plumbing",
      eyebrow: "PIPES • FITTINGS • FLOW",
      intro: "Pipes, fittings and valves for dependable water supply, drainage and plumbing installations.",
      advantages: [
        "Wide range of pipe and fitting options for different plumbing requirements",
        "Suitable for residential, commercial and project applications",
        "Matching pipe sizes and fittings helps create a practical installation"
      ],
      consideration: "Pipe type, diameter and fitting compatibility should be checked before installation.",
      brands: ["Astral", "Finolex", "Supreme", "Ashirvad", "Allwin"]
    },

    "bath-fittings": {
      number: "03",
      title: "Bath Fittings",
      eyebrow: "BATHROOM • TAPS • ACCESSORIES",
      intro: "Practical sanitary and bathroom fittings designed to combine everyday function with a clean finish.",
      advantages: [
        "Helps complete bathrooms with coordinated fittings and taps",
        "Suitable for both utility-focused and appearance-focused installations",
        "Options are available for residential and commercial bathroom requirements"
      ],
      consideration: "Check fitting compatibility, connection size and water-pressure requirements before selection.",
      brands: ["KAG", "Watertec", "Parryware", "Hindware", "Motor"]
    },

    "electrical": {
      number: "04",
      title: "Electrical",
      eyebrow: "POWER • CONTROL • SAFETY",
      intro: "Electrical essentials for new installations, repairs, upgrades and everyday power requirements.",
      advantages: [
        "Suitable for residential, commercial and project installations",
        "Includes products for everyday electrical installation requirements",
        "Products can be selected according to the intended application and rating"
      ],
      consideration: "Electrical products should be selected according to the required rating and installation requirements.",
      brands: ["Anchor", "GM", "Vinay", "Legrand"]
    },

    "wires-cables": {
      number: "05",
      title: "Wires & Cables",
      eyebrow: "CONNECTION • POWER • BUILDING",
      intro: "Wires and cables for building electrification, appliances and commercial electrical installations.",
      advantages: [
        "Suitable for residential, commercial and electrical project requirements",
        "Different cable options can be selected according to the installation",
        "Correct conductor size helps match the cable to the intended electrical load"
      ],
      consideration: "Cable size, rating and application should be checked carefully before installation.",
      brands: ["Finolex", "Kundhan", "Fybros"]
    },

    "switches": {
      number: "06",
      title: "Switches & Accessories",
      eyebrow: "CONTROL • SOCKETS • ACCESSORIES",
      intro: "Switches, sockets and electrical accessories for clean, practical and reliable installations.",
      advantages: [
        "Suitable for new installations and replacement work",
        "Different configurations support varied residential and commercial interiors",
        "Provides convenient control for everyday lighting and electrical appliances"
      ],
      consideration: "Choose the correct current rating and compatible accessory for the intended circuit.",
      brands: ["Anchor", "GM", "Vinay", "Legrand"]
    },

    "fans": {
      number: "07",
      title: "Fans",
      eyebrow: "AIRFLOW • COMFORT • HOME",
      intro: "Ceiling and ventilation solutions for homes, shops, offices and commercial spaces.",
      advantages: [
        "Available across different fan categories and applications",
        "Suitable options can be selected according to room requirements",
        "Provides practical air circulation for residential and commercial spaces"
      ],
      consideration: "Room size, installation height and required air movement should be considered before selection.",
      brands: ["Crompton", "Atomberg", "Orient"]
    },

    "lighting": {
      number: "08",
      title: "Lighting",
      eyebrow: "LIGHT • AMBIENCE • EFFICIENCY",
      intro: "Lighting products for homes, shops, offices, display areas and practical commercial applications.",
      advantages: [
        "LED lighting options are suitable for many residential and commercial applications",
        "Different forms and wattages allow lighting to be matched to the space",
        "Can support both functional illumination and decorative requirements"
      ],
      consideration: "Select the appropriate wattage, colour temperature and beam type for the intended space.",
      brands: ["Philips", "Luker", "Crompton", "GM"]
    }

  };


  function renderPremiumProducts() {

    const grid = document.querySelector("#productGrid");
    const source = window.BALAJI_CONTENT?.products;

    if (!grid || !Array.isArray(source)) return;

    grid.innerHTML = source.map(function (product) {

      const info = productInfo[product.key];

      if (!info) return "";

      return `
        <article class="premium-product-card">

          <div class="premium-product-image">

            <img
              src="${product.image}"
              alt="${info.title}"
              loading="lazy"
            >

            <div class="product-number">
              ${info.number}
            </div>

            <div class="product-image-caption">
              ${info.title}
            </div>

          </div>


          <div class="premium-product-body">

            <div class="product-eyebrow">
              ${info.eyebrow}
            </div>

            <h3>${info.title}</h3>

            <p class="premium-product-intro">
              ${info.intro}
            </p>


            <details class="product-facts">

              <summary>
                <span>Explore product details</span>
                <span class="facts-arrow">+</span>
              </summary>

              <div class="product-facts-content">

                <div class="advantage-block">

                  <div class="fact-heading">
                    <span class="fact-icon">+</span>
                    Advantages
                  </div>

                  <ul>
                    ${info.advantages.map(function (item) {
                      return `<li>${item}</li>`;
                    }).join("")}
                  </ul>

                </div>


                <div class="consideration-block">

                  <div class="fact-heading">
                    <span class="fact-icon">i</span>
                    One thing to consider
                  </div>

                  <p>${info.consideration}</p>

                </div>

              </div>

            </details>


            <div class="product-brands">

              <div class="brands-heading">
                <span>Brands we deal in</span>
                <span class="brand-line"></span>
              </div>

              <div class="brand-chips">

                ${info.brands.map(function (brand) {
                  return `<span>${brand}</span>`;
                }).join("")}

              </div>

            </div>

          </div>

        </article>
      `;

    }).join("");

  }


  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(renderPremiumProducts, 400);
  });

})();

