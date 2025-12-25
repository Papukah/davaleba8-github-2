let myName = "Alex";
let myAge = 25;
console.log("starting this thing... hope it works lol");
let user = {
    name: myName,
    age: myAge,
    status: 'learning'
};
console.log("my user obj:", user);
let copy1 = Object.assign({}, user);
let copy2 = structuredClone(user);
console.log("deep copy done:", copy2);

let prices = [10.5, 5.25, 20.0, 100];
console.log("prices list is " + prices);

let sale = prices.map(p => p * 0.5);
console.log("half price results:", sale);
let bigStuff = prices.filter(p => p > 10);
console.log("expensive things:", bigStuff);

let total = prices.reduce((a, b) => a + b, 0);
console.log("total is", total);

let msg = "   I love coding JS   ";
let clean = msg.trim();
console.log(clean.toUpperCase());
let snacks = ["Pizza", "Burger", "Taco"];
snacks.push("Sushi");
console.log("added sushi... finally");

let checkPizza = snacks.includes("Pizza");
console.log("is pizza in there? " + checkPizza);

let num = 1000;
let strNum = num.toString();
console.log("num as string: " + strNum);

let pizza = {
    type: "Cheese",
    slices: 4
};
console.log("i got " + pizza.slices + " slices");
let rand = Math.floor(Math.random() * 10);
console.log("random num is " + rand);

let hi = "Hello";
let loud = hi + "!!!";
console.log(loud);
let items = ["Laptop", "Mouse", "Phone"];
let thing = items.shift();
console.log("grabbed my " + thing);

let grade = Number.parseInt("95 percent");
console.log("grade is", grade);

let isFin = Number.isFinite(55);
console.log("is it finite? " + isFin);

let sliced = "JavaScript".slice(0, 4);
console.log("short word: " + sliced);

let where = items.indexOf("Phone");
console.log("phone index:", where);

let list1 = [1, 5, 8, 20, 50];
let found = list1.find(n => n > 10);
console.log("found big num:", found);

let joined = items.join(" & ");
console.log("my gear: " + joined);

let laugh = "Ha ".repeat(3);
console.log(laugh);

let hex = (255).toString(16);
console.log("color hex: " + hex);

let nanTest = Number.isNaN("abc" * 5);
console.log("is it nan? " + nanTest);

let rev = [1, 2, 3];
rev.reverse();
console.log("backwards:", rev);

let isArr = Array.isArray(rev);
console.log("is array check: " + isArr);

let k = Object.keys(user);
console.log("keys:", k);

let v = Object.values(user);
console.log("values:", v);
let piVal = Math.PI.toFixed(2);
console.log("pi is " + piVal);

let pwr = Math.pow(2, 4);
console.log("2 to 4 is " + pwr);

let srt = Math.sqrt(81);
console.log("sqrt 81: " + srt);
let fix = "I like apples".replace("apples", "grapes");
console.log(fix);

let words = "One Two Three".split(" ");
console.log("words array:", words);

let char = "Beginner".charAt(0);
console.log("first letter: " + char);

let abs = Math.abs(-100);
console.log("abs is", abs);

let up = Math.ceil(4.1);
console.log("ceil:", up);
let down = Math.floor(4.9);
console.log("floor:", down);
let ageCheck = myAge >= 18 ? "Adult" : "Kid";
console.log("status:", ageCheck);
let flat = [1, [2, 3]].flat();
console.log("flat arr:", flat);

let moreFoods = [...snacks, "Pasta"];
console.log("spread foods:", moreFoods);

let entries = Object.entries(pizza);
console.log("entries:", entries);

let max = Math.max(5, 10, 100);
console.log("max is " + max);

let min = Math.min(5, 10, 100);
console.log("min is " + min);
let pad = "7".padStart(3, "0");
console.log("padded num:", pad);

let prec = (10.1234).toPrecision(3);
console.log("prec is", prec);

let starts = "Coding".startsWith("C");
console.log("starts with C? " + starts);

let ends = "Coding".endsWith("g");
console.log("ends with g? " + ends);

let trunc = Math.trunc(15.9);
console.log("trunc:", trunc);

