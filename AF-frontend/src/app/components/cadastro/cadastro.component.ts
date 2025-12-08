// src/app/components/cadastro/cadastro.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FinanceService } from '../../services/finance.service';
import { Transacao } from '../../models/transacao.model';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Nova Transação</h2>
      <form (ngSubmit)="salvar()">
        <div>
          <label>Descrição:</label>
          <input [(ngModel)]="novaTransacao.descricao" name="descricao" required>
        </div>
        
        <div>
          <label>Valor:</label>
          <input type="number" [(ngModel)]="novaTransacao.valor" name="valor" required>
        </div>

        <div>
          <label>Tipo:</label>
          <select [(ngModel)]="novaTransacao.tipo" name="tipo">
            <option value="Receita">Receita</option>
            <option value="Despesa">Despesa</option>
          </select>
        </div>

        <div>
          <label>Categoria:</label>
          <input [(ngModel)]="novaTransacao.categoria" name="categoria" placeholder="Ex: Alimentação" required>
        </div>

        <button type="submit">Registrar</button>
      </form>
    </div>
  `,
  styles: [`
  .container { 
    max-width: 500px; 
    margin: 2rem auto; 
    background: var(--surface);
    padding: 2.5rem; 
    border-radius: 1rem; 
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }
  h2 { margin-top: 0; color: var(--text-main); margin-bottom: 1.5rem; text-align: center; }
  
  label { 
    display: block; 
    margin-bottom: 0.5rem; 
    color: var(--text-main); 
    font-weight: 500; 
    font-size: 0.9rem; 
  }
  
  div { margin-bottom: 1.5rem; }
  
  button { 
    width: 100%; 
    padding: 1rem; 
    font-size: 1rem; 
    margin-top: 1rem;
  }
`]
})
export class CadastroComponent {
  private financeService = inject(FinanceService);
  private router = inject(Router);

  novaTransacao: Transacao = {
    descricao: '',
    valor: 0,
    tipo: 'Despesa', // Valor padrão
    categoria: '',
    data: new Date()
  };

  salvar() {
    this.financeService.addTransacao(this.novaTransacao).subscribe(() => {
      alert('Transação registrada com sucesso!');
      this.router.navigate(['/']); // Volta para a lista
    });
  }
}