import ArrayBufferConverter, { getBuffer } from '../../js/ArrayBufferConverter';

test('Тест метода load(). Совпадение объектов - sucess', () => {
  const buffer = getBuffer();
  ArrayBufferConverter.load(buffer);
  expect(ArrayBufferConverter.buffer).toEqual(buffer);
});

test('Тест метода toString(). Совпадение строк - sucess', () => {
  const receivedString = ArrayBufferConverter.toString();
  const exampleString = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
  expect(receivedString).toBe(exampleString);
});
