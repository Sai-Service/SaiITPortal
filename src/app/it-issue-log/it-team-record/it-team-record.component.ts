import { Component } from '@angular/core';
import {  OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { Validators } from '@angular/forms';
import { style } from '@angular/animations';
import { NgModule } from '@angular/core';
import { FormArray } from '@angular/forms';
import { NgForm } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ErpIssueService } from '../../erp-issue/erp-issue.service';
import {ItIssueLogService}  from '../it-issue-log.service'

const MIME_TYPES = {
  pdf: 'application/pdf',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnc.openxmlformats-officedocument.spreadsheetxml.sheet'
};


@Component({
  selector: 'app-it-team-record',
  templateUrl: './it-team-record.component.html',
  styleUrl: './it-team-record.component.css'
})
export class ItTeamRecordComponent {
 itTeamForm:FormGroup;
departmentList:any=[];
moduleList:any=[];
developmentList:any=[];
serverEnviormentList:any=[];
currentStatusList:any=[];
department:string;
ticketNo:string;
issueNo:string;
name:string;
division:string;
module:string;
reportName:string;
formOrReportName:string;
parameter:string;
workDescription:string;
serverEnviorment:string;
currentStatus:string;
toAssign:string;
taskGivenBy:string;
testingDoneBy:string;
testingDate:string;
startDate:Date;
endDate:Date;
 closeResetButton = true;
dataDisplay: any;
progress = 0;
isDisabled = false;

 constructor(private fb: FormBuilder, private router: Router, private service: ErpIssueService, private itTeamSer:ItIssueLogService) {
    this.itTeamForm = fb.group({
    department:[],
    ticketNo:[],
    issueNo:[],
    name:[],
    division:[],
    module:[],
    reportName:[],
    formOrReportName:[],
    parameter:[],
    workDescription:[],
    serverEnviorment:[],
    currentStatus:[],
    toAssign:[],
    taskGivenBy:[],
    testingDoneBy:[],
    testingDate:[],
    startDate:[],
    endDate:[],
    developmentType:[],
    })
  }

 ngOnInit(): void {
    $("#wrapper").toggleClass("toggled");
    this.itTeamForm.patchValue({attribute5:sessionStorage.getItem('orgName')});
    this.itTeamForm.patchValue({ouId:sessionStorage.getItem('orgId')});
    this.itTeamForm.patchValue({createdBy:sessionStorage.getItem('userName'),
                                ticketNo:sessionStorage.getItem('userName'),
                                name:sessionStorage.getItem('empName')});
    this.itTeamForm.patchValue({assignTo:'SUPPORT'});


      this.itTeamSer.itTeamDept()
    .subscribe( 
      data => { 
        this.departmentList = data.obj;  
      }
    )


     this.itTeamSer.moduleFn()
    .subscribe( 
      data => { 
        this.moduleList = data.obj;
      }
    )

      this.itTeamSer.developmentTyFn()
    .subscribe( 
      data => { 
        this.developmentList = data.obj;
      }
    )
    
  this.itTeamSer.serverEnviormentFn()
    .subscribe( 
      data => { 
        this.serverEnviormentList = data.obj;
      }
    )
    
      this.itTeamSer.currentStatusFn()
    .subscribe( 
      data => { 
        this.currentStatusList = data.obj;
      }
    )
 }


 

   get f() { return this.itTeamForm.controls; }
  itTeamFrm(itTeamForm: any) { }


createIssue(){
      this.closeResetButton = false;
    this.progress = 0;
    this.dataDisplay = 'Order Save in progress....Do not refresh the Page';
    this.isDisabled = true;
    let jsonData = this.itTeamForm.getRawValue();
     this.itTeamSer.SaveCounterSaleOrder(jsonData).subscribe((res: any) => {
        if (res.code === 200) {
          this.isDisabled = true;
          this.dataDisplay = ''
          this.closeResetButton = true;
        }
        else if (res.code === 400){
          alert(res.message + '----' + res.obj);
            this.closeResetButton = true;
            this.dataDisplay = ''
            this.isDisabled = false;
        }
      }
  
    )  
}

}
