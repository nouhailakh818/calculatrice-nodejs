pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {
        stage('Installation des dependances') {
            steps {
                echo 'Installation des dependances...'
                bat 'npm install'
            }
        }

        stage('Build') {
            steps {
                echo 'Verification de l application...'
                bat 'node --check index.js'
                bat 'node --check serveur.js'
                bat 'node --check public/script.js'
                echo 'Build termine avec succes !'
            }
        }
    }
}