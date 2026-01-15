const url = "https://rickandmortyapi.com/api/character";
const grid = document.getElementById("grid");
const search = document.getElementById("search");

const rickMorty = async () => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("gagal mengambil data");
    }
    const data = await res.json();

    data.results.forEach((item) => {
      const container = document.createElement("div");
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.name;
      const name = document.createElement("p");
      name.textContent = item.name;
      container.append(image, name);
      grid.append(container);
    });
  } catch (error) {
    console.log("error :", error);
  }
};

rickMorty();

search.addEventListener("input", () => {
  const inputUser = search.value.toLowerCase();

  const allGrid = grid.children;

  for (let i = 0; i < allGrid.length; i++) {
    const card = allGrid[i];
    const name = card.querySelector("p").textContent.toLowerCase();

    if (name.includes(inputUser)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  }
});
