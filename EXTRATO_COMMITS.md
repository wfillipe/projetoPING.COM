# Extrato de commits do PING.COM — branch `master`

De **12 a 29 de novembro de 2026**, a branch `master` registrou **16 commits, incluindo 1 merge**, de três autores. O extrato vai até o commit `55d0a57`. Nesse período, o projeto evoluiu da base em TypeScript para uma aplicação com interface integrada à API, persistência em SQLite, autenticação JWT e testes automatizados.

## Resumo das contribuições

| Autor no Git | Commits | Contribuição principal |
|---|---:|---|
| **Samuel Menezes** | 2 | Base da versão 2.0 e integração da interface com a API JWT. |
| **wfillipe** | 7 | SQLite e migrações, persistência dos dados, autenticação e controle de acesso, configuração do ambiente e testes automatizados. |
| **kalel-ifpb** | 7 | Assinatura e verificação de JWT, tratamento de erros, refatoração das rotas e do servidor e ajustes de documentação. |

## Histórico de commits

| Data | Commit | Autor | O que mudou |
|---|---|---|---|
| 12/11 | `d029536` | Samuel Menezes | Adicionou a base da versão 2.0, com back-end em TypeScript e interface web. |
| 22/11 | `e64fc95` | Samuel Menezes | Conectou a interface à API autenticada via JWT. |
| 22/11 | `6409913` | wfillipe | Configurou o SQLite e a migração inicial das tabelas de usuários, dispositivos e verificações. |
| 22/11 | `253e4f3` | wfillipe | Atualizou os modelos responsáveis pela persistência dos dados. |
| 22/11 | `4faeadb` | wfillipe | Implementou autenticação JWT e controle de acesso aos dados de cada conta. |
| 22/11 | `08ef2bb` | wfillipe | Centralizou as variáveis de ambiente e a validação do segredo JWT. |
| 22/11 | `152649c` | kalel-ifpb | Adicionou utilitários para padronizar os erros da API. |
| 22/11 | `ab75e6b` | kalel-ifpb | Implementou a assinatura e a verificação dos tokens JWT. |
| 22/11 | `47e8fbf` | kalel-ifpb | Aplicou `asyncHandler` às rotas para encaminhar erros ao tratador central. |
| 22/11 | `f23eb0a` | kalel-ifpb | Refatorou a configuração do servidor e aprimorou os cabeçalhos HTTP de segurança. |
| 22/11 | `6eb7576` | kalel-ifpb | Simplificou os tipos de autenticação e removeu a declaração da sessão antiga. |
| 22/11 | `0671efe` | kalel-ifpb | Atualizou o `.gitignore`. |
| 22/11 | `962080c` | kalel-ifpb | Renomeou o guia de migração para `README.md`. |
| 22/11 | `029683f` | wfillipe | Adicionou `.env.example`, atualizou a documentação e retirou o ZIP do repositório. |
| 22/11 | `e00633c` | wfillipe | Incorporou a branch `master-clone` à `master`. |
| 29/11 | `55d0a57` | wfillipe | Adicionou testes de validação de IP, autenticação via API com SQLite e fluxo de conta no navegador. |



