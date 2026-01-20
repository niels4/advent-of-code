from dataclasses import dataclass
from enum import StrEnum
from pathlib import Path

from lib.advent_of_code import get_day_and_year, run_part

file_path = Path(__file__).resolve()
day, year = get_day_and_year(file_path)

print(f"Solving day {year}/{day}...\n")


class Direction(StrEnum):
    forward = "forward"
    down = "down"
    up = "up"


@dataclass
class Command:
    direction: Direction
    magnitude: int


@dataclass
class ShipStatus:
    position: int
    depth: int


def parse_direction(string: str) -> Direction:
    try:
        return Direction(string)
    except ValueError as err:
        raise ValueError(f"Could not parse direction: {string}") from err


def parse_command(line: str) -> Command:
    direction_str, magnitude_str = line.split(" ")
    return Command(direction=parse_direction(direction_str), magnitude=int(magnitude_str))


def parse_input(input: str) -> list[Command]:
    lines = input.split("\n")
    return [parse_command(line) for line in lines]


def process_commands(commands: list[Command]) -> ShipStatus:
    position = 0
    depth = 0

    for command in commands:
        match command.direction:
            case Direction.forward:
                position += command.magnitude
            case Direction.down:
                depth += command.magnitude
            case Direction.up:
                depth -= command.magnitude

    return ShipStatus(position=position, depth=depth)


def part1(input: str):
    commands = parse_input(input)
    ship_status = process_commands(commands)
    return ship_status.position * ship_status.depth


def process_commands_part2(commands: list[Command]) -> ShipStatus:
    aim = 0
    position = 0
    depth = 0

    for command in commands:
        match command.direction:
            case Direction.forward:
                position += command.magnitude
                depth += aim * command.magnitude
            case Direction.down:
                aim += command.magnitude
            case Direction.up:
                aim -= command.magnitude

    return ShipStatus(position=position, depth=depth)


def part2(input: str):
    commands = parse_input(input)
    ship_status = process_commands_part2(commands)
    return ship_status.position * ship_status.depth


run_part(year=year, input=f"{day}-sample", part=1, solve=part1, output="test")

run_part(year=year, input=day, part=1, solve=part1, output="test")

run_part(year=year, input=f"{day}-sample", part=2, solve=part2, output="test")

run_part(year=year, input=day, part=2, solve=part2, output="test")
