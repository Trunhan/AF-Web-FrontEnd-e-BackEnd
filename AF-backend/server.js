import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors'; // Importante para o Angular acessar

const app = express();
app.use(express.json()); // Habilita leitura de JSON [cite: 1003]
app.use(cors()); // Habilita acesso externo (Angular) [cite: 991]

// --- CONEXÃO COM O BANCO ---
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Conectado ao MongoDB')) // [cite: 1006]
  .catch(err => console.error('Erro na conexão:', err.message)); // [cite: 1009]

// --- MODELO (SCHEMA) ---
// Adaptado do slide 8[cite: 1013]. 
// Em vez de Aluno, criamos Transacao.
const transacaoSchema = new mongoose.Schema({
  descricao: { type: String, required: true },
  valor: { type: Number, required: true },
  tipo: { type: String, required: true }, // 'Receita' ou 'Despesa'
  categoria: { type: String, required: true },
  data: { type: Date, default: Date.now }
});

const Transacao = mongoose.model('Transacao', transacaoSchema); // [cite: 1019]

// --- ROTAS ---

// Rota 1: Listar todas as transações (GET)
// Adaptado do slide 10 [cite: 1034]
app.get('/transacoes', async (req, res) => {
  try {
    const lista = await Transacao.find(); // Busca tudo no banco [cite: 1035]
    res.json(lista);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rota 2: Criar nova transação (POST)
// Adaptado do slide 9 [cite: 1026]
app.post('/transacoes', async (req, res) => {
  try {
    const nova = await Transacao.create(req.body); // Salva no banco [cite: 1027]
    res.status(201).json(nova);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Rota 3: Excluir transação (DELETE)
// Adaptado do slide 15 [cite: 1175]
app.delete('/transacoes/:id', async (req, res) => {
  try {
    await Transacao.findByIdAndDelete(req.params.id); // Remove pelo ID [cite: 1180]
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Iniciar servidor
app.listen(process.env.PORT, () => {
  console.log(`Servidor rodando na porta ${process.env.PORT}`); // [cite: 1040]
});