
const papers = [
  {
    subject: "Engineering Mathematics-I",
    semester: "1st Semester",
    year: "2025",
    link: "#"
  },
  {
    subject: "Engineering Physics",
    semester: "1st Semester",
    year: "2024",
    link: "#"
  },
  {
    subject: "Basic Electrical Engineering",
    semester: "1st Semester",
    year: "2025",
    link: "#"
  },
  {
    subject: "Engineering Chemistry",
    semester: "1st Semester",
    year: "2024",
    link: "#"
  }
];

const paperList = document.getElementById("paperList");
const search = document.getElementById("search");

function showPapers(list) {
  paperList.innerHTML = "";

  if (list.length === 0) {
    paperList.innerHTML = "<p>No papers found.</p>";
    return;
  }

  list.forEach(paper => {
    const card = document.createElement("div");
    card.className = "paper-card";

    const title = document.createElement("h3");
    title.textContent = paper.subject;

    const details = document.createElement("p");
    details.textContent = `${paper.semester} • ${paper.year}`;

    const link = document.createElement("a");
    link.href = paper.link;
    link.textContent = "PDF Coming Soon";
    link.className = "btn";

    card.append(title, details, link);
    paperList.appendChild(card);
  });
}

search.addEventListener("input", () => {
  const query = search.value.toLowerCase();

  const filtered = papers.filter(paper =>
    paper.subject.toLowerCase().includes(query) ||
    paper.semester.toLowerCase().includes(query) ||
    paper.year.includes(query)
  );

  showPapers(filtered);
});

showPapers(papers);
               
