// Task 2
for (i = 0; i < document.images.length; i++)
{
    document.images[i].src = "https://elzero.org/wp-content/themes/elzero/imgs/logo.png";
    document.images[i].alt = "Elzero Logo";
}
console.log(document.body.innerHTML)
