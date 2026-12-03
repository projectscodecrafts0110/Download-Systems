// Add project objects here. This source file is public on GitHub Pages.
window.PERSONAL_PROJECTS = [
  {
    name: "Health Record Management System",
    description: "For SDO Candon City",
    technologies: ["C#", "WPF", ".NET10", "SQLite"],
    downloadUrl: "https://github.com/projectscodecrafts0110/Download-Systems/releases/download/v1-Health/DepEd-SDO-Health-Setup-1.0.0-win-x64.exe",
    manualUrl: "./manuals/SDO-Candon-Health.pdf",
  },
];

(() => {
  const form = document.querySelector("#personal-access-form");
  const passwordInput = document.querySelector("#personal-password");
  const feedback = document.querySelector("#personal-access-feedback");
  const content = document.querySelector("#personal-content");
  const count = document.querySelector("#personal-project-count");
  const grid = document.querySelector("#personal-project-grid");

  if (!form || !passwordInput || !feedback || !content || !count || !grid) return;

  const projects = Array.isArray(window.PERSONAL_PROJECTS)
    ? window.PERSONAL_PROJECTS
    : [];

  const renderProjects = () => {
    count.textContent = `${projects.length} ${projects.length === 1 ? "PROJECT" : "PROJECTS"}`;
    if (!projects.length) {
      const empty = document.createElement("div");
      empty.className = "personal-empty";
      const title = document.createElement("h3");
      title.textContent = "Your project shelf is ready.";
      const description = document.createElement("p");
      description.append("Add your personal projects to ");
      const code = document.createElement("code");
      code.textContent = "personal-projects.js";
      description.append(code, " to display them here.");
      empty.append(title, description);
      grid.replaceChildren(empty);
      return;
    }

    const cards = projects.map((project) => {
      const card = document.createElement("article");
      card.className = "personal-project-card";

      const title = document.createElement("h3");
      title.textContent = project.name || "Untitled project";
      card.append(title);

      if (project.description) {
        const description = document.createElement("p");
        description.textContent = project.description;
        card.append(description);
      }

      if (Array.isArray(project.technologies) && project.technologies.length) {
        const technologies = document.createElement("p");
        technologies.className = "personal-project-tech";
        technologies.textContent = project.technologies.join(" · ");
        card.append(technologies);
      }

      if (project.url) {
        try {
          const url = new URL(project.url);
          if (url.protocol === "https:") {
            const link = document.createElement("a");
            link.href = url.href;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "View project ↗";
            card.append(link);
          }
        } catch (error) {
          console.error("Skipped a personal project with an invalid URL.", error);
        }
      }

      if (project.downloadUrl) {
        const downloadLink = document.createElement("a");
        const downloadQuery = new URLSearchParams({
          app: project.name || "Personal project",
          file: project.downloadUrl,
        });
        downloadLink.href = `./download.html?${downloadQuery.toString()}`;
        downloadLink.textContent = "Download installer ↓";
        card.append(downloadLink);
      }

      if (project.manualUrl) {
        try {
          const manualUrl = new URL(project.manualUrl, window.location.href);
          const isLocalManual =
            project.manualUrl.startsWith("./manuals/") &&
            !project.manualUrl.split("/").includes("..") &&
            manualUrl.origin === window.location.origin;
          const isPdf = manualUrl.pathname.toLowerCase().endsWith(".pdf");

          if (isPdf && (isLocalManual || manualUrl.protocol === "https:")) {
            const manualLink = document.createElement("a");
            manualLink.href = manualUrl.href;
            manualLink.textContent = "Download user manual ↓";
            if (isLocalManual) {
              manualLink.download = manualUrl.pathname.split("/").pop();
            } else {
              manualLink.target = "_blank";
              manualLink.rel = "noopener noreferrer";
            }
            card.append(manualLink);
          } else {
            console.error("Skipped an unsupported user manual URL.", project.manualUrl);
          }
        } catch (error) {
          console.error("Skipped an invalid user manual URL.", error);
        }
      }

      return card;
    });

    grid.replaceChildren(...cards);
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const expectedHash = window.PERSONAL_PAGE_PASSWORD_HASH;

    if (!expectedHash || expectedHash === "REPLACE_WITH_A_DIFFERENT_SHA256_HASH") {
      feedback.textContent = "Page access has not been configured. Contact the repository maintainer.";
      return;
    }

    try {
      const passwordBytes = new TextEncoder().encode(passwordInput.value);
      const digest = await window.crypto.subtle.digest("SHA-256", passwordBytes);
      const actualHash = Array.from(new Uint8Array(digest))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");

      if (actualHash !== expectedHash.toLowerCase()) {
        feedback.textContent = "That password was not accepted. Please try again.";
        passwordInput.select();
        return;
      }

      renderProjects();
      feedback.textContent = "";
      form.hidden = true;
      content.hidden = false;
    } catch (error) {
      console.error("Could not verify the personal page password.", error);
      feedback.textContent =
        "Password verification is unavailable in this browser. Please open this page over HTTPS and try again.";
    }
  });
})();
