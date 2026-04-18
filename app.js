const profile = {
  name: "Your Name",
  tag: "Tap one and go",
  bio: "A direct hub for the five places you actually want people to reach.",
  footer: "Replace the five sample links in app.js with your real destinations.",
  links: [
    {
      title: "Instagram",
      description: "Photos, stories, and daily updates.",
      url: "https://instagram.com/"
    },
    {
      title: "YouTube",
      description: "Videos, clips, and long-form content.",
      url: "https://youtube.com/"
    },
    {
      title: "Discord",
      description: "Community chat and announcements.",
      url: "https://discord.com/"
    },
    {
      title: "Store",
      description: "Products, offers, and checkout.",
      url: "https://example.com/store"
    },
    {
      title: "Contact",
      description: "Booking, business, or direct inquiries.",
      url: "https://cal.com/"
    }
  ]
};

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function renderLinks() {
  const grid = document.getElementById("linksGrid");
  const links = profile.links.slice(0, 5);

  grid.innerHTML = links.map((link, index) => `
    <a
      class="link-card"
      href="${link.url}"
      target="_blank"
      rel="noreferrer"
      style="animation-delay:${420 + (index * 90)}ms"
    >
      <div class="link-main">
        <p class="link-title">${link.title}</p>
        <p class="link-desc">${link.description}</p>
      </div>
      <div class="link-arrow" aria-hidden="true">↗</div>
    </a>
  `).join("");
}

setText("profileName", profile.name);
setText("profileTag", profile.tag);
setText("profileBio", profile.bio);
setText("footerText", profile.footer);
setText("avatarInitials", getInitials(profile.name) || "YT");
renderLinks();
