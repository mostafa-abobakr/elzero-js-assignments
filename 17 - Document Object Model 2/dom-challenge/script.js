// Dom Challenge//
let style = document.createElement("style");
    style.textContent = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
`;
    document.head.appendChild(style);

    document.body.style.cssText = "margin:0;font-family:Tahoma,Arial;";

    let header = document.createElement("header");
    header.classList.add("head");
    header.style.cssText =
        "padding:20px; display:flex; justify-content:space-between; align-items:center";

    let logo = document.createElement("span");
    logo.innerHTML = "Elzero";
    logo.style.cssText =
        "color:rgba(45, 170, 101, 1);font-weight:bold;font-size:20px";
    header.append(logo);
    let links = document.createElement("ul");
    links.style.cssText = "list-style:none;display: flex";

    let words = ["Home", "About", "Service", "Contact"];
    for (let i = 0; i < words.length; i++) {
        let link = document.createElement("li");
        link.innerHTML = words[i];
        link.style.marginInline = "5px";
        link.style.color = "rgb(144, 143, 147)";
        links.append(link);
    }
    header.append(links);
    document.body.append(header);

    let content = document.createElement("section");
    content.className = "content";
    content.style.cssText =
        "display:flex;flex-wrap:wrap;padding:20px;gap:20px;justify-content:center;background-color:rgb(236, 236, 236)";
    for (i = 1; i < 16; i++) {
        let product = document.createElement("div");
        product.style.cssText =
            "text-align:center;padding:20px;width:calc((100% - 40px) / 3);background-color:white;border:1px solid rgb(211,211,211);border-radius:6px;color:rgb(144, 143, 147)";
        let num = document.createElement("span");
        num.innerHTML = i;
        num.style.cssText =
            "display:block;font-size:40px;padding:10px;color:black";
        product.append(num);
        let txt = (document.createTextNode = "Product");
        product.append(txt);
        content.append(product);
    }
    document.body.append(content);

    let footer = document.createElement("footer");
    footer.style.backgroundColor = "rgb(34, 169, 109)";
    footer.style.color = "white";
    footer.style.padding = "20px";
    footer.style.fontSize = "20px";
    footer.style.textAlign = "center";
    footer.innerHTML = "Copyright 2021";
    
    document.body.append(footer);
