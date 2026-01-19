from typing import Final

from lib.advent_of_code import run_part

DAY: Final = "day03"

print(f"Solving day {DAY}...")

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


def part2(input: str):
    print("Got input:")
    print(input)
    return 42


run_part(input=f"{DAY}-sample", part=1, solve=part1, output="test")

run_part(input=DAY, part=1, solve=part1, output="test")
#
# run_part(input=f"{DAY}-sample", part=2, solve=part2, output="test")
#
# run_part(input=DAY, part=2, solve=part2, output="copy")
