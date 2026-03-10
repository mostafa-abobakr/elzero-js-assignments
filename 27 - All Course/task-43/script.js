// Task 43
// Github URL: "https://api.github.com/users/ElzeroWebSchool/repos"
let api = "https://api.github.com/users/ElzeroWebSchool/repos";

fetch(api)
  .then((res) => {
    console.log(res);
    return res.json();
  })
  .then((repos) => {
    repos.length = 15;
    console.log(repos);

    for (let i = 0; i < repos.length; i++) {
      let row = document.createElement("tr");
      let name = document.createElement("td");
      name.textContent = repos[i].name;
      row.appendChild(name);

      let stars = document.createElement("td");
      stars.textContent = repos[i].stargazers_count;
      row.appendChild(stars);

      let url = document.createElement("a");
      url.href = repos[i].html_url;
      url.target = "_blank";
      url.textContent = "Visit";
      let visitLink = document.createElement("td");
      visitLink.appendChild(url);
      row.appendChild(visitLink);

      document.querySelector(".result table tbody").appendChild(row);
    }
  })
  .catch((error) => console.error("Error fetching data:", error));
