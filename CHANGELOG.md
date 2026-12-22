# Changelog

Todas as alterações relevantes deste projeto serão documentadas neste arquivo. O formato baseia-se no [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), e este projeto segue o [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v2.3.0]

### Adicionado
- Página de visualização detalhada de membro (show) com histórico de admissões
- Página de visualização detalhada de visitante (show)
- Campo `record_source` para identificar origem do cadastro de visitante (Interno/Externo)
- Situação "Pendente" para membros em processo de admissão
- Tipos dedicados para Member, Visitor, Admission e Pagination no frontend
- Componente DataTable reutilizável para exibição de dados no frontend
- Utilitário createHandlers para ações de recursos no frontend

### Alterado
- Atualiza versão do PHP de 8.5.13 para 8.5.14
- Refatora tipos de exclusão de membros (Exclusão por Disciplina, Pedido, Ausência)
- Adiciona "Jurisdição Assumida por outra Igreja" como motivo de demissão
- Exibe total de membros no cabeçalho da página e de cada aba da listagem (index)
- Extrai lógica de formulários para componentes compartilhados

### Corrigido
- Whitespace no VisitorController

## [v2.2.1]

### Adicionado
- Componentes de formulário reutilizáveis para membros e visitantes (TextField, SelectField)
- Tipos TypeScript para membros e visitantes

### Alterado
- Paginação da listagem de membros agora mantém filtros entre páginas via query strings nomeadas
- Layout do relatório de membros usa grid responsivo (grid-cols-1 md:grid-cols-4)
- Tabelas do sistema agora têm rolagem horizontal responsiva com `.table-container`
- Extrai lógica de formulários de membros e visitantes para componentes reutilizáveis
- Simplifica páginas de criação e edição usando componentes de formulário compartilhados
- Refatora testes para usar função compartilhada `registerCrudTests()`, reduzindo duplicação de código

## [v2.2.0]

### Adicionado
  - Sistema de relatório de visitantes com filtros por data, idade e origem da visita
  - Geração de PDF com listagem de visitantes em formato paisagem
  - Página de interface para configuração de filtros do relatório
  - Permissões visitors_report.index e visitors_report.generate
  - Testes automatizados para o módulo de relatório de visitantes

### Alterado
  - Orientação padrão do PDF alterada de portrait para landscape

## [v2.1.10]

### Corrigido
  - Atualiza política de restart dos containers de "no" para "unless-stopped" no template do Ansible para deploy

## [v2.1.9]

### Alterado
  - Atualiza política de restart dos containers de "no" para "unless-stopped"

## [v2.1.8]

### Corrigido
  - Inverte valores dos enums MembershipStatus e MembershipType para refletir semântica correta (Status: Ativo/Rol Separado/Demitido, Tipo: Comungante/Não Comungante)
  - Corrige referências nos formulários de criação e edição de membros
  - Corrige labels na tabela de histórico de movimentações (Status → Tipo, Data de Admissão → Ata de Admissão)
  - Atualiza controller e testes para usar campos corretos
  
## [v2.1.7]

### Adicionado
  - Adiciona versão da aplicação na internface do usuário para facilitar identificação

### Alterado
  - Atualiza versão do PHP para 8.5.13 no workflow de teste de integração

### Corrigido
  - Adiciona variável VITE_APP_NAME no estágio de build da imagem para que não seja usado apenas Laravel

## [v2.1.6]

### Corrigido
  - Adiciona arquivo resources/css/report.css na imagem Docker
  - Geração de relatório de membros agora exibe PDF inline no navegador em vez de forçar download

## [v2.1.5]

