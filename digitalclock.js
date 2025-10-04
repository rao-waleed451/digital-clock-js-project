let hours=document.querySelector(".hours")
let mins=document.querySelector(".mins")
let secs=document.querySelector(".sec")








function updateUI(){
    let currentTime=new Date();
    let currHours=currentTime.getHours();
let currMins=currentTime.getMinutes()
let currsec=currentTime.getSeconds()
hours.innerHTML=String(currHours).padStart(2,0)
    mins.innerHTML=String(currMins).padStart(2,0)
    secs.innerHTML=String(currsec).padStart(2,0)

    
}
updateUI()
    setInterval(() => {
        updateUI()
    }, 1000);