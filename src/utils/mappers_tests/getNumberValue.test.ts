import { getNumberValue } from "@/utils/mappers/getNumberValue";

test('Ожидаю число 123', () => {
  expect(getNumberValue('123')).toBe(123);
});

test('Если переданное значение не содержит чисел, результат = 0', () => {
  expect(getNumberValue('Нечисловое значение')).toBe(0);
});
