import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ItTeamRecordComponent } from './it-team-record/it-team-record.component';


const routes: Routes = [
  {path:'teaLog',component:ItTeamRecordComponent},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ItIssueLogRoutingModule { }
