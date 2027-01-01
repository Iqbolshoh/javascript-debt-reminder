const form = document.getElementById("new-debt");
const result = document.getElementById("result");
const list = document.querySelector(".debt-list");
const emptyList = document.querySelector(".empty-list");
const filterBtn = document.getElementById("filter-btn");

const FILTERS = ["all", "pending", "paid"];
let filterIndex = 0;

function formatSom(amount) {
  return Number(amount).toLocaleString("uz-UZ").replace(/[\u00a0\u202f,]/g, " ") + " söm";
}

function showResult(text, ok) {
  result.textContent = text;
  result.className = ok ? "ok" : "error";
}

// Build a list row with textContent only, so typed HTML is never rendered.
function addDebtRow(name, phone, amount) {
  const item = document.createElement("div");
  item.className = "item";
  item.dataset.status = "pending";

  const info = document.createElement("div");
  const title = document.createElement("h4");
  title.textContent = name;
  const sub = document.createElement("span");
  sub.textContent = phone;
  info.append(title, sub);

  const sum = document.createElement("div");
  sum.className = "amount";
  sum.textContent = formatSom(amount);

  const status = document.createElement("div");
  status.className = "status pending";
  status.textContent = "Pending";

  item.append(info, sum, status);
  list.prepend(item);
  applyFilter();
}

function applyFilter() {
  const filter = FILTERS[filterIndex];
  let visible = 0;
  list.querySelectorAll(".item").forEach(item => {
    const show = filter === "all" || item.dataset.status === filter;
    item.hidden = !show;
    if (show) visible++;
  });
  emptyList.hidden = visible > 0;
  filterBtn.textContent = "Filter: " + filter.charAt(0).toUpperCase() + filter.slice(1);
}

async function sendData(event) {
  event.preventDefault();

  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const amount = form.amount.value.trim();

  if (!name || !phone || !amount) {
    showResult("❌ Please fill all fields", false);
    return;
  }

  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  showResult("⏳ Sending…", true);

  try {
    const res = await fetch("send.php", {
      method: "POST",
      body: new URLSearchParams({ name, phone, amount })
    });
    const data = await res.json();
    showResult(data.message, data.ok);
    if (data.ok) {
      addDebtRow(name, phone, amount);
      form.reset();
    }
  } catch (e) {
    showResult("❌ Could not reach the server. Run the project with PHP (see README).", false);
  } finally {
    button.disabled = false;
  }
}

function exportCsv() {
  const quote = value => '"' + value.replace(/"/g, '""') + '"';
  const rows = [["Name", "Phone", "Amount (söm)", "Status"]];
  list.querySelectorAll(".item").forEach(item => {
    rows.push([
      item.querySelector("h4").textContent,
      item.querySelector("span").textContent,
      item.querySelector(".amount").textContent.replace(/\D/g, ""),
      item.querySelector(".status").textContent
    ]);
  });
  const csv = rows.map(row => row.map(quote).join(",")).join("\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
  link.download = "debts.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

form.addEventListener("submit", sendData);

filterBtn.addEventListener("click", () => {
  filterIndex = (filterIndex + 1) % FILTERS.length;
  applyFilter();
});

document.getElementById("export-btn").addEventListener("click", exportCsv);

document.getElementById("new-debt-btn").addEventListener("click", () => {
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  form.name.focus({ preventScroll: true });
});