let every = [2, 4, 6].every(n => n % 2 === 0);
console.log("all even?", every);

let some = [1, 2, 3].some(n => n > 2);
console.log("any over 2?", some);

let lastIdx = [1, 2, 3, 2, 1].lastIndexOf(2);
console.log("last 2 index:", lastIdx);

let cp = [10, 20, 30, 40];
cp.copyWithin(0, 2);
console.log("copyWithin:", cp);

let fill = new Array(4).fill("test");
console.log("filled:", fill);
let srted = [10, 5, 8, 1].sort((a, b) => a - b);
console.log("sorted:", srted);

let sl = "Banana".slice(-2);
console.log("last 2:", sl);
let typ = typeof myAge;
console.log("type is", typ);
let nll = null === null;
console.log("null is null: " + nll);

let nested = { a: { b: 1 } };
let deep = structuredClone(nested);
console.log("deep val:", deep.a.b);


let nums2 = [10, 20, 30, 40, 50];
console.log("nums2:", nums2);

let filt = nums2.filter(n => n > 20);
console.log("filtered list:", filt);

let mpped = nums2.map(n => n * 10);
console.log("mapped x10:", mpped);

let has50 = nums2.includes(50);
console.log("got 50? " + has50);
let fnd = nums2.find(n => n === 40);
console.log("found it:", fnd);

let extra = ["Cup", "Pen"];
let longList = snacks.concat(extra);
console.log("big list:", longList);
let poppd = snacks.pop();
console.log("popped item:", poppd);

let unshft = extra.unshift("Paper");
console.log("extra count:", unshft);
let slc = extra.slice(0, 2);
console.log("sliced top 2:", slc);

let splce = [1, 2, 3, 4];
splce.splice(1, 1, 99);
console.log("spliced:", splce);

let tStr = "Learn code now";
let tWords = tStr.split(" ");
console.log("word count:", tWords.length);
let upWords = tWords.map(w => w.toUpperCase());
console.log("loud words:", upWords);

let dash = tWords.join("-");
console.log("dashed:", dash);

let fLet = tStr.charAt(0);
console.log("first letter: " + fLet);

let idx = tStr.indexOf("code");
console.log("code index:", idx);

let repl = tStr.replace("now", "today");
console.log("new str:", repl);

let star = "Cool".padEnd(8, "*");
console.log("star line:", star);

let lo = Math.min(...nums2);
console.log("lowest:", lo);

let hi2 = Math.max(...nums2);
console.log("highest:", hi2);
let bin = (5).toString(2);
console.log("5 in binary", bin);
let flt = Number.parseFloat("10.5abc");
console.log("parsed float:", flt);

let rnd = Math.round(4.5);
console.log("round 4.5:", rnd);
let trnc = Math.trunc(-5.9);
console.log("trunc -5.9:", trnc);

let sq = 5 ** 2;
console.log("5 squared:", sq);

let pets = ["Cat", "Dog"];
let all = [...items, ...pets];
console.log("all items count:", all.length);

let isDog = all.includes("Dog");
console.log("got dog? " + isDog);
let dIdx = all.indexOf("Dog");
console.log("dog idx:", dIdx);

let aSrt = all.sort();
console.log("alpha sort:", aSrt);

let longNames = all.every(i => i.length > 1);
console.log("long names? " + longNames);

let kSome = all.some(i => i.startsWith("K"));
console.log("start with K?", kSome);

let rdc = list1.reduce((x, y) => x + y);
console.log("summing list1:", rdc);

let rdcR = list1.reduceRight((x, y) => x + y);
console.log("summing from right:", rdcR);

let isEmpty = [].length === 0;
console.log("is empty?", isEmpty);

let f2 = [1, [2, [3]]].flat(2);
console.log("flat level 2:", f2);

let ks = Object.keys(copy1);
console.log("copy keys:", ks);

let vs = Object.values(copy1);
console.log("copy values:", vs);

let ents = Object.entries(copy1);
console.log("first entry:", ents[0]);

let frz = { val: 10 };
Object.freeze(frz);
frz.val = 20;
console.log("frozen val is still " + frz.val);

