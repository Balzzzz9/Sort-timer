
import { Component } from '@angular/core';

@Component({
  selector: 'app-timer-sort',
  standalone: true,
  templateUrl: './timer-sort.component.html'
})
export class TimerSortComponent {
  elapsedTime: number | null = null;

  runSort(): void {
    const array = this.generateRandomArray(10000); 
    const start = performance.now();

    const sorted = this.quickSort([...array]); 
    const end = performance.now();
    this.elapsedTime = Math.round(end - start);
  }

  generateRandomArray(size: number): number[] {
    return Array.from({ length: size }, () => Math.floor(Math.random() * 10000));
  }

  quickSort(arr: number[]): number[] {
    if (arr.length <= 1) return arr;
    const pivot = arr[0];
    const left = arr.slice(1).filter(x => x < pivot);
    const right = arr.slice(1).filter(x => x >= pivot);
    return [...this.quickSort(left), pivot, ...this.quickSort(right)];
  }
}