'use strict';

// Data needed for a later exercise
const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

// const italianFoods = new Set([
//   'pasta',
//   'gnocchi',
//   'tomatoes',
//   'olive oil',
//   'garlic',
//   'basil',
// ]);

// const mexicanFoods = new Set([
//   'tortillas',
//   'beans',
//   'rice',
//   'tomatoes',
//   'avocado',
//   'garlic',
// ]);

// // Data needed for first part of the section

// const openingHours = {
//   thu: {
//     open: 12,
//     close: 22,
//   },
//   fri: {
//     open: 11,
//     close: 23,
//   },
//   sat: {
//     open: 0, // Open 24 hours
//     close: 24,
//   },
// };
// const restaurant = {
//   name: 'Classico Italiano',
//   location: 'Via Angelo Tavanti 23, Firenze, Italy',
//   categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
//   starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
//   mainMenu: ['Pizza', 'Pasta', 'Risotto'],

//   //enhanced object literals
//   openingHours,

//   // openingHours: {
//   //   thu: {
//   //     open: 12,
//   //     close: 22,
//   //   },
//   //   fri: {
//   //     open: 11,
//   //     close: 23,
//   //   },
//   //   sat: {
//   //     open: 0, // Open 24 hours
//   //     close: 24,
//   //   },
//   // },

//   orderPasta: function (ing1, ing2, ing3) {
//     console.log(`here is your deliocious pasta with ${ing1} ${ing2},${ing3}`);
//   },
// };

//destructuring objects

// const { name, openingHours, categories } = restaurant;
// console.log(name, openingHours, categories);

// const {
//   name: restaurantName,
//   openingHours: hours,
//   categories: type,
// } = restaurant;
// console.log(restaurantName, hours, type);

//spread operator

// const arr = [4, 5, 6];
// const newBadArray = [1, 2, 3, arr[0], arr[1], arr[2]];
// console.log(newBadArray);

// const newArray = [1, 2, ...arr];
// console.log(newArray);

// console.log(...newArray);

// const newmenu = [...restaurant.mainMenu, 'pizza1'];
// console.log(newmenu);

// //join 2 arrays
// const joinarray = [...restaurant.mainMenu, ...restaurant.starterMenu];
// console.log(joinarray);

// //copy aaray
// const copyArray = [...restaurant.mainMenu];
// console.log(copyArray);

// const str = 'shravani';
// const letters = [...str, ' ', '.s'];
// console.log(letters);

// const ingredients = [
//   // prompt('lets make pasta! ingredent 1/'),
//   // prompt('lets make pasta! ingredent 1/'),
//   // prompt('lets make pasta! ingredent 1/'),
// ];
// console.log(ingredients);

// restaurant.orderPasta(ingredients[0], ingredients[1], ingredients[2]);

// //using spread operator
// restaurant.orderPasta(...ingredients);

//objects

// const newrestaurant = { founded: 1918, ...restaurant, founder: 'mozila' };
// console.log(newrestaurant);

// const restaurantcopy = { ...restaurant };
// restaurantcopy.name = 'sp';
// console.log(restaurantcopy.name);
// console.log(restaurant.name);

// //SPREAD because right side of =
// const arr = [1, 2, ...4, 5];

//REST, because left side of =
// const [a, b, ...others] = [1, 2, 3, 4];
// console.log(others);

// const [pizza, Risotto, ...others] = [
//   ...restaurant.mainMenu,
//   ...restaurant.starterMenu,
// ];
// console.log(pizza, Risotto, others);

// const { sat, ...weekdays } = restaurant.openingHours;
// console.log(weekdays);

const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnarby',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};

// const goalsPlayer = [...game.scored];
// for (const item of goalsPlayer) console.log(item);

//challenge 2
// //1.
// for (const [i, player] of game.scored.entries())
//   console.log(`Goal ${i + 1} : ${player}`);

// //2.
// const odds = Object.values(game.odds);
// let average = 0;
// for (const odd of odds) average += odd;
// average /= odds.length;
// console.log(average);

//challenge 1
// //1.
// const [player1, player2] = game.players;
// console.log(player1, player2);

// //2.
// const [gk, ...fieldPlayers] = player1;
// console.log(gk, fieldPlayers);

// //3.
// const allPlayers = [...player1, ...player2];
// console.log(allPlayers);

// //4.
// const players1Final = [...player1, 'Thiago', 'Coutinho', 'Perisic'];
// console.log(players1Final);

// //5.

// const {
//   odds: { team1, x: draw, team2 },
// } = game;

// console.log(team1, draw, team2);

// //6.
// const printGoals = function (...players) {
//   console.log(players);
//   console.log(`${players.length} goals were scored`);
// };
// printGoals(...game.scored);

