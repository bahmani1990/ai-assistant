import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuItem } from '../../models/menu-item.model';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {


  public menuItems:MenuItem[] = [
  {
    title: 'داشبورد',
    route: '/',
    icon: 'dashboard',
    exact: true,
  },
  {
    title: 'نقشه GIS',
    route: '/gis-map',
    icon: 'map',
    exact: false,
  },
  {
    title: 'مدیریت پروژه‌ها',
    route: '/projects',
    icon: 'domain',
    exact: false,
  },
  {
    title: 'پیمانکاران',
    route: '/contractors',
    icon: 'engineering',
    exact: false,
  },
  {
    title: 'مناطق شهری',
    route: '/urban-areas',
    icon: 'location_city',
    exact: false,
  },
  {
    title: 'پایش پیشرفت',
    route: '/progress',
    icon: 'monitoring',
    exact: false,
  },
  {
    title: 'گزارش‌ها',
    route: '/reports',
    icon: 'assessment',
    exact: false,
  },
  {
    title: 'دستیار هوشمند',
    route: '/ai-assistant',
    icon: 'auto_awesome',
    exact: false,
  },
];

managementItems = [
  {
    title: 'مدیریت کاربران',
    route: '/users',
    icon: 'group',
    exact: false,
  },
  {
    title: 'تنظیمات',
    route: '/settings',
    icon: 'settings',
    exact: false,
  },
];
}