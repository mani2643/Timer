const timerDisplay = document.querySelector('.timer-content');
const status = document.getElementById('status');
const inputs = document.querySelectorAll('.time-field input');
const presetBtns = document.querySelectorAll('.presets button');
const resetBtn = document.querySelector('.reset-btn');
const pauseBtn = document.querySelector('.pause-btn');

let hours = 0;
let minutes = 0;
let seconds = 0;

let totalDuration = 0;
function displayTime(totalDuration){
    hours = totalDuration/3600;
    minutes = (totalDuration-(hours)*3600)/60;
    seconds = (totalDuration-(hours*60+minutes)*60);

    hours = hours.toString();
    minutes = minutes.toString();
    seconds = seconds.toString();
    const time = timerDisplay.querySelector('.time');
    time.textContent = `${hours.padStart(2,'0')}:${minutes.padStart(2,'0')}:${seconds.padStart(2,'0')}`;
}

function calculateDuration(hours,minutes,seconds){
    
}

inputs.forEach((input)=>{
    input.addEventListener('keydown',(e)=>{
        if(e.key==="Enter"){          
            let hours = inputs[0].value;
            let minutes = inputs[1].value;
            let seconds = inputs[2].value;
//          input validation;
            if(Number(hours)>59 || Number(minutes)>59 || Number(seconds)>59){
                alert("Enter the time less than 60!");
                return;
            }else if(Number(hours)<0 || Number(minutes)<0 || Number(seconds)<0){
                alert("Time cannot negative!");
                return;
            }else if(Number(hours)===0 && Number(minutes)===0 && Number(seconds)===0){
                alert("Time cannot be zero!");
                return;
            }

            calculateDuration(Number(hours),Number(minutes),Number(seconds));
        }
    })
})