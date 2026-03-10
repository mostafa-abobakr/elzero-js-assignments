// Task 2
fetch("../data.json")
  .then((res) => {
    if (!res.ok) {
      throw new Error("request failed");
    }
    return res.json();
  })
  .then((data) => {
    console.log(data);
    for (var i = 0; i < 5; i++) {
      let div = document.createElement("div");
      let h3 = document.createElement("h3");
      h3.textContent = data[i].title;
      let p = document.createElement("p");
      p.textContent = data[i].description;
      div.appendChild(h3);
      div.appendChild(p);
      document.body.appendChild(div);
    }
  });

// async function getData2(api) {
//   try {
//     const res = await fetch(api);
//     const data = await res.json();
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

// getData2("../data.json");
