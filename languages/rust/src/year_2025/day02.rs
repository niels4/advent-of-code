use crate::aoc_lib::advent_of_code::AocPart;
use crate::aoc_lib::advent_of_code::{OutputOption, RunPartArgs, run_part};

pub fn day02(year: &str, day: &str) {
    println!("Hello from Year 2025, Day 02!");

    fn part1(input: &str) -> String {
        println!("Got input:");
        println!("{}", input);
        format!("{}", 42)
    }

    run_part(RunPartArgs {
        year: year.to_string(),
        input: format!("{day}-sample"),
        part: AocPart::One,
        solve: part1,
        output: OutputOption::Test,
    });
}
