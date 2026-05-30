pipeline {
    agent any

    environment {
        DOCKER_REGISTRY = 'your-registry.example.com'
        IMAGE_TAG = "${env.BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Test') {
            parallel {
                stage('Test Product Service') {
                    steps {
                        dir('services/product-service') {
                            sh 'npm ci'
                            sh 'npm test'
                        }
                    }
                }
                stage('Test Order Service') {
                    steps {
                        dir('services/order-service') {
                            sh 'npm ci'
                        }
                    }
                }
                stage('Build Frontend') {
                    steps {
                        dir('frontend') {
                            sh 'npm ci'
                            sh 'npm run build'
                        }
                    }
                }
            }
        }

        stage('Build Docker Images') {
            parallel {
                stage('Product Service Image') {
                    steps {
                        dir('services/product-service') {
                            sh "docker build -t ${DOCKER_REGISTRY}/product-service:${IMAGE_TAG} ."
                            sh "docker build -t ${DOCKER_REGISTRY}/product-service:latest ."
                        }
                    }
                }
                stage('Order Service Image') {
                    steps {
                        dir('services/order-service') {
                            sh "docker build -t ${DOCKER_REGISTRY}/order-service:${IMAGE_TAG} ."
                            sh "docker build -t ${DOCKER_REGISTRY}/order-service:latest ."
                        }
                    }
                }
                stage('Frontend Image') {
                    steps {
                        dir('frontend') {
                            sh "docker build -t ${DOCKER_REGISTRY}/frontend:${IMAGE_TAG} ."
                            sh "docker build -t ${DOCKER_REGISTRY}/frontend:latest ."
                        }
                    }
                }
            }
        }

        stage('Push Images') {
            when {
                branch 'main'
            }
            steps {
                withCredentials([usernamePassword(credentialsId: 'docker-registry', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
                    sh "echo ${DOCKER_PASS} | docker login ${DOCKER_REGISTRY} -u ${DOCKER_USER} --password-stdin"
                    sh "docker push ${DOCKER_REGISTRY}/product-service:${IMAGE_TAG}"
                    sh "docker push ${DOCKER_REGISTRY}/product-service:latest"
                    sh "docker push ${DOCKER_REGISTRY}/order-service:${IMAGE_TAG}"
                    sh "docker push ${DOCKER_REGISTRY}/order-service:latest"
                    sh "docker push ${DOCKER_REGISTRY}/frontend:${IMAGE_TAG}"
                    sh "docker push ${DOCKER_REGISTRY}/frontend:latest"
                }
            }
        }

        stage('Deploy to Kubernetes') {
            when {
                branch 'main'
            }
            steps {
                sh "kubectl apply -f k8s/"
                sh "kubectl -n ecommerce set image deployment/product-service product-service=${DOCKER_REGISTRY}/product-service:${IMAGE_TAG}"
                sh "kubectl -n ecommerce set image deployment/order-service order-service=${DOCKER_REGISTRY}/order-service:${IMAGE_TAG}"
                sh "kubectl -n ecommerce set image deployment/frontend frontend=${DOCKER_REGISTRY}/frontend:${IMAGE_TAG}"
                sh "kubectl -n ecommerce rollout status deployment/product-service --timeout=120s"
                sh "kubectl -n ecommerce rollout status deployment/order-service --timeout=120s"
                sh "kubectl -n ecommerce rollout status deployment/frontend --timeout=120s"
            }
        }
    }

    post {
        always {
            cleanWs()
        }
        success {
            echo '✅ Pipeline completed successfully!'
        }
        failure {
            echo '❌ Pipeline failed!'
        }
    }
}
