use std::collections::HashMap;
use std::env;

mod aoc_lib;
mod year_2025;

use crate::aoc_lib::advent_of_code::AocDay;

fn main() {
    let days: HashMap<&str, AocDay> = HashMap::from([
        ("2025/day01", year_2025::day01::day01 as AocDay),
        ("2025/day02", year_2025::day02::day02 as AocDay),
        ("2025/day03", year_2025::day03::day03 as AocDay),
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
        func(&year, &day);
    } else {
        eprintln!(
            "FATAL: Entry does not exist for this year/day.\nDid you forget to add it to the days map in main.rs? {}",
            key
        );
        std::process::exit(1);
    }
}
