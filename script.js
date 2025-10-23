let open_btn = document.getElementById("open-btn");
let sidebar = document.querySelector(".side-bar1");
let close_btn = sidebar.querySelector(".sb-ham button");

open_btn.addEventListener("click", () => {
  setTimeout(() => {
    sidebar.classList.add("show");
  }, 10);
});

close_btn.addEventListener("click", () => {
  sidebar.classList.remove("show");
});

const tagsContainer = document.querySelector(".tags");
const scrollLeftBtn = document.querySelector(".scroll-left-btn");
const scrollRightBtn = document.querySelector(".scroll-right-btn");

let activeTagButton = null;

function updateScrollButtons() {
  if (tagsContainer.scrollWidth <= tagsContainer.clientWidth) {
    scrollLeftBtn.classList.add("hidden");
    scrollRightBtn.classList.add("hidden");
    return;
  }

  if (tagsContainer.scrollLeft === 0) {
    scrollLeftBtn.classList.add("hidden");
  } else {
    scrollLeftBtn.classList.remove("hidden");
  }

  if (
    tagsContainer.scrollLeft + tagsContainer.clientWidth >=
    tagsContainer.scrollWidth - 1
  ) {
    scrollRightBtn.classList.add("hidden");
  } else {
    scrollRightBtn.classList.remove("hidden");
  }
}

// Event listeners for scroll buttons
scrollLeftBtn.addEventListener("click", () => {
  tagsContainer.scrollBy({
    left: -200,
    behavior: "smooth",
  });
});

scrollRightBtn.addEventListener("click", () => {
  tagsContainer.scrollBy({
    left: 200,
    behavior: "smooth",
  });
});

// Event listener for tags container scroll
tagsContainer.addEventListener("scroll", updateScrollButtons);

window.addEventListener("load", () => {
  updateScrollButtons();

  window.addEventListener("resize", updateScrollButtons);
});

