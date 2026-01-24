use crate::aoc_lib::advent_of_code::{AocPart, run_part};
use crate::aoc_lib::advent_of_code::{OutputOption, RunPartArgs};

pub fn day01(year: &str, day: &str) {
    println!("\nSolving {year}/{day}...");

    fn part1(input: &str) -> String {
        println!("Got input:");
        println!("{input}");
        "42".to_string()
    }

    // fn part2(input: &str) -> String {
    //     println!("Got input:");
    //     println!("{input}");
    //     "42".to_string()
    // }

    run_part(RunPartArgs {
        year: year.to_string(),
        input: format!("{day}-sample"),
        part: AocPart::One,
        solve: part1,
        output: OutputOption::Test,
    });

    // run_part(RunPartArgs {
    //     year: year.to_string(),
    //     input: day.to_string(),
    //     part: AocPart::One,
    //     solve: part1,
    //     output: OutputOption::Copy,
    // });

    // run_part(RunPartArgs {
    //     year: year.to_string(),
    //     input: format!("{day}-sample"),
    //     part: AocPart::Two,
    //     solve: part2,
    //     output: OutputOption::Test,
    // });

    // run_part(RunPartArgs {
    //     year: year.to_string(),
    //     input: day.to_string(),
    //     part: AocPart::Two,
    //     solve: part2,
    //     output: OutputOption::Copy,
    // });
}
