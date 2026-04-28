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
  complexity(v: {score: number}): string | boolean,
  zxcvbn(v: {score: number}): string | boolean
}

export const rules: Rules = {
    required: value => !!value || 'Enter a password',
    min: v => v.length >= 12 || 'Use 12 characters or more for your password',
    complexity: v => {
        const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&_]{12,}$/;
        return pattern.test(v) || 'Include upper, lower, number, and symbol.';
    },
    zxcvbn: v => {
        const strength = score(v);
        return strength.value >= 75 || `Security level: ${strength.hint}. Try making it less predictable.`;
    }
}

import zxcvbn from 'zxcvbn'

export function score (password: any) {
    const result = zxcvbn(password)

    switch (result.score) {
    case 3:
        return {
            color: "green",
            value: 100,
            hint: 'Password is Strong'
            }
    case 2:
        return {
            color: "warning",
            value: 50,
            hint: 'Password is Average'
            }
    default:
        return {
            color: "red",
            value: 0,
            hint: 'Password is Weak'
            }
    }
}

export function getProgressSegment (i: number, progress: any) {
  const segmentMax = i * 33.33
  const segmentMin = (i - 1) * 33.33
  if (progress >= segmentMax) return 100
  if (progress <= segmentMin) return 0
  return ((progress - segmentMin) / 33.33) * 100
}

export function strengthInfo (progress: any) {
  if (progress === 100) return { color: 'success', text: 'Password is Strong' }
  if (progress >= 60) return { color: 'primary', text: 'Password is Medium' }
  return { color: 'error', text: 'Password is Weak' }
}