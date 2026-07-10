module "telemetry" {
  source  = "app.terraform.io/spotify/telemetry/datadog"
  version = "0.43.0"

  environment  = "sandbox"
  services     = var.services
  service_slos = var.service_slos
}
