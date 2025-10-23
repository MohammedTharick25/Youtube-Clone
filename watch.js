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
  },
  {
    id: 4,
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
  },
  {
    id: 5,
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
  },
  {
    id: 6,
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
  },
  {
    id: 7,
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
  },
  {
    id: 8,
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
  },
  {
    id: 9,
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
  },
  {
    id: 10,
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
  },
  {
    id: 11,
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
  },
  {
    id: 12,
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
  },
  {
    id: 13,
    link: "vLg7sQ_lD6U",
    title: "The Incredible Hulk Transformation Scene",
    channel: "Super Scenes",
    views: "25M views",
    time: "10 months ago",
    thumbnail: "https://picsum.photos/350/185?random=13",
    channelLogo: "assets/images/main logo.ico",
    duration: "4:15",
    tags: ["Hulk", "Marvel", "Movies"],
    youtubeId: "vLg7sQ_lD6U",
    description:
      "Witness the intense and iconic transformation of Bruce Banner into the Incredible Hulk. A classic scene that truly shows his raw power.",
  },
  {
    id: 14,
    link: "0b1jIqN3s90",
    title: "Thor: Ragnarok - Best Moments",
    channel: "Asgardian Fan",
    views: "16M views",
    time: "6 months ago",
    thumbnail: "https://picsum.photos/350/185?random=14",
    channelLogo: "assets/images/main logo.ico",
    duration: "13:00",
    tags: ["Thor", "Marvel", "Movies"],
    youtubeId: "0b1jIqN3s90",
    description:
      "Relive the funniest and most epic moments from Thor: Ragnarok. From the 'Get Help' scene to the final battle, this movie is a fan favorite.",
  },
  {
    id: 15,
    link: "7K8_r7p59gE",
    title: "Avengers Endgame: Final Battle Analysis",
    channel: "MCU Lore",
    views: "40M views",
    time: "1 year ago",
    thumbnail: "https://picsum.photos/350/185?random=15",
    channelLogo: "assets/images/main logo.ico",
    duration: "20:30",
    tags: ["Avengers", "Marvel", "Movies"],
    youtubeId: "7K8_r7p59gE",
    description:
      "A deep dive into the final battle of Avengers: Endgame. Every hero's moment, every strategy, and the ultimate sacrifice analyzed in detail.",
  },
  {
    id: 16,
    link: "G3e-cpL7ofc",
    title: "Introduction to HTML5 and CSS3 for Web Development",
    channel: "Coder's Hub",
    views: "6M views",
    time: "11 months ago",
    thumbnail: "https://picsum.photos/350/185?random=16",
    channelLogo: "assets/images/main logo.ico",
    duration: "1:15:00",
    tags: ["Programming Language", "HTML", "CSS", "Web Development"],
    youtubeId: "G3e-cpL7ofc",
    description:
      "Start your web development journey with this comprehensive introduction to HTML5 and CSS3. Learn the foundational concepts to build your first websites.",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const videoLinkParam = urlParams.get("v"); // Get the video 'link' (YouTube ID) from the URL

  if (!videoLinkParam) {
    document.querySelector(".watch-page-content").innerHTML =
      "<h1>Video Not Found</h1><p>Please go back to the <a href='index.html'>homepage</a>.</p>";
    return;
  }

  const video = allVideos.find((vid) => vid.link === videoLinkParam);

  if (video) {
    document.getElementById(
      "video-embed"
    ).src = `https://www.youtube.com/embed/${video.link}?autoplay=1`;
    document.getElementById("video-title").textContent = video.title;
    document.getElementById("channel-logo").src = video.channelLogo;
    document.getElementById("channel-name").textContent = video.channel;
    document.getElementById(
      "video-views-time"
    ).textContent = `${video.views} • ${video.time}`;
    document.getElementById("video-description-text").textContent =
      video.description || "No description available.";

    displayRelatedVideos(video);
  } else {
    document.querySelector(".watch-page-content").innerHTML =
      "<h1>Video Not Found</h1><p>The requested video could not be found. Please go back to the <a href='index.html'>homepage</a>.</p>";
  }
});
function displayRelatedVideos(currentVideo) {
  const relatedVideosContainer = document.getElementById(
    "related-videos-container"
  );
  relatedVideosContainer.innerHTML = "";

  const potentialRelated = allVideos.filter(
    (vid) => vid.link !== currentVideo.link
  );

  let relatedByTags = [];
  if (currentVideo.tags && currentVideo.tags.length > 0) {
    relatedByTags = potentialRelated.filter(
      (vid) =>
        vid.tags && vid.tags.some((tag) => currentVideo.tags.includes(tag))
    );
  }

  let finalRelated = [...relatedByTags];
  potentialRelated.forEach((vid) => {
    if (!finalRelated.some((fVid) => fVid.link === vid.link)) {
      finalRelated.push(vid);
    }
  });

  finalRelated.sort(() => 0.5 - Math.random());
  const videosToDisplay = finalRelated.slice(0, 10);

  if (videosToDisplay.length === 0 && allVideos.length > 1) {
    const shuffledAllOthers = allVideos
      .filter((vid) => vid.link !== currentVideo.link)
      .sort(() => 0.5 - Math.random());
    videosToDisplay.push(...shuffledAllOthers.slice(0, 5));
  }

  if (videosToDisplay.length === 0) {
    relatedVideosContainer.innerHTML = "<p>No related videos found.</p>";
    return;
  }

  videosToDisplay.forEach((video) => {
    const relatedVideoHTML = `
      <a href="watch.html?v=${video.link}" class="related-video-item">
        <div class="related-thumbnail-wrapper">
          <img src="${video.thumbnail}" alt="${video.title}" class="related-thumbnail">
          <span class="related-timer">${video.duration}</span>
        </div>
        <div class="related-info">
          <p class="related-title">${video.title}</p>
          <p class="related-channel">${video.channel}</p>
          <p class="related-views-time">${video.views} • ${video.time}</p>
        </div>
      </a>
    `;
    relatedVideosContainer.innerHTML += relatedVideoHTML;
  });
}
