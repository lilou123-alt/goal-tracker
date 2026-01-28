document.addEventListener("DOMContentLoaded", loadGoals);

const form = document.getElementById("goal-form");
const input = document.getElementById("goal-input");
const list = document.getElementById("goal-list");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

form.addEventListener("submit", addGoal);

function addGoal(e) {
    e.preventDefault();

    const goal = {
        id: Date.now(),
        text: input.value,
        completed: false
    };

    const goals = getGoals();
    goals.push(goal);
    saveGoals(goals);
    displayGoal(goal);
    updateProgress();

    input.value = "";
}

function displayGoal(goal) {
    const li = document.createElement("li");
    if (goal.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = goal.text;
    span.onclick = () => toggleGoal(goal.id);

    const del = document.createElement("button");
    del.textContent = "✖";
    del.className = "delete";
    del.onclick = () => deleteGoal(goal.id);

    li.appendChild(span);
    li.appendChild(del);
    list.appendChild(li);
}

function toggleGoal(id) {
    const goals = getGoals();
    const goal = goals.find(g => g.id === id);
    goal.completed = !goal.completed;
    saveGoals(goals);
    refresh();
}

function deleteGoal(id) {
    let goals = getGoals();
    goals = goals.filter(g => g.id !== id);
    saveGoals(goals);
    refresh();
}

function loadGoals() {
    refresh();
}

function refresh() {
    list.innerHTML = "";
    const goals = getGoals();
    goals.forEach(displayGoal);
    updateProgress();
}

function updateProgress() {
    const goals = getGoals();
    if (goals.length === 0) {
        progressBar.style.width = "0%";
        progressText.textContent = "0% completed";
        return;
    }
    const completed = goals.filter(g => g.completed).length;
    const percent = Math.round((completed / goals.length) * 100);
    progressBar.style.width = percent + "%";
    progressText.textContent = `${percent}% completed`;
}

function getGoals() {
    return JSON.parse(localStorage.getItem("goals")) || [];
}

function saveGoals(goals) {
    localStorage.setItem("goals", JSON.stringify(goals));
}
