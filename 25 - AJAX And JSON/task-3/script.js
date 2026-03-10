// Task 3
let myReq = new XMLHttpRequest();
myReq.open("GET", "../articles.json");
myReq.send();
myReq.onreadystatechange = function () {
  if (this.readyState === 4 && this.status === 200) {
    console.log(this.responseText);

    const MainData = JSON.parse(this.responseText);
    console.log(MainData);

    for (let i = 0; i < MainData.length; i++) {
      MainData[i].category = "all";
    }
    console.log(MainData);

    const updatedData = JSON.stringify(MainData);
    console.log(updatedData);
  }
};
