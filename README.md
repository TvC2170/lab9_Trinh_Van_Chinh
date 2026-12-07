# Lab 9 — Kubernetes, Minikube & Microservices

**Sinh viên:** Trịnh Văn Chinh · **MSSV:** dtc235180026

Repo triển khai Nginx Deployment/Service (ClusterIP + NodePort), self-healing, hai microservices Student API/Frontend, scale, rolling update, rollback và câu hỏi ôn tập. GitHub Actions chạy cluster Minikube tạm trên Linux runner, không cần cài Docker/Minikube trên máy cá nhân để xem kết quả.

## Chạy local

Yêu cầu Docker Desktop đang chạy và đã cài `minikube`, `kubectl`:

```powershell
minikube start --driver=docker --memory=4096 --cpus=2
minikube kubectl -- get nodes
kubectl apply -f deployment-nginx.yaml
kubectl apply -f service-nginx.yaml
kubectl apply -f student-api.yaml
kubectl apply -f student-frontend.yaml
kubectl get pods,deployments,services
```

Trước khi apply microservices, build image vào Minikube Docker daemon:

```powershell
minikube docker-env --shell powershell | Invoke-Expression
docker build -t lab9-student-api:v1 --build-arg APP_VERSION=v1 apps/student-api
docker build -t lab9-student-frontend:v1 apps/student-frontend
```

Port-forward API và frontend để truy cập trên máy local:

```powershell
kubectl port-forward service/api-svc 30000:3000
# mở PowerShell khác:
kubectl port-forward service/frontend-svc 8081:80
```

Thực hành scale/update/rollback xem `BAO_CAO.md` và `results/scale-update.log`. Các ảnh trong `screenshots/` được chụp từ lần chạy Minikube thật trên runner.
