# Sistema de Gerenciamento de Recursos para Hackathons

## 📝 Visão Geral do Projeto

Este projeto consiste no desenvolvimento de uma aplicação web robusta, projetada para auxiliar na organização e gestão de hackathons. O sistema centraliza o controle de materiais, a captação de patrocínios e a prestação de contas de forma transparente. A proposta surgiu da necessidade prática observada durante a organização do evento HackaBee, onde a falta de ferramentas específicas para gerenciar logística e finanças de forma centralizada se tornou um desafio.

A plataforma busca oferecer uma solução completa para equipes organizadoras, permitindo um planejamento mais eficiente dos recursos necessários e garantindo a transparência no uso dos valores arrecadados para todos os participantes e apoiadores.

## 💡 Motivação

Apesar da crescente popularidade dos hackathons, há uma carência de ferramentas especializadas que integrem a gestão financeira, a organização de materiais e a prestação de contas em um único local. Este projeto visa preencher essa lacuna, proporcionando uma solução prática e acessível para eventos de pequeno e médio porte, especialmente no contexto universitário. O desenvolvimento deste sistema também serviu como uma oportunidade para aplicar conceitos de Engenharia de Software e boas práticas do mercado.

## 🚀 Tecnologias Utilizadas

A aplicação foi desenvolvida com uma stack de tecnologias modernas e amplamente utilizadas no mercado, focando em desempenho, escalabilidade e facilidade de manutenção.

- **Frontend**: `React.js` com `TypeScript`
- **Backend**: `Node.js` com `TypeScript` e `Express.js`
- **Banco de Dados**: `PostgreSQL`
- **Controle de Versão**: `Git` e `GitHub`
- **Hospedagem**: `Railway` (com integração CI/CD via GitHub Actions)
- **Prototipação**: `Figma`

## ✨ Requisitos do Sistema

### Requisitos Funcionais

O sistema oferece as seguintes funcionalidades para a gestão de hackathons:

**Autenticação e Permissões**

- Criação de conta para novos usuários, com nome, email e senha.
- Autenticação de usuários por meio de login (email e senha).
- Alteração de dados do perfil (nome, email e senha).
- Permitir que o usuário delete sua própria conta.
- Gerenciar usuários com diferentes níveis de acesso (administrador e visualizador).
- Usuário criador do projeto poderá gerenciar as permissões de todos os outros usuários do projeto.
- Compartilhamento de permissões com outros usuários:
  - Permissão para alterar materiais.
  - Permissão para alterar doações.
  - Permissão para compartilhar permissões.

**Gestão de Projetos e Eventos**

- Visualização de projetos públicos, com ou sem login.
- Visualização de projetos privados criados pelo usuário ou que ele tenha permissão para acessar.
- Criação, edição e exclusão de projetos pelo usuário criador.
- Cadastro de materiais necessários, com descrição, quantidade e valor estimado.
- Atualização do status de aquisição dos materiais (pendente, adquirido, entregue).
- Registro de entradas financeiras, com identificação do patrocinador, forma de repasse e data.
- Anexar comprovantes (como notas fiscais e recibos) às despesas registradas.
- Possibilidade de alterar informações sobre materiais e doações, desde que o usuário possua as permissões necessárias.

**Transparência e Relatórios**

- Disponibilizar um painel público de transparência com dados financeiros consolidados, visível para todos.
- Exportação dos dados de projetos em formatos como PDF e CSV.

### Requisitos Não Funcionais

- **Usabilidade**: Interface responsiva e compatível com dispositivos móveis.
- **Segurança**: Backend com autenticação via `JWT` e proteção contra ataques comuns (XSS, CSRF).
- **Infraestrutura**: Hospedagem em plataforma de nuvem simplificada (`Railway`) com suporte a deploy automatizado via CI/CD (`GitHub Actions`).
- **Desempenho**: Tempo de carregamento de páginas de até 2 segundos para bases com até 500 registros.
- **Código**: Uso de versionamento com `Git`, seguindo boas práticas de desenvolvimento como _Clean Code_ e princípios `SOLID`.
- **Documentação**: Disponibilização da documentação da API REST e do manual do usuário em ambiente online acessível.

## 📄 Licença

Este projeto está sob a licença [CC BY-NC-ND 4.0 Internacional](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.pt). Conteúdos de terceiros referenciados na obra não são cobertos por esta licença.

---
