// Практика. Часть 1

const myFavoriteFilm = {
    name: 'Невидимый гость',
    "release date": 2016,
    director: 'Ориол Паоло',
    country: 'Испания'
}

myFavoriteFilm.revenue = '$28,9 млн';

myFavoriteFilm.getFilmName = function getFilmName() {
    return myFavoriteFilm.name;
}

delete myFavoriteFilm["release date"];

console.log(`Мой любимый фильм - ${myFavoriteFilm.name}`);
//console.log(myFavoriteFilm.getFilmName());

console.log(myFavoriteFilm);


// Практика. Часть 2

// Задача 1

const randomFunc = function (min, max) {
    if (max<min) {
        return -1;
    }   

    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const min = 2;
const max = 15;

const randNumber = randomFunc(min,max);

if (randNumber===-1) {
    console.log('Неверно введен диапазон');
}
else {
    console.log(`Мое случайное число - ${randNumber}`);
}
    

// Задача 2

function isLetter(ch) {
  return ch.toLowerCase() !== ch.toUpperCase();
}

const isUppercaseElem = function (str, n) {
    if (!isLetter(str[n])) return -1;

    if (str[n]===str[n].toUpperCase()) {
        return true;
    }   
    else return false;
}

const str = 'ПриВет, Даша!';
const n = 8;

const isUpElem = isUppercaseElem(str,n);
if (isUpElem===-1) console.log('Это не буква!');
if (isUpElem&&(isUpElem!==-1)) console.log('Символ записан в верхнем регистре.');
if (!isUpElem) console.log('Символ записан НЕ в верхнем регистре.');


// Задача 3

const str = 'Костюм';
const find = 'юм';
const replace = 'ь';
