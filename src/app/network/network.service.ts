import { Injectable } from '@angular/core';
import { HttpHeaders, HttpClient } from '@angular/common/http';
import { AppConst } from '../app-const';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {

  headers: HttpHeaders;
    ServerUrl : string;
    constructor(private httpclient: HttpClient,private http: HttpClient) {
      this.headers = new HttpHeaders();
      this.ServerUrl = AppConst.ServerUrl;
     }
  
  
     public login(loginName: string, password: string) {
      const body = {
        'userName': loginName,
        'password': password,
      };
      let options = {
        headers: this.headers
      };
      const url =this.ServerUrl + '/Login/loginPage';
      console.log(body);
      return this.httpclient.post(url, body, options)
    }

    erplocationList(orgId: any): Observable<any> {
      return this.http.get(this.ServerUrl + `/locationMst/ErpLocations?ouId=${orgId}`);
    }

    alllocationlist(): Observable<any> {
      return this.http.get(this.ServerUrl + '/locationMst/loctn/active')
    }

    logTypeList(): Observable<any> {
      // return this.http.get(this.ServerUrl + `/nhReports/getReportType?attribute1`);
      return this.http.get(this.ServerUrl + `/FndCmn/CmnType?cmnType=NHREPORTTYPE`);
      
    }
    
    cityList(): Observable<any> {
      return this.http.get(this.ServerUrl + '/ouMst/Active')
    }

    nhREportSearch(city: string,reportType: string,month: string,year: string): Observable<any> {
      return this.http.get(this.ServerUrl + `/nhReports/nhReportPathDetails?city=${city}&reportType=${reportType}&month=${month}&year=${year}`)
    }

    openDocumentFn(id:string) {
      // const REQUEST_URI = this.ServerUrl + `/nhReports/downNhPortalReport/${path}`;
      const REQUEST_URI = this.ServerUrl + `/nhReports/downNhPortalReport/${id}`;
      return this.http.get(REQUEST_URI, {
        responseType: 'arraybuffer',
        headers: this.headers,
      });
    }

    // uploadFile(formData: FormData): Observable<any> {
    //   const url = ` http://localhost:8080/nhReports/uploadNhReports`; 
    //   return this.httpclient.post( 'http://localhost:8080/nhReports/uploadNhReports', formData, {
    //     headers: this.headers
    //   });
    // }

    // public upload(formdata:FormData) {
    //   const url = this.ServerUrl + '/nhReports/uploadNhReports';
    //   return this.http.post(url, formdata);
    // }

    uploadFile(formData: FormData): Observable<any> {
      const url = this.ServerUrl + '/nhReports/uploadNhReports'; 
      return this.httpclient.post(url, formData, {
        headers: this.headers
      });
    }

    // In network.service.ts
nhReportByOuAndLocation(ouId: number, month: string, location: string) {
  const url = this.ServerUrl + `/nhReports/NhReport?ouId=${ouId}&month=${month}&location=${location}`;
  return this.http.get(url, { responseType: 'blob' }); // assuming it's a downloadable file
}


}