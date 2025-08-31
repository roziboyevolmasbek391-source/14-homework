class Box {
    constructor(length, width, height){
        this.length = length;
        this.width = width;
        this.height = height;
    }


    getVolume() {
        return this.length * this.width * this.height;
    }
}

function totalVolume(...boxes) {
    return boxes.reduce((sum,box) => sum + box.getVolume(),0);
}

const box1 = new Box(2, 3, 4);
const box2 = new Box(1, 2, 3);
const box3 = new Box(5, 5, 5);

console.log("Box1 hajmu:", box1.getVolume());
console.log("box2 hajmu:", box2.getVolume());
console.log("box3 hajmu:", box3.getVolume());

console.log("Umumiy hajm:", totalVolume(box1,box2,box3));
