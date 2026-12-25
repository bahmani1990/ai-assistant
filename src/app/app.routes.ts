import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './features/dashboard/dashboard';
import { GisMap } from './features/gis-map/gis-map';

export const routes: Routes = [{
    path:'',
    component:MainLayout,
    children:[{
        path:'',
        component:Dashboard
    },
    {
        path: 'gis-map',
        component: GisMap
    }
]
}];
