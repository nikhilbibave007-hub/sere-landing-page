import { Component } from '@angular/core';

@Component({
  selector: 'app-features',
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.scss']
})
export class FeaturesComponent {
  features = [
    { icon: '🌡️', title: 'Temperature Control', desc: 'Maintains the precise temperature range eggs need throughout the incubation cycle automatically.' },
    { icon: '💧', title: 'Humidity Control', desc: 'Monitors and adjusts humidity levels to prevent egg dehydration and ensure healthy development.' },
    { icon: '🔄', title: 'Automatic Egg Turning', desc: 'Turns eggs at regular intervals — just like a brooding hen — without any manual effort.' },
    { icon: '📱', title: 'Easy to Use', desc: 'Simple controls and clear indicators. No technical background needed to operate it confidently.' },
    { icon: '💰', title: 'Affordable', desc: 'Priced for small-scale farmers. The incubator pays for itself within a few successful hatches.' },
  ];
}
