let subjects = [];

window.addEventListener("load", () => {
  const saved = loadSchedule();
  if (saved) displaySchedule(saved);
});

document.getElementById("addSubjectBtn").addEventListener("click", () => {
  const name = document.getElementById("subject").value.trim();
  const priority = parseInt(document.getElementById("priority").value);
  if (!name || isNaN(priority) || priority < 1 || priority > 5) {
    alert("Please enter a valid subject and priority (1–5).");
    return;
  }
  subjects.push({ name, priority });
  alert(`Added: ${name} (Priority ${priority})`);
  document.getElementById("subject").value = "";
  document.getElementById("priority").value = "";
});

document.getElementById("generateBtn").addEventListener("click", () => {
  if (subjects.length === 0) {
    alert("Please add at least one subject first.");
    return;
  }
  const hours = parseFloat(document.getElementById("hoursPerDay").value);
  const schedule = generateSchedule(subjects, hours);
  displaySchedule(schedule);
});

document.getElementById("saveBtn").addEventListener("click", () => {
  const hours = parseFloat(document.getElementById("hoursPerDay").value);
  const schedule = generateSchedule(subjects, hours);
  saveSchedule(schedule);
  alert("Schedule saved successfully!");
});

document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});
