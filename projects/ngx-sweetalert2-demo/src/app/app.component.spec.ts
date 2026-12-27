import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { provideSweetAlert2 } from '@sweetalert2/ngx-sweetalert2';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [RouterModule.forRoot([]), AppComponent],
      providers: [provideSweetAlert2()],
    });

    await TestBed.compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the *ngIf modal only when its condition is set', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const countSwals = () => fixture.nativeElement.querySelectorAll('swal').length;
    const before = countSwals();

    fixture.nativeElement.querySelectorAll('button')[3].click();
    fixture.detectChanges();

    expect(countSwals()).toBe(before + 1);
  });
});
