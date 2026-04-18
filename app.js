const profile = {
  name: "ShekelTree",
  tag: "Personal link index",
  bio: "Five sharp exits for the places you actually want people to land.",
  status: "Five destinations live",
  footer: "Replace the labels and URLs in app.js, then publish to GitHub Pages.",
  links: [
    {
      title: "Instagram",
      url: "https://www.instagram.com/",
      label: "Visual feed and daily updates"
    },
    {
      title: "YouTube",
      url: "https://www.youtube.com/",
      label: "Videos, clips, and long-form drops"
    },
    {
      title: "Discord",
      url: "https://discord.com/",
      label: "Community room and live announcements"
    },
    {
      title: "Store",
      url: "https://www.shopify.com/",
      label: "Products, offers, and checkout"
    },
    {
      title: "Contact",
      url: "https://cal.com/",
      label: "Bookings, business, and direct reach"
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
  const grid = document.getElementById("linksGrid");
  const links = profile.links.slice(0, 5);

  grid.innerHTML = links.map((link, index) => `
    <a
      class="link-button"
      href="${link.url}"
      target="_blank"
      rel="noreferrer"
      style="animation-delay:${220 + (index * 70)}ms"
    >
      <div class="link-index">${String(index + 1).padStart(2, "0")}</div>
      <div class="link-copy">
        <p class="link-title">${link.title}</p>
        <p class="link-meta">${link.label}</p>
      </div>
      <div class="link-arrow" aria-hidden="true">↗</div>
    </a>
  `).join("");

  setText("linkCount", `${String(links.length).padStart(2, "0")} links`);
}

setText("profileName", profile.name);
setText("profileTag", profile.tag);
setText("profileBio", profile.bio);
setText("profileStatus", profile.status);
setText("footerText", profile.footer);
renderLinks();
