interface User {
	firstName: string;
	lastName: string;
	age: number;
}
function filteredUsers(arr: User[]) : User[] {
   return arr.filter(e => e.age >= 18);
}

const arr: User[]= [{firstName:"Soham", lastName:"Agarwal", age:20},{firstName:"Aarav",lastName:"Agarwal",age:17}];
console.log(filteredUsers(arr));