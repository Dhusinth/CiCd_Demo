pipeline {
    agent any
    environment {
        DOCKERHUB_CREDENTIALS = 'DockerHub_Cred'
        SSH_CREDENTIALS       = 'ubuntu'
        DOCKER_USER_NAME      = 'dhusinth123'
        IMAGE_NAME            = 'NodeApp'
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
                    docker.withRegistry('', DOCKERHUB_CREDENTIALS) {
                        sh '''
                            docker build -t ${DOCKER_USER_NAME}/${IMAGE_NAME}:${BUILD_NUMBER} .
                            docker push ${DOCKER_USER_NAME}/${IMAGE_NAME}:${BUILD_NUMBER}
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

