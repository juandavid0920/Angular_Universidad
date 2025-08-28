import { Component, OnInit } from '@angular/core';
import { AccountService } from 'src/app/shared/services/account.service';
import { GenericService } from 'src/app/shared/services/generic.service';
import { LoadingService } from 'src/app/shared/services/loading.service';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.scss']
})
export class CoursesComponent implements OnInit {
  listCourses: any = [];
  constructor(private loadingService: LoadingService, private genericService: GenericService, private accountService: AccountService) { }

  ngOnInit(): void {
    this.LoadLists();
  }

  LoadLists() {
    this.genericService.GetAll('Courses').subscribe(data => {
      this.listCourses = data.data;
      console.log(data);
      setTimeout(() => this.loadingService.ChangeStatusLoading(false), 600);
    });
  }
}