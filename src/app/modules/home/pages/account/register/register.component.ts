import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthenticationRequest } from 'src/app/core/models/users/authentication-request';
import { AccountService } from 'src/app/shared/services/account.service';
import { GenericService } from 'src/app/shared/services/generic.service';
import { LoadingService } from 'src/app/shared/services/loading.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
  public form: FormGroup;

  hide = true;
  constructor(public formBuilder: FormBuilder, public accountService: AccountService, private snackBar: MatSnackBar, public genericService: GenericService,
    private loadingService: LoadingService) { }

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      user: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      role: [environment.studentRole, Validators.required],
      lastName: ['', Validators.required],
      name: ['', Validators.required],
    });
    this.accountService.ValidateSesion();
    setTimeout(() => this.loadingService.ChangeStatusLoading(false), 600);
  }

  SignIn() {
    this.loadingService.ChangeStatusLoading(true);
    this.accountService.Register(this.form.value).subscribe(result => {
      setTimeout(() => this.loadingService.ChangeStatusLoading(false), 600);
    }, error => {
      console.error(error);
      this.openSnackBar(error.error.Message);
      setTimeout(() => this.loadingService.ChangeStatusLoading(false), 600);
    });
  }
  openSnackBar(message: string) {
    this.snackBar.open(message, 'x', {
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
    });
  }
}