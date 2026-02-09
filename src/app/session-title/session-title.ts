import { Component, input } from '@angular/core';
import { ɵEmptyOutletComponent } from "@angular/router";

@Component({
  selector: 'session-title',
  imports: [],
  templateUrl: './session-title.html',
})
export class SessionTitle {
  text = input<string>()

}
