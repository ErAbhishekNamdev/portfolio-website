pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    environment {
        NETLIFY_AUTH_TOKEN = credentials('NETLIFY_AUTH_TOKEN')
        NETLIFY_SITE_ID = credentials('PORTFOLIO_WEBSITE')
        CI = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                // Uses the configured branch from the Jenkins job (supports main or feature/portfolio)
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies...'
                script {
                    if (isUnix()) {
                        sh 'npm ci || npm install'
                    } else {
                        bat 'npm ci || npm install'
                    }
                }
            }
        }

        stage('Build') {
            steps {
                echo 'Building portfolio website...'
                script {
                    if (isUnix()) {
                        sh 'npm run build'
                    } else {
                        bat 'npm run build'
                    }
                }
            }
        }

        stage('Deploy to Netlify') {
            steps {
                echo 'Deploying website to Netlify...'
                script {
                    // NETLIFY_AUTH_TOKEN and NETLIFY_SITE_ID are read automatically from environment
                    if (isUnix()) {
                        sh 'npx --yes netlify-cli deploy --dir=dist --functions=netlify/functions --prod'
                    } else {
                        bat 'npx --yes netlify-cli deploy --dir=dist --functions=netlify/functions --prod'
                    }
                }
            }
        }
    }

    post {
        success {
            echo 'Build and Deployment Successful!'
        }

        failure {
            echo 'Build or Deployment Failed!'
        }

        always {
            echo 'Cleaning Jenkins workspace...'
            cleanWs()
        }
    }
}
