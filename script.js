function updatepakistantime(){
    const optiontimes={
        timeZone:"Pakistan/Islamabad",
        hours:"2-digits",
        minute:"2-digits",
        second:"2-digits",
    };
    const optiondates={
        month:"long",
        weekday:"long",
        day:"numeric",
        year:"numeric"

    };
    const now=new Date();
    const pakistantime=now.toLocaleTimeString(optiontimes);
    const pakistandate=now.toLocaleTimeString('en-PK',optiondates);
    document.getElementById("time").innerText=pakistantime;
    document.getElementById("date").innerText=pakistandate;
}
updatepakistantime()
setInterval(updatepakistantime,1000);

