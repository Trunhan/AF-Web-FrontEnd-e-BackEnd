// src/app/models/transacao.model.ts
export interface Transacao {
  _id?: string;
  descricao: string;
  valor: number;
  tipo: 'Receita' | 'Despesa'; 
  categoria: string;
  data: Date;
}