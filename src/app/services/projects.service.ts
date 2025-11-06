import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Product } from '../projects';

@Injectable({
  providedIn: 'root'
})
export class ProjectsService {

  private http = inject(HttpClient);
  private projects = signal<Product[]>([]);
  private apiUrl = 'http://localhost:3000/projects'; 
  
  getProjects(): Observable<any> {
    return this.http.get<Product[]>(this.apiUrl).pipe(tap(data => this.projects.set(data)));
  }

  getProject(id: number) : Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(tap(data => {data}));
  }

  constructor() { }
}
