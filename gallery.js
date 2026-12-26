const originalText = "Hover over an image below to display here.";

function addTabFocus() {
  const tiles = document.querySelectorAll(".tile");
  for (let i = 0; i < tiles.length; i++) {
    tiles[i].setAttribute("tabindex", "0");
  }
  console.log("Gallery keyboard navigation is ready.");
}

function upDate(tile) {
  const photo = tile.querySelector("img");
  const preview = document.getElementById("image");
  preview.style.backgroundImage = `url("${photo.src}")`;
  document.getElementById("caption").textContent = photo.alt;
  preview.classList.add("has-photo");
}

function unDo(tile) {
  const otherTile = Array.from(document.querySelectorAll(".tile")).find(
    candidate => candidate !== tile &&
      (candidate === document.activeElement || candidate.matches(":hover"))
  );
  if (otherTile) {
    upDate(otherTile);
    return;
  }
  const preview = document.getElementById("image");
  preview.style.backgroundImage = "url('')";
  document.getElementById("caption").textContent = originalText;
  preview.classList.remove("has-photo");
}

