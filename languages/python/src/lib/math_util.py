def is_divisible_by(num: int, div: int) -> bool:
    return num % div == 0


def is_even(num: int) -> bool:
    return is_divisible_by(num, 2)


def is_odd(num: int) -> bool:
    return not is_even(num)
