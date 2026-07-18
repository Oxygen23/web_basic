/*class Product{
    constructor(name,price){
        this.name = name
        this.price = price
    }
    displayProduct(){
        console.log(this.name)
        console.log(this.price)
    }
}
new Product("jeans",354).displayProduct()
new Product("shirt",43).displayProduct()
new Product("underware",3994).displayProduct()
new Product("nightdress",2054).displayProduct()
new Product("ballbutton",33323).displayProduct()
//const product1 = new Product("shirt",12.99)
//product1.displayProduct()
*/
class Animal{
    alive = true
    eat(){
        console.log("eat "+this.name)
    }
     sleep(){
        console.log("sleep "+this.name)
    }
}

class Rabbit extends Animal{
    name = 'rabbit'
}
class Fish extends Animal{
    name = "fish"
}
class Hawk extends Animal{
    name = "hawk"

}
new Rabbit().eat()
new Rabbit().sleep()

new Fish().eat()
new Fish().sleep()

new Hawk().eat()
new Hawk().sleep()














