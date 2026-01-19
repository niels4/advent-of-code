from typing import Final

from lib.advent_of_code import run_part

year = "2025"
DAY: Final = "day00"

print(f"Solving day {DAY}...")


def part1(input: str):
    print("Got input:")
    print(input)
    return 42


def part2(input: str):
    print("Got input:")
    print(input)
    return 42


run_part(year=year, input=f"{DAY}-sample", part=1, solve=part1, output="test")

# run_part(year=year, input=DAY, part=1, solve=part1, output="copy")
#
# run_part(year=year, input=f"{DAY}-sample", part=2, solve=part2, output="test")
#
# run_part(year=year, input=DAY, part=2, solve=part2, output="copy")
