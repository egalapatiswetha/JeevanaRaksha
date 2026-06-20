function startEmergency(type){

    document.getElementById("status").innerHTML =
    type + " Detected";
    
    let time = 30;
    
    let timer = setInterval(()=>{
    
    document.getElementById("countdown").innerHTML =
    time;
    
    time--;
    
    if(time < 0){
    
    clearInterval(timer);
    
    alert(
    "Emergency Activated! Contacts Notified"
    );
    
    sendEmergency(type);
    
    }
    
    },1000);
    
    }
    
    function simulateFall(){
    startEmergency("Fall");
    }
    
    function simulateBreathing(){
    startEmergency("Breathing Emergency");
    }
    
    async function sendEmergency(type){
    
    await fetch(
    "http://localhost:5000/api/emergency",
    {
    method:"POST",
    headers:{
    "Content-Type":"application/json"
    },
    body:JSON.stringify({
    type:type,
    status:"ACTIVE"
    })
    }
    );
    
    }