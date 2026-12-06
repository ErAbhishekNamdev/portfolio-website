
pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    environment {
        NETLIFY_AUTH_TOKEN = credentials('NETLIFY_AUTH_TOKEN')
        NETLIFY_SITE_ID = credentials('PORTFOLIO_WEBSITE')
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code...'

                git branch: 'main',
                    url: 'https://github.com/ErAbhishekNamdev/portfolio-website.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies...'

                bat 'npm ci'
            }
        }

        stage('Build') {
            steps {
                echo 'Building portfolio website...'

                bat 'npm run build'
            }
        }

        stage('Deploy to Netlify') {
            steps {
                echo 'Deploying website to Netlify...'

                bat '''
                    npx netlify deploy ^
                    --dir=dist ^
                    --prod ^
                    --site=%NETLIFY_SITE_ID% ^
                    --auth=%NETLIFY_AUTH_TOKEN%
                '''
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
