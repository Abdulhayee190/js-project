let length = 10;
let width = 5;

let area = length * width;
let perimeter = 2 * (length + width);

let result = {
    shape: "Rectangle",
    area: area,
    perimeter: perimeter
};

console.log(JSON.stringify(result, null, 2));