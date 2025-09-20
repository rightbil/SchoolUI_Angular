import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { throwError } from 'rxjs';
import { Observable } from 'rxjs/internal/Observable';
import { catchError } from 'rxjs/operators';
import { Student } from 'src/app/shared/model/student';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  // private apiUrl = API_URL_RL + 'student/fetchAllStudents';
  //private http: HttpClient = new HttpClient();
  private BASE_URL = 'http://localhost:8081';
  private showAllStudentsApiUrl = this.BASE_URL + '/showAllStudents';
   private findStudentByIdApiUrl = this.BASE_URL + '/findStudentById'; 
   private addNewStudentApiUrl = this.BASE_URL + '/addNewStudent'; 
   private deleteStudentByIdApiUrl = this.BASE_URL + '/showdeleteStudentById';
      private updateStudentByIdApiUrl = this.BASE_URL + '/updateStudentById';
  constructor(private http: HttpClient) {}

  showAllStudentsService(): Observable<any> { // return is observable of any
    return this.http
      .get<any>(`${this.showAllStudentsApiUrl}`) //get b/c getAllStudents is a get method
      .pipe(catchError(this.handleError));
  }

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(error.message || error);
  }

  getAll(): Observable<Student[]> {
    return this.http.get<Student[]>(this.showAllStudentsApiUrl);
  }

  save(student: Student): Observable<Student> {
    return this.http.post<Student>(this.showAllStudentsApiUrl, student);
  }

}
