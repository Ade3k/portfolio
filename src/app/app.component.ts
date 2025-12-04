import { Component, inject, signal, Signal } from "@angular/core";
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
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
})
export class AppComponent implements OnInit {
  title = "Portfolio";

  projectsService = inject(ProjectsService);
  projects: Signal<Product[]> = this.projectsService.projects;

  ngOnInit(): void {
    this.projectsService.getProjects().subscribe();
  }
}
