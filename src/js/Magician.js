import BaseCharacter from './BaseCharacter';

export default class Magician extends BaseCharacter {
  constructor(name) {
    super(name);
    this.type = 'Magician';
  };
};
