import { Component } from '@angular/core';

@Component({
  selector: 'app-audience',
  templateUrl: './audience.component.html',
  styleUrls: ['./audience.component.scss']
})
export class AudienceComponent {
  audiences = [
    { icon: '🧑‍🌾', title: 'Small Poultry Farmers', desc: 'If you raise chickens, ducks, or quail and want to reduce costs and increase independence, this is for you.' },
    { icon: '🚀', title: 'Agri Entrepreneurs', desc: 'Looking to start or scale a poultry business? The Sere incubator gives you a low-cost entry point.' },
    { icon: '🌍', title: 'Rural Youth', desc: 'Young people in rural areas looking for a practical, income-generating agribusiness opportunity.' },
  ];
}
