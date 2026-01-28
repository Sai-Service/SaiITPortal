import { HttpClient, HttpEventType } from '@angular/common/http';
import { ChangeDetectorRef, Component, NgZone } from '@angular/core';

@Component({
  selector: 'app-imgtopdf',
  templateUrl: './imgtopdf.component.html',
  styleUrl: './imgtopdf.component.css'
})
export class ImgtopdfComponent {
// selectedFile: File | null = null;
//   createdBy: string = '';
//   uploadProgress = 0;
//   compressedFileName: string = '';

//   constructor(private http: HttpClient) {}

//   onFileSelected(event: any): void {
//     this.selectedFile = event.target.files[0];
//   }

//   onUpload(): void {
//     if (!this.selectedFile || !this.createdBy) {
//       alert("Please select a file and enter 'Created By'");
//       return;
//     }

//     const formData = new FormData();
//     formData.append('file', this.selectedFile);
//     formData.append('createdBy', this.createdBy);

//     this.http.post<any>('http://localhost:8080/DocCompress/compressvideo', formData, {
//       reportProgress: true,
//       observe: 'events'
//     }).subscribe(event => {
//       if (event.type === HttpEventType.UploadProgress && event.total) {
//         this.uploadProgress = Math.round(100 * event.loaded / event.total);
//       } else if (event.type === HttpEventType.Response) {
//         const body = event.body;
//         this.compressedFileName = body?.data?.docName;
//         alert("Video compressed successfully!");
//       }
//     }, error => {
//       console.error("Upload failed", error);
//       alert("Video compression failed");
//     });
//   }

//   downloadVideo(): void {
//     if (!this.compressedFileName) {
//       alert("No file to download");
//       return;
//     }

//     const url = `http://localhost:8080/DocCompress/downloadvideo?filename=${this.compressedFileName}`;
//     this.http.get(url, { responseType: 'blob' }).subscribe(blob => {
//       const a = document.createElement('a');
//       const objectUrl = URL.createObjectURL(blob);
//       a.href = objectUrl;
//       a.download = this.compressedFileName;
//       a.click();
//       URL.revokeObjectURL(objectUrl);
//     }, error => {
//       console.error("Download failed", error);
//       alert("Download failed");
//     });
//   }

 selectedFile: File | null = null;
  createdBy: string = '';
  uploadProgress = 0;
  compressedFileName: string = '';

  constructor(
    private http: HttpClient,
    private zone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  onUpload(): void {
    if (!this.selectedFile || !this.createdBy) {
      alert("Please select a file and enter 'Created By'");
      return;
    }

    const formData = new FormData();
    formData.append('file', this.selectedFile);
    formData.append('createdBy', this.createdBy);

    this.http.post<any>('http://localhost:8080/DocCompress/compressvideo', formData, {
      reportProgress: true,
      observe: 'events'
    }).subscribe(event => {
      if (event.type === HttpEventType.UploadProgress && event.total) {
        this.uploadProgress = Math.round(100 * event.loaded / event.total);
      } else if (event.type === HttpEventType.Response) {
        const body = event.body;
        console.log("Response body:", body); // ✅ Debug output

        // Run in Angular zone to trigger view update
        this.zone.run(() => {
          this.compressedFileName = body?.data?.docName;
        });

        // Optional: Force view update if needed
        this.cdr.detectChanges();

        alert("Video compressed successfully!");
      }
    }, error => {
      console.error("Upload failed", error);
      alert("Video compression failed");
    });
  }

  downloadVideo(): void {
    if (!this.compressedFileName) {
      alert("No file to download");
      return;
    }

    const url = `http://localhost:8080/DocCompress/downloadvideo?filename=${this.compressedFileName}`;
    this.http.get(url, { responseType: 'blob' }).subscribe(blob => {
      const a = document.createElement('a');
      const objectUrl = URL.createObjectURL(blob);
      a.href = objectUrl;
      a.download = this.compressedFileName;
      a.click();
      URL.revokeObjectURL(objectUrl);
    }, error => {
      console.error("Download failed", error);
      alert("Download failed");
    });
  }
}



