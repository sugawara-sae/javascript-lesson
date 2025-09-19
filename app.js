//JavaScript を始めてみよう 基礎編（問題）


//Q1 変数
let nickname = '菅原沙恵';
let age = 28;

console.log('私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。');



//Q2 配列
let langueges = ['JavaScript' ,'PHP' , 'Ruby' , 'Python' , 'Go'];

console.log(`私の好きな言語は${langueges[0]}です。次は${langueges[3]}を勉強してみたいです。`);



//Q3 オブジェクト
let user =
{
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};

console.log(user.age);



//Q4 配列 × オブシェクト 
let playerList =
[
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

console.log(playerList[1].favorites[1]);



//Q5 四則演算
console.log((playerList[0].age + playerList[1].age + playerList[2].age) / 3);



//Q6 関数
function sayHello()
{
  console.log('Hello');
}

sayHello();


let sayWorld = function()
{
  console.log('World');
};

sayWorld();



//Q7 メソッド
user.birthday = ('2000-09-27');
user.sayHello = function()
{
  console.log('Hello!');
};

user.sayHello();



//Q8 引数
let calc = {};

calc.add = function(x,y){console.log(x + y);};
calc.add(3,4)

calc.subtract = function(x,y){console.log(x - y);};
calc.subtract(20,10)

calc.multiply = function(x,y){console.log(x * y);};
calc.multiply(7,7)

calc.divide = function(x,y){console.log(x / y);};
calc.divide(25,5)



//Q9 返り値
function remainder(x,y)
{
  return x % y;
}

console.log('5を3で割った余りは' + remainder(5,3) + 'です。');



//Q10 スコープ
// 変数 x は関数 foo のスコープ内で定義されているため、スコープの外で参照しようとするとエラーになる。





// JavaScript を始めてみよう 応用編



// Q1 標準組み込みオブジェクト
for (let i = 0; i <= 9; i++) 
{
    console.log(Math.floor(Math.random() * 10));
}



// Q2 - 1 コールバック関数
let hello = function()
{
  console.log('Hello World!');
}

setTimeout(hello,3000);



// Q2 - 2 コールバック関数
function printName(firstName, formatter)
{
  console.log(formatter(firstName));
}

const addIntro = (name) => '私の名前は' + name + 'です。';
printName('菅原', addIntro);



// Q3 if
let num = -4

if (num > 0)
{
  console.jog('num is greater than 0');
}
else if (num < 0)
{
  console.log('num is less than 0');
}
else
{
  console.log('num is 0');
}



// Q4 for
let numbers = [];

for (let i = 0; i <= 99; i++)
{
  numbers[i] = i;
}

console.log(numbers);



// Q5 for × if
let mixed = [4, '2', 5, '8', '9', 0, 1];

for (let i = 0; i <= 6; i++)
{
  if(typeof mixed[i] ==='number' && mixed[i] % 2 === 0)
  {
    console.log('even');
  }
  else if(typeof mixed[i] ==='number' && mixed[i] % 2 !== 0)
  {
    console.log('odd');
  }
  else
  {
    console.log('not number');
  }
}
