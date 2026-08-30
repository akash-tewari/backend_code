import { Component, Input, input } from '@angular/core';
import { MatNavList, MatListItem } from '@angular/material/list';
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-side-bar',
  imports: [MatNavList, MatListItem, MatIconModule],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.scss',
})
export class SideBar {
  @Input() pressed:boolean=false;

  moved:boolean=false;
}
