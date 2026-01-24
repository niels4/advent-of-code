pub type AocSolveFunction = fn(input: &str) -> AocOutput;

#[allow(dead_code)]
pub enum AocPart {
    One = 1,
    Two = 2,
}

#[allow(dead_code)]
pub enum AocOutput {
    Str(String),
    Int(i64),
    Float(f64),
}

impl AocOutput {
    pub fn to_string(&self) -> String {
        match self {
            AocOutput::Str(s) => s.clone(),
            AocOutput::Int(i) => i.to_string(),
            AocOutput::Float(f) => f.to_string(),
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
    let input = format!("{}/{} INPUT!", solver.year, solver.input);
    let result = (solver.solve)(&input);

    println!("Got result! {}", result.to_string())
}
