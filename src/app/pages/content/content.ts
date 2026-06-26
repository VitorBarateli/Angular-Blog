import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { dataFake } from '../../data/dataFake';

@Component({
  selector: 'app-content',
  imports: [RouterLink],
  templateUrl: './content.html',
  styleUrl: './content.css',
})
export class Content {
  photoCover = signal('');
  contentTitle = signal('');
  contentDescription = signal('');

  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.route.paramMap.subscribe(value => {
      this.setValuesToComponent(value.get("id"));
    });
  }

  setValuesToComponent(id: string | null) {
    const result = dataFake.filter(article => article.id == id)[0];
    this.contentTitle.set(result.title);
    this.contentDescription.set(result.description);
    this.photoCover.set(result.photoCover);
  }
}