// //7.
// team1 > team2 && console.log('team 1 is more likely to win');
// team1 < team2 && console.log('team 1 is more likely to win');

// const menu = [...restaurant.mainMenu, restaurant.starterMenu];
// for (const item of menu) console.log(item);

// const fruits = ['Bananas', 'Oranges', 'Apples', 'Mangos'];

// // Destructuring
// let [fruit1, , , fruit2] = fruits;
// console.log(fruit1, fruit2);

// Create an Array
// const numbers = [10, 20, 30, 40, 50, 60, 70];

// // Destructuring
// const [a, b, ...rest] = numbers;
// console.log(a, b, rest);

// const person = {
//   firstName: 'John',
//   lastName: 'Doe',
//   age: 50,
// };

// // Destructuring
// let { lastName, firstName } = person;
// console.log(lastName, firstName);

// // Create a String
// let name = 'W3Schools';

// // Destructuring
// let [a1, a2, a3, a4, a5] = name;
// console.log(a1, a2, a3, a4, a5);

// const numbers1 = [10, 20, 30, 40, 50, 60, 70];
// const [num1, , num2, num3, num4] = numbers1;
// console.log(num1, num2, num3, num4);

//sets

// const orderSet = new Set(['pasta', 'pizza', 'pasta', 'pizza', 'pizza']);
// console.log(orderSet);

// console.log(orderSet.size);

// // console.log(new Set('shravani'));
// // console.log(orderSet.has('pizza'));
// // console.log(orderSet.has('bread'));

// // orderSet.add(' garlic breads');
// // orderSet.add(' garlic breads');
// // orderSet.delete('pizza');
// // console.log(orderSet);
// // orderSet.clear();

// for (const order of orderSet) console.log(order);

//example
// const staff = ['waiter', 'manager', 'waiter', 'owner', 'manager', 'owner'];
// const uniqueStaff = [...new Set(staff)];
// console.log(uniqueStaff);

const italianFoods = new Set([
  'pasta',
  'gnocchi',
  'tomatoes',
  'olive oil',
  'garlic',
  'basil',
]);

const mexicanFoods = new Set([
  'tortillas',
  'beans',
  'rice',
  'tomatoes',
  'avocado',
  'garlic',
]);

// const commonFoods = italianFoods.intersection(mexicanFoods);
// console.log('Intersection:', commonFoods);
// console.log([...commonFoods]);

// const ItalianMaxican = italianFoods.union(mexicanFoods);
// console.log('Union:', ItalianMaxican);

// console.log(...new Set([...ItalianMaxican, ...mexicanFoods]));

// const uniqueItalianFood = italianFoods.difference(mexicanFoods);
// console.log(uniqueItalianFood);

// const uniqueMexi = mexicanFoods.difference(italianFoods);
// console.log(uniqueMexi);

// const uniqueFoodBoth = italianFoods.symmetricDifference(mexicanFoods);
// console.log(uniqueFoodBoth);

// console.log(italianFoods.isDisjointFrom(mexicanFoods));

//maps
// const rest = new Map();
// rest.set('name', 'shravani');
// rest.set(1, 'italy, france');
// console.log(rest.set('bali,indonesia'));

//challenge 3
// const gameEvents = new Map([
//   [17, '⚽ GOAL'],
//   [36, '🔁 Substitution'],
//   [47, '⚽ GOAL'],
//   [61, '🔁 Substitution'],
//   [64, '🔶 Yellow card'],
//   [69, '🔴 Red card'],
//   [70, '🔁 Substitution'],
//   [72, '🔁 Substitution'],
//   [76, '⚽ GOAL'],
//   [80, '⚽ GOAL'],
//   [92, '🔶 Yellow card'],
// ]);

//1.
// const events = [...new Set(gameEvents.values())];
// console.log(events);

// //2.
// gameEvents.delete(64);

// //3.
// console.log(
//   `An event happened, on average, every 9 minutes average, every ${
//     90 / gameEvents.size
//   }minutes`
// );
// const time = [...gameEvents.keys()];
// console.log(time);

// //string methods
// const mystring = 'shravani';
// const convertoupper = mystring.toUpperCase();
// console.log(convertoupper);

// fix passanger name

// const passanger = 'sHravaNI';
// const passangerLower = passanger.toLowerCase();
// const passangerFixed =
//   passangerLower[0].toUpperCase() + passangerLower.slice(1);
// console.log(passangerFixed);

//practice exercise

const checkBegger = function (item) {
  const convert = item.toUpperCase();
  if (convert.includes('gun')) {
    console.log('you are not allowed');
  } else {
    console.log('you are allowed');
  }
};

checkBegger('I am good person i dont have gun');
checkBegger('i have knief');
