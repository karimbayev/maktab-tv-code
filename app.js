// ===========================
// Maktab TV — app.js
// ===========================

// Footer yil avtomatik
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ---------------------------
// Yangiliklar (news.html)
// ---------------------------
const newsForm = document.getElementById("newsForm");
const newsList = document.getElementById("newsList");
let newsData = JSON.parse(localStorage.getItem("newsData") || "[]");

function renderNews() {
  if (!newsList) return;
  newsList.innerHTML = "";
  if (newsData.length === 0) {
    newsList.innerHTML = `
      <div class="news-item">
        <h4>Hozircha yangilik yo‘q</h4>
        <p class="muted">Yangilik qo‘shish uchun formadan foydalaning.</p>
      </div>`;
    return;
  }
  newsData.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "news-item";
    div.innerHTML = `
      <h4>${item.title}</h4>
      <p>${item.text}</p>
      <button class="btn outline" onclick="deleteNews(${i})">O‘chirish</button>
    `;
    newsList.appendChild(div);
  });
}
if (newsForm) {
  newsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("newsTitle").value.trim();
    const text = document.getElementById("newsText").value.trim();
    if (title && text) {
      newsData.push({ title, text });
      localStorage.setItem("newsData", JSON.stringify(newsData));
      renderNews();
      newsForm.reset();
    }
  });
}
function deleteNews(i) {
  newsData.splice(i, 1);
  localStorage.setItem("newsData", JSON.stringify(newsData));
  renderNews();
}
renderNews();

// ---------------------------
// Kutubxona (library.html)
// ---------------------------
const libForm = document.getElementById("libForm");
const libraryList = document.getElementById("libraryList");
let libData = JSON.parse(localStorage.getItem("libData") || "[]");

function renderLibrary() {
  if (!libraryList) return;
  libraryList.innerHTML = "";
  if (libData.length === 0) {
    libraryList.innerHTML = `
      <div class="lib-item">
        <h4>Hozircha kitob yo‘q</h4>
        <p class="muted">Kutubxonaga kitob qo‘shing.</p>
      </div>`;
    return;
  }
  libData.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "lib-item";
    div.innerHTML = `
      <h4>${item.title}</h4>
      <a href="${item.link}" target="_blank">📖 O‘qish</a><br>
      <button class="btn outline" onclick="deleteBook(${i})">O‘chirish</button>
    `;
    libraryList.appendChild(div);
  });
}
if (libForm) {
  libForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("libTitle").value.trim();
    const link = document.getElementById("libLink").value.trim();
    if (title && link) {
      libData.push({ title, link });
      localStorage.setItem("libData", JSON.stringify(libData));
      renderLibrary();
      libForm.reset();
    }
  });
}
function deleteBook(i) {
  libData.splice(i, 1);
  localStorage.setItem("libData", JSON.stringify(libData));
  renderLibrary();
}
renderLibrary();

// ---------------------------
// Videolar (videos.html)
// ---------------------------
const videoForm = document.getElementById("videoForm");
const videoList = document.getElementById("videoList");
let videoData = JSON.parse(localStorage.getItem("videoData") || "[]");

function getYoutubeEmbed(url) {
  try {
    const reg = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/;
    const match = url.match(reg);
    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  } catch {
    return null;
  }
}

function renderVideos() {
  if (!videoList) return;
  videoList.innerHTML = "";
  if (videoData.length === 0) {
    videoList.innerHTML = `
      <div class="media-item">
        <h4>Hozircha video yo‘q</h4>
        <p class="muted">Videolar sahifasiga video qo‘shing.</p>
      </div>`;
    return;
  }
  videoData.forEach((v, i) => {
    const embed = getYoutubeEmbed(v.link);
    const div = document.createElement("div");
    div.className = "media-item";
    div.innerHTML = `
      <h4>${v.title}</h4>
      <p class="muted">${v.desc}</p>
      <iframe src="${embed}" allowfullscreen></iframe>
      <button class="btn outline" onclick="deleteVideo(${i})">O‘chirish</button>
    `;
    videoList.appendChild(div);
  });
}

