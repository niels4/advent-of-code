use crate::aoc_lib::advent_of_code::{AocPart, run_part};
use crate::aoc_lib::advent_of_code::{OutputOption, RunPartArgs};

const DIAL_SIZE: i64 = 100;
const START_POSITION: i64 = 50;

pub fn day01(year: &str, day: &str) {
    let func_name = stringify!(day01);
    let module = module_path!();
    println!("Module: {}, Function: {}", module, func_name);
    println!("\nSolving {year}/{day}...");

    fn parse_direction(direction_byte: u8) -> i64 {
        match direction_byte as char {
            'L' => -1,
            'R' => 1,
            _ => panic!(
                "Could not parse direction from '{}'",
                direction_byte as char
            ),
        }
    }

    fn parse_dial_turn(line: &str) -> i64 {
        let bytes = line.as_bytes();
        let direction_byte = bytes[0];
        let magnitude_str = &line[1..];
        let direction = parse_direction(direction_byte);
        let magnitude: i64 = magnitude_str
            .parse()
            .expect("Failed to parse magnitude as integer");

        direction * magnitude
    }

    fn parse_input(input: &str) -> impl Iterator<Item = i64> + '_ {
        input.split("\n").map(parse_dial_turn)
    }

    fn do_turns<I>(turns: I) -> i64
    where
        I: Iterator<Item = i64>,
    {
        let mut position = START_POSITION;
        let mut zeros = 0;

        for turn in turns {
            position = (position + turn).rem_euclid(DIAL_SIZE);
            if position == 0 {
                zeros += 1;
            }
        }

        zeros
    }

    fn part1(input: &str) -> String {
        let turns = parse_input(input);
        let result = do_turns(turns);
        format!("{result}")
    }

    fn do_turns_part2<I>(turns: I) -> i64
    where
        I: Iterator<Item = i64>,
    {
        let mut position = START_POSITION;
        let mut zeros = 0;

        for turn in turns {
            let prev_position = position;
            position = (position + turn).rem_euclid(DIAL_SIZE);

            if prev_position + turn <= 0 {
                // turning left, we either landed on 0 or rolled past it
                if prev_position != 0 {
                    // if we weren't already on a 0, we'll see a 0 at least once more
                    zeros += 1;
                }

                // determine how many full dial turns are left
                zeros += (-turn - prev_position) / DIAL_SIZE
            } else if prev_position + turn >= DIAL_SIZE {
                // turning right, we either landed on 0 or rolled past it
                zeros += 1;

                // determine how many full dial turns are left
                zeros += (turn - (DIAL_SIZE - prev_position)) / DIAL_SIZE
            }
        }

        zeros
    }

    fn part2(input: &str) -> String {
        let turns = parse_input(input);
        let result = do_turns_part2(turns);
        format!("{result}")
    }

    run_part(RunPartArgs {
        year: year.to_string(),
        input: format!("{day}-sample"),
        part: AocPart::One,
        solve: part1,
        output: OutputOption::Test,
    });

    run_part(RunPartArgs {
        year: year.to_string(),
        input: day.to_string(),
        part: AocPart::One,
        solve: part1,
        output: OutputOption::Test,
    });

    run_part(RunPartArgs {
        year: year.to_string(),
        input: format!("{day}-sample"),
        part: AocPart::Two,
        solve: part2,
        output: OutputOption::Test,
    });

    run_part(RunPartArgs {
        year: year.to_string(),
        input: day.to_string(),
        part: AocPart::Two,
        solve: part2,
        output: OutputOption::Test,
    });
}
