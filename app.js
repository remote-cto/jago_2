if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}

const setAlarmBtn = document.getElementById('setAlarmBtn');
const hoursInput = document.getElementById('hoursInput');
const alarmTimeDisplay = document.getElementById('alarmTime');
const statusDisplay = document.getElementById('status');
const alarmSound = document.getElementById('alarmSound');
const stopAlarmBtn = document.getElementById('stopAlarmBtn');

let alarmTime = null;
let alarmTimeout = null;

setAlarmBtn.addEventListener('click', () => {
  const hours = parseInt(hoursInput.value);
  if (isNaN(hours) || hours <= 0) {
    statusDisplay.textContent = "⚠️ Please enter a valid number of hours.";
    return;
  }

  const now = new Date();
  alarmTime = new Date(now.getTime() + hours * 60 * 60 * 1000);

  let hours12 = alarmTime.getHours() % 12 || 12;
  let minutes = alarmTime.getMinutes().toString().padStart(2, '0');
  let ampm = alarmTime.getHours() >= 12 ? 'PM' : 'AM';
  let formattedTime = `${hours12}:${minutes} ${ampm}`;

  alarmTimeDisplay.textContent = `🔔 Alarm set for ${formattedTime}`;
  statusDisplay.textContent = "Alarm scheduled...";

  const timeToAlarm = alarmTime.getTime() - now.getTime();
  clearTimeout(alarmTimeout);
  alarmTimeout = setTimeout(triggerAlarm, timeToAlarm);
});

function triggerAlarm() {
  statusDisplay.textContent = "⏰ JAGO!";
  alarmSound.play();
  stopAlarmBtn.style.display = "inline-block";
}

stopAlarmBtn.addEventListener('click', () => {
  alarmSound.pause();
  alarmSound.currentTime = 0;
  statusDisplay.textContent = "✅ Alarm stopped.";
  stopAlarmBtn.style.display = "none";
});
