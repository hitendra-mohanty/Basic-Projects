const clock=document.getElementById("clock");

update();
setInterval(update,1000);     //calls the function every 1000ms(1 second)

function update(){

    let date=new Date();
    clock.innerHTML =formatime(date);

    function formatime(date){
        let hours=date.getHours();
        let minutes=date.getMinutes();
        let seconds=date.getSeconds();
        let amOrpm= hours >= 12 ?"pm" : "am";

        hours=formatZeroes(hours);
        minutes=formatZeroes(minutes);         // adds 0 to the time //
        seconds=formatZeroes(seconds);

        return `${hours}:${minutes}:${seconds} ${amOrpm}`;
    }

    function formatZeroes(time){              // adds 0 to the time //
        time=time.toString();
        return time.length < 2 ? "0"+time : time ; 
    }
}