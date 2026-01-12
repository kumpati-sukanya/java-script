setInterval(() =>{
    var time = document.getElementById("time");
    time.textContent = new Date().toLocaleTimeString();
},1000)

var count = 0;
var timer = document.getElementById("timer");
timer.textContent = count;
var stopId;
function start(){
    stopId = setInterval(() =>timer.textContent = count++,1000)
}
function stop(){
    clearInterval(stopId)
}
function reset(){
    clearInterval(stopId);
    timer.textContent = 0;
    count = 0;
}