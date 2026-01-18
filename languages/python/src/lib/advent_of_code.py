from collections.abc import Callable
from pathlib import Path
from typing import Final, Literal

type AocPart = Literal[1, 2]
type OutputOption = Literal["print", "copy", "write", "test"]
type AocSolveFunction = Callable[[str], str | int | float]


def say_hello(name: str) -> None:
    print(f"Hello, {name}!")


def say_something(name: str) -> None:
    print(f"Hello, {name}!")


DATA_DIR: Final = Path("..") / ".." / "data"
INPUT_DIR: Final = DATA_DIR / "input"
OUTPUT_DIR: Final = DATA_DIR / "output"


def input_file_path(input_name: str) -> Path:
    return INPUT_DIR / f"{input_name}.input"


def output_file_path(input_name: str, part: AocPart) -> Path:
    return OUTPUT_DIR / f"{input_name}_{part}.output"


RED: Final = "\u001b[31m"
GREEN: Final = "\u001b[32m"
BOLD: Final = "\u001b[1m"
RESET: Final = "\u001b[0m"
CHECKMARK: Final = "✓"
CROSS: Final = "✗"


def read_input(day: str) -> str:
    file_path = input_file_path(day)
    return Path(file_path).read_text().strip()


def write_output(day: str, part: AocPart, result: str) -> None:
    file_path = output_file_path(day, part)
    file_path.write_text(result, encoding="utf-8")


def read_expected_output(day: str, part: AocPart) -> str:
    file_path = output_file_path(day, part)
    return Path(file_path).read_text().strip()


def run_part(
    *,
    input: str,
    part: AocPart,
    solve: AocSolveFunction,
    output: OutputOption = "print",
) -> None:
    """
    Run a single part of the AoC puzzle.

    Args:
        input_file: Name of the input file (without extension)
        part: Part number (1 or 2)
        solve: Function that solves the puzzle (input string → str | int | float)
        output: What to do with the result (print, copy, write, test)
    """
    input_data = read_input(input)

    result = str(solve(input_data)).strip()

    run_title = f"output for input '{input}' part {part}:"

    match output:
        case "print":
            print(f"Printing {run_title}")
            print(result)
        case "copy":
            print(f"Copying {run_title}")
            print(result)
        case "write":
            print(f"Writing to file {run_title}")
            print(result)
            write_output(input, part, result)
        case "test":
            expected = read_expected_output(input, part)
            if result == expected:
                print(f"{GREEN}{BOLD}{CHECKMARK} Expected result matches {run_title}{RESET}")
                print(result)
            else:
                print(f"{RED}{BOLD}{CROSS} Expected result does NOT match {run_title}{RESET}")
                print("Expected:")
                print(expected)
                print("Got:")
                print(result)
