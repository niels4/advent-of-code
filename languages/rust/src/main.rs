use std::collections::HashMap;
use std::env;

mod year_2025 {
    pub mod day01;
    pub mod day02;
}

fn main() {
    let days: HashMap<&str, fn()> = HashMap::from([
        ("2025/day01", year_2025::day01::day01 as fn()),
        ("2025/day02", year_2025::day02::day02 as fn()),
    ]);

    let mut args = env::args().skip(1);

    let year = args.next().unwrap_or_else(|| {
        eprintln!("Usage: cargo run -- <year> <day>");
        std::process::exit(1);
    });

    let day = args.next().unwrap_or_else(|| {
        eprintln!("Usage: cargo run -- <year> <day>");
        std::process::exit(1);
    });

    let key = format!("{}/{}", year, day);

    if let Some(func) = days.get(key.as_str()) {
        func();
    } else {
        eprintln!("Unknown year/day: {}", key);
        std::process::exit(1);
    }
}
