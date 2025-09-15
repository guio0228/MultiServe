const form = document.getElementById("filterForm");
const currencyInput = document.getElementById("currency");
const serverInput = document.getElementById("server");
const statusInput = document.getElementById("status");
const currencyList = document.getElementById("currencyList");
const serverList = document.getElementById("serverList");
document.addEventListener("DOMContentLoaded", () => {
  fetchSearchOptions();
});

async function fetchSearchOptions() {
  try {
    const res = await fetch(`/api/database-name`);
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
