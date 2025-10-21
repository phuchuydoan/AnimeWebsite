// API Configuration
const JIKAN_API_BASE = "https://api.jikan.moe/v4";
const YOUTUBE_API_KEY = "YOUR_YOUTUBE_API_KEY"; // You'll need to get this from Google Cloud Console
const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";

// Cache for API responses
let animeCache = {};
let trailerCache = {};

// Mobile Navigation Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((n) =>
  n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  })
);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Navbar background change on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(255, 255, 255, 0.98)";
    navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.95)";
    navbar.style.boxShadow = "none";
  }
});

// API Functions with better error handling
async function fetchTopAnime(limit = 8) {
  try {
    console.log("Fetching top anime...");
    const response = await fetch(`${JIKAN_API_BASE}/top/anime?limit=${limit}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log("Top anime data received:", data.data?.length || 0, "items");
    return data.data || [];
  } catch (error) {
    console.error("Error fetching top anime:", error);
    return getFallbackAnimeData();
  }
}

async function fetchAnimeByGenre(genre, limit = 6) {
  try {
    const genreId = getGenreId(genre);
    const response = await fetch(
      `${JIKAN_API_BASE}/anime?genres=${genreId}&limit=${limit}&order_by=popularity`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error(`Error fetching ${genre} anime:`, error);
    return getFallbackAnimeData();
  }
}

async function searchAnime(query) {
  try {
    const response = await fetch(
      `${JIKAN_API_BASE}/anime?q=${encodeURIComponent(query)}&limit=10`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error searching anime:", error);
    return [];
  }
}

async function fetchAnimeTrailer(animeTitle) {
  try {
    // Map anime titles to working trailer URLs
    const trailerMap = {
      "Demon Slayer": "https://www.youtube.com/embed/VQGCKyvzIM4",
      "My Hero Academia": "https://www.youtube.com/embed/EPVkcwyLQQ8",
      "Jujutsu Kaisen": "https://www.youtube.com/embed/pkKu9hLT-t8",
      "One Piece": "https://www.youtube.com/embed/LHTYpWI3S6Q",
      "Attack on Titan": "https://www.youtube.com/embed/MGRm4IzK1SQ",
      Naruto: "https://www.youtube.com/embed/j2hiC9BmJlQ",
      "Dragon Ball Z": "https://www.youtube.com/embed/1WbqeqJ0MxY",
      "Death Note": "https://www.youtube.com/embed/NlJZ-YgAt-c",
      "Demon Slayer: Kimetsu no Yaiba":
        "https://www.youtube.com/embed/VQGCKyvzIM4",
      "Boku no Hero Academia": "https://www.youtube.com/embed/EPVkcwyLQQ8",
    };

    // Check if we have a specific trailer for this anime
    const trailerUrl = trailerMap[animeTitle];
    if (trailerUrl) {
      return trailerUrl;
    }

    // If no specific trailer, return a default working trailer
    return "https://www.youtube.com/embed/VQGCKyvzIM4"; // Demon Slayer trailer as default
  } catch (error) {
    console.error("Error fetching trailer:", error);
    return "https://www.youtube.com/embed/VQGCKyvzIM4"; // Fallback to working trailer
  }
}

// Helper Functions
function getGenreId(genre) {
  const genreMap = {
    Action: 1,
    Adventure: 2,
    Comedy: 4,
    Drama: 8,
    Fantasy: 10,
    Horror: 14,
    Romance: 22,
    "Sci-Fi": 24,
    "Slice of Life": 36,
    Supernatural: 37,
  };
  return genreMap[genre] || 1;
}

function getFallbackAnimeData() {
  return [
    {
      mal_id: 1,
      title: "Demon Slayer",
      title_english: "Demon Slayer: Kimetsu no Yaiba",
      images: {
        jpg: {
          image_url:
            "https://via.placeholder.com/250x350/4ecdc4/ffffff?text=Demon+Slayer",
        },
      },
      genres: [{ name: "Action" }, { name: "Fantasy" }],
      score: 9.2,
      synopsis: "A young boy becomes a demon slayer to save his sister.",
    },
    {
      mal_id: 2,
      title: "My Hero Academia",
      title_english: "My Hero Academia",
      images: {
        jpg: {
          image_url:
            "https://via.placeholder.com/250x350/45b7d1/ffffff?text=My+Hero+Academia",
        },
      },
      genres: [{ name: "Action" }, { name: "Superhero" }],
      score: 8.8,
      synopsis: "A world where people have superpowers called Quirks.",
    },
    {
      mal_id: 3,
      title: "Jujutsu Kaisen",
      title_english: "Jujutsu Kaisen",
      images: {
        jpg: {
          image_url:
            "https://via.placeholder.com/250x350/96ceb4/ffffff?text=Jujutsu+Kaisen",
        },
      },
      genres: [{ name: "Action" }, { name: "Supernatural" }],
      score: 9.0,
      synopsis: "A boy fights curses in a world of sorcery.",
    },
    {
      mal_id: 4,
      title: "One Piece",
      title_english: "One Piece",
      images: {
        jpg: {
          image_url:
            "https://via.placeholder.com/250x350/ffeaa7/ffffff?text=One+Piece",
        },
      },
      genres: [{ name: "Adventure" }, { name: "Comedy" }],
      score: 9.5,
      synopsis: "Pirates search for the ultimate treasure.",
    },
    {
      mal_id: 5,
      title: "Attack on Titan",
      title_english: "Attack on Titan",
      images: {
        jpg: {
          image_url:
            "https://via.placeholder.com/250x350/ff6b6b/ffffff?text=Attack+on+Titan",
        },
      },
      genres: [{ name: "Action" }, { name: "Drama" }],
      score: 9.3,
      synopsis: "Humanity fights giant titans for survival.",
    },
    {
      mal_id: 6,
      title: "Naruto",
      title_english: "Naruto",
      images: {
        jpg: {
          image_url:
            "https://via.placeholder.com/250x350/667eea/ffffff?text=Naruto",
        },
      },
      genres: [{ name: "Action" }, { name: "Adventure" }],
      score: 8.9,
      synopsis: "A young ninja seeks to become the strongest.",
    },
    {
      mal_id: 7,
      title: "Dragon Ball Z",
      title_english: "Dragon Ball Z",
      images: {
        jpg: {
          image_url:
            "https://via.placeholder.com/250x350/ffd93d/ffffff?text=Dragon+Ball+Z",
        },
      },
      genres: [{ name: "Action" }, { name: "Adventure" }],
      score: 8.7,
      synopsis: "Super-powered warriors protect Earth.",
    },
    {
      mal_id: 8,
      title: "Death Note",
      title_english: "Death Note",
      images: {
        jpg: {
          image_url:
            "https://via.placeholder.com/250x350/2c3e50/ffffff?text=Death+Note",
        },
      },
      genres: [{ name: "Drama" }, { name: "Supernatural" }],
      score: 9.1,
      synopsis: "A student finds a notebook that can kill people.",
    },
  ];
}

// DOM Functions
function createAnimeCard(anime) {
  const card = document.createElement("div");
  card.className = "anime-card";
  card.innerHTML = `
    <div class="anime-image">
      <img src="${
        anime.images?.jpg?.image_url ||
        "https://via.placeholder.com/250x350/667eea/ffffff?text=Anime"
      }" 
           alt="${anime.title}" 
           onerror="this.src='https://via.placeholder.com/250x350/667eea/ffffff?text=Anime'">
      <div class="overlay">
        <button class="play-btn" data-anime-id="${
          anime.mal_id
        }" data-anime-title="${anime.title}">
          <i class="fas fa-play"></i>
        </button>
      </div>
    </div>
    <div class="anime-info">
      <h3>${anime.title_english || anime.title}</h3>
      <p>${
        anime.genres
          ?.slice(0, 2)
          .map((g) => g.name)
          .join(", ") || "Anime"
      }</p>
      <div class="rating">
        <i class="fas fa-star"></i>
        <span>${anime.score?.toFixed(1) || "N/A"}</span>
      </div>
    </div>
  `;
  return card;
}

function createGenreCard(genre, animeList) {
  const card = document.createElement("div");
  card.className = "genre-card";
  card.innerHTML = `
    <i class="fas ${getGenreIcon(genre)}"></i>
    <h3>${genre}</h3>
    <p>${getGenreDescription(genre)}</p>
    <div class="genre-anime-preview">
      ${animeList
        .slice(0, 3)
        .map(
          (anime) =>
            `<img src="${
              anime.images?.jpg?.image_url ||
              "https://via.placeholder.com/60x80/667eea/ffffff"
            }" 
               alt="${anime.title}" 
               title="${anime.title}">`
        )
        .join("")}
    </div>
  `;
  return card;
}

function getGenreIcon(genre) {
  const icons = {
    Action: "fa-fist-raised",
    Romance: "fa-heart",
    Horror: "fa-ghost",
    Comedy: "fa-laugh",
    Fantasy: "fa-magic",
    "Sci-Fi": "fa-rocket",
    Adventure: "fa-compass",
    Drama: "fa-theater-masks",
    Supernatural: "fa-star",
    "Slice of Life": "fa-home",
  };
  return icons[genre] || "fa-play";
}

function getGenreDescription(genre) {
  const descriptions = {
    Action: "Epic battles and thrilling adventures",
    Romance: "Beautiful love stories",
    Horror: "Spine-chilling tales",
    Comedy: "Hilarious moments",
    Fantasy: "Magical worlds",
    "Sci-Fi": "Future technology",
    Adventure: "Exciting journeys",
    Drama: "Emotional storytelling",
    Supernatural: "Mystical powers",
    "Slice of Life": "Everyday moments",
  };
  return descriptions[genre] || "Amazing stories";
}

// Initialize Website with immediate fallback
async function initializeWebsite() {
  try {
    console.log("Initializing website...");

    // Show loading state
    showLoadingMessage("Loading anime data...");

    // Try to fetch real data, but use fallback immediately if it fails
    let topAnime = [];
    let genreResults = [];

    try {
      // Fetch top anime for trending section
      topAnime = await fetchTopAnime(8);
      console.log("Top anime loaded:", topAnime.length);

      // Fetch anime by genres
      const genres = [
        "Action",
        "Romance",
        "Horror",
        "Comedy",
        "Fantasy",
        "Sci-Fi",
      ];
      const genrePromises = genres.map((genre) => fetchAnimeByGenre(genre, 3));
      genreResults = await Promise.all(genrePromises);
      console.log("Genre anime loaded:", genreResults.length);
    } catch (error) {
      console.log("Using fallback data due to API error:", error);
      topAnime = getFallbackAnimeData();
      genreResults = [
        getFallbackAnimeData().slice(0, 3),
        getFallbackAnimeData().slice(0, 3),
        getFallbackAnimeData().slice(0, 3),
        getFallbackAnimeData().slice(0, 3),
        getFallbackAnimeData().slice(0, 3),
        getFallbackAnimeData().slice(0, 3),
      ];
    }

    // Populate sections
    populateTrendingSection(topAnime);

    const genres = [
      "Action",
      "Romance",
      "Horror",
      "Comedy",
      "Fantasy",
      "Sci-Fi",
    ];
    populateGenreSection(genres, genreResults);

    // Update featured anime in hero section
    if (topAnime.length > 0) {
      updateFeaturedAnime(topAnime[0]);
    }

    // Hide loading and show content
    hideLoadingMessage();

    console.log("Website initialization complete!");
  } catch (error) {
    console.error("Error initializing website:", error);
    hideLoadingMessage();

    // Show error message to user
    showErrorMessage(
      "There was an issue loading the anime data. Please refresh the page."
    );
  }
}

function populateTrendingSection(animeList) {
  const animeGrid = document.querySelector(".anime-grid");
  if (!animeGrid) return;

  animeGrid.innerHTML = "";
  animeList.forEach((anime) => {
    const card = createAnimeCard(anime);
    animeGrid.appendChild(card);
  });

  // Re-attach event listeners
  attachAnimeCardListeners();
}

function populateGenreSection(genres, animeLists) {
  const genreGrid = document.querySelector(".genre-grid");
  if (!genreGrid) return;

  genreGrid.innerHTML = "";
  genres.forEach((genre, index) => {
    const card = createGenreCard(genre, animeLists[index] || []);
    genreGrid.appendChild(card);
  });

  // Re-attach event listeners
  attachGenreCardListeners();
}

function updateFeaturedAnime(anime) {
  const featuredImage = document.querySelector(".floating-card img");
  const featuredTitle = document.querySelector(".card-overlay h3");
  const featuredSubtitle = document.querySelector(".card-overlay p");

  if (featuredImage) {
    featuredImage.src = anime.images?.jpg?.image_url || featuredImage.src;
    featuredImage.alt = anime.title;
  }

  if (featuredTitle) {
    featuredTitle.textContent = `Featured: ${
      anime.title_english || anime.title
    }`;
  }

  if (featuredSubtitle) {
    featuredSubtitle.textContent = `Score: ${anime.score?.toFixed(1) || "N/A"}`;
  }
}

function attachAnimeCardListeners() {
  // Play button functionality
  document.querySelectorAll(".play-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      const animeId = btn.dataset.animeId;
      const animeTitle = btn.dataset.animeTitle;

      // Show loading for trailer
      showLoadingMessage("Loading trailer...");

      try {
        const trailerUrl = await fetchAnimeTrailer(animeTitle);
        if (trailerUrl) {
          showTrailerModal(animeTitle, trailerUrl);
        } else {
          alert(
            `🎬 ${animeTitle} - No trailer available. This would open the video player in a real application.`
          );
        }
      } catch (error) {
        alert(
          `🎬 ${animeTitle} - This would open the video player in a real application.`
        );
      } finally {
        hideLoadingMessage();
      }
    });
  });

  // Add hover effects for anime cards
  document.querySelectorAll(".anime-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0) scale(1)";
    });
  });
}

function attachGenreCardListeners() {
  document.querySelectorAll(".genre-card").forEach((card) => {
    card.addEventListener("click", () => {
      const genre = card.querySelector("h3").textContent;
      alert(
        `📚 Browsing ${genre} anime! This would filter the anime list in a real application.`
      );
    });
  });
}

function showTrailerModal(animeTitle, trailerUrl) {
  // Remove existing modal
  const existingModal = document.querySelector(".trailer-modal");
  if (existingModal) {
    existingModal.remove();
  }

  // Create modal
  const modal = document.createElement("div");
  modal.className = "trailer-modal";
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h3>🎬 ${animeTitle} - Official Trailer</h3>
        <button class="close-modal">&times;</button>
      </div>
      <div class="modal-body">
        <div class="video-container">
          <iframe src="${trailerUrl}?autoplay=1&rel=0" 
                  frameborder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                  width="100%" 
                  height="400">
          </iframe>
        </div>
        <div class="trailer-info">
          <p>🎥 Official trailer for ${animeTitle}</p>
          <p>📺 Click the play button to start watching!</p>
        </div>
      </div>
    </div>
  `;

  // Add modal styles
  const modalStyles = document.createElement("style");
  modalStyles.textContent = `
    .trailer-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10000;
      animation: fadeIn 0.3s ease;
    }
    
    .modal-content {
      background: white;
      border-radius: 15px;
      max-width: 900px;
      width: 95%;
      max-height: 90%;
      overflow: hidden;
      animation: slideIn 0.3s ease;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }
    
    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 25px;
      border-bottom: 1px solid #eee;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    
    .modal-header h3 {
      margin: 0;
      color: white;
      font-size: 1.3rem;
      font-weight: 600;
    }
    
    .close-modal {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: white;
      padding: 8px;
      width: 35px;
      height: 35px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      transition: all 0.3s ease;
    }
    
    .close-modal:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: scale(1.1);
    }
    
    .modal-body {
      padding: 0;
    }
    
    .video-container {
      position: relative;
      width: 100%;
      background: #000;
    }
    
    .video-container iframe {
      display: block;
      width: 100%;
      height: 500px;
      border: none;
    }
    
    .trailer-info {
      padding: 20px 25px;
      background: #f8f9fa;
      text-align: center;
    }
    
    .trailer-info p {
      margin: 5px 0;
      color: #666;
      font-size: 0.9rem;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    @keyframes slideIn {
      from { transform: translateY(-50px) scale(0.9); opacity: 0; }
      to { transform: translateY(0) scale(1); opacity: 1; }
    }
    
    @media (max-width: 768px) {
      .modal-content {
        width: 98%;
        max-height: 95%;
      }
      
      .video-container iframe {
        height: 300px;
      }
      
      .modal-header h3 {
        font-size: 1.1rem;
      }
    }
  `;

  document.head.appendChild(modalStyles);
  document.body.appendChild(modal);

  // Close modal functionality
  const closeBtn = modal.querySelector(".close-modal");
  closeBtn.addEventListener("click", () => {
    modal.remove();
  });

  // Close on outside click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });

  // Close on escape key
  document.addEventListener("keydown", function closeOnEscape(e) {
    if (e.key === "Escape") {
      modal.remove();
      document.removeEventListener("keydown", closeOnEscape);
    }
  });
}

