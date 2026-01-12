var classElement = document.getElementsByClassName("date");
console.log(classElement);
console.log(classElement[0]);
console.log(classElement[1]);
classElement[0].id = "uniqueDate";
classElement[1].id = "uniqueTime";


//Using tag name
var tagElementSpan = document.getElementsByTagName("span");
console.log(tagElementSpan);
var tagElementH2 = document.getElementsByTagName("h2");
console.log(tagElementH2);
tagElementH2[1].style.textAlign = "center";
