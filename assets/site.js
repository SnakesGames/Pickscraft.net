/* =====================================================================
   PICKSCRAFT WEBSITE SETTINGS - edit these, every page uses them.
   ===================================================================== */
const SITE = {
  ip: "pickscraft.mctun.net",       // the address players type in Minecraft (Java)
  version: "1.21.11",
  bedrockIp: "bedrock.pickscraft.mctun.net", // Bedrock address (empty = same as ip)
  bedrockPort: 19132,               // Bedrock port (Geyser)
  launch: "",                       // launch countdown, e.g. "2026-12-20T18:00:00-05:00" (empty = no countdown)
  discord: "https://discord.gg/4besUXDQwy",
  store: "https://pickscraft-shop.tebex.io/",   // your Tebex webstore
  email: "support@pickscraft.net",  // shown on the legal pages
  // Credit packages shown on store.html. Make them match the packages in your Tebex store.
  // Each Tebex package should run on the proxy console:  ncredits buy {username} <credits>
  packages: [
    { credits: 500,   price: "$4.99" },
    { credits: 1100,  price: "$9.99",  bonus: "+10%" },
    { credits: 2400,  price: "$19.99", bonus: "+20%" },
    { credits: 6250,  price: "$49.99", bonus: "+25%", best: true },
    { credits: 13000, price: "$99.99", bonus: "+30%" }
  ],
  // Vote sites (vote.html). Add the link to your server's page on each list.
  vote: [
    { name: "Minecraft-MP", url: "https://minecraft-mp.com/server-s368404" },
    { name: "MinecraftServers.org", url: "https://minecraftservers.org/server/697640" },
    { name: "Minecraft-Server-List", url: "https://minecraft-server-list.com/server/520368/" },
    { name: "TopG", url: "https://topg.org/minecraft-servers/server-682599" }
  ]
};
/* ===================================================================== */

{
  const $$ = (s) => document.querySelectorAll(s);
  const fmt = (n) => n.toLocaleString("en-US");

  for (const el of $$("[data-ip]")) el.textContent = SITE.ip;
  for (const el of $$("[data-version]")) el.textContent = SITE.version;
  for (const el of $$("[data-port]")) el.textContent = SITE.bedrockPort;
  for (const el of $$("[data-bip]")) el.textContent = SITE.bedrockIp || SITE.ip;
  for (const el of $$("[data-email]")) {
    el.textContent = SITE.email;
    if (el.tagName === "A") el.href = "mailto:" + SITE.email;
  }
  for (const el of $$("a[data-link]")) {
    const url = SITE[el.dataset.link] || "";
    if (url) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener";
    } else if (el.dataset.link === "discord") {
      el.hidden = true;
    } else {
      el.setAttribute("aria-disabled", "true");
      el.title = "Coming soon";
    }
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  document.body.appendChild(toast);
  let tTimer;
  const say = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(tTimer);
    tTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  };
  for (const b of $$("[data-copy-ip]")) {
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(SITE.ip);
        say("IP copied: " + SITE.ip);
      } catch (e) {
        say("Server IP: " + SITE.ip);
      }
    });
  }

  // credit packages (store.html)
  const packs = document.getElementById("packages");
  if (packs) {
    packs.innerHTML = "";
    for (const p of SITE.packages) {
      const card = document.createElement("div");
      card.className = "pack" + (p.best ? " best" : "");
      if (p.bonus) {
        const b = document.createElement("span");
        b.className = "bonus";
        b.textContent = (p.best ? "Best value " : "") + p.bonus;
        card.appendChild(b);
      }
      card.insertAdjacentHTML("beforeend", '<svg class="gem" viewBox="0 0 16 16" aria-hidden="true"><path fill="#7d4fe0" d="M8 1 14 6 8 15 2 6z"/><path fill="#b48cff" d="M8 1 11 6H5z"/><path fill="#d9c6ff" d="M5 6h6L8 15z"/><path fill="#5a33b0" d="M11 6h3L8 15z"/></svg>');
      const amt = document.createElement("div");
      amt.className = "amt";
      amt.textContent = fmt(p.credits);
      const lbl = document.createElement("div");
      lbl.textContent = "Credits";
      lbl.style.color = "var(--soft)";
      const price = document.createElement("div");
      price.className = "price";
      price.textContent = p.price;
      const a = document.createElement("a");
      a.className = "btn gold";
      a.textContent = SITE.store ? "Buy now" : "Store opening soon";
      if (SITE.store) {
        a.href = SITE.store;
        a.target = "_blank";
        a.rel = "noopener";
      } else {
        a.setAttribute("aria-disabled", "true");
      }
      card.append(amt, lbl, price, a);
      packs.appendChild(card);
    }
  }

  // vote sites (vote.html)
  const votes = document.getElementById("votes");
  if (votes) {
    votes.innerHTML = "";
    SITE.vote.forEach((v, i) => {
      const card = document.createElement("div");
      card.className = "card";
      const h = document.createElement("h3");
      h.textContent = "Vote site " + (i + 1);
      const p = document.createElement("p");
      p.textContent = v.name;
      const a = document.createElement("a");
      a.className = "btn gold";
      a.textContent = v.url ? "Vote now" : "Link coming soon";
      if (v.url) {
        a.href = v.url;
        a.target = "_blank";
        a.rel = "noopener";
      } else {
        a.setAttribute("aria-disabled", "true");
      }
      card.append(h, p, a);
      votes.appendChild(card);
    });
  }

  // launch countdown
  const launchEls = $$("[data-launch]");
  const at = SITE.launch ? Date.parse(SITE.launch) : NaN;
  if (launchEls.length && !isNaN(at) && at > Date.now()) {
    const tick = () => {
      let t = Math.max(0, Math.floor((at - Date.now()) / 1000));
      const d = Math.floor(t / 86400); t %= 86400;
      const h = Math.floor(t / 3600); t %= 3600;
      const m = Math.floor(t / 60), sec = t % 60;
      const parts = [[d, "days"], [h, "hours"], [m, "min"], [sec, "sec"]];
      for (const el of launchEls) {
        el.hidden = false;
        const box = el.querySelector(".cd");
        box.innerHTML = parts.map(([n, l]) => `<span><b>${String(n).padStart(2, "0")}</b><small>${l}</small></span>`).join("");
      }
      if (at <= Date.now()) {
        for (const el of launchEls) el.querySelector("h3").textContent = "We're live! Join now";
        clearInterval(timer);
      }
    };
    const timer = setInterval(tick, 1000);
    tick();
  }

  // live status (works on your real website; preview pages can't reach the status API)
  const online = $$("[data-online]");
  if (online.length) {
    fetch("https://api.mcsrvstat.us/3/" + encodeURIComponent(SITE.ip))
      .then((r) => r.json())
      .then((d) => {
        const up = d && d.online;
        for (const el of online) el.textContent = up ? fmt(d.players ? d.players.online : 0) : "Offline";
        for (const el of $$("[data-status]")) {
          el.textContent = up ? "Online now" : "Server offline";
        }
        for (const el of $$(".dot")) el.classList.toggle("off", !up);
      })
      .catch(() => {
        for (const el of online) el.textContent = "Join";
      });
  }
}
