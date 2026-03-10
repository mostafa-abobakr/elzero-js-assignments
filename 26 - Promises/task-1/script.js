// Task 1
new Promise((res, rej) => {
  const req = new XMLHttpRequest();
  req.onload = function () {
    if (this.status == 200 && this.readyState == 4) {
      const data = JSON.parse(this.responseText);
      res(data);
    } else {
      rej(Error("request failed"));
    }
  };
  req.open("GET", "../data.json");
  req.send();
})
  .then((result) => {
    console.log(result);
    for (var i = 0; i < 5; i++) {
      let div = document.createElement("div");
      let h3 = document.createElement("h3");
      h3.textContent = result[i].title;
      let p = document.createElement("p");
      p.textContent = result[i].description;
      div.appendChild(h3);
      div.appendChild(p);
      document.body.appendChild(div);
    }
  })
  .catch((error) => {
    console.log(error);
  });

// async function getData1(api) {
//   try {
//     const data = await new Promise((res, rej) => {
//       const req = new XMLHttpRequest();
//       req.onload = function () {
//         if (this.status == 200 && this.readyState == 4) {
//           const data = JSON.parse(this.responseText);
//           res(data);
//         } else {
//           rej(Error("request failed"));
//         }
//       };
//       req.open("GET", api);
//       req.send();
//     });

//     for (var i = 0; i < 5; i++) {
//       let div = document.createElement("div");
//       let h3 = document.createElement("h3");
//       h3.textContent = data[i].title;
//       let p = document.createElement("p");
//       p.textContent = data[i].description;
//       div.appendChild(h3);
//       div.appendChild(p);
//       document.body.appendChild(div);
//     }
//   } catch (err) {
//     console.log(err);
//   }
// }

// getData1("../data.json");
