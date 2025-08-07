// class CircleBox {
//   constructor(selector) {
//     this.$el = document.querySelector(selector);
//   }

//   hide() {
//     this.$el.style.display = "none";
//   }

//   show() {
//     this.$el.style.display = "block";
//   }
// }

// class CircleItem extends CircleBox {
//   constructor(options) {
//     super(options.selector);
//     this.$el.style.width = options.size + "px";
//     this.$el.style.height = options.size + "px";
//     this.$el.style.borderRadius = "50%";
//     this.$el.style.background = options.color;
//   }
// }

// const CircleRed = new CircleItem({
//   selector: "#circleRed",
//   color: "red",
//   size: 50,
// });

// const CircleGreen = new CircleItem({
//   selector: "#circleGreen",
//   color: "green",
//   size: 80,
// });

// const CircleBlack = new CircleItem({
//   selector: "#circleBlack",
//   color: "black",
//   size: 30,
// });

// function Car(name, color) {
//   this.name = name;
//   this.color = color;
// }

// Car.prototype.message = function () {
//   console.log(`${this.name} is ${this.color} color`);
// };

// Car.prototype.start = function () {
//   console.log(`${this.name} is start!!!`);
// };

// const BMW = new Car("bmw", "red");
// const opel = new Car("opel", "green");

// let message = {
//   messageHello() {
//     console.log(`Hello, ${this.name}`);
//   },

//   messageBey() {
//     console.log(`Bye, ${this.name}`);
//   },
// };

// class User {
//   constructor(name) {
//     this.name = name;
//   }
// }

// Object.assign(User.prototype, message);

// new User("Іван").messageHello();

//////////////////////////////////////////////////////////////////////////// ES6

// 2

// const od1 = {
//   p1: 'test',
//   p2: function () {
//     console.log(this.p1);
//   },
// };

// const od2 = {
//   p1: 'test',
//   p2: () => {
//     console.log(this.p1);
//   },
// };

// od1.p2();
// od2.p2();

// od2.p2 = () => {
//   console.log(this.p1);
// };

///////

// 5
// const a = 1,
//   b = 2;

// const obj = {
//   a: a,
//   b,
//   myMethod() {
//     return this.a + this.b;
//   },
//   ['1' + 2]: a,
// };

// console.log('Enhanced Object Literals:', obj.myMethod());
// obj;

// 6

// const { a: first, b: second } = obj;
// console.log('Destructuring:', first, second);

// const arr = [1, 2, 3];
// const [one, two, three] = arr;
// console.log('Array Destructuring', one, two, three);

///////

// 7

// const person = {
//   a: 'John',
//  b: 'Wick',
// };

// const funcNew = ({ a: name1, b: lastName1, age = 20 }) => {
//   console.log('Destructuring', name1, lastName1, age);
// };
// funcNew(person);

///////
// 8

// function sum(...numbers) {
//   return numbers.reduce((acc, num) => acc + num, 0);
// }
// console.log('Rest Parameter Sum', sum(1, 2, 3, 4));
// console.log(numbers); // Homework: This line will cause an error because 'numbers' is not defined in this scope.
// Removed the console.log for 'numbers' as it is not defined in this context.
// The rest parameter 'numbers' is only available within the 'sum' function.
// console.log('Numbers inside sum:', numbers); // This line is also removed as it was not part of the original request.
// The rest parameter 'numbers' is only accessible within the function where it is defined.
// console.log('Rest Parameter Sum', sum(1, 2, 3, 4)); // This line is kept to demonstrate the use of the rest parameter in the 'sum' function.
// console.log('Numbers inside sum:', numbers); // This line is removed as 'numbers' // is not defined outside the 'sum' function.

///////

// 22
// const person = {
//   a: 'John',
//   b: 'Wick',
// };
// console.log('Objects enteries', Object.entries(person));
// console.log('Objects values', Object.values(person));
// console.log('Objects keys', Object.keys(person));
