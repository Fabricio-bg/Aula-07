import { Component } from '@angular/core';
import { Tarefa } from '../models/tarefa';

@Component({
  selector: 'app-lista-de-tarefa',
  standalone: false,
  templateUrl: './lista-de-tarefa.html',
  styleUrl: './lista-de-tarefa.css'
})
export class ListaDeTarefa {
  
  tarefas: Tarefa[] = [
    { descricao: 'Estudar Angular', concluida: false },
    { descricao: 'Fazer compras', concluida: true },
    { descricao: 'Lavar o carro', concluida: false },
    { descricao: 'Caminhar no parque', concluida: false },
    { descricao: 'Ler um livro', concluida: true }
  ];

  alternarConclusao(tarefa: Tarefa) {
    tarefa.concluida = !tarefa.concluida;
  }
}