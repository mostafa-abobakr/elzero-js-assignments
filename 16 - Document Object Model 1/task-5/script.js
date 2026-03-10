// Task 5
imgs = document.images;
for (i = 0; i < imgs.length; i++){
    if (imgs[i].hasAttribute("alt")===false) {
      imgs[i].alt="Elzero New"
    } else {
      imgs[i].setAttribute("alt", "Old");
    }
}
