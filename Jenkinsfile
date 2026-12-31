pipeline {
    agent any
    environment {
        DOCKERHUB_CREDENTIALS = 'DockerHub_Cred'
        SSH_CREDENTIALS       = 'ubuntu'
        IMAGE_NAME            = 'dhusinth123/nodeapp'
    }
    stages {
        stage('Checkout Code') {
            steps {
                git branch: 'main',
                url: 'https://github.com/Dhusinth/CiCd_Demo.git'
            }
        }
        stage('Build & Push Image') {
            steps {
                script {
                    withCredentials([
                        usernamePassword(
                            credentialsId: 'DockerHub_Cred',
                            usernameVariable: 'DOCKER_USER',
                            passwordVariable: 'DOCKER_PASSWORD'
                        )
                    ]) 
                    {
                        sh '''
                            echo "$DOCKER_PASSWORD" | docker login \
                            -u "$DOCKER_USER" \
                            --password-stdin

                            docker buildx build \
                            --platform linux/amd64,linux/arm64 \
                            --pull \
                            --push \
                            -t ${IMAGE_NAME}:${BUILD_NUMBER} \
                            .
                        '''
                    }
                }
            }
        }

        stage('Deploy Application') {
            steps {
                    sshagent(credentials: [SSH_CREDENTIALS]) {
                        sh '''
                          ansible-playbook \
                            -i ansible/hosts.ini \
                            ansible/deploy.yml 
                      '''
                    }
                }
            }
        }


    post {
        success {
            echo 'Deployment Successful!'
        }
        failure {
            echo 'Deployment Failed!'
        }
    }
}

