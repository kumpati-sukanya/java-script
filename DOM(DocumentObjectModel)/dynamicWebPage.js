var time = new Date().getHours();
var timeElement = document.getElementById("item");
var container = document.getElementById("container");
if(time >=0 && time<12)
{
    timeElement.textContent = "Morning";
    container.style.background = `url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_edCZlXcLl_aN2kcrlaHwses9tOxqi2wTHw&s) no-repeat center/cover`;
}
else if(time >= 12 && time<16)
    timeElement.textContent = "Afternoon";
else if(time>=16 && time<18)
    timeElement.textContent = "Evening";
else if(time>=18 && time<24)
{
    timeElement.textContent = "Night";
    container.style.background = `url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZAJL74ek60JJqD2xBba4HWwsQGxtW_zPqiQ&s) no-repeat center/cover`;
}