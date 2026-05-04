import { Component, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-modal.component.html',
  styleUrls: ['./user-modal.component.scss']
})
export class UserModalComponent implements OnInit {
  @Input() user: User | null = null;
  @Input() loading = false;
  @Output() submitted = new EventEmitter<{ name: string; job: string }>();
  @Output() cancelled = new EventEmitter<void>();

  private fb = inject(FormBuilder);

  form = this.fb.group({
    name: ['', Validators.required],
    job:  ['', Validators.required]
  });

  get name() { return this.form.get('name')!; }
  get job()  { return this.form.get('job')!; }

  ngOnInit() {
    if (this.user) {
      this.form.patchValue({ name: `${this.user.first_name} ${this.user.last_name}` });
    }
    
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.submitted.emit(this.form.value as { name: string; job: string });
  }
}