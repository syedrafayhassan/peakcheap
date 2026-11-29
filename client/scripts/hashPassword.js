import bcrypt from "bcryptjs";


const hash = bcrypt.hashSync("@superMario$%^$%", 12);

console.log("HASH:", hash);
console.log("LENGTH:", hash.length);
// console.log("TEST:", bcrypt.compareSync(password, hash));