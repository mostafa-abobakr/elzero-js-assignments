// Task 47
let btn = document.querySelector(".form button");

btn.addEventListener("click", async () => {
  let txt = document.querySelector(".form textarea").value;
  const handle = await window.showSaveFilePicker({
    suggestedName: "saved-file.txt",
    types: [{ description: "Text File", accept: { "text/plain": [".txt"] } }],
  });

  // Create a writable stream and save the text
  const writable = await handle.createWritable();
  await writable.write(txt);
  await writable.close();
});
