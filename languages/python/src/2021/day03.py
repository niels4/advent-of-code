from collections import Counter
from pathlib import Path

from lib.advent_of_code import get_day_and_year, run_part

file_path = Path(__file__).resolve()
day, year = get_day_and_year(file_path)

print(f"Solving day {year}/{day}...\n")


def part1(input: str) -> int:
    lines = input.split("\n")

    # transpose bits
    columns = list(zip(*lines, strict=True))

    gamma_str = "".join(Counter(col).most_common(1)[0][0] for col in columns)
    epsilon_str = "".join("1" if b == "0" else "0" for b in gamma_str)
    gamma = int(gamma_str, 2)
    epsilon = int(epsilon_str, 2)
    return gamma * epsilon


def filter_rating(lines: list[str], keep_most: bool = True):
    for i in range(len(lines[0])):
        if len(lines) == 1:
            break
        bits = [line[i] for line in lines]
        ones = bits.count("1")
        zeroes = bits.count("0")
        if keep_most:
            bit_criteria = "1" if ones >= zeroes else "0"
        else:
            bit_criteria = "0" if ones >= zeroes else "1"
        lines = [line for line in lines if line[i] == bit_criteria]
    return int(lines[0], 2)


def part2(input: str):
    lines = input.split("\n")
    oxygen = filter_rating(lines, keep_most=True)
    co2 = filter_rating(lines, keep_most=False)
    return oxygen * co2


run_part(year=year, input=f"{day}-sample", part=1, solve=part1, output="test")

run_part(year=year, input=day, part=1, solve=part1, output="test")

run_part(year=year, input=f"{day}-sample", part=2, solve=part2, output="test")

run_part(year=year, input=day, part=2, solve=part2, output="test")
