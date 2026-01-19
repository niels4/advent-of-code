import math
from dataclasses import dataclass
from pathlib import Path
from typing import Callable

from lib.advent_of_code import get_day_and_year, run_part
from lib.math_util import is_divisible_by, is_odd

file_path = Path(__file__).resolve()
day, year = get_day_and_year(file_path)

print(f"Solving day {year}/{day}...\n")


@dataclass
class Range:
    start: int
    end: int


def parse_range(range_str: str) -> Range:
    start, end = range_str.split("-")
    return Range(start=int(start), end=int(end))


def parse_input(input: str) -> list[Range]:
    range_strs = input.split(",")
    return [parse_range(range_str) for range_str in range_strs]


type IsValidIdTest = Callable[[int], bool]


def is_id_invalid(id: int) -> bool:
    id_str = str(id)
    if is_odd(len(id_str)):
        return False

    mid_index = int(len(id_str) / 2)
    first = id_str[0:mid_index]
    second = id_str[mid_index:]
    return first == second


def find_invalid_ids(ranges: list[Range], is_valid: IsValidIdTest) -> list[int]:
    ids: list[int] = []

    for next_range in ranges:
        start, end = next_range.start, next_range.end
        for id in range(start, end + 1):
            if is_valid(id):
                ids.append(id)

    return ids


def part1(input: str):
    ranges = parse_input(input)
    ids = find_invalid_ids(ranges, is_id_invalid)
    return sum(ids)


def is_id_invalid_part_2(id: int) -> bool:
    id_str = str(id)
    for seq_length in range(1, math.floor(len(id_str) / 2) + 1):
        if not is_divisible_by(len(id_str), seq_length):
            continue

        seq = id_str[0:seq_length]
        seq_repeated = seq * int(len(id_str) / seq_length)
        if seq_repeated == id_str:
            return True

    return False


def part2(input: str):
    ranges = parse_input(input)
    ids = find_invalid_ids(ranges, is_id_invalid_part_2)
    return sum(ids)


run_part(year=year, input=f"{day}-sample", part=1, solve=part1, output="test")

run_part(year=year, input=day, part=1, solve=part1, output="test")

run_part(year=year, input=f"{day}-sample", part=2, solve=part2, output="test")

run_part(year=year, input=day, part=2, solve=part2, output="test")
