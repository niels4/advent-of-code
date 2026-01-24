use std::env;
use std::fs;
use std::io::Write;
use std::path::Path;
use std::process::{Command, Stdio};

const COPY_BIN_VAR: &str = "AOC_COPY_BIN";
const DEFAULT_COPY_BIN: &str = "pbcopy";

pub fn read_file_and_trim(path: &Path) -> String {
    let content = fs::read_to_string(path)
        .unwrap_or_else(|_| panic!("Failed to read file: {}", path.display()));
    content.trim().to_string()
}

pub fn write_file(path: &Path, content: &str) {
    fs::write(path, content).expect("failed to write file");
}

pub fn copy_string(s: &str) {
    let copy_bin = env::var(&COPY_BIN_VAR).unwrap_or_else(|_| DEFAULT_COPY_BIN.to_string());

    let mut child = Command::new(&copy_bin)
        .stdin(Stdio::piped())
        .spawn()
        .expect("failed to spawn pbcopy");

    {
        let stdin = child.stdin.as_mut().expect("failed to open stdin");
        stdin
            .write_all(s.as_bytes())
            .expect("failed to write to stdin");
    }

    let status = child.wait().expect("failed to wait on pbcopy");

    if status.success() {
        println!("<Result copied to clipboard>");
    } else {
        panic!("Error: Failed to copy result to clipboard");
    }
}
