import type { Time } from "$src/types/time";

// Reuse this object to reduce allocations
const timeObject: Time = {
  hours: "00",
  minutes: "00",
  seconds: "00"
};

// Track time format (true = 12-hour, false = 24-hour)
let is12HourFormat = true;

// Function to toggle time format
export const toggleTimeFormat = (): boolean => {
  is12HourFormat = !is12HourFormat;
  return is12HourFormat;
};

// Function to get current time format
export const is12Hour = (): boolean => {
  return is12HourFormat;
};

export const now = (): Time => {
  const date = new Date();
  
  let hours = date.getHours();
  
  if (is12HourFormat) {
    // Convert to 12-hour format
    if (hours === 0) {
      hours = 12; // 12 AM
    } else if (hours > 12) {
      hours = hours - 12; // PM hours
    }
  }
  
  const hoursStr = hours.toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');

  // Update the reusable object instead of creating a new one
  timeObject.hours = hoursStr;
  timeObject.minutes = minutes;
  timeObject.seconds = seconds;

  return timeObject;
}

export const equal = (a: Time, b: Time) => {
  return a.hours === b.hours && a.minutes === b.minutes && a.seconds === b.seconds;
}