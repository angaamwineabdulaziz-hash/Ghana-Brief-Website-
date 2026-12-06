
const stories = [
  {
    category: "Ghana",
    type: "ghana",
    title: "Ghana's next chapter: the conversations shaping our future",
    desc: "A closer look at the ideas and people influencing Ghana.",
    time: "Today · 5 min read",
    body: "This is a sample article. Replace it with original, fact-checked reporting."
  },
  {
    category: "Business",
    type: "business",
    title: "Markets, money and small businesses moving Ghana forward",
    desc: "A look at entrepreneurs creating new opportunities.",
    time: "Today · 4 min read",
    body: "Small businesses are an important part of Ghana's economic story."
  },
  {
    category: "Technology",
    type: "tech",
    title: "What a more connected Ghana could mean",
    desc: "Technology is changing how people learn, work and connect.",
    time: "Yesterday · 6 min read",
    body: "This article explores technology and digital innovation in Ghana."
  },
  {
    category: "Culture",
    type: "culture",
    title: "Ghanaian creative voices reaching the world",
    desc: "Meet the artists and storytellers shaping culture.",
    time: "Yesterday · 3 min read",
    body: "Ghana's creative community continues to find new audiences."
  },
  {
    category: "Politics",
    type: "politics",
    title: "The issues citizens want leaders to address",
    desc: "A look at accountability and public policy.",
    time: "2 days ago · 7 min read",
    body: "This is a placeholder for balanced political reporting."
  },
  {
    category: "Sports",
    type: "sports",
    title: "The people growing Ghanaian sport",
    desc: "Athletes and communities building the next generation.",
    time: "2 days ago · 4 min read",
    body: "Use this space for verified sports news and analysis."
  }
];

const grid = document.getElementById("storyGrid");

function render(filter = "All") {
  grid.innerHTML = stories.map((s, i) => ({s, i}))
    .filter(x => filter === "All" || x.s.category === filter)
    .map(({s, i}) => `
      <article class="story-card">
        <div class="story-art ${s.type}">
          <span>${s.category.toUpperCase()}</span>
        </div>
        <div class="story-meta">${s.time.toUpperCase()}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <button class="read-more" data-article="${i}">
          READ STORY ↗
        </button>
      </article>
    `).join("");
}

render();

document.getElementById("filters").addEventListener("click", e => {
  const button = e.target.closest("[data-filter]");
  if (!button) return;

  document.querySelectorAll(".filter").forEach(b =>
    b.classList.toggle("active", b === button)
  );

  render(button.dataset.filter);
});

const modal = document.getElementById("articleModal");
const modalContent = document.getElementById("modalContent");

function openArticle(index) {
  const story = stories[Number(index)];
  if (!story) return;

  modalContent.innerHTML = `
    <div class="modal-meta">
      ${story.category.toUpperCase()} / ${story.time.toUpperCase()}
    </div>
    <h2>${story.title}</h2>
    <p><strong>${story.desc}</strong></p>
    <p>${story.body}</p>
    <p><em>This is sample content. Replace it with verified reporting.</em></p>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.addEventListener("click", e => {
  const button = e.target.closest("[data-article]");
  if (button) openArticle(button.dataset.article);
});

document.getElementById("modalClose").onclick = closeModal;

modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});

const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

document.getElementById("searchOpen").onclick = () => {
  searchPanel.classList.add("open");
  searchInput.focus();
};

function closeSearch() {
  searchPanel.classList.remove("open");
}

document.getElementById("searchClose").onclick = closeSearch;

searchPanel.addEventListener("click", e => {
  if (e.target === searchPanel) closeSearch();
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();

  const matches = stories.map((s, i) => ({s, i}))
    .filter(x =>
      (x.s.title + " " + x.s.desc + " " + x.s.category)
      .toLowerCase().includes(query)
    );

  searchResults.innerHTML = !query ? "" :
    matches.length ?
    matches.map(x => `
      <div class="search-result" data-article="${x.i}">
        <span>${x.s.category.toUpperCase()}</span>
        <strong>${x.s.title}</strong>
      </div>
    `).join("") :
    '<div class="empty-state">No matching stories found.</div>';
});

searchResults.addEventListener("click", e => {
  const item = e.target.closest("[data-article]");
  if (!item) return;

  closeSearch();
  openArticle(item.dataset.article);
});

document.getElementById("menuToggle").onclick = () => {
  const nav = document.getElementById("mainNav");
  const opened = nav.classList.toggle("open");

  document.getElementById("menuToggle")
    .setAttribute("aria-expanded", String(opened));
};

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
  });
});

document.getElementById("newsletterForm")
  .addEventListener("submit", e => {
    e.preventDefault();

    document.getElementById("formMessage").textContent =
      "Thank you! Newsletter registration is not connected yet.";
  });

const now = new Date();

document.getElementById("today").textContent =
  now.toLocaleDateString("en-GH", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).toUpperCase();

document.getElementById("year").textContent = now.getFullYear();

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeModal();
    closeSearch();
  }
});
 
async function loadAutomaticNews() {
  const container = document.getElementById("automaticNews");

  if (!container) return;

  try {
    const response = await fetch("data/news.json");

    if (!response.ok) {
      throw new Error("News feed unavailable");
    }

    const articles = await response.json();

    if (!articles.length) {
      container.innerHTML =
        "<p>New headlines will appear here soon.</p>";
      return;
    }

    container.innerHTML = articles.map(article => `
      <article class="automatic-story">
        <span>${article.source || "News"} · ${article.category || "Ghana"}</span>
        <h3>${article.title}</h3>
        <a href="${article.link}" target="_blank"
           rel="noopener noreferrer">
          Read original report ↗
        </a>
      </article>
    `).join("");

  } catch (error) {
    container.innerHTML =
      "<p>News updates are temporarily unavailable.</p>";
  }
}

loadAutomaticNews();


/* GHANA BRIEF - PUBLISHED EDITORIAL ARTICLES */

async function loadEditorialArticles() {
  const storyGrid = document.getElementById("storyGrid");

  if (!storyGrid) return;

  try {
    const { data: articles, error } = await supabaseClient
      .from("articles")
      .select("id, title, summary, category, author, published_at, image_url")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (error) throw error;

    if (!articles || articles.length === 0) return;

    articles.forEach(article => {
      const card = document.createElement("article");
      card.className = "story-card";

      const category = document.createElement("span");
      category.textContent = article.category || "Ghana";

      const heading = document.createElement("h3");
      heading.textContent = article.title;

      const summary = document.createElement("p");
      summary.textContent = article.summary || "";

      const link = document.createElement("a");
      link.textContent = "READ STORY ↗";
      link.href = "article.html?id=" + encodeURIComponent(article.id);

      card.append(category, heading, summary, link);
      storyGrid.prepend(card);
    });

  } catch (error) {
    console.error("Editorial articles could not load:", error);
  }
}

loadEditorialArticles();
