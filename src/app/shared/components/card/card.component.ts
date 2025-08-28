import { Component, Input, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { LoadingService } from '../../services/loading.service';
import { GenericService } from '../../services/generic.service';
import { AccountService } from '../../services/account.service';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {
  @Input("items") items: any;
  public estrellas: any[] = [0];
  async ngOnInit() {
    console.log(this.items);
  }
  constructor(
    private loadingService: LoadingService,
    private genericService: GenericService,
    private accountService: AccountService
  ) {
  }

  registerCourse(item: any) {
    console.log(this.accountService.userData.id);
    var body = { StudentId: this.accountService.userData.id, CourseId: item.id };
    this.genericService
      .Post('StudentEnrollments', body)
      .subscribe({
        next: (data) => {
          this.loadingService.ChangeStatusLoading(false);
          Swal.fire({
            icon: 'success',
            title: 'Empresa, Registrado, exitosamente.',
            showConfirmButton: false,
            timer: 2800,
          });
        },
        error: (error) => {
          this.loadingService.ChangeStatusLoading(false);
          console.log(error.Message);
          Swal.fire({
            icon: 'warning',
            title: error.error.Message,
            showConfirmButton: false,
            timer: 2800,
          });
        },
      });
  }
}
