from pathlib import Path

from lib.advent_of_code import get_day_and_year, run_part

file_path = Path(__file__).resolve()
day, year = get_day_and_year(file_path)

print(f"Solving day {year}/{day}...\n")


def part1(input: str):
    print("Got input:")
    print(input)
    return 42


def part2(input: str):
    print("Got input:")
    print(input)
    return 42


run_part(year=year, input=f"{day}-sample", part=1, solve=part1, output="test")

# run_part(year=year, input=day, part=1, solve=part1, output="copy")

# run_part(year=year, input=f"{day}-sample", part=2, solve=part2, output="test")

# run_part(year=year, input=day, part=2, solve=part2, output="copy")
