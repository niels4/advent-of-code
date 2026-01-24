use std::io::Write;
use std::process::{Command, Stdio};
use std::{fs, path::Path};

pub fn read_file_and_trim(path: &Path) -> String {
    let content = fs::read_to_string(path)
        .unwrap_or_else(|_| panic!("Failed to read file: {}", path.display()));
    content.trim().to_string()
}

pub fn write_file(path: &Path, content: &str) {
    fs::write(path, content).expect("failed to write file");
}

pub fn copy_string(s: &str) {
    let mut child = Command::new("pbcopy")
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
