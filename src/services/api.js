const BASE_URL1 = "movies.json"
const BASE_URL2 = " http://www.omdbapi.com"
const API_KEY = "97bf3b4b"; 

export const getMovies = async () => {
    const res = await fetch("/movies.json");
    const json = await res.json();
    return json.data;
  };

// export const searchResult = async (query) =>{

//     const response = await fetch(`${BASE_URL2}/search?q=${query}`)
//     const data = await response.json()
//     return data
// }

export const searchResult = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL2}?s=${query}&apikey=${API_KEY}`
    );
    const data = await response.json();

    if (data.Response === "False") {
      return [];
    }

    return data.Search;
  } catch (error) {
    console.error("Search error:", error);
    return [];
  }
};