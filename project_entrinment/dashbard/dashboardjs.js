// dashboard.js
// Demo data (later Firebase se replace hoga)

const issues = [
  { area: "Sector 3", status: "Resolved", department: "Road" },
  { area: "Sector 3", status: "Open", department: "Water" },
  { area: "Sector 5", status: "Resolved", department: "Road" },
  { area: "Sector 7", status: "Open", department: "Electricity" },
  { area: "Sector 3", status: "Resolved", department: "Water" },
  { area: "Sector 5", status: "Resolved", department: "Road" }
];

// Summary
const total = issues.length;
const open = issues.filter(i => i.status === "Open").length;
const resolved = issues.filter(i => i.status === "Resolved").length;

document.getElementById("totalIssues").innerText = total;
document.getElementById("openIssues").innerText = open;
document.getElementById("resolvedIssues").innerText = resolved;

// Area-wise
const areaMap = {};
issues.forEach(i => {
  areaMap[i.area] = (areaMap[i.area] || 0) + 1;
});

const areaTable = document.getElementById("areaTable");
Object.keys(areaMap).forEach(area => {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${area}</td>
    <td>${areaMap[area]}</td>
    <td><span class="badge-yellow">Active</span></td>
  `;
  areaTable.appendChild(tr);
});

// Department-wise
const deptMap = {};
issues.forEach(i => {
  if (i.status === "Resolved") {
    deptMap[i.department] = (deptMap[i.department] || 0) + 1;
  }
});

const deptTable = document.getElementById("deptTable");
Object.keys(deptMap).forEach(dept => {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${dept}</td>
    <td>${deptMap[dept]}</td>
    <td><span class="badge-green">Good</span></td>
  `;
  deptTable.appendChild(tr);
});
