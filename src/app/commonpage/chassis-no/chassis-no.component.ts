import { Component } from '@angular/core';
import { AppConst } from '../../app-const';
import { HttpClient, HttpEventType } from '@angular/common/http';

@Component({
  selector: 'app-chassis-no',
  templateUrl: './chassis-no.component.html',
  styleUrl: './chassis-no.component.css'
})
export class ChassisNoComponent {

    chassisNo: string = '';
    vehicleData: any = null;
    ServerUrl: string;

  constructor(private http: HttpClient) {
     this.ServerUrl=AppConst.ServerUrl;
  }

  searchByChassisNo() {
  if (!this.chassisNo) return;

  const url = this.ServerUrl + `/VehicleStock/VinNolike?chasisNo=${this.chassisNo}`;
  this.http.get(url).subscribe({
    next: (res: any) => {
      console.log('API Response:', res);
      if (res && res.obj && res.obj.length > 0) {
        this.vehicleData = res.obj[0];  
      } else {
        this.vehicleData = null;
      }
    },
    error: (err) => {
      console.error('Error fetching vehicle:', err);
      this.vehicleData = null;
    }
  });
}

downloadFirstImage() {
  if (!this.chassisNo) return;

  const url = this.ServerUrl + `/VehicleStock/downloadVehPdf1?chasisNo=${this.chassisNo}`;
  window.open(url, '_blank');
}

downloadSecondImage() {
  if (!this.chassisNo) return;

  const url = this.ServerUrl + `/VehicleStock/downloadVehPdf2?chasisNo=${this.chassisNo}`;
  window.open(url, '_blank');
}


//  downloadFirstImage() {
//     // debugger;
//   if (!this.vehicleData?.vehPath1) return;
//   // const url = this.ServerUrl + `/VehicleStock/downloadFirst?path=${this.vehicleData.vehPath1}`;
//   const url = this.ServerUrl + `/VehicleStock/downloadFirst?vehImg1=${this.vehicleData.vehImg1}&chasisNo=${this.chassisNo}`;
//   window.open(url, '_blank');
// }

// downloadSecondImage() {
//   if (!this.vehicleData?.vehPath2) return;
//   // const url = this.ServerUrl + `/VehicleStock/downloadSecond?path=${this.vehicleData.vehPath2}`;
//   const url = this.ServerUrl + `/VehicleStock/downloadSecond?vehImg2=${this.vehicleData.vehImg2}&chasisNo=${this.chassisNo}`;
//   window.open(url, '_blank');
// }


}
