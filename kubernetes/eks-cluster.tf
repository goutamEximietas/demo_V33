# kubernetes/eks-cluster.tf
provider "aws" {
  region = "us-east-1"
}

module "eks" {
  source          = "terraform-aws-modules/eks/aws"
  cluster_name    = "task-management-cluster"
  cluster_version = "1.24"
  subnets         = ["subnet-xxxxxx", "subnet-yyyyyy"]
  vpc_id          = "vpc-xxxxxx"

  node_groups = {
    default = {
      desired_capacity = 3
      max_capacity     = 5
      min_capacity     = 1
      instance_types   = ["t3.medium"]
    }
  }
}
