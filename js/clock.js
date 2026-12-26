/**
 * Pad number to 2 digits with leading zero
 * @param {number} num - Number to pad
 * @returns {string} Padded string
 */
function padZero(num) {
  return num.toString().padStart(2, "0");
}

/**
 * Update clock display with current time
 */
function updateClock() {
  // Eastern Standard Time (EST, UTC-5, no DST)
  const now = new Date();
  const estOffset = -5 * 60; // EST is UTC-5 hours (300 minutes)
  // Shifted to EST: read it with the getUTC*() methods
  const estTime = new Date(now.getTime() + estOffset * 60 * 1000);

  let hours = estTime.getUTCHours();
  const ampm = hours >= 12 ? "post meridiem" : "ante meridiem";
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 -> 12
  const hoursStr = padZero(hours);
  const seconds = padZero(estTime.getUTCSeconds());
  const minutes = padZero(estTime.getUTCMinutes());

  document.getElementById("hours").textContent = hoursStr;
  document.getElementById("seconds").textContent = seconds;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("ampm").textContent = ampm;
}

// Update every second
setInterval(updateClock, 1000);
updateClock(); // Initial call
