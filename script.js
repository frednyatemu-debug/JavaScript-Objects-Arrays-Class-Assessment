//
// PART 1: OBJECTS

// Create a student object with name, age, course, score and isRegistered
const student = {
  name: "Fredrick",
  age: 25,
  course: "Software Development",
  score: 72,
  isRegistered: true
};

// Print name
console.log("Student Name:", student.name);

// Print course
console.log("Student Course:", student.course);

// Print all details
console.log("Student Details:", student);

// Print Passed/Failed based on score >= 50
if (student.score >= 50) {
  console.log("Result: Passed");
} else {
  console.log("Result: Failed");
}

//PART 2: ARRAYS

// Create an array of five student names
let studentNames = ["Alice", "Brian", "Carol", "David", "Emma"];

// Print array
console.log("Student Names Array:", studentNames);

// Print first and last
console.log("First Student:", studentNames[0]);
console.log("Last Student:", studentNames[studentNames.length - 1]);

// Add one student (using push to add to the end)
studentNames.push("Fiona");
console.log("Array after adding a student:", studentNames);

// Remove first (using shift to remove from the beginning)
studentNames.shift();
console.log("Array after removing first student:", studentNames);

// Print updated array
console.log("Updated Student Names Array:", studentNames);

// Loop through all names
console.log("Looping through all names:");
for (let i = 0; i < studentNames.length; i++) {
  console.log(studentNames[i]);
}


// PART 3: ARRAYS OF OBJECTS

// Create an array of student objects with name and score
let studentsList = [
  { name: "Alice", score: 85 },
  { name: "Brian", score: 45 },
  { name: "Carol", score: 60 },
  { name: "David", score: 30 },
  { name: "Emma", score: 90 }
];

// Loop and display Name, Score and Pass/Fail
console.log("Student Results:");
for (let i = 0; i < studentsList.length; i++) {
  const current = studentsList[i];
  const result = current.score >= 50 ? "Pass" : "Fail";
  console.log(`Name: ${current.name}, Score: ${current.score}, Result: ${result}`);
}


// PART 4: CLASSES

// Create a Student class with properties name, age, course and score
class Student {
  constructor(name, age, course, score) {
    this.name = name;
    this.age = age;
    this.course = course;
    this.score = score;
  }

  // introduce() prints a greeting using the student's name
  introduce() {
    console.log(`Hello ${this.name}!`);
  }

  // checkResult() prints "pass" if score >= 50, else "fail"
  checkResult() {
    if (this.score >= 50) {
      console.log("pass");
    } else {
      console.log("fail");
    }
  }
}

// Create three Student objects
const student1 = new Student("Grace", 22, "Web Development", 78);
const student2 = new Student("Henry", 24, "Data Science", 40);
const student3 = new Student("Ivy", 21, "UX Design", 55);

//Call both methods for each object
console.log("Calling methods for Student 1:");
student1.introduce();
student1.checkResult();

console.log("Calling methods for Student 2:");
student2.introduce();
student2.checkResult();

console.log("Calling methods for Student 3:");
student3.introduce();
student3.checkResult();