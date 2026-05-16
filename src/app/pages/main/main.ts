import { NgComponentOutlet, NgTemplateOutlet } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { Layout } from '../../services/layout/layout';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Dashboard } from '../dashboard/dashboard';
import { Articles } from '../articles/articles';
import { Illustration } from '../illustration/illustration';
import { Music } from '../music/music';

interface SidenavMenu {
  title: string;
  icon: string;
  component: any;
};

@Component({
  selector: 'app-main',
  imports: [MatSidenavModule, NgTemplateOutlet, MatIcon, MatButtonModule, NgComponentOutlet],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {
  @ViewChild('sidenav') sidenav!: MatSidenav;

  public activePage: any = Dashboard;
  public activeContent: string = "Dashboard";
  public readonly sidenavMenus: SidenavMenu[] = [{
    title: 'Dashboard',
    icon: 'dashboard',
    component: Dashboard
  },
  {
    title: 'Articles',
    icon: 'article',
    component: Articles
  },
  {
    title: 'Illustration',
    icon: 'image',
    component: Illustration
  },
  {
    title: 'Music',
    icon: 'music_note',
    component: Music
  }
  ];



  public constructor(public layout: Layout) { }

  public changeContent(menu: SidenavMenu) {
    this.activeContent = menu.title;
    this.activePage = menu.component;
  }

}
