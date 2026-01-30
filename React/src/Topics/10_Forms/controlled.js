
//    let name1= "username";

// let obj = {
//     username: "johnson",
//     name1: "I am the literal name property"
// };

 // PROBLEM 1: Literal Access
// console.log(obj.name); 
 // Output: "I am the literal name property"
// It ignores the variable 'name' and looks for the key "name".

// PROBLEM 2: Variable Access
// console.log(obj[name1]); 
// Output: "johnson"
// It evaluates the variable 'name' (which is "username") and looks for obj["username"].