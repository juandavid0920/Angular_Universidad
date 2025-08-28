import { Component, OnInit } from '@angular/core';
import { AccountService } from 'src/app/shared/services/account.service';
import { GenericService } from 'src/app/shared/services/generic.service';
import { LoadingService } from 'src/app/shared/services/loading.service';

@Component({
  selector: 'app-my-courses',
  templateUrl: './my-courses.component.html',
  styleUrls: ['./my-courses.component.scss']
})
export class MyCoursesComponent implements OnInit {
  id: string | undefined;
  public seleted: number;
  public selectedRoom: any = null;
  public filter: string = '&StudentId=' + this.accountService.userData.id;
  public table: string = `StudentEnrollments`;
  public nameEmpresa: any;
  public nameWorkCenter: any;
  public columns = [
    { name: 'Materia', data: 'course', property: 'name' },
    { name: 'Creditos', data: 'course', property: 'totalCredits' },
  ];
  public options = [
    {
      delete: true,
      edit: false,
      details: false,
      select: true,
      state: false,
      pdf: false,
      validationSelect: false,
      assign: true,
    },
  ];
  public columnsStudents = [
    { name: 'Nombre', data: 'user', property: 'name' },
    { name: 'Apellido', data: 'user', property: 'lastName' },
  ];
  public optionsStudents = [
    {
      delete: false,
      edit: false,
      details: false,
      select: true,
      state: false,
      pdf: false,
      validationSelect: false,
      assign: false,
    },
  ];
  public dataTable: any = null;
  public dataTableUser: any = null;
  public show: boolean = false;
  titleStudents: string = "";
  nameUserSelected: string = "";

  constructor(
    public genericService: GenericService,
    private accountService: AccountService,
    private loadingService: LoadingService,
  ) { }

  ngOnInit(): void {
    setTimeout(() => {
      this.show = true;
      this.loadingService.ChangeStatusLoading(false)
    }, 1100);
  }

  selectedCourse(course: any) {
    this.loadingService.ChangeStatusLoading(true);
    console.log(course.course.studentEnrollments);
    this.titleStudents = course.course.name;
    this.dataTable = course.course.studentEnrollments.filter((data: any) => data.studentId != this.accountService.userData.id);
  }

  selectedUsere(user: any) {
    this.loadingService.ChangeStatusLoading(true);
    console.log(user);
    this.nameUserSelected = user.user.name + " " + user.user.lastName;
    this.genericService.GetAll(`StudentEnrollments?StudentId=${user.studentId}`).subscribe(data => {
      this.dataTableUser = data.data;
      console.log(data.data);
      setTimeout(() => this.loadingService.ChangeStatusLoading(false), 600);
    })
  }
}
