variable "tfc_organization" {
  description = "Terraform Cloud organization name"
  type        = string
  default     = "spotify"
}

variable "tfc_workspace" {
  description = "Terraform Cloud workspace name for remote state"
  type        = string
}

variable "datadog_api_key" {
  description = "Datadog API key"
  type        = string
  sensitive   = true
}

variable "datadog_app_key" {
  description = "Datadog application key"
  type        = string
  sensitive   = true
}

variable "services" {
  description = "List of services to monitor"
  type        = any
  default     = []
}

variable "service_slos" {
  description = "Service SLO definitions"
  type        = any
  default     = []
}
