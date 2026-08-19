const PASS_THRESHOLD = 75;

let grades = [];

const form = document.getElementById("grade-form");
const subjectInput = document.getElementById("subject");
const gradeInput = document.getElementById("grade");
const tableBody = document.getElementById("grade-body");
const table = document.getElementById("grade-table");
const emptyState = document.getElementById("empty-state");
const averageEl = document.getElementById("average");
const overallStatusEl = document.getElementById("overall-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const subject = subjectInput.value.trim();
  const grade = Number(gradeInput.value);

  if (!subject || Number.isNaN(grade) || grade < 0 || grade > 100) {
    return;
  }

  grades.push({ id: Date.now(), subject, grade });
  subjectInput.value = "";
  gradeInput.value = "";
  subjectInput.focus();

  render();
});

function removeGrade(id) {
  grades = grades.filter((g) => g.id !== id);
  render();
}

function render() {
  tableBody.innerHTML = "";

  if (grades.length === 0) {
    table.style.display = "none";
    emptyState.style.display = "block";
    averageEl.textContent = "—";
    overallStatusEl.textContent = "—";
    return;
  }

  table.style.display = "table";
  emptyState.style.display = "none";

  grades.forEach((g) => {
    const passed = g.grade >= PASS_THRESHOLD;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${escapeHtml(g.subject)}</td>
      <td>${g.grade}</td>
      <td><span class="${passed ? "status-pass" : "status-fail"}">${passed ? "Pass" : "Fail"}</span></td>
      <td><button class="remove-btn" data-id="${g.id}">Remove</button></td>
    `;
    tableBody.appendChild(row);
  });

  tableBody.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => removeGrade(Number(btn.dataset.id)));
  });

  const average = grades.reduce((sum, g) => sum + g.grade, 0) / grades.length;
  averageEl.textContent = average.toFixed(1);

  const overallPassed = average >= PASS_THRESHOLD;
  overallStatusEl.textContent = overallPassed ? "Passing" : "Not Passing";
  overallStatusEl.style.color = overallPassed ? "#1a7f4e" : "#c8342d";
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

render();
