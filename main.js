
let hours=document.getElementById("HOR");
let min=document.getElementById("MIN");
let sec=document.getElementById("SEC");
let period=document.getElementById("AMPM");
setInterval(function updateclock(){
    let time=new Date();
    let h=time.getHours();
    let m=time.getMinutes();
    let s=time.getSeconds();
    hours.innerHTML=h;
    min.innerHTML=m;
  
    if(time.getSeconds()<10){
  sec.innerHTML="0"+s;
    }
    else{
        sec.innerHTML=s;
    }
    if(time.getMinutes()<10){
 min.innerHTML="0"+m;
    }
    else{
        min.innerHTML=m;
    }
        if(time.getHours()<10){
 hours.innerHTML="0"+h;
    }
    else{
        hours.innerHTML=h;
    }
if(time.getHours()>12){
hours.innerHTML=h-12;
period.innerHTML="PM";
}
if (time.getHours()<12){
    period.innerHTML="AM";
    
}





},1000);


   



