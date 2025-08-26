import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutageSplit } from './outage-split';

describe('OutageSplit', () => {
  let component: OutageSplit;
  let fixture: ComponentFixture<OutageSplit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OutageSplit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutageSplit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
