// =======================
// EDUCATION LOAD
// =======================
const eduTable = document.getElementById("eduTable");
const loadEduBtn = document.getElementById("loadEduBtn");

if (loadEduBtn) {
  loadEduBtn.addEventListener("click", async () => {
    try {
      const res = await fetch("http://localhost:5000/education");
      const data = await res.json();

      eduTable.innerHTML = "";

      if (!data.length) {
        eduTable.innerHTML =
          `<tr><td colspan="4" class="muted">No education found in DB.</td></tr>`;
        return;
      }

      data.forEach((item) => {
        eduTable.innerHTML += `
          <tr>
            <td>${item.degree || "-"}</td>
            <td>${item.college || "-"}</td>
            <td>${item.year || "-"}</td>
            <td>${item.cgpa || "-"}</td>
          </tr>
        `;
      });
    } catch (err) {
      eduTable.innerHTML =
        `<tr><td colspan="4" class="muted">Error loading education. Backend running?</td></tr>`;
      console.log(err);
    }
  });
}

// =======================
// PROJECTS LOAD
// =======================
const loadProjectsBtn = document.getElementById("loadProjectsBtn");
const projectsContainer = document.getElementById("projectsContainer");

if (loadProjectsBtn) {
  loadProjectsBtn.addEventListener("click", async () => {
    try {
      const res = await fetch("http://localhost:5000/projects");
      const data = await res.json();

      projectsContainer.innerHTML = "";

      if (!data.length) {
        projectsContainer.innerHTML = `
          <div class="card">
            <p class="muted">No projects found in DB.</p>
          </div>
        `;
        return;
      }

      // show only 2 projects
      const onlyTwo = data.slice(0, 2);

      onlyTwo.forEach((project) => {
        projectsContainer.innerHTML += `
          <div class="card project-card">
            <h3>${project.title || "-"}</h3>

            <p class="muted">
              ${project.date || ""}
              ${project.mentor ? "• " + project.mentor : ""}
            </p>

            <p>${project.description || ""}</p>

            <div class="tags">
              ${(project.tech || [])
                .map((t) => `<span class="tag">${t}</span>`)
                .join("")}
            </div>
          </div>
        `;
      });
    } catch (err) {
      projectsContainer.innerHTML = `
        <div class="card">
          <p class="muted">Error loading projects. Backend running?</p>
        </div>
      `;
      console.log(err);
    }
  });
}

// =======================
// SKILLS LOAD
// =======================
const loadSkillsBtn = document.getElementById("loadSkillsBtn");
const skillsContainer = document.getElementById("skillsContainer");

if (loadSkillsBtn) {
  loadSkillsBtn.addEventListener("click", async () => {
    try {
      const res = await fetch("http://localhost:5000/skills");
      const data = await res.json();

      skillsContainer.innerHTML = "";

      if (!data.length) {
        skillsContainer.innerHTML = `
          <div class="skill-box">
            <p class="muted">No skills found in DB.</p>
          </div>
        `;
        return;
      }

      data.forEach((skill) => {
        skillsContainer.innerHTML += `
          <div class="skill-box">
            <h3>${skill.category || "-"}</h3>
            <div class="chips">
              ${(skill.items || [])
                .map((item) => `<span class="chip">${item}</span>`)
                .join("")}
            </div>
          </div>
        `;
      });
    } catch (err) {
      skillsContainer.innerHTML = `
        <div class="skill-box">
          <p class="muted">Error loading skills. Backend running?</p>
        </div>
      `;
      console.log(err);
    }
  });
}
