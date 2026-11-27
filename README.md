# POC Clientes IA

POC didático de um fluxo vertical com Angular, Quarkus Funqy HTTP, PostgreSQL e
Liquibase, especificado com Spec Kit.

> **Estado:** MVP de cadastro e listagem implementado. Builds e testes automatizados
> foram executados localmente em 27/11/2026. A combinação de versões é uma linha
> histórica para aprendizado: Quarkus 3.20 encerrou seu período LTS e Funqy HTTP
> está em preview; não é uma recomendação para produção.

## Escopo

1. Cadastrar clientes pela interface Angular.
2. Gerar UUIDs e persistir clientes no PostgreSQL.
3. Listar os clientes cadastrados.
4. Gerenciar o schema com Liquibase.
5. Testar interface e funções HTTP, incluindo respostas de erro e lista vazia.

| Campo | Regra |
|---|---|
| `id` | UUID gerado pelo backend |
| `name` | Obrigatório; nomes em branco são rejeitados |
| `email` | Opcional; ausente ou vazio é armazenado como `null`; não é único |

Busca por ID, edição, exclusão, autenticação, Kafka, outros serviços e deploy em
Knative ficam fora do MVP.

## Contrato HTTP

O backend expõe somente funções Funqy; não há Quarkus REST.

| Método e caminho | Função | Resultado |
|---|---|---|
| `POST /createClient` | Cadastro | Cliente persistido com UUID |
| `GET /listClients` | Listagem | Array JSON; sem registros, `[]` |

Exemplo de cadastro:

```json
{
  "name": "Ana Souza",
  "email": "ana@example.test"
}
```

O backend rejeita nomes vazios ou compostos apenas por espaços. A interface mostra
erros de transporte/função sem apresentá-los como sucesso ou como uma lista vazia.
Funqy não define aqui um corpo ou status estável para exceções.

## Organização

```text
frontend/                     Angular, formulário e lista
backend/                      Quarkus, funções Funqy, serviço e repositório Panache
database/liquibase/           Changelogs versionados; fonte única do schema
.devcontainer/                Dev Container e Compose com PostgreSQL
.specify/                     Constituição, templates e workflow Spec Kit
.github/skills/               Skills locais do Spec Kit para Copilot
specs/001-clientes-mvp/       Spec, plano, contratos, quickstart e tarefas
```

O backend usa Hibernate ORM com Panache para persistência. A criação do schema é
responsabilidade do Liquibase; o Hibernate não gera nem altera tabelas.

## Linha de base

| Tecnologia | Versão fixada |
|---|---:|
| Angular / Angular CLI | `20.3.35` |
| Node.js | `22.23.5` |
| TypeScript | `5.9.3` |
| RxJS | `7.8.2` |
| Quarkus Platform | `3.20.6.2` |
| Java | `21.0.13` |
| Maven Wrapper | `3.9.9` |
| PostgreSQL | `16.16` |
| Liquibase Core | `4.29.1` (gerenciado pelo BOM Quarkus) |
| PostgreSQL JDBC | `42.7.7` (gerenciado pelo BOM Quarkus) |

As versões Angular, TypeScript, RxJS e Quarkus estão fixadas nos manifests e lockfiles
correspondentes. O Dev Container fixa Node, Java e imagens por digest. Não sobrescreva
as versões de dependências gerenciadas pelo BOM Quarkus.

## Spec Kit e workflow

O repositório foi inicializado com Spec Kit `1.4.5`, integração Copilot e skills
habilitadas. O workflow local `speckit` (`1.0.2`) aplica gates de revisão entre
specificação e planejamento. Seus documentos estão em `specs/001-clientes-mvp/` e a
Constituição está em `.specify/memory/constitution.md`.

Para mudanças futuras, siga o ciclo de especificar, esclarecer quando necessário,
revisar, planejar, revisar, gerar tarefas, analisar e implementar. Os comandos
disponíveis incluem `/speckit-specify`, `/speckit-clarify`, `/speckit-plan`,
`/speckit-tasks`, `/speckit-analyze` e `/speckit-implement`. Não é necessário
reinicializar o Spec Kit neste repositório.

