# Infrastructure

Terraform configurations for Observability v2 (Datadog telemetry) across environments.

## Environments

- **prod/** — Production monitoring and SLOs
- **sandbox/** — Sandbox/staging monitoring and SLOs

## Required Variables

Each environment requires the following variables to be set via Terraform Cloud workspace variables or `TF_VAR_` environment variables:

| Variable | Description | Sensitive |
|---|---|---|
| `tfc_workspace` | Terraform Cloud workspace name for remote state | No |
| `datadog_api_key` | Datadog API key | Yes |
| `datadog_app_key` | Datadog application key | Yes |
| `services` | List of services to monitor (defaults to `[]`) | No |
| `service_slos` | Service SLO definitions (defaults to `[]`) | No |
| `tfc_organization` | Terraform Cloud organization (defaults to `spotify`) | No |

### Setting variables

Via environment variables:

```bash
export TF_VAR_tfc_workspace="my-workspace"
export TF_VAR_datadog_api_key="<secret>"
export TF_VAR_datadog_app_key="<secret>"
```

Or configure them directly in the Terraform Cloud/Enterprise workspace settings.
