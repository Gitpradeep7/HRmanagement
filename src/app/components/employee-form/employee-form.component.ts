import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent {
  regForm!: FormGroup;
  constructor(private fb: FormBuilder){
    this.regForm = this.fb.group({
      name:['',Validators.required],
      mobile:['',Validators.required],
      department:['',Validators.required],
      gender:['',Validators.required],
      dob:['',Validators.required],
      email:['',Validators.required],
      salary:['',Validators.required],
      password:['',Validators.required]
    })
  }
  department = ['Angular','React','UI/ UX','Testing','Java','Java Testing'];
  addEmp(){
    console.log('form 123',this.regForm.value);
    if(!localStorage.getItem('emplist')){
      localStorage.setItem('emplist',JSON.stringify([this.regForm.value]))
    } else {
      let dataStr = localStorage.getItem('emplist');
      let dataObj = JSON.parse(dataStr!);
      dataObj.push(this.regForm.value);
      localStorage.setItem('emplist',JSON.stringify(dataObj))
      console.log('123 ',dataObj);
    }
  }
}