// Mock video data -
const allVideos = [
  {
    id: 1,
    link: "k2A0ZlbSqwg",
    title: "Calculator | Tutorial | HTML, CSS and JavaScript - Basics",
    channel: "Md Tharick",
    views: "100M views",
    time: "1 hour ago",
    thumbnail: "assets/images/video-thumbnails/calculator.webp",
    channelLogo: "assets/images/main logo.ico",
    duration: "12:43",
    tags: ["Programming Language", "HTML", "CSS", "JavaScript", "Basics"],
    youtubeId: "k2A0ZlbSqwg",
    description:
      "Learn how to build a simple calculator using HTML, CSS, and vanilla JavaScript. This tutorial covers the basics of DOM manipulation, event handling, and simple arithmetic operations. Perfect for beginners!",
    type: "video",
  },
  {
    id: 2,
    link: "lkIFF4maKMU",
    title: "Advanced JavaScript Concepts Explained",
    channel: "Code Master",
    views: "5M views",
    time: "3 months ago",
    thumbnail: "assets/images/video-thumbnails/advanced-js-concept.png",
    channelLogo: "assets/images/main logo.ico",
    duration: "25:10",
    tags: ["Programming Language", "JavaScript", "Advanced"],
    youtubeId: "lkIFF4maKMU",
    description:
      "Dive deep into advanced JavaScript topics like closures, prototypes, event loop, and asynchronous JavaScript. This video is for developers looking to deepen their understanding of JavaScript internals.",
    type: "video",
  },
  {
    id: 3,
    link: "41ZBkZUVApc",
    title: "CSS Flexbox and Grid Tutorial for Beginners",
    channel: "Web Dev Simplified",
    views: "12M views",
    time: "8 months ago",
    thumbnail: "assets/images/video-thumbnails/flexbox-vs-grid.jpeg",
    channelLogo: "assets/images/main logo.ico",
    duration: "30:00",
    tags: ["Programming Language", "CSS", "Flexbox", "Grid", "Beginner"],
    youtubeId: "41ZBkZUVApc",
    description:
      "Master CSS Flexbox and Grid layouts with this comprehensive tutorial for beginners. Learn how to create responsive and complex web designs with ease.",
    type: "video",
  },
  // --- SHORTS DATA ---
  {
    id: 4,
    link: "OOv1dPILxdI",
    title: "Amazing Cat Compilation Short!",
    channel: "Funny Furballs",
    views: "1.5M views",
    time: "2 days ago",
    thumbnail: "https://picsum.photos/220/350?random=17",
    channelLogo: "assets/images/main logo.ico",
    duration: "0:58",
    tags: ["Shorts", "Animals", "Funny"],
    youtubeId: "OOv1dPILxdI",
    description: "A quick dose of cuteness and laughs with these amazing cats.",
    type: "short",
  },
  {
    id: 5,
    link: "xM1poC27Zgk",
    title: "Mind-Blowing Magic Trick",
    channel: "Illusion Master",
    views: "800K views",
    time: "1 week ago",
    thumbnail: "https://picsum.photos/220/350?random=18",
    channelLogo: "assets/images/main logo.ico",
    duration: "0:45",
    tags: ["Shorts", "Magic", "Entertainment"],
    youtubeId: "xM1poC27Zgk",
    description:
      "Watch this incredible street magic trick that will leave you speechless!",
    type: "short",
  },
  {
    id: 6,
    link: "0xv2HwzXIyA",
    title: "Quick Python Tip: List Comprehensions",
    channel: "Code Snippets",
    views: "250K views",
    time: "3 days ago",
    thumbnail: "https://picsum.photos/220/350?random=19",
    channelLogo: "assets/images/main logo.ico",
    duration: "0:59",
    tags: ["Shorts", "Programming Language", "Python"],
    youtubeId: "0xv2HwzXIyA",
    description: "Learn about Python list comprehensions in under a minute!",
    type: "short",
  },
  {
    id: 7,
    link: "lfq85oFyvnw",
    title: "Delicious 1-Minute Mug Cake Recipe",
    channel: "Dessert Hacks",
    views: "1.1M views",
    time: "5 days ago",
    thumbnail: "https://picsum.photos/220/350?random=20",
    channelLogo: "assets/images/main logo.ico",
    duration: "1:00",
    tags: ["Shorts", "Cooking", "Recipe"],
    youtubeId: "lfq85oFyvnw",
    description:
      "Satisfy your sweet cravings with this super easy mug cake recipe!",
    type: "short",
  },

  {
    id: 8,
    link: "6i1vg0mcmBg",
    title: "Hospital Fun: Doctors Dance & Prank!",
    channel: "Heartbeat Hospital",
    views: "750K views",
    time: "4 days ago",
    thumbnail: "https://picsum.photos/250/350?random=21",
    channelLogo: "assets/images/main logo.ico",
    duration: "1:00",
    tags: ["Shorts", "Hospital", "Dance", "Fun", "Medical"],
    youtubeId: "6i1vg0mcmBg",
    description:
      "Watch our amazing medical staff bring joy and laughter to the hospital with their fun dances and hilarious pranks!",
    type: "short",
  },

  {
    id: 9,
    link: "6i1vg0mcmBg",
    title: "Hospital Fun: Doctors Dance & Prank!",
    channel: "Heartbeat Hospital",
    views: "750K views",
    time: "4 days ago",
    thumbnail: "https://picsum.photos/250/350?random=22",
    channelLogo: "assets/images/main logo.ico",
    duration: "1:00",
    tags: ["Shorts", "Hospital", "Dance", "Fun", "Medical"],
    youtubeId: "6i1vg0mcmBg",
    description:
      "Watch our amazing medical staff bring joy and laughter to the hospital with their fun dances and hilarious pranks!",
    type: "short",
  },
  {
    id: 10,
    link: "TNhaISOUy6Q",
    title: "React Hooks Explained in 10 Minutes",
    channel: "Fireship",
    views: "20M views",
    time: "1 year ago",
    thumbnail: "assets/images/video-thumbnails/ReactHooks.webp",
    channelLogo: "assets/images/main logo.ico",
    duration: "10:00",
    tags: ["Programming Language", "React", "JavaScript"],
    youtubeId: "TNhaISOUy6Q",
    description:
      "Get a super-fast overview of React Hooks. Understand useState, useEffect, useContext, and custom hooks in just 10 minutes. Perfect for a quick refresher or introduction!",
    type: "video",
  },
  {
    id: 11,
    link: "rZscdOTs3s0",
    title: "Python for Data Science Full Course",
    channel: "freeCodeCamp.org",
    views: "50M views",
    time: "2 years ago",
    thumbnail: "assets/images/video-thumbnails/py-for-ds.jpeg",
    channelLogo: "assets/images/main logo.ico",
    duration: "3:45:20",
    tags: ["Programming Language", "Python", "Data Science"],
    youtubeId: "rZscdOTs3s0",
    description:
      "A complete course on Python for Data Science. Cover topics from basic Python syntax to advanced data analysis and visualization libraries like Pandas and Matplotlib.",
    type: "video",
  },
  {
    id: 12,
    link: "tPYj3fFJGjk",
    title: "Machine Learning with TensorFlow Tutorial",
    channel: "Google Developers",
    views: "8M views",
    time: "6 months ago",
    thumbnail: "assets/images/video-thumbnails/tensorflow.jpeg",
    channelLogo: "assets/images/main logo.ico",
    duration: "45:00",
    tags: ["Programming Language", "Machine Learning", "TensorFlow"],
    youtubeId: "tPYj3fFJGjk",
    description:
      "An introduction to Machine Learning using TensorFlow. Learn how to build and train your first neural networks for image classification and more.",
    type: "video",
  },
  {
    id: 13,
    link: "TtQs8mg_stQ",
    title: "Top 10 Cricket Moments of All Time",
    channel: "Cricket Hub",
    views: "15M views",
    time: "4 months ago",
    thumbnail: "assets/images/video-thumbnails/cricket-moments.jpeg",
    channelLogo: "assets/images/main logo.ico",
    duration: "18:30",
    tags: ["Cricket", "Sports"],
    youtubeId: "TtQs8mg_stQ",
    description:
      "Relive the most incredible and unforgettable moments in cricket history. From legendary catches to thrilling finishes, this compilation has it all!",
    type: "video",
  },
  {
    id: 14,
    link: "QZrwsADos0Q",
    title: "Iron Man vs Thanos: Epic Fight Scene Breakdown",
    channel: "Marvel Fanatics",
    views: "30M views",
    time: "7 months ago",
    thumbnail: "assets/images/video-thumbnails/ironman-thanos.jpeg",
    channelLogo: "assets/images/main logo.ico",
    duration: "15:00",
    tags: ["Iron Man", "Marvel", "Movies"],
    youtubeId: "QZrwsADos0Q",
    description:
      "A detailed breakdown and analysis of the epic final battle between Iron Man and Thanos in Avengers: Endgame. Explore the strategies, powers, and emotional impact of this legendary confrontation.",
    type: "video",
  },
  {
    id: 15,
    link: "5tRNJ12nSIY",
    title: "Exploring the Beautiful Paradise Islands",
    channel: "Travel Vlog",
    views: "7M views",
    time: "2 months ago",
    thumbnail: "assets/images/video-thumbnails/paradise-island.jpg",
    channelLogo: "assets/images/main logo.ico",
    duration: "22:00",
    tags: ["Paradise", "Travel", "Vlog"],
    youtubeId: "5tRNJ12nSIY",
    description:
      "Join us on an unforgettable journey to the most beautiful paradise islands around the world. Crystal clear waters, white sandy beaches, and breathtaking sunsets await!",
    type: "video",
  },
  {
    id: 16,
    link: "fdnsHHxXVIc",
    title: "Lucifer Season 6 Ending Explained",
    channel: "Series Review",
    views: "10M views",
    time: "5 months ago",
    thumbnail: "assets/images/video-thumbnails/lucifer.jpeg",
    channelLogo: "assets/images/main logo.ico",
    duration: "11:40",
    tags: ["Lucifer", "Series", "Review"],
    youtubeId: "fdnsHHxXVIc",
    description:
      "A comprehensive explanation and discussion of the ending of Lucifer Season 6. What did it all mean? Unravel the mysteries and emotional conclusions.",
    type: "video",
  },
  {
    id: 17,
    link: "vmi6cJ7TrPI",
    title: "James Bond's Most Iconic Gadgets",
    channel: "Movie Buff",
    views: "9M views",
    time: "1 year ago",
    thumbnail: "assets/images/video-thumbnails/james-bond.jpeg",
    channelLogo: "assets/images/main logo.ico",
    duration: "8:50",
    tags: ["James Bond", "Movies", "Gadgets"],
    youtubeId: "vmi6cJ7TrPI",
    description:
      "Explore the coolest, most innovative, and memorable gadgets from the James Bond franchise. From exploding pens to invisible cars, 007 always has the best tech.",
    type: "video",
  },
  {
    id: 18,
    link: "6CqkHc8BhpA",
    title: "Spider-Man: No Way Home Bloopers",
    channel: "Film Edits",
    views: "18M views",
    time: "9 months ago",
    thumbnail: "assets/images/video-thumbnails/spider-man.jpeg",
    channelLogo: "assets/images/main logo.ico",
    duration: "7:00",
    tags: ["Spider Man", "Marvel", "Movies", "Bloopers"],
    youtubeId: "6CqkHc8BhpA",
    description:
      "Laugh along with the cast of Spider-Man: No Way Home in this hilarious blooper and gag reel. See all the behind-the-scenes mistakes and fun moments.",
    type: "video",
  },
  {
    id: 19,
    link: "vLg7sQ_lD6U",
    title: "The Incredible Hulk Transformation Scene",
    channel: "Super Scenes",
    views: "25M views",
    time: "10 months ago",
    thumbnail: "https://picsum.photos/350/200?random=13",
    channelLogo: "assets/images/main logo.ico",
    duration: "4:15",
    tags: ["Hulk", "Marvel", "Movies"],
    youtubeId: "vLg7sQ_lD6U",
    description:
      "Witness the intense and iconic transformation of Bruce Banner into the Incredible Hulk. A classic scene that truly shows his raw power.",
    type: "video",
  },
  {
    id: 20,
    link: "0b1jIqN3s90",
    title: "Thor: Ragnarok - Best Moments",
    channel: "Asgardian Fan",
    views: "16M views",
    time: "6 months ago",
    thumbnail: "https://picsum.photos/350/200?random=14",
    channelLogo: "assets/images/main logo.ico",
    duration: "13:00",
    tags: ["Thor", "Marvel", "Movies"],
    youtubeId: "0b1jIqN3s90",
    description:
      "Relive the funniest and most epic moments from Thor: Ragnarok. From the 'Get Help' scene to the final battle, this movie is a fan favorite.",
    type: "video",
  },
  {
    id: 21,
    link: "7K8_r7p59gE",
    title: "Avengers Endgame: Final Battle Analysis",
    channel: "MCU Lore",
    views: "40M views",
    time: "1 year ago",
    thumbnail: "https://picsum.photos/350/200?random=15",
    channelLogo: "assets/images/main logo.ico",
    duration: "20:30",
    tags: ["Avengers", "Marvel", "Movies"],
    youtubeId: "7K8_r7p59gE",
    description:
      "A deep dive into the final battle of Avengers: Endgame. Every hero's moment, every strategy, and the ultimate sacrifice analyzed in detail.",
    type: "video",
  },
  {
    id: 22,
    link: "G3e-cpL7ofc",
    title: "Introduction to HTML5 and CSS3 for Web Development",
    channel: "Coder's Hub",
    views: "6M views",
    time: "11 months ago",
    thumbnail: "https://picsum.photos/350/200?random=16",
    channelLogo: "assets/images/main logo.ico",
    duration: "1:15:00",
    tags: ["Programming Language", "HTML", "CSS", "Web Development"],
    youtubeId: "G3e-cpL7ofc",
    description:
      "Start your web development journey with this comprehensive introduction to HTML5 and CSS3. Learn the foundational concepts to build your first websites.",
    type: "video",
  },
];

