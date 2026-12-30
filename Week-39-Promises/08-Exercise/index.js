const API_KEY = "TU_KEY";

fetch("https://reqres.in/api/users/23", {
  headers: { "x-api-key": API_KEY },
})
  .then((response) => {
    if (response.status === 404) {
      throw new Error("User not found");
    }
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    return response.json();
  })
  .then((body) => console.log(body.data))
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Search finished"));

/*
 node Week-39-Promises\08-Exercise\index.js
 */
