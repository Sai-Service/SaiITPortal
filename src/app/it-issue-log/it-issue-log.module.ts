import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ItIssueLogRoutingModule } from './it-issue-log-routing.module';
import { ItTeamRecordComponent } from './it-team-record/it-team-record.component';
import { ReactiveFormsModule,FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    ItTeamRecordComponent,

  ],
  imports: [
    CommonModule,
    ItIssueLogRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class ItIssueLogModule { }