function showLoadingMessage(message) {
  let loadingDiv = document.querySelector(".api-loading");
  if (!loadingDiv) {
    loadingDiv = document.createElement("div");
    loadingDiv.className = "api-loading";
    loadingDiv.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 20px 30px;
      border-radius: 10px;
      z-index: 10001;
      font-size: 1.1rem;
      display: flex;
      align-items: center;
      gap: 10px;
    `;
    document.body.appendChild(loadingDiv);
  }
  loadingDiv.innerHTML = `
    <i class="fas fa-spinner fa-spin"></i>
    <span>${message}</span>
  `;
  loadingDiv.style.display = "flex";
}

function hideLoadingMessage() {
  const loadingDiv = document.querySelector(".api-loading");
  if (loadingDiv) {
    loadingDiv.style.display = "none";
  }
}

function showErrorMessage(message) {
  const errorDiv = document.createElement("div");
  errorDiv.className = "error-message";
  errorDiv.style.cssText = `
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: #ff6b6b;
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    z-index: 10002;
    font-size: 1rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  `;
  errorDiv.textContent = message;
  document.body.appendChild(errorDiv);

  // Remove after 5 seconds
  setTimeout(() => {
    if (errorDiv.parentNode) {
      errorDiv.remove();
    }
  }, 5000);
}

// Search functionality
function setupSearch() {
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Search anime...";
  searchInput.className = "search-input";
  searchInput.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    padding: 10px 15px;
    border: 2px solid #667eea;
    border-radius: 25px;
    background: white;
    z-index: 1000;
    width: 200px;
    font-size: 14px;
  `;

  document.body.appendChild(searchInput);

  let searchTimeout;
  searchInput.addEventListener("input", (e) => {
    clearTimeout(searchTimeout);
    const query = e.target.value.trim();

    if (query.length > 2) {
      searchTimeout = setTimeout(async () => {
        showLoadingMessage("Searching...");
        try {
          const results = await searchAnime(query);
          showSearchResults(results);
        } catch (error) {
          console.error("Search error:", error);
          showSearchResults([]);
        } finally {
          hideLoadingMessage();
        }
      }, 500);
    }
  });
}

function showSearchResults(results) {
  // Remove existing results
  const existingResults = document.querySelector(".search-results");
  if (existingResults) {
    existingResults.remove();
  }

  if (results.length === 0) {
    return;
  }

  const resultsDiv = document.createElement("div");
  resultsDiv.className = "search-results";
  resultsDiv.style.cssText = `
    position: fixed;
    top: 130px;
    right: 20px;
    background: white;
    border: 2px solid #667eea;
    border-radius: 10px;
    max-height: 400px;
    overflow-y: auto;
    z-index: 1000;
    width: 300px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  `;

  results.forEach((anime) => {
    const resultItem = document.createElement("div");
    resultItem.style.cssText = `
      padding: 15px;
      border-bottom: 1px solid #eee;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 10px;
    `;
    resultItem.innerHTML = `
      <img src="${
        anime.images?.jpg?.image_url ||
        "https://via.placeholder.com/40x60/667eea/ffffff"
      }" 
           style="width: 40px; height: 60px; object-fit: cover; border-radius: 5px;">
      <div>
        <div style="font-weight: 600; font-size: 14px;">${
          anime.title_english || anime.title
        }</div>
        <div style="font-size: 12px; color: #666;">Score: ${
          anime.score?.toFixed(1) || "N/A"
        }</div>
      </div>
    `;

    resultItem.addEventListener("click", () => {
      resultsDiv.remove();
      // Scroll to trending section and highlight the anime
      document
        .querySelector("#trending")
        .scrollIntoView({ behavior: "smooth" });
    });

    resultsDiv.appendChild(resultItem);
  });

  document.body.appendChild(resultsDiv);

  // Remove results when clicking outside
  setTimeout(() => {
    document.addEventListener("click", function removeResults(e) {
      if (
        !resultsDiv.contains(e.target) &&
        !e.target.classList.contains("search-input")
      ) {
        resultsDiv.remove();
        document.removeEventListener("click", removeResults);
      }
    });
  }, 100);
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("loaded");
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM loaded, initializing...");

  const animateElements = document.querySelectorAll(
    ".anime-card, .genre-card, .stat"
  );
  animateElements.forEach((el) => {
    el.classList.add("loading");
    observer.observe(el);
  });

  // Initialize the website with API data
  initializeWebsite();

  // Setup search functionality
  setupSearch();
});

