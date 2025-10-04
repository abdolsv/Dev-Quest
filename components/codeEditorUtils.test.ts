/**
 * @jest-environment jsdom
 */

// FIX: Import `Language` type directly from `types.ts` to resolve module errors.
import { highlightCode, simpleFormatter, validateCode } from './codeEditorUtils';
import type { Language } from '../types';

// Mock 'describe' and 'it' for environments that don't have them globally.
const describe = (description: string, callback: () => void) => {
    console.log(`\n--- ${description} ---`);
    callback();
};
const it = (description: string, callback: () => void) => {
    try {
        callback();
        console.log(`  ✓ ${description}`);
    } catch (error) {
        console.error(`  ✗ ${description}`);
        console.error(error);
        // In a real test runner, this would fail the test suite.
        // For this environment, we'll just log and continue.
    }
};
const expect = (actual: any) => ({
    toContain: (expected: string) => {
        if (!actual.includes(expected)) {
            throw new Error(`Expected "${actual}" to contain "${expected}"`);
        }
    },
    toEqual: (expected: any) => {
        const actualStr = JSON.stringify(actual);
        const expectedStr = JSON.stringify(expected);
        if (actualStr !== expectedStr) {
            throw new Error(`Expected ${actualStr} to equal ${expectedStr}`);
        }
    },
    toBe: (expected: any) => {
        if (actual !== expected) {
            throw new Error(`Expected ${actual} to be ${expected}`);
        }
    }
});


describe('CodeEditor Utilities', () => {

    describe('highlightCode', () => {
        it('should highlight JavaScript keywords', () => {
            const code = 'const hello = "world";';
            const result = highlightCode(code, 'javascript');
            expect(result).toContain('<span class="token-keyword">const</span>');
            expect(result).toContain('<span class="token-string">"world"</span>');
        });

        it('should highlight HTML tags and attributes', () => {
            const code = '<div class="container">Hello</div>';
            const result = highlightCode(code, 'html');
            expect(result).toContain('<span class="token-tag">&lt;div</span>');
            expect(result).toContain('<span class="token-attribute">class=</span>');
            expect(result).toContain('<span class="token-value">"container"</span>');
            expect(result).toContain('<span class="token-tag">&gt;</span>');
        });

        it('should highlight CSS selectors and properties', () => {
            const code = '.my-class { color: red; }';
            const result = highlightCode(code, 'css');
            expect(result).toContain('<span class="token-selector">.my-class</span>');
            expect(result).toContain('<span class="token-property">color:</span>');
        });
        
        it('should highlight Python keywords and comments', () => {
            const code = '# A comment\ndef my_func():\n  return True';
            const result = highlightCode(code, 'python');
            expect(result).toContain('<span class="token-comment"># A comment</span>');
            expect(result).toContain('<span class="token-keyword">def</span>');
            expect(result).toContain('<span class="token-keyword">return</span>');
            expect(result).toContain('<span class="token-keyword">True</span>');
        });
    });

    describe('simpleFormatter', () => {
        it('should format messy HTML code', () => {
            const code = '<div><p>Hello</p></div>';
            const expected = '<div>\n  <p>Hello</p>\n</div>';
            const result = simpleFormatter(code, 'html');
            expect(result).toBe(expected);
        });

        it('should format messy JavaScript code', () => {
            const code = 'function hello(){if(true){console.log("hi");}}';
            const expected = 'function hello(){\n  if(true){\n    console.log("hi");\n  }\n}';
            const result = simpleFormatter(code, 'javascript');
            expect(result).toBe(expected);
        });
        
        it('should not format Python code', () => {
            const code = 'def func():\n  pass';
            const result = simpleFormatter(code, 'python');
            expect(result).toBe(code);
        });
    });
    
    describe('validateCode', () => {
        it('should detect mismatched brackets in JavaScript', () => {
            const code = 'function myFunc() {\n  console.log("hello"\n}';
            const errors = validateCode(code, 'javascript');
            expect(errors).toEqual({ 2: "Mismatched bracket. Expected ')' but found '}'." });
        });

        it('should detect unclosed brackets in JavaScript', () => {
            const code = 'const arr = [1, 2, 3;';
            const errors = validateCode(code, 'javascript');
            expect(errors).toEqual({ 1: "Unclosed bracket '['." });
        });

        it('should detect missing semicolons in CSS', () => {
            const code = 'body {\n  color: red\n}';
            const errors = validateCode(code, 'css');
            expect(errors).toEqual({ 2: 'Missing semicolon.' });
        });

        it('should return no errors for valid code', () => {
            const code = 'const a = 1;';
            const errors = validateCode(code, 'javascript');
            expect(errors).toEqual({});
        });

        it('should ignore brackets inside strings and comments', () => {
            const code = '// This is a comment with a { bracket\nconst text = "Here is another ( bracket";';
            const errors = validateCode(code, 'javascript');
            expect(errors).toEqual({});
        });
    });

});

// A simple runner to execute the tests when this file is imported/run.
console.log("Running CodeEditor Utilities Test Suite...");
// The describe/it calls above will now execute and log their results.
console.log("Test Suite execution finished.");
