# node-demo

Flow: push to `main` → test → build and push to Docker Hub → Ansible deploys it.

## Server
- Ubuntu 22.04 or 24.04, ports 22 and 80 open.
- A deploy user with passwordless sudo and the Jenkins public key in `~/.ssh/authorized_keys`.
- No `docker-ce` packages already installed (they conflict with `docker.io`).

## Jenkins agent
- Linux agent with Docker (the Jenkins user can run it) and `ansible-core` installed.
- Plugins: Pipeline, Git, Credentials Binding.

## Jenkins credentials
| ID | Kind | Value |
|---|---|---|
| dockerhub | Username with password | Docker Hub username and access token |
| deploy-ssh | SSH username with private key | deploy user and private key |
| server-ip | Secret text | server IP |
| known-hosts | Secret file | output of `ssh-keyscan <server-ip>` (verify the fingerprint) |

## Job setup
1. Set `IMAGE_REPO` in the `Jenkinsfile`. Make that Docker Hub repo public so the server can pull without logging in.
2. Create a **Multibranch Pipeline** job pointing at the repo (needed for `when { branch 'main' }`).
3. Turn off building of pull requests from forks. Anyone can open one on a public repo, and it would run their code on your agent.
4. Add a webhook, or enable periodic scanning, so pushes trigger builds.

Never commit keys, tokens, `.env` files or the server IP.

## Run locally
    npm test
    docker build -t node-demo .
    docker run --rm -p 3000:3000 node-demo

## Check after deploying
    curl http://<server-ip>/
