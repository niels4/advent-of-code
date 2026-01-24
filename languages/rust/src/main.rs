use std::collections::HashMap;
use std::env;

mod aoc_lib;
mod year_2025;

use crate::aoc_lib::advent_of_code::AocDay;

fn main() {
    let days: AocDaysMap = HashMap::from([
        ("2025/day01", year_2025::day01::day01 as AocDay),
        ("2025/day02", year_2025::day02::day02 as AocDay),
        ("2025/day03", year_2025::day03::day03 as AocDay),
    ]);

    let AocArgs { all, year, day } = validate_args();

    if all {
        run_all_days(days);
    } else {
        run_single_day(days, &year, &day);
    }
}

const INVALID_ARGS_MESSAGE: &str = r#"INVALID ARGS:
  ./cargo run -- <year> <day>      # run a specific day
  ./cargo run -- all               # run all days for all years

Examples:
  cargo run -- 2025 1            # run day 1 for the year 2025
  cargo run -- all               # run all days for all years
"#;

struct AocArgs {
    all: bool,
    year: String,
    day: String,
}

fn validate_args() -> AocArgs {
    let mut args = env::args().skip(1);

    let arg1 = args.next().unwrap_or_else(|| {
        eprintln!("{}", INVALID_ARGS_MESSAGE);
        std::process::exit(1);
    });

    if arg1 == "all" {
        return AocArgs {
            all: true,
            year: "".to_string(),
            day: "".to_string(),
        };
    }

    let arg2 = args.next().unwrap_or_else(|| {
        eprintln!("{}", INVALID_ARGS_MESSAGE);
        std::process::exit(1);
    });

    AocArgs {
        all: false,
        year: arg1,
        day: arg2,
    }
}

type AocDaysMap<'a> = HashMap<&'a str, AocDay>;

fn run_all_days(days: AocDaysMap) {
    for (key, aoc_day) in days.iter() {
        let mut key_parts = key.split("/");
        let year = key_parts
            .next()
            .expect("Could not find the year in the key");
        let day = key_parts.next().expect("Could not find the day in the key");
        aoc_day(year, day);
    }
}

fn run_single_day(days: AocDaysMap, year: &str, day: &str) {
    let key = format!("{}/{}", year, day);

    if let Some(aoc_day) = days.get(key.as_str()) {
        aoc_day(year, day);
    } else {
        eprintln!(
            "FATAL: Entry does not exist for this year/day.\nDid you forget to add it to the days map in main.rs? {}",
            key
        );
        std::process::exit(1);
    }
}
