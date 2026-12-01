# Implantação

O deploy de produção usa o Ansible para conectar-se por SSH à instância, gravar nela os arquivos `.env` e `docker-compose.yml` e iniciar os contêineres. O playbook deve ser executado a partir de `ansible/`.

## Execução local

### Pré-requisitos

- Python 3.13 e `venv`;
- acesso SSH à instância com permissão para usar `sudo`;
- Docker instalado na instância e a rede Docker informada em `SECONDARY_NETWORK`;
- uma chave privada SSH correspondente ao usuário remoto.

> A rede secundária é necessária por um motivo específico. Caso queira realizar uma implantação se comunicação com outras redes no Docker, basta remover as variáveis e conteúdos relacionados a ela nos arquivos do Ansible.

### Configurar o ambiente

Crie `ansible/.env` localmente com as variáveis abaixo. O arquivo está ignorado pelo Git; não o versione nem compartilhe os valores reais.

```dotenv
HOST=endereço-do-host
INSTANCE_USER=nome-do-usuário
SSH_KEY_FILE=/caminho/absoluto/para/chave-privada
APP_PATH=/caminho/absoluto/para/o/diretório/da/aplicação
DB_CONNECTION=mariadb
DB_HOST=nome-do-host (nome do contêiner de banco de dados)
DB_PORT=porta-usada (Padrão MariaDB 3306)
DB_DATABASE=nome-da-database
DB_USERNAME=nome-do-usuário-no-banco
DB_PASSWORD=substitua-por-uma-senha-segura
DB_ROOT_PASSWORD=substitua-por-outra-senha-segura
APP_NAME=SGI
APP_KEY=base64:substitua-pela-chave-da-aplicacao
PORT_MAPPING=8080
SECONDARY_NETWORK=nome-da-rede-secundária
```

Substitua os exemplos pelos valores da sua instância. `HOST` é o IP público; `APP_PATH` é o diretório criado no servidor; `PORT_MAPPING` é a porta publicada no host (mapeada para a porta 80 do contêiner); e `SECONDARY_NETWORK` deve corresponder à rede secundária no Docker que a aplicação usará. Use uma `APP_KEY` Laravel válida. Como o arquivo será carregado pelo shell, valores que contenham espaços ou caracteres especiais devem estar corretamente entre aspas no formato de shell.

Proteja o arquivo e carregue as variáveis no shell. O Ansible não carrega `ansible/.env` automaticamente:

```bash
chmod 600 ansible/.env
set -a
source ansible/.env
set +a
```

Guarde a chave privada no caminho indicado por `SSH_KEY_FILE` e restrinja suas permissões, por exemplo com `chmod 600 /caminho/absoluto/para/chave-privada`.

### Instalar dependências e executar

```bash
cd ansible
python3.13 -m venv .venv
source .venv/bin/activate
python -m pip install ansible ansible-lint
ansible-galaxy collection install -r requirements.yml

ansible-lint playbook.yml
ansible-playbook playbook.yml -i hosts.yml --syntax-check
ansible-playbook playbook.yml \
  -i hosts.yml \
  -u "$INSTANCE_USER" \
  --private-key "$SSH_KEY_FILE"
```

Execute os comandos após carregar o `.env` no mesmo terminal. O playbook obtém `HOST`, `INSTANCE_USER` e as configurações de implantação e do `.env` da aplicação do ambiente. A imagem Docker usada pelo playbook está definida em `ansible/group_vars/all.yml`.

Após o deploy, valide os endpoints acessíveis pelo domínio configurado:

```bash
bash tests/validate_endpoint.sh 443 "https://SEU_DOMINIO/up"
bash tests/validate_endpoint.sh 443 "https://SEU_DOMINIO/login"
```

O script espera HTTP 200 por padrão. O domínio deve resolver para a instância e servir HTTPS na porta 443.

## Execução pelo GitHub Actions

O workflow [`deploy.yml`](../.github/workflows/deploy.yml) é iniciado manualmente em **Actions > Deploy > Run workflow**. Informe:

| Input | Valor |
| --- | --- |
| `instance_public_ip` | IP público da instância onde o Ansible fará o deploy. |
| `test_domain` | Domínio público, sem `https://`, usado nas verificações em `/up` e `/login`. |

Antes de executar, crie os secrets em **Settings > Secrets and variables > Actions > New repository secret**:

| Secret | Conteúdo |
| --- | --- |
| `SSH_PRIVATE_KEY` | Conteúdo da chave privada SSH, incluindo as linhas de início e fim. |
| `INSTANCE_USER` | Usuário remoto usado na conexão SSH e pelo Ansible. |
| `DB_CONNECTION` | Driver de conexão do banco, por exemplo `mariadb`. |
| `DB_HOST` | Host do banco de dados, por exemplo `sgi_db`. |
| `DB_PORT` | Porta do banco de dados, por exemplo `3306`. |
| `DB_DATABASE` | Nome do banco de dados. |
| `DB_USERNAME` | Usuário do banco. |
| `DB_PASSWORD` | Senha do usuário do banco. |
| `DB_ROOT_PASSWORD` | Senha root do MariaDB. |
| `APP_NAME` | Nome da aplicação gravado no `.env` do host. |
| `APP_PATH` | Caminho absoluto no servidor onde serão gravados os arquivos de deploy. |
| `APP_KEY` | Chave válida da aplicação Laravel. |
| `PORT_MAPPING` | Porta do host publicada para a porta 80 do contêiner. |
| `SECONDARY_NETWORK` | Nome da rede Docker adicional usada pela aplicação. |
