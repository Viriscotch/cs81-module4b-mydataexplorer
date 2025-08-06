// My weekdata 
const weekData = [
  { day: "Monday", sleepHours: 6.5, screenTime: 5, mood: "tired", caffeineIntake: 2, focusLevel: 5 },
  { day: "Tuesday", sleepHours: 7, screenTime: 6, mood: "focused", caffeineIntake: 1, focusLevel: 8 },
  { day: "Wednesday", sleepHours: 5.5, screenTime: 8, mood: "distracted", caffeineIntake: 3, focusLevel: 4 },
  { day: "Thursday", sleepHours: 6, screenTime: 7, mood: "productive", caffeineIntake: 2, focusLevel: 9 },
  { day: "Friday", sleepHours: 8, screenTime: 4, mood: "relaxed", caffeineIntake: 0, focusLevel: 7 },
  { day: "Saturday", sleepHours: 9, screenTime: 3, mood: "happy", caffeineIntake: 0, focusLevel: 6 },
  { day: "Sunday", sleepHours: 7.5, screenTime: 2, mood: "peaceful", caffeineIntake: 1, focusLevel: 7 }
];

/*
Prediction: 
Which day had the most screen time? --- Wednesday
Best focus day? --- Thursday
Is more caffeine helping? --- No obvious correlation
*/


function findHighestScreenTime(data) {
  let maxDay = data[0];
  for (let day of data) {
    if (day.screenTime > maxDay.screenTime) {
      maxDay = day;
    }
  }
  console.log("Most screen time:", maxDay.day, `(${maxDay.screenTime} hrs)`);
  return maxDay;
}

function averageSleep(data) {
  let total = 0;
  for (let day of data) {
    total += day.sleepHours;
  }
  const avg = total / data.length;
  console.log("Average sleep:", avg.toFixed(1), "hrs");
  return avg;
}

function mostFrequentMood(data) {
  const moodCounts = {};
  for (let day of data) {
    moodCounts[day.mood] = (moodCounts[day.mood] || 0) + 1;
  }

  let maxMood = null;
  let maxCount = 0;
  for (let mood in moodCounts) {
    if (moodCounts[mood] > maxCount) {
      maxMood = mood;
      maxCount = moodCounts[mood];
    }
  }

  console.log("Most frequent mood:", `"${maxMood}"`);
  return maxMood;
}

function correlateCaffeineToFocus(data) {
  let highCaffeineFocus = 0;
  let lowCaffeineFocus = 0;
  let highCount = 0;
  let lowCount = 0;

  for (let day of data) {
    if (day.caffeineIntake >= 2) {
      highCaffeineFocus += day.focusLevel;
      highCount++;
    } else {
      lowCaffeineFocus += day.focusLevel;
      lowCount++;
    }
  }

  const highAvg = highCaffeineFocus / (highCount || 1);
  const lowAvg = lowCaffeineFocus / (lowCount || 1);

  console.log("Average focus (high caffeine):", highAvg.toFixed(1));
  console.log("Average focus (low caffeine):", lowAvg.toFixed(1));

  if (highAvg > lowAvg) {
    console.log("More caffeine → better focus? → Yes!");
  } else {
    console.log("More caffeine → better focus? → Nope!");
  }
}

findHighestScreenTime(weekData);
averageSleep(weekData);
mostFrequentMood(weekData);
correlateCaffeineToFocus(weekData);