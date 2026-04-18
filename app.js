const profile = {
  name: "Your Name",
  tag: "One page for everything",
  bio: "Replace these sample links with your real socials, stores, channels, booking pages, and anything else you want people to reach from one clean URL.",
  location: "Israel",
  focus: "Socials, work, contact",
  footer: "Edit the profile and links inside app.js, then push to GitHub Pages.",
  links: [
    {
      title: "Instagram",
      description: "Main profile, reels, and story updates.",
      url: "https://instagram.com/",
      badge: "Social"
    },
    {
      title: "YouTube",
      description: "Long-form videos, clips, and live recordings.",
      url: "https://youtube.com/",
      badge: "Video"
    },
    {
      title: "Discord",
      description: "Community chat, announcements, and support.",
      url: "https://discord.com/",
      badge: "Community"
    },
    {
      title: "Store",
      description: "Products, checkout, and current offers.",
      url: "https://example.com/store",
      badge: "Shop"
    },
    {
      title: "Booking",
      description: "Call scheduling, inquiries, and business contact.",
      url: "https://cal.com/",
      badge: "Work"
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
  grid.innerHTML = profile.links.map((link, index) => `
    <a class="link-card" href="${link.url}" target="_blank" rel="noreferrer" style="animation-delay:${index * 80}ms">
      <div class="link-main">
        <p class="link-title">
          <span>${link.title}</span>
          <span class="link-badge">${link.badge}</span>
        </p>
        <p class="link-desc">${link.description}</p>
      </div>
      <div class="link-arrow" aria-hidden="true">↗</div>
    </a>
  `).join("");
}

setText("profileName", profile.name);
setText("profileTag", profile.tag);
setText("profileBio", profile.bio);
setText("profileLocation", profile.location);
setText("profileFocus", profile.focus);
setText("footerText", profile.footer);
setText("avatarInitials", getInitials(profile.name) || "YT");
renderLinks();
