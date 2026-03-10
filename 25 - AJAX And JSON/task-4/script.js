// Task 4
let myReq = new XMLHttpRequest();
myReq.open("GET", "../articles.json");
myReq.send();
let mainDiv = document.createElement("div");
mainDiv.id = "data";
myReq.onreadystatechange = function () {
  if (this.readyState === 4 && this.status === 200) {
    const MainData = JSON.parse(this.responseText);

    for (let i = 0; i < MainData.length; i++) {
      let div = document.createElement("div");
      let h2 = document.createElement("h2");
      let body = document.createElement("p");
      let author = document.createElement("p");
      let category = document.createElement("p");

      h2.textContent = MainData[i].title;
      body.textContent = MainData[i].body;
      author.textContent = `Author: ${MainData[i].author}`;
      category.textContent = `Category: ${MainData[i].category}`;

      div.appendChild(h2);
      div.appendChild(body);
      div.appendChild(author);
      div.appendChild(category);

      mainDiv.appendChild(div);
    }
    document.body.appendChild(mainDiv);
  }
};
