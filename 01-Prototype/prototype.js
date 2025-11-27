//Object Literal
// const person1 ={
//     name:"İpek",
//     age:27,
//     langs:["C#","Python","JavaScript","React","Java"],
//     showInfos: function(){
//         console.log(`İsim: ${this.name} Yaş: ${this.age}`);
//     }
// }

// const person2={
//     name:"Cem",
//     age:30,
//     langs:["C++","JavaScript","Go","Dart","Flutter"],
//     showInfos: function(){
//         console.log(`İsim: ${this.name} Yaş: ${this.age}`);
//     }
// }
// console.log(person1);
// console.log(person2);   

//Object Constructor Yapıcı Function ismi pascal case yani ilk harfi büyük olacak
function Person(name,age,langs){
    this.name=name;
    this.age=age;
    this.langs=langs;
    this.showInfos=function(){
        console.log(`İsim: ${this.name} Yaş: ${this.age}`);
    }
}
const person3=new Person("Ayşe",25,["HTML","CSS","JavaScript"]);
const person4=new Person("Fatma",28,["Python","Django","JavaScript"]);
// console.log(person3);
// console.log(person4);

//Prototype

Person.prototype.showInfos=function(){
    console.log(this.name,this.age,this.langs); 
};
// person3.showInfos();
// person4.showInfos();

// Prototype kalıtım (inheritance)
function Employee(name,age,langs,maas) {
    Person.call(this,name,age,langs); //Person'ın constructor'ını çağırdım
    this.maas=maas;
}



//Prototype Tabanlı Kalıtım
Employee.prototype=Object.create(Person.prototype);
 //Person'ın prototype'ını Employee'in prototype'ı yaptım

//  Employee.prototype.showInfos=function() {
//     console.log(this.name,this.age,this.langs,this.maas);
// }

const emp1=new Employee("Zehra",45,["Java","Spring","JavaScript"],45000);
console.log(emp1); 
emp1.showInfos();

