import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TwoFaComponent } from './two-factor-authentication';

describe('TwoFactorAuthentication', () => {
  let component: TwoFaComponent;
  let fixture: ComponentFixture<TwoFaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TwoFaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TwoFaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
