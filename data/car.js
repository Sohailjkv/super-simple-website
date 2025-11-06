class Car{
  #brand;
  #model;
  #speed = 0;
  #isTrunkOpen;

  constructor({brand, model}){
    this.#brand= brand;
    this.#model= model;
    this.#isTrunkOpen= false;
  }

  getBrand(){
    return this.#brand;
  }
  getModel(){
    return this.#model;
  }

  getSpeed(){
    return this.#speed;
  }
  setSpeed(speed){
    if(0 >= (this.#speed+speed)){
      this.#speed = 0; 
    }
    else if((this.#speed+speed) > 200){
      this.#speed = 200;
    }
    else{
      this.#speed += speed;
    }
    return this.#speed;
  }

  go(){
    if(!this.#isTrunkOpen){
      this.setSpeed(5);
    }
  }

  brake(){
    this.setSpeed(-5);
  }

  openTrunk(){
    if(this.getSpeed()===0){
      this.#isTrunkOpen = true;
    }
  }

  closeTrunk(){
    this.#isTrunkOpen = false;
  }

  displayInfo(){
    let isTrunkOpen;
    if(this.#isTrunkOpen){
      isTrunkOpen = 'Open';
    } else{
      isTrunkOpen = 'Closed'
    }
    console.log(`${this.getBrand()} ${this.getModel()}, Speed: ${this.getSpeed()} km/h trunk is ${isTrunkOpen}`);
  }
}

class RaceCar extends Car{
  accelaration = 0;

  go(){
    this.setSpeed(this.accelaration);
  }
  openTrunk(){}
  closeTrunk(){}

  constructor({brand, model, accelaration}){
    super({brand, model});
    this.accelaration= accelaration;
  }

  displayInfo(){
    console.log(`${this.getBrand()} ${this.getModel()}, Speed: ${this.getSpeed()} km/h`);
  }

  
}

const cars = [
  {brand: 'Toyota', model: 'corolla'},
  {brand: 'Tesla', model: 'Model 3'},
  {brand: 'McLaren', model: 'F1', accelaration: 20, type:'raceCar'}
].map((specs) => {
  if(specs.type==='raceCar'){
    return new RaceCar(specs);
  }
  return new Car(specs);
});

cars.forEach((car) => {
  console.log(car);
  car.displayInfo();
});



/*checks go and break methods
car1.go();car1.go();car1.go();car1.go();car1.go();
car2.go();car2.go();car2.go();car2.go();car2.go();car2.go();car2.go();
car1.brake();car1.brake();car1.brake();car1.brake();
car2.brake();car2.brake();car2.brake();car2.brake();
*/

/* checks openTrunk and closeTrunk method
car1.openTrunk();car1.go();car1.closeTrunk();car1.go();car1.go();car1.go();
car2.go();car2.openTrunk(); 
*/

cars[2].openTrunk();cars[2].go();cars[2].closeTrunk();cars[2].go();cars[2].go();cars[2].go();cars[2].brake();

cars[0].displayInfo();
cars[1].displayInfo();
cars[2].displayInfo();