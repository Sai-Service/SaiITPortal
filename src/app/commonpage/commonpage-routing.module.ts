import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonformComponent } from './commonform/commonform.component';
import { ChassisNoComponent } from './chassis-no/chassis-no.component';


const routes: Routes = [
   { path: 'commonform', component: CommonformComponent },
   { path: 'chassisno', component:ChassisNoComponent},
 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CommonpageRoutingModule { }
