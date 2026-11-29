function checkStringLength(textToValidate, maxLength) {
  return textToValidate.length <= maxLength;
}

// Строка короче 20 символов
console.log(checkStringLength('проверяемая строка', 20)); // true
// Длина строки ровно 18 символов
console.log(checkStringLength('проверяемая строка', 18)); // true
// Строка длиннее 10 символов
console.log(checkStringLength('проверяемая строка', 10)); // false
console.log('');


function checkStringPalindrom(string) {
  const cleaned = string.replaceAll(' ', '').toLowerCase();
  const reversed = cleaned.split('').reverse().join('');

  return cleaned === reversed;
}

// Строка является палиндромом
console.log(checkStringPalindrom('топот')); // true
// Несмотря на разный регистр, тоже палиндром
console.log(checkStringPalindrom('ДовОд')); // true
// Это не палиндром
console.log(checkStringPalindrom('Кекс'));  // false
// Это палиндром
console.log(checkStringPalindrom('Лёша на полке клопа нашёл ')); // true
console.log('');


function stringToNumbers(string) {
  if (Number.isFinite(string)) {
    let cleanNumber = string.toString().replace('.', '').replace(',', '').replace(' ', ''); // убираем точки, запятые и пробелы
    return Math.abs(parseInt(cleanNumber, 10));
  }
  let result = string.split('').filter((char) => !Number.isNaN(parseInt(char, 10))).join('');
  return result.length > 0 ? Math.abs(parseInt(result, 10)) : NaN;
};

console.log(stringToNumbers('2023 год'));            // 2023
console.log(stringToNumbers('ECMAScript 2022'));     // 2022
console.log(stringToNumbers('1 кефир, 0.5 батона')); // 105
console.log(stringToNumbers('агент 007'));           // 7
console.log(stringToNumbers('а я томат'));           // NaN
console.log(stringToNumbers(2023)); // 2023
console.log(stringToNumbers(-1));   // 1
console.log(stringToNumbers(1.5));  // 15
