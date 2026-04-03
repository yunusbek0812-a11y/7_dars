// uyga vazifa 
class Person {
  constructor(name,age ){
    this.name = name
    this.age = age 
  }
  greet(){
    return `Salom, mening ismim ${this.name} va men ${this.age} yoshdamn`
  }
}

let p = new Person("Behruz",16)

// console.log(p.greet());

class BankAccount {
  constructor(balance){
    this.balance = balance
  }
  deposit(amount){
    this.balance = amount
  }
  withdraw(amount){
if (this.balance >+ amount){

}else{
  // console.log("Hisobda mablag yetarli emas");
  
}
  }
}
let acc = new BankAccount(100);
acc.deposit(50);
acc.withdraw(200);
// console.log(acc.balance);

// 3-masala
class Rectangle {
  constructor(width,height){
    this.width = width
    this.height = height
  }
  area(){
    return this.width * this.height
  }
  perimeter(){
    return 2 * (this.width + this.height)
  }
}

let r = new Rectangle(5,10)
// console.log(r.area());
// console.log(r.perimeter());

// 4-masala 
class Student{
  constructor(name, id,grades){
    this.name = name
    this.id = id 
    this.grades = grades
  }
calculateAverage(){
  let sum = 0
   for (let g of this.grades) sum += g;
    return sum / this.grades.length;
}
}
let st = new Student("Behruz", 1, [5, 4, 5]);

// console.log(st.calculateAverage());

// 5-masala
class Clock {
  displayTime(){
    const now = new Date()
    // console.log(now.toLocaleTimeString());
  }
    start() {
    setInterval(() => this.displayTime(), 1000);
  }
}
let clock = new Clock()
clock.start()

// 6-masala 
class Employee {
  constructor(name,position,salary){
    this.name = name 
    this.position = position
    this.salary =salary
  }
  giveRaise(percentage){
    this.salary += this.salary * (percentage / 100)
  }
}

let emp = new Employee("Behruz", "Manager", 1000);
emp.giveRaise(10);
// console.log(emp.salary);

// 7-masala
class Order {
  constructor(){
    this.items = []
  }
  addItem(item,quantity){
    this.items.push({item,quantity})
  }
  removeItem(item){
    this.items = this.items.filter(i => i.item !== item)
  }
   calculateTotal() {
    let total = 0;
    for (let i of this.items) {
      total += i.quantity;
    }
    return total;
}
}
let order = new Order();
order.addItem("Olma", 3);
order.addItem("Banana", 2);
order.removeItem("Olma");
// console.log(order.calculateTotal());

// 8-masala 
class Calculator{
  add(a,b){
    return a + b
  }
  subtract (a, b){
    return a - b
  }
  multiply(a,b){
    return a * b
  }
  divide(a,b){
    return a / b
  }
}
let calc = new Calculator()
// console.log(calc.add(5,3));

// 9-masala
class Stack {
  constructor() {
    this.items = [];
  }

  push(value) {
    this.items.push(value);
  }

  pop() {
    return this.items.pop();
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

let s = new Stack();
s.push(10);
s.push(20);
// console.log(s.pop());
// console.log(s.isEmpty());











