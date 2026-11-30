import { Routes } from '@angular/router';
import { ListaTarefas } from './components/lista-tarefas/lista-tarefas';
import { FormularioTarefa } from './components/formulario-tarefa/formulario-tarefa';

export const routes: Routes = [
  { path: '', component: ListaTarefas },
  { path: 'tarefas/nova', component: FormularioTarefa },
  { path: 'tarefas/:id/editar', component: FormularioTarefa },
  { path: '**', redirectTo: '' }
];
