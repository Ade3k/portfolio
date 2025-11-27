import { Component, inject } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { ProjectsService } from "./services/projects.service";
import { Product } from "./projects";
import { OnInit } from "@angular/core";
import { ChangeDetectionStrategy } from "@angular/core";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, MatCardModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Bienvenue sur mon {{ title }}</h1>
    
    <p>Le web comme terrain de création</p>

    @for (item of projects; track $index) {
    <!-- <div>
      <h2>{{ item.name }}</h2>
      <img src="{{ item.img }}" width="100" height="100" />
      <a [href]="item.link" target="_blank">View Project</a>
    </div> -->
    <mat-card class="example-card" appearance="outlined">
      <mat-card-header>
        <mat-card-title>{{ item.name }}</mat-card-title>
      </mat-card-header>
      <img
        mat-card-image
        src="{{ item.img }}"
        alt="{{ item.name }}"
      />
      <mat-card-content>
        <p>
          {{ item.description }}
        </p>
      </mat-card-content>
      <mat-card-actions>
        <a matButton="outlined" [href]="item.link" target="_blank">Link</a>
      </mat-card-actions>
    </mat-card>

    }
    <router-outlet />
  `,
  styles: [`.example-card{ max-width: 30%; margin-bottom:20px; }`],
})
export class AppComponent implements OnInit {
  title = "Portfolio";

  projectsService = inject(ProjectsService);
  projects: Product[] = [];

  ngOnInit(): void {
    this.projectsService.getProjects().subscribe((data) => {
      console.log(data);
      this.projects = data.projects;
      console.log(this.projects);
    });
  }
}
