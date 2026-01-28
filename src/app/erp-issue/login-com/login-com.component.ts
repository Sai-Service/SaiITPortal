import { Component ,OnInit} from '@angular/core';
import { FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { NgForm } from '@angular/forms'; 
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { ErpIssueService } from '../erp-issue.service';
import { NgModule } from '@angular/core';
import { log } from 'node:console';

export interface CmnLogin{
  userName:string
  password: string;
  loginArray: any[];
}

@Component({
  selector: 'app-login-com',
  templateUrl: './login-com.component.html',
  styleUrl: './login-com.component.css'
})
export class LoginComComponent {
  userName: string;
  password: string;
  loginArray: any[];
  routerLink: any =[];
  
  currentDateList: any = [];
  constructor(private router: Router, private ErpIssueService : ErpIssueService) { }
  ngOnInit(): void {
    $("#wrapper").toggleClass("toggled");
  }

  login() {
   
    if (this.userName == undefined || this.userName == "") {
      alert('Please enter valid Username !');
      return;
    }
    if (this.password == undefined || this.password == "") {
      alert('Please enter valid Password !');
      return;
    }
this.ErpIssueService.login(this.userName, this.password).subscribe((res: any) => {
      console.log('Res', res);
      if (res.code === 200 ) {
        debugger;
        sessionStorage.setItem('orgId', res.obj.orgId);
        sessionStorage.setItem('userName', res.obj.userName);
        sessionStorage.setItem('orgName', res.obj.orgName);
        sessionStorage.setItem('role', res.obj.role);
        sessionStorage.setItem('empName',  res.obj.empName);
        console.log(res.obj)
        alert(res.obj.empName+'---It L')
        // alert(res.obj.userName)
        // this.router.navigate(['./admin/erpIssueModule/userIssueLog']);
        if (res.obj.role=='User'){
            this.router.navigate(['./admin/erpIssueModule/userIssueLog']);
            
          }
          if (res.obj.role=='IT'){
            alert
            ('----WELCOME TO ADMIN PAGE----')
            this.router.navigate(['./admin/erpIssueModule/erpsupport']);
          }
          if (res.obj.role=='ITISSUEUSER'){
          alert
        ('----WELCOME TO ADMIN PAGE----')
          this.router.navigate(['./admin/itLog/teaLog']);
       }
      }
      else{
        alert(res.message)
      }
    })
     
  
  }





}
