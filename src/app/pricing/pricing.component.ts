import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_ACCORDION_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_EXPANSION_PANEL_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IgxBadgeComponent, IgxButtonDirective, IgxCheckboxComponent, IgxIconComponent, IgxRadioComponent, IgxRadioGroupDirective, IgxSnackbarComponent } from 'igniteui-angular';

@Component({
  selector: 'app-pricing',
  imports: [IGX_EXPANSION_PANEL_DIRECTIVES, IGX_ACCORDION_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxRadioGroupDirective, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxRadioComponent, IgxCheckboxComponent, IgxSnackbarComponent, FormsModule, RouterLink],
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.scss']
})
export class PricingComponent {
  public teamSeatCount = 10;
  public billingCadence = 'Annual Discount';
  public includeEnterpriseSla = false;


  public clickResetCalculator(): void {
    this.includeEnterpriseSla = false;
    this.billingCadence = 'Annual Discount';
    this.teamSeatCount = parseFloat('15');
  }
}
