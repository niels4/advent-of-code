use crate::aoc_lib::advent_of_code::{AocPart, run_part};
use crate::aoc_lib::advent_of_code::{OutputOption, RunPartArgs};

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
struct IdRange {
    start: usize,
    end: usize,
}

const PARSE_RANGE_ERROR: &str = "ERROR: Could not parse ID Range";

pub fn day02(year: &str, day: &str) {
    println!("\nSolving {year}/{day}...");

    fn parse_id_range(range_str: &str) -> IdRange {
        let mut range_parts = range_str.split("-");

        let start: usize = range_parts
            .next()
            .expect(PARSE_RANGE_ERROR)
            .parse()
            .expect(PARSE_RANGE_ERROR);

        let end: usize = range_parts
            .next()
            .expect(PARSE_RANGE_ERROR)
            .parse()
            .expect(PARSE_RANGE_ERROR);

        IdRange {
            start: start,
            end: end,
        }
    }

    fn parse_input(input: &str) -> impl Iterator<Item = IdRange> + '_ {
        input.split(",").map(parse_id_range)
    }

    fn part1(input: &str) -> String {
        let id_ranges: Vec<IdRange> = parse_input(input).collect();
        println!("Got input:");
        println!("{:?}", id_ranges);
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
    //
    // run_part(RunPartArgs {
    //     year: year.to_string(),
    //     input: format!("{day}-sample"),
    //     part: AocPart::Two,
    //     solve: part2,
    //     output: OutputOption::Test,
    // });
    //
    // run_part(RunPartArgs {
    //     year: year.to_string(),
    //     input: day.to_string(),
    //     part: AocPart::Two,
    //     solve: part2,
    //     output: OutputOption::Copy,
    // });
}
