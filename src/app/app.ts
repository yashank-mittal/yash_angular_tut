import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { SignUp } from './sign-up/sign-up';
import { ButtonCLick } from './button-click/button-click';
import { DataTypeVar } from './data-type-var/data-type-var';
import { GetSetInput } from './get-set-input/get-set-input';
import { IfElseCon } from './if-else-con/if-else-con';
import { LoopIt } from './loop-it/loop-it';
import { SignalsP } from './signals-p/signals-p';
import { ComputedSignalsP } from './computed-signals-p/computed-signals-p';
import { EffectsAP } from './effects-ap/effects-ap';
import { TwoWayBindingP } from './two-way-binding-p/two-way-binding-p';
import { Header } from './header/header';
import { FormGroupP } from './form-group-p/form-group-p';
import { TempFormModulePrac } from './temp-form-module-prac/temp-form-module-prac';
import { Datapassbetparentchild } from './datapassbetparentchild/datapassbetparentchild';
import { ArraydatapassbetparCh } from './arraydatapassbetpar-ch/arraydatapassbetpar-ch';
import { Header2 } from './header2/header2';

@Component({
  selector: 'app-root',
  imports: [Header2],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'angular_tut';
  //Pass Data between two components
  // selectedUser = '';
  // selectedValue(val: string) {
  //   this.selectedUser = val;
  // }

  //Pass array Data between two component
  users = ['Yash', 'Mittal', 'Gudia', 'Mita'];
}
