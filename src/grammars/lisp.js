// Reference: hand-written for MicroLighter (Common Lisp)
export default {
  scopeName: "source.lisp",
  patterns: [
    { match: ";.*$", name: "comment.line.semicolon" },
    { match: "\"(?:\\\\.|[^\"\\\\])*\"", name: "string.quoted.double" },
    { match: "#\\\\(?:[A-Za-z]+|.)", name: "constant.character" },
    { match: "#'|,@|['`,]", name: "punctuation.definition.quote" },
    { match: "\\*[\\w-]+\\*", name: "variable.other.readwrite" },
    { match: "(?<![\\w:-]):[\\w-]+", name: "constant.other.symbol" },
    { match: "(?<![\\w*+/<>=!?-])(?:nil|t)(?![\\w*+/<>=!?-])", name: "constant.language" },
    {
      match: "(?<![\\w*+/<>=!?-])(defun|defmacro|defmethod|defgeneric)\\s+([A-Za-z0-9*+/<>=!?_-]+)",
      captures: { 1: { name: "keyword.control" }, 2: { name: "entity.name.function" } }
    },
    { match: "(?<![\\w*+/<>=!?-])(?:defun|defmacro|defvar|defparameter|defconstant|defclass|defstruct|defmethod|defgeneric|let\\*?|lambda|if|cond|when|unless|case|typecase|progn|prog1|prog2|setq|setf|psetf|quote|function|dolist|dotimes|loop|do\\*?|catch|throw|unwind-protect|block|return-from|return|in-package|defpackage|require|provide|declare|declaim|the|and|or|not|eval-when)(?![\\w*+/<>=!?-])", name: "keyword.control" },
    { match: "(?<![\\w.*+/<>=!?-])[+-]?(?:#[xX][0-9a-fA-F]+|#[oO][0-7]+|#[bB][01]+|\\d+/\\d+|\\d+\\.\\d+|\\d+)(?![\\w*+/<>=!?-])", name: "constant.numeric" },
    { match: "[()]", name: "punctuation.section.parens" }
  ]
};
