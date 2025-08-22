package main

import (
	"github.com/gin-gonic/gin"
)

func main() {
	r := gin.Default()

	r.GET("/inventory", func(c *gin.Context) {
		c.JSON(200, gin.H{"message": "Inventory Management Service is running"})
	})

	r.Run(":8081") // listen and serve on 0.0.0.0:8081
}