As skills locais do Spec Kit ficam em `.github/skills/`. Nenhum MCP externo foi
configurado para este MVP; avalie cada integração futura por necessidade e permissões
mínimas, especialmente antes de conceder acesso a bancos ou migrações.

## Execução local no Windows

Pré-requisitos: Node.js `22.23.5`, Java `21.0.13`, Maven `3.9.9` (ou Maven Wrapper
funcional) e Docker Engine.

### 1. Iniciar PostgreSQL

Na raiz do repositório:

```powershell
docker compose --env-file .devcontainer/.env.example -f .devcontainer/compose.yaml up -d --wait postgres
```

O serviço publica a porta `5432` e guarda os dados em um volume Docker. As credenciais
do arquivo `.env.example` são somente para desenvolvimento local; não as reutilize em
outros ambientes.

### 2. Iniciar o backend

No PowerShell, na pasta `backend/`:

```powershell
$env:QUARKUS_DATASOURCE_JDBC_URL = "jdbc:postgresql://localhost:5432/clientes_dev"
$env:QUARKUS_DATASOURCE_USERNAME = "clientes_dev"
$env:QUARKUS_DATASOURCE_PASSWORD = "replace-with-local-only-value"
mvn quarkus:dev
```

O Liquibase aplica as migrações no startup. O backend fica disponível em
`http://localhost:8080`. Sem URL de datasource, Quarkus pode usar Dev Services quando
Docker estiver acessível.

### 3. Iniciar o frontend

Na pasta `frontend/`:

```powershell
npm ci
npm start
```

A aplicação fica em `http://localhost:4200` e chama o backend em `http://localhost:8080`.

### 4. Executar os testes

Para os testes Java, mantenha PostgreSQL ativo e, na pasta `backend/`, configure as
mesmas três variáveis de datasource acima e execute:

```powershell
mvn test
```

Na pasta `frontend/`:

```powershell
npm test -- --watch=false
npm run build
```

Para parar o serviço PostgreSQL:

```powershell
docker compose --env-file .devcontainer/.env.example -f .devcontainer/compose.yaml down
```

## Validação registrada

- Backend: `mvn test` — 5 testes passaram contra PostgreSQL 16.16 via Compose, cobrindo
  cadastro, UUID, e-mail opcional/repetido, rejeição de nome em branco, listagem e
  resposta vazia.
- Frontend: `npm test -- --watch=false` — 7 testes passaram; `npm run build` — build
  de produção concluído.
- Neste host, Maven global `3.9.9` foi usado porque o download do Wrapper encontrou
  uma falha de certificado PKIX. Também foi usado datasource explícito, pois a
  descoberta Docker do Testcontainers não funcionou neste ambiente; nenhum teste foi
  desabilitado.
- O host de validação estava em Node `20.19.0` e Java `21.0.10`, ambos compatíveis com
  as versões fixadas. O Dev Container declara Node `22.23.5` e Java `21.0.13`.

## Evoluções futuras

Antes de qualquer uso produtivo, propor separadamente a atualização do baseline
Quarkus e a reavaliação do preview Funqy. Knative Serving é uma evolução futura; não
adicionar agora dependências, manifestos ou infraestrutura para essa plataforma.

## Referências

- [Angular — compatibilidade de versões](https://angular.dev/reference/versions)
- [Angular — Agent Skills](https://angular.dev/ai/agent-skills)
- [Agent Skills — especificação](https://agentskills.io/specification)
- [GitHub Spec Kit](https://github.com/github/spec-kit)
- [Quarkus 3.20 — guia Funqy HTTP](https://quarkus.io/version/3.20/guides/funqy-http)
- [Quarkus 3.20 — guia Hibernate ORM](https://quarkus.io/version/3.20/guides/hibernate-orm)
- [Quarkus 3.20 — guia Liquibase](https://quarkus.io/version/3.20/guides/liquibase)
- [PostgreSQL — política de versões](https://www.postgresql.org/support/versioning/)
