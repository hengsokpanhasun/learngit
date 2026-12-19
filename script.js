// Tiny simulation of git's three areas.
const state = {
  working: ["index.html", "style.css", "app.js"], // changed files
  staged: [],
  history: [],
};

const $ = (id) => document.getElementById(id);

function render() {
  fill("working", state.working, (f) => stage([f])); // click = add ONE file
  fill("staged", state.staged);
  $("history").innerHTML = state.history
    .map((c) => `<li>#${c.id} "${c.msg}" [${c.files.join(", ")}]</li>`)
    .join("");
}

function fill(id, files, onClick) {
  const ul = $(id);
  ul.innerHTML = "";
  files.forEach((f) => {
    const li = document.createElement("li");
    li.textContent = f;
    if (onClick) li.onclick = () => onClick(f);
    ul.appendChild(li);
  });
}

// git add: move files from working -> staged
function stage(files) {
  files.forEach((f) => {
    state.working = state.working.filter((x) => x !== f);
    if (!state.staged.includes(f)) state.staged.push(f);
  });
  render();
}

// git commit: turn everything staged into ONE snapshot
function commit(msg) {
  if (!state.staged.length) return alert("Nothing staged. Run git add first.");
  if (!msg.trim()) return alert("Write a commit message.");
  state.history.push({ id: state.history.length + 1, msg, files: [...state.staged] });
  state.staged = [];
  render();
}

$("addAll").onclick = () => stage([...state.working]);
$("addOne").onclick = () => alert("Click a file name in the working box.");
$("commit").onclick = () => { commit($("msg").value); $("msg").value = ""; };

render();
