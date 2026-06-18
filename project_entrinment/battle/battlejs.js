// battle.js
// Daily Battle logic (static demo + future Firebase ready)

// Fake daily data (hackathon demo)
const sectorData = [
  { name: "Sector 3, Noida", resolved: 42 },
  { name: "Sector 5, Noida", resolved: 31 },
  { name: "Sector 7, Noida", resolved: 18 }
];

const departmentData = [
  { name: "Road", resolved: 20 },
  { name: "Water", resolved: 14 },
  { name: "Electricity", resolved: 9 }
];

// Find winner
function getWinner(list) {
  return list.reduce((max, item) =>
    item.resolved > max.resolved ? item : max
  );
}

// Render sector battle
function renderSectorBattle() {
  const grid = document.querySelector(".battle-grid");
  grid.innerHTML = "";

  const winner = getWinner(sectorData);

  sectorData.forEach(sector => {
    const card = document.createElement("div");
    card.className = "battle-card";

    if (sector.name === winner.name) {
      card.classList.add("winner");
    }

    card.innerHTML = `
      <h2>${sector.name}</h2>
      <p>Issues Resolved</p>
      <h3>${sector.resolved}</h3>
      ${sector.name === winner.name ? `<span class="badge">🏆 Winner</span>` : ""}
    `;

    grid.appendChild(card);
  });
}

// Render department table
function renderDepartmentBattle() {
  const rows = document.querySelectorAll(".battle-table tr");
  const winner = getWinner(departmentData);

  departmentData.forEach((dept, index) => {
    const row = rows[index + 1]; // skip header
    row.children[0].innerText = dept.name;
    row.children[1].innerText = dept.resolved;

    if (dept.name === winner.name) {
      row.classList.add("winner-row");
      row.children[2].innerText = "🔥 Leading";
    } else {
      row.children[2].innerText = "Normal";
    }
  });
}

// Init
renderSectorBattle();
renderDepartmentBattle();
