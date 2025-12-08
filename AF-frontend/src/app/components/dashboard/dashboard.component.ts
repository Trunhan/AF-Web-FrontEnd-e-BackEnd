// src/app/components/dashboard/dashboard.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService } from '../../services/finance.service';
import { Transacao } from '../../models/transacao.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule], // Importante para *ngFor e pipes
  template: `
    <div class="container">
      <h2>Painel Financeiro</h2>
      
      <div class="saldo-card" [class.negativo]="saldo < 0">
        <h3>Saldo Atual: {{ saldo | currency:'R$' }}</h3>
      </div>

      <div class="filtros">
        <button (click)="filtrar('Todas')">Todas</button>
        <button (click)="filtrar('Receita')">Receitas</button>
        <button (click)="filtrar('Despesa')">Despesas</button>
      </div>

      <div class="lista">
        @for (t of transacoesFiltradas; track t._id) {
          <div class="item" [style.border-left]="getCorCategoria(t.categoria)">
            <div class="info">
              <strong>{{ t.descricao }}</strong>
              <small>{{ t.categoria }} | {{ t.data | date:'dd/MM/yyyy' }}</small>
            </div>
            <div class="valor" [class.receita]="t.tipo === 'Receita'" [class.despesa]="t.tipo === 'Despesa'">
              {{ t.valor | currency:'R$' }}
            </div>
            <button (click)="remover(t._id!)">🗑️</button>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
  .container { max-width: 800px; margin: 0 auto; padding: 0 1rem 2rem; }
  
  .saldo-card { 
    background: linear-gradient(135deg, var(--primary), #46e5a3ff); 
    color: white; 
    padding: 2.5rem; 
    border-radius: 1rem; 
    text-align: center; 
    margin-bottom: 2rem; 
    box-shadow: 0 10px 15px -3px rgba(37, 99, 235, 0.3);
  }
  .saldo-card h3 { margin: 0; font-size: 2rem; font-weight: 700; }
  .saldo-card.negativo { background: linear-gradient(135deg, var(--danger), #b91c1c); }

  .filtros { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; overflow-x: auto; padding-bottom: 5px; }
  .filtros button { 
    background-color: white; 
    color: var(--text-sec); 
    border: 1px solid var(--border);
    padding: 0.5rem 1rem;
    border-radius: 2rem; /* Botões arredondados */
  }
  .filtros button:hover { border-color: var(--primary); color: var(--primary); background: white; }

  .lista { display: flex; flex-direction: column; gap: 1rem; }
  .item { 
    background: var(--surface); 
    padding: 1.25rem; 
    border-radius: 0.75rem; 
    display: flex; 
    justify-content: space-between; 
    align-items: center; 
    box-shadow: 0 1px 2px rgba(0,0,0,0.05);
    border-left-width: 5px;
    border-left-style: solid;
    transition: transform 0.2s;
  }
  .item:hover { transform: translateX(5px); }
  
  .info strong { display: block; font-size: 1.1rem; color: var(--text-main); }
  .info small { color: var(--text-sec); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px; }
  
  .valor { font-weight: 700; font-size: 1.2rem; }
  .receita { color: var(--success); }
  .despesa { color: var(--danger); }
  
  button.delete-btn { 
    background: transparent; 
    color: #9ca3af; 
    padding: 5px; 
    font-size: 1.2rem;
  }
  button.delete-btn:hover { color: var(--danger); background: transparent; transform: none; }
`]
})
export class DashboardComponent implements OnInit {
  private financeService = inject(FinanceService);
  
  listaCompleta: Transacao[] = [];
  transacoesFiltradas: Transacao[] = [];
  saldo = 0;

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.financeService.getTransacoes().subscribe(dados => {
      this.listaCompleta = dados;
      this.transacoesFiltradas = dados;
      this.calcularSaldo();
    });
  }

  calcularSaldo() {
    this.saldo = this.listaCompleta.reduce((acc, t) => {
      return t.tipo === 'Receita' ? acc + t.valor : acc - t.valor;
    }, 0);
  }

  filtrar(tipo: string) {
    if (tipo === 'Todas') {
      this.transacoesFiltradas = this.listaCompleta;
    } else {
      this.transacoesFiltradas = this.listaCompleta.filter(t => t.tipo === tipo);
    }
  }

  remover(id: string) {
    if(confirm('Deseja apagar?')) {
      this.financeService.deleteTransacao(id).subscribe(() => this.carregarDados());
    }
  }

  // Requisito: Colorir conforme categoria
  getCorCategoria(categoria: string): string {
    const cores: Record<string, string> = {
      'Alimentação': '5px solid orange',
      'Salário': '5px solid green',
      'Transporte': '5px solid blue',
      'Lazer': '5px solid purple'
    };
    return cores[categoria] || '5px solid gray';
  }
}