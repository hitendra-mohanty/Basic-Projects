// clock program 
const myLabel=document.getElementById("myLabel");

update();
setInterval(update,1000);

function update(){

    let date=new Date();
    myLabel.innerHTML =formatime(date);

    function formatime(date){
        let hours=date.getHours();
        let minutes=date.getMinutes();
        let seconds=date.getSeconds();
        let amOrpm= hours >= 12 ?"pm" : "am";

        hours=formatZeroes(hours);
        minutes=formatZeroes(minutes);
        seconds=formatZeroes(seconds);

        return `${hours}:${minutes}:${seconds} ${amOrpm}`;
    }

    function formatZeroes(time){
        time=time.toString();
        return time.length < 2 ? "0"+time : time ; 
    }
}