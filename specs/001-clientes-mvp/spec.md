# Feature Specification: Cadastro e Listagem de Clientes

**Feature Branch**: `001-clientes-mvp`

**Created**: 2026-11-27

**Status**: Ready for planning

**Input**: User description: "Criar um MVP simples de cadastro e listagem de clientes no monorepo Angular e Quarkus Funqy com PostgreSQL e Liquibase, mantendo o contrato básico aprovado: id UUID gerado pelo backend, nome obrigatório, email opcional sem unicidade; sem busca por ID, edição, exclusão, autenticação ou Knative nesta entrega."

## User Scenarios & Testing

### User Story 1 - Cadastrar cliente (Priority: P1)

Uma pessoa usuária informa o nome e, opcionalmente, o email de um cliente. Ao confirmar,
recebe confirmação do cadastro e o cliente fica disponível para consulta posterior.

**Why this priority**: O cadastro é a entrada principal de dados e o primeiro resultado
demonstrável do MVP.

**Independent Test**: Cadastrar um cliente válido e verificar a confirmação com seus
dados e identificador; confirmar que um nome ausente ou em branco não gera cadastro.

**Acceptance Scenarios**:

1. **Given** a tela de cadastro, **When** a pessoa informa um nome válido e um email
   opcional e confirma, **Then** o sistema registra o cliente, atribui um identificador
   único e mostra confirmação com os dados cadastrados.
2. **Given** a tela de cadastro, **When** a pessoa deixa o nome ausente ou em branco e
   confirma, **Then** o cadastro não é realizado e uma mensagem explica que o nome é
   obrigatório.
3. **Given** um cadastro válido, **When** o serviço de cadastro está indisponível,
   **Then** o sistema informa que não foi possível concluir e não mostra sucesso falso.

---

### User Story 2 - Consultar clientes cadastrados (Priority: P2)

Uma pessoa usuária abre a tela de clientes para visualizar os registros que já foram
cadastrados, incluindo o nome e, quando informado, o email.

**Why this priority**: A listagem permite confirmar que os cadastros foram preservados e
torna o fluxo útil para consulta cotidiana.

**Independent Test**: Disponibilizar registros de teste, abrir a tela e verificar que
cada cliente e seus atributos aparecem; repetir sem registros para validar o estado vazio.

**Acceptance Scenarios**:

1. **Given** clientes cadastrados, **When** a pessoa abre a tela de clientes, **Then**
   cada cliente aparece com seu identificador, nome e email quando houver.
2. **Given** nenhum cliente cadastrado, **When** a pessoa abre a tela de clientes,
   **Then** o sistema apresenta uma mensagem clara de lista vazia.
3. **Given** clientes já cadastrados, **When** a pessoa recarrega a tela após um novo
   cadastro, **Then** o cliente continua presente na lista.
4. **Given** que a consulta está indisponível, **When** a pessoa abre a tela,
   **Then** o sistema informa que não conseguiu carregar os clientes.

### Edge Cases

- Nome ausente, vazio ou composto apenas por espaços não pode gerar cadastro.
- Email pode ser omitido ou vazio; emails repetidos são aceitos neste MVP.
- Falha de cadastro ou consulta deve ser apresentada como erro, nunca como sucesso ou
  lista vazia.
- A lista sem registros deve ser distinguível de uma falha ao consultar.

## Requirements

### Functional Requirements

- **FR-001**: O sistema MUST permitir registrar um cliente com nome obrigatório e email
  opcional.
- **FR-002**: O sistema MUST rejeitar nome ausente, vazio ou composto apenas por espaços
  sem persistir um cliente.
- **FR-003**: O sistema MUST atribuir um identificador único a cada cliente cadastrado.
- **FR-004**: O sistema MUST preservar os dados de cada cadastro para consultas futuras.
- **FR-005**: O sistema MUST listar os clientes cadastrados com identificador, nome e
  email quando informado.
- **FR-006**: O sistema MUST informar claramente quando não houver clientes cadastrados.
- **FR-007**: O sistema MUST comunicar falhas de cadastro e de consulta sem apresentar
  resultado de sucesso.
- **FR-008**: O sistema MUST aceitar email ausente e emails repetidos.
- **FR-009**: O escopo MUST limitar-se ao cadastro e à listagem; busca por identificador,
  edição, exclusão, autenticação e deploy em Knative ficam fora desta entrega.

### Key Entities

- **Cliente**: Registro cadastrado por uma pessoa usuária, composto por identificador
  único, nome obrigatório e email opcional. Email não possui regra de unicidade.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Em todos os testes de cadastro válido, o sistema confirma os dados enviados
  e atribui um identificador ao novo cliente.
- **SC-002**: Em todos os testes com nome ausente ou em branco, nenhum cliente é criado e
  a pessoa recebe uma explicação.
- **SC-003**: Após recarregar a consulta, 100% dos clientes cadastrados nos cenários de
  teste continuam visíveis com os atributos informados.
- **SC-004**: A tela distingue corretamente os três estados verificáveis: lista com
  registros, lista vazia e falha ao consultar.

## Assumptions

- A aplicação atende um único conjunto compartilhado de clientes, sem contas ou perfis
  de usuários.
- O identificador é criado pelo backend e pode ser representado como UUID.
- O email é um atributo de amostra opcional; não há unicidade nem validação de domínio
  requerida para este MVP.
- Não há requisito de ordenação, busca, paginação ou edição da lista.
- Angular, Quarkus Funqy, PostgreSQL, Liquibase e suas versões fixadas no README são
  decisões de arquitetura do projeto, não requisitos visíveis para a pessoa usuária.
