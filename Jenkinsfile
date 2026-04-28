pipeline {
    agent any

    environment {
        IMAGE = "shradha1804/expense-tracker"
    }

    stages {
        stage('Clone') {
            steps {
                git branch: 'main', url: 'https://github.com/Lokjeet27/expense-tracker-backend'
            }
        }

        stage('Build') {
            steps {
                sh 'docker build -t $IMAGE:$BUILD_NUMBER .'
            }
        }

        stage('Push') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub',
                    usernameVariable: 'USER',
                    passwordVariable: 'PASS'
                )]) {
                    sh '''
                        echo $PASS | docker login -u $USER --password-stdin
                        docker push $IMAGE:$BUILD_NUMBER
                        docker tag $IMAGE:$BUILD_NUMBER $IMAGE:latest
                        docker push $IMAGE:latest
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f expense-tracker || true
                    docker run -d --name expense-tracker -p 5000:5000 \
                        -v /mnt/d/expense-tracker-backend-main/.env:/app/.env \
                        -v /mnt/d/expense-tracker-backend-main/database.sqlite:/app/database.sqlite \
                        --restart unless-stopped \
                        $IMAGE:latest
                '''
            }
        }
    }

    post {
        success { echo 'Pipeline succeeded!' }
        failure { echo 'Pipeline failed!' }
    }
}
