"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function filteredUsers(arr) {
    return arr.filter(e => e.age >= 18);
}
const arr = [{ firstName: "Soham", lastName: "Agarwal", age: 20 }, { firstName: "Aarav", lastName: "Agarwal", age: 17 }];
console.log(filteredUsers(arr));
//# sourceMappingURL=index.js.map