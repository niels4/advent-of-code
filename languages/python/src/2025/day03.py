from pathlib import Path
from typing import Final

from lib.advent_of_code import get_day_and_year, run_part

file_path = Path(__file__).resolve()
day, year = get_day_and_year(file_path)

print(f"Solving day {year}/{day}...\n")

type BatteryBank = list[int]

MAX_JOLTAGE: Final = 9


def parse_bank(line: str) -> BatteryBank:
    return [int(char) for char in list(line)]


def parse_input(input: str) -> list[BatteryBank]:
    lines = input.split("\n")
    return [parse_bank(line) for line in lines]


def find_largest_joltage(bank: BatteryBank) -> int:
    joltage1 = 0
    joltage1_index = -1
    joltage2 = 0

    for index in range(0, len(bank) - 1):
        joltage = bank[index]
        if joltage > joltage1:
            joltage1 = joltage
            joltage1_index = index
            if joltage >= MAX_JOLTAGE:
                break

    for index in range(joltage1_index + 1, len(bank)):
        joltage = bank[index]
        if joltage > joltage2:
            joltage2 = joltage
            if joltage >= MAX_JOLTAGE:
                break

    return int(f"{str(joltage1)}{str(joltage2)}")


def part1(input: str):
    banks = parse_input(input)
    joltages = [find_largest_joltage(bank) for bank in banks]
    return sum(joltages)


NUM_BATTERIES: Final = 12


def find_largest_joltage_part2(bank: BatteryBank) -> int:
    joltages: list[int] = []
    last_battery_index = -1

    for battery_index in range(0, NUM_BATTERIES):
        cur_max_joltage = 0
        for search_index in range(
            last_battery_index + 1, len(bank) - (NUM_BATTERIES - 1 - battery_index)
        ):
            joltage = bank[search_index]
            if joltage > cur_max_joltage:
                cur_max_joltage = joltage
                last_battery_index = search_index
                if cur_max_joltage >= MAX_JOLTAGE:
                    break

        joltages.append(cur_max_joltage)

    return int("".join([str(joltage) for joltage in joltages]))


def part2(input: str):
    banks = parse_input(input)
    joltages = [find_largest_joltage_part2(bank) for bank in banks]
    return sum(joltages)


run_part(year=year, input=f"{day}-sample", part=1, solve=part1, output="test")

run_part(year=year, input=day, part=1, solve=part1, output="test")
#
run_part(year=year, input=f"{day}-sample", part=2, solve=part2, output="test")
#
run_part(year=year, input=day, part=2, solve=part2, output="test")
