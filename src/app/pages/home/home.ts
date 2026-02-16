import { Component } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SeriesService } from '../../services/series';

@Component({
  selector: 'app-home',
  imports: [CommonModule, AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  seriesList$: Observable<any[]>;

  constructor(private seriesService: SeriesService) {
    this.seriesList$ = this.seriesService.getSeries().pipe(
      map((data: any) => data.response ?? data)
    );
  }
}
