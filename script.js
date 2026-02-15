// Simple Grade calculator

function gradeCalculator(score, maxScore) {
  let percentageValue = (score / maxScore) * 100;

  if (percentageValue >= 90) {
    return "A";
  } else if (percentageValue >= 80) {
    return "B";
  } else if (percentageValue >= 70) {
    return "C";
  } else if (percentageValue >= 60) {
    return "D";
  } else {
    return "F";
  }
}
console.log(gradeCalculator(85, 200));