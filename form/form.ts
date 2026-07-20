import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../student';
import { Router } from '@angular/router';


@Component({
  selector:'app-form',
  imports:[FormsModule],
  templateUrl:'./form.html',
  styleUrl:'./form.css'
})
export class Form {


student={

name:'',
age:'',
email:'',
city:''

};



constructor(
private service:Student,
private router:Router
){}



submit(){


this.service.addStudent(this.student);


this.router.navigate(['/']);


}



}