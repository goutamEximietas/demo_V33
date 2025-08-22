FROM golang:1.20-alpine
WORKDIR /app
COPY . .
RUN go build -o inventory-management-service
CMD ["./inventory-management-service"]
