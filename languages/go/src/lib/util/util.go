package util

import (
	"fmt"
	"log"
	"os"
	"os/exec"
	"strings"
)

const copy_bin_env_var = "AOC_COPY_BIN"
const default_copy_bin = "pbcopy"

func ReadFileAndTrim(path string) string {
	data, err := os.ReadFile(path)
	if err != nil {
		fmt.Printf("Error reading file '%s':\n", path)
		log.Fatalln(err)
	}
	return strings.TrimSpace(string(data))
}

func WriteFile(path, s string) {
	err := os.WriteFile(path, []byte(s), 0644)
	if err != nil {
		fmt.Printf("Error writing file '%s':\n", path)
		log.Fatalln(err)
	}
}

func getCopyBin() string {
	copyBin := os.Getenv(copy_bin_env_var)
	if copyBin == "" {
		copyBin = default_copy_bin
	}
	return copyBin
}

func copyString0(str string) error {
	copyBin := getCopyBin()

	cmd := exec.Command(copyBin)

	stdin, err := cmd.StdinPipe()
	if err != nil {
		return err
	}

	if err := cmd.Start(); err != nil {
		return err
	}

	_, err = stdin.Write([]byte(str))
	if err != nil {
		return err
	}

	// Close stdin to signal EOF (equivalent to stdin.end())
	if err := stdin.Close(); err != nil {
		return err
	}

	if err := cmd.Wait(); err != nil {
		return err
	}

	fmt.Println("<Result copied to clipboard>")
	return nil
}

func CopyString(str string) {
	err := copyString0(str)
	if err != nil {
		log.Fatalln("Could not copy string to clipboard.")
	}
}
