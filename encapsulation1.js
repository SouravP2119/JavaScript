class studentDetails{
	
	setStudentDetails(name, id, email){
		this.name = name;
		this.id = id;
		this.email = email;
	}
	
	get studentName(){
		return this.name;
	}
	get studentId(){
		return this.id;
	}
	get studentEmail(){
		return this.email;
	}
}

let student1 = new studentDetails();
student1.setStudentDetails("Sourav", 1, "sourav@example.com");
console.log(student1.studentName);
console.log(student1.studentId);
console.log(student1.studentEmail);