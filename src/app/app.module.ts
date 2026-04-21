import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProblemComponent } from './components/problem/problem.component';
import { SolutionComponent } from './components/solution/solution.component';
import { FeaturesComponent } from './components/features/features.component';
import { BenefitsComponent } from './components/benefits/benefits.component';
import { TrustComponent } from './components/trust/trust.component';
import { AudienceComponent } from './components/audience/audience.component';
import { CtaComponent } from './components/cta/cta.component';
import { FooterComponent } from './components/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HeroComponent,
    ProblemComponent,
    SolutionComponent,
    FeaturesComponent,
    BenefitsComponent,
    TrustComponent,
    AudienceComponent,
    CtaComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
