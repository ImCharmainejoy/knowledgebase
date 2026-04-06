//password regex tests
const NUMBER = /\d/;
const UPPERCASE = /[A-Z]/;
const LOWERCASE = /[a-z]/;
const SPECIAL_CHAR = /[ !@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;

export const requireTwelveChar =  (val: any) => val.length >= 12
export const containsNumber =  (val: any) => NUMBER.test(val)
export const containsUppercase =  (val: any) => UPPERCASE.test(val)
export const containsLowercase =  (val: any) => LOWERCASE.test(val)
export const containsSpecialChar =  (val: any) => SPECIAL_CHAR.test(val)

export function checkPassword (password: any) {
      //check password length
      const twelve_char = password.length >= 12;

      const contains_number = NUMBER.test(password)
      const contains_uppercase = UPPERCASE.test(password)
      const contains_lowercase = LOWERCASE.test(password)
      const contains_special_char = SPECIAL_CHAR.test(password)

      //check password is valid
      const valid_password =
        twelve_char &&
        contains_special_char &&
        contains_uppercase &&
        contains_lowercase &&
        contains_number

    return valid_password
}

type Rules = {
  required(value: any): string | boolean,
  min(v: string | any[]): string | string | boolean,
  strength(v: {score: number}): string | boolean
}

export const rules: Rules = {
    required: value => !!value || 'Enter a password',
    min: v => v.length >= 12 || 'Use 12 characters or more for your password',
    strength: v => (v).score >= 3 || 'Please choose a stronger password. Try a mix of letters, numbers, and symbols.'
}

import zxcvbn from 'zxcvbn'

export function score (password: any) {
    const result = zxcvbn(password)

    switch (result.score) {
    case 4:
        return {
        color: "light-blue",
        value: 100,
        hint: 'Password is Strong'
        }
    case 3:
        return {
        color: "light-green",
        value: 75,
        hint: 'Password is Medium'
        }
    case 2:
        return {
        color: "yellow",
        value: 50,
        hint: 'Password is Average'
        }
    case 1:
        return {
        color: "orange",
        value: 25,
        hint: 'Password is Poor'
        }
    default:
        return {
        color: "red",
        value: 0,
        hint: 'Password is Weak'
        }
    }
}