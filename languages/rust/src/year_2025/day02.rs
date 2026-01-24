use crate::aoc_lib::advent_of_code::AocPart;
use crate::aoc_lib::advent_of_code::{AocOutput, OutputOption, PartSolver};

pub fn day02(year: &str, day: &str) -> Vec<PartSolver> {
    println!("Hello from Year 2025, Day 01!");

    fn part1(input: &str) -> AocOutput {
        println!("Got input:");
        println!("{}", input);
        AocOutput::Int(42)
    }

    vec![PartSolver {
        year: year.to_string(),
        input: format!("{day}-sample"),
        part: AocPart::One,
        solve: part1,
        output: OutputOption::Print,
    }]
}
