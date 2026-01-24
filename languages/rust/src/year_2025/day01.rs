use crate::aoc_lib::advent_of_code::AocPart;
use crate::aoc_lib::advent_of_code::{AocOutput, OutputOption, PartSolver};

const DIAL_SIZE: i64 = 100;
const START_POSITION: i64 = 50;

pub fn day01(year: &str, day: &str) -> Vec<PartSolver> {
    println!("Hello from Year 2025, Day 01!");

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
        input.split("\n").map(|line| parse_dial_turn(line))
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

    fn part1(input: &str) -> AocOutput {
        let turns = parse_input(input);
        let result = do_turns(turns);
        AocOutput::Int(result)
    }

    vec![
        PartSolver {
            year: year.to_string(),
            input: format!("{day}-sample"),
            part: AocPart::One,
            solve: part1,
            output: OutputOption::Print,
        },
        PartSolver {
            year: year.to_string(),
            input: day.to_string(),
            part: AocPart::One,
            solve: part1,
            output: OutputOption::Print,
        },
    ]
}
