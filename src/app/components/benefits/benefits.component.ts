import { Component } from '@angular/core';

@Component({
  selector: 'app-benefits',
  templateUrl: './benefits.component.html',
  styleUrls: ['./benefits.component.scss']
})
export class BenefitsComponent {
  benefits = [
    { title: 'More Control', desc: 'Decide when to hatch, how many chicks to produce, and which breeds to raise — on your own terms.' },
    { title: 'Cost Savings', desc: 'Eliminate the cost of buying day-old chicks from hatcheries and reduce dependency on middlemen.' },
    { title: 'Better Income Potential', desc: 'Sell surplus chicks to neighbours and other farmers, creating an additional revenue stream.' },
    { title: 'Consistent Supply', desc: 'Plan your production cycles and always have a steady supply of chicks ready for your flock.' },
  ];
}
