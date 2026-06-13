# Advent of Code

This advent of code repo serves a few purposes. First its just a fun challenge and the more advanced problems 
are a good motivator for studying math, data structures, and algorithms. This repo also serves as a good portfolio
project where I can show off some useful skills, such as creating my own datastrutures for working with multi-dimensional data.
Finally I also use the simpler problems as a way to familarize myself with new programming languages.

## Portfolio

The Typescript section best represents my coding ability on a profesional level.
Most of my professional experience has been building high performance data visualizations in the browser.
For the 2025 year I decided to practice working with data structures that operate on continous arrays of
typed values. The same type of data that is sent to and read from the GPU when working with the WebGPU API.

- __KD-Tree:__ Day 8 2025 required finding 3d points that are close to each other. This was the perfect chance
to implement a KD-Tree that operates on a strided array. A KD-Tree is essentially a binary search tree for multi-dimensional data.
First I implemented quick-sort and quick-select functions that operate in place on a continous strided array.
The multi-dimensional quick-select function can be used to mutate the array into the structure of a KD-Tree.

- __Linear Algebra:__ Day 10 2025 part 2 was the most challenging problem of the year for me. This problem involved
optimizing a set of integral linear equations (Diophantine Equations). I began with a quick refresher of linear algebra involving real
numbers. I created some utility functions to handle common matrix operations to solve the homework problems I was working on.

- __Linear Algebra with Integer Constraints__: Once I had a handle on finding solutions to continous linear equations, I moved
on to diophantine equations. First I implemented a function to convert a matrix into hermite normal form. This allowed
me to see that many of the lines had no free variables at all and could be solved directly. I was also able to determine that
in the remaining lines the max number of free variables to solve for was 3. This drastically reduces the search space and we can just
iterate over the remaining combination of variables to find the one that gives us the most optimal solution.

The alternative to day 10 would be to use a constraint solver to find an optimal solution, but I was trying to solve this
without using any external libraries.

## Usage

Each language directory will have 3 scripts: __run__, __check__, and __format__.

First navigate to the root directory for the language you are working in.

```sh
cd languages/typescript
```

### run

You can run 1 day at a time or all at once.

```sh
# if no year is included, defaults to 2025
./run 3 # runs src/2025/day03.ts
./run 11 # runs src/2025/day11.ts

./run 3 2023 # runs src/2023/day03.ts

./run all # runs all typescript days
```

### check

Runs unit tests and linter for all files.

```sh
./check
```

### format

Runs formatter for all files.

```sh
./format
```

### Global Runners

From the root of the directory you can use the following 3 scripts:

- __run-all__: Run all days for all languages.
- __check-all__: Run the check script for all languages.
- __format-all__: Run the format script for all languages.
