const url = "https://rickandmortyapi.com/api/character";

const rickMorty = async () => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Errow("gagal mengambil data");
    }
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.log("error :", error);
  }
};

rickMorty();
