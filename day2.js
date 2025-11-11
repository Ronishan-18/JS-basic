console.log(Number.POSITIVE_INFINITY)
console.log(Number.NEGATIVE_INFINITY)


console.log(Number.EPSILON)

let name="    ronishan"
console.log(name.length)

console.log(Math.round(5.1));
console.log(Math.ceil(6.1));
console.log(Math.floor(7.8));
console.log(Math.trunc(1.8));

let x=20;
console.log(Boolean(20));

let e = 6
let f = 10
console.log(boolean(e>f))
console.log(boolean(e<f))




let customerName = prompt("Enter your name:");
let price = Number(prompt("Enter the product price:"));


let discountPercent = 17.33; 


let discountAmount = (price * discountPercent) / 100;
let TOTAL = price - discountAmount;


console.log("🧾 Receipt");
console.log("Customer: " + customerName.toUpperCase());
console.log("Original Price: LKR " + price.toFixed(2));
console.log("Discount (" + discountPercent + "%): LKR " + discountAmount.toFixed(2));
console.log("Total after discount: LKR " + TOTAL.toFixed(2));


alert(
  "Hello " + customerName + "!\n" +
  "Your total after " + discountPercent + "% discount is LKR " + TOTAL.toFixed(2)
);
