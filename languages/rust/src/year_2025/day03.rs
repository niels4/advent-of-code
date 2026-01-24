use crate::aoc_lib::advent_of_code::{AocPart, run_part};
use crate::aoc_lib::advent_of_code::{OutputOption, RunPartArgs};

const MAX_JOLTAGE: u8 = 9;
const NUM_BATTERIES: u8 = 12;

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
        let mut joltage1 = 0;
        let mut joltage1_index = 0;
        let mut joltage2 = 0;
        let bank_len = bank.len();

        for (i, next_joltage) in bank.iter().enumerate().take(bank_len - 1) {
            if *next_joltage > joltage1 {
                joltage1 = *next_joltage;
                joltage1_index = i;
                if joltage1 >= MAX_JOLTAGE {
                    break;
                }
            }
        }

        for next_joltage in bank.iter().skip(joltage1_index + 1) {
            if *next_joltage > joltage2 {
                joltage2 = *next_joltage;
                if joltage2 >= MAX_JOLTAGE {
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

    fn find_largest_joltage_part2(bank: BatteryBank) -> u64 {
        let bank_len = bank.len();
        let mut joltages: Vec<Battery> = Vec::new();
        let mut prev_max_index = 0;

        for battery_index in 0..NUM_BATTERIES {
            let mut current_max = 0;

            for (search_index, cur_joltage) in bank
                .iter()
                .enumerate()
                .take(bank_len - (NUM_BATTERIES - battery_index - 1) as usize)
                .skip(prev_max_index)
            {
                if *cur_joltage > current_max {
                    current_max = *cur_joltage;
                    prev_max_index = search_index;
                    if current_max >= MAX_JOLTAGE {
                        break;
                    }
                }
            }
            joltages.push(current_max);
            prev_max_index += 1;
        }

        let result: u64 = joltages
            .iter()
            .map(|b| b.to_string())
            .collect::<String>()
            .parse()
            .expect("Digits only, parse cannot fail");

        result
    }

    fn part2(input: &str) -> String {
        let banks = parse_input(input);
        let joltages = banks.map(find_largest_joltage_part2);
        let result: u64 = joltages.sum();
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
