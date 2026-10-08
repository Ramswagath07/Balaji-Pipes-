(function () {
  "use strict";

  const catalog = {
    "Plumbing": [
      "GI Pipe", "PVC Pipe", "CPVC Pipe", "UPVC Pipe",
      "PVC Elbow", "PVC Tee", "PVC Coupler", "Ball Valve",
      "Bib Cock", "Pillar Cock", "Flexible Hose"
    ],
    "Electrical": [
      "Electrical Wire", "MCB", "DB Box", "Switch",
      "Socket", "Plug Top", "Cable Gland", "Conduit Pipe",
      "Junction Box"
    ],
    "Lighting": [
      "LED Bulb", "LED Panel Light", "LED Tube Light",
      "Flood Light", "Street Light", "Down Light", "Emergency Light"
    ],
    "Fans": [
      "Ceiling Fan", "Wall Fan", "Exhaust Fan",
      "Table Fan", "Industrial Fan"
    ],
    "Motors & Pumps": [
      "Water Pump", "Submersible Pump", "Openwell Pump",
      "Motor", "Pressure Pump", "Sewage Pump"
    ],
    "Wires & Cables": [
      "House Wire", "Power Cable", "Flexible Cable",
      "Coaxial Cable", "Network Cable", "Armoured Cable"
    ],
    "Switches": [
      "Modular Switch", "Socket", "Fan Regulator",
      "Bell Push", "USB Socket", "Changeover Switch"
    ],
    "Bath Fittings": [
      "Shower", "Health Faucet", "Bib Cock",
      "Pillar Cock", "Angle Valve", "Floor Trap", "Waste Coupling"
    ]
  };

  const state = {
    category: "Plumbing",
    items: []
  };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function requirementField() {
    return document.querySelector(
      "#enquiryForm textarea[name='requirement']"
    );
  }

  function syncRequirement() {
    const field = requirementField();
    if (!field) return;

    if (!state.items.length) {
      field.value = "";
      return;
    }

    const lines = [
      "Build My Requirement:",
      ...state.items.map(function (item) {
        return "- " + item.name + " - " + item.quantity +
          (item.unit ? " " + item.unit : "");
      })
    ];

    field.value = lines.join("\n");
  }

  function renderProducts() {
    const box = document.querySelector("#smartProductChoices");
    if (!box) return;

    box.innerHTML = (catalog[state.category] || [])
      .map(function (name) {
        const existing = state.items.find(function (item) {
          return item.name.toLowerCase() === name.toLowerCase();
        });

        const quantity = existing ? existing.quantity : "";

        return (
          '<button type="button" class="smart-product-choice' +
          (existing ? " added" : "") +
          '" data-product="' + esc(name) + '">' +
          '<span>' + esc(name) + "</span>" +
          (existing
            ? '<span class="smart-product-quantity">' +
              esc(quantity) + "</span>"
            : "") +
          "</button>"
        );
      })
      .join("");
  }

  function renderItems() {
    const box = document.querySelector("#requirementItems");
    const empty = document.querySelector("#requirementEmpty");
    const count = document.querySelector("#requirementCount");

    if (!box) return;

    if (count) {
      count.textContent =
        state.items.length +
        " item" +
        (state.items.length === 1 ? "" : "s");
    }

    if (empty) {
      empty.hidden = state.items.length > 0;
    }

    box.innerHTML = state.items.map(function (item, index) {
      return (
        '<div class="requirement-item">' +
          '<div class="requirement-item-main">' +
            "<strong>" + esc(item.name) + "</strong>" +
            "<span>" + esc(item.quantity) +
            (item.unit ? " " + esc(item.unit) : "") +
            "</span>" +
          "</div>" +
          '<button type="button" class="requirement-remove" ' +
            'data-index="' + index + '">' +
            "Remove" +
          "</button>" +
        "</div>"
      );
    }).join("");

    syncRequirement();
    renderProducts();
  }

  function addItem(name, quantity, unit) {
    name = String(name || "").trim();
    quantity = String(quantity || "").trim() || "1";
    unit = String(unit || "").trim();

    if (!name) return;

    const existing = state.items.find(function (item) {
      return item.name.toLowerCase() === name.toLowerCase();
    });

    if (existing) {
      const oldNumber = Number.parseFloat(existing.quantity);
      const newNumber = Number.parseFloat(quantity);

      if (Number.isFinite(oldNumber) && Number.isFinite(newNumber)) {
        existing.quantity = String(oldNumber + newNumber);
      } else {
        existing.quantity = quantity;
      }

      if (unit) {
        existing.unit = unit;
      }
    } else {
      state.items.push({
        name: name,
        quantity: quantity,
        unit: unit
      });
    }

    renderItems();
  }

  function install() {
    const form = document.querySelector("#enquiryForm");

    if (!form || document.querySelector("#smartRequirementBuilder")) {
      return;
    }

    const wrapper = document.createElement("section");
    wrapper.id = "smartRequirementBuilder";
    wrapper.className = "smart-requirement-builder";

    const categories = Object.keys(catalog)
      .map(function (name) {
        return (
          '<option value="' + esc(name) + '">' +
          esc(name) +
          "</option>"
        );
      })
      .join("");

    wrapper.innerHTML =
      '<div class="smart-builder-heading">' +
        '<span class="smart-eyebrow">SMART QUOTE</span>' +
        "<h3>Find Products &amp; Build Your Requirement</h3>" +
        "<p>Not sure of the exact product name? " +
        "Choose a category and add what you need.</p>" +
      "</div>" +

      '<div class="smart-builder-grid">' +

        '<div class="smart-finder-panel">' +

          '<label class="smart-label" for="smartCategory">' +
            "1. What do you need?" +
          "</label>" +

          '<select id="smartCategory" class="smart-category">' +
            categories +
          "</select>" +

          '<div class="smart-label-row">' +
            '<label class="smart-label">2. Choose a product</label>' +
            '<span class="smart-hint">Tap to add</span>' +
          "</div>" +

          '<div id="smartProductChoices" ' +
            'class="smart-product-choices"></div>' +

          '<div class="smart-custom-row">' +
            '<input id="smartCustomProduct" type="text" ' +
              'placeholder="Describe another item">' +
            '<input id="smartCustomQuantity" type="number" ' +
              'min="1" value="1" aria-label="Quantity">' +
            '<input id="smartCustomUnit" type="text" ' +
              'placeholder="unit">' +
            '<button type="button" id="smartAddCustom">Add</button>' +
          "</div>" +

          '<button type="button" id="smartNotSure" ' +
            'class="smart-not-sure">' +
            "I don't know the product name — I'll describe what I need" +
          "</button>" +

        "</div>" +

        '<div class="requirement-list-panel">' +

          '<div class="requirement-list-header">' +
            '<div>' +
              '<span class="smart-label">3. My Requirement</span>' +
              '<span id="requirementCount" ' +
                'class="requirement-count">0 items</span>' +
            "</div>" +
            '<button type="button" id="requirementClear" ' +
              'class="requirement-clear">Clear all</button>' +
          "</div>" +

          '<div id="requirementItems" ' +
            'class="requirement-items"></div>' +

          '<div id="requirementEmpty" ' +
            'class="requirement-empty">' +
            "Your selected products will appear here." +
          "</div>" +

          '<div class="requirement-tip">' +
            "Photos, PDFs and notes can still be added below." +
          "</div>" +

        "</div>" +

      "</div>";

    form.parentNode.insertBefore(wrapper, form);

    const category = wrapper.querySelector("#smartCategory");
    const choices = wrapper.querySelector("#smartProductChoices");
    const custom = wrapper.querySelector("#smartCustomProduct");
    const quantity = wrapper.querySelector("#smartCustomQuantity");
    const unit = wrapper.querySelector("#smartCustomUnit");

    category.addEventListener("change", function (event) {
      event.preventDefault();
      state.category = category.value;
      renderProducts();
    });

    choices.addEventListener("click", function (event) {
      const button = event.target.closest("[data-product]");

      if (!button) return;

      event.preventDefault();
      event.stopPropagation();

      addItem(button.dataset.product, "1", "");

      button.blur();
    });

    wrapper.querySelector("#smartAddCustom")
      .addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();

        addItem(custom.value, quantity.value, unit.value);

        custom.value = "";
        quantity.value = "1";
        unit.value = "";
        custom.focus();
      });

    wrapper.querySelector("#smartNotSure")
      .addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();

        const field = requirementField();
        if (!field) return;

        field.focus();
        field.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

        if (!field.value.trim()) {
          field.value =
            "I am not sure of the exact product name. " +
            "What I need is: ";
        }
      });

    wrapper.querySelector("#requirementClear")
      .addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();

        state.items = [];
        renderItems();
      });

    wrapper.querySelector("#requirementItems")
      .addEventListener("click", function (event) {
        const button = event.target.closest("[data-index]");
        if (!button) return;

        event.preventDefault();
        event.stopPropagation();

        state.items.splice(Number(button.dataset.index), 1);
        renderItems();
      });

    renderItems();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", install);
  } else {
    install();
  }
})();

