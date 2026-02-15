const container = document.getElementById("projects-container");
const detailsArea = document.getElementById("project-details");
const detailsContent = document.getElementById("details-content");

async function loadProjects(query = "") {
  try {
    const res = await fetch(`/api/projects?q=${query}`);
    if (!res.ok) throw new Error("Error fetching projects");

    const projects = await res.json();
    console.log("Loaded projects:", projects);
    renderProjectCards(projects);
  } catch (err) {
    console.error(err);
    container.innerHTML = `<p class="error">Failed to load projects.</p>`;
  }
}

function renderProjectCards(projects) {
  container.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("div");
    card.className = "project-card";

    card.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.tagline}</p>

      <div class="tags">
        ${project.stack.map((item) => `<span class="tag">${item}</span>`).join("")}
      </div>

      <button class="details-btn" data-id="${project.id}">
        Details
      </button>
    `;

    container.appendChild(card);
  });

  document.querySelectorAll(".details-btn").forEach((btn) => {
    btn.addEventListener("click", () => loadProjectDetails(btn.dataset.id));
  });
}

async function loadProjectDetails(id) {
  try {
    const res = await fetch(`/api/projects/${id}`);
    if (!res.ok) {
      if (res.status === 404) {
        detailsContent.innerHTML = `<p class="error">Project not found.</p>`;
        return;
      }
      throw new Error("Error fetching project details");
    }

    const project = await res.json();
    renderProjectDetails(project);
  } catch (err) {
    console.error(err);
    detailsContent.innerHTML = `<p class="error">Failed to load project details.</p>`;
  }
}

function renderProjectDetails(project) {
  detailsContent.innerHTML = `
    <h2>${project.title}</h2>
    <h4>${project.tagline}</h4>
    <p>${project.description}</p>

    <div class="tags">
      ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
    </div>

    <div class="project-images">
      <img src="${project.images[0].path}" alt="${project.images[0].alt}">
      <img src="${project.images[1].path}" alt="${project.images[1].alt}">
    </div>
  `;
  detailsArea.style.display = "block";
}

window.onclick = function (event) {
  if (event.target == detailsArea) {
    detailsArea.style.display = "none";
  }
};
const params = new URLSearchParams(window.location.search);
const q = params.get("q");

loadProjects(q || "");
