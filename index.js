// 1 link js file -DONE
// 2 create score variable to keep track of users answers - DONE
// 3 create 3 multiple choice questions
  // 2 choices each
  //validate input
  //update score if correct
// 4 show different message based on score
  // All correct
  // Some correct
  // 0 correct

let score = 0;

const answer1 = prompt(
  `2/3rds of the Earth is covered in water, what covers the other third?
  [1] Rainforests
  [2] Deserts
  [3] Ed Reed
`);
const answer1Num = Number(answer1);

if (Number.isNaN(answer1Num)) {
  alert(`Please use numbers for your answer, refresh page to restart`)
}
else if (answer1Num < 1 || answer1Num > 3) {
  alert(`Your number must be 1, 2, or 3. Please refresh and try again`)
}
else if (answer1Num === 3) {
  score++;
}
console.log(score);

const answer2 = prompt(`If you ran a crossing route against the 2007 Colts, who were you most likely to meet?
  [1] Marvin Harrison
  [2] Bob Sanders
  [3] Reggie Wayne
`);

const answer2Num = Number(answer2);

if (Number.isNaN(answer2Num)) {
  alert(`Please use numbers for your answer, refresh page to restart`)
}
else if (answer2Num < 1 || answer2Num > 3) {
  alert(`Your number must be 1, 2, or 3. Please refresh and try again`)
}
else if (answer2Num === 2) {
  score++;
}
console.log(score)

const answer3 = prompt(`Who was known as Weapon X?
  [1] Brian Dawkins
  [2] Darren Sharper
  [3] Conway Twitty
`);

const answer3Num = Number(answer3);

if (Number.isNaN(answer3Num)) {
  alert(`Please use numbers for your answer, refresh page to restart`)
}
else if (answer3Num < 1 || answer3Num > 3) {
  alert(`Your number must be 1, 2, or 3. Please refresh and try again`)
}
else if (answer3Num === 1) {
  score++;
}
console.log(score)

if (score === 3) {
  alert(
    `Perfect Score!!!
    Your knowledge of 2000s NFL Secondary is unmatched`)
}
else if (score === 2 || score === 1) {
  alert(
    `Not too shabby,
    You know a little ball`)
}
else if (score === 0) {
  alert(`Take a lap and try again`)
}
else alert(`You done messed up A-Aron`);
