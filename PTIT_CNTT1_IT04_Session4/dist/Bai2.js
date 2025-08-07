"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const scores = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
let total = 0;
for (let score of scores) {
    total += score;
}
const avg = total / scores.length;
console.log(avg.toFixed(2));
//# sourceMappingURL=Bai2.js.map