// CTA button functionality
document.querySelector(".cta-button")?.addEventListener("click", () => {
  alert(
    "🚀 Welcome to AnimeVerse! This would take you to the anime library in a real application."
  );
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Initialize typing effect when page loads
window.addEventListener("load", () => {
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const originalText = heroTitle.textContent;
    typeWriter(heroTitle, originalText, 80);
  }
});

// Add parallax effect to hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector(".hero");
  const rate = scrolled * -0.5;

  if (hero) {
    hero.style.transform = `translateY(${rate}px)`;
  }
});

// Add counter animation for stats
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);

  function updateCounter() {
    start += increment;
    if (start < target) {
      element.textContent = Math.floor(start) + "+";
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target + "+";
    }
  }

  updateCounter();
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const stats = entry.target.querySelectorAll(".stat h3");
        stats.forEach((stat) => {
          const target = parseInt(stat.textContent);
          animateCounter(stat, target);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

// Observe stats section
const statsSection = document.querySelector(".stats");
if (statsSection) {
  statsObserver.observe(statsSection);
}

// Add loading animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Add to favorites functionality
function addFavoriteButtons() {
  document.querySelectorAll(".anime-card").forEach((card) => {
    const favoriteBtn = document.createElement("button");
    favoriteBtn.innerHTML = '<i class="fas fa-heart"></i>';
    favoriteBtn.className = "favorite-btn";
    favoriteBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        background: rgba(255, 255, 255, 0.9);
        border: none;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 10;
    `;

    favoriteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const animeTitle = card.querySelector("h3").textContent;
      favoriteBtn.style.background = "#ff6b6b";
      favoriteBtn.style.color = "white";
      alert(`❤️ Added ${animeTitle} to favorites!`);
    });

    card.querySelector(".anime-image").appendChild(favoriteBtn);
  });
}

// Add keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    // Close mobile menu
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  }
});

// Add scroll to top functionality
const scrollToTopBtn = document.createElement("button");
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = "scroll-to-top";
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #667eea;
    color: white;
    border: none;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.3s ease;
    opacity: 0;
    visibility: hidden;
    z-index: 1000;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
`;

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.style.opacity = "1";
    scrollToTopBtn.style.visibility = "visible";
  } else {
    scrollToTopBtn.style.opacity = "0";
    scrollToTopBtn.style.visibility = "hidden";
  }
});

// Scroll to top functionality
scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Add hover effect to scroll to top button
scrollToTopBtn.addEventListener("mouseenter", () => {
  scrollToTopBtn.style.transform = "translateY(-3px)";
  scrollToTopBtn.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.4)";
});

scrollToTopBtn.addEventListener("mouseleave", () => {
  scrollToTopBtn.style.transform = "translateY(0)";
  scrollToTopBtn.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.3)";
});

// Add loading screen
const loadingScreen = document.createElement("div");
loadingScreen.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    transition: opacity 0.5s ease;
`;

loadingScreen.innerHTML = `
    <div style="text-align: center; color: white;">
        <i class="fas fa-play-circle" style="font-size: 4rem; margin-bottom: 1rem; animation: pulse 2s infinite;"></i>
        <h2 style="margin-bottom: 1rem;">AnimeVerse</h2>
        <p>Loading your anime paradise...</p>
    </div>
`;

document.body.appendChild(loadingScreen);

// Remove loading screen after page loads
window.addEventListener("load", () => {
  setTimeout(() => {
    loadingScreen.style.opacity = "0";
    setTimeout(() => {
      loadingScreen.remove();
    }, 500);
  }, 1000);
});

// Add pulse animation for loading icon
const style = document.createElement("style");
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);
