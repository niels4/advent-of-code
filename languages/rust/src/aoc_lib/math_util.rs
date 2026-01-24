#[allow(dead_code)]
pub fn is_divisible_by<T>(num: T, div: T) -> bool
where
    T: std::ops::Rem<Output = T> + PartialEq + From<u8> + Copy,
{
    num % div == T::from(0)
}

#[allow(dead_code)]
pub fn is_even<T>(num: T) -> bool
where
    T: std::ops::Rem<Output = T> + PartialEq + From<u8> + Copy,
{
    is_divisible_by(num, T::from(2))
}

#[allow(dead_code)]
pub fn is_odd<T>(num: T) -> bool
where
    T: std::ops::Rem<Output = T> + PartialEq + From<u8> + Copy,
{
    !is_even(num)
}
