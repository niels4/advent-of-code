package util

import (
	"fmt"
	"log"
	"os"
	"strings"
)

func ReadFileAndTrim(path string) string {
	data, err := os.ReadFile(path)
	if err != nil {
		fmt.Printf("Error reading file '%s':\n", path)
		log.Fatalln(err)
	}
	return strings.TrimSpace(string(data))
}
