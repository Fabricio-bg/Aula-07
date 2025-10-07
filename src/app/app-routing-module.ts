import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Calculadora } from './calculadora/calculadora';
import { ListarCliente } from './listar-cliente/listar-cliente';
import { PaginaNaoEncontrada } from './pagina-nao-encontrada/pagina-nao-encontrada';
import { NoticiaDetalhe } from './noticia-detalhe/noticia-detalhe';
import { TelaPai } from './tela-pai/tela-pai';
import { TelaFilho1 } from './tela-filho1/tela-filho1';
import { TelaFilho2 } from './tela-filho2/tela-filho2';
import { AlunosComponent } from './alunos-component/alunos-component';
import { ListaDeTarefa } from './lista-de-tarefa/lista-de-tarefa';

const routes: Routes = [
  {path: '', redirectTo: 'home', pathMatch:'full'}, 
  {path: 'home', component: Home},
  {path: 'calculadora', component: Calculadora},
  {path: 'listar-clientes', component: ListarCliente},
  {path: 'noticia-detalhe/:id', component: NoticiaDetalhe},
  {path: 'tela-pai', component: TelaPai, children: [
    {path: 'tela-filho1', component: TelaFilho1},
    {path: 'tela-filho2', component: TelaFilho2}
  ]},
  {path: 'AlunosComponent', component: AlunosComponent},
  {path: 'Lista-Tarefa', component: ListaDeTarefa},

  {path: '**', component: PaginaNaoEncontrada}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