let isFrz = Object.isFrozen(frz);
console.log("is frozen? " + isFrz);

let seal = { a: 1 };
Object.seal(seal);
console.log("is sealed? " + Object.isSealed(seal));

let mrg = Object.assign({}, { x: 1 }, { y: 2 });
console.log("merged x:", mrg.x);

let hOwn = Object.hasOwn(user, "name");
console.log("has name? " + hOwn);

let lastL = "Hello".at(-1);
console.log("last letter: " + lastL);

let secLast = [1, 2, 3].at(-2);
console.log("second last: " + secLast);

let f0 = new Array(3).fill(0);
console.log("zeros:", f0);

let hyp = Math.hypot(6, 8);
console.log("hypot:", hyp);

let sgn = Math.sign(-50);
console.log("sign of -50 is", sgn);

let l2 = Math.log2(16);
console.log("log2 16:", l2);

let cb = Math.cbrt(64);
console.log("croot 64:", cb);

let rplAll = "test test test".replaceAll("test", "win");
console.log("replaced all:", rplAll);

let mtch = "Room 404".match(/\d+/);
console.log("match found:", mtch[0]);

let sub = "Grapes".substring(0, 3);
console.log("sub is " + sub);

let cmp = "b".localeCompare("a");
console.log("compare b/a:", cmp);

let echo = "Yo ".repeat(2);
console.log(echo);

let lFood = moreFoods.findLast(f => f.length > 4);
console.log("last long food:", lFood);

let lIdx = moreFoods.findLastIndex(f => f.length > 4);
console.log("last index food:", lIdx);

let tSpl = [1, 2, 3].toSpliced(0, 1, 10);
console.log("toSpliced:", tSpl);

let tSrt = [3, 1, 2].toSorted();
console.log("toSorted:", tSrt);

let tRev = [1, 2, 3].toReversed();
console.log("toReversed:", tRev);

let wth = [5, 6, 7].with(1, 99);
console.log("array with:", wth);

let fMap = [1, 2].flatMap(x => [x, x * 10]);
console.log("flatMap:", fMap);

let locStr = (1000.5).toLocaleString('fr-FR');
console.log("french num:", locStr);

let safe = Number.isSafeInteger(1234567);
console.log("is safe: " + safe);

let flt2 = Number.parseFloat("2.99");
console.log("float check:", flt2);

let hex2 = (10).toString(16);
console.log("hex 10 is", hex2);

let bin2 = (2).toString(2);
console.log("bin 2 is", bin2);

let allTrue = [true, true].every(t => t);
console.log("all true? " + allTrue);

let popLast = list1.pop();
console.log("last pop:", popLast);

let aa = 10;
let bb = 20;
let cc = aa + bb;
console.log("sum of aa/bb:", cc);

let aString = "Testing things";
let aSlice = aString.slice(0, 5);
console.log("sliced test:", aSlice);

let nFix = 99.99;
console.log("fixed num:", nFix.toFixed(1));

let tempVal = 'random';
console.log(tempVal);

let x1 = 1;
let x2 = 2;
let x3 = x1 + x2;
console.log("x3 is", x3);

let someArr = ["a", "b", "c"];
someArr.forEach(l => {
    console.log("letter:", l);
});

let dummy = "im tired of coding lol";
console.log(dummy);

let isReady = true;
if (isReady) {
    console.log("ready to finish");
}
let colorsList = ["red", "blue"];
colorsList[0] = "green";
console.log(colorsList);
let r1 = Math.round(1.2);
let r2 = Math.round(1.8);
console.log("rounding checks:", r1, r2);

let finText = "the end is coming";
console.log(finText.split(" ").reverse().join(" "));
let checkResult = 50 * 2;
console.log("50 * 2 is", checkResult);

let almost = "almost there...";
console.log(almost);

let lastOne = [9, 8, 7];
let firstOne = lastOne[0];
console.log(firstOne);

let cool = "JS is cool i guess";
console.log(cool);

let cnt = 0;
cnt++;
console.log("count is", cnt);
let finalLog = "I finally finished the lines!!";
console.log(finalLog);
let end = 397;
console.log("Done on line " + end);