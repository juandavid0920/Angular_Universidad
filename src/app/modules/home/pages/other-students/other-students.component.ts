import { Component, OnInit } from '@angular/core';
import { AccountService } from 'src/app/shared/services/account.service';
import { LoadingService } from 'src/app/shared/services/loading.service';

@Component({
  selector: 'app-other-students',
  templateUrl: './other-students.component.html',
  styleUrls: ['./other-students.component.scss']
})
export class OtherStudentsComponent implements OnInit {

  constructor(
    private accountService: AccountService,
    private loadingService: LoadingService
  ) {
  }

  ngOnInit(): void {
    this.loadingService.ChangeStatusLoading(false);
  }

}
