let hours = 5;
let minutes = 59;
let seconds = 59;

function hoursdecrement() {
    setInterval(() => {
        if (hours === 0 && minutes === 0 && seconds === 0) {
            document.getElementById("timer").innerText = "00:00:00";
            return;
        }
        if (seconds > 0) {
            seconds--;
        } 
        else {
            seconds = 59;
            if (minutes > 0) {
                minutes--;
            } 
            else {
                minutes = 59;
                if (hours > 0) {
                    hours--;
                }
            }
        }
        /*let hour;
        let mim;
        let sec;
        if(hours<0){
            hour = "0" + hours;
        }
        else{
            hour = hours;
        }

        if(minutes<10){
            mim = "0" + minutes;
        }
        else{
            mim = minutes;
        }
        if(seconds<10){
            sec = "0" + seconds;
        }
        else{
            sec = seconds;
        }*/
        let hour = hours < 10 ? "0" + hours : hours;
        let min = minutes < 10 ? "0" + minutes : minutes;
        let sec = seconds < 10 ? "0" + seconds : seconds;
        let timer = document.getElementById("timer");
        timer.innerText = `${hour}:${min}:${sec}`;
    }, 1000);
}
hoursdecrement();