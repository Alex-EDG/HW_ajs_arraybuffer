export default class BaseCharacter {
  constructor(name) {
    this.name = name;
    this.attackValue = 100;
    this.isStoned = false;
  };

  get attack() {
    return (distance) => {
      let attack = this.attackValue - 10 * (distance - 1);
      if (this.stoned) {
        attack -= Math.log2(distance) * 5;
      };
      return Math.round(attack) > 0 ? Math.round(attack) : 0;
    };
  };

  set attack(value) {
    this.attackValue = value;
  };

  get stoned() {
    return this.isStoned;
  };

  set stoned(value) {
    this.isStoned = value;
  };
};

// Вариант 2

// export default class BaseCharacter {
//   constructor(name) {
//     this.name = name;
//     this.distance = 1;
//     this.attack = 100;
//     this.isStoned = false;
//   };

//   getAttack() {
//     if (this.distance === 0) {
//       return;
//     };

//     this.attack -= 10 * (this.distance - 1);

//     if (this.isStoned === true) {
//       this.attack = Math.round(this.attack - Math.log2(this.distance) * 5);
//     };

//     if (this.attack < 0) {
//       this.attack = 0;
//     };
//   };

//   setAttack(attack) {
//     this.attack = attack;
//   };

//   getStoned() {
//     return this.isStoned;
//   };

//   setStoned(isStoned) {
//     this.isStoned = isStoned;
//   };
// };
