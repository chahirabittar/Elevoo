const posts = [
  {
    title: "The latest artificial intelligence technologies",
    category: "tech",
    description:
      "An article about the latest innovations artificial intelligence.",
    date: "2025-08-01",
    image:
      "https://www.solulab.com/wp-content/uploads/2024/01/Top-Artificial-Intelligence-Trends.jpg",
  },
  {
    title: "My trip to Paris",
    category: "travel",
    description: "A wonderful travel experience in Paris.",
    date: "2025-07-15",
    image:
      "https://images.squarespace-cdn.com/content/v1/5a87961cbe42d637c54cab93/8c3c02de-a54a-4977-a67e-271e6ace8216/paris.jpg",
  },
  {
    title: "Best Lebanese food",
    category: "food",
    description: "List of the most famous Lebanese dishes.",
    date: "2025-07-10",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqFRvlBjgtO84HjisOm4tCxIu0AcO0FkqzxA&s",
  },
  {
    title: "Learn JavaScript programming",
    category: "tech",
    description: "Beginner's Guide to Learning JavaScript.",
    date: "2025-06-20",
    image:
      "https://www.w3docs.com/uploads/media/default/0001/05/4482fe09d95a0be765154b9cefff5e07f7fc32ff.png",
  },
  {
    title: "Visit the pyramids",
    category: "travel",
    description: "An exceptional trip to the pyramids in Egypt.",
    date: "2025-06-10",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlW_bccda7ZWGKx9iHt2PCTxHzcIQHBviFjA&s",
  },
  {
    title: "Quick healthy recipes",
    category: "food",
    description: "Quick ways to prepare healthy meals.",
    date: "2025-05-30",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnX_SRCbGc1si_dRmUH8HhC_IBL4QW_GAD0Q&s",
  },
];

const blogContainer = document.getElementById("blogContainer");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentPage = 1;
const postsPerPage = 3;

function renderPosts() {
  const category = categoryFilter.value;
  const search = searchInput.value.toLowerCase();

  let filteredPosts = posts.filter((post) => {
    return (
      (category === "all" || post.category === category) &&
      post.title.toLowerCase().includes(search)
    );
  });

  const start = (currentPage - 1) * postsPerPage;
  const end = start + postsPerPage;
  const paginatedPosts = filteredPosts.slice(start, end);

  blogContainer.innerHTML = paginatedPosts
    .map(
      (post) => `
      <div class="card">
        <img src="${post.image}" alt="${post.title}">
        <div class="card-content">
          <h3>${post.title}</h3>
          <p>${post.description}</p>
          <div class="date">${post.date}</div>
        </div>
      </div>
    `
    )
    .join("");

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = end >= filteredPosts.length;
}

categoryFilter.addEventListener("change", () => {
  currentPage = 1;
  renderPosts();
});

searchInput.addEventListener("input", () => {
  currentPage = 1;
  renderPosts();
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderPosts();
  }
});

nextBtn.addEventListener("click", () => {
  currentPage++;
  renderPosts();
});

renderPosts();
