use crate::aoc_lib::advent_of_code::{AocPart, run_part};
use crate::aoc_lib::advent_of_code::{OutputOption, RunPartArgs};

const MAX_JOLTAGE: u8 = 9;

pub fn day03(year: &str, day: &str) {
    println!("\nSolving {year}/{day}...");

    type Battery = u8;
    type BatteryBank = Vec<Battery>;

    fn parse_battery_bank(line: &str) -> BatteryBank {
        line.chars()
            .map(|c| c.to_digit(10).expect("non-digit in input") as u8)
            .collect()
    }

    fn parse_input(input: &str) -> impl Iterator<Item = BatteryBank> + '_ {
        input.split("\n").map(parse_battery_bank)
    }

    fn find_largest_joltage_part1(bank: BatteryBank) -> u64 {
        let mut joltage1 = 1;
        let mut joltage1_index = 0;
        let mut joltage2 = 0;

        for i in 0..bank.len() - 1 {
            let next_joltage = bank[i];
            if next_joltage > joltage1 {
                joltage1 = next_joltage;
                joltage1_index = i;
                if joltage1 > MAX_JOLTAGE {
                    break;
                }
            }
        }

        for i in joltage1_index + 1..bank.len() {
            let next_joltage = bank[i];
            if next_joltage > joltage2 {
                joltage2 = next_joltage;
                if joltage2 > MAX_JOLTAGE {
                    break;
                }
            }
        }

        let result: u64 = format!("{joltage1}{joltage2}")
            .parse()
            .expect("Somehow a non integer was created out of 2 integers. This should never fail.");
        result
    }

    fn part1(input: &str) -> String {
        let banks = parse_input(input);
        let joltages = banks.map(find_largest_joltage_part1);
        let result: u64 = joltages.sum();
        result.to_string()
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

    run_part(RunPartArgs {
        year: year.to_string(),
        input: day.to_string(),
        part: AocPart::One,
        solve: part1,
        output: OutputOption::Test,
    });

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
