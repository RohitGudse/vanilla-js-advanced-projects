const search = document.getElementById("search");
search.addEventListener("input", () => {
  document.querySelectorAll(".item").forEach(item => {
    item.style.display = item.innerText
      .toLowerCase()
      .includes(search.value.toLowerCase())
      ? "block" : "none";
  });
});
