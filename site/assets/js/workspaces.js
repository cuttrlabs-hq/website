const buddy = document.getElementById("buddy");
if (buddy) {
  const moods = [
    "Curious · What do you notice?",
    "Delighted · What changed when you tested it?",
    "Thoughtful · How would you explain the result?",
  ];
  let mood = 0;
  buddy.onclick = () => {
    mood = (mood + 1) % moods.length;
    buddy.dataset.mood = String(mood);
    document.getElementById("expression").textContent = moods[mood];
  };
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    buddy.onpointermove = (event) => {
      const box = buddy.getBoundingClientRect();
      buddy.firstElementChild.style.translate =
        ((event.clientX - box.left) / box.width - 0.5) * 20 +
        "px " +
        ((event.clientY - box.top) / box.height - 0.5) * 20 +
        "px";
    };
    buddy.onpointerleave = () => (buddy.firstElementChild.style.translate = "");
  }
}
const calculator = document.querySelector("#calculator");
if (calculator) {
  function estimate() {
    const students = +calculator.elements.students.value;
    const hours = +calculator.elements.hours.value;
    const credits = +calculator.elements.credits.value;
    for (const field of calculator.querySelectorAll("input"))
      field.previousElementSibling.textContent = field.value;
    calculator.querySelector("output").textContent =
      (students * (hours * 2 + credits * 0.1)).toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
      }) + " · illustrative monthly total";
  }
  calculator.oninput = estimate;
  estimate();
}
const project = document.querySelector("#project");
if (project)
  project.onsubmit = (event) => {
    event.preventDefault();
    const topic = project.elements.topic.value.trim();
    if (!topic) return;
    project.querySelector("output").textContent =
      "Sample brief · " +
      topic +
      " — start with your " +
      project.elements.context.value +
      ". Form a testable question, collect two examples, compare the results and add one piece of evidence to your skills report.";
  };
const contact = document.querySelector("#contact");
if (contact)
  contact.onsubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      "CûttrLabs enquiry — " + contact.elements.reason.value,
    );
    location.href =
      "mailto:hello@cuttrlabs.com?subject=" +
      subject +
      "&body=" +
      encodeURIComponent(contact.elements.message.value);
  };
const job = document.querySelector("#job");
if (job)
  job.onsubmit = (event) => {
    event.preventDefault();
    const entry = document.createElement("p");
    entry.className = "row";
    entry.textContent = [
      job.elements.role.value,
      job.elements.salary.value,
      job.elements.equity.value,
      job.elements.kind.value,
    ].join(" · ");
    document.querySelector("#drafts").append(entry);
    job.reset();
  };

const teamFilter = document.querySelector("#role-team");
if (teamFilter)
  teamFilter.onchange = () => {
    for (const role of document.querySelectorAll("#roles details")) {
      role.hidden =
        teamFilter.value !== "All teams" &&
        role.dataset.team !== teamFilter.value;
    }
  };
