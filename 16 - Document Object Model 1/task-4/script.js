// Task 4
one = document.getElementsByClassName("one")[0];
two = document.getElementsByClassName("two")[0];

tilte1 = one.title;
content1 = one.innerText;

one.setAttribute("title", two.title);
two.title = tilte1;

one.innerText = two.innerText;
two.innerText = `${content1} ${document.getElementsByTagName("div").length}`;
