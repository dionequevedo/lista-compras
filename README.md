# Comprar - Lista de Compras

Um aplicativo mobile de lista de compras desenvolvido com React Native e Expo, que permite aos usuários gerenciar itens de forma simples e intuitiva.

## 📱 Funcionalidades

- ✅ Adicionar novos itens à lista
- 🔄 Alternar status entre "Pendente" e "Comprado"
- 🗑️ Remover itens individualmente
- 🧹 Limpar toda a lista
- 🔍 Filtrar itens por status (Pendentes/Comprados)
- 💾 Persistência de dados local com AsyncStorage

## 🛠️ Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para desenvolvimento React Native
- **TypeScript** - Tipagem estática para JavaScript
- **AsyncStorage** - Armazenamento local de dados
- **Lucide React Native** - Biblioteca de ícones

## 📁 Estrutura do Projeto

```
src/
├── app/
│   └── Home/                 # Tela principal
├── components/
│   ├── Button/              # Componente de botão
│   ├── Filter/              # Componente de filtro
│   ├── Input/               # Componente de entrada de texto
│   ├── Item/                # Componente de item da lista
│   └── StatusIcon/          # Componente de ícone de status
├── storage/
│   └── itemStorage.ts       # Gerenciamento de dados locais
└── types/
    └── FilterStatus.ts      # Enum de status dos itens
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn
- Expo CLI
- Aplicativo Expo Go (para testar no dispositivo)

### Instalação

1. Clone o repositório:
```bash
git clone [url-do-repositorio]
cd comprar
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto:
```bash
npm start
```

4. Escaneie o QR Code com o aplicativo Expo Go ou execute em um emulador.

### Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm run android` - Executa no emulador Android
- `npm run ios` - Executa no emulador iOS
- `npm run web` - Executa na web

## 🎯 Como Usar

1. **Adicionar Item**: Digite o nome do item no campo de entrada e pressione "Adicionar"
2. **Marcar como Comprado**: Toque no ícone de status ao lado do item
3. **Filtrar Itens**: Use os filtros "Pendentes" e "Comprados" para visualizar diferentes categorias
4. **Remover Item**: Toque no ícone de lixeira para remover um item específico
5. **Limpar Lista**: Use o botão "Limpar" para remover todos os itens

## 🏗️ Componentes Principais

### `Home`
Tela principal que gerencia o estado da aplicação e renderiza todos os componentes.

### `Item`
Componente que representa um item individual da lista com opções de status e remoção.

### `Filter`
Componente de filtro que permite alternar entre visualizações de itens pendentes e comprados.

### `itemsStorage`
Módulo responsável pelo gerenciamento de dados locais usando AsyncStorage.

## 📦 Dependências Principais

```json
{
  "expo": "~53.0.20",
  "react": "19.0.0",
  "react-native": "0.79.5",
  "@react-native-async-storage/async-storage": "2.1.2",
  "lucide-react-native": "^0.525.0"
}
```

## 🎨 Design

O aplicativo possui um design clean e moderno com:
- Interface intuitiva e amigável
- Cores consistentes e acessíveis
- Ícones claros para diferentes estados
- Layout responsivo

## 🔧 Configuração de Caminhos

O projeto utiliza path mapping configurado no `tsconfig.json` para imports mais limpos:

```typescript
"paths": {
  "@components/*": ["./src/components/*"],
  "@assets/*": ["./src/assets/*"],
  "@storage/*": ["./src/storage/*"],
  "@types/*": ["./src/types/*"]
}
```

## 📄 Licença

Este projeto é de uso educacional e foi desenvolvido como parte da formação React Native da Rocketseat.

## 👨‍💻 Desenvolvedor

Desenvolvido por Dione Quevedo como projeto de estudos.