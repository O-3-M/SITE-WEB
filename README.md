# SITE-WEB

## Project Overview

This project aims to deploy a website using Docker, Bash scripts, Linux, and a collaborative GitHub workflow.

## Team Members

- Orem
- Mohamed sid
- Oubraham Mohammed
- Falaye

## Technologies Used

- Linux
- Git and GitHub
- Docker
- Bash
- PHP
- Apache

## Project Structure

```text
SITE-WEB/
├── Dockerfile
├── .dockerignore
├── README.md
├── scripts/
│   ├── deploy.sh
│   └── stats.sh
└── site/
    └── index.php
```

## Installation

Clone the repository:

```bash
git clone https://github.com/O-3-M/SITE-WEB.git
cd SITE-WEB
```

## Deployment

Run the deployment script:

```bash
./scripts/deploy.sh
```

The script:
- Retrieves the latest changes from the remote main branch.
- Builds the Docker image.
- Removes the previous container.
- Starts a new container.
- Checks whether the website is accessible.

The website is available at:

http://localhost:8081

## Website Statistics

To display website statistics, run:

```bash
./scripts/stats.sh
```

To analyze another container, run:

```bash
./scripts/stats.sh container_name
```

The script displays:
- Total number of requests.
- Number of HTTP 404 errors.
- Most active IP address.
- Most visited page.

## Docker Commands

Build the Docker image:

```bash
docker build -t projet-final .
```

Start the container:

```bash
docker run -d --name site -p 8081:80 projet-final
```

## Learning Objectives

This project provides practical experience with:

- Collaborative development using Git and GitHub.
- Linux server administration.
- Bash scripting and automation.
- Containerization and website deployment using Docker.
