import math
from pathlib import Path
from typing import Final, Literal

from lib.advent_of_code import get_day_and_year, run_part

file_path = Path(__file__).resolve()
day, year = get_day_and_year(file_path)

print(f"Solving day {year}/{day}...\n")

type Direction = Literal[-1, 1]
type DialTurn = int

DIAL_SIZE: Final = 100
STARTING_POSITION: Final = 50


def parse_direction(char: str) -> Direction:
    match char:
        case "R":
            return 1
        case "L":
            return -1
        case _:
            raise ValueError(f"Could not parse direction from str `{char}`")


def parse_turn(line: str) -> DialTurn:
    direction = parse_direction(line[0])
    magnitude = int(line[1:])
    return magnitude * direction


def do_turns(turns: list[DialTurn]) -> int:
    zeros = 0
    position = STARTING_POSITION

    for turn in turns:
        position = (position + turn) % DIAL_SIZE
        if position == 0:
            zeros += 1

    return zeros


def parse_input(input: str) -> list[DialTurn]:
    lines = input.split("\n")
    return [parse_turn(line) for line in lines]


def part1(input: str):
    turns = parse_input(input)
    return do_turns(turns)


def do_turns_part2(turns: list[DialTurn]) -> int:
    zeros = 0
    position = STARTING_POSITION

    for turn in turns:
        prev_position = position
        position = (position + turn) % DIAL_SIZE

        if prev_position + turn <= 0:
            # we turned left and either landed on 0 or rolled over 0

            # if we weren't already on 0, we'll see 0 at least once more
            if prev_position != 0:
                zeros += 1

            # determine how many full turns of the dial are left after reaching 0
            zeros += math.floor((-turn - prev_position) / DIAL_SIZE)
        elif prev_position + turn >= DIAL_SIZE:
            zeros += 1

            # determine how many full turns of the dial are left after reaching 0
            zeros += math.floor((turn - (DIAL_SIZE - prev_position)) / DIAL_SIZE)

    return zeros


def part2(input: str):
    turns = parse_input(input)
    return do_turns_part2(turns)


run_part(year=year, input=f"{day}-sample", part=1, solve=part1, output="test")

run_part(year=year, input=day, part=1, solve=part1, output="test")

run_part(year=year, input=f"{day}-sample", part=2, solve=part2, output="test")

run_part(year=year, input=day, part=2, solve=part2, output="test")
