const activities = [
  'Take a photo walk',
  'Try a new recipe',
  'Sketch something nearby',
  'Explore a local park',
];

function pickActivity(options) {
  const index = Math.floor(Math.random() * options.length);
  return options[index];
}

console.log('        Weekend idea: ' + pickActivity(activities));

function showBonusActivity() {
  if (Math.random() < 0.5) {
    console.log('Bonus idea: ' + pickActivity(activities));
  }
}
showBonusActivity();

function showActivityCount() {
  console.log('Available activities: ' + activities.length);
}
showActivityCount();

function showLastActivity() {
  console.log('Last idea: ' + activities.at(-1));
}
showLastActivity();

function showFirstActivity() {
  console.log('First idea: ' + activities[0]);
  console.log('Prettier hook test');
  console.log('Nested hook test');
}
showFirstActivity();
console.log('test 7');
