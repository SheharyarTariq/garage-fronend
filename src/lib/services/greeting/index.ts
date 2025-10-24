export function getGreeting() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) { // 5am to 11:59am
    return 'goodMorning';
  } else if (hour >= 12 && hour < 18) { // 12pm to 5:59pm
    return 'goodAfternoon';
  } else { // 6pm to 4:59am
    return 'goodEvening';
  }
}
