import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { SeriesService } from '../../services/series';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './new.html',
  styleUrl: './new.css'
})
export class New {
  serieForm: FormGroup;
  message = signal('');

  constructor(
    private fb: FormBuilder,
    private seriesService: SeriesService,
    private router: Router
  ) {
    this.serieForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      channel: ['', Validators.required],
      rating: ['', [Validators.required, Validators.min(0), Validators.max(10)]]
    });
  }

  submitForm(): void {
    if (this.serieForm.valid) {
      this.seriesService.createSeries(this.serieForm.value).subscribe({
        next: (res: any) => {
          this.message.set(`Serie creada con ID: ${res.id}`);
          console.log('Serie creada:', res.id);
          setTimeout(() => {
           this.router.navigate(['/home']);
        }, 4000);
        },
        error: (err: any) => {
          this.message.set('Error al crear la serie');
          console.error(err);
        }
      });
    }
  }
}
