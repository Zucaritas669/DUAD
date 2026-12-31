const API_KEY =
  "pub_3a53433eaeeefbb0dee3c4916f03f88969d6e2d7efdb5d1c046e981381b2f033";

const getUser = async () => {
  console.log("Looking for user");
  try {
    const response = await fetch("https://reqres.in/api/users/23", {
      headers: {
        "x-api-key": API_KEY,
      },
    });
    if (response.status === 404) {
      throw new Error("User not found");
    }
    const body = await response.json();
    console.log(body.data);
  } catch (error) {
    console.log(error.message);
  }
};
getUser();

/*
 node Week-39-Promises\02-Exercise\index.js
*/
