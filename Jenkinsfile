pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    environment {
        CI = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
<<<<<<< HEAD
=======
                // Uses the configured branch from the Jenkins job (supports main or feature/portfolio)
>>>>>>> 985cccdd5038e51ae305101490e9e6400e2fa827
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
            environment {
                NETLIFY_AUTH_TOKEN = credentials('NETLIFY_AUTH_TOKEN')
                NETLIFY_SITE_ID = credentials('PORTFOLIO_WEBSITE')
            }
            steps {
                echo 'Deploying website to Netlify...'
                script {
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

        cleanup {
            echo 'Cleaning Jenkins workspace...'
            deleteDir()
        }
    }
}
