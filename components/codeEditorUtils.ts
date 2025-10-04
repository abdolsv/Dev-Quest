
// FIX: Import Language type from the single source of truth `types.ts` to break circular dependency.
import type { Language } from '../types';

export const highlightCode = (code: string, language: Language): string => {
    if (!code) return '';

    const escapeHtml = (str: string) => 
        str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const tokens: string[] = [];
    let placeholderId = 0;

    const addToken = (content: string, className: string): string => {
        tokens.push(`<span class="${className}">${escapeHtml(content)}</span>`);
        return `__DQ_TOKEN_${placeholderId++}__`;
    };

    let tempCode = code;

    const patterns: { regex: RegExp, className: string }[] = [];

    switch (language) {
        case 'javascript':
        case 'typescript':
            patterns.push(
                { regex: /(\/\*[\s\S]*?\*\/)|(\/\/.*)/g, className: 'token-comment' },
                { regex: /'[^'\\]*(?:\\.[^'\\]*)*'|"[^"\\]*(?:\\.[^"\\]*)*"|`[^`\\]*(?:\\.[^`\\]*)*`/g, className: 'token-string' },
                { regex: /\b(const|let|var|function|return|if|else|for|while|import|from|export|default|async|await|new|class|extends|type|interface)\b/g, className: 'token-keyword' },
                { regex: /\b([A-Z][a-zA-Z0-9_]*)\b/g, className: 'token-tag' }, // Class names
                { regex: /\b([a-zA-Z_]\w*)\s*(?=\()/g, className: 'token-function' }
            );
            break;
        case 'css':
        case 'tailwindcss':
            patterns.push(
                { regex: /(\/\*[\s\S]*?\*\/)/g, className: 'token-comment' },
                { regex: /"[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*'/g, className: 'token-string' },
                { regex: /(@apply|@tailwind|@layer|@config|@media|@keyframes)\b/g, className: 'token-keyword' },
                { regex: /(#|\.)[a-zA-Z0-9\-_]+/g, className: 'token-selector' },
                { regex: /([a-zA-Z-]+)\s*:/g, className: 'token-property' }
            );
            break;
        case 'html':
            patterns.push(
                { regex: /<!--[\s\S]*?-->/g, className: 'token-comment' },
                { regex: /'[^'\\]*(?:\\.[^'\\]*)*'|"[^"\\]*(?:\\.[^"\\]*)*"/g, className: 'token-value' },
                { regex: /<\/?([a-zA-Z0-9!]+)/g, className: 'token-tag' },
                { regex: />/g, className: 'token-tag' },
                { regex: /([a-zA-Z-]+)=/g, className: 'token-attribute' }
            );
            break;
        case 'python':
            patterns.push(
                { regex: /(#.*)/g, className: 'token-comment' },
                { regex: /'''[\s\S]*?'''|"""[\s\S]*?"""|'[^'\\]*(?:\\.[^'\\]*)*'|"[^"\\]*(?:\\.[^"\\]*)*"/g, className: 'token-string' },
                { regex: /\b(def|return|if|else|elif|for|while|import|from|class|pass|in|is|not|and|or|True|False|None)\b/g, className: 'token-keyword' }
            );
            break;
        case 'go':
            patterns.push(
                { regex: /(\/\*[\s\S]*?\*\/)|(\/\/.*)/g, className: 'token-comment' },
                { regex: /"[^"\\]*(?:\\.[^"\\]*)*"|`[^`\\]*(?:\\.[^`\\]*)*`/g, className: 'token-string' },
                { regex: /\b(package|import|func|return|if|else|for|range|var|const|struct|type|map|chan|go|defer)\b/g, className: 'token-keyword' }
            );
            break;
        case 'sql':
            patterns.push(
                { regex: /(--.*)/g, className: 'token-comment' },
                { regex: /'[^'\\]*(?:\\.[^'\\]*)*'/g, className: 'token-string' },
                { regex: /\b(SELECT|FROM|WHERE|JOIN|LEFT|RIGHT|INNER|OUTER|ON|GROUP BY|ORDER BY|AS|CREATE|TABLE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|DISTINCT|COUNT|VARCHAR|INT|PRIMARY|KEY|AND|OR|NOT|NULL|LIMIT)\b/gi, className: 'token-keyword' }
            );
            break;
        case 'php':
            patterns.push(
                { regex: /(\/\*[\s\S]*?\*\/)|(\/\/.*)|(#.*)/g, className: 'token-comment' },
                { regex: /'[^'\\]*(?:\\.[^'\\]*)*'|"[^"\\]*(?:\\.[^"\\]*)*"/g, className: 'token-string' },
                { regex: /<\?php|\?>/g, className: 'token-tag' },
                { regex: /\b(echo|function|return|if|else|elseif|for|while|foreach|new|class|extends|public|private|protected|use|namespace)\b/gi, className: 'token-keyword' },
                { regex: /(\$[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*)/g, className: 'token-property' }
            );
            break;
    }

    // Process tokens in order to avoid conflicts (e.g., don't highlight keywords inside strings)
    for (const { regex, className } of patterns) {
        tempCode = tempCode.replace(regex, (match) => {
            // Avoid replacing placeholders
            if (match.startsWith('__DQ_TOKEN_')) return match;
            return addToken(match, className);
        });
    }

    let finalCode = escapeHtml(tempCode);
    finalCode = finalCode.replace(/__DQ_TOKEN_(\d+)__/g, (_, index) => tokens[parseInt(index, 10)]);

    return finalCode;
};

export const simpleFormatter = (code: string, language: Language): string => {
    // Avoid formatting languages with semantic whitespace or complex structures
    if (language === 'python' || language === 'sql') {
        return code;
    }

    let indentLevel = 0;
    const indentSize = 2;
    const lines = code.split('\n');
    const formattedLines: string[] = [];

    const createIndent = () => ' '.repeat(indentLevel * indentSize);

    // HTML uses a tag-based indentation logic
    if (language === 'html') {
        const voidElements = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
        
        lines.forEach(line => {
            const trimmed = line.trim();
            if (trimmed.length === 0) {
                formattedLines.push('');
                return;
            }

            const isClosingTag = /^\s*<\//.test(trimmed);
            const isOpeningTag = /^\s*<(?!\/|!)/.test(trimmed);
            const isSelfClosingOrVoid = /\/>\s*$/.test(trimmed) || (isOpeningTag && voidElements.has(trimmed.match(/^\s*<([a-zA-Z0-9]+)/)?.[1] || ''));

            // De-indent before printing the line if it's a closing tag
            if (isClosingTag && !isOpeningTag) {
                if (indentLevel > 0) indentLevel--;
            }

            formattedLines.push(createIndent() + trimmed);

            // Indent after printing if it's a non-void, non-self-closing opening tag
            if (isOpeningTag && !isClosingTag && !isSelfClosingOrVoid) {
                indentLevel++;
            }
        });

        return formattedLines.join('\n');
    }

    // A more robust formatter for C-style languages (JS, CSS, PHP, TypeScript, etc.)
    lines.forEach(line => {
        const trimmed = line.trim();
        if (trimmed.length === 0) {
            formattedLines.push('');
            return;
        }

        const opensBlock = /[\{\(\[]\s*$/.test(trimmed);
        const closesBlock = /^\s*[})\]]/.test(trimmed);

        // De-indent if the line starts with a closing character
        if (closesBlock) {
            if (indentLevel > 0) indentLevel--;
        }

        formattedLines.push(createIndent() + trimmed);

        // Indent for the next line if the current one opens a block
        if (opensBlock) {
            indentLevel++;
        }
    });

    return formattedLines.join('\n');
};

export const validateCode = (code: string, language: Language): Record<number, string> => {
    const newErrors: Record<number, string> = {};
    if (!code) return newErrors;

    const lines = code.split('\n');
    
    const bracketPairs: Record<string, string> = { '(': ')', '[': ']', '{': '}' };
    const openBrackets = Object.keys(bracketPairs);
    const closeBrackets = Object.values(bracketPairs);
    const stack: { char: string; line: number }[] = [];

    if (['javascript', 'typescript', 'css', 'go', 'php', 'python', 'tailwindcss'].includes(language)) {
        lines.forEach((line, lineIndex) => {
            // Simple check to ignore brackets inside comments or strings
            const codeLine = line.replace(/(\/\/.*$)|(#.*$)/, '').replace(/'[^']*'|"[^"]*"/g, '');

            for (let i = 0; i < codeLine.length; i++) {
                const char = codeLine[i];
                if (openBrackets.includes(char)) {
                    stack.push({ char, line: lineIndex + 1 });
                } else if (closeBrackets.includes(char)) {
                    if (stack.length === 0) {
                        newErrors[lineIndex + 1] = `Unexpected closing bracket '${char}'.`;
                    } else {
                        const lastOpen = stack.pop()!;
                        if (bracketPairs[lastOpen.char] !== char) {
                            newErrors[lineIndex + 1] = `Mismatched bracket. Expected '${bracketPairs[lastOpen.char]}' but found '${char}'.`;
                        }
                    }
                }
            }
        });

        stack.forEach(unclosed => {
            if (!newErrors[unclosed.line]) {
                 newErrors[unclosed.line] = `Unclosed bracket '${unclosed.char}'.`;
            }
        });
    }

    if (language === 'css' || language === 'tailwindcss') {
        let inBlock = false;
        lines.forEach((line, lineIndex) => {
            if (line.includes('{')) inBlock = true;
            if (line.includes('}')) inBlock = false;

            const trimmed = line.trim();
            if (inBlock && trimmed.length > 0 && !trimmed.startsWith('@') && !trimmed.endsWith(';') && !trimmed.endsWith('{') && !trimmed.endsWith('}')) {
                 if (!newErrors[lineIndex + 1]) {
                    newErrors[lineIndex + 1] = 'Missing semicolon.';
                 }
            }
        });
    }

    if (language === 'html') {
         lines.forEach((line, lineIndex) => {
            const openCount = (line.match(/</g) || []).length;
            const closeCount = (line.match(/>/g) || []).length;
            if (openCount !== closeCount) {
                newErrors[lineIndex + 1] = 'Mismatched angle brackets on this line.';
            }
         });
    }

    return newErrors;
};
