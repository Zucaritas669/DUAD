const API_KEY =
  "pub_3a53433eaeeefbb0dee3c4916f03f88969d6e2d7efdb5d1c046e981381b2f033";

const input = document.getElementById("userId");
const button = document.getElementById("searchButton");
const result = document.getElementById("result");

const searchUser = async () => {
  if (!input.value) {
    result.textContent = "Please enter a user ID";
    return;
  }

  result.textContent = "Loading data ...";
  try {
    const response = await fetch(`https://reqres.in/api/users/${input.value}`, {
      headers: { "x-api-key": API_KEY },
    });
    if (response.status === 404) {
      throw new Error("User not found");
    }
    const body = await response.json();
    result.textContent = `${body.data.first_name} ${body.data.last_name} ${body.data.email}`;
  } catch (error) {
    result.textContent = error.message;
  }
};

button.addEventListener("click", searchUser);

/*
 node Week-39-Promises\03-Exercise\index.js
 */
