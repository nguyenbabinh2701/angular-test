import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TaskAdd } from './task-add';

describe('TaskAdd', () => {
  let component: TaskAdd;
  let fixture: ComponentFixture<TaskAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskAdd],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskAdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
