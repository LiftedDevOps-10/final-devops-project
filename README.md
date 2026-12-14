# DevOps Modern End-to-End Deployment

![Docker](https://img.shields.io/badge/Docker-Containerized-blue)
![Java](https://img.shields.io/badge/Java-21-orange)
![Maven](https://img.shields.io/badge/Maven-Build-red)
![Terraform](https://img.shields.io/badge/Terraform-IaC-purple)
![Ansible](https://img.shields.io/badge/Ansible-Automation-black)
![Jenkins](https://img.shields.io/badge/Jenkins-CI%2FCD-red)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-CI%2FCD-blue)

## Overview

This project demonstrates a complete end-to-end DevOps workflow for deploying and managing multiple applications in AWS.

The project combines:

- Git and GitHub
- Infrastructure as Code with Terraform
- Configuration management with Ansible
- Containerization with Docker
- Multi-container deployment with Docker Compose
- Java application build automation with Maven
- Jenkins CI/CD
- GitHub Actions CI/CD
- AWS EC2 infrastructure
- Automated application deployment
- Application health verification

The objective is to demonstrate how application source code can move from a developer's workstation through automated CI/CD pipelines into a running AWS environment.


# Project Architecture

The project supports two CI/CD implementations.

# Jenkins CI/CD Implementation

Jenkins was implemented as a self-hosted CI/CD solution using an Ubuntu environment and AWS infrastructure.

The Jenkins server runs on Ubuntu/WSL, while the applications are deployed to an AWS EC2 server.

This implementation demonstrates how a self-managed Jenkins CI/CD server can automate the deployment of applications to cloud infrastructure.

## Jenkins Architecture

                         DEVELOPER
                             |
                             | git push
                             v
                          GITHUB
                             |
                             v
                       UBUNTU / WSL
                             |
                          JENKINS
                          :8080
                             |
                    +--------+--------+
                    |                 |
                    v                 v
                Terraform          Ansible
                    |                 |
                    +--------+--------+
                             |
                             | SSH
                             v
                       AWS EC2 SERVER
                             |
                         Docker Engine
                             |
                      Docker Compose
                        /         \
                       /           \
                      v             v
                Portfolio App    Java App
                   :8082           :8081

## Jenkins Environment

Jenkins is hosted in the Ubuntu/WSL environment and is accessed through:

http://localhost:8080

Ubuntu provides the Jenkins execution environment, while AWS provides the cloud infrastructure where the applications are ultimately deployed.

## Jenkins Responsibilities

Jenkins automates the CI/CD process, including:

- Source code checkout
- Build automation
- Maven application build
- Terraform infrastructure operations
- Ansible configuration
- SSH connectivity to AWS EC2
- Docker deployment
- Docker Compose deployment
- Application verification

## Jenkins Deployment Flow

GitHub
   |
   | Source Code
   v
Jenkins
   |
   +----> Terraform
   |          |
   |          v
   |      AWS Infrastructure
   |
   +----> Ansible
              |
              v
          AWS EC2
              |
              v
          Docker
              |
              v
       Docker Compose
          /       \
         v         v
    Portfolio    Java
      :8082      :8081


## Jenkins Pipeline

The Jenkins pipeline is defined in:

Jenkinsfile

The pipeline automates the deployment lifecycle:

Checkout
   ↓
Verify Environment
   ↓
Build / Test
   ↓
Terraform
   ↓
Ansible
   ↓
SSH to AWS EC2
   ↓
Docker Compose
   ↓
Deploy Applications
   ↓
Health Checks

Jenkins acts as the CI/CD controller and execution environment, while AWS EC2 provides the target application hosting environment.

The SSH private key required to connect Jenkins to EC2 is stored securely in Jenkins credentials and is never committed to GitHub.


# GitHub Actions CI/CD Implementation

GitHub Actions was subsequently implemented as a second CI/CD solution.

Unlike the Jenkins implementation, GitHub Actions uses GitHub-hosted runners to execute the pipeline.

The architecture is:

                         DEVELOPER
                             |
                             | git push
                             v
                          GITHUB
                             |
                      GitHub Actions
                             |
             +---------------+---------------+
             |                               |
             v                               v
        Build & Test                   Docker Build
             |                               |
             +---------------+---------------+
                             |
                             v
                         Terraform
                             |
                             v
                      AWS Infrastructure
                             |
                             v
                         AWS EC2
                             |
                          Ansible
                             |
                             v
                      Docker Compose
                         /        \
                        v          v
                  Portfolio       Java
                    :8082         :8081


This gives the project two complete CI/CD implementations:

| CI/CD Platform | Execution Environment | Deployment Target |
|
| Jenkins | Ubuntu/WSL | AWS EC2 |
| GitHub Actions | GitHub-hosted runner | AWS EC2 |

Both implementations use the same core DevOps technologies:

Terraform
   ↓
AWS EC2
   ↓
Ansible
   ↓
Docker
   ↓
Docker Compose
   ↓
Applications


The major difference is the CI/CD controller:

Jenkins:
GitHub → Ubuntu/WSL Jenkins → AWS EC2

GitHub Actions:
GitHub → GitHub Actions → AWS EC2


# Applications

## 1. Portfolio Web Application

The portfolio application is a web application served using Nginx.

Port:

8082

Access:

http://EC2-PUBLIC-IP:8082


## 2. Java Application

The Java application is built using Maven and packaged into a Docker container.

Port:

8081

Access:

http://EC2-PUBLIC-IP:8081


# Technologies Used

| Technology | Purpose |
|
| Git | Version control |
| GitHub | Source code repository |
| GitHub Actions | Cloud-based CI/CD automation |
| Jenkins | CI/CD automation |
| Terraform | AWS Infrastructure as Code |
| Ansible | EC2 configuration and deployment |
| Docker | Application containerization |
| Docker Compose | Multi-container deployment |
| AWS EC2 | Application hosting |
| AWS VPC | Network infrastructure |
| AWS Security Group | Network access control |
| Maven | Java application build |
| Java 21 | Java application runtime |
| Linux / Ubuntu / WSL | Development and CI/CD environment |
| Nginx | Portfolio web server |


# Project Structure

final-devops-project/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── ansible/
│   ├── inventory
│   ├── setup.yml
│   └── deploy.yml
│
├── terraform/
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   └── other Terraform files
│
├── java-app/
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
│
├── portfolio/
│   ├── index.html
│   ├── style.css
│   └── Dockerfile
│
├── docker-compose.yml
├── Jenkinsfile
├── README.md
└── .gitignore

Terraform state files, SSH private keys, environment files, credentials, and other sensitive information are excluded from version control using `.gitignore`.


# Infrastructure as Code — Terraform

Terraform is used to provision the AWS infrastructure required to run the applications.

## AWS Infrastructure

Terraform provisions the required infrastructure including:

- VPC
- Public subnet
- Internet Gateway
- Route table
- Route table association
- Security Group
- EC2 instance

The infrastructure is defined as code, allowing the environment to be recreated consistently.

## AWS Region

eu-north-1

## Network

The project uses a dedicated VPC and public subnet.

Example configuration:

VPC CIDR:
10.0.0.0/16

Subnet CIDR:
10.0.1.0/24

Availability Zone:
eu-north-1a

Terraform also exposes the EC2 public IP as an output:

ec2_public_ip


This allows the CI/CD pipeline to dynamically obtain the current EC2 address rather than relying on a hard-coded IP.


# Configuration Management — Ansible

Ansible is used to configure and deploy applications to the Terraform-created EC2 server.

Ansible automates tasks such as:

- Connecting to the EC2 server
- Installing Docker
- Installing/configuring Docker Compose
- Installing Git
- Preparing the deployment environment
- Pulling application source code
- Starting application containers
- Verifying deployment

The Ansible playbook is located at:


ansible/deploy.yml


The deployment is executed against the EC2 server created by Terraform.


# Containerization — Docker

Both applications are containerized using Docker.

## Portfolio Container

The portfolio application runs in a Docker container and is exposed through:

8082


## Java Container

The Java application is packaged and executed inside a Docker container.

The Java application is built using Maven before being deployed.

It is exposed through:

8081


# Docker Compose

Docker Compose manages both application containers.

The Compose configuration is located at:

docker-compose.yml

The deployment architecture is:


Docker Engine
      |
      v
Docker Compose
      |
      +------------------+
      |                  |
      v                  v
Portfolio Container   Java Container
     :8082                :8081


The applications can be started using:

docker compose up -d --build

To stop the applications:

docker compose down

To view running containers:

docker ps


# Jenkins CI/CD

Jenkins was implemented as the first CI/CD solution for the project.

Jenkins runs in the WSL/Ubuntu environment.

Jenkins is accessed through:

http://localhost:8080

Jenkins connects to the AWS EC2 deployment server using SSH.

The EC2 SSH private key is stored securely in Jenkins and is never committed to GitHub.


# Jenkins Pipeline

The Jenkins pipeline is defined in:

Jenkinsfile


The Jenkins deployment workflow is:


GitHub
   |
   v
Jenkins
   |
   v
Terraform / Ansible
   |
   v
AWS EC2
   |
   v
git pull origin main
   |
   v
Docker Compose
   |
   v
Portfolio + Java
   |
   v
Deployment Verification


The Jenkins pipeline automates the process of moving application changes from GitHub into the AWS environment.


# GitHub Actions CI/CD

GitHub Actions was implemented as a second CI/CD solution.

The workflow is stored inside:

.github/workflows/


The GitHub Actions pipeline automates:

1. Source code checkout
2. Java environment setup
3. Maven build
4. Maven tests
5. Docker image build
6. AWS authentication
7. Terraform initialization
8. Terraform validation
9. Terraform planning
10. Terraform infrastructure deployment
11. Dynamic EC2 IP retrieval
12. Ansible installation
13. EC2 SSH connectivity testing
14. Ansible deployment
15. Docker container verification
16. Portfolio application health check
17. Java application health check
18. Deployment summary


# GitHub Actions Pipeline

The complete GitHub Actions workflow is:

                         GitHub
                            |
                            v
                    GitHub Actions
                            |
             +--------------+--------------+
             |                             |
             v                             v
       Build & Test                  Docker Build
             |                             |
             +--------------+--------------+
                            |
                            v
                       Terraform
                            |
                            v
                    AWS Infrastructure
                            |
                            v
                       EC2 Public IP
                            |
                            v
                         Ansible
                            |
                            v
                     Docker Compose
                        /         \
                       /           \
                      v             v
                Portfolio App    Java App
                   :8082           :8081
                       \           /
                        \         /
                         v       v
                     Health Checks


# GitHub Actions Jobs

## Job 1 — Build and Test

The pipeline checks out the source code and installs Java 21.


Java 21
   |
   v
Maven
   |
   v
Build
   |
   v
Tests


The Java application is built with:

mvn clean package -DskipTests

Tests are then executed with:

mvn test


# Job 2 — Docker Build

GitHub Actions verifies Docker and Docker Compose and builds the application images.

docker --version
docker compose version


The images are built with:

docker compose build

The pipeline then displays the generated Docker images.


# Job 3 — Terraform Infrastructure

The GitHub Actions runner authenticates to AWS using GitHub repository secrets.

The pipeline performs:

AWS Authentication
       |
       v
Terraform Init
       |
       v
Terraform Validate
       |
       v
Terraform Plan
       |
       v
Terraform Apply
       |
       v
Get EC2 Public IP


Terraform outputs the current EC2 public IP dynamically.

This is important because an EC2 public IP can change when an instance is recreated.


# AWS Authentication

The GitHub Actions workflow uses repository secrets for AWS authentication.

The following GitHub repository secrets are configured:

AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
EC2_SSH_PRIVATE_KEY


The actual values are never stored in the repository.

They are referenced inside the workflow using GitHub's secret management system.

Example:

aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}

The workflow uses:

aws-actions/configure-aws-credentials@v4

AWS credentials are verified using:

aws sts get-caller-identity


# Job 4 — Ansible EC2 Deployment

After Terraform successfully creates or updates the infrastructure, the pipeline retrieves:


EC2 Public IP


GitHub Actions then creates an Ansible inventory dynamically.

Example:

[webserver]
EC2-PUBLIC-IP ansible_user=ec2-user


The pipeline then:

1. Creates the SSH key file.
2. Sets secure permissions.
3. Creates the Ansible inventory.
4. Waits for SSH connectivity.
5. Tests the Ansible connection.
6. Runs the deployment playbook.
7. Verifies Docker containers.
8. Tests both applications.



# EC2 SSH Readiness Check

Because a newly created EC2 instance may require some time before SSH becomes available, the GitHub Actions workflow waits for SSH connectivity.

The pipeline retries the connection before declaring the deployment failed.

This improves deployment reliability when Terraform creates a new EC2 instance.



# Deployment Verification

After Ansible completes the deployment, GitHub Actions verifies the running containers.

The pipeline executes:

docker ps


It then checks the Portfolio application:

curl -f http://localhost:8082


And checks the Java application:

curl -f http://localhost:8081


A successful response confirms that both applications are running.



# Manual GitHub Actions Deployment

The GitHub Actions workflow also supports manual execution using:


workflow_dispatch


This allows the deployment to be started manually from the GitHub Actions interface without requiring a new source-code commit.

Manual deployment is useful for:

- Re-deploying the application
- Testing infrastructure changes
- Recovering from a failed deployment
- Demonstrating the CI/CD pipeline
- Controlled production-style deployments



# Jenkins vs GitHub Actions

The project demonstrates two different CI/CD approaches.

| Feature | Jenkins | GitHub Actions |
|
| CI/CD Controller | Jenkins | GitHub |
| Execution Environment | WSL/Ubuntu | GitHub-hosted runner |
| Source | GitHub | GitHub |
| Build | Maven | Maven |
| Containerization | Docker | Docker |
| Infrastructure | Terraform | Terraform |
| Configuration | Ansible | Ansible |
| Deployment | AWS EC2 | AWS EC2 |
| SSH | Jenkins credentials | GitHub Secrets |
| Workflow Definition | Jenkinsfile | YAML workflow |
| Manual Trigger | Jenkins Build | workflow_dispatch |
| Health Checks | Yes | Yes |

Both pipelines ultimately deploy the same applications to AWS EC2.



# AWS Security Group

The EC2 Security Group allows the required ports for administration and application access.

| Port | Purpose |
|
| 22 | SSH |
| 80 | HTTP |
| 8080 | Jenkins |
| 8081 | Java Application |
| 8082 | Portfolio Application |

For a production environment, SSH and application ports should be restricted to trusted sources instead of allowing unrestricted internet access.



# End-to-End Deployment Workflow

The complete DevOps lifecycle is:


                         DEVELOPER
                             |
                             | git push
                             v
                          GITHUB
                             |
              +--------------+--------------+
              |                             |
              v                             v
           JENKINS                  GITHUB ACTIONS
              |                             |
              +--------------+--------------+
                             |
                             v
                         TERRAFORM
                             |
                             v
                     AWS INFRASTRUCTURE
                             |
                             v
                        AWS EC2
                             |
                          ANSIBLE
                             |
                             v
                       DOCKER ENGINE
                             |
                             v
                     DOCKER COMPOSE
                        /         \
                       /           \
                      v             v
                PORTFOLIO APP    JAVA APP
                   :8082           :8081
                       \           /
                        \         /
                         v       v
                    HEALTH CHECKS




# Tool Responsibilities

| Tool | Responsibility |
|
| Git | Version control |
| GitHub | Source code management |
| Jenkins | CI/CD automation |
| GitHub Actions | Cloud CI/CD automation |
| Terraform | Infrastructure provisioning |
| Ansible | EC2 configuration and deployment |
| Docker | Application containerization |
| Docker Compose | Application deployment |
| AWS VPC | Network infrastructure |
| AWS EC2 | Application hosting |
| AWS Security Group | Network access control |
| Maven | Java application build |
| Nginx | Portfolio web server |



# Project Goals Achieved

The project successfully demonstrates:

- [x] Git and GitHub source control
- [x] AWS infrastructure provisioning
- [x] AWS VPC
- [x] Public subnet
- [x] Internet Gateway
- [x] Route table
- [x] Security Group
- [x] EC2 deployment
- [x] Terraform Infrastructure as Code
- [x] Ansible server configuration
- [x] Docker installation
- [x] Docker Compose deployment
- [x] Portfolio application containerization
- [x] Java application containerization
- [x] Maven Java build
- [x] Jenkins installation
- [x] Jenkins SSH connection to EC2
- [x] Jenkins CI/CD pipeline
- [x] Automated Jenkins deployment
- [x] GitHub Actions CI/CD pipeline
- [x] GitHub Actions AWS authentication
- [x] Automated Terraform deployment through GitHub Actions
- [x] Dynamic EC2 IP retrieval
- [x] Automated Ansible deployment through GitHub Actions
- [x] Automated Docker deployment
- [x] Automated application health checks
- [x] Manual GitHub Actions deployment
- [x] Running Portfolio application
- [x] Running Java application



# Security Practices

The project follows several security practices:

- AWS credentials are not hard-coded into source code.
- AWS credentials are stored as GitHub Secrets.
- SSH private keys are stored securely and excluded from Git.
- `.gitignore` prevents sensitive files from being committed.
- Terraform state files are excluded from source control where appropriate.
- CI/CD workflows do not expose secret values in logs.
- SSH keys are given restricted permissions during GitHub Actions execution.

For a production implementation, the next security improvement would be replacing long-lived AWS access keys with **GitHub Actions OIDC authentication** and using least-privilege IAM policies.



# Troubleshooting

## Check Git Status

git status


## Check Docker Containers

docker ps


## Check All Docker Containers

docker ps -a

## Check Docker Compose

docker compose ps


## View Application Logs

docker compose logs


For a specific service:

docker compose logs <service-name>


## Check Terraform

terraform version
terraform validate
terraform plan


## Check Ansible

ansible --version


Test connectivity:

ansible all -i ansible/inventory.ini -m ping


## Check AWS Identity

aws sts get-caller-identity


## Check EC2 Connectivity

ssh -i <key.pem> ec2-user@<EC2-PUBLIC-IP>


## Check Application Ports

curl http://localhost:8081
curl http://localhost:8082




# Lessons Learned

This project provided practical experience with the complete DevOps lifecycle.

Key lessons include:

### Infrastructure as Code

Terraform makes infrastructure reproducible and allows infrastructure changes to be managed through source-controlled configuration.

### Configuration Management

Ansible removes the need to manually configure the EC2 server and provides repeatable server automation.

### Containerization

Docker provides a consistent environment for running both applications.

### CI/CD

Jenkins and GitHub Actions demonstrate two approaches to automating software delivery.

### Dynamic Infrastructure

Using Terraform outputs rather than hard-coded EC2 IP addresses makes the deployment more resilient when infrastructure changes.

### Secrets Management

Credentials and SSH keys should never be committed to source control.

### Deployment Verification

Automated health checks provide immediate confirmation that the deployed applications are functioning correctly.



 Future Improvements

Potential improvements for the next stage of the project include:

- [ ] Replace AWS access keys with GitHub Actions OIDC
- [ ] Implement AWS IAM least-privilege policies
- [ ] Add automated security scanning
- [ ] Add SonarQube code quality analysis
- [ ] Add Trivy container vulnerability scanning
- [ ] Add Terraform security scanning
- [ ] Add Docker image registry
- [ ] Push images to Amazon ECR
- [ ] Add HTTPS using an Application Load Balancer
- [ ] Add Route 53 DNS
- [ ] Add CloudWatch monitoring
- [ ] Add Prometheus and Grafana
- [ ] Add centralized logging
- [ ] Implement Kubernetes
- [ ] Implement Argo CD
- [ ] Add disaster recovery
- [ ] Add automated rollback
- [ ] Add separate development, staging, and production environments
- [ ] Implement Terraform remote state with proper locking and access controls



 Final DevOps Workflow

The completed project demonstrates the following DevOps lifecycle:


                         SOURCE CONTROL
                              |
                              v
                           GITHUB
                              |
                 +------------+------------+
                 |                         |
                 v                         v
              JENKINS              GITHUB ACTIONS
                 |                         |
                 +------------+------------+
                              |
                              v
                         CI BUILD/TEST
                              |
                              v
                         DOCKER BUILD
                              |
                              v
                           TERRAFORM
                              |
                              v
                     AWS INFRASTRUCTURE
                              |
                              v
                           EC2 SERVER
                              |
                           ANSIBLE
                              |
                              v
                       DOCKER COMPOSE
                         /         \
                        /           \
                       v             v
                 PORTFOLIO APP    JAVA APP
                    :8082           :8081
                        \           /
                         \         /
                          v       v
                     HEALTH CHECKS
                              |
                              v
                         DEPLOYMENT
                         SUCCESSFUL




 Conclusion

This project demonstrates a complete modern DevOps deployment workflow using:

GitHub + Jenkins + GitHub Actions + Terraform + Ansible + Docker + Docker Compose + AWS EC2 + Maven

The project covers the complete path from source code to infrastructure provisioning, server configuration, application containerization, automated deployment, and application verification.

Two CI/CD implementations were successfully demonstrated:

1. Jenkins — self-managed CI/CD automation running from WSL/Ubuntu.
2. GitHub Actions — cloud-hosted CI/CD automation integrated directly with GitHub.

The resulting workflow provides practical experience with:


Source Control
      ↓
CI/CD
      ↓
Infrastructure as Code
      ↓
Configuration Management
      ↓
Containerization
      ↓
Cloud Deployment
      ↓
Health Verification


This forms a strong foundation for progressing toward more advanced DevOps practices including DevSecOps, Kubernetes, GitOps, observability, cloud security, and disaster recovery.
