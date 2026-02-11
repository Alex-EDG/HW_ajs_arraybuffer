import BaseCharacter from './BaseCharacter';

export default class Daemon extends BaseCharacter {
  constructor(name) {
    super(name);
    this.type = 'Daemon';
  };
};
