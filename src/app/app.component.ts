import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProjectsService } from './services/projects.service';
import { Product } from './projects';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <h1>Welcome to {{title}}!</h1>

    @for (item of projects; track $index) {
      <div>
        <h2>{{item.name}}</h2>
        <img src="{{item.img}}" width="100" height="100"/>
        <a [href]="item.link" target="_blank">View Project</a>
      </div>
    }
    <router-outlet />
  `,
  styles: [],
})
export class AppComponent implements OnInit {
  title = 'portfolio';

  projectsService = inject (ProjectsService);
  projects : Product [] = [];

  ngOnInit(): void {
    this.projectsService.getProjects().subscribe((data) => {
      console.log(data);
      this.projects = data.projects;
      console.log(this.projects);
    });
  }
}
