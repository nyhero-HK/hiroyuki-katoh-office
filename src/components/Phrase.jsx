import { Fragment } from 'react';
import { Parser, jaModel } from 'budoux';

/**
 * Japanese line breaks at phrase boundaries (BudouX).
 * Browsers break Japanese between any two characters, so a heading can end a
 * line in the middle of a word (「架け橋と|して」, 「専門|性」). This splits a
 * string into phrases and allows a break only between them (<wbr> + keep-all
 * in `.phrase`). Works in Safari, unlike `word-break: auto-phrase`.
 * Strings with no Japanese, and anything that is not a string, pass through.
 */
const parser = new Parser(jaModel);
const JA = /[\u3040-\u30ff\u3400-\u9fff]/;

const Phrase = ({ children }) => {
  if (typeof children !== 'string' || !JA.test(children)) return children;
  // BudouX sometimes splits off a short kana tail (「専門家と|して」);
  // keep any 1–2 character hiragana-only piece with the phrase before it.
  const parts = parser.parse(children).reduce((acc, p) => {
    if (acc.length && /^[\u3041-\u309f]{1,2}[。、]?$/.test(p)) acc[acc.length - 1] += p;
    else acc.push(p);
    return acc;
  }, []);
  return (
    <span className="phrase">
      {parts.map((p, i) => (
        <Fragment key={i}>
          {i > 0 && <wbr />}
          {p}
        </Fragment>
      ))}
    </span>
  );
};

export default Phrase;
