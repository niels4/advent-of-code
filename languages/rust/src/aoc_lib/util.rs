use std::{fs, path::Path};

pub fn read_file_and_trim(path: &Path) -> String {
    let content = fs::read_to_string(path)
        .unwrap_or_else(|_| panic!("Failed to read file: {}", path.display()));
    content.trim().to_string()
}

pub fn write_file(path: &Path, content: &str) {
    fs::write(path, content).expect("failed to write file");
}
