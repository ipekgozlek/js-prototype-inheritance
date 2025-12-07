class Person {
    constructor(name, age, langs) {
        this.name = name;
        this.age = age;
        this.langs = langs;
    }   
    bilgileriGoster= function() {
        console.log(this.name, this.age, this.langs);
    };
}
const person1 = new Person("İpek", 30, ["JavaScript", "Python"]);
const person2 = new Person("Cem", 25, ["Java", "C++"]);
console.log(person1);
console.log(person2);
person1.bilgileriGoster();
person2.bilgileriGoster();


// class Matematik {
//     static cube(x) {
//     return x * x * x;
// }
// }
//     console.log(Matematik.cube(3)); 

    //Inheritance (Kalıtım) Örneği
    class Employee extends Person {
        constructor(name, age, langs, salary) {
            super(name, age, langs); // Super Person sınıfının constructor'ını çağırır
            this.salary = salary;
        }
    }
    const employee1 = new Employee("Ayşe", 28, ["Ruby", "Go"], 5000);
    console.log(employee1);
    employee1.bilgileriGoster();
    console.log("Maaş:", employee1.salary);