var student = {
    firstName: "jane",
    lastName: "Doe",
    age: 18,
    height:170,
    fullName: function(){
        return this.firstName + " " +this.lastName;
    }
};

student.age =19;
student["age"]++;
 var name = student.fullName();

//print

console.log(name);