use crate::aoc_lib::advent_of_code::{AocPart, run_part};
use crate::aoc_lib::advent_of_code::{OutputOption, RunPartArgs};
use crate::aoc_lib::math_util::{is_divisible_by, is_odd};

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

        IdRange { start, end }
    }

    fn parse_input(input: &str) -> impl Iterator<Item = IdRange> + '_ {
        input.split(",").map(parse_id_range)
    }

    fn is_invalid_id(id: usize) -> bool {
        let id_str = id.to_string();
        if is_odd(id_str.len()) {
            return false;
        }
        let mid_index = id_str.len() / 2;
        let (first, second) = id_str.split_at(mid_index);
        first == second
    }

    fn find_invalid_ids<I>(id_ranges: I, is_invalid: fn(usize) -> bool) -> Vec<usize>
    where
        I: Iterator<Item = IdRange>,
    {
        let mut result = Vec::new();

        for id_range in id_ranges {
            let IdRange { start, end } = id_range;
            for next_id in start..=end {
                if is_invalid(next_id) {
                    result.push(next_id);
                }
            }
        }

        result
    }

    fn part1(input: &str) -> String {
        let id_ranges = parse_input(input);
        let invalid_ids = find_invalid_ids(id_ranges, is_invalid_id);
        let result: usize = invalid_ids.iter().sum();
        result.to_string()
    }

    fn is_invalid_id_part2(id: usize) -> bool {
        let id_str = id.to_string();
        let str_len = id_str.len();

        for seq_length in 1..=str_len / 2 {
            if !is_divisible_by(str_len, seq_length) {
                continue;
            }
            let (seq, _) = id_str.split_at(seq_length);
            let seq_repeated = seq.repeat(str_len / seq_length);
            if seq_repeated == id_str {
                return true;
            }
        }

        false
    }

    fn part2(input: &str) -> String {
        let id_ranges = parse_input(input);
        let invalid_ids = find_invalid_ids(id_ranges, is_invalid_id_part2);
        let result: usize = invalid_ids.iter().sum();
        result.to_string()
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
