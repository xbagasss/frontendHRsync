import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard'; // Fix: Lowercase

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage),
  },
  {
    path: '',
    loadComponent: () => import('./pages/tabs/tabs.page').then(m => m.TabsPage),
    canActivate: [authGuard], // Fix: Lowercase
    children: [
      {
        path: 'home',
        loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage),
      },
      {
        path: 'attendance',
        loadComponent: () => import('./pages/attendance/attendance.page').then(m => m.AttendancePage),
      },
      {
        path: 'absensi',
        loadComponent: () => import('./absensi/absensi.page').then(m => m.AbsensiPage),
      },
      {
        path: 'leave',
        loadComponent: () => import('./pages/leave/leave.page').then(m => m.LeavePage),
      },
      {
        path: 'overtime',
        loadComponent: () => import('./pages/overtime/overtime.page').then(m => m.OvertimePage),
      },
      {
        path: 'salary',
        loadComponent: () => import('./pages/salary/salary.page').then(m => m.SalaryPage),
      },
      {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage),
      },
      {
        path: 'approval',
        loadComponent: () => import('./pages/approval/approval.page').then(m => m.ApprovalPage),
      },
      {
        path: 'news',
        loadComponent: () => import('./pages/news/news.page').then(m => m.NewsPage),
      },
      {
        path: 'help',
        loadComponent: () => import('./pages/help/help.page').then(m => m.HelpPage),
      },
      {
        path: '',
        redirectTo: '/home',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./pages/forgot-password/forgot-password.page').then(m => m.ForgotPasswordPage)
  },
];