// Separate main videos and shorts based on the 'type' property
const mainVideos = allVideos.filter((video) => video.type !== "short");
const shortsVideos = allVideos.filter((video) => video.type === "short");

const searchBar = document.querySelector(".search-bar");
const magnifyIconBtn = document.querySelector(".magnify-icon");

// --- UPDATED REFERENCES ---
const mainVideosTopRowContainer = document.querySelector(
  ".main-videos-top-row"
);
const mainVideosBottomRowsContainer = document.querySelector(
  ".main-videos-bottom-rows"
);
const shortsSection = document.querySelector(".shorts-section"); // Reference to the entire shorts section
const shortsGridContainer = document.querySelector(".shorts-grid");

// Helper function to create a video card (reusable for both main videos and shorts)
function createVideoCardElement(video, isShort = false) {
  const videoContainer = document.createElement("div");
  videoContainer.classList.add(isShort ? "shorts-card" : "vid-container");

  const thumbnailWrapperClass = isShort
    ? "shorts-thumbnail-wrapper"
    : "video-thumbnail-wrapper";
  const thumbnailImageClass = isShort
    ? "shorts-thumbnail-image"
    : "thumbnail-image";

  const videoPreviewClass = isShort ? "shorts-video-preview" : "video-preview";
  const titleClass = isShort ? "shorts-title" : "video-description";
  const viewsClass = isShort ? "shorts-views" : "views";
  const infoContainerClass = isShort ? "shorts-info" : "vid-logo-desc";

  videoContainer.innerHTML = `
        <a href="watch.html?v=${video.link}" class="video-card-link">
            <div class="video">
                <div class="${thumbnailWrapperClass}" data-youtube-id="${
    video.youtubeId
  }">
                    <img class="${thumbnailImageClass}" src="${
    video.thumbnail
  }" alt="${video.title}" />
                    <iframe class="${videoPreviewClass}" src="" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    <span class="timer">${video.duration}</span>
                </div>
                <div class="${infoContainerClass}">
                    ${
                      isShort
                        ? `
                        <p class="${titleClass}">${video.title}</p>
                        <p class="${viewsClass}">${video.views}</p>
                    `
                        : `
                        <div class="flex">
                            <a href="#">
                                <img src="${video.channelLogo}" alt="${video.channel} logo" width="35px" height="35px" />
                            </a>
                            <div class="vid-desc">
                                <p class="${titleClass}">${video.title}</p>
                            </div>
                        </div>
                        <div class="chanel-view">
                            <a href="#"><p class="chanel-name">${video.channel}</p></a>
                            <p class="${viewsClass}">${video.views} • ${video.time}</p>
                        </div>
                    `
                    }
                </div>
            </div>
        </a>
    `;

  const thumbnailWrapper = videoContainer.querySelector(
    `.${thumbnailWrapperClass}`
  );
  const thumbnailImage = thumbnailWrapper.querySelector(
    `.${thumbnailImageClass}`
  );
  const videoPreview = thumbnailWrapper.querySelector(`.${videoPreviewClass}`);
  const timerSpan = thumbnailWrapper.querySelector(".timer");
  const youtubeId = thumbnailWrapper.dataset.youtubeId;

  let hoverTimeout;

  thumbnailWrapper.addEventListener("mouseenter", () => {
    clearTimeout(hoverTimeout);

    hoverTimeout = setTimeout(() => {
      thumbnailImage.style.display = "none";
      videoPreview.style.display = "block";
      timerSpan.style.display = "none";

      const embedUrl = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${youtubeId}&rel=0`; // controls=0 for a cleaner preview
      videoPreview.src = embedUrl;
    }, 700);
  });

  thumbnailWrapper.addEventListener("mouseleave", () => {
    clearTimeout(hoverTimeout);

    videoPreview.src = "";
    videoPreview.style.display = "none";
    thumbnailImage.style.display = "block";
    timerSpan.style.display = "block";
  });

  return videoContainer;
}

// --- NEW FUNCTION TO RENDER ALL CONTENT ---
function renderContent(mainVideosToDisplay, shortsVideosToDisplay) {
  // Clear all containers first
  mainVideosTopRowContainer.innerHTML = "";
  mainVideosBottomRowsContainer.innerHTML = "";
  shortsGridContainer.innerHTML = "";

  // Handle Shorts Display
  if (shortsVideosToDisplay.length > 0) {
    shortsSection.style.display = "block"; // Show the shorts section
    shortsVideosToDisplay.forEach((short) => {
      shortsGridContainer.appendChild(createVideoCardElement(short, true));
    });
  } else {
    shortsSection.style.display = "none"; // Hide the shorts section if no shorts
  }

  // Handle Main Videos Display
  const topVideos = mainVideosToDisplay.slice(0, 3);
  const restOfVideos = mainVideosToDisplay.slice(3);

  topVideos.forEach((video) => {
    mainVideosTopRowContainer.appendChild(createVideoCardElement(video, false));
  });

  restOfVideos.forEach((video) => {
    mainVideosBottomRowsContainer.appendChild(
      createVideoCardElement(video, false)
    );
  });
}

// Function to handle search
function handleSearch() {
  const searchTerm = searchBar.value.toLowerCase().trim();
  const currentActiveTag = activeTagButton
    ? activeTagButton.textContent.trim().toLowerCase()
    : "all";

  let filteredMainVids = [];
  let filteredShortVids = [];

  if (currentActiveTag === "shorts") {
    // Only search within shorts
    filteredShortVids = shortsVideos.filter(
      (short) =>
        short.title.toLowerCase().includes(searchTerm) ||
        short.channel.toLowerCase().includes(searchTerm) ||
        short.tags.some((tag) => tag.toLowerCase().includes(searchTerm))
    );
  } else if (currentActiveTag === "all") {
    // Search within both main videos and shorts
    filteredMainVids = mainVideos.filter(
      (video) =>
        video.title.toLowerCase().includes(searchTerm) ||
        video.channel.toLowerCase().includes(searchTerm) ||
        video.tags.some((tag) => tag.toLowerCase().includes(searchTerm))
    );
    filteredShortVids = shortsVideos.filter(
      (short) =>
        short.title.toLowerCase().includes(searchTerm) ||
        short.channel.toLowerCase().includes(searchTerm) ||
        short.tags.some((tag) => tag.toLowerCase().includes(searchTerm))
    );
  } else {
    // Search within main videos filtered by the active tag
    const videosByTag = mainVideos.filter(
      (video) =>
        video.tags && video.tags.includes(activeTagButton.textContent.trim())
    );
    filteredMainVids = videosByTag.filter(
      (video) =>
        video.title.toLowerCase().includes(searchTerm) ||
        video.channel.toLowerCase().includes(searchTerm) ||
        video.tags.some((tag) => tag.toLowerCase().includes(searchTerm))
    );
  }

  renderContent(filteredMainVids, filteredShortVids);
}

// Event listeners for search
magnifyIconBtn.addEventListener("click", handleSearch);

searchBar.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    handleSearch();
  } else if (searchBar.value === "") {
    // If search bar is empty, revert to showing videos based on active tag
    const currentActiveTag = activeTagButton
      ? activeTagButton.textContent.trim().toLowerCase()
      : "all";
    if (currentActiveTag === "all") {
      renderContent(mainVideos, shortsVideos);
    } else if (currentActiveTag === "shorts") {
      renderContent([], shortsVideos); // Only shorts, no main videos
    } else {
      const filteredByTag = mainVideos.filter(
        (video) =>
          video.tags && video.tags.includes(activeTagButton.textContent.trim())
      );
      renderContent(filteredByTag, []); // Only main videos by tag, no shorts
    }
  }
});

tagsContainer.addEventListener("click", (event) => {
  const clickedButton = event.target.closest("button");

  if (clickedButton && clickedButton.parentElement === tagsContainer) {
    const tag = clickedButton.textContent.trim();

    if (activeTagButton) {
      activeTagButton.classList.remove("active-tag");
    }

    activeTagButton = clickedButton;
    activeTagButton.classList.add("active-tag");

    searchBar.value = ""; // Clear search bar on tag click

    let filteredMainVids = [];
    let filteredShortVids = [];

    if (tag.toLowerCase() === "all") {
      filteredMainVids = mainVideos;
      filteredShortVids = shortsVideos;
    } else if (tag.toLowerCase() === "shorts") {
      filteredShortVids = shortsVideos;
    } else {
      // For other tags, display main videos filtered by tag
      filteredMainVids = mainVideos.filter(
        (video) => video.tags && video.tags.includes(tag)
      );
    }

    renderContent(filteredMainVids, filteredShortVids);
  }
});

// Initial display of videos when the page loads
document.addEventListener("DOMContentLoaded", () => {
  renderContent(mainVideos, shortsVideos); // Call the new render function
  updateScrollButtons();

  const welcomeTagButton = tagsContainer.querySelector("button:first-child");
  if (welcomeTagButton) {
    welcomeTagButton.classList.add("active-tag");
    activeTagButton = welcomeTagButton;
  }
});
