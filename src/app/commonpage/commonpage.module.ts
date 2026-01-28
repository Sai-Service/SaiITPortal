import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CommonpageRoutingModule } from './commonpage-routing.module';
import { CommonformComponent } from './commonform/commonform.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ChassisNoComponent } from './chassis-no/chassis-no.component';




@NgModule({
  declarations: [
    CommonformComponent,
    ChassisNoComponent,
  ],
  imports: [
    CommonModule,
    CommonpageRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class CommonpageModule { }
