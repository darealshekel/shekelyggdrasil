const profile = {
  name: "Shekel",
  links: [
    {
      title: "Ark Grid Calculator",
      url: "https://airplaner.github.io/lostark-arkgrid-gem-locator-v2/"
    },
    {
      title: "Abidos Calculator",
      url: "https://darealshekel.github.io/shekelfusion/"
    },
    {
      title: "Roster HQ",
      url: "https://darealshekel.github.io/rosterhq/"
    },
    {
      title: "SOON...",
      url: "",
      disabled: true
    },
    {
      title: "SOON...",
      url: "",
      disabled: true
    },
    {
      title: "SOON...",
      url: "",
      disabled: true
    }
  ]
};

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

function renderLinks() {
  const container = document.getElementById("linksGrid");
  if (!container) {
    return;
  }

  container.innerHTML = profile.links.map((item, index) => `
    ${item.disabled ? `
      <div
        class="link-item link-item-disabled"
        aria-disabled="true"
        style="animation-delay:${120 + (index * 55)}ms"
      >
        <span class="link-label">${item.title}</span>
      </div>
    ` : `
      <a
        class="link-item"
        href="${item.url}"
        target="_blank"
        rel="noreferrer"
        style="animation-delay:${120 + (index * 55)}ms"
      >
        <span class="link-label">${item.title}</span>
        <span class="link-arrow" aria-hidden="true"></span>
      </a>
    `}
  `).join("");
}

setText("profileName", profile.name);
renderLinks();
