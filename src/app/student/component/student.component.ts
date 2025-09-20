import { Component, OnInit } from '@angular/core';
import { Student } from 'src/app/shared/model/student';
import { StudentService } from '../service/student.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css'],
})
export class StudentComponent implements OnInit{
  public studentList: Student[]; // model from shared folder
  // to disable compiler checking add "strictPropertyInitialization": false in tsconfig.json
   isUserAdmin:boolean=false;

   searchText:string='';
  ngOnInit() {
    this.showAllStudents();
  }

  constructor(
    // injecting using constructor
    private router: Router,
    private studentService: StudentService
  ) {
    //this.studentList = [];
   }

onInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.searchText = inputElement.value;
  }

  searchStudentById() {
    alert('You typed: ' + this.searchText);
  }


  showAllStudents() {
    console.log("get all students is called" + this.studentList)
    // when you get the data, add to the studentList
    this.studentService.showAllStudentsService().subscribe((student) => {
      this.studentList = student;// 
    });
  }
// actions
deleteStudent(){
  alert("to be implemented soon")
}
updateStudent(){  alert("to be implemented soon")}
showDetailStudent(){}
// navigation
start = 0;
end = 10;

next() {
  this.start += 10;
  this.end += 10;
}

prev() {
  if (this.start > 0) {
    this.start -= 10;
    this.end -= 10;
  }
}
}
