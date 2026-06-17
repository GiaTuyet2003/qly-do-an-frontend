import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Boards } from './pages/boards/boards';
import { BoardForm } from './pages/boards/board-form/board-form';
import { Evaluations } from './pages/evaluations/evaluations';
import { EvaluationsForm } from './pages/evaluations/evaluations-form/evaluations-form';

export const routes: Routes = [

  // =====================
  // LOGIN
  // =====================

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  // =====================
  // DASHBOARD
  // =====================

  {
    path: 'dashboard',
    component: Dashboard
  },

  // =====================
  // USERS
  // =====================

  {
    path: 'users',
    loadComponent: () =>
      import('./pages/users/users')
        .then(m => m.Users)
  },

  {
    path: 'users/add',
    loadComponent: () =>
      import('./pages/users/user-form/user-form')
        .then(m => m.UserForm)
  },

  {
    path: 'users/edit/:id',
    loadComponent: () =>
      import('./pages/users/user-form/user-form')
        .then(m => m.UserForm)
  },

  // =====================
  // FACULTIES
  // =====================

  {
    path: 'faculties',
    loadComponent: () =>
      import('./pages/faculties/faculties')
        .then(m => m.Faculties)
  },

  {
    path: 'faculties/add',
    loadComponent: () =>
      import('./pages/faculties/faculty-form/faculty-form')
        .then(m => m.FacultyForm)
  },

  {
    path: 'faculties/edit/:id',
    loadComponent: () =>
      import('./pages/faculties/faculty-form/faculty-form')
        .then(m => m.FacultyForm)
  },

  // =====================
  // PROJECTS
  // =====================

  {
    path: 'projects',
    loadComponent: () =>
      import('./pages/projects/projects')
        .then(m => m.Projects)
  },

  {
    path: 'projects/add',
    loadComponent: () =>
      import('./pages/projects/project-form/project-form')
        .then(m => m.ProjectForm)
  },

  {
    path: 'projects/edit/:id',
    loadComponent: () =>
      import('./pages/projects/project-form/project-form')
        .then(m => m.ProjectForm)
  },

  // =====================
  // BOARDS
  // =====================

  { path: 'boards', component: Boards },
{ path: 'boards/add', component: BoardForm },
{ path: 'boards/edit/:id', component: BoardForm },

  // =====================
  // EVALUATION BOARDS
  // =====================

  { path: 'evaluations', component: Evaluations },
  { path: 'evaluations/add', component: EvaluationsForm },           // ← Sửa ở đây
  { path: 'evaluations/edit/:id', component: EvaluationsForm },
  // =====================
  // DOCUMENTS
  // =====================

  {
    path: 'documents',
    loadComponent: () =>
      import('./pages/documents/documents')
        .then(m => m.Documents)
  },

  // PROJECT MEMBERS
{
  path: 'projectmembers',
  loadComponent: () =>
    import('./pages/project-members/project-members')
      .then(m => m.ProjectMembers)
},

{
  path: 'project-members/add',
  loadComponent: () =>
    import('./pages/project-members/project-member-form/project-member-form')
      .then(m => m.ProjectMemberForm)
},

{
  path: 'project-members/edit/:id',
  loadComponent: () =>
    import('./pages/project-members/project-member-form/project-member-form')
      .then(m => m.ProjectMemberForm)
},


  // =====================
  // NOT FOUND
  // =====================

  {
    path: '**',
    redirectTo: 'login'
  }

];
