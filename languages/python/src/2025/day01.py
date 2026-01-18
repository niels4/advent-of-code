from typing import Final, Literal

from lib.advent_of_code import run_part

DAY: Final = "day01"

print(f"Solving day {DAY}...")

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


run_part(input=f"{DAY}-sample", part=1, solve=part1, output="test")
run_part(input=DAY, part=1, solve=part1, output="test")
