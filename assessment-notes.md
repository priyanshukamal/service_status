# Hands-on Assignment 4: DevOps & Deploy

Name: Priyanshu Kamal
Project: Service Status Dashboard

## 1. Project Overview

Created a Service Status Dashboard using
HTML, CSS, and JavaScript with GitHub Copilot assistance.

The website displays service availability,
supports status filtering, and provides
an incident reporting form.

## 2. CI/CD Implementation

Platform: GitHub Actions

Two separate jobs were configured:

1. Validate
2. Deploy

The validation job checks:
- HTML, CSS, and JavaScript files
- Dashboard heading
- Incident form ID
- JavaScript syntax

The deployment job:
- Runs only after successful validation
- Downloads the validated website artifact
- Creates the GitHub Pages artifact
- Deploys the website using GitHub Pages

## 3. Release v2

Release v2 contains three services:

- Employee Portal: Operational
- Payments API: Operational
- Notification Service: Outage

Dashboard counts:
- Operational: 2
- Degraded: 0
- Outage: 1

## 4. Browser Testing

The following tests were performed:

- Dashboard loads successfully
- Status filtering works
- Incident form rejects invalid inputs
- Incident form accepts valid inputs
- Service counts display correctly

Screenshots were captured as evidence.

## 5. CI/CD Verification

The GitHub Actions workflow completed successfully.

Validate job: Passed
Deploy job: Passed

The website was deployed using GitHub Pages.

## 6. Troubleshooting

An earlier deployment failed because the
required github-pages artifact was unavailable.

The workflow was corrected to upload the
GitHub Pages artifact before deployment.

After correction, both jobs completed successfully.

## 7. Rollback Strategy

If a new release fails validation, the deployment
job will not execute.

The previously deployed website remains available.

If a faulty release is successfully deployed,
the previous working commit can be restored
and redeployed through GitHub Actions.