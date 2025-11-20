let focusBtn=document.getElementById('focus');
let buttons=document.querySelectorAll('.btn');
let srtbrkbtn = document.getElementById('shrtbrk');
let lngbrkbtn=document.getElementById('lngbrk');
let startbtn=document.getElementById('strtbtn');
let pauseBtn=document.getElementById('pausebtn');
let rstbtn=document.getElementById('resetbtn');
let showtime=document.getElementById('show');
let active="focused";
let cnt=59;
let paused=true;
let minCnt=24;
let set;
//time show pattern
showtime.textContent=`${minCnt+1}:00`;
 //time value for less than 10
const newTime=(value)=>
{
    value=value<10 ? `0${value}`: value;
    return value;
}

//reset time
rstbtn.addEventListener('click',(resetTime=()=>
{
    pauseTimer();
    switch(active)
    {
        case 'long': minCnt=14; break;
        case 'short':minCnt=4;break;
        default: minCnt=24;break;
    }
    cnt=59;
    showtime.textContent=`${minCnt+1}:00`;
})
);
//for remove focusing after clicking buttons
const rmvFocus=()=>
{
    buttons.forEach((btn)=>
    {
        btn.classList.remove('focusbtn');
    });
};

//for focus button
focusBtn.addEventListener('click',()=>
{
    rmvFocus();
    focusBtn.classList.add('focusbtn');
    pauseTimer();
    minCnt=24;
    cnt=59;
    showtime.textContent=`${minCnt+1}:00`;
});

//for Short break button
srtbrkbtn.addEventListener('click',()=>{
    active='short';
    rmvFocus.classList.add('focusbtn');
    pauseTimer();
    minCnt=4;
    cnt=59;
    newTime.textContent=`${minCnt+1}:00`;
});

//for long break button
lngbrkbtn.addEventListener('click',()=>{
    active='long';
    rmvFocus.classList.add('focusbtn');
    pauseTimer();
    minCnt=14;
    cnt=59;
    newTime.textContent=`${minCnt+1}:00`;
});

//for pause button
pauseBtn.addEventListener('click',(pauseTimer=()=>{
    paused=true;
    clearInterval(set);
    startbtn.classList.remove('hide');
    pauseBtn.classList.remove('show');
    rstbtn.classList.remove('hide');

})
);
//for start button
startbtn.addEventListener('click',()=>{
    rstbtn.classList.add('show');
    pauseBtn.classList.add('show');
    startbtn.classList.add('hide');
    startbtn.classList.remove('show');
    if(paused)
    {
        paused=false;
        showtime.textContent=`${newTime(minCnt)}:${newTime(cnt)}`;
        set=setInterval(()=>{
            cnt--;
            showtime.textContent=`${newTime(minCnt)}:${newTime(cnt)}`;
            if(cnt==0)
            {
                if(minCnt!=0)
                {
                    minCnt--;
                    cnt=60;
                }
                else{
                    clearInterval(set);
                }
            }
        },1000);
    }

});