if (videoForm) {
  videoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("videoTitle").value.trim();
    const desc = document.getElementById("videoDesc").value.trim();
    const link = document.getElementById("videoLink").value.trim();
    const embed = getYoutubeEmbed(link);
    if (title && desc && embed) {
      videoData.push({ title, desc, link });
      localStorage.setItem("videoData", JSON.stringify(videoData));
      renderVideos();
      videoForm.reset();
    } else {
      alert(
        "❌ Iltimos, barcha maydonlarni to‘ldiring va to‘g‘ri YouTube havola kiriting!"
      );
    }
  });
}

function deleteVideo(i) {
  videoData.splice(i, 1);
  localStorage.setItem("videoData", JSON.stringify(videoData));
  renderVideos();
}
renderVideos();

// ---------------------------
// Aloqa formasi (contact.html)
// ---------------------------
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ Xabaringiz muvaffaqiyatli yuborildi! (Demo rejim)");
    contactForm.reset();
  });
}

// ---------------------------
// Preview (index.html)
// ---------------------------
function renderPreview() {
  // News preview
  const newsPrev = document.getElementById("newsPreview");
  if (newsPrev) {
    newsPrev.innerHTML = "";
    if (newsData.length === 0) {
      newsPrev.innerHTML = `<div class="news-item"><h4>Yangilik yo‘q</h4></div>`;
    } else {
      newsData.slice(-2).forEach((n) => {
        const div = document.createElement("div");
        div.className = "news-item";
        div.innerHTML = `<h4>${n.title}</h4><p>${n.text}</p>`;
        newsPrev.appendChild(div);
      });
    }
  }

  // Video preview
  const vidPrev = document.getElementById("videoPreview");
  if (vidPrev) {
    vidPrev.innerHTML = "";
    if (videoData.length === 0) {
      vidPrev.innerHTML = `<div class="media-item"><h4>Video yo‘q</h4></div>`;
    } else {
      videoData.slice(-2).forEach((v) => {
        const embed = getYoutubeEmbed(v);
        const div = document.createElement("div");
        div.className = "media-item";
        div.innerHTML = `<iframe src="${embed}" allowfullscreen></iframe>`;
        vidPrev.appendChild(div);
      });
    }
  }

  // Library preview
  const libPrev = document.getElementById("libPreview");
  if (libPrev) {
    libPrev.innerHTML = "";
    if (libData.length === 0) {
      libPrev.innerHTML = `<div class="lib-item"><h4>Kitob yo‘q</h4></div>`;
    } else {
      libData.slice(-2).forEach((b) => {
        const div = document.createElement("div");
        div.className = "lib-item";
        div.innerHTML = `<h4>${b.title}</h4><a href="${b.link}" target="_blank">📖 O‘qish</a>`;
        libPrev.appendChild(div);
      });
    }
  }
}
renderPreview();

// ---------------------------
// Typing effect (siteDesc - bosh sahifa)
// ---------------------------
const descElement = document.getElementById("siteDesc");
if (descElement) {
  const longTexts = [
    "Maktab TV - Bu maktab hayotini bir joyda jamlaydigan platforma.Bu yerda qisqa videolar, olimpiada va tanlovlardan yangiliklar, hamda online kutubxona mavjud.IT va Media sardorlari bilan hamkorlikda kontentni birgalikda yaratamiz.",
  ];

  let textIndex = 0;
  let charIndex = 0;
  const speed = 70; // yozish tezligi
  const delay = 1500; // matn tugagandan keyin kutish

  function typeEffect() {
    const currentText = texts[textIndex];

    if (charIndex < currentText.length) {
      descElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
      setTimeout(typeEffect, speed);
    } else {
      // Matn tugaganda navbatdagi matnga o‘tadi
      textIndex = (textIndex + 1) % texts.length;
      charIndex = 0;
      setTimeout(typeEffect, delay);
    }
  }

  typeEffect();
}
