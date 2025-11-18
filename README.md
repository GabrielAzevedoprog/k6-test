## 💾 Teste de Carga com k6

Este codigo demonstra a criação e execução de dois cenários distintos de teste de carga utilizando a ferramenta **k6** contra a API pública **Reqres** (`https://reqres.in/`). Os scripts foram separados para clareza, focando em diferentes padrões de tráfego.

-----

## 🚀 Estrutura do Projeto

O projeto contém dois arquivos JavaScript, cada um configurado para um cenário de teste específico:

  * **`test01.js`**: Implementa o Cenário 1 (Ramping VUs).
  * **`test02.js`**: Implementa o Cenário 2 (Constant Arrival Rate).

-----

## 🎯 Cenários de Teste

### 1\. Cenário 1 — Teste de Carga Leve (`test01.js`)

Este cenário utiliza o executor **`ramping-vus`** para simular um aumento e redução gradual no número de **Usuários Virtuais (VUs)**. É ideal para identificar a estabilidade da aplicação sob uma carga leve e variável.

| Configuração | Valor | Objetivo |
| :--- | :--- | :--- |
| **Executor** | `ramping-vus` | Simular tráfego crescente e decrescente. |
| **Endpoint** | `GET /api/users?page=2` | Buscar dados da segunda página de usuários. |
| **Duração Total** | 40 segundos | |
| **Fases** | 0 → 3 VUs (10s), 3 VUs (20s), 3 → 0 VUs (10s) |  |
| **Validação** | Resposta deve ser **`200 OK`**. |

### 2\. Cenário 2 — Teste de Carga Constante (`test02.js`)

Este cenário utiliza o executor **`constant-arrival-rate`** para garantir uma taxa constante de requisições por segundo. Isso simula uma carga de produção estável e sustentada.

| Configuração | Valor | Objetivo |
| :--- | :--- | :--- |
| **Executor** | `constant-arrival-rate` | Manter um fluxo constante de requisições. |
| **Endpoint** | `GET` e `POST` para `/api/users` | Misturar requisições de leitura e escrita. |
| **Taxa (`rate`)** | 10 iterações por segundo | Garantir 10 requisições (GET+POST) a cada segundo. |
| **Duração Total** | 1 minuto (60 segundos) | |
| **Validação** | `GET` deve ser **`200 OK`**. `POST` deve ser **`201 Created`**. |

-----

## ⚙️ Pré-requisitos e Execução

Para rodar estes testes, você precisa ter o **k6** instalado na sua máquina.

### Instalação do k6

Se você estiver no Windows e tiver o gerenciador de pacotes **Chocolatey**:

```bash
choco install k6
```

Se estiver no macOS e tiver o **Homebrew**:

```bash
brew install k6
```

### Execução dos Testes

Navegue até o diretório onde os arquivos estão salvos e execute cada cenário separadamente:

```bash
# 1. Executa o Cenário de Carga Leve
k6 run test01.js
```

```bash
# 2. Executa o Cenário de Carga Constante
k6 run test02.js
```

### 📈 Análise de Resultados

Após cada execução, o k6 exibirá um resumo completo no terminal, incluindo métricas de desempenho. Observe a seção **`thresholds`** (limites) para garantir que os critérios de sucesso (como baixa taxa de falha e tempo de resposta) foram atendidos.
