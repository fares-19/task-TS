
interface Project {
  id: number;
  title: string;
  description: string;
  link: string;
  techStack: string[];
}

const projects: Project[] = [
  { id: 1, title: "Portfolio Website", description: "A personal portfolio with responsive design.", link: "#", techStack: ["HTML", "CSS", "JavaScript"] },
  { id: 2, title: "E-commerce App", description: "An online shopping website.", link: "#", techStack: ["TypeScript", "React", "CSS"] },
  { id: 3, title: "Chat Application", description: "Real-time chat using sockets.", link: "#", techStack: ["Node.js", "HTML", "CSS"] }
];

const projectSection = document.getElementById("projects") as HTMLElement;

function renderProjects(list: Project[]): void {
  projectSection.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <a href="${p.link}">View</a>
    `;
    card.addEventListener("mouseenter", () => (card.style.transform = "scale(1.05)"));
    card.addEventListener("mouseleave", () => (card.style.transform = "scale(1)"));
    projectSection.appendChild(card);
  });
}

renderProjects(projects);

const filterContainer = document.createElement("div");
filterContainer.style.textAlign = "center";
filterContainer.style.margin = "20px";

const select = document.createElement("select");
select.innerHTML = `
  <option value="all">All</option>
  <option value="HTML">HTML</option>
  <option value="CSS">CSS</option>
  <option value="JavaScript">JavaScript</option>
  <option value="TypeScript">TypeScript</option>
  <option value="React">React</option>
  <option value="Node.js">Node.js</option>
`;

select.addEventListener("change", () => {
  const selected = select.value;
  if (selected === "all") renderProjects(projects);
  else {
    const filtered = projects.filter((p) => p.techStack.includes(selected));
    renderProjects(filtered);
  }
});

filterContainer.appendChild(select);
projectSection.parentNode?.insertBefore(filterContainer, projectSection);
