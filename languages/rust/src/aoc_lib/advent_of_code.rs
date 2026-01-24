use std::fmt;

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

pub fn run_part(solver: &PartSolver) {
    let input = format!(
        "{}/{} part {} INPUT!",
        solver.year, solver.input, solver.part
    );
    let result = (solver.solve)(&input);

    if solver.output == OutputOption::Print {
        println!("Got result! {}", result)
    }
}
