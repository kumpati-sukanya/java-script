var divTag = document.createElement("div");
var sectionTag = document.createElement("section");
/*document.body.appendChild(divTag);
document.body.appendChild(sectionTag);*/
document.getElementById("root").appendChild(sectionTag);

var root = document.getElementById("root");
var imgTag = document.createElement("img");
root.appendChild(imgTag);
imgTag.src= "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgMSm_tgXeVL4bhugCEnHUFkFgr348maiXwQ&s";
imgTag.alt = "flowers";

var anchorTag = document.createElement("a");
root.appendChild(anchorTag);
anchorTag.textContent ="facebook";
anchorTag.href = "https://facebook.com";
anchorTag.target = "_blank";
