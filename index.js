const url = "https://rickandmortyapi.com/api/character";

const rickMorty = async () => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("gagal mengambil data");
    }
    const data = await res.json();
    const grid = document.getElementById("grid");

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
