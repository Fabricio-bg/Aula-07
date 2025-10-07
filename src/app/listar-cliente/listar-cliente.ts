import { Component } from '@angular/core';
import { NgbModal,NgbActiveModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { Cliente } from '../models/cliente';

@Component({
  selector: 'app-listar-cliente',
  standalone: false,
  templateUrl: './listar-cliente.html',
  styleUrl: './listar-cliente.css'
})
export class ListarCliente {
	mostrarTabela: boolean = true;

	

	nome : string = '';

	clientes : Cliente[] = [
		{id: 1, nome: 'João', cidade: 'São Paulo'},
		{id: 2, nome: 'Maria', cidade: 'Rio de Janeiro'},
		{id: 3, nome: 'Pedro', cidade: 'Belo Horizonte'},
	];

	clienteSelecionado: Cliente | null = null;


  constructor(
		config: NgbModalConfig,
		private modalService: NgbModal,
	) {
		// customize default values of modals used by this component tree
		config.backdrop = 'static';
		config.keyboard = false;
	}

	open(content: any) {
		this.modalService.open(content);
	}
}
