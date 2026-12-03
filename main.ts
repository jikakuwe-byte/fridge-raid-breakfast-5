// Entry for make.fun's "Fridge Raid Breakfast: The $5 Student Recipe
// Contest": one complete recipe for a 10-minute, high-protein breakfast a
// student can cook from a basic fridge — catchy name, ingredient list with
// amounts, numbered steps in order, and a rough protein figure per serving,
// inside 1000 characters.
// Candidates:
//   1. Overnight oats with yogurt and a boiled egg on the side — high
//      protein, but "overnight" breaks the 10-minute promise; prepping the
//      night before is a cheat the brief does not allow.
//   2. Peanut-butter banana oat bowl — easy and cheap, but barely 15g of
//      protein unless you add powder, and a basic student fridge has no
//      protein powder in it.
//   3. (WINNER) Dorm Power Scramble — eggs, frozen spinach and cheddar
//      piled on toast with a yogurt dollop: every ingredient is a basic
//      fridge staple, about 32g of protein, one pan, ten minutes, and the
//      yogurt is the twist that makes it taste like far more effort than
//      it is. The spinach cooks from frozen, so there is nothing to chop
//      and nothing to wash except the pan.
// Running the program prints the recipe, and nothing else. (Revised twice:
// first grouped into a sections object, then returned to this direct
// form — the printed recipe never changed.)

const title = "DORM POWER SCRAMBLE — 10 minutes, ~32g protein, about $1.20 a plate";
const ingredients = [
  "2 eggs",
  "1 slice bread",
  "1/2 cup frozen spinach",
  "30g cheddar, grated",
  "3 tbsp Greek yogurt",
  "Salt, pepper, chilli flakes",
];
const steps = [
  "1. Toast the bread. Microwave the spinach 1 minute, then squeeze it dry.",
  "2. Scramble the eggs in a buttered pan over medium heat, about 2 minutes.",
  "3. Fold in the spinach and cheddar; cook 30 seconds more until melted.",
  "4. Pile onto the toast, top with the yogurt, salt, pepper and chilli flakes. Eat at once.",
];

console.log([title, ...ingredients, ...steps].join("\n"));
