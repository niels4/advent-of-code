from pathlib import Path

from lib.advent_of_code import get_day_and_year, run_part

file_path = Path(__file__).resolve()
day, year = get_day_and_year(file_path)

print(f"Solving day {year}/{day}...\n")


def parse_input(input: str) -> list[int]:
    return [int(line) for line in input.split("\n")]


def count_increases(measurements: list[int]) -> int:
    count = 0
    prev_value = None
    for value in measurements:
        if prev_value and value > prev_value:
            count += 1
        prev_value = value

    return count


def part1(input: str):
    measurements = parse_input(input)
    return count_increases(measurements)


WINDOW_SIZE = 3


def sum_windows(measurements: list[int]) -> list[int]:
    return [
        sum(window)
        for window in zip(measurements, measurements[1:], measurements[2:], strict=False)
    ]


def part2(input: str):
    measurements = parse_input(input)
    windows = sum_windows(measurements)
    return count_increases(windows)


run_part(year=year, input=f"{day}-sample", part=1, solve=part1, output="test")

run_part(year=year, input=day, part=1, solve=part1, output="test")

run_part(year=year, input=f"{day}-sample", part=2, solve=part2, output="test")

run_part(year=year, input=day, part=2, solve=part2, output="test")
