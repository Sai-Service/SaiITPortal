import { Injectable } from '@angular/core';
import { HttpHeaders, HttpClient } from '@angular/common/http';
import { AppConst } from '../app-const';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ItIssueLogService {


   headers: HttpHeaders;
    ServerUrl : string;
    constructor(private httpclient: HttpClient,private http: HttpClient) {
      this.headers = new HttpHeaders();
      // this.headers = this.headers.set('Content-Type', 'application/json; charset=utf-8');
      this.ServerUrl = AppConst.ServerUrl;
     }
  
itTeamDept(): Observable<any> {
      return this.http.get(this.ServerUrl + '/FndCmn/CmnType?cmnType=ITDEPT')
    }

moduleFn(): Observable<any> {
      return this.http.get(this.ServerUrl + '/FndCmn/CmnType?cmnType=Module')
    }
developmentTyFn(): Observable<any> {
      return this.http.get(this.ServerUrl + '/FndCmn/CmnType?cmnType=DEVTYPE')
    }
serverEnviormentFn(): Observable<any> {
      return this.http.get(this.ServerUrl + '/FndCmn/CmnType?cmnType=ServEnvoirment')
    }

currentStatusFn(): Observable<any> {
      return this.http.get(this.ServerUrl + '/FndCmn/CmnType?cmnType=IssueStatus')
    }

     public SaveCounterSaleOrder(itIsse :any) {
    const options = {
      headers: this.headers
    };
    const url = this.ServerUrl + '/IssueMst/AddIssueNo';
    return this.http.post(url, itIsse, options);
  }
}
