from typing import Final

from lib.advent_of_code import run_part

DAY: Final = "day01"


def part1(input: str):
    print(f"Got input: {input}")
    return 3


run_part(input=f"{DAY}-sample", part=1, solve=part1, output="print")
