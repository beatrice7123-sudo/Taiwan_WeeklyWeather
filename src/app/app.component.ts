import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { HttpService } from './@http-service/http.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkActive, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'personal_1';

  constructor(private httpService:HttpService,
              private router:Router){}
  goTo(path:string){
    this.router.navigate([path]);
  }
  ngOnInit(): void {
    // 第一次呼叫API
    this.httpService.DataIn();
  }
}
