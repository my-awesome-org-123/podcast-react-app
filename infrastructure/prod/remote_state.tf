data "terraform_remote_state" "tfe_outputs" {
  backend = "remote"

  config = {
    organization = var.tfc_organization
    workspaces = {
      name = var.tfc_workspace
    }
  }
}

locals {
  eks_shared = data.terraform_remote_state.tfe_outputs.outputs.eks_shared
}
