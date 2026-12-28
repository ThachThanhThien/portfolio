/* =========================================================
   PROJECT DATA: edit this section to update your projects.
   Leave `url` empty to show "Coming soon" instead of a link.
   ========================================================= */

const projectGroups = [
  {
    title: "Web",
    action: "Visit",
    projects: [
      {
        name: "Learning Portal",
        description: "36 courses with quizzes and learning paths. No account needed.",
        url: "https://learn-with-will.github.io/",
      },
      {
        name: "Toolbox",
        description: "34 everyday utilities, from QR codes to JSON formatting.",
        url: "https://toolbox.thientt.com/",
      },
      {
        name: "Recipe",
        description: "Step-by-step recipes in English and Vietnamese.",
        url: "https://recipe-sepia-three.vercel.app/",
      },
      {
        name: "Hán Việt Go",
        description: "Chinese vocabulary for Vietnamese speakers, taught as a 10-stop game.",
        url: "https://main.han-viet-go.pages.dev/",
      },
    ],
  },
  {
    title: "Mobile apps",
    action: "Get the app",
    projects: [
      {
        name: "Goal Tracker",
        description: "Break big goals into milestones and check in every day.",
        url: "", // TODO: store link
      },
      {
        name: "Photo Idea",
        description: "Challenges, poses and composition ideas for your next shoot.",
        url: "", // TODO: store link
      },
      {
        name: "Closet",
        description: "Catalog your clothes, mix outfits and plan what to wear.",
        url: "", // TODO: store link
      },
    ],
  },
  {
    title: "Browser extensions",
    action: "Download",
    projects: [
      {
        name: "Flash Card",
        description: "Save English or Chinese words from any page and review them.",
        url: "https://drive.google.com/uc?export=download&id=1WBzNAnV0doXFDB0eOc1mWysl4Jjbz1Bi",
      },
      {
        name: "Dark Mode",
        description: "Turn any website dark in one click, with settings per site.",
        url: "https://drive.google.com/uc?export=download&id=1WZZzuwPSXSegcYx8Q2c55l7UUa4CKw0k",
      },
      {
        name: "Task",
        description: "A light to-do list in your toolbar and every new tab.",
        url: "https://drive.google.com/uc?export=download&id=1Px_PJFL1cvvbbxi8vyJdIZyeE6zO3-Q3",
      },
    ],
  },
];

/* =========================================================
   RENDERING: no need to edit below this line
   ========================================================= */

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

function renderProject({ name, description, url }, action) {
  const link = url
    ? el("a", { className: "project-link", href: url, target: "_blank", rel: "noopener", textContent: action })
    : el("span", { className: "project-soon", textContent: "Coming soon" });
  if (url) link.setAttribute("aria-label", `${action}: ${name}`);

  return el(
    "li",
    { className: "project" },
    el("div", {}, el("h4", { textContent: name }), el("p", { textContent: description })),
    link
  );
}

document.getElementById("projectGroups").append(
  ...projectGroups.map(({ title, action, projects }) =>
    el(
      "div",
      {},
      el("h3", { textContent: title }),
      el("ul", { className: "projects" }, ...projects.map((p) => renderProject(p, action)))
    )
  )
);

document.getElementById("year").textContent = new Date().getFullYear();
