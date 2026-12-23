import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  private http = inject(HttpClient);
  answer = signal('');
  source = signal('');

  ask(question: string) {
  this.http
    .get<{ answer: string; source: string | null }>(
      'http://127.0.0.1:8000/ask', { params: { question } })
    .subscribe({
      next: res => {
        this.answer.set(res.answer);
        this.source.set(res.source ?? '');
      },
      error: err => {
        this.answer.set(err.error?.detail ?? 'Cannot reach the server.');
        this.source.set('');
      },
    });
}
}