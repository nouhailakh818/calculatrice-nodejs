pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {
        stage('Recuperation du projet') {
            steps {
                echo 'Recuperation du projet depuis GitHub...'
                git branch: 'master',
                    url: 'https://github.com/nouhailakh818/calculatrice-nodejs.git'
            }
        }

        stage('Installation des dependances') {
            steps {
                echo 'Installation des dependances...'
                bat 'npm install'
            }
        }

        stage('Test') {
            steps {
                echo 'Execution des tests unitaires...'
                bat 'npm test'
            }
        }

        stage('Build') {
            steps {
                echo 'Verification de l application...'
                bat 'npm run build'
                bat 'node --check public/script.js'
                echo 'Build termine avec succes !'
            }
        }
    }

    post {
        success {
            echo 'Bravo, déploiement réussi !'
        }
    }
}
