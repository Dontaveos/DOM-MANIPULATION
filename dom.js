function addContent(){

var li = document.createElement("li");

li.appendChild(document.createTextNode("New Item"));

document.getElementById("lists").appendChild(li);

}