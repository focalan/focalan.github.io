const projects = document.getElementById("projects");
document.getElementById("year").textContent = new Date().getFullYear();

function createProjectCard(repo, index) {
  const card = document.createElement("article");
  card.className = "project-card reveal";

  const top = document.createElement("div");
  top.className = "card-top";
  const number = document.createElement("span");
  number.className = "project-number";
  number.textContent = String(index + 1).padStart(2, "0");
  const status = document.createElement("span");
  status.className = "status";
  const indicator = document.createElement("i");
  status.append(indicator, document.createTextNode(repo.has_pages ? " Canlı uygulama" : " GitHub projesi"));
  top.append(number, status);

  const content = document.createElement("div");
  content.className = "card-content";
  const category = document.createElement("p");
  category.className = "category";
  category.textContent = repo.language || "Uygulama";
  
  const title = document.createElement("h2");
  title.textContent = repo.name === "ara-karne-pages"
   ? "Ara Karne Ayırıcı"

  title.textContent = repo.name === "sinav analiz paneli"
  ? "Sınav Analiz Paneli"

  title.textContent = repo.name === "sertifika web"
  ? "Sertifika-Belge Alan Yazdırma"
    
  : repo.name.replace(/[-_]+/g, " ");
  
  const description = document.createElement("p");
  description.className = "description";
  description.textContent = repo.description || "GitHub'da yayınlanan bir proje.";
  content.append(category, title, description);

  const actions = document.createElement("div");
  actions.className = "card-actions";
  if (repo.has_pages || repo.homepage) {
    const demo = document.createElement("a");
    demo.className = "primary-action";
    demo.href = repo.homepage || `https://${repo.owner.login}.github.io/${repo.name}/`;
    demo.target = "_blank";
    demo.rel = "noreferrer";
    demo.append(document.createTextNode("Uygulamayı aç "));
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    demo.append(arrow);
    actions.append(demo);
  } else {
    const source = document.createElement("a");
    source.className = "primary-action";
    source.href = repo.html_url;
    source.target = "_blank";
    source.rel = "noreferrer";
    source.append(document.createTextNode("Projeyi görüntüle "));
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    source.append(arrow);
    actions.append(source);
  }

  const repository = document.createElement("a");
  repository.className = "secondary-action";
  repository.href = repo.html_url;
  repository.target = "_blank";
  repository.rel = "noreferrer";
  repository.textContent = "Kaynak kodu";
  actions.append(repository);

  card.append(top, content, actions);
  return card;
}

async function loadProjects() {
  try {
    const response = await fetch("https://api.github.com/users/focalan/repos?type=owner&sort=updated&per_page=100");
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);

    const repositories = await response.json();
    const visibleRepositories = repositories
      .filter((repo) => repo.name !== "focalan.github.io" && !repo.fork && !repo.archived)
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));

    projects.replaceChildren();
    if (visibleRepositories.length === 0) {
      projects.textContent = "Henüz gösterilecek uygulama yok.";
      return;
    }

    visibleRepositories.forEach((repo, index) => {
      projects.append(createProjectCard(repo, index));
    });
  } catch (error) {
    console.error("Uygulamalar GitHub'dan yüklenemedi:", error);
    const message = document.createElement("p");
    message.className = "projects-message";
    message.textContent = "Uygulamalar yüklenemedi. Projeleri GitHub profilinizde görüntüleyebilirsiniz.";
    const profile = document.createElement("a");
    profile.href = "https://github.com/focalan?tab=repositories";
    profile.textContent = "GitHub profilini aç";
    profile.target = "_blank";
    profile.rel = "noreferrer";
    projects.replaceChildren(message, profile);
  }
}

loadProjects();
