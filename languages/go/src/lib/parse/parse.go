package parse

import (
	"log"
	"strconv"
)

func Int(str string) int {
	result, err := strconv.ParseInt(str, 10, 0)
	if err != nil {
		log.Fatalf("Could not parse integer from '%s'\n", str)
	}
	return int(result)
}
