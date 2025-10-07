import { Component } from '@angular/core';
import { Aluno } from '../models/alunos';

@Component({
  selector: 'app-alunos-component',
  standalone: false,
  templateUrl: './alunos-component.html',
  styleUrl: './alunos-component.css'
})
export class AlunosComponent {
  alunos : Aluno[] = [
    {id: 1, nome: 'Ana', nota: 7},
    {id: 2, nome: 'Bruno', nota: 3},
    {id: 3, nome: 'Carla', nota: 5},
  ]
    
}
