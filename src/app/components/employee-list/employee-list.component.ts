import { Component } from '@angular/core';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent {
  isInEdit:boolean = false;
  editData: any;
  department = ['Angular','React','UI/ UX','Testing','Java','Java Testing'];
  tableHead = ['Name','Mobile','Department','Gender','Email','Date Of Birth','Salary','Edit','Delete'];
  tableData:any;

  ngOnInit(){
    let data = localStorage.getItem('emplist');
    this.tableData = JSON.parse(data!);
  }
  edit(data:any){
    this.editData = data;
    this.isInEdit = true;
  }
  submitEdit(data: any){
    let index = this.tableData.findIndex((x:any)=> data.email === x.email);
    this.tableData[index]=data;
    localStorage.setItem('emplist',JSON.stringify(this.tableData));
    this.isInEdit = false;
  }
  deleteData(data:any){
    this.tableData = this.tableData.filter((x:any)=> x.email !== data.email);
    localStorage.setItem('emplist',JSON.stringify(this.tableData));
  }
}
