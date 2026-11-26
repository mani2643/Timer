const timerDisplay = document.querySelector('.timer-content');
const currStatus = document.getElementById('status');
const inputs = document.querySelectorAll('.time-field input');
const presetBtns = document.querySelectorAll('.presets button');
const resetBtn = document.querySelector('.reset-btn');
const pauseBtn = document.querySelector('.pause-btn');

let totalDuration = 0;
let remainingDuration = 0;
let intervalID = null;
let isPaused = false;

function displayTime(hours,minutes,seconds){
    totalDuration = hours*3600 + minutes*60 + seconds;
    remainingDuration = hours*3600 + minutes*60 + seconds;
    hours = hours.toString();
    minutes = minutes.toString();
    seconds = seconds.toString();
    const time = timerDisplay.querySelector('.time');
    time.textContent = `${hours.padStart(2,'0')}:${minutes.padStart(2,'0')}:${seconds.padStart(2,'0')}`;
}
function updateUI(remaining){
    let hours = Math.floor(remaining/3600);
    let minutes = Math.floor((remaining - hours*3600)/60);
    let seconds = remaining%60;

    hours = hours.toString();
    minutes = minutes.toString();
    seconds = seconds.toString();
    const time = timerDisplay.querySelector('.time');
    time.textContent = `${hours.padStart(2,'0')}:${minutes.padStart(2,'0')}:${seconds.padStart(2,'0')}`;
}
resetBtn.addEventListener('click',resetTimer);
pauseBtn.addEventListener('click',pauseTimer);
function resetTimer(){
    const time = timerDisplay.querySelector('.time');
    time.textContent = `10:00`;
    totalDuration = 0;
    remainingDuration = 0;
    clearInterval(intervalID);
    intervalID = null;
    currStatus.textContent = `STOPPED`;
    inputs.forEach((input)=>{
        input.value = 0;
    })
}
function pauseTimer(){
    if(remainingDuration<=0){
        alert("There is nothing to pause!");
        return;
    }
    if(intervalID && !isPaused){
        pauseBtn.textContent = "Resume";
        currStatus.textContent = "PAUSED";
        clearInterval(intervalID);
        intervalID = null;
        isPaused = true;
    }else if(isPaused){
        pauseBtn.textContent = "Pause";
        currStatus.textContent = "RUNNING";
        intervalID = setInterval(()=>{
                remainingDuration--;
                if(remainingDuration===0){
                    currStatus.textContent = "COMPLETED";
                    clearInterval(intervalID);
                    intervalID = null;
                    updateUI(remainingDuration);
                    return;
                }
                updateUI(remainingDuration);
            },1000)
        isPaused = false;
    }
}
inputs.forEach((input)=>{
    input.addEventListener('keydown',(e)=>{
        if(e.key==="Enter"){          
            clearInterval(intervalID);
            let hours = inputs[0].value;
            let minutes = inputs[1].value;
            let seconds = inputs[2].value;
//          input validation;
            if(Number(minutes)>59 || Number(seconds)>59){
                alert("Enter the time less than 60!");
                return;
            }else if(Number(hours)<0 || Number(minutes)<0 || Number(seconds)<0){
                alert("Time cannot negative!");
                return;
            }else if(Number(hours)===0 && Number(minutes)===0 && Number(seconds)===0){
                alert("Time cannot be zero!");
                return;
            }
            currStatus.textContent = "RUNNING";
            displayTime(Number(hours),Number(minutes),Number(seconds));
            intervalID = setInterval(()=>{
                remainingDuration--;
                if(remainingDuration===0){
                    currStatus.textContent = "COMPLETED";
                    clearInterval(intervalID);
                    intervalID = null;
                    updateUI(remainingDuration);
                    return;
                }
                updateUI(remainingDuration);
            },1000)
        }
    })
})
// preset buttons functionality;
presetBtns.forEach((btn)=>{
    btn.addEventListener('click',(e)=>{
        currStatus.textContent = "RUNNING";
        isPaused = false;
        pauseBtn.textContent = "Pause";
        clearInterval(intervalID);
        intervalID = null;
        let minutes = btn.getAttribute('value');
        displayTime(0,Number(minutes),0);
        intervalID = setInterval(()=>{
                remainingDuration--;
                if(remainingDuration===0){
                    currStatus.textContent = "COMPLETED";
                    clearInterval(intervalID);
                    intervalID = null;
                    updateUI(remainingDuration);
                    return;
                }
                updateUI(remainingDuration);
            },1000)
    })
})