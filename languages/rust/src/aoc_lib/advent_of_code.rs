use std::fmt::{self};
use std::path::PathBuf;

use crate::aoc_lib::util::{copy_string, read_file_and_trim, write_file};

pub type AocSolveFunction = fn(input: &str) -> AocOutput;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
#[allow(dead_code)]
pub enum AocPart {
    One = 1,
    Two = 2,
}

impl fmt::Display for AocPart {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        let s = match self {
            AocPart::One => "1",
            AocPart::Two => "2",
        };
        write!(f, "{}", s)
    }
}

#[derive(Debug, Clone, PartialEq)]
#[allow(dead_code)]
pub enum AocOutput {
    Str(String),
    Int(i64),
    Float(f64),
}

impl fmt::Display for AocOutput {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            AocOutput::Str(s) => write!(f, "{}", s),
            AocOutput::Int(i) => write!(f, "{}", i),
            AocOutput::Float(fl) => write!(f, "{}", fl),
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
#[allow(dead_code)]
pub enum OutputOption {
    Print,
    Copy,
    Write,
    Test,
}

pub struct PartSolver {
    pub year: String,
    pub input: String,
    pub part: AocPart,
    pub solve: AocSolveFunction,
    pub output: OutputOption,
}

pub type AocDay = fn(year: &str, day: &str) -> Vec<PartSolver>;

const DATA_DIR: &str = "../../data";
const INPUT_DIR: &str = "input";
const OUTPUT_DIR: &str = "output";

pub fn create_input_path(year: &str, input: &str) -> PathBuf {
    let mut path = PathBuf::from(DATA_DIR);
    path.push(year);
    path.push(INPUT_DIR);
    path.push(format!("{}.input", input));
    path
}

pub fn create_output_path(year: &str, input_file: &str, part: AocPart) -> PathBuf {
    let mut path = PathBuf::from(DATA_DIR);
    path.push(year);
    path.push(OUTPUT_DIR);
    path.push(format!("{}_{}.output", input_file, part));
    path
}

pub fn read_input(year: &str, input: &str) -> String {
    let input_path = create_input_path(year, input);
    read_file_and_trim(&input_path)
}

pub fn write_output(year: &str, input: &str, part: AocPart, result: &str) {
    let output_path = create_output_path(year, input, part);
    write_file(&output_path, result);
}

pub fn read_expected_output(year: &str, input: &str, part: AocPart) -> String {
    let output_path = create_output_path(year, input, part);
    read_file_and_trim(&output_path)
}

const RED: &str = "\u{001B}[31m";
const GREEN: &str = "\u{001B}[32m";
const BOLD: &str = "\u{001B}[1m";
const RESET: &str = "\u{001B}[0m";
const CHECKMARK: &str = "✓";
const CROSS: &str = "✗";

pub fn run_part(solver: &PartSolver) {
    let input_content = read_input(&solver.year, &solver.input);
    let result = format!("{}", (solver.solve)(&input_content));

    let run_title = format!("output for input '{}' part {}:", solver.input, solver.part);

    println!("");
    match solver.output {
        OutputOption::Print => {
            println!("Printing {run_title}");
            println!("{}", result);
        }
        OutputOption::Copy => {
            println!("Copying {run_title}");
            println!("{}", result);
            copy_string(&result);
        }
        OutputOption::Write => {
            println!("Writing to file {run_title}");
            println!("{}", result);
            write_output(&solver.year, &solver.input, solver.part, &result);
        }
        OutputOption::Test => {
            let expected = read_expected_output(&solver.year, &solver.input, solver.part);
            if result == expected {
                println!("{GREEN}{BOLD}{CHECKMARK} Expected result matches {run_title}{RESET}");
                println!("{}", result);
            } else {
                println!("{RED}{BOLD}{CROSS} Expected result does NOT match {run_title}{RESET}");
                println!("Expected:");
                println!("{}", expected);
                println!("Got:");
                println!("{}", result);
            }
        }
    }
}
