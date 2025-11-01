function displaySchedule(schedule) {
  const container = document.getElementById("scheduleTable");
  container.innerHTML = "";

  for (let day in schedule) {
    const dayDiv = document.createElement("div");
    dayDiv.classList.add("day-block");
    dayDiv.innerHTML = `<h3>${day}</h3>`;

    schedule[day].forEach(item => {
      const p = document.createElement("p");
      p.textContent = `${item.subject} - ${item.hours} hrs`;
      dayDiv.appendChild(p);
    });

    container.appendChild(dayDiv);
  }
}

function saveSchedule(schedule) {
  localStorage.setItem("studySchedule", JSON.stringify(schedule));
}

function loadSchedule() {
  const data = localStorage.getItem("studySchedule");
  return data ? JSON.parse(data) : null;
}