### Alterado
  - Atualiza PHP base para 8.5.13 no container Docker (https://www.php.net/ChangeLog-8.php#8.5.13)
  - Atualiza biblioteca libzstd1 para corrigir vulnerabilidade de segurança
  - Atualiza dependências do Composer para correção de vulnerabilidades de segurança

## [v2.1.4]

### Corrigido
  - Redirecionamento incorreto de https para http quando usado com proxy reverso
  
## [v2.1.3]
  
### Adicionado
  - Configuração do Ansible para desativar avisos de depreciação
  
### Corrigido
  - Script de verificação de instância pré-deploy
    - Remove mensagem de sucesso duplicada
  - Workflow de deploy
    - Remove dependência do secret SSH_PORT
    - Simplifica validação de prontidão da instância

## [v2.1.2]

### Corrigido
  - Script de verificação de instância pré-playbook
  - Workflow de deploy
    - Adiciona variável de ambiente para porta SSH

## [v2.1.1]

### Corrigido
  - Erros gerados pelo ansible-lint
    - All names should start with an uppercase letter.
    - No new line character at the end of file
    - File permissions unset or incorrect.
    - Variables names from within roles should use ***_ as a prefix. (register: validate_app_path)
    - File permissions unset or incorrect.
    - File permissions unset or incorrect.
    - Variables names from within roles should use ***_ as a prefix. (register: compose_create_services)
    - Variables names from within roles should use ***_ as a prefix. (set_fact: ***_volume_created)
    - Trailing spaces

## [v2.1.0]

### Adicionado
  - Sistema de deploy automatizado com Ansible e GitHub Actions (workflow dispatch)
  - Playbook Ansible para provisionamento de instância de produção
  - Templates docker-compose.yml e .env para deploy
  - Documentação de implantação em docs/Deploy.md
  - Script de verificação de prontidão da instância (tests/instance_check.sh)

## [v2.0.1]

### Corrigido
  - Substitui User::factory()->create() por firstOrCreate() para evitar dependência do Faker em produção
  - Renomeia DatabaseSeeder para MasterUserSeeder para melhor identificação
  - Substitui comando docker na documentação (docker exec vs docker compose exec)

## [v2.0.0]

### Adicionado
  - Migração completa do framework CakePHP 2.x para Laravel 13
  - Novo frontend com React/TypeScript utilizando Inertia.js
  - Sistema de autenticação com Laravel Fortify
  - Interface de usuário responsiva com componentes UI
  - Testes automatizados com Pest.php
  - Módulo de gerenciamento de membros
  - Módulo de gerenciamento de visitantes
  - Módulo de relatórios de membros
  - Módulo de gerenciamento de grupos e permissões
  - Extensão PHP GD para manipulação de imagens
  - RequestHelper para sanitização de dados
  - Container Docker modernizado com multi-stage build
  - Documentação auxiliar da aplicação e workflows de CI/CD
  
### Removido
  - Framework CakePHP 2.x completo (lib/Cake)
  - Plugins do CakePHP (Biblioteca, Patrimonio, Secretaria)
  - Visualizações e controladores do CakePHP (app/Controller, app/Model, app/View)
  - Configurações e rotas antigas do CakePHP
  - Integração com Facebook e autenticação OAuth
  - Módulos removidos da versão 1.4 (Escolaridades, Estados, Dons, Mapa de Membros)
  - Estrutura de banco de dados schema.sql (substituído por migrations)
  
### Alterado
  - Sistema de banco de dados com migrations Laravel
  - Gerenciamento de dependências com Composer e npm/pnpm
  - Centralização de opções dos selects em Enums
  - Padronização de validações, testes e views em todos os módulos
  
### Corrigido
  - Validação de nomes (campos obrigatórios)
  - Mensagens de retorno em controllers de permissões
  - Testes do módulo de usuários
  - Mensagens de falha em operações de escrita (store, update, destroy)
  - Workflows de CI/CD
    - Variáveis de ambiente, dependência entre jobs e nomenclatura de arquivos

## [v1.4.1]

### Corrigido
- Erro de digitação no model Contato.php
- Função toggleField.js que permitia valores fora das opções explícitas nos selects
- Máscaras de telefone (adicina máscara para fixo e celular) e RG
- BaseValidator que gerava campos não utilizados e erros silenciosos
  - Remove métodos de validação complexos (validateEmail, validatePhone, validateAllFields)
  - Mantém apenas método sanitizeFields() para sanitização
- Módulo Congregações com nomenclatura inconsistente
  - Renomeia controller de CongregacaosController para CongregacoesController
  - Renomeia model CongregacaoEndereco para EnderecoCongregacao
  - Renomeia tabela congregacao_enderecos para enderecos_congregacoes
  - Altera relacionamento de hasMany para hasOne na model Congregacao
  - Atualiza referências em AppController e views

## [v1.4.0]

### Removido
- Integração completa com Facebook (SDK, plugin, autenticação OAuth)
  - Remove plugin Facebook, vendor e bibliotecas
  - Remove provedores de autenticação Facebook, Google e Twitter
  - Remove campo facebook_id da tabela users
- Módulo de Escolaridades (controller, model, views, tabela)
- Módulo de Estados (tabela estados, campo estado_id de membros e endereços)
- Módulo de Dons (controller, views, tabela)
- Relatório "Mapa de Membros" (controller, views)
- Campo empresa da tabela membros

### Alterado
- Remove referência a fblogin nos controllers AppController e UsersController
- Remove referência a estado_id nos controllers
- Extrai opções de escolaridade para variável em formulários de membros
- Limpa referências ao modelo Estado nos controllers de Congregações e Relatórios
- Reorganiza menu principal com novos em ordem alfabética

## [v1.3.1]

### Alterado
- Scripts de teste de estado de container `app_container_status.sh` e `db_container_status.sh`
  - Adicionada validação de parâmetro <nome_do_container> para verificar se o nome do container foi passado

## [v1.3.0]

### Adicionado
- Script `db_container_status.sh` para verificação específica do
container de banco de dados

### Alterado
- Separa verificação de container de banco e aplicação no workflow de
testes
- Renomeia scripts de verificação para nomenclatura mais descritiva
(`app_container_status.sh`, `app_health_check.sh`)

## [v1.2.0]

### Adicionado
- Sistema de histórico de movimentações de membros
  - Cria tabelas `historico_membros` e `movimentacao_historico`
  - Registra automaticamente mudanças de tipo (Comungante/Não comungante)
  - Exibe histórico de movimentações na view de edição de membros
  - Armazena usuário responsável e data da alteração
- Campos de ordem e ata de admissão/demissão nos formulários de membros
  - Adiciona campos `ordemadmissao`, `ataadmissao` e `atademissao`
  - Exibe número de ordem de admissão na listagem de membros (index)
  - Toggle JavaScript para campo `atademissao` em membros inúmeros

### Corrigido
- Ortografia na mensagem de exceção de membro inválido
- Inconsistência nos IDs de usuários, churchs e permissões no schema
- Criação de usuário com `church_id` NULL no método `add()`

### Alterado
- Substitui campo `ativo` por `situacao` para melhor clareza
- Campo `tipo` de ENUM para INT
- Remove aba "Não Comungantes" da listagem na view index
- Padroniza uso de `empty` nos selects de formulários de membros

### Removido
- Condição de exibição de membros no model

## [v1.0.1]

### Adicinoado
- Variável para utilização de imagem no arquivo .env.examples

### Corrigido
- Definição da imagem usada pelo docker-compose.yaml

## [v1.0.0]

### Adicionado
- Adiciona pipeline de CI/CD com GitHub Actions:
  - pull_request.yml: Validação de PRs (build, scan, test)
  - push_main.yml: CI/CD completo para branch main (build, scan, test, publish e release)
  - changes.yml: Filtro para detectar mudanças em app/** e docker/**
  - build.yml: Build da imagem Docker a partir do diretório build/
  - scan.yml: Scanner de vulnerabilidades com Trivy
  - test.yml: Testes de integração com container e verificação de estado da aplicação
  - publish.yml: Publica imagem no GitHub Container Registry
  - release.yml: Criação automática de releases baseado no CHANGELOG.md

## [v1.0.0-beta]

### Adicionado
- Adiciona campo 'nomeconjuge' no módulo Membros (2026-01-14)
- Adiciona campos no módulo Membros (2026-01-14)
- Adiciona campos no módulo Membros (2026-01-14)
- Adiciona campo 'Motivo Demissão' no módulo Membros (2025-11-14)
- Adiciona situação "Separados" para membros em Rol Separado (2025-10-21)
- Adiciona serviço de validação e sanitização de dados (2026-06-16)
- Adiciona deploy contínuo (2026-06-02)
- Adiciona estrutura para schema.sql em branco (2026-03-11)
- Adiciona lista de presença - módulo Relatórios (2025-11-18)
- Cria diretório para receber arquivos de infraestrutura (containers docker) (2026-02-27)
- Cria estrutura inicial do projeto (2025-10-21)

### Corrigido
- Corrige carregamento de scripts .js na view de edição de membros (2026-08-31)
- Corrige o preenchimento de cargo enquanto não definido (2025-11-14)
- Corrige mensagem quando não há nenhum registro no banco (atas) (2025-10-21)
- Corrige campo de busca para cada view/controller (2025-10-21)
- Corrige arquivo .gitignore (2025-10-21)

### Alterado
- Refatora função index para reaproveitar condições de busca (2026-08-26)
- Reorganiza o layout dos campos para melhorar usabilidade (2026-08-26)
- Atualiza formulários de visitantes (2026-06-02)
- Melhora utilização de scripts js na view membros (2026-03-17)
- Atualiza schema.sql com novos campos na tabela visitantes (2026-03-12)
- Atualiza schema.sql com tabela visitantes (2026-03-11)
- Altera coleta de dados para conexão com banco (2026-03-11)
- Atualiza .gitignore considerando arquivo de variáveis de ambiente (2026-02-27)
- Separação dos campos 'Batizado e Profissão de Fé' (2025-11-14)
- Atualiza situação dos membros para Comungantes, Não Comungantes, Rol Separado, Demitidos (2025-11-14)
- Atualiza situação dos membros para (Comungantes, Não Comungantes, Separados e Excluídos) (2025-11-05)
- Não sincroniza arquivos de perfis e atas com o github (2025-10-21)
- Alteração de tamanho de fonte na view edit para 'Arquivos da Ata' (2025-10-21)
- Atualização de botão 'Remover Filtros' (2025-10-21)
- Alteração do campo de filtro 'Ativo' para 'Situação' (2025-11-14)
- Atualização de função de busca, considerando membros com situação diferente (2025-10-21)
- Atualização do arquivo .gitignore (2025-10-21)

## Removido
- Remove campos de adição de parente/relacionamento das views de membros (2026-08-26)
- Remove função search não utilizada e arquivos órfãos (2026-08-26)
- Remove função teste de botão (2025-11-14)
- Remoção de movimentação de membros nas atas (2025-10-21)
- Remoção de comentários dispensáveis no controller de atas (2025-10-21)

[Unreleased]: https://github.com/mafpbiaggi/sgi/compare/1.0.0...HEAD
[v1.0.0-beta]: https://github.com/mafpbiaggi/sgi/releases/tag/v1.0.0-beta
[v1.0.0]: https://github.com/mafpbiaggi/sgi/releases/tag/v1.0.0
[v1.0.1]: https://github.com/mafpbiaggi/sgi/releases/tag/v1.0.1
[v1.2.0]: https://github.com/mafpbiaggi/sgi/releases/tag/v1.2.0
[v1.3.0]: https://github.com/mafpbiaggi/sgi/releases/tag/v1.3.0
[v1.3.1]: https://github.com/mafpbiaggi/sgi/releases/tag/v1.3.1
[v1.4.0]: https://github.com/mafpbiaggi/sgi/releases/tag/v1.4.0
[v2.0.0]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.0.0
[v2.0.1]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.0.1
[v2.1.0]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.1.0
[v2.1.1]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.1.1
[v2.1.2]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.1.2
[v2.1.3]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.1.3
[v2.1.4]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.1.4
[v2.1.5]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.1.5
[v2.1.6]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.1.6
[v2.1.7]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.1.7
[v2.1.8]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.1.8
[v2.1.9]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.1.9
[v2.1.10]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.1.10
[v2.2.0]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.2.0
[v2.2.1]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.2.1
[v2.3.0]: https://github.com/mafpbiaggi/sgi/releases/tag/v2.3.0
