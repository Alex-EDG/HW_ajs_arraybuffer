import Daemon from '../../js/Daemon';
import Magician from '../../js/Magician';

const dataList = [
  ['Проверка влияния дистанции(1) на силу атаки', 1, 100, false, 100],
  ['Проверка влияния дурмана(false) на силу атаки', 2, 100, false, 90],
  ['Проверка влияния дурмана(true) на силу атаки', 2, 100, true, 85],
  ['Атака должна быть >= 0', 3, 5, true, 0]
];

test.each(dataList)('%s, для Daemon', (testDescription, distanceValue, attackValue, isStoned, expected) => {

  const daemon = new Daemon();
  //daemon.distance = distanceValue;
  daemon.attack = attackValue;
  daemon.stoned = isStoned;
  const received = daemon.attack;
  expect(received(distanceValue)).toEqual(expected);
});

test.each(dataList)('%s, для Magician', (testDescription, distanceValue, attackValue, isStoned, expected) => {

  const magician = new Magician();
  //magician.distance = distanceValue;
  magician.attack = attackValue;
  magician.stoned = isStoned;
  const received = magician.attack;
  expect(received(distanceValue)).toEqual(expected);
});

// Тесты для Вариант 2

// const dataList = [
//   ['Проверка влияния дистанции(0) на силу атаки', 0, 100, false, 100],
//   ['Проверка влияния дурмана(false) на силу атаки', 2, 100, false, 90],
//   ['Атака должна быть >= 0', 3, 5, true, 0]
// ];

// test.each(dataList)('%s, для Daemon', (testDescription, distance, attack, isStoned, expected) => {

//   const daemon = new Daemon();
//   daemon.distance = distance;
//   daemon.attack = attack;
//   daemon.isStoned = isStoned;
//   daemon.getAttack();
//   expect(daemon.attack).toBe(expected);
// });

// test.each(dataList)('%s, для Magician', (testDescription, distance, attack, isStoned, expected) => {

//   const magician = new Magician();
//   magician.distance = distance;
//   magician.attack = attack;
//   magician.isStoned = isStoned;
//   magician.getAttack();
//   expect(magician.attack).toBe(expected);
// });

// test('Метод setAttack должен установливать значение атаки', () => {
//   const magician = new Magician();
//   magician.setAttack(75);
//   expect(magician.attack).toBe(75);
// });

// test('Метод getStoned должен вернуть значение влияния дурмана', () => {
//   const magician = new Magician();
//   magician.setStoned(false);
//   expect(magician.getStoned()).toBe(false);
// });

// test('Метод setStoned должен установливать влияние дурмана', () => {
//   const magician = new Magician();
//   magician.setStoned(true);
//   expect(magician.isStoned).toBe(true);
// });
