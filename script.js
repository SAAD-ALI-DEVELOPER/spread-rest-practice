let employee = {
    name: "Ali",
    age: 25,
    position: "Full Stack Developer",
    salary: 120000,
    city: "Karachi",
    skills: ["HTML", "CSS", "JavaScript","React","NodeJs","ExpressJs","MongoDb"]
};

// Object destructuring //

// let {name , age , position} = employee;
// console.log(name,age,position);



 // Rest with object destructuring //

//  let {name: employeeName , ...otherdetails} = employee;
//  console.log(employeeName);
//  console.log(otherdetails);
 


//  Spread: Copy and update employee //

// let updatedEmployee = {
//     ...employee,
//     position: "AI Engineer",
//     experience: "3 Years +"
// };

// console.log("updatedEmployee ==>", updatedEmployee);
 



//   Array destructuring  //

// let {firstSkill,...remainingskills} = employee.skills;
// console.log(remainingskills);




// Spread: Add new skills //

// let newSkills = [...employee.skills, "Python", "GenAi"];
// console.log("newSKills ===>", newSkills);



// Rest: Calculate total expenses //

function CalculateTotalExpenses(...expenses) {
    return expenses.reduce ((total,expenses) => total + expenses, 0);
}

console.log(CalculateTotalExpenses(10000,2000,5000));
