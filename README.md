# 🎯 AMW Dashboard - Sistema de Gestão de Tarefas

## 📋 Sobre o Projeto

Dashboard interativo desenvolvido para gerenciar as 21 ABAs (Áreas de Atuação) do movimento AMW, com foco na organização e acompanhamento das prioridades estratégicas.

## ✨ Funcionalidades Principais

### 📊 **Dashboard Interativo**
- Visualização completa das 21 ABAs
- Estatísticas em tempo real (total de tarefas, concluídas, progresso %)
- Design moderno com gradientes e efeitos glassmorphism
- Totalmente responsivo (desktop, tablet, mobile)

### 🎯 **Sistema de Prioridades**
- **💚 Alta Prioridade** - Tarefas críticas (verdes)
- **💛 Média Prioridade** - Tarefas importantes (amarelas)
- **🔥 Prioridades Atuais** - Destaque especial para tarefas urgentes

### 📱 **Interface Intuitiva**
- Cards expandíveis/colapsáveis
- Checkboxes persistentes (dados salvos no navegador)
- Filtros por prioridade
- Navegação rápida entre ABAs
- Animações suaves

### ⌨️ **Atalhos de Teclado**
- `Ctrl + E` - Exportar dados
- `Ctrl + R` - Limpar dados
- `ESC` - Colapsar todas as ABAs

## 📁 Estrutura do Projeto

```
amw-dashboard/
├── index.html          # Página principal
├── style.css           # Estilos CSS
├── script.js           # Funcionalidades JavaScript
└── README.md           # Documentação
```

## 🚀 Como Usar

### **1. Abrir o Dashboard**
```bash
# No navegador, abra o arquivo:
open /Users/juliajesus/Desktop/amw-dashboard/index.html
```

### **2. Navegação**
- **Clique no cabeçalho** de qualquer ABA para expandir/colapsar
- **Use os filtros** para ver apenas tarefas de alta ou média prioridade
- **Clique nas prioridades** destacadas para navegar rapidamente

### **3. Marcar Tarefas**
- **Clique nos checkboxes** para marcar tarefas como concluídas
- **Progresso é salvo automaticamente** no navegador
- **Estatísticas atualizadas** em tempo real

### **4. Exportar Dados**
- Use `Ctrl + E` para exportar todas as configurações
- Arquivo JSON será baixado automaticamente

## 📋 ABAs Implementadas

| ABA | Área | Tarefas | Prioridade |
|-----|------|---------|------------|
| 1 | Aplicativo & Devocional | 7 | 💚💛 |
| 2 | Redes Sociais & Conteúdo | 6 | 💛💚 |
| 3 | WhatsApp & Comunicação | 5 | 💛💚 |
| 4 | E-mails & Relacionamento | 6 | 💚💛 |
| 5 | Acessos & Senhas | 4 | 💛💚 |
| 6 | Mídias & Documentário | 4 | 💛💚 |
| 7 | Financeiro & Contabilidade | 4 | 💚 |
| 8 | Agenda da Associação | 4 | 💛💚 |
| 9 | Relacionamento Institucional | 4 | 💚💛 |
| 10 | Website | 3 | 💛💚 |
| 11 | Captação de Recursos | 4 | 💚💛 |
| 12 | Salas de Oração & Espiritual | 4 | 💚 |
| 13 | Mobilizadoras | 6 | 💚💛 |
| 14 | Pré-AMW (Rallies) | 5 | 💚💛 |
| 15 | Programação (Schedule) | 3 | 💚💛 |
| 16 | Evento Nacional - Brasília | 4 | 💛 |
| 17 | Influencers & Viagem Israel | 4 | 💚 |
| 18 | Mídia da Viagem do Purim | 5 | 💚💛 |
| 19 | Projetos & Alinhamentos | 4 | 💚💛 |
| 20 | Datas Sensíveis (Israel) | 3 | 💚 |
| 21 | Organização & Ferramentas | 4 | 💛💚 |

**Total: 90 tarefas distribuídas em 21 ABAs**

## 🔥 Prioridades Atuais (Destaque Especial)

1. **Aplicativo & Devocional** - ABA 1
2. **Linha Editorial** - ABA 2
3. **Viagem Israel** - ABA 17
4. **Media Kits** - ABA 11
5. **Estrutura Espiritual** - ABA 12
6. **Contador (Quinta-feira)** - ABA 7
7. **Site - Follow-up Jalen** - ABA 10

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos modernos com Flexbox/Grid
- **JavaScript ES6+** - Funcionalidades interativas
- **Font Awesome** - Ícones
- **Google Fonts (Poppins)** - Tipografia
- **LocalStorage** - Persistência de dados

## 📱 Responsividade

- **Desktop** (1200px+) - Layout completo
- **Tablet** (768px-1199px) - Layout adaptado
- **Mobile** (320px-767px) - Layout otimizado para toque

## 💾 Armazenamento

- **LocalStorage do navegador** - Dados persistem entre sessões
- **Sem necessidade de servidor** - Funciona offline
- **Export/Import** - Backup dos dados em JSON

## 🎨 Design System

### **Cores Principais**
- **Primária:** Gradiente roxo (#667eea → #764ba2)
- **Secundária:** Gradiente rosa (#f093fb → #f5576c)
- **Sucesso:** Verde (#22c55e)
- **Aviso:** Amarelo (#fbbf24)
- **Background:** Gradiente roxo (#667eea → #764ba2)

### **Tipografia**
- **Fonte:** Poppins (Google Fonts)
- **Pesos:** 300, 400, 500, 600, 700

## 🔧 Personalização

### **Adicionar Nova Tarefa**
```javascript
// No arquivo script.js, localize a ABA desejada e adicione:
<div class="task-item" data-priority="green">
    <input type="checkbox" id="taskX-Y">
    <label for="taskX-Y">Nova tarefa</label>
    <span class="priority-badge green">💚</span>
</div>
```

### **Modificar Cores**
```css
/* No arquivo style.css, altere as variáveis CSS */
:root {
    --primary-color: #667eea;
    --secondary-color: #f093fb;
    --success-color: #22c55e;
    --warning-color: #fbbf24;
}
```

## 📞 Suporte

Para dúvidas ou sugestões sobre o dashboard, entre em contato com a equipe de desenvolvimento.

---

**Desenvolvido com ❤️ para o movimento AMW**

*Dashboard v1.0 - 2024*

