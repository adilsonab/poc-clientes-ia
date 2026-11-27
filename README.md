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
| Java | `21.0.13.1` (Temurin) |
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

## Desenvolvimento pelo Dev Container

Este é o fluxo principal: Node, Java, Maven, PostgreSQL, dependências do Chrome
Headless e comandos de build/teste ficam no Dev Container. No host, instale apenas
Docker Desktop (ou Docker Engine), VS Code e a extensão **Dev Containers**.

1. Abra a pasta do repositório no VS Code.
2. Execute **Dev Containers: Reopen in Container** pela paleta de comandos e aguarde
   o workspace e o PostgreSQL ficarem prontos. Na primeira abertura, a imagem é
   construída com versões fixadas e a senha padrão do banco é somente para
   desenvolvimento local.
3. Use terminais integrados do VS Code; os comandos abaixo são executados dentro do
   container, na pasta `/workspaces/poc-clientes-ia`.

Instale as dependências do frontend uma vez:

```bash
cd /workspaces/poc-clientes-ia/frontend
npm ci
```

Para executar, use terminais separados:

```bash
# Terminal 1 — backend; o datasource do Compose já está configurado
cd /workspaces/poc-clientes-ia/backend
mvn quarkus:dev
```

```bash
# Terminal 2 — frontend
cd /workspaces/poc-clientes-ia/frontend
npm start
```

O frontend fica em `http://localhost:4200`, o backend em `http://localhost:8080` e o
PostgreSQL em `localhost:5432`. O Compose mantém os dados em um volume Docker.
Para substituir os valores locais do banco, defina `POSTGRES_DB`, `POSTGRES_USER` e
`POSTGRES_PASSWORD` no ambiente usado para iniciar o Compose; não use os valores de
desenvolvimento em outros ambientes.

### Testes no Dev Container

Os testes Angular usam Chrome Headless Shell. Instale o navegador fixado (uma vez):

```bash
npx --yes @puppeteer/browsers@3.3.0 install \
  chrome-headless-shell@158.0.8127.88 \
  --path "$HOME/.cache/puppeteer"
```

Em um terminal de testes do frontend:

```bash
cd /workspaces/poc-clientes-ia/frontend
export CHROME_BIN="$HOME/.cache/puppeteer/chrome-headless-shell/linux-158.0.8127.88/chrome-headless-shell-linux64/chrome-headless-shell"
npm test -- --watch=false --browsers=ChromeHeadlessNoSandbox
npm run build
```

O launcher `ChromeHeadlessNoSandbox` é específico do container. Para validar o
backend, mantenha o PostgreSQL iniciado pelo Compose e execute:

```bash
cd /workspaces/poc-clientes-ia/backend
mvn clean test
```

## Validação registrada

- Backend no Dev Container: `mvn clean test` — 5 testes passaram com PostgreSQL
  16.16 via Compose.
- Frontend no Dev Container: `npm test -- --watch=false --browsers=ChromeHeadlessNoSandbox`
  — 7 testes passaram com Chrome Headless `158.0.8127.88`; `npm run build` concluiu
  o build de produção.
- Smoke de execução no Dev Container: `mvn quarkus:dev` iniciou e `GET /listClients`
  retornou `[]`; `npm start` respondeu HTTP 200 em `http://localhost:4200`. Os
  processos de smoke test foram encerrados após a verificação.
- Toolchain validada no container: Node `22.23.5`, npm `10.9.9`, Temurin Java
  `21.0.13.1` e Maven `3.9.9`.
- `npm ci` reportou 21 advisories nas dependências (15 moderados, 4 altos, 2 críticos).
  Não foi executado `npm audit fix`; avalie e corrija esses avisos em uma mudança
  específica, revisando compatibilidade e lockfile.
- Nesta rede, npm e Maven inicialmente não confiaram no certificado TLS apresentado
  pelo proxy. A validação passou após importar temporariamente a CA confiável no
  container; não desative a validação TLS. Em redes corporativas, configure a CA
  aprovada para as ferramentas dentro do container.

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
