const API_KEY =
  "pub_3a53433eaeeefbb0dee3c4916f03f88969d6e2d7efdb5d1c046e981381b2f033";

fetch("https://reqres.in/api/users/3", {
  headers: {
    "x-api-key": API_KEY,
  },
})
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  })
  .then((body) => console.log(body.data))
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Search finished"));

/*
 node Week-39-Promises\07-Exercise\index.js
 */
