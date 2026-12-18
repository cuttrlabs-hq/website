const config = {
  countOffset: 750,
  countEndpoint: null,
  faqEndpoint: null,
  searchEndpoint: null,
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
for (const group of document.querySelectorAll("[data-switch]")) {
  const tabs = [...group.querySelectorAll(":scope > .tabs [data-index]")];
  const panels = [...group.querySelectorAll(":scope > .panel")];
  let current = 0;
  let timer;
  function select(i) {
    current = i;
    tabs.forEach((tab, j) => tab.setAttribute("aria-pressed", String(i === j)));
    panels.forEach((panel, j) => (panel.hidden = i !== j));
  }
  function stop() {
    clearInterval(timer);
    if (pause) pause.textContent = "Play rotation";
  }
  function start() {
    clearInterval(timer);
    timer = setInterval(() => {
      if (!document.hidden && !group.matches(":hover, :focus-within"))
        select((current + 1) % tabs.length);
    }, Number(group.dataset.switch));
    if (pause) pause.textContent = "Pause rotation";
  }
  const pause = group.querySelector("[data-pause]");
  tabs.forEach((tab, i) =>
    tab.addEventListener("click", () => {
      stop();
      select(i);
    }),
  );
  if (pause) {
    pause.addEventListener("click", () =>
      pause.textContent === "Pause rotation" ? stop() : start(),
    );
    if (!reduced) start();
    else stop();
  }
  select(0);
}
const search = document.querySelector("#search");
function filterSearch() {
  const words =
    search
      .querySelector("input")
      .value.toLowerCase()
      .match(/[a-z0-9]+/g) || [];
  const links = [...search.querySelectorAll("a")];
  const common = [
    "i",
    "to",
    "me",
    "take",
    "the",
    "a",
    "an",
    "for",
    "want",
    "where",
    "can",
    "find",
    "is",
    "about",
    "how",
    "do",
  ];
  const terms = words.filter((word) => !common.includes(word));
  links.forEach(
    (link) =>
      (link.hidden =
        terms.length > 0 &&
        !terms.some((word) => link.dataset.terms.includes(word))),
  );
  search.querySelector("[role=status]").textContent = links.every(
    (link) => link.hidden,
  )
    ? "No matching page. Try music, jobs or pricing."
    : "";
}
// A server-side page finder can choose only from public routes already in the directory.
const askFinder = document.createElement("button");
askFinder.textContent = "Ask the page finder";
askFinder.hidden = !config.searchEndpoint;
search.querySelector("label").after(askFinder);
askFinder.onclick = async () => {
  const query = search.querySelector("input").value.trim();
  if (!query) return;
  askFinder.disabled = true;
  try {
    const response = await fetch(config.searchEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    if (!response.ok) throw Error();
    const { path } = await response.json();
    const link = [...search.querySelectorAll("a")].find(
      (item) => item.getAttribute("href") === path,
    );
    if (!link) throw Error();
    if (search.open && query === search.querySelector("input").value.trim())
      location.assign(link.href);
  } catch {
    search.querySelector("[role=status]").textContent =
      "The page finder is unavailable. Choose a result below.";
  } finally {
    askFinder.disabled = false;
  }
};
function openSearch(value = "") {
  search.showModal();
  const field = search.querySelector("input");
  field.value = value;
  filterSearch();
  field.focus();
}
document
  .querySelectorAll("[data-search]")
  .forEach(
    (button) => (button.onclick = () => openSearch(button.dataset.search)),
  );
search.querySelector("input").oninput = filterSearch;
search.querySelector("input").onkeydown = (event) => {
  const result = search.querySelector("a:not([hidden])");
  if (event.key === "Enter" && result) result.click();
};
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (!document.querySelector("dialog[open]")) openSearch();
  }
  if (event.key === "Escape")
    document
      .querySelectorAll("nav details[open]")
      .forEach((el) => (el.open = false));
});
document
  .querySelectorAll("[data-letter]")
  .forEach(
    (button) =>
      (button.onclick = () =>
        document.getElementById(button.dataset.letter).showModal()),
  );
document
  .querySelectorAll("dialog .close")
  .forEach(
    (button) => (button.onclick = () => button.closest("dialog").close()),
  );
document.querySelectorAll("nav details").forEach((item) =>
  item.addEventListener("toggle", () => {
    if (item.open)
      document.querySelectorAll("nav details[open]").forEach((other) => {
        if (other !== item) other.open = false;
      });
  }),
);
document.addEventListener("click", (event) => {
  if (!event.target.closest("nav details"))
    document
      .querySelectorAll("nav details[open]")
      .forEach((item) => (item.open = false));
});
document.querySelectorAll("[data-preview]").forEach((link) => {
  const show = () => {
    link.closest(".drop").querySelector("img").src = link.dataset.preview;
  };
  link.onfocus = show;
  link.onpointerenter = show;
});
const clock = document.querySelector(".clock");
function count(value, label) {
  if (!clock) return;
  const digits = String(value);
  if (clock.dataset.value !== digits) {
    clock.replaceChildren(
      ...[...digits].map((digit) => {
        const cell = document.createElement("b");
        cell.textContent = digit;
        return cell;
      }),
    );
    clock.dataset.value = digits;
  }
  clock.setAttribute("aria-label", label + " " + digits);
  clock.nextElementSibling.textContent = label;
}
async function updateCount() {
  try {
    if (!config.countEndpoint) throw Error();
    const response = await fetch(config.countEndpoint, { cache: "no-store" });
    if (!response.ok) throw Error();
    const data = await response.json();
    if (!Number.isSafeInteger(data.count) || data.count < 0) throw Error();
    count(
      data.count + config.countOffset,
      "Waitlist total including the starting offset",
    );
  } catch {
    count(config.countOffset, "Starting offset · live count unavailable");
  }
}
if (clock) {
  updateCount();
  if (config.countEndpoint) setInterval(updateCount, 60000);
}
document.querySelectorAll("[data-ask]").forEach(
  (form) =>
    (form.onsubmit = async (event) => {
      event.preventDefault();
      const out = form.querySelector("output");
      form.querySelector("[data-expand]")?.remove();
      out.classList.remove("folded");
      if (!config.faqEndpoint) {
        out.textContent =
          "Ask away is coming soon. The questions above cover the current programmes and waitlist.";
        return;
      }
      const button = form.querySelector("button");
      button.disabled = true;
      try {
        const r = await fetch(config.faqEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: form.elements.question.value }),
        });
        if (!r.ok) throw Error();
        const { answer } = await r.json();
        if (typeof answer !== "string" || !answer.trim()) throw Error();
        out.textContent = answer;
        out.classList.add("folded");
        if (out.scrollHeight > out.clientHeight) {
          const more = document.createElement("button");
          more.type = "button";
          more.textContent = "Read full answer";
          more.dataset.expand = "";
          more.onclick = () => {
            const folded = out.classList.toggle("folded");
            more.textContent = folded ? "Read full answer" : "Show less";
            more.setAttribute("aria-expanded", String(!folded));
          };
          more.setAttribute("aria-expanded", "false");
          out.after(more);
        }
      } catch {
        out.textContent = "Answers are unavailable. Please try again later.";
      } finally {
        button.disabled = false;
      }
    }),
);
