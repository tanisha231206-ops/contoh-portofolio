const projects = [
  {
    title: "Web Pengolahan Citra Digital",
    category: "Web & Citra",
    bannerClass: "banner-web",
    icon: "🎨",
    description:
      "Aplikasi web untuk memproses citra seperti konversi grayscale, thresholding, serta deteksi tepi Sobel dan Prewitt langsung di browser.",
    stack: "HTML5 Canvas • CSS • JavaScript"
  },
  {
    title: "Aplikasi Galeri Foto Sederhana",
    category: "Mobile UI",
    bannerClass: "banner-mobile",
    icon: "📷",
    description:
      "Antarmuka galeri foto dengan kartu koleksi, judul, dan deskripsi karya yang dirancang agar nyaman dilihat di berbagai ukuran layar.",
    stack: "Flutter • Dart • Responsive UI"
  },
  {
    title: "Katalog Produk Alat Tulis",
    category: "Mobile UI",
    bannerClass: "banner-mobile",
    icon: "✏️",
    description:
      "Susunan katalog produk berbasis grid yang menampilkan berbagai item alat tulis lengkap dengan kategori dan ringkasan informasi.",
    stack: "GridView • Card Layout • UI Styling"
  },
  {
    title: "Poster & Publikasi Kegiatan",
    category: "Desain",
    bannerClass: "banner-design",
    icon: "✨",
    description:
      "Rancangan poster dan materi publikasi visual dengan kombinasi warna kontras serta tipografi yang jelas untuk kebutuhan acara.",
    stack: "Visual Hierarchy • Typography • Layout"
  }
];

const gridEl = document.getElementById("projects-grid");
const countEl = document.getElementById("project-count");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(selectedCategory) {
  const filtered =
    selectedCategory === "Semua"
      ? projects
      : projects.filter((item) => item.category === selectedCategory);

  gridEl.innerHTML = filtered
    .map(
      (item) => `
      <article class="project-card">
        <div class="project-banner ${item.bannerClass}">
          <span style="font-size: 1.6rem;">${item.icon}</span>
          <span class="project-cat-badge">${item.category}</span>
        </div>
        <div class="project-body">
          <div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
          <div class="project-stack">${item.stack}</div>
        </div>
      </article>
    `
    )
    .join("");

  countEl.textContent = `Menampilkan ${filtered.length} proyek (${selectedCategory})`;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.category);
  });
});

function selectCategoryAndScroll(category) {
  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });
  renderProjects(category);
  document.getElementById("proyek").scrollIntoView({ behavior: "smooth" });
}

function copyContact(elementId, buttonEl) {
  const textToCopy = document.getElementById(elementId).textContent.trim();
  navigator.clipboard.writeText(textToCopy).then(() => {
    const oldText = buttonEl.textContent;
    buttonEl.textContent = "Tersalin!";
    setTimeout(() => {
      buttonEl.textContent = oldText;
    }, 1500);
  });
}

// Render awal saat halaman dibuka
renderProjects("Semua");