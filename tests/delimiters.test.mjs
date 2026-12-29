import {Interpreter} from '@tardo/trash';

const interpreter = new Interpreter();

test.each([
  ['1)', 1],
  ['([)]', 2],
  ['[1}]', 2],
  ['/* ) */ {]', 9],
])('rejects unexpected closing delimiters in %s', (source, index) => {
  const start = 10 + index;
  expect(() => interpreter.parse(source, {offset: 10})).toThrow(
    expect.objectContaining({name: 'InvalidTokenError', vname: source[index], start, end: start + 1}),
  );
  expect(() => interpreter.tokenize(source, {ignoreErrors: true})).not.toThrow();
});

test('ignores delimiters inside quoted strings and comments', () => {
  expect(() => interpreter.parse('(["}", /* ] */ ")"])', {})).not.toThrow();
});
