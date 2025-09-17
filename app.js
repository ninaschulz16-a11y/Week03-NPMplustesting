//the bellow method of importing packages is a bit outdated. This is common js import. We will use es6 import on the rest of the course.
//const cowsay = require("cowsay");
// saying give me the cowsay function from the package

console.log('Hello!')
// we can run our code by typing 'node filename.js'
// npx cowsay (message) - execute the cowsay package!
console.log(cowsay)
/*
say: [Function (anonymous)],
  think: [Function (anonymous)],
  list: [Function (anonymous)]
*/
const output = cowsay.say({
    text : "Keep going champ! You are getting it!",
    e : "^^",
    T : "U "
});

console.log(output)
